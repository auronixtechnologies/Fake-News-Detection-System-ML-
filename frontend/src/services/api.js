import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const predict = (article) => {
  return api.post('/api/predict/', article);
};

export const getHistory = () => {
  return api.get('/api/history/');
};

export const addToHistory = (record) => {
  return api.post('/api/history/add', record);
};

export const clearHistory = () => {
  return api.delete('/api/history/clear');
};

export const healthCheck = () => {
  return api.get('/api/predict/health');
};

export default api;
