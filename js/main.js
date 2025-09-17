// DOM Elements
const loginBtn = document.getElementById('login-btn');
const registerBtn = document.getElementById('register-btn');
const cartBtn = document.getElementById('cart-btn');
const loginModal = document.getElementById('login-modal');
const registerModal = document.getElementById('register-modal');
const cartSidebar = document.getElementById('cart-sidebar');
const closeModalBtns = document.querySelectorAll('.close-modal');
const closeCartBtn = document.querySelector('.close-cart');
const showRegister = document.getElementById('show-register');
const showLogin = document.getElementById('show-login');
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const productsGrid = document.querySelector('.products-grid');
const cartItems = document.querySelector('.cart-items');
const cartTotal = document.querySelector('.total-amount');
const checkoutBtn = document.querySelector('.btn-checkout');
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const mainNav = document.querySelector('.main-nav');
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const brandCards = document.querySelectorAll('.brand-card');

// Sample product data with brands (in a real app, this would come from a backend API)
const products = [
    {
        id: 1,
        name: 'Bujii Iridium Audi A4',
        brand: 'audi',
        category: 'Piese Motor',
        price: 89.99,
        image: 'images/Spark Plugs.png',
        description: 'Bujii de înaltă performanță pentru o aprindere optimă. Compatibil cu Audi A4, A6, Q5.'
    },
    {
        id: 2,
        name: 'Filtru de Ulei BMW Seria 3',
        brand: 'bmw',
        category: 'Filtre',
        price: 45.99,
        image: 'images/backround.png',
        description: 'Filtru de ulei de înaltă calitate pentru BMW Seria 3, 5, X3.'
    },
    {
        id: 3,
        name: 'Ploșnițe Faur Mercedes C-Class',
        brand: 'mercedes',
        category: 'Frane',
        price: 129.99,
        image: 'images/backround.png',
        description: 'Ploșnițe față premium pentru o frânare puternică și sigură. Compatibil cu Mercedes C, E, S Class.'
    },
    {
        id: 4,
        name: 'Amortizor Spate Skoda Octavia',
        brand: 'skoda',
        category: 'Suspensie',
        price: 249.99,
        image: 'images/backround.png',
        description: 'Amortizoare spate de calitate superioară pentru o conducere confortabilă. Compatibil cu Skoda Octavia, Superb.'
    },
    {
        id: 5,
        name: 'Baterie Auto Volkswagen Golf',
        brand: 'volkswagen',
        category: 'Electric',
        price: 399.99,
        image: 'images/backround.png',
        description: 'Baterie auto puternică cu durată îndelungată de viață. Compatibil cu Volkswagen Golf, Passat, Tiguan.'
    },
    {
        id: 6,
        name: 'Filtru de Aer Honda Civic',
        brand: 'honda',
        category: 'Filtre',
        price: 32.99,
        image: 'images/backround.png',
        description: 'Filtru de aer original pentru Honda Civic, HR-V, CR-V.'
    },
    {
        id: 7,
        name: 'Lumini LED Hyundai Tucson',
        brand: 'hyundai',
        category: 'Faruri',
        price: 159.99,
        image: 'images/backround.png',
        description: 'Kit lumini LED pentru Hyundai Tucson, Santa Fe, Kona.'
    },
    {
        id: 8,
        name: 'Bujii Iridium Honda Accord',
        brand: 'honda',
        category: 'Piese Motor',
        price: 89.99,
        image: 'images/Spark Plugs.png',
        description: 'Bujii premium pentru motoare Honda Accord, CR-V, HR-V.'
    },
    {
        id: 9,
        name: 'Filtru de Ulei Hyundai i30',
        brand: 'hyundai',
        category: 'Filtre',
        price: 29.99,
        image: 'images/backround.png',
        description: 'Filtru de ulei original pentru Hyundai i30, i40, Tucson.'
    },
    {
        id: 10,
        name: 'Ambreiaj Volvo XC60',
        brand: 'volvo',
        category: 'Transmisie',
        price: 349.99,
        image: 'images/backround.png',
        description: 'Kit ambreiaj complet pentru Volvo XC60, XC90, S90.'
    },
    {
        id: 11,
        name: 'Bujii Iridium Kia Sportage',
        brand: 'kia',
        category: 'Piese Motor',
        price: 79.99,
        image: 'images/Spark Plugs.png',
        description: 'Bujii premium pentru Kia Sportage, Sorento, Ceed.'
    },
    {
        id: 12,
        name: 'Filtru de Polen Ford Focus',
        brand: 'ford',
        category: 'Filtre',
        price: 24.99,
        image: 'images/backround.png',
        description: 'Filtru de habitacul pentru Ford Focus, Fiesta, Kuga.'
    },
    {
        id: 13,
        name: 'Amortizoare Nissan Qashqai',
        brand: 'nissan',
        category: 'Suspensie',
        price: 199.99,
        image: 'images/backround.png',
        description: 'Set amortizoare spate pentru Nissan Qashqai, X-Trail, Juke.'
    },
    {
        id: 14,
        name: 'Ulei Motor Toyota RAV4',
        brand: 'toyota',
        category: 'Uleiuri',
        price: 54.99,
        image: 'images/backround.png',
        description: 'Ulei motor sintetic 5W-30 pentru Toyota RAV4, Corolla, C-HR.'
    }];

// Cart state
let cart = [];

// Check if user is logged in (in a real app, this would be handled by authentication)
let isLoggedIn = false;
let currentUser = null;

// Initialize the app
function init() {
    // Clear cart and localStorage
    cart = [];
    localStorage.removeItem('cart');
    
    // Display products
    displayProducts(products);
    
    // Add event listeners
    addEventListeners();
    
    // Update cart UI
    updateCartUI();
    
    // Force update cart display to show empty state
    renderCartItems();
}

// Display products in the grid
function displayProducts(products) {
    productsGrid.innerHTML = '';
    
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.dataset.id = product.id;
        
        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                <div class="product-overlay">
                    <button class="btn btn-primary add-to-cart">Adaugă în coș</button>
                </div>
            </div>
            <div class="product-details">
                <h3>${product.name}</h3>
                <p class="product-category">${product.category}</p>
                <p class="product-price">${product.price.toFixed(2)} MDL</p>
            </div>
        `;
        
        productsGrid.appendChild(productCard);
    });
    
    // Add event listeners to the "Add to cart" buttons
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', addToCart);
    });
}

// Add to cart function
function addToCart(e) {
    const productCard = e.target.closest('.product-card');
    const productId = parseInt(productCard.dataset.id);
    const product = products.find(p => p.id === productId);
    
    if (!product) return;
    
    // Check if product is already in cart
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    // Save cart to localStorage
    saveCart();
    
    // Update cart UI
    updateCartUI();
    
    // Show success message
    showNotification(`"${product.name}" a fost adăugat în coș!`);
}

// Update cart UI
function updateCartUI() {
    const cartCount = document.querySelector('.cart-count');
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    
    // Update cart count
    cartCount.textContent = totalItems;
    
    // Update cart items
    renderCartItems();
    
    // Update total
    updateCartTotal();
}

// Render cart items
function renderCartItems() {
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Coșul tău este gol</p>';
        return;
    }
    
    cartItems.innerHTML = '';
    
    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.dataset.id = item.id;
        
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div class="item-details">
                <h4>${item.name}</h4>
                <p class="item-price">${item.price.toFixed(2)} MDL</p>
                <div class="item-quantity">
                    <button class="decrease-qty">-</button>
                    <span>${item.quantity}</span>
                    <button class="increase-qty">+</button>
                </div>
            </div>
            <div class="remove-item">
                <i class="fas fa-trash"></i>
            </div>
        `;
        
        cartItems.appendChild(cartItem);
    });
    
    // Add event listeners to quantity buttons
    document.querySelectorAll('.decrease-qty').forEach(button => {
        button.addEventListener('click', decreaseQuantity);
    });
    
    document.querySelectorAll('.increase-qty').forEach(button => {
        button.addEventListener('click', increaseQuantity);
    });
    
    // Add event listeners to remove buttons
    document.querySelectorAll('.remove-item').forEach(button => {
        button.addEventListener('click', removeItem);
    });
}

// Update cart total
function updateCartTotal() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = `${total.toFixed(2)} MDL`;
}

// Decrease item quantity
function decreaseQuantity(e) {
    const cartItem = e.target.closest('.cart-item');
    const itemId = parseInt(cartItem.dataset.id);
    const item = cart.find(item => item.id === itemId);
    
    if (item.quantity > 1) {
        item.quantity -= 1;
    } else {
        cart = cart.filter(item => item.id !== itemId);
    }
    
    saveCart();
    updateCartUI();
}

// Increase item quantity
function increaseQuantity(e) {
    const cartItem = e.target.closest('.cart-item');
    const itemId = parseInt(cartItem.dataset.id);
    const item = cart.find(item => item.id === itemId);
    
    item.quantity += 1;
    
    saveCart();
    updateCartUI();
}

// Remove item from cart
function removeItem(e) {
    const cartItem = e.target.closest('.cart-item');
    const itemId = parseInt(cartItem.dataset.id);
    
    cart = cart.filter(item => item.id !== itemId);
    
    saveCart();
    updateCartUI();
    
    showNotification('Produsul a fost eliminat din coș!');
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Load cart from localStorage
function loadCart() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Add show class
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        
        // Remove from DOM after animation
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Filter products by search term and brand
function filterProducts(searchTerm = '', brand = '') {
    searchTerm = searchTerm.toLowerCase().trim();
    
    return products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchTerm) || 
                            product.description.toLowerCase().includes(searchTerm) ||
                            product.category.toLowerCase().includes(searchTerm);
        
        const matchesBrand = !brand || product.brand === brand;
        
        return matchesSearch && matchesBrand;
    });
}

// Handle search
function handleSearch() {
    const searchTerm = searchInput.value;
    const filteredProducts = filterProducts(searchTerm, currentBrand);
    displayProducts(filteredProducts);
    
    // Scroll to products section
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

// Handle brand filter
let currentBrand = '';
function filterByBrand(brand) {
    currentBrand = currentBrand === brand ? '' : brand; // Toggle brand filter
    
    // Update active state on brand cards
    brandCards.forEach(card => {
        if (card.dataset.brand === brand) {
            card.classList.toggle('active', currentBrand === brand);
        } else {
            card.classList.remove('active');
        }
    });
    
    const searchTerm = searchInput.value;
    const filteredProducts = filterProducts(searchTerm, currentBrand);
    displayProducts(filteredProducts);
    
    // Update search input placeholder
    searchInput.placeholder = currentBrand 
        ? `Caută în ${currentBrand.toUpperCase()}...` 
        : 'Caută produse...';
    
    // Clear search input if no brand is selected
    if (!currentBrand) {
        searchInput.value = '';
    }
}

// Add all event listeners
function addEventListeners() {
    // Search functionality
    searchBtn.addEventListener('click', handleSearch);
    
    // Search on Enter key
    searchInput.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    });
    
    // Brand filtering
    brandCards.forEach(card => {
        card.addEventListener('click', () => {
            filterByBrand(card.dataset.brand);
        });
    });
    // Toggle login modal
    loginBtn.addEventListener('click', (e) => {
        e.preventDefault();
        loginModal.classList.add('active');
        registerModal.classList.remove('active');
    });
    
    // Toggle register modal
    registerBtn.addEventListener('click', (e) => {
        e.preventDefault();
        registerModal.classList.add('active');
        loginModal.classList.remove('active');
    });
    
    // Toggle cart sidebar
    cartBtn.addEventListener('click', (e) => {
        e.preventDefault();
        cartSidebar.classList.toggle('active');
    });
    
    // Close modals
    closeModalBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            loginModal.classList.remove('active');
            registerModal.classList.remove('active');
        });
    });
    
    // Close cart
    closeCartBtn.addEventListener('click', () => {
        cartSidebar.classList.remove('active');
    });
    
    // Show register form
    showRegister.addEventListener('click', (e) => {
        e.preventDefault();
        loginModal.classList.remove('active');
        registerModal.classList.add('active');
    });
    
    // Show login form
    showLogin.addEventListener('click', (e) => {
        e.preventDefault();
        registerModal.classList.remove('active');
        loginModal.classList.add('active');
    });
    
    // Login form submission
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;
        
        // In a real app, this would be an API call to your backend
        if (email && password) {
            isLoggedIn = true;
            currentUser = { email };
            
            // Update UI
            loginBtn.textContent = 'Contul meu';
            registerBtn.style.display = 'none';
            
            // Close modal
            loginModal.classList.remove('active');
            
            showNotification('Te-ai autentificat cu succes!');
        } else {
            showNotification('Te rugăm completează toate câmpurile!');
        }
    });
    
    // Register form submission
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('register-name').value;
        const email = document.getElementById('register-email').value;
        const password = document.getElementById('register-password').value;
        const confirmPassword = document.getElementById('register-confirm-password').value;
        
        // Basic validation
        if (password !== confirmPassword) {
            showNotification('Parolele nu coincid!');
            return;
        }
        
        if (name && email && password) {
            // In a real app, this would be an API call to your backend
            isLoggedIn = true;
            currentUser = { name, email };
            
            // Update UI
            loginBtn.textContent = name || 'Contul meu';
            registerBtn.style.display = 'none';
            
            // Close modal
            registerModal.classList.remove('active');
            
            // Reset form
            registerForm.reset();
            
            showNotification('Cont creat cu succes! Acum ești autentificat.');
        } else {
            showNotification('Te rugăm completează toate câmpurile!');
        }
    });
    
    // Checkout button
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            showNotification('Coșul tău este gol!');
            return;
        }
        
        if (!isLoggedIn) {
            showNotification('Te rugăm să te autentifici pentru a finaliza comanda!');
            loginModal.classList.add('active');
            return;
        }
        
        // In a real app, this would redirect to a checkout page
        showNotification('Comandă plasată cu succes! Vă vom contacta în curând pentru confirmare.');
        
        // Clear cart
        cart = [];
        saveCart();
        updateCartUI();
        
        // Close cart
        cartSidebar.classList.remove('active');
    });
    
    // Mobile menu toggle
    mobileMenuBtn.addEventListener('click', () => {
        mainNav.classList.toggle('active');
    });
    
    // Close cart when clicking outside
    document.addEventListener('click', (e) => {
        if (!cartSidebar.contains(e.target) && !cartBtn.contains(e.target)) {
            cartSidebar.classList.remove('active');
        }
    });
    
    // Close modals when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === loginModal) {
            loginModal.classList.remove('active');
        }
        if (e.target === registerModal) {
            registerModal.classList.remove('active');
        }
    });
}

// Initialize the app when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', init);
