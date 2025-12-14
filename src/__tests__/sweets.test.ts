import request from 'supertest';
import mongoose from 'mongoose';
import app from '../app';
import User from '../models/User';
import Sweet from '../models/Sweet';

describe('Sweet Shop API', () => {
  let userToken: string;
  let adminToken: string;
  let sweetId: string;

  beforeAll(async () => {
    const MONGODB_TEST_URI = 'mongodb://localhost:27017/sweetshop-test';
    await mongoose.connect(MONGODB_TEST_URI);

    // Create a regular user
    const userResponse = await request(app)
      .post('/api/auth/register')
      .send({
        username: 'regularuser',
        email: 'user@example.com',
        password: 'password123',
      });
    userToken = userResponse.body.token;

    // Create an admin user
    const adminUser = new User({
      username: 'admin',
      email: 'admin@example.com',
      password: 'password123',
      role: 'admin',
    });
    await adminUser.save();

    const adminLoginResponse = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'admin@example.com',
        password: 'password123',
      });
    adminToken = adminLoginResponse.body.token;
  });

  afterAll(async () => {
    await User.deleteMany({});
    await Sweet.deleteMany({});
    await mongoose.connection.close();
  });

  beforeEach(async () => {
    await Sweet.deleteMany({});
  });

  describe('POST /api/sweets - Create Sweet (Admin only)', () => {
    it('should create a new sweet with admin token', async () => {
      const response = await request(app)
        .post('/api/sweets')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          name: 'Chocolate Cake',
          category: 'Cake',
          price: 25.99,
          quantity: 50,
          description: 'Delicious chocolate cake',
        });

      expect(response.status).toBe(201);
      expect(response.body).toHaveProperty('_id');
      expect(response.body.name).toBe('Chocolate Cake');
      expect(response.body.category).toBe('Cake');
      expect(response.body.price).toBe(25.99);
      expect(response.body.quantity).toBe(50);

      sweetId = response.body._id;
    });

    it('should return 403 when regular user tries to create sweet', async () => {
      const response = await request(app)
        .post('/api/sweets')
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          name: 'Chocolate Cake',
          category: 'Cake',
          price: 25.99,
          quantity: 50,
        });

      expect(response.status).toBe(403);
      expect(response.body).toHaveProperty('message', 'Access denied. Admin only.');
    });

    it('should return 401 when no token is provided', async () => {
      const response = await request(app)
        .post('/api/sweets')
        .send({
          name: 'Chocolate Cake',
          category: 'Cake',
          price: 25.99,
          quantity: 50,
        });

      expect(response.status).toBe(401);
    });

    it('should return 400 if required fields are missing', async () => {
      const response = await request(app)
        .post('/api/sweets')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          name: 'Chocolate Cake',
        });

      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('message', 'Name, category, price, and quantity are required');
    });
  });

  describe('GET /api/sweets - Get All Sweets', () => {
    beforeEach(async () => {
      await request(app)
        .post('/api/sweets')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          name: 'Chocolate Cake',
          category: 'Cake',
          price: 25.99,
          quantity: 50,
        });

      await request(app)
        .post('/api/sweets')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          name: 'Vanilla Ice Cream',
          category: 'Ice Cream',
          price: 5.99,
          quantity: 100,
        });
    });

    it('should get all sweets with valid token', async () => {
      const response = await request(app)
        .get('/api/sweets')
        .set('Authorization', `Bearer ${userToken}`);

      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBe(2);
    });

    it('should return 401 without token', async () => {
      const response = await request(app)
        .get('/api/sweets');

      expect(response.status).toBe(401);
    });
  });

  describe('GET /api/sweets/search - Search Sweets', () => {
    beforeEach(async () => {
      await request(app)
        .post('/api/sweets')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          name: 'Chocolate Cake',
          category: 'Cake',
          price: 25.99,
          quantity: 50,
        });

      await request(app)
        .post('/api/sweets')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          name: 'Vanilla Ice Cream',
          category: 'Ice Cream',
          price: 5.99,
          quantity: 100,
        });
    });

    it('should search sweets by name', async () => {
      const response = await request(app)
        .get('/api/sweets/search?name=chocolate')
        .set('Authorization', `Bearer ${userToken}`);

      expect(response.status).toBe(200);
      expect(response.body.length).toBe(1);
      expect(response.body[0].name).toBe('Chocolate Cake');
    });

    it('should search sweets by category', async () => {
      const response = await request(app)
        .get('/api/sweets/search?category=ice')
        .set('Authorization', `Bearer ${userToken}`);

      expect(response.status).toBe(200);
      expect(response.body.length).toBe(1);
      expect(response.body[0].category).toBe('Ice Cream');
    });

    it('should search sweets by price range', async () => {
      const response = await request(app)
        .get('/api/sweets/search?minPrice=5&maxPrice=10')
        .set('Authorization', `Bearer ${userToken}`);

      expect(response.status).toBe(200);
      expect(response.body.length).toBe(1);
      expect(response.body[0].name).toBe('Vanilla Ice Cream');
    });
  });

  describe('PUT /api/sweets/:id - Update Sweet (Admin only)', () => {
    beforeEach(async () => {
      const sweet = await request(app)
        .post('/api/sweets')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          name: 'Chocolate Cake',
          category: 'Cake',
          price: 25.99,
          quantity: 50,
        });
      sweetId = sweet.body._id;
    });

    it('should update sweet with admin token', async () => {
      const response = await request(app)
        .put(`/api/sweets/${sweetId}`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          name: 'Updated Chocolate Cake',
          price: 29.99,
        });

      expect(response.status).toBe(200);
      expect(response.body.name).toBe('Updated Chocolate Cake');
      expect(response.body.price).toBe(29.99);
    });

    it('should return 403 when regular user tries to update', async () => {
      const response = await request(app)
        .put(`/api/sweets/${sweetId}`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          name: 'Updated Chocolate Cake',
        });

      expect(response.status).toBe(403);
    });
  });

  describe('DELETE /api/sweets/:id - Delete Sweet (Admin only)', () => {
    beforeEach(async () => {
      const sweet = await request(app)
        .post('/api/sweets')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          name: 'Chocolate Cake',
          category: 'Cake',
          price: 25.99,
          quantity: 50,
        });
      sweetId = sweet.body._id;
    });

    it('should delete sweet with admin token', async () => {
      const response = await request(app)
        .delete(`/api/sweets/${sweetId}`)
        .set('Authorization', `Bearer ${adminToken}`);

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('message', 'Sweet deleted successfully');
    });

    it('should return 403 when regular user tries to delete', async () => {
      const response = await request(app)
        .delete(`/api/sweets/${sweetId}`)
        .set('Authorization', `Bearer ${userToken}`);

      expect(response.status).toBe(403);
    });
  });

  describe('POST /api/sweets/:id/purchase - Purchase Sweet', () => {
    beforeEach(async () => {
      const sweet = await request(app)
        .post('/api/sweets')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          name: 'Chocolate Cake',
          category: 'Cake',
          price: 25.99,
          quantity: 50,
        });
      sweetId = sweet.body._id;
    });

    it('should purchase sweet with valid quantity', async () => {
      const response = await request(app)
        .post(`/api/sweets/${sweetId}/purchase`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          quantity: 5,
        });

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('message', 'Purchase successful');
      expect(response.body.sweet.quantity).toBe(45);
    });

    it('should return 400 if quantity exceeds stock', async () => {
      const response = await request(app)
        .post(`/api/sweets/${sweetId}/purchase`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          quantity: 100,
        });

      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('message', 'Insufficient stock');
    });

    it('should return 400 if quantity is invalid', async () => {
      const response = await request(app)
        .post(`/api/sweets/${sweetId}/purchase`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          quantity: -5,
        });

      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('message', 'Valid quantity is required');
    });
  });

  describe('POST /api/sweets/:id/restock - Restock Sweet (Admin only)', () => {
    beforeEach(async () => {
      const sweet = await request(app)
        .post('/api/sweets')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          name: 'Chocolate Cake',
          category: 'Cake',
          price: 25.99,
          quantity: 50,
        });
      sweetId = sweet.body._id;
    });

    it('should restock sweet with admin token', async () => {
      const response = await request(app)
        .post(`/api/sweets/${sweetId}/restock`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          quantity: 20,
        });

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('message', 'Restock successful');
      expect(response.body.sweet.quantity).toBe(70);
    });

    it('should return 403 when regular user tries to restock', async () => {
      const response = await request(app)
        .post(`/api/sweets/${sweetId}/restock`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          quantity: 20,
        });

      expect(response.status).toBe(403);
    });

    it('should return 400 if quantity is invalid', async () => {
      const response = await request(app)
        .post(`/api/sweets/${sweetId}/restock`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          quantity: -10,
        });

      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('message', 'Valid quantity is required');
    });
  });
});
