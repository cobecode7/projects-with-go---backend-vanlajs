
<template>
  <div class="profile-container">
    <div class="card">
      <div class="card-header d-flex justify-content-between align-items-center">
        <h3>ملفي الشخصي</h3>
        <button class="btn btn-sm btn-outline-secondary" @click="toggleEditMode">
          {{ isEditMode ? 'إلغاء' : 'تعديل' }}
        </button>
      </div>
      <div class="card-body">
        <div v-if="error" class="alert alert-danger">
          {{ error }}
        </div>
        <div v-if="successMessage" class="alert alert-success">
          {{ successMessage }}
        </div>

        <!-- Profile Form -->
        <form @submit.prevent="handleUpdateProfile">
          <div class="row">
            <div class="col-md-6 mb-3">
              <label for="firstName" class="form-label">الاسم الأول</label>
              <input
                type="text"
                class="form-control"
                id="firstName"
                v-model="profile.first_name"
                :disabled="!isEditMode"
              />
            </div>
            <div class="col-md-6 mb-3">
              <label for="lastName" class="form-label">الاسم الأخير</label>
              <input
                type="text"
                class="form-control"
                id="lastName"
                v-model="profile.last_name"
                :disabled="!isEditMode"
              />
            </div>
          </div>
          <div class="mb-3">
            <label for="email" class="form-label">البريد الإلكتروني</label>
            <input
              type="email"
              class="form-control"
              id="email"
              v-model="profile.email"
              disabled
            />
            <div class="form-text">لا يمكن تغيير البريد الإلكتروني</div>
          </div>
          <div class="mb-3">
            <label for="role" class="form-label">الدور</label>
            <input
              type="text"
              class="form-control"
              id="role"
              v-model="roleText"
              disabled
            />
          </div>
          <div class="mb-3">
            <label for="createdAt" class="form-label">تاريخ الإنشاء</label>
            <input
              type="text"
              class="form-control"
              id="createdAt"
              :value="formattedDate"
              disabled
            />
          </div>
          <div v-if="isEditMode" class="d-grid gap-2">
            <button type="submit" class="btn btn-primary" :disabled="isLoading">
              <span v-if="isLoading" class="spinner-border spinner-border-sm"></span>
              حفظ التغييرات
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Change Password Section -->
    <div class="card mt-4">
      <div class="card-header">
        <h3>تغيير كلمة المرور</h3>
      </div>
      <div class="card-body">
        <form @submit.prevent="handleChangePassword">
          <div class="mb-3">
            <label for="currentPassword" class="form-label">كلمة المرور الحالية</label>
            <input
              type="password"
              class="form-control"
              id="currentPassword"
              v-model="passwordData.current_password"
              required
            />
          </div>
          <div class="mb-3">
            <label for="newPassword" class="form-label">كلمة المرور الجديدة</label>
            <input
              type="password"
              class="form-control"
              id="newPassword"
              v-model="passwordData.new_password"
              required
              minlength="6"
            />
          </div>
          <div class="mb-3">
            <label for="confirmNewPassword" class="form-label">تأكيد كلمة المرور الجديدة</label>
            <input
              type="password"
              class="form-control"
              id="confirmNewPassword"
              v-model="passwordData.confirm_new_password"
              required
              minlength="6"
            />
            <div v-if="passwordData.new_password !== passwordData.confirm_new_password" class="text-danger mt-1">
              كلمتا المرور غير متطابقتين
            </div>
          </div>
          <div class="d-grid gap-2">
            <button type="submit" class="btn btn-primary" :disabled="passwordLoading || passwordData.new_password !== passwordData.confirm_new_password">
              <span v-if="passwordLoading" class="spinner-border spinner-border-sm"></span>
              تغيير كلمة المرور
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue';
import { useStore } from 'vuex';

export default {
  name: 'Profile',
  setup() {
    const store = useStore();

    const isEditMode = ref(false);
    const successMessage = ref('');

    const profile = ref({
      first_name: '',
      last_name: '',
      email: '',
      role: '',
      created_at: ''
    });

    const passwordData = ref({
      current_password: '',
      new_password: '',
      confirm_new_password: ''
    });

    const isLoading = computed(() => store.state.auth.isLoading);
    const error = computed(() => store.state.auth.error);
    const passwordLoading = ref(false);

    const roleText = computed(() => {
      switch (profile.value.role) {
        case 'admin':
          return 'مدير';
        case 'user':
        default:
          return 'مستخدم';
      }
    });

    const formattedDate = computed(() => {
      if (!profile.value.created_at) return '';
      const date = new Date(profile.value.created_at);
      return date.toLocaleDateString('ar-SA');
    });

    const toggleEditMode = () => {
      isEditMode.value = !isEditMode.value;
      successMessage.value = '';
    };

    const handleUpdateProfile = async () => {
      try {
        await store.dispatch('auth/updateProfile', {
          first_name: profile.value.first_name,
          last_name: profile.value.last_name,
          avatar: profile.value.avatar
        });

        isEditMode.value = false;
        successMessage.value = 'تم تحديث الملف الشخصي بنجاح';
      } catch (err) {
        // Error is handled in the store
        console.error('Profile update failed:', err);
      }
    };

    const handleChangePassword = async () => {
      if (passwordData.value.new_password !== passwordData.value.confirm_new_password) {
        return;
      }

      passwordLoading.value = true;
      try {
        await store.dispatch('auth/changePassword', {
          current_password: passwordData.value.current_password,
          new_password: passwordData.value.new_password
        });

        // Reset password form
        passwordData.value = {
          current_password: '',
          new_password: '',
          confirm_new_password: ''
        };

        successMessage.value = 'تم تغيير كلمة المرور بنجاح';
      } catch (err) {
        // Error is handled in the store
        console.error('Password change failed:', err);
      } finally {
        passwordLoading.value = false;
      }
    };

    onMounted(async () => {
      try {
        await store.dispatch('auth/getProfile');
        profile.value = { ...store.state.auth.user };
      } catch (err) {
        console.error('Failed to get profile:', err);
      }
    });

    return {
      isEditMode,
      successMessage,
      profile,
      passwordData,
      isLoading,
      error,
      passwordLoading,
      roleText,
      formattedDate,
      toggleEditMode,
      handleUpdateProfile,
      handleChangePassword
    };
  }
};
</script>

<style scoped>
.profile-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}

.card {
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  overflow: hidden;
  margin-bottom: 20px;
}

.card-header {
  background-color: #f8f9fa;
  padding: 15px 20px;
  border-bottom: 1px solid #dee2e6;
}

.card-body {
  padding: 20px;
}

.spinner-border {
  margin-right: 5px;
}

.form-text {
  font-size: 0.875rem;
  color: #6c757d;
}
</style>
