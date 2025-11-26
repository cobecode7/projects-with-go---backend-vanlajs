<!-- صفحة عرض طلبات المستخدم -->
<script>
  import { onMount } from 'svelte';
  import { link } from 'svelte-spa-router';
  import { ordersAPI } from '../lib/api.js';

  // متغيرات الصفحة
  let orders = [];
  let loading = true;
  let error = '';

  // عند تحميل الصفحة
  onMount(async () => {
    try {
      const response = await ordersAPI.getUserOrders();
      orders = response.data || [];
    } catch (err) {
      error = 'حدث خطأ أثناء تحميل الطلبات';
      console.error('Error loading orders:', err);
    } finally {
      loading = false;
    }
  });

  // دالة لتحويل حالة الطلب إلى نص عربي
  function getStatusText(status) {
    switch (status) {
      case 'pending': return 'قيد الانتظار';
      case 'processing': return 'قيد المعالجة';
      case 'shipped': return 'تم الشحن';
      case 'delivered': return 'تم التسليم';
      case 'cancelled': return 'ملغي';
      default: return status;
    }
  }

  // دالة لتحديد لون حالة الطلب
  function getStatusClass(status) {
    switch (status) {
      case 'pending': return 'status-pending';
      case 'processing': return 'status-processing';
      case 'shipped': return 'status-shipped';
      case 'delivered': return 'status-delivered';
      case 'cancelled': return 'status-cancelled';
      default: return '';
    }
  }
</script>

<div class="orders-page">
  <h1>طلباتي</h1>

  {#if loading}
    <div class="loading-indicator">
      <div class="loading-spinner"></div>
      <p>جاري تحميل الطلبات...</p>
    </div>
  {:else if error}
    <div class="error-message">{error}</div>
  {:else if orders.length === 0}
    <div class="no-orders">
      <h3>لا توجد طلبات حالياً</h3>
      <p>لم تقم بإنشاء أي طلبات بعد</p>
      <a href="/products" use:link class="btn btn-primary">تسوق الآن</a>
    </div>
  {:else}
    <div class="orders-list">
      {#each orders as order}
        <div class="order-card">
          <div class="order-header">
            <div class="order-info">
              <h3>طلب #{order.id}</h3>
              <p>التاريخ: {new Date(order.createdAt).toLocaleDateString('ar-SA')}</p>
            </div>
            <div class="order-status {getStatusClass(order.status)}">
              {getStatusText(order.status)}
            </div>
          </div>

          <div class="order-items">
            {#each order.items.slice(0, 2) as item}
              <div class="order-item">
                <img src={item.product.image || '/placeholder.jpg'} alt={item.product.name} />
                <div class="item-details">
                  <h4>{item.product.name}</h4>
                  <p>الكمية: {item.quantity}</p>
                </div>
              </div>
            {/each}

            {#if order.items.length > 2}
              <div class="more-items">
                +{order.items.length - 2} منتجات أخرى
              </div>
            {/if}
          </div>

          <div class="order-footer">
            <div class="order-total">
              المجموع: {order.total.toFixed(2)} ريال
            </div>
            <a href={`/orders/${order.id}`} use:link class="btn btn-outline">
              عرض التفاصيل
            </a>
          </div>
        </div>
      {/each}
    </div>
  {/if}
</div>

<style>
  .orders-page {
    max-width: 1000px;
    margin: 0 auto;
    padding: 0 1rem;
  }

  h1 {
    margin-bottom: 2rem;
  }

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

  .error-message {
    background-color: #f8d7da;
    color: #721c24;
    padding: 1rem;
    border-radius: 4px;
    margin-bottom: 2rem;
    text-align: center;
  }

  .no-orders {
    text-align: center;
    padding: 3rem 0;
  }

  .no-orders h3 {
    margin-bottom: 1rem;
  }

  .no-orders p {
    margin-bottom: 2rem;
    color: #6c757d;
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

  .orders-list {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }

  .order-card {
    background-color: #fff;
    border-radius: 8px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    overflow: hidden;
  }

  .order-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1.5rem;
    background-color: #f8f9fa;
  }

  .order-info h3 {
    margin: 0 0 0.5rem;
    font-size: 1.25rem;
  }

  .order-info p {
    margin: 0;
    color: #6c757d;
  }

  .order-status {
    padding: 0.5rem 1rem;
    border-radius: 20px;
    font-size: 0.875rem;
    font-weight: 500;
  }

  .status-pending {
    background-color: #fff3cd;
    color: #856404;
  }

  .status-processing {
    background-color: #cce5ff;
    color: #004085;
  }

  .status-shipped {
    background-color: #d1ecf1;
    color: #0c5460;
  }

  .status-delivered {
    background-color: #d4edda;
    color: #155724;
  }

  .status-cancelled {
    background-color: #f8d7da;
    color: #721c24;
  }

  .order-items {
    padding: 1.5rem;
    display: flex;
    gap: 1rem;
    flex-wrap: wrap;
  }

  .order-item {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    width: calc(50% - 0.5rem);
  }

  .order-item img {
    width: 60px;
    height: 60px;
    object-fit: cover;
    border-radius: 4px;
  }

  .item-details h4 {
    margin: 0 0 0.25rem;
    font-size: 0.9rem;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .item-details p {
    margin: 0;
    font-size: 0.8rem;
    color: #6c757d;
  }

  .more-items {
    display: flex;
    align-items: center;
    justify-content: center;
    width: calc(50% - 0.5rem);
    color: #6c757d;
    font-style: italic;
  }

  .order-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1.5rem;
    background-color: #f8f9fa;
    border-top: 1px solid #eee;
  }

  .order-total {
    font-weight: bold;
    font-size: 1.125rem;
  }

  @media (max-width: 768px) {
    .order-header {
      flex-direction: column;
      align-items: flex-start;
      gap: 1rem;
    }

    .order-items {
      flex-direction: column;
    }

    .order-item,
    .more-items {
      width: 100%;
    }

    .order-footer {
      flex-direction: column;
      align-items: flex-start;
      gap: 1rem;
    }

    .order-footer .btn {
      width: 100%;
      text-align: center;
    }
  }
</style>
