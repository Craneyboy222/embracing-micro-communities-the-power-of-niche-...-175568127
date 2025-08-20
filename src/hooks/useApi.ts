import axios, { AxiosInstance, AxiosRequestConfig } from 'axios';

export const useApi = (): AxiosInstance => {
  const api = axios.create({
    baseURL: process.env.REACT_APP_API_URL,
  });

  api.interceptors.request.use((config: AxiosRequestConfig) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  api.interceptors.response.use(
    response => response,
    error => {
      // Handle error globally
      return Promise.reject(error);
    }
  );

  return api;
};