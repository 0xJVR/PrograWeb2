import { api } from './api.js';

export const authService = {
  getProfile: () => api.get('/api/users/profile'),
  updateProfile: (data) => api.put('/api/users/profile', data),
  changePassword: (data) => api.post('/api/users/change-password', data),
  updateProfileColor: (colorIndex) => api.put('/api/users/profile-color', { colorIndex }),
  getGradients: () => api.get('/api/users/gradients'),
  deleteAccount: (password) => api.delete('/api/users/account', { password })
};
