import axios from 'axios';

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000' });

export const saveSettings = (data) => api.post('/api/settings', data);

export const getSettings = () => api.get('/api/settings');
export const uploadModel = (file) => {
  const data = new FormData();
  data.append('model', file);
  return api.post('/api/models', data);
};