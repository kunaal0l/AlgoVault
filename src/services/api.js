import axios from 'axios';

// API Configuration
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('algovault_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('algovault_token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Authentication API
export const authAPI = {
  login: async (email, password) => {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  },

  signup: async (name, email, password) => {
    const response = await api.post('/auth/signup', { name, email, password });
    return response.data;
  },

  verifyToken: async (token) => {
    const response = await api.get('/auth/verify', {
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data.user;
  },

  updateProfile: async (userData) => {
    const response = await api.put('/auth/profile', userData);
    return response.data.user;
  },

  changePassword: async (currentPassword, newPassword) => {
    const response = await api.put('/auth/password', { currentPassword, newPassword });
    return response.data;
  },

  forgotPassword: async (email) => {
    const response = await api.post('/auth/forgot-password', { email });
    return response.data;
  },

  resetPassword: async (token, newPassword) => {
    const response = await api.post('/auth/reset-password', { token, newPassword });
    return response.data;
  }
};

// Problems API
export const problemsAPI = {
  getAll: async () => {
    const response = await api.get('/problems');
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/problems/${id}`);
    return response.data;
  },

  create: async (problemData) => {
    const response = await api.post('/problems', problemData);
    return response.data;
  },

  update: async (id, problemData) => {
    const response = await api.put(`/problems/${id}`, problemData);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/problems/${id}`);
    return response.data;
  },

  getStats: async () => {
    const response = await api.get('/problems/stats');
    return response.data;
  }
};

// Templates API
export const templatesAPI = {
  getAll: async () => {
    const response = await api.get('/templates');
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/templates/${id}`);
    return response.data;
  },

  create: async (templateData) => {
    const response = await api.post('/templates', templateData);
    return response.data;
  },

  update: async (id, templateData) => {
    const response = await api.put(`/templates/${id}`, templateData);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/templates/${id}`);
    return response.data;
  }
};

// Settings API
export const settingsAPI = {
  get: async () => {
    const response = await api.get('/settings');
    return response.data;
  },

  update: async (settingsData) => {
    const response = await api.put('/settings', settingsData);
    return response.data;
  }
};

// Data Export/Import API
export const dataAPI = {
  export: async () => {
    const response = await api.get('/data/export');
    return response.data;
  },

  import: async (data) => {
    const response = await api.post('/data/import', data);
    return response.data;
  }
};

// Demo data for development (when backend is not available)
export const demoAPI = {
  login: async (email, password) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    if (email === 'demo@algovault.com' && password === 'demo123') {
      return {
        token: 'demo_token_123',
        user: {
          id: '1',
          name: 'Demo User',
          email: 'demo@algovault.com',
          createdAt: new Date().toISOString()
        }
      };
    }
    throw new Error('Invalid credentials');
  },

  signup: async (name, email, password) => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return {
      token: 'demo_token_123',
      user: {
        id: '1',
        name,
        email,
        createdAt: new Date().toISOString()
      }
    };
  },

  verifyToken: async (token) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    if (token === 'demo_token_123') {
      return {
        id: '1',
        name: 'Demo User',
        email: 'demo@algovault.com',
        createdAt: new Date().toISOString()
      };
    }
    throw new Error('Invalid token');
  }
};

export default api; 