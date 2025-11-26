<!-- مكون التخطيط الرئيسي لتطبيق GoCommerce -->
<!-- هذا المكون يوفر الهيكل الأساسي لجميع صفحات التطبيق -->

<script>
  import { onMount } from 'svelte';
  import Router from 'svelte-spa-router';
  import routes from '../../routes.js';

  // استيراد المكونات الفرعية
  import Header from './Header.svelte';
  import Footer from './Footer.svelte';
  import Loading from '../common/Loading.svelte';
  import Notification from '../common/Notification.svelte';

  // متغيرات لإدارة حالة التطبيق
  let loading = false;
  let notifications = [];

  // دالة لإضافة إشعار
  export function addNotification(message, type = 'info') {
    const id = Date.now();
    notifications = [...notifications, { id, message, type }];

    // إزالة الإشعار تلقائيًا بعد 5 ثوانٍ
    setTimeout(() => {
      notifications = notifications.filter(n => n.id !== id);
    }, 5000);
  }

  // دالة لإزالة إشعار
  function removeNotification(id) {
    notifications = notifications.filter(n => n.id !== id);
  }

  // التحقق من حالة المصادقة عند تحميل التطبيق
  onMount(async () => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        // التحقق من صحة التوكن
        const response = await fetch('/api/auth/me', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        if (!response.ok) {
          // إذا كان التوكن غير صالح، إزالته
          localStorage.removeItem('token');
        }
      } catch (error) {
        console.error('Error checking authentication:', error);
        localStorage.removeItem('token');
      }
    }
  });
</script>

<!-- الهيكل الأساسي للتطبيق -->
<div class="app-container">
  <!-- شريط التنقل العلوي -->
  <Header />

  <!-- المحتوى الرئيسي للتطبيق -->
  <main class="main-content">
    <!-- عرض مؤشر التحميل عند الحاجة -->
    {#if loading}
      <Loading />
    {:else}
      <!-- جهاز التوجيه لعرض الصفحات المناسبة -->
      <Router {routes} />
    {/if}
  </main>

  <!-- تذييل الصفحة -->
  <Footer />

  <!-- عرض الإشعارات -->
  {#each notifications as notification (notification.id)}
    <Notification 
      {notification} 
      on:remove={() => removeNotification(notification.id)} 
    />
  {/each}
</div>

<style>
  /* أنماط التخطيط الرئيسي */
  .app-container {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    font-family: 'Arial', sans-serif;
    color: #333;
  }

  .main-content {
    flex: 1;
    padding: 1rem;
    max-width: 1200px;
    margin: 0 auto;
    width: 100%;
  }

  /* أنماط للشاشات الصغيرة */
  @media (max-width: 768px) {
    .main-content {
      padding: 0.5rem;
    }
  }
</style>
