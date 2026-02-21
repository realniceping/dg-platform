import axios, { type AxiosInstance } from 'axios';

// Определяем базовый URL для API
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

// Создаем инстанс Axios
const http: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  // withCredentials: true, // Для отправки cookies
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Добавляем interceptor для установки токена при каждом запросе
http.interceptors.request.use((config) => {
  const token = localStorage.getItem("auth_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default http;
