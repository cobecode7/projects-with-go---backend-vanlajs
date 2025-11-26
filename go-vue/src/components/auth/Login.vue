
<template>
  <div class="auth-container">
    <div class="card auth-card">
      <div class="card-header text-center">
        <h3>تسجيل الدخول</h3>
      </div>
      <div class="card-body">
        <div v-if="error" class="alert alert-danger">
          {{ error }}
        </div>
        <form @submit.prevent="handleLogin">
          <div class="mb-3">
            <label for="email" class="form-label">البريد الإلكتروني</label>
            <input
              type="email"
              class="form-control"
              id="email"
              v-model="email"
              required
            />
          </div>
          <div class="mb-3">
            <label for="password" class="form-label">كلمة المرور</label>
            <input
              type="password"
              class="form-control"
              id="password"
              v-model="password"
              required
            />
          </div>
          <div class="d-grid gap-2">
            <button type="submit" class="btn btn-primary" :disabled="isLoading">
              <span v-if="isLoading" class="spinner-border spinner-border-sm"></span>
              تسجيل الدخول
            </button>
          </div>
        </form>
        <div class="mt-3 text-center">
          <p>ليس لديك حساب؟ <router-link to="/register">سجل الآن</router-link></p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed } from 'vue';
import { useStore } from 'vuex';
import { useRouter } from 'vue-router';

export default {
  name: 'Login',
  setup() {
    const store = useStore();
    const router = useRouter();

    const email = ref('');
    const password = ref('');

    const isLoading = computed(() => store.state.auth.isLoading);
    const error = computed(() => store.state.auth.error);

    const handleLogin = async () => {
      try {
        await store.dispatch('auth/login', {
          email: email.value,
          password: password.value
        });

        // Redirect to home page or dashboard
        router.push('/');
      } catch (err) {
        // Error is handled in the store
        console.error('Login failed:', err);
      }
    };

    return {
      email,
      password,
      isLoading,
      error,
      handleLogin
    };
  }
};
</script>

<style scoped>
.auth-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 80vh;
  padding: 20px;
}

.auth-card {
  width: 100%;
  max-width: 400px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  overflow: hidden;
}

.card-header {
  background-color: #f8f9fa;
  padding: 20px;
  border-bottom: 1px solid #dee2e6;
}

.card-body {
  padding: 20px;
}

.spinner-border {
  margin-right: 5px;
}
</style>
