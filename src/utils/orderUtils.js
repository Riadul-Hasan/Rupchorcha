export const saveOrder = (orderData) => {
  const orders = JSON.parse(localStorage.getItem('rupchorcha_orders') || '[]');
  orders.push(orderData);
  localStorage.setItem('rupchorcha_orders', JSON.stringify(orders));
  return orderData;
};

export const getOrder = (orderId) => {
  const orders = JSON.parse(localStorage.getItem('rupchorcha_orders') || '[]');
  return orders.find(order => order.orderId === orderId);
};

export const getAllOrders = () => {
  return JSON.parse(localStorage.getItem('rupchorcha_orders') || '[]');
};

export const generateOrderId = () => {
  return 'ORD' + Date.now() + Math.random().toString(36).substr(2, 5).toUpperCase();
};