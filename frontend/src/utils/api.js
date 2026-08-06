import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('truthlens_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('truthlens_token');
      localStorage.removeItem('truthlens_user');
      if (!window.location.pathname.includes('/login')) {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  },
);

export const authAPI = {
  register: (data) => api.post('/api/auth/register', data),
  login: (data) => api.post('/api/auth/login', data),
  me: () => api.get('/api/auth/me'),
};

export const verifyAPI = {
  single: (formData) => api.post('/api/verify/single', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  batch: (formData) => api.post('/api/verify/batch', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
};

export const historyAPI = {
  getAll: () => api.get('/api/history'),
  getOne: (id) => api.get(`/api/history/${id}`),
  delete: (id) => api.delete(`/api/history/${id}`),
};

export const reportsAPI = {
  getMetadata: (caseId) => api.get(`/api/report/${caseId}`),
  download: (caseId) => api.get(`/api/download/${caseId}`, { responseType: 'blob' }),
  downloadBatch: (caseIds) => api.post('/api/download/batch', { case_ids: caseIds }, { responseType: 'blob' }),
};

export default api;
