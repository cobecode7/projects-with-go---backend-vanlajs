<!-- صفحة عرض جميع المنتجات -->
<script>
  import { onMount } from 'svelte';
  import ProductCard from '../components/products/ProductCard.svelte';
  import { productsAPI, categoriesAPI } from '../lib/api.js';

  // متغيرات الصفحة
  let products = [];
  let categories = [];
  let loading = true;
  let error = '';

  // متغيرات للتصفية والبحث
  let searchQuery = '';
  let selectedCategory = '';
  let sortBy = 'name';
  let sortOrder = 'asc';
  let currentPage = 1;
  let itemsPerPage = 12;
  let totalItems = 0;

  // عند تحميل الصفحة
  onMount(async () => {
    await loadCategories();
    await loadProducts();
    loading = false;
  });

  // تحميل الفئات
  async function loadCategories() {
    try {
      const response = await categoriesAPI.getAll();
      categories = response.data || [];
    } catch (err) {
      console.error('Error loading categories:', err);
    }
  }

  // تحميل المنتجات
  async function loadProducts() {
    try {
      loading = true;
      const params = new URLSearchParams();

      if (searchQuery) params.append('search', searchQuery);
      if (selectedCategory) params.append('category', selectedCategory);
      params.append('sort', sortBy);
      params.append('order', sortOrder);
      params.append('page', currentPage);
      params.append('limit', itemsPerPage);

      const response = await productsAPI.getAll(`?${params.toString()}`);
      products = response.data.products || [];
      totalItems = response.data.total || 0;
    } catch (err) {
      error = 'حدث خطأ أثناء تحميل المنتجات';
      console.error('Error loading products:', err);
    } finally {
      loading = false;
    }
  }

  // البحث عن المنتجات
  function search() {
    currentPage = 1;
    loadProducts();
  }

  // تغيير الفئة
  function changeCategory() {
    currentPage = 1;
    loadProducts();
  }

  // تغيير الترتيب
  function changeSort() {
    loadProducts();
  }

  // تغيير الصفحة
  function changePage(page) {
    currentPage = page;
    loadProducts();
  }

  // حساب عدد الصفحات
  $: totalPages = Math.ceil(totalItems / itemsPerPage);

  // إنشاء أرقام الصفحات للعرض
  $: pageNumbers = [];
  for (let i = 1; i <= totalPages; i++) {
    if (
      i === 1 || 
      i === totalPages || 
      (i >= currentPage - 2 && i <= currentPage + 2)
    ) {
      pageNumbers.push(i);
    } else if (
      i === currentPage - 3 || 
      i === currentPage + 3
    ) {
      pageNumbers.push('...');
    }
  }
</script>

<div class="products-page">
  <h1>المنتجات</h1>

  <!-- قسم البحث والتصفية -->
  <div class="filters">
    <div class="search-box">
      <form on:submit|preventDefault={search}>
        <input 
          type="text" 
          placeholder="ابحث عن منتجات..." 
          bind:value={searchQuery}
        />
        <button type="submit">بحث</button>
      </form>
    </div>

    <div class="filter-options">
      <div class="filter-group">
        <label for="category">الفئة:</label>
        <select id="category" bind:value={selectedCategory} on:change={changeCategory}>
          <option value="">جميع الفئات</option>
          {#each categories as category}
            <option value={category.id}>{category.name}</option>
          {/each}
        </select>
      </div>

      <div class="filter-group">
        <label for="sort">الترتيب حسب:</label>
        <select id="sort" bind:value={sortBy} on:change={changeSort}>
          <option value="name">الاسم</option>
          <option value="price">السعر</option>
          <option value="rating">التقييم</option>
          <option value="date">تاريخ الإضافة</option>
        </select>
      </div>

      <div class="filter-group">
        <select bind:value={sortOrder} on:change={changeSort}>
          <option value="asc">تصاعدي</option>
          <option value="desc">تنازلي</option>
        </select>
      </div>
    </div>
  </div>

  <!-- رسالة الخطأ -->
  {#if error}
    <div class="error-message">{error}</div>
  {/if}

  <!-- مؤشر التحميل -->
  {#if loading}
    <div class="loading-indicator">جاري التحميل...</div>
  {:else if products.length === 0}
    <div class="no-products">
      <h3>لا توجد منتجات متاحة حالياً</h3>
      <p>يرجى المحاولة لاحقاً أو تغيير معايير البحث</p>
    </div>
  {:else}
    <!-- عرض المنتجات -->
    <div class="products-grid">
      {#each products as product}
        <ProductCard {product} />
      {/each}
    </div>

    <!-- ترقيم الصفحات -->
    {#if totalPages > 1}
      <div class="pagination">
        <button 
          class="page-btn" 
          disabled={currentPage === 1}
          on:click={() => changePage(currentPage - 1)}
        >
          السابق
        </button>

        {#each pageNumbers as pageNum}
          {#if pageNum === '...'}
            <span class="page-dots">...</span>
          {:else}
            <button 
              class="page-btn" 
              class:active={pageNum === currentPage}
              on:click={() => changePage(pageNum)}
            >
              {pageNum}
            </button>
          {/if}
        {/each}

        <button 
          class="page-btn" 
          disabled={currentPage === totalPages}
          on:click={() => changePage(currentPage + 1)}
        >
          التالي
        </button>
      </div>
    {/if}
  {/if}
</div>

<style>
  .products-page {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 1rem;
  }

  h1 {
    margin-bottom: 2rem;
  }

  .filters {
    background-color: #f8f9fa;
    padding: 1.5rem;
    border-radius: 8px;
    margin-bottom: 2rem;
  }

  .search-box {
    margin-bottom: 1rem;
  }

  .search-box form {
    display: flex;
    max-width: 500px;
  }

  .search-box input {
    flex: 1;
    padding: 0.75rem;
    border: 1px solid #ddd;
    border-radius: 4px 0 0 4px;
    font-size: 1rem;
  }

  .search-box button {
    padding: 0.75rem 1.5rem;
    background-color: #007bff;
    color: white;
    border: 1px solid #007bff;
    border-radius: 0 4px 4px 0;
    cursor: pointer;
    font-size: 1rem;
  }

  .filter-options {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
  }

  .filter-group {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .filter-group label {
    font-weight: 500;
    white-space: nowrap;
  }

  .filter-group select {
    padding: 0.5rem;
    border: 1px solid #ddd;
    border-radius: 4px;
    background-color: white;
  }

  .error-message {
    background-color: #f8d7da;
    color: #721c24;
    padding: 1rem;
    border-radius: 4px;
    margin-bottom: 2rem;
    text-align: center;
  }

  .loading-indicator {
    text-align: center;
    padding: 2rem;
    font-size: 1.2rem;
  }

  .no-products {
    text-align: center;
    padding: 3rem;
  }

  .products-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 2rem;
    margin-bottom: 2rem;
  }

  .pagination {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 0.5rem;
    margin-top: 2rem;
  }

  .page-btn {
    padding: 0.5rem 0.75rem;
    background-color: white;
    border: 1px solid #ddd;
    border-radius: 4px;
    cursor: pointer;
  }

  .page-btn:hover:not(:disabled) {
    background-color: #f8f9fa;
  }

  .page-btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .page-btn.active {
    background-color: #007bff;
    color: white;
    border-color: #007bff;
  }

  .page-dots {
    padding: 0 0.5rem;
  }

  @media (max-width: 768px) {
    .filter-options {
      flex-direction: column;
      gap: 1rem;
    }

    .filter-group {
      width: 100%;
    }

    .filter-group select {
      flex: 1;
    }
  }
</style>
