// Product Data
const products = [
    {
        id: 1,
        name: "Modern Accent Chair",
        price: 449,
        image: "https://images.unsplash.com/photo-1758486561455-ebd0d3ba7423?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Seating",
        description: "Elegant minimalist chair perfect for any modern space"
    },
    {
        id: 2,
        name: "Luxury Velvet Sofa",
        price: 1299,
        image: "https://images.unsplash.com/photo-1759722668253-1767030ad9b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Seating",
        description: "Comfortable 3-seater sofa with premium velvet upholstery"
    },
    {
        id: 3,
        name: "Wooden Dining Table",
        price: 899,
        image: "https://images.unsplash.com/photo-1758977403438-1b8546560d31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Tables",
        description: "Solid oak dining table that seats 6-8 people"
    },
    {
        id: 4,
        name: "Designer Table Lamp",
        price: 189,
        image: "https://images.unsplash.com/photo-1642260550262-9218a958aca9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Lighting",
        description: "Modern lamp with adjustable brightness settings"
    },
    {
        id: 5,
        name: "Ceramic Vase Set",
        price: 129,
        image: "https://images.unsplash.com/photo-1613372978247-de50228e8033?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Decor",
        description: "Handcrafted ceramic vases in neutral tones"
    },
    {
        id: 6,
        name: "Upholstered Bed Frame",
        price: 1599,
        image: "https://images.unsplash.com/photo-1680503146454-04ac81a63550?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Bedroom",
        description: "Queen size bed with plush headboard"
    },
    {
        id: 7,
        name: "Abstract Wall Art",
        price: 349,
        image: "https://images.unsplash.com/photo-1644413134127-f1bc0434dea3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Decor",
        description: "Contemporary canvas print for modern interiors"
    },
    {
        id: 8,
        name: "Living Room Set",
        price: 2499,
        image: "https://images.unsplash.com/photo-1565058650109-849d383455ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Sets",
        description: "Complete furniture set for your living room"
    }
];

// State
let cart = [];
let selectedCategory = 'All';
let currentView = 'home';
let shopCategory = 'All';
let shopPriceRange = 'all';
let likedProducts = new Set();

// Categories
const categories = ['All', 'Seating', 'Tables', 'Lighting', 'Bedroom', 'Decor', 'Sets'];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
    setupEventListeners();
});

function initializeApp() {
    loadCart();
    renderCategories();
    renderProducts();
    renderShopFilters();
    updateCart();
}

function setupEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-link, .nav-link-mobile').forEach(link => {
        link.addEventListener('click', (e) => {
            const section = e.target.dataset.section;
            scrollToSection(section);
            closeMobileMenu();
        });
    });

    // Mobile menu
    document.getElementById('mobileMenuBtn').addEventListener('click', toggleMobileMenu);

    // Search: focus input when clicking the search icon
    const searchBtn = document.getElementById('searchBtn');
    const searchInput = document.getElementById('searchInput');
    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', () => {
            searchInput.focus();
        });
    }

    // Delegated click handler for checkout button inside cart footer
    document.addEventListener('click', (e) => {
        const checkoutBtn = e.target.closest && e.target.closest('.checkout-btn');
        if (checkoutBtn) {
            openCheckout();
        }
    });

    // Close checkout modal
    const closeCheckoutBtn = document.getElementById('closeCheckoutBtn');
    if (closeCheckoutBtn) closeCheckoutBtn.addEventListener('click', closeCheckout);
    const checkoutOverlay = document.getElementById('checkoutOverlay');
    if (checkoutOverlay) checkoutOverlay.addEventListener('click', closeCheckout);

    // Cart
    document.getElementById('cartBtn').addEventListener('click', openCart);
    document.getElementById('shopCartBtn').addEventListener('click', openCart);
    document.getElementById('closeCartBtn').addEventListener('click', closeCart);
    document.getElementById('cartOverlay').addEventListener('click', closeCart);

    // Hero buttons
    document.getElementById('shopNowBtn').addEventListener('click', () => {
        currentView = 'shop';
        showView('shop');
    });

    document.getElementById('viewCollectionsBtn').addEventListener('click', () => {
        alert('Collections page coming soon!');
    });

    // Shop page - Back button with added safety
    const backFromShopBtn = document.getElementById('backFromShopBtn');
    if (backFromShopBtn) {
        backFromShopBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            currentView = 'home';
            showView('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Sort
    document.getElementById('sortSelect').addEventListener('change', (e) => {
        renderProducts(e.target.value);
    });

    // Scroll for active nav
    window.addEventListener('scroll', updateActiveNav);
}

function toggleMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    menu.classList.toggle('show');
}

function closeMobileMenu() {
    document.getElementById('mobileMenu').classList.remove('show');
}

function scrollToSection(sectionId) {
    if (currentView !== 'home') {
        currentView = 'home';
        showView('home');
        setTimeout(() => {
            performScroll(sectionId);
        }, 100);
    } else {
        performScroll(sectionId);
    }
}

function performScroll(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        const offset = 80;
        const elementPosition = element.offsetTop - offset;
        window.scrollTo({
            top: elementPosition,
            behavior: 'smooth'
        });
    }
}

function updateActiveNav() {
    if (currentView !== 'home') return;

    const sections = ['shop', 'categories', 'best-sellers', 'about'];
    const scrollPosition = window.scrollY + 100;

    for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
            const offsetTop = element.offsetTop;
            const offsetBottom = offsetTop + element.offsetHeight;

            if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.toggle('active', link.dataset.section === section);
                });
                break;
            }
        }
    }
}

function showView(view) {
    // Show/hide header - visible for home, product; hidden for shop
    document.getElementById('header').style.display = (view === 'shop') ? 'none' : 'block';
    
    document.getElementById('homeView').style.display = view === 'home' ? 'block' : 'none';
    document.getElementById('shopView').style.display = view === 'shop' ? 'block' : 'none';

    if (view === 'shop') {
        renderShopProducts();
    }
}

// Categories
function renderCategories() {
    const container = document.getElementById('categoryButtons');
    container.innerHTML = categories.map(category => `
        <button class="category-btn ${category === selectedCategory ? 'active' : ''}" 
                onclick="selectCategory('${category}')">
            ${getCategoryIcon(category)}
            <span>${category}</span>
        </button>
    `).join('');
}

function getCategoryIcon(category) {
    const icons = {
        'All': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>',
        'Seating': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 11a9 9 0 0 1 18 0v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8z"></path><path d="M4 11V9a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2"></path></svg>',
        'Lighting': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18h6"></path><path d="M10 22h4"></path><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14"></path></svg>',
        'Bedroom': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 4v16"></path><path d="M2 8h18a2 2 0 0 1 2 2v10"></path><path d="M2 17h20"></path><path d="M6 8v9"></path></svg>',
        'Decor': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>',
        'Tables': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3h18v18H3z"></path></svg>',
        'Sets': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>'
    };
    return icons[category] || '';
}

function selectCategory(category) {
    selectedCategory = category;
    renderCategories();
    renderProducts();
}

// Products
function renderProducts(sortBy = 'featured') {
    const container = document.getElementById('productsGrid');
    let filteredProducts = selectedCategory === 'All' 
        ? products 
        : products.filter(p => p.category === selectedCategory);

    filteredProducts = sortProducts(filteredProducts, sortBy);

    container.innerHTML = filteredProducts.map(product => createProductCard(product)).join('');
}

function createProductCard(product) {
    const isLiked = likedProducts.has(product.id);
    
    return `
        <div class="product-card">
            <div class="product-image-container">
                <img src="${product.image}" alt="${product.name}" class="product-image" onclick="window.location.href='product-detail.html?id=${product.id}'" style="cursor:pointer">
                <div class="product-overlay"></div>
                <div class="product-actions">
                    <button class="action-btn ${isLiked ? 'liked' : ''}" onclick="toggleLike(${product.id})">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="${isLiked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                        </svg>
                    </button>
                </div>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                        <line x1="3" y1="6" x2="21" y2="6"></line>
                        <path d="M16 10a4 4 0 0 1-8 0"></path>
                    </svg>
                    Add to Cart
                </button>
                <div id="added-${product.id}"></div>
            </div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-name" onclick="window.location.href='product-detail.html?id=${product.id}'" style="cursor:pointer">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-footer">
                    <span class="product-price">Php ${product.price}</span>
                    <div class="product-rating">
                        ${[...Array(5)].map(() => '<svg class="star" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/></svg>').join('')}
                    </div>
                </div>
            </div>
        </div>
    `;
}

function sortProducts(products, sortBy) {
    const sorted = [...products];
    
    if (sortBy === 'price-low') {
        sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
        sorted.sort((a, b) => b.price - a.price);
    }
    
    return sorted;
}

function toggleLike(productId) {
    if (likedProducts.has(productId)) {
        likedProducts.delete(productId);
    } else {
        likedProducts.add(productId);
    }
    renderProducts();
    if (currentView === 'shop') {
        renderShopProducts();
    }
}

// Shop Page
function renderShopFilters() {
    // Category filters
    const categoryContainer = document.getElementById('shopCategoryFilters');
    categoryContainer.innerHTML = categories.map(category => `
        <button class="filter-btn ${category === shopCategory ? 'active' : ''}" 
                onclick="selectShopCategory('${category}')">${category}</button>
    `).join('');

    // Price filters
    const priceContainer = document.getElementById('priceFilters');
    const priceRanges = [
        { value: 'all', label: 'All Prices' },
        { value: 'under-500', label: 'Under $500' },
        { value: '500-1000', label: '$500 - $1000' },
        { value: 'over-1000', label: 'Over $1000' }
    ];
    
    priceContainer.innerHTML = priceRanges.map(range => `
        <button class="filter-btn ${range.value === shopPriceRange ? 'active' : ''}" 
                onclick="selectPriceRange('${range.value}')">${range.label}</button>
    `).join('');
}

function selectShopCategory(category) {
    shopCategory = category;
    renderShopFilters();
    renderShopProducts();
}

function selectPriceRange(range) {
    shopPriceRange = range;
    renderShopFilters();
    renderShopProducts();
}

function renderShopProducts() {
    const container = document.getElementById('shopProductsGrid');
    let filtered = products.filter(product => {
        const categoryMatch = shopCategory === 'All' || product.category === shopCategory;
        
        let priceMatch = true;
        if (shopPriceRange === 'under-500') priceMatch = product.price < 500;
        if (shopPriceRange === '500-1000') priceMatch = product.price >= 500 && product.price <= 1000;
        if (shopPriceRange === 'over-1000') priceMatch = product.price > 1000;
        
        return categoryMatch && priceMatch;
    });

    document.getElementById('productCount').textContent = `Showing ${filtered.length} of ${products.length} products`;
    
    if (filtered.length === 0) {
        container.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 3rem;">
                <p style="color: #6b7280; margin-bottom: 1rem;">No products found matching your filters.</p>
                <button onclick="resetShopFilters()" style="color: #111827; text-decoration: underline; background: none; border: none; cursor: pointer;">
                    Clear all filters
                </button>
            </div>
        `;
    } else {
        container.innerHTML = filtered.map(product => createProductCard(product)).join('');
    }
}

function resetShopFilters() {
    shopCategory = 'All';
    shopPriceRange = 'all';
    renderShopFilters();
    renderShopProducts();
}

// Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    updateCart();
    showAddedMessage(productId);
}

function showAddedMessage(productId) {
    const container = document.getElementById(`added-${productId}`);
    if (container) {
        container.innerHTML = '<div class="added-message">Added to cart!</div>';
        setTimeout(() => {
            container.innerHTML = '';
        }, 2000);
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCart();
}

function updateQuantity(productId, delta) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            updateCart();
        }
    }
}

function updateCart() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    // Update badges
    document.getElementById('cartBadge').textContent = totalItems || '';
    document.getElementById('shopCartBadge').textContent = totalItems || '';
    document.getElementById('cartCount').textContent = cart.length;

    // Render cart items
    const itemsContainer = document.getElementById('cartItems');
    const footerContainer = document.getElementById('cartFooter');

    if (cart.length === 0) {
        itemsContainer.innerHTML = `
            <div class="cart-empty">
                <div class="empty-icon">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                        <line x1="3" y1="6" x2="21" y2="6"></line>
                        <path d="M16 10a4 4 0 0 1-8 0"></path>
                    </svg>
                </div>
                <p style="font-weight: 600; margin-bottom: 0.5rem;">Your cart is empty</p>
                <p style="color: #6b7280; margin-bottom: 1.5rem;">Add some items to get started!</p>
                <button class="btn btn-primary" onclick="closeCart()">Continue Shopping</button>
            </div>
        `;
        footerContainer.innerHTML = '';
    } else {
        itemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-info">
                    <div class="cart-item-header">
                        <div class="cart-item-name">${item.name}</div>
                        <button class="remove-btn" onclick="removeFromCart(${item.id})">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <line x1="18" y1="6" x2="6" y2="18"></line>
                                <line x1="6" y1="6" x2="18" y2="18"></line>
                            </svg>
                        </button>
                    </div>
                    <div class="cart-item-category">${item.category}</div>
                    <div class="cart-item-price">$${item.price}</div>
                    <div class="cart-item-controls">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <line x1="5" y1="12" x2="19" y2="12"></line>
                            </svg>
                        </button>
                        <div class="cart-item-quantity">${item.quantity}</div>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <line x1="12" y1="5" x2="12" y2="19"></line>
                                <line x1="5" y1="12" x2="19" y2="12"></line>
                            </svg>
                        </button>
                        <div class="cart-item-total">$${(item.price * item.quantity).toFixed(2)}</div>
                    </div>
                </div>
            </div>
        `).join('');

        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const shipping = 20;
        const total = subtotal + shipping;

        footerContainer.innerHTML = `
            <div class="cart-summary">
                <div class="summary-row">
                    <span>Subtotal</span>
                    <span>$${subtotal.toFixed(2)}</span>
                </div>
                <div class="summary-row">
                    <span>Shipping</span>
                    <span>$${shipping.toFixed(2)}</span>
                </div>
                <div class="summary-total">
                    <span>Total</span>
                    <span class="total-amount">$${total.toFixed(2)}</span>
                </div>
            </div>
            <button class="checkout-btn">Proceed to Checkout</button>
            <button class="continue-btn" onclick="closeCart()">Continue Shopping</button>
        `;
    }
}

function openCart() {
    document.getElementById('cartOverlay').classList.add('show');
    document.getElementById('cartSidebar').classList.add('show');
}

function closeCart() {
    document.getElementById('cartOverlay').classList.remove('show');
    document.getElementById('cartSidebar').classList.remove('show');
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function loadCart() {
    const saved = localStorage.getItem('cart');
    if (saved) {
        try {
            cart = JSON.parse(saved);
        } catch (e) {
            cart = [];
        }
    }
}

// Utility function to go back to home from shop
function goBackToHome() {
    currentView = 'home';
    showView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* Checkout flow */
function openCheckout() {
    // ensure cart is visible to read items
    const modal = document.getElementById('checkoutModal');
    const overlay = document.getElementById('checkoutOverlay');
    const content = document.getElementById('checkoutContent');

    if (!modal || !content || !overlay) return;

    // Build checkout form
    const subtotal = cart.reduce((s, it) => s + it.price * it.quantity, 0);
    const taxRate = 0.12; // 12% tax
    const shipping = subtotal > 1000 ? 0 : 20;
    const tax = subtotal * taxRate;
    const total = subtotal + tax + shipping;

    content.innerHTML = `
        <h2>Checkout</h2>
        <form id="checkoutForm" class="checkout-form">
            <div>
                <div class="form-field">
                    <label for="customerName">Full name</label>
                    <input id="customerName" name="name" required />
                </div>
                <div class="form-field">
                    <label for="customerAddress">Address</label>
                    <textarea id="customerAddress" name="address" rows="3" required></textarea>
                </div>
                <div class="form-field">
                    <label for="customerContact">Contact Number</label>
                    <input id="customerContact" name="contact" type="tel" required />
                </div>
                <div class="form-field">
                    <label for="paymentMethod">Payment Method</label>
                    <select id="paymentMethod" name="payment" required>
                        <option value="card">Credit / Debit Card</option>
                        <option value="bank">Bank Transfer</option>
                        <option value="cod">Cash on Delivery</option>
                    </select>
                </div>
                <div class="form-field button-group">
                    <button type="submit" class="btn btn-primary">Place Order</button>
                    <button type="button" class="btn continue-btn" onclick="closeCheckout()">Cancel</button>
                </div>
            </div>
            <aside>
                <div class="invoice">
                    <div class="invoice-header">
                        <div>
                            <h3>Order Summary</h3>
                            <div class="invoice-small">Items: ${cart.reduce((s,i)=>s+i.quantity,0)}</div>
                        </div>
                        <div class="invoice-small">${new Date().toLocaleDateString()}</div>
                    </div>
                    <table class="invoice-items">
                        <thead><tr><th>Product</th><th>Qty</th><th>Price</th></tr></thead>
                        <tbody>
                            ${cart.map(i=>`<tr><td>${i.name}</td><td>${i.quantity}</td><td>$${(i.price*i.quantity).toFixed(2)}</td></tr>`).join('')}
                        </tbody>
                    </table>
                    <div class="invoice-summary">
                        <div class="summary-row"><span>Subtotal</span><span>$${subtotal.toFixed(2)}</span></div>
                        <div class="summary-row"><span>Tax (12%)</span><span>$${tax.toFixed(2)}</span></div>
                        <div class="summary-row"><span>Shipping</span><span>$${shipping.toFixed(2)}</span></div>
                        <div class="summary-total"><strong>Total</strong><strong>$${total.toFixed(2)}</strong></div>
                    </div>
                </div>
            </aside>
        </form>
    `;

    // show modal
    overlay.classList.add('show');
    modal.classList.add('show');

    // attach handler
    const checkoutForm = document.getElementById('checkoutForm');
    if (checkoutForm) checkoutForm.addEventListener('submit', handleCheckoutSubmit);
}

function closeCheckout() {
    const modal = document.getElementById('checkoutModal');
    const overlay = document.getElementById('checkoutOverlay');
    if (!modal || !overlay) return;
    overlay.classList.remove('show');
    modal.classList.remove('show');
    // clear injected content to reset state
    const content = document.getElementById('checkoutContent');
    if (content) content.innerHTML = '';
}

function handleCheckoutSubmit(e) {
    e.preventDefault();
    const name = document.getElementById('customerName').value.trim();
    const address = document.getElementById('customerAddress').value.trim();
    const contact = document.getElementById('customerContact').value.trim();
    const payment = document.getElementById('paymentMethod').value;

    if (!name || !address || !contact) {
        alert('Please fill in all required fields.');
        return;
    }

    // compute totals
    const subtotal = cart.reduce((s, it) => s + it.price * it.quantity, 0);
    const taxRate = 0.12;
    const tax = subtotal * taxRate;
    const shipping = subtotal > 1000 ? 0 : 20;
    const total = subtotal + tax + shipping;

    // build invoice
    const invoiceHtml = `
        <div class="invoice">
            <div class="invoice-header">
                <div>
                    <h2>Invoice</h2>
                    <div>Order for <strong>${escapeHtml(name)}</strong></div>
                    <div>${escapeHtml(address)}</div>
                    <div>Contact: ${escapeHtml(contact)}</div>
                    <div>Payment: ${escapeHtml(payment)}</div>
                </div>
                <div>
                    <div>Order #: INV-${Date.now()}</div>
                    <div>Date: ${new Date().toLocaleString()}</div>
                </div>
            </div>
            <table class="invoice-items">
                <thead><tr><th>Product</th><th>Qty</th><th>Unit</th><th>Line</th></tr></thead>
                <tbody>
                    ${cart.map(i=>`<tr><td>${escapeHtml(i.name)}</td><td>${i.quantity}</td><td>$${i.price.toFixed(2)}</td><td>$${(i.price*i.quantity).toFixed(2)}</td></tr>`).join('')}
                </tbody>
            </table>
            <div class="invoice-summary">
                <div class="summary-row"><span>Subtotal</span><span>$${subtotal.toFixed(2)}</span></div>
                <div class="summary-row"><span>Tax (12%)</span><span>$${tax.toFixed(2)}</span></div>
                <div class="summary-row"><span>Shipping</span><span>$${shipping.toFixed(2)}</span></div>
                <div class="summary-total"><strong>Total</strong><strong>$${total.toFixed(2)}</strong></div>
            </div>
            <div class="invoice-actions">
                <button class="btn btn-primary" id="printInvoiceBtn">Print Invoice</button>
                <button class="btn continue-btn" id="doneInvoiceBtn">Done</button>
            </div>
        </div>
    `;

    const content = document.getElementById('checkoutContent');
    content.innerHTML = invoiceHtml;

    // wire print and done
    const printBtn = document.getElementById('printInvoiceBtn');
    const doneBtn = document.getElementById('doneInvoiceBtn');
    if (printBtn) printBtn.addEventListener('click', () => window.print());
    if (doneBtn) doneBtn.addEventListener('click', () => {
        // clear cart and close
        cart = [];
        saveCart();
        updateCart();
        closeCheckout();
        closeCart();
        alert('Thank you! Your order has been placed.');
    });
}

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}
