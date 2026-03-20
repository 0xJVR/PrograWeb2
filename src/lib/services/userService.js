import { api } from './api.js';

export const userService = {
  getAll: () => api.get('/api/admin/users'),
  update: (id, data) => api.put(`/api/admin/users/${id}`, data),
  delete: (id) => api.delete(`/api/admin/users/${id}`),
  getStats: () => api.get('/api/admin/stats')
};
