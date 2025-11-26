
import Navigo from 'navigo';
import Home from '../pages/Home.js';
import Products from '../pages/Products.js';
import ProductDetail from '../pages/ProductDetail.js';
import Cart from '../pages/Cart.js';
import Login from '../pages/Login.js';
import Register from '../pages/Register.js';
import Profile from '../pages/Profile.js';

const Router = () => {
  const router = new Navigo('/', { hashStrategy: true });

  router.on({
    '/': async () => {
      const appContent = document.getElementById('app-content');
      appContent.innerHTML = await Home();
    },
    '/products': async () => {
      const appContent = document.getElementById('app-content');
      appContent.innerHTML = await Products();
    },
    '/products/:id': async (params) => {
      const appContent = document.getElementById('app-content');
      appContent.innerHTML = await ProductDetail(params.data.id);
    },
    '/cart': () => {
      const appContent = document.getElementById('app-content');
      appContent.innerHTML = Cart();
    },
    '/login': () => {
      const appContent = document.getElementById('app-content');
      appContent.innerHTML = Login();
    },
    '/register': () => {
      const appContent = document.getElementById('app-content');
      appContent.innerHTML = Register();
    },
    '/profile': () => {
      const appContent = document.getElementById('app-content');
      appContent.innerHTML = Profile();
    }
  });

  router.notFound(() => {
    const appContent = document.getElementById('app-content');
    appContent.innerHTML = '<div class="hero min-h-screen bg-base-200"><div class="hero-content text-center"><div class="max-w-md"><h1 class="text-5xl font-bold">404</h1><p class="py-6">Page not found</p></div></div></div>';
  });

  router.resolve();
};

export default Router;

