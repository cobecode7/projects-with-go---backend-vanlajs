// Products Page JavaScript
// productAPI will be available from api.js via window.productAPI
// addToCart will be available from cart.js via window

// DOM Elements
const productsGrid = document.getElementById('products-grid');
const pagination = document.getElementById('pagination');
const categoryFilter = document.getElementById('category-filter');
const sortFilter = document.getElementById('sort-filter');
const searchFilter = document.getElementById('search-filter');
const applyFiltersBtn = document.getElementById('apply-filters');

// Current page and filters
let currentPage = 1;
let currentCategory = '';
let currentSort = 'newest';
let currentSearch = '';

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    // Load products
    loadProducts();
    
    // Load categories
    loadCategories();

    // Setup filter event listeners
    setupFilters();
});

// Load categories from API
async function loadCategories() {
    if (!categoryFilter) return;

    try {
        const response = await productAPI.getCategories();
        const categories = response.data || [];
        
        // Clear existing options except the first one
        while (categoryFilter.options.length > 1) {
            categoryFilter.remove(1);
        }
        
        // Add categories from API
        categories.forEach(category => {
            const option = document.createElement('option');
            option.value = category;
            option.textContent = category;
            categoryFilter.appendChild(option);
        });
    } catch (error) {
        console.error("Error loading categories:", error);
    }
}

// Setup filter event listeners
function setupFilters() {
    // Setup search with debounce for instant search
    if (searchFilter) {
        let searchTimeout;
        searchFilter.addEventListener('input', () => {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                currentSearch = searchFilter.value;
                currentPage = 1;
                loadProducts();
            }, 500);
        });
    }

    if (applyFiltersBtn) {
        applyFiltersBtn.addEventListener('click', () => {
            // Get filter values
            currentCategory = categoryFilter.value;
            currentSort = sortFilter.value;
            currentSearch = searchFilter.value;

            // Reset to first page
            currentPage = 1;

            // Reload products
            loadProducts();
        });
    }
}

// Load products
async function loadProducts() {
    if (!productsGrid) return;

    try {
        // Show loading state
        productsGrid.innerHTML = '<div class="loading"><span class="spinner"></span> جاري تحميل المنتجات...</div>';

        // Get products
        const products = await productAPI.getProducts(currentCategory, true, currentPage, 12, currentSort, currentSearch);
        
        // Check if products is an array or an object with data property
        const productsArray = Array.isArray(products) ? products : (products.data || []);

        // Display products
        if (productsArray.length === 0) {
            productsGrid.innerHTML = '<p class="no-products">لا توجد منتجات حالياً</p>';
            pagination.innerHTML = '';
        } else {
            let html = '';

            for (const product of productsArray) {
                html += `
                    <div class="product-card">
                        <div class="product-image">
                            <img src="${product.image_url || 'https://via.placeholder.com/300x200'}" alt="${product.name}">
                        </div>
                        <div class="product-info">
                            <h3 class="product-title">${product.name}</h3>
                            <p class="product-price">${product.price.toFixed(2)} ريال</p>
                            <div class="product-actions">
                                <button class="add-to-cart" data-id="${product.id}">أضف للسلة</button>
                                <a href="product.html?id=${product.id}" class="view-details">التفاصيل</a>
                            </div>
                        </div>
                    </div>
                `;
            }

            productsGrid.innerHTML = html;

            // Add event listeners to add to cart buttons
            document.querySelectorAll('.add-to-cart').forEach(btn => {
                btn.addEventListener('click', () => {
                    const productId = btn.getAttribute('data-id');
                    addToCart(parseInt(productId));
                });
            });

            // Update pagination
            updatePagination();
        }
    } catch (error) {
        productsGrid.innerHTML = `<p class="error">حدث خطأ: ${error.message}</p>`;
        console.error("Error loading products:", error);
    }
}

// Update pagination
function updatePagination() {
    if (!pagination) return;

    // Simple pagination with just next/prev buttons
    // In a real app, you might want to get the total number of pages from the API

    let html = '';

    // Previous button
    if (currentPage > 1) {
        html += `<button class="pagination-btn prev-page" data-page="${currentPage - 1}"><i class="fas fa-chevron-right"></i> السابق</button>`;
    }

    // Page numbers (simplified - in a real app, you'd calculate these based on total pages)
    html += `<span class="pagination-current">الصفحة ${currentPage}</span>`;

    // Next button
    html += `<button class="pagination-btn next-page" data-page="${currentPage + 1}">التالي <i class="fas fa-chevron-left"></i></button>`;

    pagination.innerHTML = html;

    // Add event listeners
    document.querySelectorAll('.pagination-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            currentPage = parseInt(btn.getAttribute('data-page'));
            loadProducts();
        });
    });
}
