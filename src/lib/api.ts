import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
      window.location.href = '/admin/login';
    }
    return Promise.reject(error);
  }
);

export default api;

export interface Product {
  id: string;
  key: string;
  nameEn: string;
  nameId: string;
  nameAr: string;
  nameJp: string;
  nameZh: string;
  descEn: string;
  descId: string;
  descAr: string;
  descJp: string;
  descZh: string;
  types: string;
  packaging: string;
  market: string;
  image: string;
  isActive: boolean;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  company?: string;
  subject: string;
  message: string;
  status: 'NEW' | 'READ' | 'REPLIED' | 'ARCHIVED';
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'ADMIN' | 'EDITOR';
  createdAt: string;
}

export const authAPI = {
  login: (email: string, password: string) =>
    api.post('/auth/login', { email, password }),
  register: (email: string, password: string, name: string) =>
    api.post('/auth/register', { email, password, name }),
  getProfile: () => api.get('/auth/profile'),
};

export const productAPI = {
  getAll: (active?: boolean) =>
    api.get<Product[]>('/products', { params: { active } }),
  getById: (id: string) => api.get<Product>(`/products/${id}`),
  create: (data: Partial<Product>) => api.post<{ product: Product }>('/products', data),
  update: (id: string, data: Partial<Product>) =>
    api.put<{ product: Product }>(`/products/${id}`, data),
  delete: (id: string) => api.delete(`/products/${id}`),
  reorder: (products: { id: string; order: number }[]) =>
    api.patch('/products/reorder', { products }),
};

export const contactAPI = {
  submit: (data: {
    name: string;
    email: string;
    company?: string;
    subject: string;
    message: string;
  }) => api.post('/contact', data),
  getAll: (status?: string, page?: number, limit?: number) =>
    api.get<{
      messages: ContactMessage[];
      pagination: { page: number; limit: number; total: number; totalPages: number };
    }>('/contact', { params: { status, page, limit } }),
  getById: (id: string) => api.get<ContactMessage>(`/contact/${id}`),
  updateStatus: (id: string, status: string, notes?: string) =>
    api.patch(`/contact/${id}/status`, { status, notes }),
  delete: (id: string) => api.delete(`/contact/${id}`),
};
