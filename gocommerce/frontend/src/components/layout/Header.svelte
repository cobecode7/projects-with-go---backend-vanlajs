<!-- مكون الرأس لتطبيق GoCommerce -->
<!-- هذا المكون يوفر شريط التنقل العلوي -->

<script>
  import { onMount } from 'svelte';
  import { link } from 'svelte-spa-router';
  import { authAPI } from '../../lib/api.js';

  // متغيرات لحالة المستخدم
  let isLoggedIn = false;
  let user = null;
  let mobileMenuOpen = false;
  let searchQuery = '';

  // فحص حالة المستخدم عند تحميل المكون
  onMount(async () => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const response = await authAPI.getCurrentUser();
        user = response.data;
        isLoggedIn = true;
      } catch (error) {
        console.error('Error fetching user:', error);
        localStorage.removeItem('token');
      }
    }
  });

  // دالة تسجيل الخروج
  async function logout() {
    try {
      await authAPI.logout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      window.location.href = '/';
    }
  }

  // دالة البحث عن المنتجات
  function searchProducts() {
    if (searchQuery.trim()) {
      window.location.href = `/products?q=${encodeURIComponent(searchQuery)}`;
    }
  }

  // تبديل حالة القائمة المتنقلة
  function toggleMobileMenu() {
    mobileMenuOpen = !mobileMenuOpen;
  }
</script>

<!-- الشريط العلوي -->
<header class="header">
  <div class="container">
    <div class="logo">
      <a href="/" use:link>
        <img src="/logo.png" alt="GoCommerce" />
      </a>
    </div>

    <div class="search">
      <form on:submit|preventDefault={searchProducts}>
        <input 
          type="text" 
          placeholder="ابحث عن منتجات..." 
          bind:value={searchQuery}
        />
        <button type="submit">بحث</button>
      </form>
    </div>

    <nav class="{mobileMenuOpen ? 'mobile-open' : ''}">
      <ul>
        <li><a href="/" use:link>الرئيسية</a></li>
        <li><a href="/products" use:link>المنتجات</a></li>
        <li><a href="/cart" use:link>السلة</a></li>
        {#if isLoggedIn}
          <li class="user-menu">
            <a href="/profile" use:link>
              {user.name}
            </a>
            <ul class="dropdown">
              <li><a href="/profile" use:link>الملف الشخصي</a></li>
              <li><a href="/orders" use:link>طلباتي</a></li>
              <li><a href="/" on:click={logout}>تسجيل الخروج</a></li>
            </ul>
          </li>
        {:else}
          <li><a href="/login" use:link>تسجيل الدخول</a></li>
          <li><a href="/register" use:link>إنشاء حساب</a></li>
        {/if}
      </ul>
    </nav>

    <button class="mobile-menu-btn" on:click={toggleMobileMenu}>
      ☰
    </button>
  </div>
</header>

<style>
  /* أنماط الشريط العلوي */
  .header {
    background-color: #fff;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    position: sticky;
    top: 0;
    z-index: 100;
  }

  .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 1rem;
  }

  .header .container {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 1rem;
  }

  .logo img {
    height: 40px;
  }

  .search {
    flex: 1;
    max-width: 500px;
    margin: 0 2rem;
  }

  .search form {
    display: flex;
  }

  .search input {
    flex: 1;
    padding: 0.5rem;
    border: 1px solid #ddd;
    border-radius: 4px 0 0 4px;
    outline: none;
  }

  .search button {
    padding: 0.5rem 1rem;
    background-color: #007bff;
    color: white;
    border: 1px solid #007bff;
    border-radius: 0 4px 4px 0;
    cursor: pointer;
  }

  nav ul {
    display: flex;
    list-style: none;
    margin: 0;
    padding: 0;
    gap: 1rem;
  }

  nav a {
    text-decoration: none;
    color: #333;
    padding: 0.5rem;
    transition: color 0.2s;
  }

  nav a:hover {
    color: #007bff;
  }

  .user-menu {
    position: relative;
  }

  .dropdown {
    position: absolute;
    top: 100%;
    left: 0;
    background-color: #fff;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    border-radius: 4px;
    min-width: 150px;
    display: none;
    flex-direction: column;
    gap: 0;
  }

  .user-menu:hover .dropdown {
    display: flex;
  }

  .dropdown li {
    margin: 0;
  }

  .dropdown a {
    display: block;
    padding: 0.5rem 1rem;
    white-space: nowrap;
  }

  .dropdown a:hover {
    background-color: #f8f9fa;
  }

  .mobile-menu-btn {
    display: none;
    background: none;
    border: none;
    font-size: 1.5rem;
    cursor: pointer;
  }

  /* أنماط للشاشات الصغيرة */
  @media (max-width: 768px) {
    .header .container {
      flex-wrap: wrap;
    }

    .search {
      order: 3;
      width: 100%;
      margin: 1rem 0 0;
    }

    nav {
      display: none;
      width: 100%;
      order: 4;
    }

    nav.mobile-open {
      display: block;
    }

    nav ul {
      flex-direction: column;
      gap: 0;
    }

    .mobile-menu-btn {
      display: block;
      order: 2;
    }

    .user-menu .dropdown {
      position: static;
      box-shadow: none;
      display: flex;
    }
  }
</style>
