<!-- صفحة السلة -->
<script>
  import { onMount } from 'svelte';
  import { link } from 'svelte-spa-router';

  let cartItems = [];
  let loading = true;
  let totalPrice = 0;

  onMount(async () => {
    try {
      const response = await fetch('/api/cart');
      const data = await response.json();
      cartItems = data.items || [];
      calculateTotal();
    } catch (err) {
      console.error('Error fetching cart:', err);
    } finally {
      loading = false;
    }
  });

  // حساب المجموع الكلي
  function calculateTotal() {
    totalPrice = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  }

  // تحديث كمية منتج
  async function updateQuantity(itemId, newQuantity) {
    if (newQuantity < 1) return;

    try {
      const response = await fetch(`/api/cart/${itemId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ quantity: newQuantity })
      });

      if (response.ok) {
        const item = cartItems.find(item => item.id === itemId);
        if (item) {
          item.quantity = newQuantity;
          calculateTotal();
        }
      }
    } catch (err) {
      console.error('Error updating cart:', err);
    }
  }

  // إزالة منتج من السلة
  async function removeItem(itemId) {
    try {
      const response = await fetch(`/api/cart/${itemId}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        cartItems = cartItems.filter(item => item.id !== itemId);
        calculateTotal();
      }
    } catch (err) {
      console.error('Error removing from cart:', err);
    }
  }

  // إتمام الطلب
  async function checkout() {
    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        }
      });

      if (response.ok) {
        // إعادة توجيه المستخدم إلى صفحة تأكيد الطلب
        window.location.href = '/order-confirmation';
      }
    } catch (err) {
      console.error('Error during checkout:', err);
    }
  }
</script>

<div class="cart-page">
  <h1>سلة التسوق</h1>

  {#if loading}
    <p>جاري التحميل...</p>
  {:else if cartItems.length === 0}
    <div class="empty-cart">
      <p>سلتك فارغة</p>
      <a href="/products" use:link class="btn">استمر في التسوق</a>
    </div>
  {:else}
    <div class="cart-container">
      <div class="cart-items">
        {#each cartItems as item}
          <div class="cart-item">
            <div class="item-image">
              <img src={item.image || '/placeholder.jpg'} alt={item.name} />
            </div>

            <div class="item-details">
              <h3><a href={`/products/${item.id}`} use:link>{item.name}</a></h3>
              <p>{item.price} ريال</p>
            </div>

            <div class="item-quantity">
              <button on:click={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
              <input type="number" bind:value={item.quantity} on:change={() => updateQuantity(item.id, item.quantity)} min="1" />
              <button on:click={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
            </div>

            <div class="item-price">
              {item.price * item.quantity} ريال
            </div>

            <button class="remove-item" on:click={() => removeItem(item.id)}>
              ×
            </button>
          </div>
        {/each}
      </div>

      <div class="cart-summary">
        <h2>ملخص الطلب</h2>
        <div class="summary-row">
          <span>المجموع:</span>
          <span>{totalPrice} ريال</span>
        </div>
        <div class="summary-row">
          <span>الشحن:</span>
          <span>20 ريال</span>
        </div>
        <div class="summary-row total">
          <span>الإجمالي:</span>
          <span>{totalPrice + 20} ريال</span>
        </div>

        <button class="checkout-btn" on:click={checkout}>
          إتمام الطلب
        </button>
      </div>
    </div>
  {/if}
</div>

<style>
  .cart-page {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 1rem;
  }

  h1 {
    margin-bottom: 2rem;
  }

  .empty-cart {
    text-align: center;
    padding: 3rem 0;
  }

  .btn {
    display: inline-block;
    padding: 0.75rem 1.5rem;
    background-color: #007bff;
    color: white;
    text-decoration: none;
    border-radius: 4px;
  }

  .cart-container {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 2rem;
  }

  .cart-item {
    display: grid;
    grid-template-columns: 100px 1fr auto auto auto;
    gap: 1rem;
    align-items: center;
    padding: 1rem;
    border-bottom: 1px solid #eee;
  }

  .item-image img {
    width: 100px;
    height: 100px;
    object-fit: cover;
    border-radius: 4px;
  }

  .item-details h3 {
    margin: 0 0 0.5rem;
  }

  .item-details a {
    text-decoration: none;
    color: inherit;
  }

  .item-quantity {
    display: flex;
    align-items: center;
    border: 1px solid #ddd;
    border-radius: 4px;
  }

  .item-quantity button {
    background: none;
    border: none;
    width: 30px;
    height: 30px;
    cursor: pointer;
  }

  .item-quantity input {
    width: 40px;
    text-align: center;
    border: none;
    outline: none;
  }

  .item-price {
    font-weight: bold;
  }

  .remove-item {
    background: none;
    border: none;
    font-size: 1.5rem;
    color: #dc3545;
    cursor: pointer;
  }

  .cart-summary {
    background-color: #f8f9fa;
    padding: 1.5rem;
    border-radius: 4px;
  }

  .summary-row {
    display: flex;
    justify-content: space-between;
    margin-bottom: 0.75rem;
  }

  .summary-row.total {
    font-weight: bold;
    font-size: 1.2rem;
    margin-top: 1rem;
    padding-top: 1rem;
    border-top: 1px solid #ddd;
  }

  .checkout-btn {
    width: 100%;
    padding: 0.75rem;
    background-color: #28a745;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-size: 1rem;
    margin-top: 1.5rem;
  }

  .checkout-btn:hover {
    background-color: #218838;
  }

  @media (max-width: 768px) {
    .cart-container {
      grid-template-columns: 1fr;
    }

    .cart-item {
      grid-template-columns: 80px 1fr;
      grid-template-rows: auto auto auto;
      gap: 0.5rem;
    }

    .item-image {
      grid-row: 1 / span 3;
    }

    .item-quantity {
      grid-column: 2;
    }

    .item-price {
      grid-column: 2;
    }

    .remove-item {
      grid-column: 2;
      justify-self: end;
    }
  }
</style>
