import api from './api';
import API_CONFIG from '../config/api';
import { jwtDecode } from 'jwt-decode';

const authService = {
  // Login
  login: async (credentials) => {
    try {
      const response = await api.post('/auth/login', credentials);
      const { token, user } = response.data;
      
      localStorage.setItem(API_CONFIG.TOKEN_KEY, token);
      localStorage.setItem(API_CONFIG.USER_KEY, JSON.stringify(user));
      
      return { token, user };
    } catch (error) {
      throw error;
    }
  },

  // Logout
  logout: () => {
    localStorage.removeItem(API_CONFIG.TOKEN_KEY);
    localStorage.removeItem(API_CONFIG.USER_KEY);
    window.location.href = '/login';
  },

  // Get current user from localStorage
  getCurrentUser: () => {
    try {
      const userStr = localStorage.getItem(API_CONFIG.USER_KEY);
      return userStr ? JSON.parse(userStr) : null;
    } catch (error) {
      return null;
    }
  },

  // Get token from localStorage
  getToken: () => {
    return localStorage.getItem(API_CONFIG.TOKEN_KEY);
  },

  // Check if user is authenticated
  isAuthenticated: () => {
    const token = authService.getToken();
    if (!token) return false;

    try {
      const decoded = jwtDecode(token);
      if (decoded.exp * 1000 < Date.now()) {
        authService.logout();
        return false;
      }
      return true;
    } catch (error) {
      authService.logout();
      return false;
    }
  },

  // Verify token with backend
  verifyToken: async () => {
    try {
      const response = await api.get('/auth/verify');
      return response.data;
    } catch (error) {
      authService.logout();
      throw error;
    }
  },
};

export default authService;
