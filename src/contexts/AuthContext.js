import React, { createContext, useContext, useState, useEffect } from 'react';
import { authAPI, demoAPI } from '../services/api';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(localStorage.getItem('algovault_token'));

  useEffect(() => {
    const initializeAuth = async () => {
      if (token) {
        try {
          // Verify token and get user data
          try {
            const userData = await authAPI.verifyToken(token);
            setUser(userData);
          } catch (apiError) {
            console.log('Backend not available, using demo API');
            const userData = await demoAPI.verifyToken(token);
            setUser(userData);
          }
        } catch (error) {
          console.error('Token verification failed:', error);
          // Clear invalid token
          localStorage.removeItem('algovault_token');
          setToken(null);
        }
      }
      setLoading(false);
    };

    initializeAuth();
  }, [token]);

  const login = async (email, password) => {
    try {
      // Use real API (fallback to demo API if backend is not available)
      try {
        const response = await authAPI.login(email, password);
        const { token: newToken, user: userData } = response;
        
        localStorage.setItem('algovault_token', newToken);
        setToken(newToken);
        setUser(userData);
        
        return userData;
      } catch (apiError) {
        console.log('Backend not available, using demo API');
        const response = await demoAPI.login(email, password);
        const { token: newToken, user: userData } = response;
        
        localStorage.setItem('algovault_token', newToken);
        setToken(newToken);
        setUser(userData);
        
        return userData;
      }
    } catch (error) {
      throw new Error(error.message || 'Login failed');
    }
  };

  const signup = async (name, email, password) => {
    try {
      // Use real API (fallback to demo API if backend is not available)
      try {
        const response = await authAPI.signup(name, email, password);
        const { token: newToken, user: userData } = response;
        
        localStorage.setItem('algovault_token', newToken);
        setUser(userData);
        setToken(newToken);
        
        return userData;
      } catch (apiError) {
        console.log('Backend not available, using demo API');
        const response = await demoAPI.signup(name, email, password);
        const { token: newToken, user: userData } = response;
        
        localStorage.setItem('algovault_token', newToken);
        setToken(newToken);
        setUser(userData);
        
        return userData;
      }
    } catch (error) {
      throw new Error(error.message || 'Signup failed');
    }
  };

  const logout = () => {
    localStorage.removeItem('algovault_token');
    setToken(null);
    setUser(null);
  };

  const updateProfile = async (userData) => {
    try {
      const updatedUser = await authAPI.updateProfile(userData);
      setUser(updatedUser);
      return updatedUser;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Profile update failed');
    }
  };

  const changePassword = async (currentPassword, newPassword) => {
    try {
      await authAPI.changePassword(currentPassword, newPassword);
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Password change failed');
    }
  };

  const value = {
    user,
    loading,
    isAuthenticated: !!user,
    login,
    signup,
    logout,
    updateProfile,
    changePassword
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}; 