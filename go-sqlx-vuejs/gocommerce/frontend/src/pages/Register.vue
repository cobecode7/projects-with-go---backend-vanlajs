<template>
  <div class="hero min-h-screen bg-base-200">
    <div class="hero-content flex-col lg:flex-row-reverse">
      <div class="text-center lg:text-left">
        <h1 class="text-5xl font-bold">Register now!</h1>
        <p class="py-6">Create an account to start shopping with us.</p>
      </div>
      <div class="card flex-shrink-0 w-full max-w-sm shadow-2xl bg-base-100">
        <form class="card-body" @submit.prevent="handleSubmit">
          <div class="form-control">
            <label class="label">
              <span class="label-text">First Name</span>
            </label>
            <input type="text" v-model="firstName" placeholder="first name" class="input input-bordered" required />
          </div>
          <div class="form-control">
            <label class="label">
              <span class="label-text">Last Name</span>
            </label>
            <input type="text" v-model="lastName" placeholder="last name" class="input input-bordered" required />
          </div>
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
          </div>
          <div class="form-control">
            <label class="label">
              <span class="label-text">Confirm Password</span>
            </label>
            <input type="password" v-model="confirmPassword" placeholder="confirm password" class="input input-bordered" required />
          </div>
          <div class="form-control mt-6">
            <button type="submit" class="btn btn-primary" :class="{ 'loading': processing }">
              <span v-if="processing" class="loading loading-spinner"></span>
              Register
            </button>
          </div>
          <div class="form-control mt-2">
            <p>Already have an account? <router-link to="/login" class="link link-primary">Login</router-link></p>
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

const firstName = ref('')
const lastName = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const processing = ref(false)

const handleSubmit = async () => {
  // Validate passwords match
  if (password.value !== confirmPassword.value) {
    toast.error('Passwords do not match')
    return
  }

  try {
    processing.value = true

    await authStore.register({
      first_name: firstName.value,
      last_name: lastName.value,
      email: email.value,
      password: password.value
    })

    toast.success('Registration successful!')

    // Redirect to home page
    router.push('/')

  } catch (error) {
    console.error('Registration error:', error)
    toast.error(error.response?.data?.error || 'Registration failed')
  } finally {
    processing.value = false
  }
}
</script>