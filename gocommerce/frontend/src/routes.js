// ملف التوجيه الرئيسي لتطبيق GoCommerce
// هذا الملف يحدد المسارات المختلفة في التطبيق ويربطها بالمكونات المناسبة

import Home from './pages/Home.svelte';
import Products from './pages/Products.svelte';
import ProductDetail from './pages/ProductDetail.svelte';
import Cart from './pages/Cart.svelte';
import Login from './pages/Login.svelte';
import Register from './pages/Register.svelte';
import Profile from './pages/Profile.svelte';
import Checkout from './pages/Checkout.svelte';
import Orders from './pages/Orders.svelte';
import OrderDetail from './pages/OrderDetail.svelte';
import NotFound from './pages/NotFound.svelte';
import ProtectedRoute from './components/auth/ProtectedRoute.svelte';

// تعريف المسارات المتاحة في التطبيق
// كل مسار يتكون من:
// - pattern: النمط الذي يطابق عنوان URL
// - component: المكون الذي سيتم عرضه عند تطابق النمط
const routes = {
  // الصفحة الرئيسية
  '/': Home,

  // صفحات المنتجات
  '/products': Products,
  '/products/:id': ProductDetail,  // :id هو معامل متغير يمثل معرف المنتج

  // صفحة السلة
  '/cart': Cart,

  // صفحات المصادقة
  '/login': Login,
  '/register': Register,

  // صفحات محمية (تتطلب تسجيل الدخول)
  '/profile': {
    component: ProtectedRoute,
    props: { component: Profile }
  },
  '/checkout': {
    component: ProtectedRoute,
    props: { component: Checkout }
  },
  '/orders': {
    component: ProtectedRoute,
    props: { component: Orders }
  },
  '/orders/:id': {
    component: ProtectedRoute,
    props: { component: OrderDetail }
  },

  // صفحة 404 للصفحات غير الموجودة
  '*': NotFound
};

export default routes;
