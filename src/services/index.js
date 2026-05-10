import api from './api'

// 用户服务
export const userService = {
  getAll: () => api.get('/user/api/users'),
  getById: (id) => api.get(`/user/api/users/${id}`),
  create: (data) => api.post('/user/api/users', data),
  update: (id, data) => api.put(`/user/api/users/${id}`, data),
  delete: (id) => api.delete(`/user/api/users/${id}`),
}

// 订单服务
export const orderService = {
  getAll: () => api.get('/order/api/orders'),
  getById: (id) => api.get(`/order/api/orders/${id}`),
  getByUserId: (userId) => api.get(`/order/api/orders/user/${userId}`),
  create: (data) => api.post('/order/api/orders', data),
  update: (id, data) => api.put(`/order/api/orders/${id}`, data),
  delete: (id) => api.delete(`/order/api/orders/${id}`),
}

// 商品服务
export const productService = {
  getAll: () => api.get('/product/api/products'),
  getById: (id) => api.get(`/product/api/products/${id}`),
  getByCategory: (category) => api.get(`/product/api/products/category/${category}`),
  create: (data) => api.post('/product/api/products', data),
  update: (id, data) => api.put(`/product/api/products/${id}`, data),
  delete: (id) => api.delete(`/product/api/products/${id}`),
}
