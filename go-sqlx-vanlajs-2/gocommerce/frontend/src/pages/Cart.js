
import api from '../services/api.js';
import { getCart, removeFromCart, updateCartItemQuantity, clearCart, getCartTotal, updateCartUI } from '../stores/cart.js';
import { showNotification } from '../utils/notifications.js';

const Cart = () => {
  // Check if user is logged in
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  if (!token) {
    window.location.href = '#/login';
    return '';
  }

  const cart = getCart();
  const cartTotal = getCartTotal();
  const isEmpty = cart.length === 0;

  const handleQuantityChange = (productId, quantity) => {
    updateCartItemQuantity(productId, parseInt(quantity));
  };

  const handleRemoveItem = (productId) => {
    removeFromCart(productId);
    window.location.reload(); // Simple refresh to update the cart view
  };

  const handleCheckout = async () => {
    if (isEmpty) {
      showNotification('Your cart is empty', 'error');
      return;
    }

    try {
      // Create order
      const orderData = {
        user_id: user.id,
        items: cart.map(item => ({
          product_id: item.id,
          quantity: item.quantity
        })),
        shipping_address: {
          street: "123 Main St",
          city: "Anytown",
          state: "CA",
          zip_code: "12345",
          country: "USA"
        },
        payment_method: "credit_card"
      };

      const response = await api.post('/orders', orderData);

      // Clear cart
      clearCart();

      showNotification('Order placed successfully!', 'success');

      // Redirect to order confirmation or home
      window.location.href = '#/';

    } catch (error) {
      showNotification(error.response?.data?.error || 'Failed to place order', 'error');
    }
  };

  if (isEmpty) {
    return `
      <div class="container mx-auto px-4 py-8">
        <h1 class="text-4xl font-bold mb-8">Shopping Cart</h1>

        <div class="bg-base-100 rounded-lg shadow p-8 text-center">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-24 w-24 mx-auto text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
          <h2 class="text-2xl font-semibold mt-4 mb-2">Your cart is empty</h2>
          <p class="text-gray-500 mb-6">Looks like you haven't added anything to your cart yet</p>
          <a href="#/products" class="btn btn-primary">Continue Shopping</a>
        </div>
      </div>
    `;
  }

  return `
    <div class="container mx-auto px-4 py-8">
      <h1 class="text-4xl font-bold mb-8">Shopping Cart</h1>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Cart Items -->
        <div class="lg:col-span-2">
          <div class="space-y-4">
            ${cart.map(item => `
              <div class="card bg-base-100 shadow-lg">
                <div class="card-body p-4">
                  <div class="flex items-center space-x-4">
                    <div class="avatar">
                      <div class="w-20 h-20 rounded-xl bg-base-200 flex items-center justify-center">
                        <span class="text-2xl font-bold">${item.name.charAt(0)}</span>
                      </div>
                    </div>
                    <div class="flex-grow">
                      <h3 class="font-semibold text-lg">${item.name}</h3>
                      <div class="flex items-center space-x-2 mt-2">
                        <div class="flex items-center border rounded-lg">
                          <button class="btn btn-sm btn-square btn-ghost" onclick="(${handleQuantityChange})('${item.id}', ${item.quantity - 1})">-</button>
                          <span class="px-3">${item.quantity}</span>
                          <button class="btn btn-sm btn-square btn-ghost" onclick="(${handleQuantityChange})('${item.id}', ${item.quantity + 1})">+</button>
                        </div>
                        <button class="btn btn-sm btn-ghost text-error" onclick="(${handleRemoveItem})('${item.id}')">Remove</button>
                      </div>
                    </div>
                    <div class="text-right">
                      <div class="text-xl font-bold">$${(item.price * item.quantity).toFixed(2)}</div>
                      <div class="text-sm text-gray-500">$${item.price.toFixed(2)} each</div>
                    </div>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Order Summary -->
        <div class="lg:col-span-1">
          <div class="bg-base-100 rounded-lg shadow-lg p-6">
            <h2 class="text-xl font-bold mb-4">Order Summary</h2>

            <div class="space-y-2 mb-4">
              <div class="flex justify-between">
                <span>Subtotal (${cart.reduce((count, item) => count + item.quantity, 0)} items)</span>
                <span>$${cartTotal.toFixed(2)}</span>
              </div>
              <div class="flex justify-between">
                <span>Shipping</span>
                <span>$0.00</span>
              </div>
              <div class="flex justify-between">
                <span>Tax</span>
                <span>$${(cartTotal * 0.1).toFixed(2)}</span>
              </div>
              <div class="divider"></div>
              <div class="flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>$${(cartTotal * 1.1).toFixed(2)}</span>
              </div>
            </div>

            <button class="btn btn-primary w-full mb-2" onclick="${handleCheckout}">Proceed to Checkout</button>
            <a href="#/products" class="btn btn-outline w-full">Continue Shopping</a>
          </div>
        </div>
      </div>
    </div>
  `;
};

export default Cart;

