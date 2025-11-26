
import api from '../services/api.js';
import { addToCart, updateCartUI } from '../stores/cart.js';
import { showNotification } from '../utils/notifications.js';

const Home = async () => {
  try {
    // Fetch featured products from API
    const response = await api.get('/products/featured');
    const products = response.data;

    const handleAddToCart = (product) => {
      addToCart(product);
      updateCartUI();
    };

    return `
      <div class="hero min-h-screen bg-base-200">
        <div class="hero-content text-center">
          <div class="max-w-md">
            <h1 class="text-5xl font-bold">Welcome to GoCommerce</h1>
            <p class="py-6">Your one-stop shop for all your needs</p>
            <a href="#/products" class="btn btn-primary">Get Started</a>
          </div>
        </div>
      </div>

      <div class="container mx-auto px-4 py-8">
        <h2 class="text-3xl font-bold mb-6 text-center">Featured Products</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          ${products.map(product => `
            <div class="card bg-base-100 shadow-xl">
              <figure>
                <div class="h-48 bg-base-200 flex items-center justify-center">
                  <span class="text-4xl font-bold">${product.name.charAt(0)}</span>
                </div>
              </figure>
              <div class="card-body">
                <h2 class="card-title">${product.name}</h2>
                <p>${product.description || 'No description available'}</p>
                <div class="card-actions justify-between">
                  <div class="text-xl font-bold">$${parseFloat(product.price).toFixed(2)}</div>
                  <button class="btn btn-primary" onclick="(${handleAddToCart})(${JSON.stringify(product).replace(/"/g, '&quot;')})">Add to Cart</button>
                </div>
              </div>
            </div>
          `).join('')}
        </div>

        ${products.length === 0 ? `
          <div class="text-center py-8">
            <p class="text-lg">No featured products available at the moment.</p>
            <a href="#/products" class="btn btn-primary mt-4">View All Products</a>
          </div>
        ` : ''}
      </div>
    `;
  } catch (error) {
    console.error('Error fetching featured products:', error);

    return `
      <div class="hero min-h-screen bg-base-200">
        <div class="hero-content text-center">
          <div class="max-w-md">
            <h1 class="text-5xl font-bold">Welcome to GoCommerce</h1>
            <p class="py-6">Your one-stop shop for all your needs</p>
            <a href="#/products" class="btn btn-primary">Get Started</a>
          </div>
        </div>
      </div>

      <div class="container mx-auto px-4 py-8">
        <div class="alert alert-error">
          <svg xmlns="http://www.w3.org/2000/svg" class="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>Failed to load featured products. Please try again later.</span>
        </div>
      </div>
    `;
  }
};

export default Home;

