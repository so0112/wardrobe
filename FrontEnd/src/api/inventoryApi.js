import api from './axios';

const BASE = '/inventory';

export const getInventory = () => api.get(BASE).then(r => r.data);

export const createItem = (data) => api.post(BASE, data).then(r => r.data);

export const updateQuantity = (id, delta) =>
  api.patch(`${BASE}/${id}/quantity`, { quantity: delta }).then(r => r.data);

export const updateStatus = (id, status) =>
  api.patch(`${BASE}/${id}/status`, { status }).then(r => r.data);

export const deleteItem = (id) => api.delete(`${BASE}/${id}`);
