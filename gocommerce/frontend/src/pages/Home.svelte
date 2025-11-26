<!-- الصفحة الرئيسية -->
<script>
  import { onMount } from 'svelte';
  import { link } from 'svelte-spa-router';

  let featuredProducts = [];
  let loading = true;

  onMount(async () => {
    try {
      const response = await fetch('/api/products/featured');
      featuredProducts = await response.json();
    } catch (err) {
      console.error('Error fetching products:', err);
    } finally {
      loading = false;
    }
  });
</script>

<div class="home">
  <section class="hero">
    <h1>أهلاً بك في GoCommerce</h1>
    <p>منصتك الأولى للتسوق الإلكتروني</p>
    <a href="/products" use:link class="btn">تسوق الآن</a>
  </section>

  <section class="featured-products">
    <h2>المنتجات المميزة</h2>
    {#if loading}
      <p>جاري التحميل...</p>
    {:else}
      <div class="products-grid">
        {#each featuredProducts as product}
          <div class="product-card">
            <img src={product.image || '/placeholder.jpg'} alt={product.name} />
            <h3>{product.name}</h3>
            <p>{product.price} ريال</p>
          </div>
        {/each}
      </div>
    {/if}
  </section>
</div>

<style>
  .home {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 1rem;
  }

  .hero {
    background-color: #f9f9f9;
    padding: 4rem 2rem;
    text-align: center;
    margin-bottom: 2rem;
    border-radius: 8px;
  }

  .hero h1 {
    font-size: 2.5rem;
    margin-bottom: 1rem;
  }

  .btn {
    display: inline-block;
    padding: 0.75rem 1.5rem;
    background-color: #007bff;
    color: white;
    text-decoration: none;
    border-radius: 4px;
  }

  .products-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 1.5rem;
  }

  .product-card {
    border: 1px solid #ddd;
    padding: 1rem;
    border-radius: 4px;
  }

  .product-card img {
    width: 100%;
    height: 200px;
    object-fit: cover;
    margin-bottom: 1rem;
  }
</style>
