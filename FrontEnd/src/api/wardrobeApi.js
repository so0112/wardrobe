import api from './axios';

export const wardrobeApi = {
  getItems: (category) =>
    api.get('/api/wardrobe', { params: category ? { category } : {} }).then((r) => r.data),
  addItem: (data) => api.post('/api/wardrobe', data).then((r) => r.data),
  updateItem: (id, data) => api.put(`/api/wardrobe/${id}`, data).then((r) => r.data),
  deleteItem: (id) => api.delete(`/api/wardrobe/${id}`),
};
