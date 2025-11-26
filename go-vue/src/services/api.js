
import axios from 'axios';

// Create axios instance
const apiClient = axios.create({
  baseURL: process.env.NODE_ENV === 'production' ? process.env.VUE_APP_API_URL : '/api/v1',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add a request interceptor to include the token
apiClient.interceptors.request.use(
  config => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  error => {
    return Promise.reject(error);
  }
);

// Add a response interceptor to handle common errors
apiClient.interceptors.response.use(
  response => response,
  error => {
    if (error.response && error.response.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (credentials) => apiClient.post('/login', credentials),
  register: (userData) => apiClient.post('/register', userData),
  getProfile: () => apiClient.get('/profile'),
  updateProfile: (userData) => apiClient.put('/profile', userData),
  changePassword: (passwordData) => apiClient.put('/change-password', passwordData),
};

// Admin API
export const adminAPI = {
  getUsers: (params) => apiClient.get('/admin/users', { params }),
  updateUserStatus: (userId, userData) => apiClient.put(`/admin/users/${userId}`, userData),
};

export default apiClient;
