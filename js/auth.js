// API Base URL
const API_BASE_URL = 'http://localhost:3000/api';

// Toggle password visibility
function togglePassword(fieldId) {
    const field = document.getElementById(fieldId);
    const icon = field.nextElementSibling.querySelector('i');
    
    if (field.type === 'password') {
        field.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        field.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
}

// Show error message
function showError(elementId, message) {
    const element = document.getElementById(elementId);
    if (element) {
        element.textContent = message;
        element.style.display = 'block';
        setTimeout(() => {
            element.style.display = 'none';
        }, 5000);
    }
}

// Handle successful authentication
function handleAuthSuccess(token) {
    // Save token to localStorage
    localStorage.setItem('token', token);
    
    // Update UI if auth handler is available
    if (window.auth && typeof window.auth.updateAuthUI === 'function') {
        window.auth.updateAuthUI();
    }
    
    // Redirect to home page
    window.location.href = 'index.html';
}

// Handle login form submission
if (document.getElementById('loginForm')) {
    document.getElementById('loginForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const submitBtn = e.target.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.innerHTML;
        
        try {
            // Disable submit button and show loading state
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Se autentifică...';
            
            const formData = {
                email: document.getElementById('email').value.trim(),
                password: document.getElementById('password').value
            };

            const response = await fetch(`${API_BASE_URL}/auth/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (response.ok) {
                handleAuthSuccess(data.token);
            } else {
                showError('loginError', data.message || 'Email sau parolă incorecte');
            }
        } catch (error) {
            console.error('Login error:', error);
            showError('loginError', 'Eroare de conexiune la server');
        } finally {
            // Re-enable submit button and restore original text
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;
            }
        }
    });
}

// Handle registration form submission
if (document.getElementById('registerForm')) {
    document.getElementById('registerForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const submitBtn = e.target.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.innerHTML;
        
        try {
            // Disable submit button and show loading state
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Se înregistrează...';
            
            const formData = {
                username: document.getElementById('username').value.trim(),
                email: document.getElementById('email').value.trim(),
                password: document.getElementById('password').value,
                firstName: document.getElementById('firstName').value.trim(),
                lastName: document.getElementById('lastName').value.trim(),
                phone: document.getElementById('phone').value.trim()
            };

            // Validate passwords match
            if (formData.password !== document.getElementById('confirmPassword').value) {
                showError('registerError', 'Parolele nu coincid!');
                return;
            }

            const response = await fetch(`${API_BASE_URL}/auth/register`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (response.ok) {
                handleAuthSuccess(data.token);
            } else {
                showError('registerError', data.message || 'Eroare la înregistrare');
            }
        } catch (error) {
            console.error('Registration error:', error);
            showError('registerError', 'Eroare de conexiune la server');
        } finally {
            // Re-enable submit button and restore original text
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;
            }
        }
    });
}

// Check if user is logged in
function checkAuth() {
    const token = localStorage.getItem('token');
    const currentPath = window.location.pathname;
    const authPages = ['/login.html', '/register.html'];
    
    // If user is not logged in and trying to access protected pages
    if (!token && !authPages.some(page => currentPath.endsWith(page))) {
        window.location.href = 'login.html';
    }
    
    // If user is logged in and trying to access auth pages
    if (token && authPages.some(page => currentPath.endsWith(page))) {
        window.location.href = 'index.html';
    }
}

// Check authentication on page load
document.addEventListener('DOMContentLoaded', checkAuth);
