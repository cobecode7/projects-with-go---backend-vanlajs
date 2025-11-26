// ملف API للتعامل مع طلبات الخادم
// هذا الملف يوفر واجهة مركزية للتواصل مع خادم GoCommerce

import axios from 'axios';

// عنوان URL الأساسي للخادم
// في بيئة التطوير، نستخدم localhost:3000
// في بيئة الإنتاج، سيتم استبداله بعنوان الخادم الفعلي
const API_BASE_URL = 'http://localhost:3000';

// إنشاء مثيل من axios مع الإعدادات الأساسية
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// إعداد معالج للطلبات لإضافة التوكن المصادق في ترويسة الطلب
api.interceptors.request.use(
  (config) => {
    // الحصول على التوكن من التخزين المحلي
    const token = localStorage.getItem('token');

    // إذا كان التوكن موجودًا، إضافته إلى ترويسة الطلب
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    // في حالة حدوث خطأ في الطلب
    return Promise.reject(error);
  }
);

// إعداد معالج للاستجابات للتعامل مع الأخطاء
api.interceptors.response.use(
  (response) => {
    // في حالة نجاح الاستجابة
    return response;
  },
  (error) => {
    // في حالة فشل الاستجابة

    // إذا كان الخطأ بسبب انتهاء صلاحية التوكن
    if (error.response && error.response.status === 401) {
      // إزالة التوكن من التخزين المحلي
      localStorage.removeItem('token');

      // إعادة توجيه المستخدم إلى صفحة تسجيل الدخول
      window.location.href = '/login';
    }

    // إرجاع الخطأ للمعالجة في المكونات
    return Promise.reject(error);
  }
);

// دالة لتعيين التوكن
export const setAuthToken = (token) => {
  localStorage.setItem('token', token);
};

// دالة لإزالة التوكن
export const removeAuthToken = () => {
  localStorage.removeItem('token');
};

// دوال API للتعامل مع المنتجات
export const productsAPI = {
  // الحصول على جميع المنتجات
  getAll: (params = '') => api.get(`/products${params}`),

  // الحصول على منتج بواسطة المعرف
  getById: (id) => api.get(`/products/${id}`),

  // البحث عن المنتجات
  search: (query) => api.get(`/products/search?q=${query}`),

  // الحصول على منتجات فئة معينة
  getByCategory: (category) => api.get(`/products?category=${category}`),

  // الحصول على المنتجات المميزة
  getFeatured: () => api.get('/products/featured'),
};

// دوال API للتعامل مع المصادقة
export const authAPI = {
  // تسجيل الدخول
  login: (credentials) => api.post('/auth/login', credentials),

  // تسجيل حساب جديد
  register: (userData) => api.post('/auth/register', userData),

  // الحصول على معلومات المستخدم الحالي
  getCurrentUser: () => api.get('/auth/me'),

  // تحديث معلومات المستخدم
  updateProfile: (userData) => api.put('/auth/profile', userData),

  // تغيير كلمة المرور
  changePassword: (passwords) => api.put('/auth/password', passwords),
};

// دوال API للتعامل مع السلة
export const cartAPI = {
  // الحصول على محتويات السلة
  get: () => api.get('/cart'),

  // إضافة منتج للسلة
  add: (productId, quantity) => api.post('/cart/add', { productId, quantity }),

  // تحديث كمية منتج في السلة
  update: (productId, quantity) => api.put('/cart/update', { productId, quantity }),

  // إزالة منتج من السلة
  remove: (productId) => api.delete(`/cart/remove/${productId}`),

  // تفريغ السلة
  clear: () => api.delete('/cart/clear'),
};

// دوال API للتعامل مع الطلبات
export const ordersAPI = {
  // الحصول على طلبات المستخدم
  getUserOrders: () => api.get('/orders'),

  // الحصول على تفاصيل طلب معين
  getOrderById: (orderId) => api.get(`/orders/${orderId}`),

  // إنشاء طلب جديد
  create: (orderData) => api.post('/orders', orderData),

  // إلغاء طلب
  cancel: (orderId) => api.put(`/orders/${orderId}/cancel`),
};

// دوال API للتعامل مع الفئات
export const categoriesAPI = {
  // الحصول على جميع الفئات
  getAll: () => api.get('/categories'),

  // الحصول على فئة بواسطة المعرف
  getById: (id) => api.get(`/categories/${id}`),
};

export default api;
