import api from './axios';

export const getOutfits = () => api.get('/api/outfits').then(r => r.data);

export const createOutfit = (clothingItemIds) =>
  api.post('/api/outfits', { clothingItemIds }).then(r => r.data);

export const deleteOutfit = (id) => api.delete(`/api/outfits/${id}`);
