// Auth Module
// authAPI will be available from api.js via window.authAPI

// DOM Elements
const loginLink = document.getElementById('login-link');
const userMenu = document.getElementById('user-menu');
const userName = document.getElementById('user-name');
const logoutLink = document.getElementById('logout-link');

// Check if user is logged in
function isLoggedIn() {
    return localStorage.getItem('token') !== null;
}

// Get current user
function getCurrentUser() {
    const userJSON = localStorage.getItem('user');
    return userJSON ? JSON.parse(userJSON) : null;
}

// Update UI based on authentication status
function updateAuthUI() {
    if (isLoggedIn()) {
        const user = getCurrentUser();
        if (user) {
            // Show user menu
            if (userMenu) userMenu.style.display = 'block';
            if (userName) userName.textContent = user.first_name || 'User';

            // Hide login link
            if (loginLink) loginLink.style.display = 'none';
        }
    } else {
        // Show login link
        if (loginLink) loginLink.style.display = 'block';

        // Hide user menu
        if (userMenu) userMenu.style.display = 'none';
    }
}

// Login function
async function login(email, password) {
    try {
        const response = await authAPI.login({ email, password });

        // Save token and user to localStorage
        localStorage.setItem('token', response.token);
        localStorage.setItem('user', JSON.stringify(response.user));

        // Update UI
        updateAuthUI();

        // Redirect to home page
        window.location.href = 'index.html';

        return response;
    } catch (error) {
        throw error;
    }
}

// Register function
async function register(userData) {
    try {
        const response = await authAPI.register(userData);

        // Save token and user to localStorage
        localStorage.setItem('token', response.token);
        localStorage.setItem('user', JSON.stringify(response.user));

        // Update UI
        updateAuthUI();

        // Redirect to home page
        window.location.href = 'index.html';

        return response;
    } catch (error) {
        throw error;
    }
}

// Logout function
function logout() {
    // Remove token and user from localStorage
    localStorage.removeItem('token');
    localStorage.removeItem('user');

    // Update UI
    updateAuthUI();

    // Redirect to login page
    window.location.href = 'login.html';
}

// Show alert message
function showAlert(message, type = 'danger') {
    // Create alert element
    const alert = document.createElement('div');
    alert.className = `alert alert-${type}`;
    alert.textContent = message;

    // Insert at the top of the main content
    const main = document.querySelector('.main');
    if (main) {
        main.insertBefore(alert, main.firstChild);

        // Scroll to top
        window.scrollTo(0, 0);

        // Remove after 5 seconds
        setTimeout(() => {
            if (alert.parentNode) {
                alert.parentNode.removeChild(alert);
            }
        }, 5000);
    }
}

// Initialize authentication
document.addEventListener('DOMContentLoaded', () => {
    // Update UI based on authentication status
    updateAuthUI();

    // Add logout event listener
    if (logoutLink) {
        logoutLink.addEventListener('click', (e) => {
            e.preventDefault();
            logout();
        });
    }

    // Handle login form
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            // Get form data
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;

            // Show loading state
            const submitBtn = loginForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span class="spinner"></span> جاري تسجيل الدخول...';

            try {
                // Login
                await login(email, password);
            } catch (error) {
                // Show error
                showAlert(error.message, 'danger');

                // Reset button
                submitBtn.disabled = false;
                submitBtn.textContent = originalText;
            }
        });
    }

    // Handle register form
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            // Get form data
            const username = document.getElementById('username').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const firstName = document.getElementById('first_name').value;
            const lastName = document.getElementById('last_name').value;
            const phone = document.getElementById('phone').value;
            const address = document.getElementById('address').value;

            // Show loading state
            const submitBtn = registerForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span class="spinner"></span> جاري إنشاء الحساب...';

            try {
                // Register
                await register({
                    username,
                    email,
                    password,
                    first_name: firstName,
                    last_name: lastName,
                    phone,
                    address
                });
            } catch (error) {
                // Show error
                showAlert(error.message, 'danger');

                // Reset button
                submitBtn.disabled = false;
                submitBtn.textContent = originalText;
            }
        });
    }
});

// Make functions available globally
window.isLoggedIn = isLoggedIn;
window.getCurrentUser = getCurrentUser;
window.login = login;
window.register = register;
window.logout = logout;
window.showAlert = showAlert;
};
