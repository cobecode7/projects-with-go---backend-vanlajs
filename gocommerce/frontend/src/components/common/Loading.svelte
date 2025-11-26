<!-- مكون التحميل لتطبيق GoCommerce -->
<!-- هذا المكون يعرض مؤشر تحميل عند انتظار البيانات -->

<script>
  // استقبال خاصية لتحديد حجم مؤشر التحميل
  export let size = 'medium'; // small, medium, large

  // تحديد الأبعاد بناءً على الحجم
  $: dimensions = {
    small: { width: '20px', height: '20px' },
    medium: { width: '40px', height: '40px' },
    large: { width: '60px', height: '60px' }
  }[size] || dimensions.medium;
</script>

<!-- مؤشر التحميل -->
<div class="loading-container">
  <div class="spinner" style="width: {dimensions.width}; height: {dimensions.height};"></div>
  <p class="loading-text">جاري التحميل...</p>
</div>

<style>
  .loading-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 2rem;
  }

  .spinner {
    border: 4px solid rgba(0, 0, 0, 0.1);
    border-radius: 50%;
    border-top: 4px solid #007bff;
    animation: spin 1s linear infinite;
  }

  .loading-text {
    margin-top: 1rem;
    color: #6c757d;
  }

  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
</style>
