<template>
  <div class="container mx-auto p-4">
    <h1 class="text-3xl font-bold mb-6">My Profile</h1>

    <div class="card bg-base-100 shadow-xl mb-6">
      <div class="card-body">
        <h2 class="card-title">Personal Information</h2>
        <form @submit.prevent="handleUpdateProfile">
          <div class="form-control">
            <label class="label">
              <span class="label-text">First Name</span>
            </label>
            <input type="text" v-model="firstName" placeholder="First Name" class="input input-bordered" />
          </div>
          <div class="form-control">
            <label class="label">
              <span class="label-text">Last Name</span>
            </label>
            <input type="text" v-model="lastName" placeholder="Last Name" class="input input-bordered" />
          </div>
          <div class="form-control">
            <label class="label">
              <span class="label-text">Email</span>
            </label>
            <input type="email" placeholder="Email" class="input input-bordered" :value="authStore.user?.email || ''" disabled />
          </div>
          <div class="form-control">
            <label class="label">
              <span class="label-text">Phone</span>
            </label>
            <input type="tel" v-model="phone" placeholder="Phone" class="input input-bordered" />
          </div>
          <div class="form-control mt-6">
            <button type="submit" class="btn btn-primary" :class="{ 'loading': processing }">
              <span v-if="processing" class="loading loading-spinner"></span>
              Update Profile
            </button>
          </div>
        </form>
      </div>
    </div>

    <div class="card bg-base-100 shadow-xl">
      <div class="card-body">
        <h2 class="card-title">Account Actions</h2>
        <button class="btn btn-error" @click="handleLogout">Logout</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import api from '../services/api'
import { useAuthStore } from '../stores/auth'
import { useToast } from 'vue-toastification'

const router = useRouter()
const authStore = useAuthStore()
const toast = useToast()

const firstName = ref('')
const lastName = ref('')
const phone = ref('')
const processing = ref(false)

onMounted(() => {
  // Populate form fields with user data
  if (authStore.user) {
    firstName.value = authStore.user.first_name || ''
    lastName.value = authStore.user.last_name || ''
    phone.value = authStore.user.phone || ''
  }
})

const handleUpdateProfile = async () => {
  try {
    processing.value = true

    const response = await api.put(`/users/${authStore.user.id}`, {
      first_name: firstName.value,
      last_name: lastName.value,
      phone: phone.value || null
    })

    // Update user in auth store
    authStore.user = response.data

    toast.success('Profile updated successfully!')

  } catch (error) {
    console.error('Profile update error:', error)
    toast.error(error.response?.data?.error || 'Failed to update profile')
  } finally {
    processing.value = false
  }
}

const handleLogout = () => {
  authStore.logout()
  toast.success('Logged out successfully')
  router.push('/')
}
</script>