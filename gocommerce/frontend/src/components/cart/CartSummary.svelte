<!-- مكون ملخص السلة -->
<script>
  export let subtotal;
  export let shipping = 0;
  export let discount = 0;

  // حساب المجموع
  $: total = subtotal + shipping - discount;
</script>

<div class="cart-summary">
  <h3>ملخص الطلب</h3>

  <div class="summary-row">
    <span>المجموع الفرعي:</span>
    <span>{subtotal.toFixed(2)} ريال</span>
  </div>

  <div class="summary-row">
    <span>الشحن:</span>
    <span>{shipping.toFixed(2)} ريال</span>
  </div>

  {#if discount > 0}
    <div class="summary-row discount">
      <span>الخصم:</span>
      <span>-{discount.toFixed(2)} ريال</span>
    </div>
  {/if}

  <div class="summary-row total">
    <span>المجموع:</span>
    <span>{total.toFixed(2)} ريال</span>
  </div>

  <div class="summary-actions">
    <a href="/checkout" class="btn btn-primary">
      إتمام الطلب
    </a>

    <a href="/products" class="btn btn-outline">
      متابعة التسوق
    </a>
  </div>

  <div class="promo-code">
    <h4>كود الخصم</h4>
    <form>
      <input type="text" placeholder="أدخل كود الخصم" />
      <button type="submit">تطبيق</button>
    </form>
  </div>
</div>

<style>
  .cart-summary {
    background-color: #f8f9fa;
    padding: 1.5rem;
    border-radius: 8px;
  }

  h3 {
    margin-top: 0;
    margin-bottom: 1rem;
    font-size: 1.25rem;
  }

  h4 {
    margin-top: 1.5rem;
    margin-bottom: 0.5rem;
    font-size: 1rem;
  }

  .summary-row {
    display: flex;
    justify-content: space-between;
    margin-bottom: 0.75rem;
  }

  .summary-row.total {
    font-weight: bold;
    font-size: 1.125rem;
    padding-top: 0.75rem;
    border-top: 1px solid #ddd;
  }

  .summary-row.discount {
    color: #28a745;
  }

  .summary-actions {
    margin-top: 1.5rem;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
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

  .promo-code form {
    display: flex;
    gap: 0.5rem;
  }

  .promo-code input {
    flex: 1;
    padding: 0.5rem;
    border: 1px solid #ddd;
    border-radius: 4px;
  }

  .promo-code button {
    padding: 0.5rem 1rem;
    background-color: #28a745;
    color: white;
    border: 1px solid #28a745;
    border-radius: 4px;
    cursor: pointer;
  }

  .promo-code button:hover {
    background-color: #218838;
  }
</style>
