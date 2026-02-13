// API Configuration
const API_CONFIG = {
  // Change this to your backend API URL
  BASE_URL: process.env.REACT_APP_API_URL || 'http://localhost:8081/api',
  
  // Timeout for API requests (in milliseconds)
  TIMEOUT: 30000,
  
  // Token storage key
  TOKEN_KEY: 'lab_asset_token',
  
  // User data storage key
  USER_KEY: 'lab_asset_user',
};

export default API_CONFIG;
