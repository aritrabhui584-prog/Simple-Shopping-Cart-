/* ==========================================================================
   CartNest - Core Application Script
   ========================================================================== */

// --- Product Catalog Fallback Dataset ---
const FALLBACK_PRODUCTS = [
    {
        id: 1,
        name: "Wireless Noise-Canceling Headphones",
        price: 9999,
        originalPrice: 14999,
        discountPct: 33,
        category: "Electronics",
        image: "assets/images/headphones.jpg",
        rating: 4.8,
        reviewsCount: 142,
        description: "Studio-grade sound quality with hybrid active noise cancellation."
    },
    {
        id: 2,
        name: "Sleek Retina Smart Watch",
        price: 14999,
        originalPrice: 19999,
        discountPct: 25,
        category: "Electronics",
        image: "assets/images/watch.jpg",
        rating: 4.7,
        reviewsCount: 98,
        description: "Always-on display with comprehensive health monitoring sensors."
    },
    {
        id: 3,
        name: "Premium Neon Running Shoes",
        price: 5999,
        originalPrice: 9999,
        discountPct: 40,
        category: "Fashion",
        image: "assets/images/shoes.jpg",
        rating: 4.9,
        reviewsCount: 215,
        description: "Ultralight responsiveness with enhanced grip outsole."
    },
    {
        id: 4,
        name: "Sleek Ultrabook Laptop",
        price: 79999,
        originalPrice: 99999,
        discountPct: 20,
        category: "Electronics",
        image: "assets/images/laptop.jpg",
        rating: 4.9,
        reviewsCount: 76,
        description: "Next-gen processor with stunning edge-to-edge display."
    },
    {
        id: 5,
        name: "Mechanical Gaming Keyboard",
        price: 4499,
        originalPrice: 6999,
        discountPct: 35,
        category: "Electronics",
        image: "assets/images/keyboard.jpg",
        rating: 4.6,
        reviewsCount: 88,
        description: "RGB tactile mechanical switches with premium aluminum build."
    },
    {
        id: 6,
        name: "Minimalist Leather Backpack",
        price: 3499,
        originalPrice: 4999,
        discountPct: 30,
        category: "Fashion",
        image: "assets/images/backpack.jpg",
        rating: 4.7,
        reviewsCount: 62,
        description: "Full-grain water-resistant leather with quick-access compartments."
    },
    {
        id: 7,
        name: "Classic Denim Jacket",
        price: 2999,
        originalPrice: 4999,
        discountPct: 40,
        category: "Fashion",
        image: "assets/images/jacket.jpg",
        rating: 4.5,
        reviewsCount: 110,
        description: "Vintage wash premium cotton denim tailored for standard fit."
    },
    {
        id: 8,
        name: "Smart Ambient LED Lamp",
        price: 1899,
        originalPrice: 2999,
        discountPct: 36,
        category: "Home & Decor",
        image: "assets/images/lamp.jpg",
        rating: 4.8,
        reviewsCount: 95,
        description: "App-controlled millions of colors with music synchronization."
    },
    {
        id: 9,
        name: "Ceramic Coffee Mug Set",
        price: 999,
        originalPrice: 1499,
        discountPct: 33,
        category: "Home & Decor",
        image: "assets/images/mug.jpg",
        rating: 4.4,
        reviewsCount: 43,
        description: "Handcrafted earthenware set of 4, microwave and dishwasher safe."
    },
    {
        id: 10,
        name: "Smart Fitness Band",
        price: 2499,
        originalPrice: 3999,
        discountPct: 37,
        category: "Fitness",
        image: "assets/images/fitness_band.jpg",
        rating: 4.6,
        reviewsCount: 187,
        description: "OLED touch display with 24/7 heart rate tracking and sleep analysis."
    },
    {
        id: 11,
        name: "Premium Wireless Earbuds",
        price: 5999,
        originalPrice: 9999,
        discountPct: 40,
        category: "Electronics",
        image: "assets/images/earbuds.jpg",
        rating: 4.7,
        reviewsCount: 154,
        description: "True wireless earbuds with active noise cancelation and deep punchy bass."
    },
    {
        id: 12,
        name: "4K Ultra Short Throw Projector",
        price: 149999,
        originalPrice: 199999,
        discountPct: 25,
        category: "Electronics",
        image: "assets/images/projector.jpg",
        rating: 4.8,
        reviewsCount: 36,
        description: "Stunning 4K resolution projector with ultra-short throw capability."
    },
    {
        id: 13,
        name: "Polarized Sport Sunglasses",
        price: 1899,
        originalPrice: 2999,
        discountPct: 36,
        category: "Fashion",
        image: "assets/images/sunglasses.jpg",
        rating: 4.4,
        reviewsCount: 92,
        description: "UV400 protection with lightweight durable sporting frame."
    },
    {
        id: 14,
        name: "Minimalist Slim Leather Wallet",
        price: 1299,
        originalPrice: 1999,
        discountPct: 35,
        category: "Fashion",
        image: "assets/images/wallet.jpg",
        rating: 4.6,
        reviewsCount: 148,
        description: "Genuine leather RFID blocking card holder wallet with pull tab."
    },
    {
        id: 15,
        name: "Ceramic Indoor Planter Set",
        price: 1499,
        originalPrice: 1999,
        discountPct: 25,
        category: "Home & Decor",
        image: "assets/images/planter.jpg",
        rating: 4.5,
        reviewsCount: 78,
        description: "Premium ceramic planter pot with matching drainage tray."
    },
    {
        id: 16,
        name: "Ultrasonic Essential Oil Diffuser",
        price: 2199,
        originalPrice: 2999,
        discountPct: 26,
        category: "Home & Decor",
        image: "assets/images/diffuser.jpg",
        rating: 4.7,
        reviewsCount: 167,
        description: "Aromatherapy humidifier with 7-color ambient lighting and auto shutoff."
    }
];

// Active catalog loaded from API or local fallback
let products = [];

// --- App State ---
let cart = JSON.parse(localStorage.getItem('cart_nest_cart')) || [];
let activeCategory = 'All';
let searchQuery = '';
let discountPercentage = 0;
let appliedCouponCode = '';

// Promo/Coupon Constants
const PROMO_CODES = {
    'SAVE10': 10,
    'SAVE20': 20,
    'CARTNEST': 15
};

// --- DOM Elements Cache ---
const productsGrid = document.getElementById('products-grid');
const categoryFilters = document.getElementById('category-filters');
const searchInput = document.getElementById('search-input');
const resultsCount = document.getElementById('results-count');
const cartBadge = document.getElementById('cart-badge');
const cartDrawer = document.getElementById('cart-drawer');
const cartDrawerCount = document.getElementById('cart-drawer-count');
const cartItemsList = document.getElementById('cart-items-list');
const cartSubtotal = document.getElementById('cart-subtotal');
const cartDiscount = document.getElementById('cart-discount');
const discountRow = document.getElementById('discount-row');
const discountPercent = document.getElementById('discount-percent');
const cartTotal = document.getElementById('cart-total');
const couponInput = document.getElementById('coupon-input');
const couponFeedback = document.getElementById('coupon-feedback');
const overlay = document.getElementById('overlay');
const checkoutModal = document.getElementById('checkout-modal');
const checkoutModalTotal = document.getElementById('checkout-modal-total');
const checkoutForm = document.getElementById('checkout-form');
const checkoutFormContainer = document.getElementById('checkout-form-container');
const checkoutSuccessContainer = document.getElementById('checkout-success-container');
const orderNumberText = document.getElementById('order-number');

// ==========================================================================
// Initialization & Theme Lifecycle
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    loadApiProducts();
    updateCartUI();
    setupEventListeners();
});

// Setup Initial Theme
function initTheme() {
    const savedTheme = localStorage.getItem('cart_nest_theme');
    if (savedTheme) {
        document.body.className = savedTheme;
    } else {
        // Default to dark theme or user preference
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        document.body.className = prefersDark ? 'dark-theme' : 'light-theme';
    }
}

// Toggle Theme Dark/Light
function toggleTheme() {
    if (document.body.classList.contains('dark-theme')) {
        document.body.className = 'light-theme';
    } else {
        document.body.className = 'dark-theme';
    }
    localStorage.setItem('cart_nest_theme', document.body.className);
}

// Setup core listeners
function setupEventListeners() {
    // Live Search input handling
    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value.trim().toLowerCase();
        renderProducts();
    });

    // Close overlays on Esc key
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeAllOverlays();
        }
    });
}

// ==========================================================================
// Product Catalog Rendering & Filtering
// ==========================================================================

// Build Category Filtering Buttons
function renderCategories() {
    const categories = ['All', ...new Set(products.map(p => p.category))];
    
    categoryFilters.innerHTML = categories.map(category => `
        <button class="filter-btn ${activeCategory === category ? 'active' : ''}" 
                onclick="setCategory('${category}')">
            ${category}
        </button>
    `).join('');
}

// Select Category
function setCategory(category) {
    activeCategory = category;
    renderCategories();
    renderProducts();
}

// Format Price helper
function formatPrice(amount) {
    // Formatting the price beautifully in Indian Rupees (e.g. ₹1,499)
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
    }).format(amount);
}

// Render Products Grid
function renderProducts() {
    // Filter by category and search input
    const filteredProducts = products.filter(product => {
        const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
        const matchesSearch = product.name.toLowerCase().includes(searchQuery) ||
                             product.category.toLowerCase().includes(searchQuery) ||
                             product.description.toLowerCase().includes(searchQuery);
        return matchesCategory && matchesSearch;
    });

    // Update product count label
    if (searchQuery) {
        resultsCount.textContent = `Found ${filteredProducts.length} result(s) for "${searchQuery}"`;
    } else {
        resultsCount.textContent = activeCategory === 'All' 
            ? 'Showing all premium items' 
            : `Showing ${activeCategory} essentials (${filteredProducts.length})`;
    }

    // Grid rendering logic
    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = `
            <div class="empty-state">
                <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line><line x1="8" y1="11" x2="14" y2="11"></line></svg>
                <h3>No items match your search</h3>
                <p>Try refining your search keyword or selecting a different category.</p>
            </div>
        `;
        return;
    }

    productsGrid.innerHTML = filteredProducts.map(product => {
        // Generating rating stars dynamically
        const fullStars = Math.floor(product.rating);
        const hasHalfStar = product.rating % 1 !== 0;
        let starsHTML = '';
        for (let i = 0; i < 5; i++) {
            if (i < fullStars) {
                starsHTML += '★';
            } else if (i === fullStars && hasHalfStar) {
                starsHTML += '⯪';
            } else {
                starsHTML += '☆';
            }
        }

        return `
            <article class="product-card" id="product-${product.id}">
                <div class="product-img-wrapper">
                    <span class="product-category-badge">${product.category}</span>
                    <img class="product-img" src="${product.image}" alt="${product.name}" loading="lazy" onerror="handleImageError(this, '${product.category}')">
                    <div class="product-img-actions">
                        <button class="quickview-trigger-btn" onclick="openQuickView(${product.id})">Quick View</button>
                    </div>
                </div>
                <div class="product-info">
                    <div class="product-rating">
                        <span>${starsHTML}</span>
                        <span class="rating-value">${product.rating} (${product.reviewsCount})</span>
                    </div>
                    <h3 class="product-name">${product.name}</h3>
                    <div class="product-bottom-row">
                        <div class="product-price-container">
                            <span class="product-price">${formatPrice(product.price)}</span>
                            <div class="product-price-row-inner">
                                <span class="product-old-price">${formatPrice(product.originalPrice)}</span>
                                <span class="product-discount-tag">${product.discountPct}% OFF</span>
                            </div>
                        </div>
                        <button class="add-to-cart-btn" aria-label="Add to cart" onclick="addToCart(${product.id})">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                        </button>
                    </div>
                </div>
            </article>
        `;
    }).join('');
}

// ==========================================================================
// Cart State Operations & Drawer Rendering
// ==========================================================================

// Add Product to Cart
function addToCart(productId) {
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        const product = products.find(p => p.id === productId);
        if (product) {
            cart.push({
                ...product,
                quantity: 1
            });
        }
    }
    
    saveCart();
    updateCartUI();
    toggleCart(true); // Open the drawer immediately on adding an item
}

// Change Quantity (+ or - button clicked)
function changeQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;

    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        saveCart();
        updateCartUI();
    }
}

// Remove item entirely from Cart with slide-out animation
function removeFromCart(productId) {
    const itemElement = cartItemsList.querySelector(`.cart-item[data-id="${productId}"]`);
    if (itemElement) {
        itemElement.classList.add('removing');
        itemElement.addEventListener('transitionend', () => {
            cart = cart.filter(item => item.id !== productId);
            saveCart();
            updateCartUI();
        }, { once: true });
    } else {
        cart = cart.filter(item => item.id !== productId);
        saveCart();
        updateCartUI();
    }
}

// Save cart to local storage
function saveCart() {
    localStorage.setItem('cart_nest_cart', JSON.stringify(cart));
}

// Toggle Cart slide-out Drawer state
function toggleCart(openState) {
    if (openState) {
        cartDrawer.classList.add('open');
        overlay.classList.add('active');
    } else {
        cartDrawer.classList.remove('open');
        overlay.classList.remove('active');
    }
}

// Update Cart Badge and Drawer Content
function updateCartUI() {
    // Compute total items count
    const totalItemsCount = cart.reduce((total, item) => total + item.quantity, 0);
    
    // Pulse animation for cart count badge
    if (cartBadge.textContent !== String(totalItemsCount)) {
        cartBadge.textContent = totalItemsCount;
        cartBadge.classList.add('pulse');
        cartBadge.addEventListener('animationend', () => {
            cartBadge.classList.remove('pulse');
        }, { once: true });
    }
    
    cartDrawerCount.textContent = `(${totalItemsCount} item${totalItemsCount !== 1 ? 's' : ''})`;

    // Cart layout container updates
    if (cart.length === 0) {
        cartItemsList.innerHTML = `
            <div class="cart-empty-state">
                <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1"></circle><circle cx="19" cy="21" r="1"></circle><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"></path></svg>
                <h3>Your cart is empty</h3>
                <p>Browse products and add items to begin your collection.</p>
            </div>
        `;
        // Disable Checkout Button
        document.getElementById('checkout-btn').disabled = true;
    } else {
        document.getElementById('checkout-btn').disabled = false;
        cartItemsList.innerHTML = cart.map(item => `
            <div class="cart-item" data-id="${item.id}">
                <div class="cart-item-img-wrapper">
                    <img class="cart-item-img" src="${item.image}" alt="${item.name}" onerror="handleImageError(this, '${item.category}')">
                </div>
                <div class="cart-item-details">
                    <div>
                        <h4 class="cart-item-name">${item.name}</h4>
                        <span class="cart-item-category">${item.category}</span>
                    </div>
                    <div class="cart-item-action-row">
                        <div class="quantity-control">
                            <button class="quantity-btn" onclick="changeQuantity(${item.id}, -1)">−</button>
                            <span class="quantity-value">${item.quantity}</span>
                            <button class="quantity-btn" onclick="changeQuantity(${item.id}, 1)">+</button>
                        </div>
                        <span class="cart-item-price">${formatPrice(item.price * item.quantity)}</span>
                        <button class="remove-item-btn" aria-label="Remove item" onclick="removeFromCart(${item.id})">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // Calculations
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const discountAmount = subtotal * (discountPercentage / 100);
    const finalTotal = Math.max(0, subtotal - discountAmount);

    cartSubtotal.textContent = formatPrice(subtotal);
    
    if (discountPercentage > 0) {
        discountPercent.textContent = discountPercentage;
        cartDiscount.textContent = `-${formatPrice(discountAmount)}`;
        discountRow.style.display = 'flex';
    } else {
        discountRow.style.display = 'none';
    }
    
    cartTotal.textContent = formatPrice(finalTotal);
}

// Apply Coupon Code
function applyCoupon() {
    const code = couponInput.value.trim().toUpperCase();
    
    if (!code) {
        couponFeedback.className = "coupon-feedback error";
        couponFeedback.textContent = "Please enter a coupon code.";
        return;
    }

    if (PROMO_CODES.hasOwnProperty(code)) {
        discountPercentage = PROMO_CODES[code];
        appliedCouponCode = code;
        couponFeedback.className = "coupon-feedback success";
        couponFeedback.textContent = `Promo code "${code}" applied! (${discountPercentage}% Off)`;
        updateCartUI();
    } else {
        couponFeedback.className = "coupon-feedback error";
        couponFeedback.textContent = "Invalid coupon code.";
    }
}

// Close Drawers, Modals and Overlays
function closeAllOverlays() {
    toggleCart(false);
    closeCheckoutModal();
}

// ==========================================================================
// Checkout System (Modal Forms & Handlers)
// ==========================================================================

// Open Checkout Modal Window
function openCheckoutModal() {
    if (cart.length === 0) return;

    // Calculate final cost
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const discountAmount = subtotal * (discountPercentage / 100);
    const finalTotal = Math.max(0, subtotal - discountAmount);

    checkoutModalTotal.textContent = formatPrice(finalTotal);

    // Toggle states
    toggleCart(false); // Close cart drawer
    checkoutFormContainer.style.display = 'block';
    checkoutSuccessContainer.style.display = 'none';
    
    checkoutModal.classList.add('active');
    overlay.classList.add('active');
}

// Close Checkout modal window
function closeCheckoutModal() {
    checkoutModal.classList.remove('active');
    overlay.classList.remove('active');
    checkoutForm.reset();
}

// Handle Order Placement Form submission
function handleCheckoutSubmit(event) {
    event.preventDefault();

    // Perform validation check
    const name = document.getElementById('checkout-name').value.trim();
    const email = document.getElementById('checkout-email').value.trim();
    const address = document.getElementById('checkout-address').value.trim();

    if (!name || !email || !address) {
        alert('Please fill out all required fields.');
        return;
    }

    // Generate Order receipt number
    const randomOrderNumber = 'CN-' + Math.floor(10000 + Math.random() * 90000);
    orderNumberText.textContent = `#${randomOrderNumber}`;

    // Clear cart and states
    cart = [];
    discountPercentage = 0;
    appliedCouponCode = '';
    couponInput.value = '';
    couponFeedback.textContent = '';
    
    saveCart();
    updateCartUI();

    // Trigger Confetti Celebration!
    triggerConfetti();

    // Transition Views
    checkoutFormContainer.style.display = 'none';
    checkoutSuccessContainer.style.display = 'flex';
}

// Continue Shopping from Success screen
function closeCheckoutSuccess() {
    closeCheckoutModal();
}

// Global Image Error Fallback Handler
function handleImageError(imgElement, category) {
    imgElement.style.display = 'none';
    const wrapper = imgElement.parentElement;
    
    // Convert e.g. "Home & Decor" to "homedecor" to match the CSS class placeholder-homedecor
    const categoryClass = 'placeholder-' + category.toLowerCase().replace(/[^a-z0-9]/g, '');
    const initial = category.charAt(0).toUpperCase();
    
    const placeholder = document.createElement('div');
    placeholder.className = `placeholder-gradient ${categoryClass}`;
    placeholder.innerHTML = `<span>${initial}</span>`;
    
    wrapper.appendChild(placeholder);
}

// ==========================================================================
// Quick View Modal Controllers
// ==========================================================================

const quickviewModal = document.getElementById('quickview-modal');
const quickviewImgContainer = document.getElementById('quickview-img-container');
const quickviewCategory = document.getElementById('quickview-category');
const quickviewName = document.getElementById('quickview-name');
const quickviewRating = document.getElementById('quickview-rating');
const quickviewDesc = document.getElementById('quickview-desc');
const quickviewPrice = document.getElementById('quickview-price');
const quickviewAddBtn = document.getElementById('quickview-add-btn');

function openQuickView(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    // Load Image or Placeholder in Quick View image container
    quickviewImgContainer.innerHTML = `
        <img src="${product.image}" alt="${product.name}" onerror="handleImageError(this, '${product.category}')">
    `;

    // Load textual details
    quickviewCategory.textContent = product.category;
    quickviewName.textContent = product.name;
    quickviewDesc.textContent = product.description;
    
    // Double pricing for Quick View
    quickviewPrice.innerHTML = `
        <div class="product-price-container">
            <span class="product-price">${formatPrice(product.price)}</span>
            <div class="product-price-row-inner">
                <span class="product-old-price">${formatPrice(product.originalPrice)}</span>
                <span class="product-discount-tag">${product.discountPct}% OFF</span>
            </div>
        </div>
    `;

    // Rating star builder
    const fullStars = Math.floor(product.rating);
    const hasHalfStar = product.rating % 1 !== 0;
    let starsHTML = '';
    for (let i = 0; i < 5; i++) {
        if (i < fullStars) {
            starsHTML += '★';
        } else if (i === fullStars && hasHalfStar) {
            starsHTML += '⯪';
        } else {
            starsHTML += '☆';
        }
    }
    quickviewRating.innerHTML = `
        <span>${starsHTML}</span>
        <span class="rating-value" style="color:var(--text-muted); margin-left:6px;">${product.rating} (${product.reviewsCount} reviews)</span>
    `;

    // Wire up Add to Cart Button action in modal
    quickviewAddBtn.onclick = () => {
        addToCart(product.id);
        closeQuickViewModal();
    };

    // Show modal overlay
    quickviewModal.classList.add('active');
    overlay.classList.add('active');
}

function closeQuickViewModal() {
    quickviewModal.classList.remove('active');
    overlay.classList.remove('active');
}

// Override closeAllOverlays to support Quick View modal close
const originalCloseAllOverlays = closeAllOverlays;
closeAllOverlays = function() {
    originalCloseAllOverlays();
    closeQuickViewModal();
};

// ==========================================================================
// Confetti Effect Generator
// ==========================================================================
function triggerConfetti() {
    const colors = ['#6366f1', '#10b981', '#fbbf24', '#ef4444', '#3b82f6', '#ec4899'];
    for (let i = 0; i < 80; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.width = Math.random() * 8 + 6 + 'px';
        confetti.style.height = confetti.style.width;
        confetti.style.animationDuration = Math.random() * 2 + 1.2 + 's';
        confetti.style.animationDelay = Math.random() * 0.4 + 's';
        confetti.style.opacity = Math.random() * 0.7 + 0.3;
        
        // Random horizontal drift
        confetti.style.transform = `translateX(${Math.random() * 40 - 20}px)`;
        
        document.body.appendChild(confetti);
        
        // clean up
        setTimeout(() => {
            confetti.remove();
        }, 3500);
    }
}

// ==========================================================================
// E-commerce Live API Integration (DummyJSON)
// ==========================================================================
async function loadApiProducts() {
    try {
        // Fetching 100 products from a public mock e-commerce API (DummyJSON)
        const response = await fetch('https://dummyjson.com/products?limit=100');
        if (!response.ok) throw new Error('Network response was not ok');
        const data = await response.json();
        
        if (!data.products || !Array.isArray(data.products)) {
            throw new Error('Invalid products list returned from API');
        }

        // Map external products to our custom CartNest schema
        products = data.products.map(item => {
            // Category mapper to keep interface tags organized
            let category = 'Other';
            const apiCategory = item.category.toLowerCase();
            
            if (['smartphones', 'laptops', 'mobile-accessories', 'tablets', 'lighting'].includes(apiCategory)) {
                category = 'Electronics';
            } else if (['mens-shirts', 'mens-shoes', 'womens-dresses', 'womens-shoes', 'womens-bags', 'watches', 'jewelery', 'sunglasses'].includes(apiCategory)) {
                category = 'Fashion';
            } else if (['home-decoration', 'furniture', 'kitchen-accessories'].includes(apiCategory)) {
                category = 'Home & Decor';
            } else if (['sports-accessories', 'fitness', 'motorcycle'].includes(apiCategory)) {
                category = 'Fitness';
            } else {
                // Capitalize and format custom categories
                category = item.category.charAt(0).toUpperCase() + item.category.slice(1).replace(/-/g, ' ');
            }

            // Convert USD to INR (e.g., $10 -> ₹850).
            // Apply standard e-commerce rounding patterns (e.g. ending in 99, 49)
            let inrPrice = Math.round(item.price * 85);
            if (inrPrice > 500) {
                inrPrice = Math.round(inrPrice / 100) * 100 - 1; // e.g., 2500 -> 2499
            } else if (inrPrice > 100) {
                inrPrice = Math.round(inrPrice / 10) * 10 - 1;   // e.g., 350 -> 349
            }

            // Generate realistic professional discount/original pricing
            const discountPct = Math.floor(Math.random() * 25) + 20; // 20% to 45% off
            const originalPrice = Math.round(inrPrice / (1 - discountPct / 100));

            return {
                id: item.id + 100, // Offset IDs to prevent localStorage overlap with fallback products
                name: item.title,
                price: inrPrice,
                originalPrice: originalPrice,
                discountPct: discountPct,
                category: category,
                image: item.thumbnail, // Remote image source
                rating: item.rating,
                reviewsCount: Math.floor(Math.random() * 150) + 15,
                description: item.description
            };
        });

        if (products.length === 0) {
            products = [...FALLBACK_PRODUCTS];
        }
    } catch (error) {
        console.warn('API load failed. Launching local premium products catalog fallback:', error);
        products = [...FALLBACK_PRODUCTS];
    } finally {
        renderCategories();
        renderProducts();
    }
}

// Select/Apply Coupon from pill click
function selectCouponCode(code) {
    couponInput.value = code;
    applyCoupon();
}

