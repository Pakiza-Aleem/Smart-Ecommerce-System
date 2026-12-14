// services/api.js - one axios instance shared by the whole app
import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

// runs before every request: attaches the saved JWT if we have one
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('ZENTRO_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const requestUrl = error.config?.url || '';
    const isPublicAuthRequest = /^\/?auth\/(login|register)/.test(requestUrl);

    if (
      error.response?.status === 401 &&
      !isPublicAuthRequest &&
      (localStorage.getItem('ZENTRO_token') || localStorage.getItem('ZENTRO_user'))
    ) {
      localStorage.removeItem('ZENTRO_token');
      localStorage.removeItem('ZENTRO_user');
      window.dispatchEvent(new Event('zentro:session-expired'));
    }

    return Promise.reject(error);
  }
);

export default api;
