// src/lib/api.ts
import axios from 'axios';

const api = axios.create({
  baseURL: process.env.API_URL || 'http://localhost:3000/', 
  withCredentials: true, 
});

export default api;
