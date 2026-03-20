import { api } from './api.js';

export const productService = {
  getAll: () => api.get('/api/products'),
  getById: (id) => api.get(`/api/products/${id}`),
  create: (data) => {
    if (data instanceof FormData) return api.post('/api/products', data);
    return api.post('/api/products', data);
  },
  update: (id, data) => {
    if (data instanceof FormData) return api.put(`/api/products/${id}`, data);
    return api.put(`/api/products/${id}`, data);
  },
  delete: (id) => api.delete(`/api/products/${id}`),
  uploadImage: (id, formData) => api.post(`/api/products/${id}/image`, formData)
};
