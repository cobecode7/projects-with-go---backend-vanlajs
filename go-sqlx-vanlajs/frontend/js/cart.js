// Cart Module
// cartAPI will be available from api.js via window.cartAPI
// isLoggedIn and showAlert will be available from auth.js via window

// DOM Elements
const cartCount = document.querySelector('.cart-count');

// Update cart count in header
function updateCartCount(count) {
    if (cartCount) {
        cartCount.textContent = count;
    }
}

// Get cart count from localStorage or API
async function getCartCount() {
    if (!isLoggedIn()) {
        // If not logged in, get from localStorage
        const cartItems = JSON.parse(localStorage.getItem('cartItems') || '[]');
        return cartItems.reduce((total, item) => total + item.quantity, 0);
    } else {
        // If logged in, get from API
        try {
            const cart = await cartAPI.getCart();
            return cart.items.reduce((total, item) => total + item.quantity, 0);
        } catch (error) {
            console.error('Error getting cart:', error);
            return 0;
        }
    }
}

// Update cart count in UI
async function refreshCartCount() {
    const count = await getCartCount();
    updateCartCount(count);
}

// Add product to cart
async function addToCart(productId, quantity = 1) {
    if (!isLoggedIn()) {
        // If not logged in, add to localStorage
        const cartItems = JSON.parse(localStorage.getItem('cartItems') || '[]');

        // Check if product already in cart
        const existingItem = cartItems.find(item => item.product_id === productId);

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cartItems.push({
                product_id: productId,
                quantity
            });
        }

        // Save to localStorage
        localStorage.setItem('cartItems', JSON.stringify(cartItems));

        // Update cart count
        refreshCartCount();

        showAlert('تمت إضافة المنتج إلى السلة', 'success');
    } else {
        // If logged in, add to cart via API
        try {
            await cartAPI.addToCart(productId, quantity);

            // Update cart count
            refreshCartCount();

            showAlert('تمت إضافة المنتج إلى السلة', 'success');
        } catch (error) {
            showAlert(error.message, 'danger');
        }
    }
}

// Load cart items
async function loadCartItems() {
    const cartItemsContainer = document.getElementById('cart-items');

    if (!cartItemsContainer) return;

    // Show loading state
    cartItemsContainer.innerHTML = '<div class="loading"><span class="spinner"></span> جاري تحميل السلة...</div>';

    try {
        let cartItems;

        if (!isLoggedIn()) {
            // If not logged in, get from localStorage
            cartItems = JSON.parse(localStorage.getItem('cartItems') || '[]');

            // Get product details for each item
            for (const item of cartItems) {
                try {
                    const product = await productAPI.getProduct(item.product_id);
                    item.product = product;
                } catch (error) {
                    console.error('Error getting product:', error);
                }
            }
        } else {
            // If logged in, get from API
            const cart = await cartAPI.getCart();
            cartItems = cart.items;
        }

        // Display cart items
        if (cartItems.length === 0) {
            cartItemsContainer.innerHTML = '<p class="empty-cart">السلة فارغة</p>';
            updateCartTotal(0);
        } else {
            let html = '';
            let total = 0;

            for (const item of cartItems) {
                const subtotal = item.quantity * (item.product ? item.product.price : 0);
                total += subtotal;

                html += `
                    <div class="cart-item" data-id="${item.id || item.product_id}">
                        <div class="cart-item-image">
                            <img src="${item.product ? item.product.image_url || 'https://via.placeholder.com/100x100' : 'https://via.placeholder.com/100x100'}" alt="${item.product ? item.product.name : 'Product'}">
                        </div>
                        <div class="cart-item-details">
                            <h3 class="cart-item-title">${item.product ? item.product.name : 'Product'}</h3>
                            <p class="cart-item-price">${item.product ? item.product.price.toFixed(2) : '0.00'} ريال</p>
                        </div>
                        <div class="cart-item-quantity">
                            <button class="quantity-btn decrease-quantity" data-id="${item.id || item.product_id}">-</button>
                            <span class="quantity-value">${item.quantity}</span>
                            <button class="quantity-btn increase-quantity" data-id="${item.id || item.product_id}">+</button>
                        </div>
                        <div class="cart-item-subtotal">
                            ${subtotal.toFixed(2)} ريال
                        </div>
                        <div class="cart-item-actions">
                            <button class="remove-item" data-id="${item.id || item.product_id}">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>
                `;
            }

            cartItemsContainer.innerHTML = html;
            updateCartTotal(total);

            // Add event listeners
            document.querySelectorAll('.decrease-quantity').forEach(btn => {
                btn.addEventListener('click', decreaseQuantity);
            });

            document.querySelectorAll('.increase-quantity').forEach(btn => {
                btn.addEventListener('click', increaseQuantity);
            });

            document.querySelectorAll('.remove-item').forEach(btn => {
                btn.addEventListener('click', removeItem);
            });
        }
    } catch (error) {
        cartItemsContainer.innerHTML = `<p class="error">حدث خطأ: ${error.message}</p>`;
    }
}

// Update cart total
function updateCartTotal(total) {
    const cartTotal = document.getElementById('cart-total');
    if (cartTotal) {
        cartTotal.textContent = `${total.toFixed(2)} ريال`;
    }
}

// Decrease item quantity
async function decreaseQuantity(e) {
    const itemId = e.target.getAttribute('data-id');
    const quantityValue = e.target.nextElementSibling;
    let quantity = parseInt(quantityValue.textContent);

    if (quantity > 1) {
        quantity--;

        if (!isLoggedIn()) {
            // If not logged in, update localStorage
            const cartItems = JSON.parse(localStorage.getItem('cartItems') || '[]');
            const item = cartItems.find(item => item.product_id == itemId);

            if (item) {
                item.quantity = quantity;
                localStorage.setItem('cartItems', JSON.stringify(cartItems));

                // Update UI
                quantityValue.textContent = quantity;

                // Update subtotal
                const cartItem = e.target.closest('.cart-item');
                const cartItemPrice = parseFloat(cartItem.querySelector('.cart-item-price').textContent);
                const subtotal = quantity * cartItemPrice;
                cartItem.querySelector('.cart-item-subtotal').textContent = `${subtotal.toFixed(2)} ريال`;

                // Update total
                const cartItems = document.querySelectorAll('.cart-item');
                let total = 0;

                for (const item of cartItems) {
                    const subtotalText = item.querySelector('.cart-item-subtotal').textContent;
                    total += parseFloat(subtotalText);
                }

                updateCartTotal(total);
            }
        } else {
            // If logged in, update via API
            try {
                await cartAPI.updateCartItem(itemId, quantity);

                // Reload cart
                loadCartItems();
            } catch (error) {
                showAlert(error.message, 'danger');
            }
        }

        // Update cart count
        refreshCartCount();
    }
}

// Increase item quantity
async function increaseQuantity(e) {
    const itemId = e.target.getAttribute('data-id');
    const quantityValue = e.target.previousElementSibling;
    let quantity = parseInt(quantityValue.textContent);

    quantity++;

    if (!isLoggedIn()) {
        // If not logged in, update localStorage
        const cartItems = JSON.parse(localStorage.getItem('cartItems') || '[]');
        const item = cartItems.find(item => item.product_id == itemId);

        if (item) {
            item.quantity = quantity;
            localStorage.setItem('cartItems', JSON.stringify(cartItems));

            // Update UI
            quantityValue.textContent = quantity;

            // Update subtotal
            const cartItem = e.target.closest('.cart-item');
            const cartItemPrice = parseFloat(cartItem.querySelector('.cart-item-price').textContent);
            const subtotal = quantity * cartItemPrice;
            cartItem.querySelector('.cart-item-subtotal').textContent = `${subtotal.toFixed(2)} ريال`;

            // Update total
            const cartItems = document.querySelectorAll('.cart-item');
            let total = 0;

            for (const item of cartItems) {
                const subtotalText = item.querySelector('.cart-item-subtotal').textContent;
                total += parseFloat(subtotalText);
            }

            updateCartTotal(total);
        }
    } else {
        // If logged in, update via API
        try {
            await cartAPI.updateCartItem(itemId, quantity);

            // Reload cart
            loadCartItems();
        } catch (error) {
            showAlert(error.message, 'danger');
        }
    }

    // Update cart count
    refreshCartCount();
}

// Remove item from cart
async function removeItem(e) {
    const itemId = e.target.closest('.remove-item').getAttribute('data-id');

    if (!isLoggedIn()) {
        // If not logged in, update localStorage
        const cartItems = JSON.parse(localStorage.getItem('cartItems') || '[]');
        const updatedCartItems = cartItems.filter(item => item.product_id != itemId);
        localStorage.setItem('cartItems', JSON.stringify(updatedCartItems));

        // Remove from UI
        const cartItem = e.target.closest('.cart-item');
        cartItem.remove();

        // Update total
        const cartItems = document.querySelectorAll('.cart-item');
        let total = 0;

        for (const item of cartItems) {
            const subtotalText = item.querySelector('.cart-item-subtotal').textContent;
            total += parseFloat(subtotalText);
        }

        updateCartTotal(total);

        // Check if cart is empty
        if (cartItems.length === 0) {
            document.getElementById('cart-items').innerHTML = '<p class="empty-cart">السلة فارغة</p>';
        }
    } else {
        // If logged in, update via API
        try {
            await cartAPI.removeFromCart(itemId);

            // Reload cart
            loadCartItems();
        } catch (error) {
            showAlert(error.message, 'danger');
        }
    }

    // Update cart count
    refreshCartCount();
}

// Checkout
async function checkout() {
    const shippingAddress = document.getElementById('shipping_address').value;
    const paymentMethod = document.getElementById('payment_method').value;

    if (!shippingAddress || !paymentMethod) {
        showAlert('يرجى ملء جميع الحقول المطلوبة', 'danger');
        return;
    }

    // Show loading state
    const checkoutBtn = document.getElementById('checkout-btn');
    const originalText = checkoutBtn.textContent;
    checkoutBtn.disabled = true;
    checkoutBtn.innerHTML = '<span class="spinner"></span> جاري إتمام الطلب...';

    try {
        // Create order
        await orderAPI.createOrder({
            shipping_address: shippingAddress,
            payment_method: paymentMethod
        });

        // Clear cart
        if (!isLoggedIn()) {
            localStorage.removeItem('cartItems');
        }

        // Redirect to orders page
        window.location.href = 'orders.html';
    } catch (error) {
        showAlert(error.message, 'danger');

        // Reset button
        checkoutBtn.disabled = false;
        checkoutBtn.textContent = originalText;
    }
}

// Initialize cart
document.addEventListener('DOMContentLoaded', () => {
    // Update cart count
    refreshCartCount();

    // Load cart items if on cart page
    if (document.getElementById('cart-items')) {
        loadCartItems();
    }

    // Add to cart buttons
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const productId = e.target.getAttribute('data-id');
            // Check if there's a quantity input nearby
            const quantityInput = document.getElementById('quantity-input');
            const quantity = quantityInput ? parseInt(quantityInput.value) : 1;
            addToCart(parseInt(productId), quantity);
        });
    });

    // Checkout button
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', checkout);
    }
});

// Make functions available globally
window.addToCart = addToCart;
window.loadCartItems = loadCartItems;
window.refreshCartCount = refreshCartCount;
};
