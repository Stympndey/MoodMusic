import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
});

export const detectMood = async (text) => {
  const response = await api.post('/mood', { text });
  return response.data;
};

export const getMusicByMood = async (mood) => {
  const response = await api.get(`/music/${mood}`);
  return response.data;
};

export const getAiMusicRecommendations = async (text) => {
  const response = await api.post('/music/ai-recommend', { text });
  return response.data;
};

export const searchYoutube = async (query) => {
  const response = await api.get('/music/search-yt', { params: { q: query } });
  return response.data;
};

export const getHistory = async () => {
  const response = await api.get('/history');
  return response.data;
};

export const saveHistory = async (mood, songs, inputText) => {
  const response = await api.post('/history', { mood, songs, inputText });
  return response.data;
};

export const clearHistory = async () => {
  const response = await api.delete('/history');
  return response.data;
};

export const deleteHistory = async (id) => {
  const response = await api.delete(`/history/${id}`);
  return response.data;
};

export default api;
