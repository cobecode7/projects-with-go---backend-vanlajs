
import api from '../services/api.js';
import { addToCart, updateCartUI } from '../stores/cart.js';
import { showNotification } from '../utils/notifications.js';

const ProductDetail = async (productId) => {
  try {
    // Fetch product details from API
    const response = await api.get(`/products/${productId}`);
    const product = response.data;

    const handleAddToCart = () => {
      const quantity = parseInt(document.getElementById('quantity').value) || 1;

      // Add the product to cart with the specified quantity
      for (let i = 0; i < quantity; i++) {
        addToCart(product);
      }

      updateCartUI();
      showNotification(`${product.name} added to cart`, 'success');
    };

    const handleQuantityChange = (delta) => {
      const quantityInput = document.getElementById('quantity');
      let quantity = parseInt(quantityInput.value) || 1;
      quantity = Math.max(1, quantity + delta);
      quantityInput.value = quantity;
    };

    return `
      <div class="container mx-auto px-4 py-8">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <!-- Product Images -->
          <div class="space-y-4">
            <div class="carousel w-full">
              <div id="slide1" class="carousel-item relative w-full">
                <div class="h-96 bg-base-200 flex items-center justify-center">
                  <span class="text-8xl font-bold">${product.name.charAt(0)}</span>
                </div>
                <div class="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2">
                  <a href="#slide4" class="btn btn-circle">❮</a>
                  <a href="#slide2" class="btn btn-circle">❯</a>
                </div>
              </div>
            </div>
          </div>

          <!-- Product Details -->
          <div class="space-y-4">
            <div>
              <h1 class="text-3xl font-bold">${product.name}</h1>
            </div>

            <div class="flex items-baseline space-x-2">
              <span class="text-3xl font-bold">$${parseFloat(product.price).toFixed(2)}</span>
              ${product.compare_price ? `
                <span class="text-lg line-through text-gray-500">$${parseFloat(product.compare_price).toFixed(2)}</span>
                <div class="badge badge-error">${Math.round((1 - parseFloat(product.price) / parseFloat(product.compare_price)) * 100)}% OFF</div>
              ` : ''}
            </div>

            <div class="py-4">
              <p class="text-gray-700">
                ${product.description || 'No description available'}
              </p>
            </div>

            <div class="divider"></div>

            <!-- Product Options -->
            <div class="space-y-4">
              <div>
                <h3 class="font-semibold mb-2">Quantity</h3>
                <div class="flex items-center space-x-2">
                  <button class="btn btn-sm btn-circle" onclick="(${handleQuantityChange})(-1)">-</button>
                  <input type="number" id="quantity" value="1" min="1" class="input input-bordered w-20 text-center" />
                  <button class="btn btn-sm btn-circle" onclick="(${handleQuantityChange})(1)">+</button>
                </div>
              </div>
            </div>

            <div class="divider"></div>

            <!-- Actions -->
            <div class="flex space-x-4">
              <button class="btn btn-primary flex-grow" onclick="${handleAddToCart}">Add to Cart</button>
              <button class="btn btn-outline">❤️</button>
            </div>

            <div class="py-4">
              <div class="flex items-center space-x-2 text-sm">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 ${product.quantity > 0 ? 'text-green-500' : 'text-red-500'}" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  ${product.quantity > 0 
                    ? '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />'
                    : '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />'}
                </svg>
                <span>${product.quantity > 0 ? 'In Stock' : 'Out of Stock'}</span>
              </div>
              <div class="flex items-center space-x-2 text-sm mt-2">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span>Free delivery on orders over $100</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Product Tabs -->
        <div class="mt-12">
          <div class="tabs tabs-boxed">
            <a class="tab tab-active">Description</a>
            <a class="tab">Specifications</a>
            <a class="tab">Reviews</a>
          </div>

          <div class="mt-6 p-6 bg-base-100 rounded-lg shadow">
            <h3 class="text-xl font-bold mb-4">Product Description</h3>
            <p class="text-gray-700 mb-4">
              ${product.description || 'No description available'}
            </p>

            <h4 class="font-bold mt-6 mb-2">Product Details:</h4>
            <ul class="list-disc list-inside space-y-2 text-gray-700">
              <li>SKU: ${product.sku || 'N/A'}</li>
              <li>Weight: ${product.weight ? `${parseFloat(product.weight).toFixed(2)} lbs` : 'N/A'}</li>
              <li>Category: ${product.category_name || 'N/A'}</li>
              ${product.needs_shipping ? '<li>Requires shipping</li>' : '<li>Digital product - no shipping required</li>'}
            </ul>
          </div>
        </div>
      </div>
    `;
  } catch (error) {
    console.error('Error fetching product details:', error);

    return `
      <div class="container mx-auto px-4 py-8">
        <div class="alert alert-error">
          <svg xmlns="http://www.w3.org/2000/svg" class="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>Failed to load product details. Please try again later.</span>
        </div>
      </div>
    `;
  }
};

export default ProductDetail;
