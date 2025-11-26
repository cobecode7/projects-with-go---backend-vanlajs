<!-- صفحة الدفع -->
<script>
  import { onMount } from 'svelte';
  import { link } from 'svelte-spa-router';
  import { cartAPI, ordersAPI, authAPI } from '../lib/api.js';

  // متغيرات الصفحة
  let cart = [];
  let user = null;
  let loading = true;
  let error = '';
  let orderPlaced = false;
  let orderId = null;

  // بيانات النموذج
  let shippingAddress = {
    name: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    country: 'المملكة العربية السعودية'
  };

  // بيانات الدفع
  let paymentMethod = 'cash'; // cash أو card

  // عند تحميل الصفحة
  onMount(async () => {
    try {
      // جلب بيانات السلة
      const cartResponse = await cartAPI.get();
      cart = cartResponse.data.items || [];

      if (cart.length === 0) {
        error = 'سلتك فارغة. يرجى إضافة منتجات قبل المتابعة.';
        return;
      }

      // جلب بيانات المستخدم
      const userResponse = await authAPI.getCurrentUser();
      user = userResponse.data;

      // تعبئة بيانات الشحن ببيانات المستخدم إذا كانت متوفرة
      if (user) {
        shippingAddress.name = user.name || '';
        shippingAddress.phone = user.phone || '';
        shippingAddress.address = user.address || '';
      }
    } catch (err) {
      error = 'حدث خطأ أثناء تحميل البيانات';
      console.error('Error loading checkout data:', err);
    } finally {
      loading = false;
    }
  });

  // حساب المجموع الفرعي
  $: subtotal = cart.reduce((total, item) => {
    const price = item.product.discount 
      ? item.product.price * (1 - item.product.discount / 100) 
      : item.product.price;
    return total + (price * item.quantity);
  }, 0);

  // حساب الشحن
  $: shipping = subtotal > 200 ? 0 : 15;

  // حساب المجموع
  $: total = subtotal + shipping;

  // دالة إتمام الطلب
  async function placeOrder() {
    // التحقق من صحة البيانات
    if (!shippingAddress.name || !shippingAddress.phone || !shippingAddress.address || !shippingAddress.city) {
      error = 'يرجى ملء جميع حقول العنوان';
      return;
    }

    loading = true;
    error = '';

    try {
      // إنشاء طلب جديد
      const orderData = {
        items: cart.map(item => ({
          product: item.product.id,
          quantity: item.quantity,
          price: item.product.discount 
            ? item.product.price * (1 - item.product.discount / 100) 
            : item.product.price
        })),
        shippingAddress,
        paymentMethod,
        subtotal,
        shipping,
        total
      };

      const response = await ordersAPI.create(orderData);
      orderId = response.data.id;

      // تفريغ السلة بعد إتمام الطلب بنجاح
      await cartAPI.clear();

      orderPlaced = true;
    } catch (err) {
      error = 'حدث خطأ أثناء إتمام الطلب. يرجى المحاولة مرة أخرى.';
      console.error('Error placing order:', err);
    } finally {
      loading = false;
    }
  }
</script>

<div class="checkout-page">
  <h1>إتمام الطلب</h1>

  {#if loading}
    <div class="loading-indicator">
      <div class="loading-spinner"></div>
      <p>جاري التحميل...</p>
    </div>
  {:else if error}
    <div class="error-message">{error}</div>
  {:else if orderPlaced}
    <div class="order-success">
      <div class="success-icon">✓</div>
      <h2>تم إتمام طلبك بنجاح!</h2>
      <p>رقم طلبك: #{orderId}</p>
      <p>شكراً لك على الشراء من GoCommerce</p>
      <div class="order-actions">
        <a href={`/orders/${orderId}`} use:link class="btn btn-primary">عرض تفاصيل الطلب</a>
        <a href="/" use:link class="btn btn-outline">العودة للرئيسية</a>
      </div>
    </div>
  {:else}
    <div class="checkout-container">
      <div class="checkout-form">
        <div class="form-section">
          <h2>عنوان الشحن</h2>
          <form>
            <div class="form-row">
              <div class="form-group">
                <label for="name">الاسم الكامل</label>
                <input 
                  id="name" 
                  type="text" 
                  bind:value={shippingAddress.name} 
                  required 
                />
              </div>

              <div class="form-group">
                <label for="phone">رقم الهاتف</label>
                <input 
                  id="phone" 
                  type="tel" 
                  bind:value={shippingAddress.phone} 
                  required 
                />
              </div>
            </div>

            <div class="form-group">
              <label for="address">العنوان</label>
              <input 
                id="address" 
                type="text" 
                bind:value={shippingAddress.address} 
                required 
              />
            </div>

            <div class="form-row">
              <div class="form-group">
                <label for="city">المدينة</label>
                <input 
                  id="city" 
                  type="text" 
                  bind:value={shippingAddress.city} 
                  required 
                />
              </div>

              <div class="form-group">
                <label for="postalCode">الرمز البريدي</label>
                <input 
                  id="postalCode" 
                  type="text" 
                  bind:value={shippingAddress.postalCode} 
                />
              </div>
            </div>

            <div class="form-group">
              <label for="country">البلد</label>
              <input 
                id="country" 
                type="text" 
                bind:value={shippingAddress.country} 
                disabled 
              />
            </div>
          </form>
        </div>

        <div class="form-section">
          <h2>طريقة الدفع</h2>
          <div class="payment-methods">
            <div class="payment-option">
              <input 
                type="radio" 
                id="cash" 
                bind:group={paymentMethod} 
                value="cash" 
              />
              <label for="cash">الدفع عند الاستلام</label>
            </div>

            <div class="payment-option">
              <input 
                type="radio" 
                id="card" 
                bind:group={paymentMethod} 
                value="card" 
              />
              <label for="card">بطاقة ائتمان</label>
            </div>
          </div>

          {#if paymentMethod === 'card'}
            <div class="card-details">
              <div class="form-group">
                <label for="cardNumber">رقم البطاقة</label>
                <input id="cardNumber" type="text" placeholder="1234 5678 9012 3456" />
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label for="expiryDate">تاريخ الانتهاء</label>
                  <input id="expiryDate" type="text" placeholder="MM/YY" />
                </div>

                <div class="form-group">
                  <label for="cvv">CVV</label>
                  <input id="cvv" type="text" placeholder="123" />
                </div>
              </div>

              <div class="form-group">
                <label for="cardName">الاسم على البطاقة</label>
                <input id="cardName" type="text" />
              </div>
            </div>
          {/if}
        </div>
      </div>

      <div class="order-summary">
        <h2>ملخص الطلب</h2>

        <div class="order-items">
          {#each cart as item}
            <div class="order-item">
              <div class="item-info">
                <h4>{item.product.name}</h4>
                <p>الكمية: {item.quantity}</p>
              </div>
              <div class="item-price">
                {#if item.product.discount}
                  {(item.product.price * (1 - item.product.discount / 100) * item.quantity).toFixed(2)} ريال
                {:else}
                  {(item.product.price * item.quantity).toFixed(2)} ريال
                {/if}
              </div>
            </div>
          {/each}
        </div>

        <div class="order-totals">
          <div class="total-row">
            <span>المجموع الفرعي:</span>
            <span>{subtotal.toFixed(2)} ريال</span>
          </div>

          <div class="total-row">
            <span>الشحن:</span>
            <span>{shipping.toFixed(2)} ريال</span>
          </div>

          <div class="total-row total">
            <span>المجموع:</span>
            <span>{total.toFixed(2)} ريال</span>
          </div>
        </div>

        <button 
          class="btn btn-primary place-order-btn" 
          on:click={placeOrder}
          disabled={loading}
        >
          {loading ? 'جاري إتمام الطلب...' : 'إتمام الطلب'}
        </button>

        <a href="/cart" use:link class="btn btn-outline">العودة للسلة</a>
      </div>
    </div>
  {/if}
</div>

<style>
  .checkout-page {
    max-width: 1200px;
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

  .order-success {
    text-align: center;
    padding: 3rem 0;
  }

  .success-icon {
    width: 80px;
    height: 80px;
    background-color: #28a745;
    color: white;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 2.5rem;
    margin: 0 auto 1.5rem;
  }

  .order-actions {
    display: flex;
    gap: 1rem;
    justify-content: center;
    margin-top: 2rem;
  }

  .checkout-container {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 2rem;
  }

  .form-section {
    background-color: #fff;
    padding: 1.5rem;
    border-radius: 8px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    margin-bottom: 2rem;
  }

  h2 {
    margin-top: 0;
    margin-bottom: 1.5rem;
    font-size: 1.5rem;
  }

  .form-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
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

  input:disabled {
    background-color: #f8f9fa;
    cursor: not-allowed;
  }

  .payment-methods {
    margin-bottom: 1.5rem;
  }

  .payment-option {
    display: flex;
    align-items: center;
    margin-bottom: 0.75rem;
  }

  .payment-option input {
    width: auto;
    margin-left: 0.5rem;
  }

  .card-details {
    background-color: #f8f9fa;
    padding: 1.5rem;
    border-radius: 4px;
  }

  .order-summary {
    background-color: #f8f9fa;
    padding: 1.5rem;
    border-radius: 8px;
    height: fit-content;
  }

  .order-items {
    margin-bottom: 1.5rem;
  }

  .order-item {
    display: flex;
    justify-content: space-between;
    margin-bottom: 1rem;
    padding-bottom: 1rem;
    border-bottom: 1px solid #ddd;
  }

  .order-item:last-child {
    margin-bottom: 0;
    padding-bottom: 0;
    border-bottom: none;
  }

  .item-info h4 {
    margin: 0 0 0.25rem;
    font-size: 1rem;
  }

  .item-info p {
    margin: 0;
    color: #6c757d;
    font-size: 0.875rem;
  }

  .item-price {
    font-weight: bold;
  }

  .order-totals {
    margin-bottom: 2rem;
  }

  .total-row {
    display: flex;
    justify-content: space-between;
    margin-bottom: 0.75rem;
  }

  .total-row.total {
    font-weight: bold;
    font-size: 1.125rem;
    padding-top: 0.75rem;
    border-top: 1px solid #ddd;
  }

  .place-order-btn {
    width: 100%;
    margin-bottom: 1rem;
  }

  .btn {
    display: block;
    width: 100%;
    padding: 0.75rem;
    text-align: center;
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

  .btn-primary:hover:not(:disabled) {
    background-color: #0069d9;
  }

  .btn-primary:disabled {
    background-color: #6c757d;
    cursor: not-allowed;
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

  @media (max-width: 992px) {
    .checkout-container {
      grid-template-columns: 1fr;
    }

    .form-row {
      grid-template-columns: 1fr;
    }
  }
</style>
