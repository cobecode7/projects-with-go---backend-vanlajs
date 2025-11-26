<template>
  <div class="navbar bg-base-100 shadow-lg">
    <div class="flex-1">
      <router-link to="/" class="btn btn-ghost normal-case text-xl">GoCommerce</router-link>
    </div>
    <div class="flex-none">
      <div class="dropdown dropdown-end">
        <label tabindex="0" class="btn btn-ghost btn-circle">
          <div class="indicator">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <span class="badge badge-sm indicator-item">{{ cartStore.itemCount }}</span>
          </div>
        </label>
        <div tabindex="0" class="mt-3 card card-compact dropdown-content w-52 bg-base-100 shadow">
          <div class="card-body">
            <span class="text-lg font-bold">{{ cartStore.itemCount }} Items</span>
            <span class="text-info">Subtotal: ${{ cartStore.cartTotal.toFixed(2) }}</span>
            <div class="card-actions">
              <router-link to="/cart" class="btn btn-primary btn-block">View cart</router-link>
            </div>
          </div>
        </div>
      </div>
      <template v-if="authStore.isLoggedIn">
        <div class="dropdown dropdown-end">
          <label tabindex="0" class="btn btn-ghost btn-circle avatar">
            <div class="w-10 rounded-full">
              <img src="https://daisyui.com/images/stock/photo-1534528741775-53994a69daeb.jpg" />
            </div>
          </label>
          <ul tabindex="0" class="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52">
            <li><router-link to="/profile">Profile</router-link></li>
            <li><a @click="handleLogout">Logout</a></li>
          </ul>
        </div>
      </template>
      <template v-else>
        <div class="flex-none">
          <router-link to="/login" class="btn btn-ghost">Login</router-link>
          <router-link to="/register" class="btn btn-primary">Register</router-link>
        </div>
      </template>
    </div>
  </div>
</template>

<script setup>
import { useCartStore } from '../stores/cart'
import { useAuthStore } from '../stores/auth'
import { useRouter } from 'vue-router'

const cartStore = useCartStore()
const authStore = useAuthStore()
const router = useRouter()

const handleLogout = () => {
  authStore.logout()
  router.push('/')
}
</script>