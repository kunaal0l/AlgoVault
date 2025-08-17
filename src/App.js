import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Sidebar from './components/Sidebar';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import ProblemsList from './pages/ProblemsList';
import AddProblem from './pages/AddProblem';
import Templates from './pages/Templates';
import Settings from './pages/Settings';
import Statistics from './pages/Statistics';
import ProblemDetails from './pages/ProblemDetails';
import Profile from './pages/Profile';
import './App.css';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            
            {/* Protected Routes */}
            <Route path="/*" element={
              <ProtectedRoute>
                <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
                  <Sidebar />
                  <main className="flex-1 ml-64 overflow-auto">
                    <div className="p-6">
                      <Routes>
                        <Route path="/" element={<Dashboard />} />
                        <Route path="/problems" element={<ProblemsList />} />
                        <Route path="/problems/:id" element={<ProblemDetails />} />
                        <Route path="/add-problem" element={<AddProblem />} />
                        <Route path="/templates" element={<Templates />} />
                        <Route path="/stats" element={<Statistics />} />
                        <Route path="/settings" element={<Settings />} />
                        <Route path="/profile" element={<Profile />} />
                      </Routes>
                    </div>
                  </main>
                </div>
              </ProtectedRoute>
            } />
          </Routes>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App; 