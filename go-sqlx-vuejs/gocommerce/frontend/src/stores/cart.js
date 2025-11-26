import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import api from '../services/api'

export const useCartStore = defineStore('cart', () => {
  const items = ref([])
  const loading = ref(false)

  const cartTotal = computed(() => {
    return items.value.reduce((total, item) => {
      return total + (item.price * item.quantity)
    }, 0)
  })

  const cartItemCount = computed(() => {
    return items.value.reduce((count, item) => {
      return count + item.quantity
    }, 0)
  })

  const fetchCart = async () => {
    loading.value = true
    try {
      const response = await api.get('/cart')
      items.value = response.data.items || []
      return { success: true }
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Failed to fetch cart' 
      }
    } finally {
      loading.value = false
    }
  }

  const addToCart = async (productId, quantity = 1) => {
    loading.value = true
    try {
      const response = await api.post('/cart', { productId, quantity })

      // Update local cart
      const existingItemIndex = items.value.findIndex(item => item.productId === productId)

      if (existingItemIndex !== -1) {
        items.value[existingItemIndex].quantity += quantity
      } else {
        items.value.push({
          productId,
          quantity,
          price: response.data.price || 0,
          name: response.data.name || '',
          image: response.data.image || ''
        })
      }

      return { success: true }
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Failed to add item to cart' 
      }
    } finally {
      loading.value = false
    }
  }

  const updateCartItem = async (productId, quantity) => {
    if (quantity <= 0) {
      return removeFromCart(productId)
    }

    loading.value = true
    try {
      await api.put(`/cart/${productId}`, { quantity })

      // Update local cart
      const itemIndex = items.value.findIndex(item => item.productId === productId)
      if (itemIndex !== -1) {
        items.value[itemIndex].quantity = quantity
      }

      return { success: true }
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Failed to update cart item' 
      }
    } finally {
      loading.value = false
    }
  }

  const removeFromCart = async (productId) => {
    loading.value = true
    try {
      await api.delete(`/cart/${productId}`)

      // Update local cart
      items.value = items.value.filter(item => item.productId !== productId)

      return { success: true }
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Failed to remove item from cart' 
      }
    } finally {
      loading.value = false
    }
  }

  const clearCart = async () => {
    loading.value = true
    try {
      await api.delete('/cart')
      items.value = []
      return { success: true }
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Failed to clear cart' 
      }
    } finally {
      loading.value = false
    }
  }

  return {
    items,
    loading,
    cartTotal,
    cartItemCount,
    fetchCart,
    addToCart,
    updateCartItem,
    removeFromCart,
    clearCart
  }
})
