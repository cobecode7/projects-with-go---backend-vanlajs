
<template>
  <ul class="navbar-nav me-auto">
    <!-- Links for authenticated users -->
    <template v-if="isLoggedIn">
      <li class="nav-item">
        <router-link to="/" class="nav-link">
          <i class="fas fa-home"></i> الرئيسية
        </router-link>
      </li>
      <li class="nav-item">
        <router-link to="/profile" class="nav-link">
          <i class="fas fa-user"></i> ملفي الشخصي
        </router-link>
      </li>

      <!-- Admin links -->
      <template v-if="isAdmin">
        <li class="nav-item dropdown">
          <a
            class="nav-link dropdown-toggle"
            href="#"
            id="adminDropdown"
            role="button"
            data-bs-toggle="dropdown"
            aria-expanded="false"
          >
            <i class="fas fa-cog"></i> الإدارة
          </a>
          <ul class="dropdown-menu" aria-labelledby="adminDropdown">
            <li>
              <router-link to="/admin" class="dropdown-item">
                <i class="fas fa-tachometer-alt"></i> لوحة التحكم
              </router-link>
            </li>
            <li>
              <router-link to="/admin/users" class="dropdown-item">
                <i class="fas fa-users"></i> إدارة المستخدمين
              </router-link>
            </li>
          </ul>
        </li>
      </template>
    </template>

    <!-- Links for non-authenticated users -->
    <template v-else>
      <li class="nav-item">
        <router-link to="/" class="nav-link">
          <i class="fas fa-home"></i> الرئيسية
        </router-link>
      </li>
    </template>
  </ul>

  <!-- User menu -->
  <ul class="navbar-nav ms-auto">
    <template v-if="isLoggedIn">
      <li class="nav-item dropdown">
        <a
          class="nav-link dropdown-toggle d-flex align-items-center"
          href="#"
          id="userDropdown"
          role="button"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          <div class="avatar-placeholder me-2">
            {{ userInitials }}
          </div>
          {{ currentUser.first_name }} {{ currentUser.last_name }}
        </a>
        <ul class="dropdown-menu dropdown-menu-end" aria-labelledby="userDropdown">
          <li>
            <router-link to="/profile" class="dropdown-item">
              <i class="fas fa-user-circle"></i> ملفي الشخصي
            </router-link>
          </li>
          <li><hr class="dropdown-divider" /></li>
          <li>
            <a class="dropdown-item" href="#" @click.prevent="handleLogout">
              <i class="fas fa-sign-out-alt"></i> تسجيل الخروج
            </a>
          </li>
        </ul>
      </li>
    </template>

    <!-- Login/Register buttons for non-authenticated users -->
    <template v-else>
      <li class="nav-item">
        <router-link to="/login" class="nav-link">
          <i class="fas fa-sign-in-alt"></i> تسجيل الدخول
        </router-link>
      </li>
      <li class="nav-item">
        <router-link to="/register" class="nav-link">
          <i class="fas fa-user-plus"></i> إنشاء حساب
        </router-link>
      </li>
    </template>
  </ul>
</template>

<script>
import { computed } from 'vue';
import { useStore } from 'vuex';
import { useRouter } from 'vue-router';

export default {
  name: 'AuthNav',
  setup() {
    const store = useStore();
    const router = useRouter();

    const isLoggedIn = computed(() => store.getters['auth/isLoggedIn']);
    const currentUser = computed(() => store.getters['auth/currentUser']);
    const isAdmin = computed(() => store.getters['auth/isAdmin']);

    const userInitials = computed(() => {
      if (!currentUser.value.first_name || !currentUser.value.last_name) return 'U';
      return currentUser.value.first_name.charAt(0) + currentUser.value.last_name.charAt(0);
    });

    const handleLogout = async () => {
      try {
        await store.dispatch('auth/logout');
        router.push('/login');
      } catch (error) {
        console.error('Logout failed:', error);
      }
    };

    return {
      isLoggedIn,
      currentUser,
      isAdmin,
      userInitials,
      handleLogout
    };
  }
};
</script>

<style scoped>
.avatar-placeholder {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background-color: #007bff;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 14px;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 5px;
}

.dropdown-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

.dropdown-menu {
  min-width: 200px;
}
</style>
