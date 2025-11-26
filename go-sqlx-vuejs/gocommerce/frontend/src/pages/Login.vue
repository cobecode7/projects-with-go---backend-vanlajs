<template>
  <div class="hero min-h-screen bg-base-200">
    <div class="hero-content flex-col lg:flex-row-reverse">
      <div class="text-center lg:text-left">
        <h1 class="text-5xl font-bold">Login now!</h1>
        <p class="py-6">Login to access your account and manage your orders.</p>
      </div>
      <div class="card flex-shrink-0 w-full max-w-sm shadow-2xl bg-base-100">
        <form class="card-body" @submit.prevent="handleSubmit">
          <div class="form-control">
            <label class="label">
              <span class="label-text">Email</span>
            </label>
            <input type="email" v-model="email" placeholder="email" class="input input-bordered" required />
          </div>
          <div class="form-control">
            <label class="label">
              <span class="label-text">Password</span>
            </label>
            <input type="password" v-model="password" placeholder="password" class="input input-bordered" required />
            <label class="label">
              <a href="#" class="label-text-alt link link-hover">Forgot password?</a>
            </label>
          </div>
          <div class="form-control mt-6">
            <button type="submit" class="btn btn-primary" :class="{ 'loading': processing }">
              <span v-if="processing" class="loading loading-spinner"></span>
              Login
            </button>
          </div>
          <div class="form-control mt-2">
            <p>Don't have an account? <router-link to="/register" class="link link-primary">Register</router-link></p>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { useToast } from 'vue-toastification'

const router = useRouter()
const authStore = useAuthStore()
const toast = useToast()

const email = ref('')
const password = ref('')
const processing = ref(false)

const handleSubmit = async () => {
  try {
    processing.value = true

    await authStore.login({
      email: email.value,
      password: password.value
    })

    toast.success('Login successful!')

    // Redirect to home page
    router.push('/')

  } catch (error) {
    console.error('Login error:', error)
    toast.error(error.response?.data?.error || 'Login failed')
  } finally {
    processing.value = false
  }
}
</script>