// Authentication and User Session Management

// Check if user is logged in
function isAuthenticated() {
    return localStorage.getItem('token') !== null;
}

// Get current user info from token
function getCurrentUser() {
    const token = localStorage.getItem('token');
    if (!token) return null;
    
    try {
        // Decode the token to get user info
        const base64Url = token.split('.')[1];
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        const payload = JSON.parse(window.atob(base64));
        
        return {
            id: payload.id,
            username: payload.username || 'Utilizator'
        };
    } catch (error) {
        console.error('Error decoding token:', error);
        return null;
    }
}

// Update UI based on authentication state
function updateAuthUI() {
    const authButtons = document.getElementById('auth-buttons');
    const userMenu = document.getElementById('user-menu');
    const usernameDisplay = document.getElementById('username-display');
    const user = getCurrentUser();
    
    if (user) {
        // User is logged in
        if (authButtons) authButtons.style.display = 'none';
        if (userMenu) {
            userMenu.style.display = 'block';
            if (usernameDisplay) {
                usernameDisplay.textContent = user.username;
            }
        }
    } else {
        // User is not logged in
        if (authButtons) authButtons.style.display = 'flex';
        if (userMenu) userMenu.style.display = 'none';
    }
}

// Handle logout
function handleLogout() {
    localStorage.removeItem('token');
    updateAuthUI();
    // Redirect to home page if on protected pages
    if (window.location.pathname.includes('profile.html') || 
        window.location.pathname.includes('orders.html') ||
        window.location.pathname.includes('settings.html')) {
        window.location.href = 'index.html';
    }
}

// Add event listeners for authentication
function initAuth() {
    // Update UI on page load
    updateAuthUI();
    
    // Add logout button event listener
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            handleLogout();
        });
    }
    
    // Add click handlers for protected links
    const protectedLinks = [
        { id: 'profile-link', url: 'profile.html' },
        { id: 'orders-link', url: 'orders.html' },
        { id: 'settings-link', url: 'settings.html' }
    ];
    
    protectedLinks.forEach(link => {
        const element = document.getElementById(link.id);
        if (element) {
            element.addEventListener('click', (e) => {
                if (!isAuthenticated()) {
                    e.preventDefault();
                    window.location.href = 'login.html';
                }
            });
        }
    });
}

// Initialize auth when DOM is loaded
document.addEventListener('DOMContentLoaded', initAuth);

// Export functions for use in other files
window.auth = {
    isAuthenticated,
    getCurrentUser,
    updateAuthUI,
    handleLogout
};
