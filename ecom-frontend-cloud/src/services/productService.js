import api from './api';

export const productService = {
  // Yeh hit karega: http://localhost:5000/api/v1/products
  getAllProducts: async () => {
    const response = await api.get('/products');
    return response.data;
  },

  getProductById: async (id) => {
    const response = await api.get(`/products/${id}`);
    return response.data;
  }
};
