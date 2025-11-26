// Product Detail Page JavaScript
import { productAPI } from './api.js';
import { addToCart } from './cart.js';

// DOM Elements
const productDetailContainer = document.getElementById('product-detail-container');
const relatedProductsGrid = document.getElementById('related-products-grid');

// Get product ID from URL
const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get('id');

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    // Load product details
    loadProductDetail();

    // Load related products
    loadRelatedProducts();
});

// Load product details
async function loadProductDetail() {
    if (!productDetailContainer || !productId) return;

    try {
        // Show loading state
        productDetailContainer.innerHTML = '<div class="loading"><span class="spinner"></span> جاري تحميل المنتج...</div>';

        // Get product
        const product = await productAPI.getProduct(productId);

        // Display product details
        productDetailContainer.innerHTML = `
            <div class="product-detail">
                <div class="product-detail-image">
                    <img src="${product.image_url || 'https://via.placeholder.com/500x500'}" alt="${product.name}">
                </div>
                <div class="product-detail-info">
                    <h1 class="product-detail-title">${product.name}</h1>
                    <p class="product-detail-price">${product.price.toFixed(2)} ريال</p>
                    <div class="product-detail-category">
                        <span>الفئة: ${product.category}</span>
                    </div>
                    <div class="product-detail-description">
                        <h3>الوصف</h3>
                        <p>${product.description || 'لا يوجد وصف لهذا المنتج'}</p>
                    </div>
                    <div class="product-detail-stock">
                        <span>الكمية المتوفرة: ${product.stock_quantity}</span>
                    </div>
                    <div class="product-detail-actions">
                        <div class="quantity-selector">
                            <button id="decrease-quantity" class="quantity-btn">-</button>
                            <input type="number" id="quantity-input" value="1" min="1" max="${product.stock_quantity}">
                            <button id="increase-quantity" class="quantity-btn">+</button>
                        </div>
                        <button id="add-to-cart-btn" class="btn btn-primary" data-id="${product.id}">أضف للسلة</button>
                    </div>
                </div>
            </div>
        `;

        // Setup quantity selector
        setupQuantitySelector(product.stock_quantity);

        // Setup add to cart button
        const addToCartBtn = document.getElementById('add-to-cart-btn');
        if (addToCartBtn) {
            addToCartBtn.addEventListener('click', () => {
                const quantity = parseInt(document.getElementById('quantity-input').value);
                addToCart(parseInt(productId), quantity);
            });
        }
    } catch (error) {
        productDetailContainer.innerHTML = `<p class="error">حدث خطأ: ${error.message}</p>`;
        console.error("Error loading product:", error);
    }
}

// Setup quantity selector
function setupQuantitySelector(maxQuantity) {
    const decreaseBtn = document.getElementById('decrease-quantity');
    const increaseBtn = document.getElementById('increase-quantity');
    const quantityInput = document.getElementById('quantity-input');

    if (!decreaseBtn || !increaseBtn || !quantityInput) return;

    // Decrease quantity
    decreaseBtn.addEventListener('click', () => {
        let currentValue = parseInt(quantityInput.value);
        if (currentValue > 1) {
            quantityInput.value = currentValue - 1;
        }
    });

    // Increase quantity
    increaseBtn.addEventListener('click', () => {
        let currentValue = parseInt(quantityInput.value);
        if (currentValue < maxQuantity) {
            quantityInput.value = currentValue + 1;
        }
    });

    // Validate input
    quantityInput.addEventListener('change', () => {
        let value = parseInt(quantityInput.value);
        if (isNaN(value) || value < 1) {
            quantityInput.value = 1;
        } else if (value > maxQuantity) {
            quantityInput.value = maxQuantity;
        }
    });
}

// Load related products
async function loadRelatedProducts() {
    if (!relatedProductsGrid) return;

    try {
        // Get products (in a real app, you might want to get products from the same category)
        const products = await productAPI.getProducts('', true, 1, 4);

        // Check if products is an array or an object with data property
        const productsArray = Array.isArray(products) ? products : (products.data || []);

        // Display related products
        if (productsArray.length === 0) {
            relatedProductsGrid.innerHTML = '<p class="no-products">لا توجد منتجات ذات صلة</p>';
        } else {
            let html = '';

            for (const product of productsArray) {
                // Skip the current product
                if (product.id == productId) continue;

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

            if (html === '') {
                relatedProductsGrid.innerHTML = '<p class="no-products">لا توجد منتجات ذات صلة</p>';
            } else {
                relatedProductsGrid.innerHTML = html;

                // Add event listeners to add to cart buttons
                document.querySelectorAll('.add-to-cart').forEach(btn => {
                    btn.addEventListener('click', () => {
                        const productId = btn.getAttribute('data-id');
                        addToCart(parseInt(productId));
                    });
                });
            }
        }
    } catch (error) {
        relatedProductsGrid.innerHTML = `<p class="error">حدث خطأ: ${error.message}</p>`;
        console.error("Error loading related products:", error);
    }
}
