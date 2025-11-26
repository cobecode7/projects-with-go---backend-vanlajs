// Product Detail Page JavaScript
// productAPI will be available from api.js via window.productAPI
// addToCart will be available from cart.js via window

// DOM Elements
const productDetailContainer = document.querySelector('.product-detail-container');
const relatedProducts = document.getElementById('related-products');

// Get product ID from URL
const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get('id');

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    if (productId) {
        loadProduct();
        loadRelatedProducts();
    } else {
        // Redirect to products page if no ID is provided
        window.location.href = 'products.html';
    }
});

// Load product details
async function loadProduct() {
    if (!productDetailContainer) return;

    try {
        // Show loading state
        productDetailContainer.innerHTML = '<div class="loading"><span class="spinner"></span> جاري تحميل المنتج...</div>';

        // Get product
        const product = await productAPI.getProduct(productId);

        // Display product
        productDetailContainer.innerHTML = `
            <div class="product-detail">
                <div class="product-detail-image">
                    <img src="${product.image_url || 'https://via.placeholder.com/500x500'}" alt="${product.name}">
                </div>
                <div class="product-detail-info">
                    <h1 class="product-detail-title">${product.name}</h1>
                    <div class="product-detail-price">${product.price.toFixed(2)} ريال</div>
                    <div class="product-detail-category">الفئة: ${product.category || 'غير محدد'}</div>
                    <div class="product-detail-stock">الكمية المتاحة: ${product.stock_quantity}</div>
                    <div class="product-detail-description">
                        <h3>الوصف</h3>
                        <p>${product.description || 'لا يوجد وصف متاح'}</p>
                    </div>
                    <div class="product-detail-actions">
                        <div class="quantity-selector">
                            <button class="quantity-btn decrease-quantity">-</button>
                            <input type="number" id="product-quantity" class="quantity-input" value="1" min="1" max="${product.stock_quantity}">
                            <button class="quantity-btn increase-quantity">+</button>
                        </div>
                        <button id="add-to-cart-btn" class="btn btn-primary">أضف للسلة</button>
                    </div>
                </div>
            </div>
        `;

        // Add event listeners
        const decreaseBtn = document.querySelector('.decrease-quantity');
        const increaseBtn = document.querySelector('.increase-quantity');
        const quantityInput = document.getElementById('product-quantity');
        const addToCartBtn = document.getElementById('add-to-cart-btn');

        if (decreaseBtn && increaseBtn && quantityInput) {
            decreaseBtn.addEventListener('click', () => {
                const currentValue = parseInt(quantityInput.value);
                if (currentValue > 1) {
                    quantityInput.value = currentValue - 1;
                }
            });

            increaseBtn.addEventListener('click', () => {
                const currentValue = parseInt(quantityInput.value);
                const maxValue = parseInt(quantityInput.getAttribute('max'));
                if (currentValue < maxValue) {
                    quantityInput.value = currentValue + 1;
                }
            });
        }

        if (addToCartBtn) {
            addToCartBtn.addEventListener('click', () => {
                const quantity = parseInt(quantityInput.value);
                addToCart(parseInt(productId), quantity);
            });
        }
    } catch (error) {
        productDetailContainer.innerHTML = `<p class="error">حدث خطأ: ${error.message}</p>`;
    }
}

// Load related products
async function loadRelatedProducts() {
    if (!relatedProducts) return;

    try {
        // Show loading state
        relatedProducts.innerHTML = '<div class="loading"><span class="spinner"></span> جاري تحميل المنتجات ذات الصلة...</div>';

        // Get products (in a real app, you might want to get products from the same category)
        const products = await productAPI.getProducts('', true, 1, 4, 'newest'); // Get 4 active products, sorted by newest
        
        // Check if products is an array or an object with data property
        const productsArray = Array.isArray(products) ? products : (products.data || []);

        // Display products
        if (productsArray.length === 0) {
            relatedProducts.innerHTML = '<p class="no-products">لا توجد منتجات ذات صلة</p>';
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

            relatedProducts.innerHTML = html;

            // Add event listeners to add to cart buttons
            document.querySelectorAll('.add-to-cart').forEach(btn => {
                btn.addEventListener('click', () => {
                    const productId = btn.getAttribute('data-id');
                    addToCart(parseInt(productId));
                });
            });
        }
    } catch (error) {
        relatedProducts.innerHTML = `<p class="error">حدث خطأ: ${error.message}</p>`;
        console.error("Error loading related products:", error);
    }
}
