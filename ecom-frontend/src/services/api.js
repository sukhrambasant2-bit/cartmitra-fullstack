import axios from 'axios';

// Backend route ke hisab se baseURL ko /api/v1 par set kiya (mismatch door karne ke liye)
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// ==========================================
// NEW HANDSHAKE INTERCEPTOR FOR CHAPTER 86
// ==========================================
// Har request se pehle automatic local storage se token check karke header mein attach karega
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token'); // Browser memory se token uthaya
    if (token) {
      config.headers.Authorization = `Bearer ${token}`; // standard format attach kiya
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data?.message || error.message);
    return Promise.reject(error);
  }
);

export default api;
