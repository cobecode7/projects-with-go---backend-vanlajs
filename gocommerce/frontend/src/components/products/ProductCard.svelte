<!-- مكون بطاقة المنتج -->
<script>
  import { link } from 'svelte-spa-router';

  // استقبال خصائص المنتج
  export let product;
  export let showAddToCart = true;

  // متغيرات لإدارة الحالة
  let quantity = 1;
  let addedToCart = false;

  // دالة إضافة المنتج للسلة
  async function addToCart(event) {
    // منع انتقال المستخدم إلى صفحة المنتج
    event.stopPropagation();
    event.preventDefault();

    try {
      const response = await fetch('/api/cart', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          productId: product.id,
          quantity: quantity
        })
      });

      if (response.ok) {
        addedToCart = true;
        setTimeout(() => {
          addedToCart = false;
        }, 3000);
      }
    } catch (err) {
      console.error('Error adding to cart:', err);
    }
  }
</script>

<div class="product-card">
  <a href={`/products/${product.id}`} use:link>
    <div class="product-image">
      <img src={product.image || '/placeholder.jpg'} alt={product.name} />
      {#if product.discount}
        <div class="discount-badge">خصم {product.discount}%</div>
      {/if}
    </div>

    <div class="product-info">
      <h3>{product.name}</h3>
      <div class="price">
        {#if product.discount}
          <span class="original-price">{product.price} ريال</span>
          <span class="discount-price">{product.price * (1 - product.discount / 100)} ريال</span>
        {:else}
          <span class="current-price">{product.price} ريال</span>
        {/if}
      </div>

      {#if product.rating}
        <div class="rating">
          <div class="stars" style="--rating: {product.rating}"></div>
          <span class="rating-value">({product.rating})</span>
        </div>
      {/if}
    </div>
  </a>

  {#if showAddToCart}
    <div class="product-actions">
      <div class="quantity-selector">
        <button on:click={(e) => { quantity = Math.max(1, quantity - 1); e.stopPropagation(); }}>-</button>
        <input type="number" bind:value={quantity} min="1" on:click|stopPropagation />
        <button on:click={(e) => { quantity += 1; e.stopPropagation(); }}>+</button>
      </div>

      <button class="add-to-cart" on:click={addToCart}>
        {addedToCart ? 'تمت الإضافة' : 'أضف للسلة'}
      </button>
    </div>
  {/if}
</div>

<style>
  .product-card {
    border: 1px solid #ddd;
    border-radius: 8px;
    overflow: hidden;
    transition: box-shadow 0.2s, transform 0.2s;
    background-color: #fff;
  }

  .product-card:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    transform: translateY(-2px);
  }

  .product-card a {
    text-decoration: none;
    color: inherit;
    display: block;
  }

  .product-image {
    position: relative;
    overflow: hidden;
    height: 200px;
  }

  .product-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s;
  }

  .product-card:hover .product-image img {
    transform: scale(1.05);
  }

  .discount-badge {
    position: absolute;
    top: 10px;
    right: 10px;
    background-color: #dc3545;
    color: white;
    padding: 0.25rem 0.5rem;
    border-radius: 20px;
    font-size: 0.75rem;
    font-weight: bold;
  }

  .product-info {
    padding: 1rem;
  }

  .product-info h3 {
    margin: 0 0 0.5rem;
    font-size: 1rem;
    height: 2.4rem;
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
  }

  .price {
    margin-bottom: 0.5rem;
  }

  .original-price {
    text-decoration: line-through;
    color: #6c757d;
    font-size: 0.875rem;
    margin-left: 0.5rem;
  }

  .discount-price,
  .current-price {
    font-weight: bold;
    color: #007bff;
  }

  .rating {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .stars {
    position: relative;
    display: inline-block;
    font-size: 1rem;
    line-height: 1;
  }

  .stars::before {
    content: '★★★★★';
    letter-spacing: 3px;
    background: linear-gradient(90deg, #ffc107 var(--rating), #ddd var(--rating));
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  .rating-value {
    font-size: 0.875rem;
    color: #6c757d;
  }

  .product-actions {
    display: flex;
    padding: 0 1rem 1rem;
    gap: 0.5rem;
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
  }

  .quantity-selector input {
    width: 40px;
    text-align: center;
    border: none;
    outline: none;
  }

  .add-to-cart {
    flex: 1;
    background-color: #007bff;
    color: white;
    border: none;
    padding: 0.5rem;
    border-radius: 4px;
    cursor: pointer;
    transition: background-color 0.2s;
  }

  .add-to-cart:hover {
    background-color: #0069d9;
  }
</style>
