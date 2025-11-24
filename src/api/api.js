import axios from 'axios';

// The user should create a .env file with VITE_API_BASE_URL=http://localhost:3000
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://192.168.100.84:2009';

const api = axios.create({
  baseURL: API_BASE_URL,
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;
