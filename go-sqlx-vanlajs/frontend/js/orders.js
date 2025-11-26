// Orders Page JavaScript
// orderAPI will be available from api.js via window.orderAPI
// isLoggedIn and showAlert will be available from auth.js via window

// DOM Elements
const ordersContainer = document.querySelector('.orders-container');
const pagination = document.getElementById('pagination');
const orderModal = document.getElementById('order-modal');
const closeModal = document.querySelector('.close-modal');
const modalBody = document.querySelector('.modal-body');

// Current page
let currentPage = 1;

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    // Check if user is logged in
    if (!isLoggedIn()) {
        showAlert('يجب تسجيل الدخول لعرض الطلبات', 'danger');
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 2000);
        return;
    }

    // Load orders
    loadOrders();

    // Setup order modal
    setupOrderModal();
});

// Setup order modal
function setupOrderModal() {
    if (!closeModal) return;

    // Close modal
    closeModal.addEventListener('click', () => {
        orderModal.style.display = 'none';
    });

    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === orderModal) {
            orderModal.style.display = 'none';
        }
    });
}

// Load orders
async function loadOrders() {
    if (!ordersContainer) return;

    try {
        // Show loading state
        ordersContainer.innerHTML = '<div class="loading"><span class="spinner"></span> جاري تحميل الطلبات...</div>';

        // Get orders
        const orders = await orderAPI.getOrders(currentPage, 10);

        // Display orders
        if (orders.length === 0) {
            ordersContainer.innerHTML = '<p class="no-orders">لا توجد طلبات حالياً</p>';
            pagination.innerHTML = '';
        } else {
            let html = '';

            for (const order of orders) {
                const createdDate = new Date(order.created_at).toLocaleDateString('ar-SA');
                const statusClass = getStatusClass(order.status);
                const statusText = getStatusText(order.status);

                html += `
                    <div class="order-card">
                        <div class="order-header">
                            <div class="order-info">
                                <h3 class="order-number">طلب #${order.id}</h3>
                                <p class="order-date">${createdDate}</p>
                            </div>
                            <div class="order-status">
                                <span class="status ${statusClass}">${statusText}</span>
                            </div>
                        </div>
                        <div class="order-body">
                            <div class="order-items-preview">
                                ${order.items.map(item => `
                                    <div class="order-item-preview">
                                        <img src="${item.product ? item.product.image_url || 'https://via.placeholder.com/50x50' : 'https://via.placeholder.com/50x50'}" alt="${item.product ? item.product.name : 'Product'}">
                                        <div class="item-info">
                                            <p class="item-name">${item.product ? item.product.name : 'Product'}</p>
                                            <p class="item-quantity">الكمية: ${item.quantity}</p>
                                        </div>
                                    </div>
                                `).join('')}
                            </div>
                            <div class="order-total">
                                <p>المجموع: ${order.total_amount.toFixed(2)} ريال</p>
                            </div>
                        </div>
                        <div class="order-footer">
                            <button class="btn btn-secondary view-order" data-id="${order.id}">عرض التفاصيل</button>
                        </div>
                    </div>
                `;
            }

            ordersContainer.innerHTML = html;

            // Add event listeners to view order buttons
            document.querySelectorAll('.view-order').forEach(btn => {
                btn.addEventListener('click', () => {
                    const orderId = btn.getAttribute('data-id');
                    viewOrderDetails(orderId);
                });
            });

            // Update pagination
            updatePagination();
        }
    } catch (error) {
        ordersContainer.innerHTML = `<p class="error">حدث خطأ: ${error.message}</p>`;
    }
}

// View order details
async function viewOrderDetails(orderId) {
    if (!orderModal || !modalBody) return;

    try {
        // Show modal
        orderModal.style.display = 'block';

        // Show loading state
        modalBody.innerHTML = '<div class="loading"><span class="spinner"></span> جاري تحميل تفاصيل الطلب...</div>';

        // Get order details
        const order = await orderAPI.getOrder(orderId);

        const createdDate = new Date(order.created_at).toLocaleDateString('ar-SA');
        const statusClass = getStatusClass(order.status);
        const statusText = getStatusText(order.status);

        // Display order details
        modalBody.innerHTML = `
            <div class="order-details">
                <div class="order-details-header">
                    <div class="order-details-info">
                        <h3>طلب #${order.id}</h3>
                        <p>التاريخ: ${createdDate}</p>
                    </div>
                    <div class="order-details-status">
                        <span class="status ${statusClass}">${statusText}</span>
                    </div>
                </div>

                <div class="order-details-section">
                    <h4>معلومات الشحن</h4>
                    <p>${order.shipping_address}</p>
                    <p>طريقة الدفع: ${getPaymentMethodText(order.payment_method)}</p>
                </div>

                <div class="order-details-section">
                    <h4>المنتجات</h4>
                    <div class="order-items">
                        ${order.items.map(item => `
                            <div class="order-item">
                                <div class="order-item-image">
                                    <img src="${item.product ? item.product.image_url || 'https://via.placeholder.com/100x100' : 'https://via.placeholder.com/100x100'}" alt="${item.product ? item.product.name : 'Product'}">
                                </div>
                                <div class="order-item-details">
                                    <h5>${item.product ? item.product.name : 'Product'}</h5>
                                    <p>السعر: ${item.price.toFixed(2)} ريال</p>
                                    <p>الكمية: ${item.quantity}</p>
                                </div>
                                <div class="order-item-total">
                                    ${(item.price * item.quantity).toFixed(2)} ريال
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="order-details-footer">
                    <div class="order-details-total">
                        <p>المجموع: ${order.total_amount.toFixed(2)} ريال</p>
                        <p>الشحن: 15.00 ريال</p>
                        <p class="total">الإجمالي: ${(order.total_amount + 15).toFixed(2)} ريال</p>
                    </div>
                </div>
            </div>
        `;
    } catch (error) {
        modalBody.innerHTML = `<p class="error">حدث خطأ: ${error.message}</p>`;
    }
}

// Get status class
function getStatusClass(status) {
    switch (status) {
        case 'pending':
            return 'status-pending';
        case 'processing':
            return 'status-processing';
        case 'shipped':
            return 'status-shipped';
        case 'delivered':
            return 'status-delivered';
        case 'cancelled':
            return 'status-cancelled';
        default:
            return 'status-unknown';
    }
}

// Get status text
function getStatusText(status) {
    switch (status) {
        case 'pending':
            return 'قيد الانتظار';
        case 'processing':
            return 'قيد المعالجة';
        case 'shipped':
            return 'تم الشحن';
        case 'delivered':
            return 'تم التسليم';
        case 'cancelled':
            return 'ملغي';
        default:
            return 'غير معروف';
    }
}

// Get payment method text
function getPaymentMethodText(method) {
    switch (method) {
        case 'cash_on_delivery':
            return 'الدفع عند الاستلام';
        case 'credit_card':
            return 'بطاقة ائتمانية';
        default:
            return method;
    }
}

// Update pagination
function updatePagination() {
    if (!pagination) return;

    // Simple pagination with just next/prev buttons
    // In a real app, you might want to get the total number of pages from the API

    let html = '';

    // Previous button
    if (currentPage > 1) {
        html += `<button class="pagination-btn prev-page" data-page="${currentPage - 1}"><i class="fas fa-chevron-right"></i> السابق</button>`;
    }

    // Page numbers (simplified - in a real app, you'd calculate these based on total pages)
    html += `<span class="pagination-current">الصفحة ${currentPage}</span>`;

    // Next button
    html += `<button class="pagination-btn next-page" data-page="${currentPage + 1}">التالي <i class="fas fa-chevron-left"></i></button>`;

    pagination.innerHTML = html;

    // Add event listeners
    document.querySelectorAll('.pagination-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            currentPage = parseInt(btn.getAttribute('data-page'));
            loadOrders();
        });
    });
}
