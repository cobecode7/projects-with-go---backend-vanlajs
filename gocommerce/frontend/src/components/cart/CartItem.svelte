<!-- مكون عنصر السلة -->
<script>
  import { link } from 'svelte-spa-router';

  export let item;
  export let updateQuantity;
  export let removeItem;

  // متغيرات محلية
  let quantity = item.quantity;

  // تحديث الكمية
  function handleQuantityChange() {
    if (quantity !== item.quantity) {
      updateQuantity(item.id, quantity);
    }
  }

  // زيادة الكمية
  function increaseQuantity() {
    quantity += 1;
    updateQuantity(item.id, quantity);
  }

  // تقليل الكمية
  function decreaseQuantity() {
    if (quantity > 1) {
      quantity -= 1;
      updateQuantity(item.id, quantity);
    }
  }
</script>

<div class="cart-item">
  <div class="item-image">
    <a href={`/products/${item.product.id}`} use:link>
      <img src={item.product.image || '/placeholder.jpg'} alt={item.product.name} />
    </a>
  </div>

  <div class="item-details">
    <h3>
      <a href={`/products/${item.product.id}`} use:link>
        {item.product.name}
      </a>
    </h3>

    {#if item.product.discount}
      <div class="price">
        <span class="original-price">{item.product.price} ريال</span>
        <span class="discount-price">{item.product.price * (1 - item.product.discount / 100)} ريال</span>
      </div>
    {:else}
      <div class="price">
        <span class="current-price">{item.product.price} ريال</span>
      </div>
    {/if}
  </div>

  <div class="item-quantity">
    <div class="quantity-selector">
      <button on:click={decreaseQuantity} disabled={quantity <= 1}>-</button>
      <input 
        type="number" 
        min="1" 
        bind:value={quantity} 
        on:change={handleQuantityChange}
      />
      <button on:click={increaseQuantity}>+</button>
    </div>
  </div>

  <div class="item-subtotal">
    {#if item.product.discount}
      {(item.product.price * (1 - item.product.discount / 100) * quantity).toFixed(2)} ريال
    {:else}
      {(item.product.price * quantity).toFixed(2)} ريال
    {/if}
  </div>

  <div class="item-actions">
    <button class="remove-btn" on:click={() => removeItem(item.id)}>
      حذف
    </button>
  </div>
</div>

<style>
  .cart-item {
    display: grid;
    grid-template-columns: 80px 1fr auto auto auto;
    gap: 1rem;
    align-items: center;
    padding: 1rem;
    border-bottom: 1px solid #eee;
  }

  .item-image img {
    width: 80px;
    height: 80px;
    object-fit: cover;
    border-radius: 4px;
  }

  .item-details h3 {
    margin: 0 0 0.5rem;
    font-size: 1rem;
  }

  .item-details a {
    color: inherit;
    text-decoration: none;
  }

  .item-details a:hover {
    color: #007bff;
  }

  .price {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .original-price {
    text-decoration: line-through;
    color: #6c757d;
    font-size: 0.875rem;
  }

  .discount-price,
  .current-price {
    font-weight: bold;
    color: #007bff;
  }

  .quantity-selector {
    display: flex;
    align-items: center;
    border: 1px solid #ddd;
    border-radius: 4px;
  }

  .quantity-selector button {
    background: none;
    border: none;
    width: 30px;
    height: 30px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .quantity-selector button:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .quantity-selector input {
    width: 40px;
    text-align: center;
    border: none;
    outline: none;
  }

  .item-subtotal {
    font-weight: bold;
    min-width: 100px;
    text-align: right;
  }

  .remove-btn {
    background: none;
    border: none;
    color: #dc3545;
    cursor: pointer;
    padding: 0.5rem;
  }

  .remove-btn:hover {
    text-decoration: underline;
  }

  @media (max-width: 768px) {
    .cart-item {
      grid-template-columns: 80px 1fr;
      grid-template-rows: auto auto auto;
      gap: 0.5rem;
    }

    .item-image {
      grid-row: 1 / span 3;
    }

    .item-details {
      grid-column: 2;
    }

    .item-quantity {
      grid-column: 2;
      justify-self: start;
    }

    .item-subtotal {
      grid-column: 2;
      justify-self: start;
    }

    .item-actions {
      grid-column: 2;
      justify-self: start;
    }
  }
</style>
