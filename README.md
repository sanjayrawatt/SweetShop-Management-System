# Sweet Shop Management System

## Project Overview

A full-stack web application for managing a sweet shop inventory with user authentication, role-based access control, and a modern responsive UI. Built following Test-Driven Development (TDD) principles with comprehensive test coverage.

**Key Features:**

- User authentication (JWT-based registration and login)
- Admin/User role-based access control
- Sweet CRUD operations with image support
- Inventory management (purchase/restock functionality)
- Search and filter by name, category, and price range
- Modern, responsive React frontend with Tailwind CSS
- RESTful API with comprehensive error handling

## Tech Stack

**Backend:**

- Node.js with TypeScript
- Express.js (RESTful API framework)
- MongoDB with Mongoose ODM
- JWT for authentication
- bcryptjs for password hashing

**Frontend:**

- React 18 with TypeScript
- Tailwind CSS for styling
- React Router for navigation
- Context API for state management

**Testing:**

- Jest (unit & integration tests)
- Supertest (HTTP endpoint testing)

## Backend Setup

**Prerequisites:**

- Node.js v16 or higher
- MongoDB running locally or MongoDB Atlas account

**Installation:**

1. Navigate to backend directory:

   ```bash
   cd backend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create `.env` file in `backend/` directory:

   ```env
   PORT=5050
   MONGODB_URI=mongodb://localhost:27017/sweetshop
   JWT_SECRET=your-super-secret-jwt-key
   NODE_ENV=development
   ```

4. Start MongoDB:

   ```bash
   mongod --dbpath ~/data/db
   ```

5. Run backend server:

   ```bash
   npm run dev
   ```

   Backend runs on `http://localhost:5050`

## Frontend Setup

1. Navigate to frontend directory:

   ```bash
   cd frontend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start frontend development server:

   ```bash
   npm start
   ```

   Frontend runs on `http://localhost:3000`

## Test Credentials

**Regular User Account:**

- Email: `admin@example.com`
- Password: `Admin12345`

**Admin Account:**

- Email: `sanjay@test.com`
- Password: `123456`

## How to Run Tests

**Prerequisites:** MongoDB must be running on `localhost:27017`

1. Navigate to backend directory:

   ```bash
   cd backend
   ```

2. Run all tests:

   ```bash
   npm test
   ```

3. Run tests in watch mode:

   ```bash
   npm run test:watch
   ```

4. Generate coverage report:
   ```bash
   npm run test:coverage
   ```

**Test Results:**

```
Test Suites: 3 passed, 3 total
Tests:       16 passed, 16 total
Time:        3.687 s
```

**Test Coverage:**

- ✓ Authentication (register/login) - 4 tests
- ✓ Sweet CRUD operations - 5 tests
- ✓ Admin-only authorization - 2 tests
- ✓ Purchase and restock functionality - 5 tests

## API Overview

**Base URL:** `http://localhost:5050/api`

**Authentication Endpoints (Public):**

- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user

**Sweet Endpoints (Protected):**

- `GET /sweets` - Get all sweets (requires auth)
- `GET /sweets/search` - Search sweets by name/category/price (requires auth)
- `POST /sweets` - Create sweet (admin only)
- `PUT /sweets/:id` - Update sweet (admin only)
- `DELETE /sweets/:id` - Delete sweet (admin only)
- `POST /sweets/:id/purchase` - Purchase sweet (user can purchase)
- `POST /sweets/:id/restock` - Restock sweet (admin only)

**Authorization:**

- Include JWT token in header: `Authorization: Bearer <token>`
- Admin operations return 403 Forbidden for non-admin users

For detailed API documentation, see `postman_collection.json`

## Screenshots

### Login Portal

![Login Portal](screenshots/Login-Portal.png)

### Register Portal

![Register Portal](screenshots/Register-Portal.png)

### User Dashboard

![User Dashboard](screenshots/User-Dashboard.png)

### Admin Portal

![Admin Portal](screenshots/Admin-Portal.png)

### Admin Dashboard

![Admin Dashboard](screenshots/Admin-Dashboard.png)

### Add New Sweet Feature

![Add New Sweet](screenshots/Add-New-Sweet-Feature.png)

### Edit Sweet Feature

![Edit Sweet](screenshots/Edit-Existing-Sweet-Feature.png)

## AI Usage Declaration

This project was developed with the assistance of AI tools to support productivity and learning, while all architectural decisions, business logic, and final implementation were done by me.

**AI Tools Used:**
I used AI tools (primarily ChatGPT) in the following ways:

- To help draft initial versions of unit and integration test cases
- To debug failing test cases and understand Jest, Supertest, and MongoDB test isolation issues
- To review code for potential improvements in readability, validation, and error handling

**My Approach:**

- All code was manually written, reviewed, and modified by me
- I did not blindly copy AI-generated code; instead, I treated AI suggestions as a reference and adapted them to fit the project requirements
- The final application design, API behavior, frontend integration, test coverage, and debugging decisions reflect my own understanding and implementation

**Key Takeaway:** AI served as a productivity assistant and learning tool, but all critical decisions, code review, testing, and implementation were performed by me with full understanding of the codebase.

---

## License

ISC

## Author

Sanjay Singh Rawat
