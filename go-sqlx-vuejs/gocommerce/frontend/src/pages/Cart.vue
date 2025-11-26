<template>
  <div class="container mx-auto px-4 py-8">
    <h1 class="text-4xl font-bold mb-8">Shopping Cart</h1>

    <div v-if="!authStore.isLoggedIn" class="bg-base-100 rounded-lg shadow p-8 text-center">
      <h2 class="text-2xl font-semibold mb-4">Please log in to view your cart</h2>
      <router-link to="/login" class="btn btn-primary">Login</router-link>
    </div>

    <div v-else-if="cartStore.items.length === 0" class="bg-base-100 rounded-lg shadow p-8 text-center">
      <svg xmlns="http://www.w3.org/2000/svg" class="h-24 w-24 mx-auto text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
      </svg>
      <h2 class="text-2xl font-semibold mt-4 mb-2">Your cart is empty</h2>
      <p class="text-gray-500 mb-6">Looks like you haven't added anything to your cart yet</p>
      <router-link to="/products" class="btn btn-primary">Continue Shopping</router-link>
    </div>

    <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Cart Items -->
      <div class="lg:col-span-2">
        <div class="space-y-4">
          <div v-for="item in cartStore.items" :key="item.id" class="card bg-base-100 shadow-lg">
            <div class="card-body p-4">
              <div class="flex items-center space-x-4">
                <div class="avatar">
                  <div class="w-20 h-20 rounded-xl bg-base-200 flex items-center justify-center">
                    <span class="text-2xl font-bold">{{ item.name.charAt(0) }}</span>
                  </div>
                </div>
                <div class="flex-grow">
                  <h3 class="font-semibold text-lg">{{ item.name }}</h3>
                  <div class="flex items-center space-x-2 mt-2">
                    <div class="flex items-center border rounded-lg">
                      <button class="btn btn-sm btn-square btn-ghost" @click="changeQuantity(item.id, item.quantity - 1)">-</button>
                      <span class="px-3">{{ item.quantity }}</span>
                      <button class="btn btn-sm btn-square btn-ghost" @click="changeQuantity(item.id, item.quantity + 1)">+</button>
                    </div>
                    <button class="btn btn-sm btn-ghost text-error" @click="removeItem(item.id)">Remove</button>
                  </div>
                </div>
                <div class="text-right">
                  <div class="text-xl font-bold">${{ (item.price * item.quantity).toFixed(2) }}</div>
                  <div class="text-sm text-gray-500">${{ item.price.toFixed(2) }} each</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Order Summary -->
      <div class="lg:col-span-1">
        <div class="bg-base-100 rounded-lg shadow-lg p-6">
          <h2 class="text-xl font-bold mb-4">Order Summary</h2>

          <div class="space-y-2 mb-4">
            <div class="flex justify-between">
              <span>Subtotal ({{ cartStore.itemCount }} items)</span>
              <span>${{ cartStore.cartTotal.toFixed(2) }}</span>
            </div>
            <div class="flex justify-between">
              <span>Shipping</span>
              <span>$0.00</span>
            </div>
            <div class="flex justify-between">
              <span>Tax</span>
              <span>${{ (cartStore.cartTotal * 0.1).toFixed(2) }}</span>
            </div>
            <div class="divider"></div>
            <div class="flex justify-between font-bold text-lg">
              <span>Total</span>
              <span>${{ (cartStore.cartTotal * 1.1).toFixed(2) }}</span>
            </div>
          </div>

          <button class="btn btn-primary w-full mb-2" @click="handleCheckout" :disabled="processing">
            <span v-if="processing" class="loading loading-spinner loading-sm"></span>
            Proceed to Checkout
          </button>
          <router-link to="/products" class="btn btn-outline w-full">Continue Shopping</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import api from '../services/api'
import { useCartStore } from '../stores/cart'
import { useAuthStore } from '../stores/auth'
import { useToast } from 'vue-toastification'

const router = useRouter()
const cartStore = useCartStore()
const authStore = useAuthStore()
const toast = useToast()

const processing = ref(false)

const changeQuantity = (productId, quantity) => {
  cartStore.updateItemQuantity(productId, quantity)
}

const removeItem = (productId) => {
  cartStore.removeFromCart(productId)
  toast.success('Item removed from cart')
}

const handleCheckout = async () => {
  if (cartStore.items.length === 0) {
    toast.error('Your cart is empty')
    return
  }

  try {
    processing.value = true

    // Create order
    const orderData = {
      user_id: authStore.user.id,
      items: cartStore.items.map(item => ({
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
    }

    await api.post('/orders', orderData)

    // Clear cart
    cartStore.clearCart()

    toast.success('Order placed successfully!')

    // Redirect to order confirmation or home
    router.push('/')

  } catch (error) {
    console.error('Checkout error:', error)
    toast.error(error.response?.data?.error || 'Failed to place order')
  } finally {
    processing.value = false
  }
}
</script>