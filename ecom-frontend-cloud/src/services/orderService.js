import api from './api';

export const orderService = {
  // Direct instant order create karne ke liye (Cart page se bypass)
  createOrderFromCart: async (userId, shippingAddress) => {
    // Aapke backend ka Direct Checkout endpoint: /api/v1/orders/checkout
    const response = await api.post('/orders/checkout', {
      userId,
      shippingAddress,
      productId: "65ece9173c3f8e1234567890", // Ek static testing product ID ya direct mapping
      price: 7998, // Aapka Grand Total local price payload ke taur par
      quantity: 1
    });
    return response.data;
  }
};
