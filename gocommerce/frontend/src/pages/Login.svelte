<!-- صفحة تسجيل الدخول -->
<script>
  import { link } from 'svelte-spa-router';
  import { setAuthToken } from '../lib/api.js';

  let email = '';
  let password = '';
  let loading = false;
  let error = '';

  // دالة تسجيل الدخول
  async function login() {
    if (!email || !password) {
      error = 'يرجى إدخال البريد الإلكتروني وكلمة المرور';
      return;
    }

    loading = true;
    error = '';

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (response.ok) {
        // حفظ التوكن في التخزين المحلي
        setAuthToken(data.token);

        // إعادة توجيه المستخدم إلى الصفحة الرئيسية
        window.location.href = '/';
      } else {
        error = data.message || 'فشل تسجيل الدخول. يرجى التحقق من بياناتك.';
      }
    } catch (err) {
      error = 'حدث خطأ أثناء الاتصال بالخادم. يرجى المحاولة مرة أخرى.';
      console.error('Login error:', err);
    } finally {
      loading = false;
    }
  }
</script>

<div class="auth-page">
  <div class="auth-container">
    <div class="auth-form">
      <h1>تسجيل الدخول</h1>

      {#if error}
        <div class="error-message">{error}</div>
      {/if}

      <form on:submit|preventDefault={login}>
        <div class="form-group">
          <label for="email">البريد الإلكتروني</label>
          <input
            id="email"
            type="email"
            placeholder="example@email.com"
            bind:value={email}
            required
          />
        </div>

        <div class="form-group">
          <label for="password">كلمة المرور</label>
          <input
            id="password"
            type="password"
            placeholder="••••••••"
            bind:value={password}
            required
          />
        </div>

        <div class="form-actions">
          <button type="submit" class="btn btn-primary" disabled={loading}>
            {loading ? 'جاري تسجيل الدخول...' : 'تسجيل الدخول'}
          </button>
        </div>
      </form>

      <div class="auth-links">
        <p>ليس لديك حساب؟ <a href="/register" use:link>إنشاء حساب</a></p>
        <p><a href="/forgot-password">نسيت كلمة المرور؟</a></p>
      </div>
    </div>
  </div>
</div>

<style>
  .auth-page {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 80vh;
    padding: 2rem 1rem;
  }

  .auth-container {
    width: 100%;
    max-width: 400px;
  }

  .auth-form {
    background-color: #fff;
    padding: 2rem;
    border-radius: 8px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  }

  h1 {
    text-align: center;
    margin-top: 0;
    margin-bottom: 1.5rem;
    color: #333;
  }

  .error-message {
    background-color: #f8d7da;
    color: #721c24;
    padding: 0.75rem;
    border-radius: 4px;
    margin-bottom: 1rem;
    text-align: center;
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

  .form-actions {
    margin-bottom: 1.5rem;
  }

  .btn {
    display: block;
    width: 100%;
    padding: 0.75rem;
    background-color: #007bff;
    color: white;
    border: none;
    border-radius: 4px;
    font-size: 1rem;
    cursor: pointer;
    transition: background-color 0.2s;
  }

  .btn:hover:not(:disabled) {
    background-color: #0069d9;
  }

  .btn:disabled {
    background-color: #6c757d;
    cursor: not-allowed;
  }

  .auth-links {
    text-align: center;
  }

  .auth-links p {
    margin: 0.5rem 0;
  }

  .auth-links a {
    color: #007bff;
    text-decoration: none;
  }

  .auth-links a:hover {
    text-decoration: underline;
  }
</style>
