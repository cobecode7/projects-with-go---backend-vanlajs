// Checkout Module
// orderAPI will be available from api.js via window.orderAPI
// isLoggedIn and showAlert will be available from auth.js via window
// loadCartItems will be available from cart.js via window

// DOM Elements
const checkoutBtn = document.getElementById('checkout-btn');
const checkoutModal = document.getElementById('checkout-modal');
const checkoutForm = document.getElementById('checkout-form');
const closeModalBtn = document.querySelector('.close-modal');

// Initialize checkout
document.addEventListener('DOMContentLoaded', () => {
    // Setup checkout button
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (!isLoggedIn()) {
                showAlert('يجب تسجيل الدخول لإتمام الطلب', 'danger');
                return;
            }

            // Show checkout modal
            if (checkoutModal) {
                checkoutModal.style.display = 'block';
            }
        });
    }

    // Setup close modal button
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            if (checkoutModal) {
                checkoutModal.style.display = 'none';
            }
        });
    }

    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === checkoutModal) {
            checkoutModal.style.display = 'none';
        }
    });

    // Setup checkout form
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            // Get form data
            const shippingAddress = document.getElementById('shipping_address').value;
            const paymentMethod = document.getElementById('payment_method').value;

            // Show loading state
            const submitBtn = checkoutForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span class="spinner"></span> جاري إرسال الطلب...';

            try {
                // Create order
                await orderAPI.createOrder({
                    shipping_address: shippingAddress,
                    payment_method: paymentMethod
                });

                // Hide modal
                checkoutModal.style.display = 'none';

                // Show success message
                showAlert('تم إنشاء طلبك بنجاح', 'success');

                // Reload cart
                loadCartItems();

                // Redirect to orders page after a short delay
                setTimeout(() => {
                    window.location.href = 'orders.html';
                }, 2000);
            } catch (error) {
                // Show error
                showAlert(error.message, 'danger');

                // Reset button
                submitBtn.disabled = false;
                submitBtn.textContent = originalText;
            }
        });
    }
});
