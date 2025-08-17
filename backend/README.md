# AlgoVault Backend API

Backend server for AlgoVault - Competitive Programming Tracker

## Features

- 🔐 JWT Authentication
- 👤 User Management (Signup, Login, Profile)
- 📝 Problem Management (CRUD operations)
- 📋 Code Templates Management
- ⚙️ User Settings
- 📊 Statistics & Analytics
- 📤 Data Export/Import

## Setup

1. **Install Dependencies**
   ```bash
   cd backend
   npm install
   ```

2. **Environment Variables**
   Create a `.env` file in the backend directory:
   ```env
   NODE_ENV=development
   PORT=5000
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   FRONTEND_URL=http://localhost:3000
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/verify` - Verify JWT token
- `PUT /api/auth/profile` - Update user profile
- `PUT /api/auth/password` - Change password

### Problems
- `GET /api/problems` - Get all problems
- `GET /api/problems/:id` - Get problem by ID
- `POST /api/problems` - Create new problem
- `PUT /api/problems/:id` - Update problem
- `DELETE /api/problems/:id` - Delete problem
- `GET /api/problems/stats` - Get problem statistics

### Templates
- `GET /api/templates` - Get all templates
- `GET /api/templates/:id` - Get template by ID
- `POST /api/templates` - Create new template
- `PUT /api/templates/:id` - Update template
- `DELETE /api/templates/:id` - Delete template

### Settings
- `GET /api/settings` - Get user settings
- `PUT /api/settings` - Update user settings

### Data
- `GET /api/data/export` - Export user data
- `POST /api/data/import` - Import user data

## Demo Account

For testing purposes, you can use:
- **Email**: demo@algovault.com
- **Password**: demo123

## Security Features

- JWT Token Authentication
- Password Hashing (bcrypt)
- Rate Limiting
- CORS Protection
- Helmet Security Headers
- Input Validation

## Development Notes

- Currently uses in-memory storage for demo purposes
- Replace with MongoDB/PostgreSQL for production
- Add proper error logging
- Implement refresh tokens
- Add email verification
- Add password reset functionality

## Production Deployment

1. Set `NODE_ENV=production`
2. Use a strong JWT_SECRET
3. Set up a proper database
4. Configure CORS for your domain
5. Set up SSL/TLS
6. Add monitoring and logging 