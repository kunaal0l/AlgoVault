# AlgoVault - Competitive Programming Tracker

A full-stack web application to help competitive programmers track their progress, save learnings, and store code/templates efficiently.

## 🌟 Features

### 🔐 Authentication & User Management
- **User Registration & Login** with JWT authentication
- **Profile Management** - Update name, email, and password
- **Secure Password Handling** with bcrypt hashing
- **Session Management** with automatic token verification

### 📝 Problem Management
- **Add Problems** with title, platform, difficulty, status, and tags
- **Code Editor** with C++ syntax highlighting and auto-completion
- **Problem Details** with full CRUD operations
- **Filtering & Search** by platform, difficulty, status, and tags
- **Problem Statistics** and progress tracking

### 📊 Analytics & Statistics
- **Dashboard Overview** with key metrics
- **Interactive Charts** using Recharts
- **Progress Visualization** by difficulty, platform, and tags
- **Weekly Streaks** and activity tracking
- **Date Range Filtering** for historical analysis

### 📋 Code Templates
- **Template Management** with categories
- **Code Editor Integration** for template editing
- **Copy to Clipboard** functionality
- **Template Organization** by problem types

### 🎨 User Experience
- **Dark/Light Mode** toggle with persistent preferences
- **Responsive Design** for all screen sizes
- **Modern UI** with Tailwind CSS
- **Smooth Animations** and transitions

### ⚙️ Settings & Data Management
- **User Preferences** for code editor and theme
- **Data Export/Import** functionality
- **Backup & Restore** capabilities
- **Local Storage** with optional backend sync

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Frontend Setup
```bash
# Install dependencies
npm install

# Start development server
npm start
```

The frontend will be available at `http://localhost:3000`

### Backend Setup (Optional)
```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file (see backend/README.md for details)
# Start development server
npm run dev
```

The backend API will be available at `http://localhost:5000`

## 🔧 Configuration

### Environment Variables

#### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:5000/api
```

#### Backend (.env)
```env
NODE_ENV=development
PORT=5000
JWT_SECRET=your-super-secret-jwt-key
FRONTEND_URL=http://localhost:3000
```

## 📱 Demo Account

For testing purposes, you can use:
- **Email**: demo@algovault.com
- **Password**: demo123

## 🏗️ Architecture

### Frontend
- **React 18** with functional components and hooks
- **React Router** for client-side routing
- **Tailwind CSS** for styling
- **Recharts** for data visualization
- **React Ace** for code editing
- **Axios** for API communication

### Backend
- **Node.js** with Express.js
- **JWT** for authentication
- **bcrypt** for password hashing
- **Express Validator** for input validation
- **CORS** and **Helmet** for security
- **Rate Limiting** for API protection

### Data Storage
- **LocalStorage** for frontend data persistence
- **In-memory storage** for backend (demo mode)
- **Optional database integration** (MongoDB/PostgreSQL)

## 🔒 Security Features

- JWT Token Authentication
- Password Hashing with bcrypt
- Input Validation and Sanitization
- CORS Protection
- Rate Limiting
- Security Headers (Helmet)
- XSS Protection

## 📊 API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/verify` - Verify JWT token
- `PUT /api/auth/profile` - Update user profile
- `PUT /api/auth/password` - Change password

### Problems
- `GET /api/problems` - Get all problems
- `POST /api/problems` - Create new problem
- `PUT /api/problems/:id` - Update problem
- `DELETE /api/problems/:id` - Delete problem
- `GET /api/problems/stats` - Get statistics

### Templates
- `GET /api/templates` - Get all templates
- `POST /api/templates` - Create new template
- `PUT /api/templates/:id` - Update template
- `DELETE /api/templates/:id` - Delete template

### Data Management
- `GET /api/data/export` - Export user data
- `POST /api/data/import` - Import user data

## 🎯 Use Cases

### For Competitive Programmers
1. **Track Progress**: Log problems you've attempted or solved
2. **Organize Learning**: Tag problems by concepts (DP, Greedy, etc.)
3. **Store Solutions**: Save your C++ code with syntax highlighting
4. **Analyze Performance**: View statistics and progress over time
5. **Manage Templates**: Store and organize code templates

### Example Workflow
1. Solve "Longest Increasing Subsequence" on LeetCode
2. Add it to AlgoVault with tags: "DP", "Binary Search"
3. Set status: "Solved", Difficulty: "Medium"
4. Paste your C++ solution with notes
5. View it in your dashboard and tag analytics

## 🛠️ Development

### Project Structure
```
algovault/
├── src/
│   ├── components/     # Reusable UI components
│   ├── pages/         # Page components
│   ├── contexts/      # React contexts (Auth, Theme)
│   ├── services/      # API services
│   ├── utils/         # Utility functions
│   └── App.js         # Main application
├── backend/
│   ├── routes/        # API route handlers
│   ├── middleware/    # Express middleware
│   └── server.js      # Main server file
└── README.md
```

### Available Scripts

#### Frontend
- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests
- `npm eject` - Eject from Create React App

#### Backend
- `npm run dev` - Start development server with nodemon
- `npm start` - Start production server

## 🚀 Deployment

### Frontend (Netlify/Vercel)
1. Build the project: `npm run build`
2. Deploy the `build` folder
3. Set environment variables

### Backend (Heroku/Railway)
1. Set up environment variables
2. Deploy to your preferred platform
3. Configure CORS for your frontend domain

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Built with ❤️ for the competitive programming community
- Icons from [Lucide React](https://lucide.dev/)
- Charts powered by [Recharts](https://recharts.org/)
- Code editor by [Ace](https://ace.c9.io/)

---

**AlgoVault** - Your Competitive Programming Journey, Organized! 🎯 