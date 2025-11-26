
<template>
  <div class="admin-dashboard">
    <div class="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
      <h1 class="h2">لوحة تحكم المشرف</h1>
    </div>

    <!-- Users Management Section -->
    <div class="card">
      <div class="card-header d-flex justify-content-between align-items-center">
        <h3 class="mb-0">إدارة المستخدمين</h3>
        <div class="d-flex gap-2">
          <div class="input-group">
            <input
              type="text"
              class="form-control"
              placeholder="البحث عن مستخدم..."
              v-model="searchQuery"
              @input="searchUsers"
            />
            <button class="btn btn-outline-secondary" type="button">
              <i class="fas fa-search"></i>
            </button>
          </div>
        </div>
      </div>
      <div class="card-body">
        <div v-if="error" class="alert alert-danger">
          {{ error }}
        </div>

        <div v-if="isLoading" class="text-center py-3">
          <div class="spinner-border" role="status">
            <span class="visually-hidden">Loading...</span>
          </div>
        </div>

        <div v-else-if="users.length > 0">
          <div class="table-responsive">
            <table class="table table-striped table-hover">
              <thead>
                <tr>
                  <th>#</th>
                  <th>الاسم</th>
                  <th>البريد الإلكتروني</th>
                  <th>الدور</th>
                  <th>الحالة</th>
                  <th>تاريخ الإنشاء</th>
                  <th>الإجراءات</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(user, index) in users" :key="user.id">
                  <td>{{ (currentPage - 1) * limit + index + 1 }}</td>
                  <td>{{ user.first_name }} {{ user.last_name }}</td>
                  <td>{{ user.email }}</td>
                  <td>
                    <span class="badge" :class="user.role === 'admin' ? 'bg-danger' : 'bg-primary'">
                      {{ user.role === 'admin' ? 'مدير' : 'مستخدم' }}
                    </span>
                  </td>
                  <td>
                    <span class="badge" :class="user.is_active ? 'bg-success' : 'bg-secondary'">
                      {{ user.is_active ? 'نشط' : 'غير نشط' }}
                    </span>
                  </td>
                  <td>{{ formatDate(user.created_at) }}</td>
                  <td>
                    <div class="btn-group" role="group">
                      <button
                        type="button"
                        class="btn btn-sm btn-outline-primary"
                        @click="toggleUserStatus(user)"
                      >
                        {{ user.is_active ? 'تعطيل' : 'تفعيل' }}
                      </button>
                      <button
                        type="button"
                        class="btn btn-sm btn-outline-danger"
                        @click="toggleUserRole(user)"
                        v-if="user.id !== currentUser.id"
                      >
                        {{ user.role === 'admin' ? 'إزالة الإدارة' : 'جعل مدير' }}
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <!-- Pagination -->
          <nav aria-label="Page navigation" v-if="totalPages > 1">
            <ul class="pagination justify-content-center">
              <li class="page-item" :class="{ disabled: currentPage === 1 }">
                <a class="page-link" href="#" @click.prevent="changePage(currentPage - 1)">السابق</a>
              </li>
              <li
                v-for="page in totalPages"
                :key="page"
                class="page-item"
                :class="{ active: currentPage === page }"
              >
                <a class="page-link" href="#" @click.prevent="changePage(page)">{{ page }}</a>
              </li>
              <li class="page-item" :class="{ disabled: currentPage === totalPages }">
                <a class="page-link" href="#" @click.prevent="changePage(currentPage + 1)">التالي</a>
              </li>
            </ul>
          </nav>
        </div>

        <div v-else class="text-center py-3">
          <p>لا يوجد مستخدمون لعرضهم</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue';
import { useStore } from 'vuex';
import { adminAPI } from '@/services/api';

export default {
  name: 'AdminDashboard',
  setup() {
    const store = useStore();

    const users = ref([]);
    const isLoading = ref(false);
    const error = ref('');
    const searchQuery = ref('');
    const currentPage = ref(1);
    const limit = ref(10);
    const total = ref(0);

    const currentUser = computed(() => store.state.auth.user);

    const totalPages = computed(() => Math.ceil(total.value / limit.value));

    const fetchUsers = async () => {
      isLoading.value = true;
      error.value = '';

      try {
        const response = await adminAPI.getUsers({
          page: currentPage.value,
          limit: limit.value,
          search: searchQuery.value
        });

        users.value = response.data.users;
        total.value = response.data.total;
      } catch (err) {
        error.value = err.response?.data?.error || 'فشل في جلب المستخدمين';
        console.error('Failed to fetch users:', err);
      } finally {
        isLoading.value = false;
      }
    };

    const searchUsers = () => {
      currentPage.value = 1;
      fetchUsers();
    };

    const changePage = (page) => {
      if (page < 1 || page > totalPages.value) return;
      currentPage.value = page;
      fetchUsers();
    };

    const toggleUserStatus = async (user) => {
      try {
        await adminAPI.updateUserStatus(user.id, {
          is_active: !user.is_active
        });

        // Update the user in the list
        user.is_active = !user.is_active;
      } catch (err) {
        error.value = err.response?.data?.error || 'فشل في تحديث حالة المستخدم';
        console.error('Failed to update user status:', err);
      }
    };

    const toggleUserRole = async (user) => {
      try {
        const newRole = user.role === 'admin' ? 'user' : 'admin';

        await adminAPI.updateUserStatus(user.id, {
          role: newRole
        });

        // Update the user in the list
        user.role = newRole;
      } catch (err) {
        error.value = err.response?.data?.error || 'فشل في تحديث دور المستخدم';
        console.error('Failed to update user role:', err);
      }
    };

    const formatDate = (dateString) => {
      if (!dateString) return '';
      const date = new Date(dateString);
      return date.toLocaleDateString('ar-SA');
    };

    onMounted(() => {
      fetchUsers();
    });

    return {
      users,
      isLoading,
      error,
      searchQuery,
      currentPage,
      limit,
      total,
      totalPages,
      currentUser,
      fetchUsers,
      searchUsers,
      changePage,
      toggleUserStatus,
      toggleUserRole,
      formatDate
    };
  }
};
</script>

<style scoped>
.admin-dashboard {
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

.table-responsive {
  margin-bottom: 20px;
}

.btn-group .btn {
  margin-right: 5px;
}

.pagination {
  margin-top: 20px;
}

.badge {
  font-size: 0.75rem;
}
</style>
