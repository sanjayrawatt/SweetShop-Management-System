import request from "supertest";
import app from "../app";
import User from "../models/User";
import { connectDB, closeDB, clearCollection } from "../test-utils/setup";

let userToken: string;
let adminToken: string;

beforeAll(async () => {
  await connectDB();
});

beforeEach(async () => {
  // ---------- Regular user ----------
  const userEmail = `user_${Date.now()}@test.com`;

  const userRes = await request(app)
    .post("/api/auth/register")
    .send({
      username: `user_${Date.now()}`,
      email: userEmail,
      password: "password123",
    });

  userToken = userRes.body.token;

  // ---------- Admin user ----------
  const adminEmail = `admin_${Date.now()}@test.com`;

  await request(app)
    .post("/api/auth/register")
    .send({
      username: `admin_${Date.now()}`,
      email: adminEmail,
      password: "password123",
    });

  // Promote admin directly in DB (TEST ONLY)
  const adminUser = await User.findOne({ email: adminEmail });
  if (!adminUser) throw new Error("Admin user not found");

  adminUser.role = "admin";
  await adminUser.save();

  // Login admin
  const adminLogin = await request(app)
    .post("/api/auth/login")
    .send({
      email: adminEmail,
      password: "password123",
    });

  adminToken = adminLogin.body.token;
});

afterEach(async () => {
  // IMPORTANT: only clear sweets, never users
  await clearCollection("sweets");
});

afterAll(async () => {
  await closeDB();
});

describe("Sweet Shop API – Full Coverage", () => {
  describe("POST /api/sweets", () => {
    it("admin can create sweet", async () => {
      const res = await request(app)
        .post("/api/sweets")
        .set("Authorization", `Bearer ${adminToken}`)
        .send({
          name: "Chocolate Cake",
          category: "Cake",
          price: 25.99,
          quantity: 50,
        });

      expect(res.status).toBe(201);
      expect(res.body.name).toBe("Chocolate Cake");
    });

    it("user cannot create sweet", async () => {
      const res = await request(app)
        .post("/api/sweets")
        .set("Authorization", `Bearer ${userToken}`)
        .send({
          name: "Cake",
          category: "Dessert",
          price: 10,
          quantity: 10,
        });

      expect(res.status).toBe(403);
    });
  });

  describe("GET /api/sweets", () => {
    it("returns all sweets", async () => {
      await request(app)
        .post("/api/sweets")
        .set("Authorization", `Bearer ${adminToken}`)
        .send({
          name: "Ice Cream",
          category: "Dessert",
          price: 5,
          quantity: 100,
        });

      const res = await request(app)
        .get("/api/sweets")
        .set("Authorization", `Bearer ${userToken}`);

      expect(res.status).toBe(200);
      expect(res.body.length).toBe(1);
    });
  });

  describe("PUT /api/sweets/:id", () => {
    it("admin can update sweet", async () => {
      const create = await request(app)
        .post("/api/sweets")
        .set("Authorization", `Bearer ${adminToken}`)
        .send({
          name: "Cake",
          category: "Dessert",
          price: 10,
          quantity: 20,
        });

      const res = await request(app)
        .put(`/api/sweets/${create.body._id}`)
        .set("Authorization", `Bearer ${adminToken}`)
        .send({ price: 15 });

      expect(res.status).toBe(200);
      expect(res.body.price).toBe(15);
    });
  });

  describe("DELETE /api/sweets/:id", () => {
    it("admin can delete sweet", async () => {
      const create = await request(app)
        .post("/api/sweets")
        .set("Authorization", `Bearer ${adminToken}`)
        .send({
          name: "Cake",
          category: "Dessert",
          price: 10,
          quantity: 20,
        });

      const res = await request(app)
        .delete(`/api/sweets/${create.body._id}`)
        .set("Authorization", `Bearer ${adminToken}`);

      expect(res.status).toBe(200);
    });
  });

  describe("Purchase & Restock", () => {
    it("user can purchase sweet", async () => {
      const create = await request(app)
        .post("/api/sweets")
        .set("Authorization", `Bearer ${adminToken}`)
        .send({
          name: "Pastry",
          category: "Bakery",
          price: 5,
          quantity: 20,
        });

      const res = await request(app)
        .post(`/api/sweets/${create.body._id}/purchase`)
        .set("Authorization", `Bearer ${userToken}`)
        .send({ quantity: 5 });

      expect(res.status).toBe(200);
      expect(res.body.sweet.quantity).toBe(15);
    });

    it("admin can restock sweet", async () => {
      const create = await request(app)
        .post("/api/sweets")
        .set("Authorization", `Bearer ${adminToken}`)
        .send({
          name: "Pastry",
          category: "Bakery",
          price: 5,
          quantity: 10,
        });

      const res = await request(app)
        .post(`/api/sweets/${create.body._id}/restock`)
        .set("Authorization", `Bearer ${adminToken}`)
        .send({ quantity: 10 });

      expect(res.status).toBe(200);
      expect(res.body.sweet.quantity).toBe(20);
    });
  });
});
