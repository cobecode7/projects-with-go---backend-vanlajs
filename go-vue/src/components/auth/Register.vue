
<template>
  <div class="auth-container">
    <div class="card auth-card">
      <div class="card-header text-center">
        <h3>إنشاء حساب جديد</h3>
      </div>
      <div class="card-body">
        <div v-if="error" class="alert alert-danger">
          {{ error }}
        </div>
        <form @submit.prevent="handleRegister">
          <div class="row">
            <div class="col-md-6 mb-3">
              <label for="firstName" class="form-label">الاسم الأول</label>
              <input
                type="text"
                class="form-control"
                id="firstName"
                v-model="firstName"
                required
              />
            </div>
            <div class="col-md-6 mb-3">
              <label for="lastName" class="form-label">الاسم الأخير</label>
              <input
                type="text"
                class="form-control"
                id="lastName"
                v-model="lastName"
                required
              />
            </div>
          </div>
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
              minlength="6"
            />
          </div>
          <div class="mb-3">
            <label for="confirmPassword" class="form-label">تأكيد كلمة المرور</label>
            <input
              type="password"
              class="form-control"
              id="confirmPassword"
              v-model="confirmPassword"
              required
              minlength="6"
            />
            <div v-if="password !== confirmPassword" class="text-danger mt-1">
              كلمتا المرور غير متطابقتين
            </div>
          </div>
          <div class="d-grid gap-2">
            <button type="submit" class="btn btn-primary" :disabled="isLoading || password !== confirmPassword">
              <span v-if="isLoading" class="spinner-border spinner-border-sm"></span>
              إنشاء حساب
            </button>
          </div>
        </form>
        <div class="mt-3 text-center">
          <p>لديك حساب بالفعل؟ <router-link to="/login">تسجيل الدخول</router-link></p>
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
  name: 'Register',
  setup() {
    const store = useStore();
    const router = useRouter();

    const firstName = ref('');
    const lastName = ref('');
    const email = ref('');
    const password = ref('');
    const confirmPassword = ref('');

    const isLoading = computed(() => store.state.auth.isLoading);
    const error = computed(() => store.state.auth.error);

    const handleRegister = async () => {
      if (password.value !== confirmPassword.value) {
        return;
      }

      try {
        await store.dispatch('auth/register', {
          first_name: firstName.value,
          last_name: lastName.value,
          email: email.value,
          password: password.value
        });

        // Redirect to home page or dashboard
        router.push('/');
      } catch (err) {
        // Error is handled in the store
        console.error('Registration failed:', err);
      }
    };

    return {
      firstName,
      lastName,
      email,
      password,
      confirmPassword,
      isLoading,
      error,
      handleRegister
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
  max-width: 500px;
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
