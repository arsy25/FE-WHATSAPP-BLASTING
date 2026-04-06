import axios from 'axios';

const API_BASE = 'http://localhost:3000';

export const api = axios.create({
  baseURL: API_BASE,
});

export const uploadCsv = (file: File) => {
  const formData = new FormData();
  formData.append('csv', file);
  return api.post('/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};

export const uploadImage = (file: File) => {
  const formData = new FormData();
  formData.append('image', file);
  return api.post('/upload-image', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};

export const deleteImage = () => api.delete('/upload-image');

export const startProcess = () => api.post('/start');
export const stopProcess = () => api.post('/stop');
export const getStatus = () => api.get('/status');

export const createWebSocket = () => {
  return new WebSocket('ws://localhost:3000');
};
