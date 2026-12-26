import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('luna_token');

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API error:', error.response?.data || error.message);

    if (
      error.response?.status === 401 &&
      window.location.pathname !== '/login' &&
      window.location.pathname !== '/signup'
    ) {
      localStorage.removeItem('luna_token');
      localStorage.removeItem('luna_user');
      window.location.href = '/login';
    }

    return Promise.reject(error);
  }
);

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  logout: () => api.post('/auth/logout'),
  getMe: () => api.get('/auth/me'),
};

export const journalAPI = {
  getEntries: (params) => api.get('/journal', { params }),
  createEntry: (data) => api.post('/journal', data),
  updateEntry: (id, data) => api.put(`/journal/${id}`, data),
  deleteEntry: (id) => api.delete(`/journal/${id}`),
  getStats: () => api.get('/journal/stats/summary'),
};

export const cycleAPI = {
  getEntries: (params) => api.get('/cycle', { params }),
  createEntry: (data) => api.post('/cycle', data),
  deleteEntry: (id) => api.delete(`/cycle/${id}`),
  getInsights: () => api.get('/cycle/stats/insights'),
};

export const moodAPI = {
  getMoods: (params) => api.get('/mood', { params }),
  logMood: (data) => api.post('/mood', data),
  getTrends: () => api.get('/mood/trends'),
};

export const chatAPI = {
  sendMessage: (data) => api.post('/chat/message', data),
  getHistory: (params) => api.get('/chat/history', { params }),
  getSessions: () => api.get('/chat/sessions'),
};

export const userAPI = {
  getProfile: () => api.get('/user/profile'),
  updateProfile: (data) => api.put('/user/profile', data),
  changePassword: (data) => api.put('/user/password', data),
  getDashboardStats: () => api.get('/user/dashboard-stats'),
  deleteAccount: () => api.delete('/user/account'),
  saveOnboarding: (data) => api.put('/user/onboarding', data),
};

export const growthAPI = {
  get: () => api.get('/growth'),
};

export default api;