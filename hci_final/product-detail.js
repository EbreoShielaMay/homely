// Product Detail Page Logic
let cart = [];

document.addEventListener('DOMContentLoaded', () => {
    initializeProductDetail();
    setupEventListeners();
});

function initializeProductDetail() {
    const params = new URLSearchParams(window.location.search);
    const productId = parseInt(params.get('id'));

    if (!productId || productId < 1 || productId > products.length) {
        document.getElementById('productDetail').innerHTML = `
            <div class="container" style="padding: 2rem; text-align: center;">
                <p style="color: #6b7280; font-size: 1.125rem;">Product not found.</p>
                <button class="btn btn-primary" onclick="goHome()">Go Home</button>
            </div>
        `;
        return;
    }

    const product = products.find(p => p.id === productId);
    renderProductDetail(product);
}

function setupEventListeners() {
    document.getElementById('cartBtn').addEventListener('click', openCart);
    document.getElementById('closeCartBtn').addEventListener('click', closeCart);
    document.getElementById('cartOverlay').addEventListener('click', closeCart);
    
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
    
    // Load cart from localStorage
    loadCart();
    updateCart();
}

function renderProductDetail(product) {
    const imageContainer = document.getElementById('productImageContainer');
    const detailsContainer = document.getElementById('productDetailsContainer');

    imageContainer.innerHTML = `
        <div class="product-view-image-wrap">
            <img src="${product.image}" alt="${product.name}" class="product-view-image">
        </div>
    `;

    // compute a simple rating based on id (deterministic)
    let rating = (product.id % 5) + 3;
    if (rating > 5) rating = 5;

    const stars = [...Array(5)].map((_, i) => {
        return i < rating ? '<svg class="star" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/></svg>' : '<svg class="star" viewBox="0 0 20 20" style="opacity:0.25"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/></svg>';
    }).join('');

    detailsContainer.innerHTML = `
        <div class="product-info-panel">
            <div class="product-category">${product.category}</div>
            <h1 class="product-title">${product.name}</h1>
            <div class="product-price-row">
                <div class="product-price">Php ${product.price}</div>
                <div class="product-rating-inline">${stars} <span class="rating-value">${rating}.0</span></div>
            </div>
            <p class="product-description-large">${product.description}</p>
            <div class="product-actions-row">
                <button class="btn btn-primary" onclick="addToCart(${product.id})">Add to Cart</button>
                <button class="btn btn-secondary">Buy Now</button>
            </div>
        </div>
    `;

    renderSimilarProducts(product);
    renderProductReviews(product);
}

function renderSimilarProducts(product) {
    const container = document.getElementById('similarProductsContainer');
    const similar = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 6);
    
    if (similar.length === 0) {
        container.innerHTML = '<p style="color:#6b7280">No similar products found.</p>';
        return;
    }

    container.innerHTML = similar.map(p => `
        <div class="similar-card" onclick="openProductDetail(${p.id})">
            <img src="${p.image}" alt="${p.name}">
            <div class="similar-info">
                <div class="similar-name">${p.name}</div>
                <div class="similar-price">$${p.price}</div>
            </div>
        </div>
    `).join('');
}

function renderProductReviews(product) {
    const container = document.getElementById('productReviewsContainer');

    const sampleReviews = [
        { name: 'Alex', rating: 5, text: 'Beautiful piece and great quality. Highly recommend!' },
        { name: 'Jordan', rating: 4, text: 'Looks great in my living room. Shipping was fast.' },
        { name: 'Taylor', rating: 4, text: 'Comfortable and stylish. Color matches description.' }
    ];

    container.innerHTML = `
        <h3 class="section-title">Reviews</h3>
        <div class="reviews-list">
            ${sampleReviews.map(r => `
                <div class="review-item">
                    <div class="review-head">
                        <strong>${r.name}</strong>
                        <div class="review-rating">${[...Array(r.rating)].map(() => '<svg class="star" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/></svg>').join('')}</div>
                    </div>
                    <p class="review-text">${r.text}</p>
                </div>
            `).join('')}
        </div>
    `;
}

function openProductDetail(productId) {
    window.location.href = `product-detail.html?id=${productId}`;
}

function goBack() {
    window.history.back();
}

function goHome() {
    window.location.href = 'index.html';
}

// Cart Functions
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

function updateCart() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartBadge').textContent = totalItems || '';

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
