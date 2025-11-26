<template>
  <div class="container mx-auto px-4 py-8">
    <h1 class="text-4xl font-bold mb-8 text-center">All Products</h1>

    <div v-if="loading" class="flex justify-center items-center h-64">
      <div class="loading loading-spinner loading-lg"></div>
    </div>

    <div v-else-if="error" class="alert alert-error">
      <svg xmlns="http://www.w3.org/2000/svg" class="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      <span>{{ error }}</span>
    </div>

    <div v-else class="flex flex-col md:flex-row gap-8">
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
                <input type="radio" name="category" class="radio radio-primary" :checked="!selectedCategory" @change="filterByCategory(null)" />
              </label>
            </div>
            <div v-for="category in categories" :key="category.id" class="form-control">
              <label class="label cursor-pointer">
                <span class="label-text">{{ category.name }}</span>
                <input type="radio" name="category" class="radio radio-primary" :checked="selectedCategory === category.id" @change="filterByCategory(category.id)" />
              </label>
            </div>
          </div>

          <!-- Price range filter -->
          <div class="mb-6">
            <h3 class="font-semibold mb-2">Price Range</h3>
            <div class="form-control">
              <label class="label">
                <span class="label-text">Min Price</span>
              </label>
              <input type="number" v-model.number="minPrice" placeholder="0" class="input input-bordered" />
            </div>
            <div class="form-control mt-4">
              <label class="label">
                <span class="label-text">Max Price</span>
              </label>
              <input type="number" v-model.number="maxPrice" placeholder="1000" class="input input-bordered" />
            </div>
          </div>

          <button class="btn btn-primary w-full" @click="applyFilters">Apply Filters</button>
        </div>
      </div>

      <!-- Products grid -->
      <div class="w-full md:w-3/4">
        <div class="flex justify-between items-center mb-6">
          <div class="text-sm">
            Showing {{ filteredProducts.length }} products
          </div>
          <div class="dropdown">
            <label tabindex="0" class="btn m-1">Sort By</label>
            <ul tabindex="0" class="dropdown-content menu p-2 shadow bg-base-100 rounded-box w-52">
              <li><a @click="sortProducts('price-low-high')">Price: Low to High</a></li>
              <li><a @click="sortProducts('price-high-low')">Price: High to Low</a></li>
              <li><a @click="sortProducts('newest')">Newest First</a></li>
            </ul>
          </div>
        </div>

        <div v-if="filteredProducts.length > 0" class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div v-for="product in filteredProducts" :key="product.id" class="card bg-base-100 shadow-xl">
            <figure>
              <div class="h-48 bg-base-200 flex items-center justify-center">
                <span class="text-4xl font-bold">{{ product.name.charAt(0) }}</span>
              </div>
            </figure>
            <div class="card-body">
              <h2 class="card-title">{{ product.name }}</h2>
              <div v-if="product.is_featured" class="badge badge-secondary">FEATURED</div>
              <p>{{ product.description || 'No description available' }}</p>
              <div class="card-actions justify-between items-center">
                <div>
                  <span class="text-xl font-bold">${{ parseFloat(product.price).toFixed(2) }}</span>
                  <span v-if="product.compare_price" class="text-sm line-through text-gray-500 ml-2">
                    ${{ parseFloat(product.compare_price).toFixed(2) }}
                  </span>
                </div>
                <button class="btn btn-primary" @click="addToCart(product)">Add to Cart</button>
              </div>
            </div>
          </div>
        </div>

        <div v-else class="text-center py-8">
          <p class="text-lg">No products found.</p>
          <button class="btn btn-primary mt-4" @click="clearFilters">Clear Filters</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import api from '../services/api'
import { useCartStore } from '../stores/cart'
import { useToast } from 'vue-toastification'

const cartStore = useCartStore()
const toast = useToast()

const products = ref([])
const categories = ref([])
const loading = ref(true)
const error = ref('')
const selectedCategory = ref(null)
const minPrice = ref(0)
const maxPrice = ref(Infinity)

const filteredProducts = computed(() => {
  let result = [...products.value]

  // Apply category filter
  if (selectedCategory.value) {
    result = result.filter(product => product.category_id === selectedCategory.value)
  }

  // Apply price range filter
  result = result.filter(product => {
    const price = parseFloat(product.price)
    return price >= minPrice.value && price <= maxPrice.value
  })

  return result
})

const fetchProducts = async () => {
  try {
    const response = await api.get('/products')
    products.value = response.data
  } catch (err) {
    console.error('Error fetching products:', err)
    error.value = 'Failed to load products. Please try again later.'
  }
}

const fetchCategories = async () => {
  try {
    const response = await api.get('/categories')
    categories.value = response.data
  } catch (err) {
    console.error('Error fetching categories:', err)
    error.value = 'Failed to load categories. Please try again later.'
  }
}

const filterByCategory = (categoryId) => {
  selectedCategory.value = categoryId
}

const applyFilters = () => {
  // Filters are already applied via computed property
  toast.success('Filters applied')
}

const clearFilters = () => {
  selectedCategory.value = null
  minPrice.value = 0
  maxPrice.value = Infinity
  toast.success('Filters cleared')
}

const sortProducts = (sortType) => {
  switch(sortType) {
    case 'price-low-high':
      products.value.sort((a, b) => parseFloat(a.price) - parseFloat(b.price))
      break
    case 'price-high-low':
      products.value.sort((a, b) => parseFloat(b.price) - parseFloat(a.price))
      break
    case 'newest':
      products.value.sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
      break
    default:
      // Default sorting
      break
  }
}

const addToCart = (product) => {
  cartStore.addToCart(product)
  toast.success(`${product.name} added to cart`)
}

onMounted(async () => {
  try {
    loading.value = true
    await Promise.all([fetchProducts(), fetchCategories()])
  } catch (err) {
    console.error('Error initializing products page:', err)
  } finally {
    loading.value = false
  }
})
</script>