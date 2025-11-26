// API Base URL
const API_BASE_URL = 'http://localhost:8080/api';

// API Class
class API {
    // Generic GET request
    async get(endpoint) {
        try {
            const response = await fetch(`${API_BASE_URL}${endpoint}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    ...(localStorage.getItem('token') && { 'Authorization': `Bearer ${localStorage.getItem('token')}` })
                }
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || 'Something went wrong');
            }

            return await response.json();
        } catch (error) {
            console.error('API GET Error:', error);
            throw error;
        }
    }

    // Generic POST request
    async post(endpoint, data) {
        try {
            const response = await fetch(`${API_BASE_URL}${endpoint}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    ...(localStorage.getItem('token') && { 'Authorization': `Bearer ${localStorage.getItem('token')}` })
                },
                body: JSON.stringify(data)
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || 'Something went wrong');
            }

            return await response.json();
        } catch (error) {
            console.error('API POST Error:', error);
            throw error;
        }
    }

    // Generic PUT request
    async put(endpoint, data) {
        try {
            const response = await fetch(`${API_BASE_URL}${endpoint}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    ...(localStorage.getItem('token') && { 'Authorization': `Bearer ${localStorage.getItem('token')}` })
                },
                body: JSON.stringify(data)
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || 'Something went wrong');
            }

            return await response.json();
        } catch (error) {
            console.error('API PUT Error:', error);
            throw error;
        }
    }

    // Generic DELETE request
    async delete(endpoint) {
        try {
            const response = await fetch(`${API_BASE_URL}${endpoint}`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                    ...(localStorage.getItem('token') && { 'Authorization': `Bearer ${localStorage.getItem('token')}` })
                }
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || 'Something went wrong');
            }

            return await response.json();
        } catch (error) {
            console.error('API DELETE Error:', error);
            throw error;
        }
    }
}

// Create a singleton instance
const api = new API();

// Product API
window.productAPI = {
    // Get all products with optional filters
    getProducts: async (category = '', activeOnly = true, page = 1, limit = 10, sortBy = 'newest', search = '') => {
        const params = new URLSearchParams({
            category,
            active_only: activeOnly,
            page: page.toString(),
            limit: limit.toString(),
            sort: sortBy,
            search
        });
        return api.get(`/products?${params}`);
    },

    // Get a single product by ID
    getProduct: async (id) => {
        return api.get(`/products/${id}`);
    },

    // Create a new product (requires admin authentication)
    createProduct: async (productData) => {
        return api.post('/products', productData);
    },

    // Update a product (requires admin authentication)
    updateProduct: async (id, productData) => {
        return api.put(`/products/${id}`, productData);
    },

    // Delete a product (requires admin authentication)
    deleteProduct: async (id) => {
        return api.delete(`/products/${id}`);
    },

    // Get product categories
    getCategories: async () => {
        return api.get('/products/categories/list');
    }
};

// Auth API
window.authAPI = {
    // Register a new user
    register: async (userData) => {
        return api.post('/auth/register', userData);
    },

    // Login a user
    login: async (credentials) => {
        return api.post('/auth/login', credentials);
    },

    // Get current user profile
    getProfile: async () => {
        return api.get('/users/profile');
    }
};

// Cart API
window.cartAPI = {
    // Get user's cart
    getCart: async () => {
        return api.get('/cart');
    },

    // Add item to cart
    addToCart: async (productId, quantity) => {
        return api.post('/cart', { product_id: productId, quantity });
    },

    // Update cart item quantity
    updateCartItem: async (itemId, quantity) => {
        return api.put(`/cart/${itemId}`, { quantity });
    },

    // Remove item from cart
    removeFromCart: async (itemId) => {
        return api.delete(`/cart/${itemId}`);
    }
};

// Order API
window.orderAPI = {
    // Get user's orders
    getOrders: async (page = 1, limit = 10) => {
        const params = new URLSearchParams({
            page: page.toString(),
            limit: limit.toString()
        });
        return api.get(`/orders?${params}`);
    },

    // Get a single order by ID
    getOrder: async (id) => {
        return api.get(`/orders/${id}`);
    },

    // Create a new order from cart
    createOrder: async (orderData) => {
        return api.post('/orders', orderData);
    }
};

export default api;
