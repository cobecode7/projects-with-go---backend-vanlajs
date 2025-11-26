// Main JavaScript File
// productAPI will be available from api.js via window.productAPI
// isLoggedIn will be available from auth.js via window
// addToCart and refreshCartCount will be available from cart.js via window

// DOM Elements
const featuredProducts = document.getElementById('featured-products');
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const nav = document.querySelector('.nav');

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    // Load featured products
    loadFeaturedProducts();

    // Setup mobile menu
    setupMobileMenu();

    // Update cart count
    refreshCartCount();
});

// Setup mobile menu
function setupMobileMenu() {
    if (mobileMenuToggle && nav) {
        mobileMenuToggle.addEventListener('click', () => {
            nav.classList.toggle('active');
        });
    }
}

// Load featured products
async function loadFeaturedProducts() {
    if (!featuredProducts) return;

    try {
        // Show loading state
        featuredProducts.innerHTML = '<div class="loading"><span class="spinner"></span> جاري تحميل المنتجات...</div>';

        // Get products
        const products = await productAPI.getProducts('', true, 1, 8); // Get 8 active products
        
        // Check if products is an array or an object with data property
        const productsArray = Array.isArray(products) ? products : (products.data || []);

        // Display products
        if (productsArray.length === 0) {
            featuredProducts.innerHTML = '<p class="no-products">لا توجد منتجات حالياً</p>';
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

            featuredProducts.innerHTML = html;

            // Add event listeners to add to cart buttons
            document.querySelectorAll('.add-to-cart').forEach(btn => {
                btn.addEventListener('click', () => {
                    const productId = btn.getAttribute('data-id');
                    addToCart(parseInt(productId));
                });
            });
        }
    } catch (error) {
        featuredProducts.innerHTML = `<p class="error">حدث خطأ: ${error.message}</p>`;
        console.error("Error loading featured products:", error);
    }
}
