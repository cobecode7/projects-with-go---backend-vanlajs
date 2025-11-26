// Profile Page JavaScript
// authAPI will be available from api.js via window.authAPI
// isLoggedIn, showAlert and logout will be available from auth.js via window

// DOM Elements
const profileName = document.getElementById('profile-name');
const profileEmail = document.getElementById('profile-email');
const profileForm = document.getElementById('profile-form');
const passwordForm = document.getElementById('password-form');
const profileMenuItems = document.querySelectorAll('.profile-menu-item');
const profileTabs = document.querySelectorAll('.profile-tab');

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    // Check if user is logged in
    if (!isLoggedIn()) {
        showAlert('يجب تسجيل الدخول لعرض الملف الشخصي', 'danger');
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 2000);
        return;
    }

    // Load user profile
    loadUserProfile();

    // Setup tab switching
    setupTabs();

    // Setup forms
    setupForms();
});

// Load user profile
async function loadUserProfile() {
    try {
        // Get user profile
        const user = await authAPI.getProfile();

        // Update profile info
        if (profileName) profileName.textContent = `${user.first_name} ${user.last_name}`;
        if (profileEmail) profileEmail.textContent = user.email;

        // Update form fields
        if (document.getElementById('first_name')) document.getElementById('first_name').value = user.first_name || '';
        if (document.getElementById('last_name')) document.getElementById('last_name').value = user.last_name || '';
        if (document.getElementById('email')) document.getElementById('email').value = user.email || '';
        if (document.getElementById('phone')) document.getElementById('phone').value = user.phone || '';
        if (document.getElementById('address')) document.getElementById('address').value = user.address || '';
    } catch (error) {
        showAlert(error.message, 'danger');
    }
}

// Setup tab switching
function setupTabs() {
    profileMenuItems.forEach(item => {
        item.addEventListener('click', () => {
            const tabId = item.getAttribute('data-tab');

            // Update active menu item
            profileMenuItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');

            // Update active tab
            profileTabs.forEach(tab => tab.classList.remove('active'));
            document.getElementById(`${tabId}-tab`).classList.add('active');
        });
    });
}

// Password validation helper
function validatePassword(password) {
    // Check if password is at least 6 characters long
    if (password.length < 6) {
        return { valid: false, message: 'يجب أن تكون كلمة المرور 6 أحرف على الأقل' };
    }

    // Check if password contains at least one uppercase letter
    if (!/[A-Z]/.test(password)) {
        return { valid: false, message: 'يجب أن تحتوي كلمة المرور على حرف كبير واحد على الأقل' };
    }

    // Check if password contains at least one lowercase letter
    if (!/[a-z]/.test(password)) {
        return { valid: false, message: 'يجب أن تحتوي كلمة المرور على حرف صغير واحد على الأقل' };
    }

    // Check if password contains at least one number
    if (!/[0-9]/.test(password)) {
        return { valid: false, message: 'يجب أن تحتوي كلمة المرور على رقم واحد على الأقل' };
    }

    return { valid: true };
}

// Setup forms
function setupForms() {
    // Profile form
    if (profileForm) {
        profileForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            // Get form data
            const firstName = document.getElementById('first_name').value;
            const lastName = document.getElementById('last_name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const address = document.getElementById('address').value;

            // Validate email format
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showAlert('البريد الإلكتروني غير صالح', 'danger');
                return;
            }

            // Show loading state
            const submitBtn = profileForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span class="spinner"></span> جاري حفظ التغييرات...';

            try {
                // Note: In a real app, you would have an API endpoint to update user profile
                // For now, we'll just show a success message
                showAlert('تم حفظ التغييرات بنجاح', 'success');

                // Update profile info
                if (profileName) profileName.textContent = `${firstName} ${lastName}`;
                if (profileEmail) profileEmail.textContent = email;

                // Update user in localStorage
                const user = JSON.parse(localStorage.getItem('user') || '{}');
                user.first_name = firstName;
                user.last_name = lastName;
                user.email = email;
                user.phone = phone;
                user.address = address;
                localStorage.setItem('user', JSON.stringify(user));

                // Update user name in header
                const userNameElement = document.getElementById('user-name');
                if (userNameElement) userNameElement.textContent = `${firstName} ${lastName}`;
            } catch (error) {
                showAlert(error.message, 'danger');
            } finally {
                // Reset button
                submitBtn.disabled = false;
                submitBtn.textContent = originalText;
            }
        });
    }

    // Password form
    if (passwordForm) {
        // Add real-time validation
        const newPasswordInput = document.getElementById('new_password');
        const confirmPasswordInput = document.getElementById('confirm_password');

        if (newPasswordInput) {
            newPasswordInput.addEventListener('input', () => {
                const validation = validatePassword(newPasswordInput.value);
                if (!validation.valid) {
                    newPasswordInput.setCustomValidity(validation.message);
                } else {
                    newPasswordInput.setCustomValidity('');
                }
            });
        }

        if (confirmPasswordInput) {
            confirmPasswordInput.addEventListener('input', () => {
                const newPassword = newPasswordInput.value;
                const confirmPassword = confirmPasswordInput.value;

                if (newPassword !== confirmPassword) {
                    confirmPasswordInput.setCustomValidity('كلمة المرور الجديدة وتأكيد كلمة المرور غير متطابقتين');
                } else {
                    confirmPasswordInput.setCustomValidity('');
                }
            });
        }

        passwordForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            // Get form data
            const currentPassword = document.getElementById('current_password').value;
            const newPassword = document.getElementById('new_password').value;
            const confirmPassword = document.getElementById('confirm_password').value;

            // Validate passwords
            if (newPassword !== confirmPassword) {
                showAlert('كلمة المرور الجديدة وتأكيد كلمة المرور غير متطابقتين', 'danger');
                return;
            }

            const passwordValidation = validatePassword(newPassword);
            if (!passwordValidation.valid) {
                showAlert(passwordValidation.message, 'danger');
                return;
            }

            // Show loading state
            const submitBtn = passwordForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span class="spinner"></span> جاري تغيير كلمة المرور...';

            try {
                // Note: In a real app, you would have an API endpoint to change password
                // For now, we'll just show a success message
                showAlert('تم تغيير كلمة المرور بنجاح', 'success');

                // Reset form
                passwordForm.reset();

                // Log out user (they need to log in with the new password)
                setTimeout(() => {
                    showAlert('يرجى تسجيل الدخول مرة أخرى باستخدام كلمة المرور الجديدة', 'info');
                    logout();
                }, 1500);
            } catch (error) {
                showAlert(error.message, 'danger');
            } finally {
                // Reset button
                submitBtn.disabled = false;
                submitBtn.textContent = originalText;
            }
        });
    }
}
