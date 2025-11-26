
import api from '../services/api.js';
import { addToCart, updateCartUI } from '../stores/cart.js';
import { showNotification } from '../utils/notifications.js';

const Products = async () => {
  try {
    // Show loading state
    const loadingSpinner = `
      <div class="flex justify-center items-center h-64">
        <div class="loading loading-spinner loading-lg"></div>
      </div>
    `;

    // Fetch products and categories from API
    const [productsResponse, categoriesResponse] = await Promise.all([
      api.get('/products'),
      api.get('/categories')
    ]);

    const products = productsResponse.data;
    const categories = categoriesResponse.data;

    // State for pagination
    let currentPage = 1;
    const productsPerPage = 9;
    let filteredProducts = [...products];

    const handleAddToCart = (product) => {
      addToCart(product);
      updateCartUI();
    };

    const handleCategoryFilter = (categoryId) => {
      const filteredProducts = categoryId 
        ? products.filter(product => product.category_id === categoryId)
        : products;

      renderProducts(filteredProducts);
    };

    const handleSort = (sortType) => {
      let sortedProducts = [...products];

      switch(sortType) {
        case 'price-low-high':
          sortedProducts.sort((a, b) => parseFloat(a.price) - parseFloat(b.price));
          break;
        case 'price-high-low':
          sortedProducts.sort((a, b) => parseFloat(b.price) - parseFloat(a.price));
          break;
        case 'newest':
          sortedProducts.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
          break;
        default:
          // Default sorting
          break;
      }

      renderProducts(sortedProducts);
    };

    const renderProducts = (productsToRender) => {
      const productsGrid = document.getElementById('products-grid');
      if (!productsGrid) return;

      productsGrid.innerHTML = productsToRender.map(product => `
        <div class="card bg-base-100 shadow-xl">
          <figure>
            <div class="h-48 bg-base-200 flex items-center justify-center">
              <span class="text-4xl font-bold">${product.name.charAt(0)}</span>
            </div>
          </figure>
          <div class="card-body">
            <h2 class="card-title">${product.name}</h2>
            ${product.is_featured ? '<div class="badge badge-secondary">FEATURED</div>' : ''}
            <p>${product.description || 'No description available'}</p>
            <div class="card-actions justify-between items-center">
              <div>
                <span class="text-xl font-bold">$${parseFloat(product.price).toFixed(2)}</span>
                ${product.compare_price ? `<span class="text-sm line-through text-gray-500 ml-2">$${parseFloat(product.compare_price).toFixed(2)}</span>` : ''}
              </div>
              <button class="btn btn-primary" onclick="(${handleAddToCart})(${JSON.stringify(product).replace(/"/g, '&quot;')})">Add to Cart</button>
            </div>
          </div>
        </div>
      `).join('');
    };

    return `
      <div class="container mx-auto px-4 py-8">
        <h1 class="text-4xl font-bold mb-8 text-center">All Products</h1>

        <div class="flex flex-col md:flex-row gap-8">
          <!-- Filters sidebar -->
          <div class="w-full md:w-1/4">
            <div class="bg-base-100 rounded-lg shadow p-6">
              <h2 class="text-xl font-bold mb-4">Filters</h2>

              <!-- Category filter -->
              <div class="mb-6">
                <h3 class="font-semibold mb-2">Categories</h3>
                <div class="form-control">
                  <label class="label cursor-pointer">
                    <span class="label-text">All Products</span>
                    <input type="radio" name="category" class="radio radio-primary" checked onchange="(${handleCategoryFilter})(null)" />
                  </label>
                </div>
                ${categories.map(category => `
                  <div class="form-control">
                    <label class="label cursor-pointer">
                      <span class="label-text">${category.name}</span>
                      <input type="radio" name="category" class="radio radio-primary" onchange="(${handleCategoryFilter})('${category.id}')" />
                    </label>
                  </div>
                `).join('')}
              </div>

              <!-- Price range filter -->
              <div class="mb-6">
                <h3 class="font-semibold mb-2">Price Range</h3>
                <div class="form-control">
                  <label class="label">
                    <span class="label-text">Min Price</span>
                  </label>
                  <input type="number" id="min-price" placeholder="0" class="input input-bordered" />
                </div>
                <div class="form-control mt-4">
                  <label class="label">
                    <span class="label-text">Max Price</span>
                  </label>
                  <input type="number" id="max-price" placeholder="1000" class="input input-bordered" />
                </div>
              </div>

              <button class="btn btn-primary w-full" onclick="() => {
                const minPrice = parseFloat(document.getElementById('min-price').value) || 0;
                const maxPrice = parseFloat(document.getElementById('max-price').value) || Infinity;
                const filtered = products.filter(p => {
                  const price = parseFloat(p.price);
                  return price >= minPrice && price <= maxPrice;
                });
                (${renderProducts})(filtered);
              }">Apply Filters</button>
            </div>
          </div>

          <!-- Products grid -->
          <div class="w-full md:w-3/4">
            <div class="flex justify-between items-center mb-6">
              <div class="text-sm">
                Showing ${products.length} products
              </div>
              <div class="dropdown">
                <label tabindex="0" class="btn m-1">Sort By</label>
                <ul tabindex="0" class="dropdown-content menu p-2 shadow bg-base-100 rounded-box w-52">
                  <li><a onclick="(${handleSort})('price-low-high')">Price: Low to High</a></li>
                  <li><a onclick="(${handleSort})('price-high-low')">Price: High to Low</a></li>
                  <li><a onclick="(${handleSort})('newest')">Newest First</a></li>
                </ul>
              </div>
            </div>

            <div id="products-grid" class="grid grid-cols-1 md:grid-cols-3 gap-6">
              ${products.map(product => `
                <div class="card bg-base-100 shadow-xl">
                  <figure>
                    <div class="h-48 bg-base-200 flex items-center justify-center">
                      <span class="text-4xl font-bold">${product.name.charAt(0)}</span>
                    </div>
                  </figure>
                  <div class="card-body">
                    <h2 class="card-title">${product.name}</h2>
                    ${product.is_featured ? '<div class="badge badge-secondary">FEATURED</div>' : ''}
                    <p>${product.description || 'No description available'}</p>
                    <div class="card-actions justify-between items-center">
                      <div>
                        <span class="text-xl font-bold">$${parseFloat(product.price).toFixed(2)}</span>
                        ${product.compare_price ? `<span class="text-sm line-through text-gray-500 ml-2">$${parseFloat(product.compare_price).toFixed(2)}</span>` : ''}
                      </div>
                      <button class="btn btn-primary" onclick="(${handleAddToCart})(${JSON.stringify(product).replace(/"/g, '&quot;')})">Add to Cart</button>
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>

            ${products.length === 0 ? `
              <div class="text-center py-8">
                <p class="text-lg">No products found.</p>
                <button class="btn btn-primary mt-4" onclick="(${handleCategoryFilter})(null)">Clear Filters</button>
              </div>
            ` : ''}
          </div>
        </div>
      </div>
    `;
  } catch (error) {
    console.error('Error fetching products:', error);

    return `
      <div class="container mx-auto px-4 py-8">
        <h1 class="text-4xl font-bold mb-8 text-center">All Products</h1>

        <div class="alert alert-error">
          <svg xmlns="http://www.w3.org/2000/svg" class="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>Failed to load products. Please try again later.</span>
        </div>
      </div>
    `;
  }
};

export default Products;
