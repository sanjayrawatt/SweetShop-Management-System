# Sweet Shop Management System

A full-stack RESTful API application for managing a sweet shop built with Node.js, TypeScript, Express, and MongoDB following Test-Driven Development (TDD) practices.

## Features

- **User Authentication**: JWT-based authentication with registration and login
- **Role-Based Access Control**: Admin and regular user roles
- **Sweet Management**: CRUD operations for sweet items
- **Inventory Management**: Purchase and restock functionality
- **Search & Filter**: Search sweets by name, category, and price range
- **Comprehensive Testing**: Full test coverage with Jest and Supertest

## Tech Stack

- **Backend**: Node.js, TypeScript, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Testing**: Jest, Supertest
- **Password Hashing**: bcryptjs
- **Development**: Nodemon, ts-node

## Prerequisites

- Node.js (v16 or higher)
- MongoDB (running locally or cloud instance)
- npm or yarn

## Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <your-repository-url>
   cd SweetShop-Management-System
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/sweetshop
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   JWT_EXPIRES_IN=7d
   NODE_ENV=development
   ```

4. **Start MongoDB**
   
   Make sure MongoDB is running:
   ```bash
   # If using local MongoDB
   mongod
   ```

5. **Run the application**
   
   Development mode:
   ```bash
   npm run dev
   ```
   
   Production mode:
   ```bash
   npm run build
   npm start
   ```

## Running Tests

Run all tests:
```bash
npm test
```

Run tests in watch mode:
```bash
npm run test:watch
```

Generate coverage report:
```bash
npm run test:coverage
```

## API Endpoints

### Authentication

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### Sweets (Protected Routes)

#### Get All Sweets
```http
GET /api/sweets
Authorization: Bearer <token>
```

#### Search Sweets
```http
GET /api/sweets/search?name=chocolate&category=cake&minPrice=10&maxPrice=50
Authorization: Bearer <token>
```

#### Create Sweet (Admin Only)
```http
POST /api/sweets
Authorization: Bearer <admin-token>
Content-Type: application/json

{
  "name": "Chocolate Cake",
  "category": "Cake",
  "price": 25.99,
  "quantity": 50,
  "description": "Delicious chocolate cake"
}
```

#### Update Sweet (Admin Only)
```http
PUT /api/sweets/:id
Authorization: Bearer <admin-token>
Content-Type: application/json

{
  "name": "Updated Chocolate Cake",
  "price": 29.99,
  "quantity": 60
}
```

#### Delete Sweet (Admin Only)
```http
DELETE /api/sweets/:id
Authorization: Bearer <admin-token>
```

#### Purchase Sweet
```http
POST /api/sweets/:id/purchase
Authorization: Bearer <token>
Content-Type: application/json

{
  "quantity": 2
}
```

#### Restock Sweet (Admin Only)
```http
POST /api/sweets/:id/restock
Authorization: Bearer <admin-token>
Content-Type: application/json

{
  "quantity": 50
}
```

### Health Check
```http
GET /health
```

## Project Structure

```
SweetShop-Management-System/
├── src/
│   ├── __tests__/          # Test files
│   │   ├── auth.test.ts
│   │   └── sweets.test.ts
│   ├── config/             # Configuration files
│   │   └── database.ts
│   ├── controllers/        # Route controllers
│   │   ├── authController.ts
│   │   └── sweetController.ts
│   ├── middleware/         # Custom middleware
│   │   └── auth.ts
│   ├── models/            # Mongoose models
│   │   ├── User.ts
│   │   └── Sweet.ts
│   ├── routes/            # Express routes
│   │   ├── authRoutes.ts
│   │   └── sweetRoutes.ts
│   ├── types/             # TypeScript type definitions
│   │   └── index.ts
│   ├── utils/             # Utility functions
│   │   └── jwt.ts
│   ├── app.ts             # Express app setup
│   └── server.ts          # Server entry point
├── .env                   # Environment variables
├── .gitignore
├── jest.config.js         # Jest configuration
├── package.json
├── tsconfig.json          # TypeScript configuration
└── README.md
```

## My AI Usage

### AI Tools Used

I used **Cursor AI** (powered by Claude and GPT-4) throughout this project development.

### How I Used AI

1. **Project Structure & Boilerplate**
   - Used AI to generate the initial TypeScript configuration and project structure
   - Generated boilerplate code for Express app setup with proper TypeScript types
   - Created initial package.json scripts and dependencies

2. **Model Development**
   - AI assisted in creating Mongoose schemas with proper TypeScript interfaces
   - Generated validation logic and schema methods (e.g., password hashing, comparePassword)
   - Helped resolve TypeScript type conflicts between Mongoose Document and custom interfaces

3. **Test-Driven Development**
   - AI generated comprehensive test suites following TDD principles
   - Created test cases for all API endpoints covering success and error scenarios
   - Assisted in setting up Jest and Supertest configurations

4. **Controller Logic**
   - Used AI to generate RESTful API controller functions
   - Implemented error handling patterns consistently across controllers
   - Created validation logic for request bodies

5. **Middleware & Authentication**
   - AI helped implement JWT authentication middleware
   - Generated role-based authorization logic
   - Created token generation and verification utilities

6. **Code Review & Debugging**
   - Used AI to identify and fix TypeScript compilation errors
   - Resolved Mongoose pre-hook callback issues
   - Fixed type compatibility problems between interfaces

### Reflection on AI Impact

**Positive Impacts:**
- **Accelerated Development**: AI significantly reduced development time, especially for boilerplate code and test generation
- **Best Practices**: AI suggested industry-standard patterns for error handling, validation, and authentication
- **Learning Tool**: Helped me understand TypeScript advanced types and Mongoose integration better
- **Consistency**: Maintained consistent code style and structure across the project

**Challenges & Manual Interventions:**
- Had to manually fix TypeScript type errors that AI initially suggested incorrectly
- Adjusted test timeout configurations for MongoDB operations
- Modified some AI-generated code to follow personal coding preferences
- Verified and tested all AI-generated logic to ensure correctness

**My Approach:**
1. I used AI as a "pair programmer" - generating initial code that I reviewed and refined
2. All code was manually tested and understood before committing
3. I made conscious decisions about which AI suggestions to accept or modify
4. Used AI for documentation and comments to maintain code clarity

**Key Takeaway**: AI is an excellent productivity tool that accelerates development, but human oversight, testing, and understanding remain crucial. I treated AI-generated code as a starting point that required validation, testing, and often refinement.

## Development Workflow (TDD)

This project follows Test-Driven Development principles:

1. **Red**: Write failing tests first
2. **Green**: Implement minimal code to pass tests
3. **Refactor**: Improve code while keeping tests passing

All commits follow this pattern with clear commit messages indicating TDD progression.

## License

ISC

## Author

Sanjay Singh Rawat
