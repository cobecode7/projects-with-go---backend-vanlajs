<!-- صفحة تفاصيل المنتج -->
<script>
  import { onMount } from 'svelte';
  import { link } from 'svelte-spa-router';

  let product = null;
  let loading = true;
  let quantity = 1;
  let addedToCart = false;

  // الحصول على معرف المنتج من عنوان URL
  export let params = {};
  const productId = params.id;

  onMount(async () => {
    try {
      const response = await fetch(`/api/products/${productId}`);
      product = await response.json();
    } catch (err) {
      console.error('Error fetching product:', err);
    } finally {
      loading = false;
    }
  });

  // دالة إضافة المنتج للسلة
  async function addToCart() {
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

{#if loading}
  <p>جاري التحميل...</p>
{:else if product}
  <div class="product-detail">
    <div class="product-images">
      <img src={product.image || '/placeholder.jpg'} alt={product.name} />
    </div>

    <div class="product-info">
      <h1>{product.name}</h1>
      <div class="price">{product.price} ريال</div>

      <div class="description">
        <h3>وصف المنتج</h3>
        <p>{product.description}</p>
      </div>

      <div class="purchase">
        <div class="quantity-selector">
          <button on:click={() => quantity = Math.max(1, quantity - 1)}>-</button>
          <input type="number" bind:value={quantity} min="1" />
          <button on:click={() => quantity += 1}>+</button>
        </div>

        <button class="add-to-cart" on:click={addToCart}>
          أضف للسلة
        </button>

        {#if addedToCart}
          <div class="added-message">تم إضافة المنتج للسلة!</div>
        {/if}
      </div>

      <div class="product-meta">
        <div class="meta-item">
          <span>الفئة:</span>
          <a href={`/products?category=${product.category}`}>{product.categoryName}</a>
        </div>
        <div class="meta-item">
          <span>المتوفر:</span>
          {product.inStock ? 'متوفر' : 'غير متوفر'}
        </div>
      </div>
    </div>
  </div>
{:else}
  <p>المنتج غير موجود</p>
{/if}

<style>
  .product-detail {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
    max-width: 1200px;
    margin: 0 auto;
    padding: 2rem 1rem;
  }

  .product-images img {
    width: 100%;
    height: auto;
    border-radius: 8px;
    border: 1px solid #ddd;
  }

  .product-info h1 {
    margin-top: 0;
    font-size: 2rem;
  }

  .price {
    font-size: 1.5rem;
    font-weight: bold;
    color: #007bff;
    margin: 1rem 0;
  }

  .description {
    margin: 2rem 0;
  }

  .description h3 {
    margin-bottom: 0.5rem;
  }

  .purchase {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin: 2rem 0;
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
    width: 40px;
    height: 40px;
    font-size: 1.2rem;
    cursor: pointer;
  }

  .quantity-selector input {
    width: 50px;
    text-align: center;
    border: none;
    outline: none;
  }

  .add-to-cart {
    background-color: #007bff;
    color: white;
    border: none;
    padding: 0.75rem 1.5rem;
    border-radius: 4px;
    cursor: pointer;
    font-size: 1rem;
  }

  .add-to-cart:hover {
    background-color: #0069d9;
  }

  .added-message {
    color: #28a745;
    font-weight: bold;
  }

  .product-meta {
    margin-top: 2rem;
  }

  .meta-item {
    margin-bottom: 0.5rem;
  }

  .meta-item span {
    font-weight: bold;
    margin-left: 0.5rem;
  }

  @media (max-width: 768px) {
    .product-detail {
      grid-template-columns: 1fr;
    }

    .purchase {
      flex-direction: column;
      align-items: stretch;
    }

    .quantity-selector {
      justify-content: center;
    }
  }
</style>
