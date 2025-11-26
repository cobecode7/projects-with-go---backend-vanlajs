<template>
  <div>
    <div class="hero min-h-screen bg-base-200">
      <div class="hero-content text-center">
        <div class="max-w-md">
          <h1 class="text-5xl font-bold">Welcome to GoCommerce</h1>
          <p class="py-6">Your one-stop shop for all your needs</p>
          <router-link to="/products" class="btn btn-primary">Get Started</router-link>
        </div>
      </div>
    </div>

    <div class="container mx-auto px-4 py-8">
      <h2 class="text-3xl font-bold mb-6 text-center">Featured Products</h2>
      <div v-if="loading" class="flex justify-center">
        <span class="loading loading-spinner loading-lg"></span>
      </div>
      <div v-else-if="error" class="alert alert-error">
        <svg xmlns="http://www.w3.org/2000/svg" class="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <span>{{ error }}</span>
      </div>
      <div v-else-if="products.length > 0" class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div v-for="product in products" :key="product.id" class="card bg-base-100 shadow-xl">
          <figure>
            <div class="h-48 bg-base-200 flex items-center justify-center">
              <span class="text-4xl font-bold">{{ product.name.charAt(0) }}</span>
            </div>
          </figure>
          <div class="card-body">
            <h2 class="card-title">{{ product.name }}</h2>
            <p>{{ product.description || 'No description available' }}</p>
            <div class="card-actions justify-between">
              <div class="text-xl font-bold">${{ parseFloat(product.price).toFixed(2) }}</div>
              <button class="btn btn-primary" @click="addToCart(product)">Add to Cart</button>
            </div>
          </div>
        </div>
      </div>
      <div v-else class="text-center py-8">
        <p class="text-lg">No featured products available at the moment.</p>
        <router-link to="/products" class="btn btn-primary mt-4">View All Products</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '../services/api'
import { useCartStore } from '../stores/cart'
import { useToast } from 'vue-toastification'

const cartStore = useCartStore()
const toast = useToast()

const products = ref([])
const loading = ref(true)
const error = ref('')

const fetchFeaturedProducts = async () => {
  try {
    loading.value = true
    error.value = ''
    const response = await api.get('/products/featured')
    products.value = response.data
  } catch (err) {
    console.error('Error fetching featured products:', err)
    error.value = 'Failed to load featured products. Please try again later.'
  } finally {
    loading.value = false
  }
}

const addToCart = (product) => {
  cartStore.addToCart(product)
  toast.success(`${product.name} added to cart`)
}

onMounted(() => {
  fetchFeaturedProducts()
})
</script>