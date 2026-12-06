import axios from 'axios';

// Every API call for MenuBoard lives in this one module.
// The API address is set in one place, here.
const api = axios.create({
  baseURL: 'http://localhost:3000',
});

export const getItems = async (search = '') => {
  const response = await api.get('/menuitems', {
    params: search ? { search } : {},
  });
  return response.data;
};

export const getItem = async (itemId) => {
  const response = await api.get(`/menuitems/${itemId}`);
  return response.data;
};

export const getCategories = async () => {
  const response = await api.get('/categories');
  return response.data;
};

export const getItemsByCategory = async (categoryId) => {
  const response = await api.get(`/categories/${categoryId}/menuitems`);
  return response.data;
};

export const createItem = async (item) => {
  const response = await api.post('/menuitems', item);
  return response.data;
};

export const updateItem = async (itemId, item) => {
  const response = await api.put(`/menuitems/${itemId}`, item);
  return response.data;
};

export const deleteItem = async (itemId) => {
  const response = await api.delete(`/menuitems/${itemId}`);
  return response.data;
};
