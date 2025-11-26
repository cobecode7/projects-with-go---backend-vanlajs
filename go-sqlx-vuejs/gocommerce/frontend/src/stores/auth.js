import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import api from '../services/api'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const token = ref(localStorage.getItem('token') || '')

  const isAuthenticated = computed(() => !!token.value)

  const login = async (credentials) => {
    try {
      const response = await api.post('/auth/login', credentials)

      if (response.data.token) {
        token.value = response.data.token
        localStorage.setItem('token', token.value)

        if (response.data.user) {
          user.value = response.data.user
        }

        return { success: true }
      }

      return { success: false, message: 'Login failed' }
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Login failed' 
      }
    }
  }

  const register = async (userData) => {
    try {
      const response = await api.post('/auth/register', userData)

      if (response.data.token) {
        token.value = response.data.token
        localStorage.setItem('token', token.value)

        if (response.data.user) {
          user.value = response.data.user
        }

        return { success: true }
      }

      return { success: false, message: 'Registration failed' }
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Registration failed' 
      }
    }
  }

  const logout = () => {
    user.value = null
    token.value = ''
    localStorage.removeItem('token')
  }

  const fetchProfile = async () => {
    try {
      const response = await api.get('/auth/profile')
      user.value = response.data
      return { success: true }
    } catch (error) {
      logout()
      return { 
        success: false, 
        message: error.response?.data?.message || 'Failed to fetch profile' 
      }
    }
  }

  return {
    user,
    token,
    isAuthenticated,
    login,
    register,
    logout,
    fetchProfile
  }
})
