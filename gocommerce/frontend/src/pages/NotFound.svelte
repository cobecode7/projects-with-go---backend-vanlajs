<!-- صفحة 404 للصفحات غير الموجودة -->
<script>
  import { link } from 'svelte-spa-router';
</script>

<div class="not-found-page">
  <div class="not-found-content">
    <h1>404</h1>
    <h2>الصفحة غير موجودة</h2>
    <p>عذراً، الصفحة التي تبحث عنها غير موجودة أو قد تم نقلها.</p>
    <a href="/" use:link class="btn">العودة إلى الصفحة الرئيسية</a>
  </div>
</div>

<style>
  .not-found-page {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 80vh;
    padding: 2rem 1rem;
  }

  .not-found-content {
    text-align: center;
    max-width: 600px;
  }

  h1 {
    font-size: 6rem;
    margin: 0;
    color: #007bff;
  }

  h2 {
    font-size: 2rem;
    margin: 1rem 0;
  }

  p {
    margin-bottom: 2rem;
    color: #6c757d;
  }

  .btn {
    display: inline-block;
    padding: 0.75rem 1.5rem;
    background-color: #007bff;
    color: white;
    text-decoration: none;
    border-radius: 4px;
    transition: background-color 0.2s;
  }

  .btn:hover {
    background-color: #0069d9;
  }
</style>
