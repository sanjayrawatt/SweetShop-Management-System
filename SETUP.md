# SETUP GUIDE

## Quick Start

### 1. Install MongoDB

**For macOS:**
```bash
# Install using Homebrew
brew tap mongodb/brew
brew install mongodb-community

# Start MongoDB service
brew services start mongodb-community
```

**For Linux (Ubuntu/Debian):**
```bash
sudo apt-get install -y mongodb
sudo systemctl start mongodb
sudo systemctl enable mongodb
```

**For Windows:**
- Download MongoDB Community Server from https://www.mongodb.com/try/download/community
- Run the installer and follow the setup wizard
- Start MongoDB service from Services or command line

**Using Docker:**
```bash
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

### 2. Verify MongoDB is Running

```bash
# Check if MongoDB is running
mongosh --eval "db.version()"
# or
mongo --eval "db.version()"
```

### 3. Install Project Dependencies

```bash
npm install
```

### 4. Set Up Environment Variables

The `.env` file is already created with default values:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/sweetshop
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=7d
NODE_ENV=development
```

**IMPORTANT**: Change the `JWT_SECRET` to a secure random string in production!

### 5. Run Tests

```bash
npm test
```

### 6. Start Development Server

```bash
npm run dev
```

The server will start on http://localhost:5000

### 7. Test the API

**Health Check:**
```bash
curl http://localhost:5000/health
```

**Register a User:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "email": "admin@sweetshop.com",
    "password": "admin123"
  }'
```

## Creating an Admin User

By default, all registered users have the "user" role. To create an admin user:

**Option 1: Using MongoDB Shell**
```bash
mongosh sweetshop
db.users.updateOne(
  { email: "admin@sweetshop.com" },
  { $set: { role: "admin" } }
)
```

**Option 2: Modify the code temporarily**
Edit `src/controllers/authController.ts` and change the role to 'admin' for one registration, then change it back.

## Project Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build TypeScript to JavaScript
- `npm start` - Run production build
- `npm test` - Run all tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Generate test coverage report

## Testing with Postman or Thunder Client

Import this collection or use these endpoints:

1. Register: POST http://localhost:5000/api/auth/register
2. Login: POST http://localhost:5000/api/auth/login
3. Get Sweets: GET http://localhost:5000/api/sweets (requires Bearer token)
4. Create Sweet: POST http://localhost:5000/api/sweets (requires admin Bearer token)

## Troubleshooting

### MongoDB Connection Error
- Make sure MongoDB is running: `brew services list` (macOS) or `sudo systemctl status mongodb` (Linux)
- Check if port 27017 is available
- Verify MONGODB_URI in .env file

### Tests Failing
- Ensure MongoDB is running before running tests
- Tests use a separate database: `sweetshop-test`
- Increase test timeout if needed in jest.config.js

### Port Already in Use
- Change PORT in .env file
- Or kill the process using port 5000: `lsof -ti:5000 | xargs kill`

## Next Steps

1. Build the frontend application (React, Vue, or Angular)
2. Deploy to cloud (Heroku, AWS, Vercel)
3. Set up CI/CD pipeline
4. Add more features (order history, payment integration, etc.)

## Notes

- The test database (`sweetshop-test`) is automatically cleaned after tests
- All passwords are hashed using bcryptjs before storage
- JWT tokens expire after 7 days (configurable in .env)
