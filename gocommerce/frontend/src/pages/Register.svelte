<!-- صفحة التسجيل -->
<script>
  import { link } from 'svelte-spa-router';
  import { setAuthToken } from '../lib/api.js';

  let name = '';
  let email = '';
  let password = '';
  let confirmPassword = '';
  let loading = false;
  let error = '';

  // دالة التسجيل
  async function register() {
    // التحقق من صحة البيانات
    if (!name || !email || !password || !confirmPassword) {
      error = 'يرجى ملء جميع الحقول';
      return;
    }

    if (password !== confirmPassword) {
      error = 'كلمات المرور غير متطابقة';
      return;
    }

    if (password.length < 6) {
      error = 'كلمة المرور يجب أن تكون 6 أحرف على الأقل';
      return;
    }

    loading = true;
    error = '';

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, password })
      });

      const data = await response.json();

      if (response.ok) {
        // حفظ التوكن في التخزين المحلي
        setAuthToken(data.token);

        // إعادة توجيه المستخدم إلى الصفحة الرئيسية
        window.location.href = '/';
      } else {
        error = data.message || 'فشل التسجيل. يرجى التحقق من بياناتك.';
      }
    } catch (err) {
      error = 'حدث خطأ أثناء الاتصال بالخادم. يرجى المحاولة مرة أخرى.';
      console.error('Registration error:', err);
    } finally {
      loading = false;
    }
  }
</script>

<div class="auth-page">
  <div class="auth-container">
    <div class="auth-form">
      <h1>إنشاء حساب جديد</h1>

      {#if error}
        <div class="error-message">{error}</div>
      {/if}

      <form on:submit|preventDefault={register}>
        <div class="form-group">
          <label for="name">الاسم الكامل</label>
          <input
            id="name"
            type="text"
            placeholder="الاسم الكامل"
            bind:value={name}
            required
          />
        </div>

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

        <div class="form-group">
          <label for="confirm-password">تأكيد كلمة المرور</label>
          <input
            id="confirm-password"
            type="password"
            placeholder="••••••••"
            bind:value={confirmPassword}
            required
          />
        </div>

        <div class="form-actions">
          <button type="submit" class="btn btn-primary" disabled={loading}>
            {loading ? 'جاري إنشاء الحساب...' : 'إنشاء حساب'}
          </button>
        </div>
      </form>

      <div class="auth-links">
        <p>لديك حساب بالفعل؟ <a href="/login" use:link>تسجيل الدخول</a></p>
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
