<!-- صفحة الملف الشخصي -->
<script>
  import { onMount } from 'svelte';
  import { authAPI } from '../lib/api.js';

  let user = null;
  let orders = [];
  let loading = true;
  let error = '';

  // بيانات النموذج
  let name = '';
  let email = '';
  let phone = '';
  let address = '';

  // تغيير كلمة المرور
  let currentPassword = '';
  let newPassword = '';
  let confirmNewPassword = '';

  // تبديل بين الأقسام
  let activeTab = 'info';

  onMount(async () => {
    try {
      // جلب بيانات المستخدم
      const userResponse = await authAPI.getCurrentUser();
      user = userResponse.data;

      // تعبئة النموذج ببيانات المستخدم
      name = user.name;
      email = user.email;
      phone = user.phone || '';
      address = user.address || '';

      // جلب طلبات المستخدم
      const ordersResponse = await fetch('/api/orders');
      orders = ordersResponse.data;
    } catch (err) {
      error = 'حدث خطأ أثناء تحميل بيانات الملف الشخصي';
      console.error('Error fetching profile data:', err);
    } finally {
      loading = false;
    }
  });

  // تحديث معلومات المستخدم
  async function updateProfile() {
    try {
      const response = await authAPI.updateProfile({
        name,
        email,
        phone,
        address
      });

      if (response.ok) {
        alert('تم تحديث معلوماتك بنجاح');
        user = { ...user, name, email, phone, address };
      }
    } catch (err) {
      error = 'فشل تحديث المعلومات. يرجى المحاولة مرة أخرى.';
      console.error('Error updating profile:', err);
    }
  }

  // تغيير كلمة المرور
  async function changePassword() {
    if (!currentPassword || !newPassword || !confirmNewPassword) {
      error = 'يرجى ملء جميع حقول كلمة المرور';
      return;
    }

    if (newPassword !== confirmNewPassword) {
      error = 'كلمات المرور غير متطابقة';
      return;
    }

    if (newPassword.length < 6) {
      error = 'كلمة المرور يجب أن تكون 6 أحرف على الأقل';
      return;
    }

    try {
      const response = await authAPI.changePassword({
        currentPassword,
        newPassword
      });

      if (response.ok) {
        alert('تم تغيير كلمة المرور بنجاح');
        currentPassword = '';
        newPassword = '';
        confirmNewPassword = '';
      }
    } catch (err) {
      error = 'فشل تغيير كلمة المرور. يرجى التحقق من كلمة المرور الحالية';
      console.error('Error changing password:', err);
    }
  }
</script>

<div class="profile-page">
  <h1>الملف الشخصي</h1>

  {#if loading}
    <p>جاري التحميل...</p>
  {:else if error}
    <div class="error-message">{error}</div>
  {:else if user}
    <div class="profile-tabs">
      <button 
        class="tab-btn" 
        class:active={activeTab === 'info'}
        on:click={() => activeTab = 'info'}
      >
        المعلومات الشخصية
      </button>
      <button 
        class="tab-btn" 
        class:active={activeTab === 'orders'}
        on:click={() => activeTab = 'orders'}
      >
        طلباتي
      </button>
      <button 
        class="tab-btn" 
        class:active={activeTab === 'password'}
        on:click={() => activeTab = 'password'}
      >
        تغيير كلمة المرور
      </button>
    </div>

    <div class="profile-content">
      {#if activeTab === 'info'}
        <div class="profile-section">
          <h2>المعلومات الشخصية</h2>
          <form on:submit|preventDefault={updateProfile}>
            <div class="form-group">
              <label for="name">الاسم الكامل</label>
              <input id="name" type="text" bind:value={name} required />
            </div>

            <div class="form-group">
              <label for="email">البريد الإلكتروني</label>
              <input id="email" type="email" bind:value={email} required />
            </div>

            <div class="form-group">
              <label for="phone">رقم الهاتف</label>
              <input id="phone" type="tel" bind:value={phone} />
            </div>

            <div class="form-group">
              <label for="address">العنوان</label>
              <input id="address" type="text" bind:value={address} />
            </div>

            <button type="submit" class="btn btn-primary">حفظ التغييرات</button>
          </form>
        </div>
      {:else if activeTab === 'orders'}
        <div class="profile-section">
          <h2>طلباتي</h2>
          {#if orders.length === 0}
            <p>لا توجد طلبات حالياً</p>
          {:else}
            <div class="orders-list">
              {#each orders as order}
                <div class="order-item">
                  <div class="order-header">
                    <span class="order-number">طلب #{order.id}</span>
                    <span class="order-date">{new Date(order.createdAt).toLocaleDateString('ar-SA')}</span>
                    <span class="order-status">{order.status}</span>
                  </div>
                  <div class="order-items">
                    {#each order.items as item}
                      <div class="order-item-product">
                        <img src={item.image || '/placeholder.jpg'} alt={item.name} />
                        <div class="item-details">
                          <h4>{item.name}</h4>
                          <p>الكمية: {item.quantity}</p>
                          <p>السعر: {item.price} ريال</p>
                        </div>
                      </div>
                    {/each}
                  </div>
                  <div class="order-footer">
                    <span class="order-total">المجموع: {order.total} ريال</span>
                    <a href={`/orders/${order.id}`} class="btn btn-outline">عرض التفاصيل</a>
                  </div>
                </div>
              {/each}
            </div>
          {/if}
        </div>
      {:else if activeTab === 'password'}
        <div class="profile-section">
          <h2>تغيير كلمة المرور</h2>
          <form on:submit|preventDefault={changePassword}>
            <div class="form-group">
              <label for="current-password">كلمة المرور الحالية</label>
              <input 
                id="current-password" 
                type="password" 
                bind:value={currentPassword} 
                required 
              />
            </div>

            <div class="form-group">
              <label for="new-password">كلمة المرور الجديدة</label>
              <input 
                id="new-password" 
                type="password" 
                bind:value={newPassword} 
                required 
              />
            </div>

            <div class="form-group">
              <label for="confirm-new-password">تأكيد كلمة المرور الجديدة</label>
              <input 
                id="confirm-new-password" 
                type="password" 
                bind:value={confirmNewPassword} 
                required 
              />
            </div>

            <button type="submit" class="btn btn-primary">تغيير كلمة المرور</button>
          </form>
        </div>
      {/if}
    </div>
  {/if}
</div>

<style>
  .profile-page {
    max-width: 800px;
    margin: 0 auto;
    padding: 0 1rem;
  }

  h1 {
    margin-bottom: 2rem;
  }

  .error-message {
    background-color: #f8d7da;
    color: #721c24;
    padding: 0.75rem;
    border-radius: 4px;
    margin-bottom: 1rem;
  }

  .profile-tabs {
    display: flex;
    border-bottom: 1px solid #ddd;
    margin-bottom: 2rem;
  }

  .tab-btn {
    background: none;
    border: none;
    padding: 1rem 1.5rem;
    cursor: pointer;
    position: relative;
    transition: color 0.2s;
  }

  .tab-btn:hover {
    color: #007bff;
  }

  .tab-btn.active {
    color: #007bff;
  }

  .tab-btn.active::after {
    content: '';
    position: absolute;
    bottom: -1px;
    left: 0;
    width: 100%;
    height: 2px;
    background-color: #007bff;
  }

  .profile-section {
    background-color: #fff;
    padding: 2rem;
    border-radius: 8px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  }

  .form-group {
    margin-bottom: 1.5rem;
  }

  label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 500;
  }

  input {
    width: 100%;
    padding: 0.75rem;
    border: 1px solid #ddd;
    border-radius: 4px;
    font-size: 1rem;
  }

  input:focus {
    outline: none;
    border-color: #007bff;
    box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.25);
  }

  .btn {
    display: inline-block;
    padding: 0.75rem 1.5rem;
    background-color: #007bff;
    color: white;
    border: none;
    border-radius: 4px;
    font-size: 1rem;
    cursor: pointer;
    transition: background-color 0.2s;
  }

  .btn:hover {
    background-color: #0069d9;
  }

  .btn-outline {
    background-color: transparent;
    color: #007bff;
    border: 1px solid #007bff;
  }

  .btn-outline:hover {
    background-color: #007bff;
    color: white;
  }

  .orders-list {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }

  .order-item {
    border: 1px solid #ddd;
    border-radius: 8px;
    overflow: hidden;
  }

  .order-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem;
    background-color: #f8f9fa;
  }

  .order-number {
    font-weight: bold;
  }

  .order-status {
    padding: 0.25rem 0.75rem;
    border-radius: 20px;
    font-size: 0.875rem;
    font-weight: 500;
  }

  .order-items {
    padding: 1rem;
  }

  .order-item-product {
    display: flex;
    gap: 1rem;
    margin-bottom: 1rem;
  }

  .order-item-product:last-child {
    margin-bottom: 0;
  }

  .order-item-product img {
    width: 60px;
    height: 60px;
    object-fit: cover;
    border-radius: 4px;
  }

  .item-details h4 {
    margin: 0 0 0.5rem;
  }

  .item-details p {
    margin: 0.25rem 0;
    font-size: 0.875rem;
    color: #6c757d;
  }

  .order-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem;
    background-color: #f8f9fa;
    border-top: 1px solid #ddd;
  }

  .order-total {
    font-weight: bold;
  }

  @media (max-width: 768px) {
    .profile-tabs {
      overflow-x: auto;
    }

    .order-header {
      flex-direction: column;
      align-items: flex-start;
      gap: 0.5rem;
    }

    .order-footer {
      flex-direction: column;
      align-items: flex-start;
      gap: 1rem;
    }
  }
</style>
