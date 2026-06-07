import axios from 'axios';
import type { AxiosRequestConfig, AxiosResponse } from 'axios';
import { mockRequest } from '@/mocks/handlers';

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';

const request = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 10000,
});

request.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

request.interceptors.response.use(
  (response: AxiosResponse) => {
    return response.data;
  },
  (error) => {
    console.error('Request error:', error);
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
    }
    return Promise.reject(error);
  }
);

async function http<T>(config: AxiosRequestConfig): Promise<T> {
  if (USE_MOCK) {
    return mockRequest<T>({
      url: config.url || '',
      method: config.method || 'GET',
      params: config.params,
      data: config.data,
    });
  }
  return request<T>(config) as unknown as Promise<T>;
}

export const api = {
  get: <T>(url: string, params?: Record<string, any>) => 
    http<T>({ url, method: 'GET', params }),
  
  post: <T>(url: string, data?: any) => 
    http<T>({ url, method: 'POST', data }),
  
  put: <T>(url: string, data?: any) => 
    http<T>({ url, method: 'PUT', data }),
  
  delete: <T>(url: string) => 
    http<T>({ url, method: 'DELETE' }),
};

export default request;
