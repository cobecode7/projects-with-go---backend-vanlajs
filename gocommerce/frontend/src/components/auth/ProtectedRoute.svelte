<!-- مكون حماية المسارات -->
<script>
  import { onMount } from 'svelte';
  import { link } from 'svelte-spa-router';

  export let component: Component;
  export let params = {};

  let isLoggedIn = false;
  let loading = true;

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

        if (response.ok) {
          isLoggedIn = true;
        }
      } catch (error) {
        console.error('Error checking authentication:', error);
      }
    }

    loading = false;
  });
</script>

{#if loading}
  <div class="loading-indicator">
    <div class="loading-spinner"></div>
    <p>جاري التحقق من الهوية...</p>
  </div>
{:else if isLoggedIn}
  <svelte:component this={component} {params} />
{:else}
  <div class="auth-message">
    <h2>يجب تسجيل الدخول للوصول إلى هذه الصفحة</h2>
    <p>يرجى تسجيل الدخول أو إنشاء حساب جديد للمتابعة</p>
    <div class="auth-actions">
      <a href="/login" use:link class="btn btn-primary">تسجيل الدخول</a>
      <a href="/register" use:link class="btn btn-outline">إنشاء حساب</a>
    </div>
  </div>
{/if}

<style>
  .loading-indicator {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 50vh;
  }

  .loading-spinner {
    width: 40px;
    height: 40px;
    border: 4px solid #f3f3f3;
    border-top: 4px solid #007bff;
    border-radius: 50%;
    animation: spin 1s linear infinite;
    margin-bottom: 1rem;
  }

  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }

  .auth-message {
    max-width: 500px;
    margin: 0 auto;
    padding: 2rem;
    text-align: center;
  }

  .auth-message h2 {
    margin-bottom: 1rem;
  }

  .auth-message p {
    margin-bottom: 2rem;
    color: #6c757d;
  }

  .auth-actions {
    display: flex;
    gap: 1rem;
    justify-content: center;
  }

  .btn {
    display: inline-block;
    padding: 0.75rem 1.5rem;
    border-radius: 4px;
    text-decoration: none;
    font-size: 1rem;
    cursor: pointer;
    transition: background-color 0.2s;
  }

  .btn-primary {
    background-color: #007bff;
    color: white;
    border: 1px solid #007bff;
  }

  .btn-primary:hover {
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
</style>
