// Products Data
const PRODUCTS = [
    {
        id: 1,
        name: 'Classic Luxury Watch',
        price: 599,
        image: 'https://images.unsplash.com/photo-1561634343-3a2787687046?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB3YXRjaCUyMG1pbmltYWx8ZW58MXx8fHwxNzcwMjI1NzEwfDA&ixlib=rb-4.1.0&q=80&w=1080',
        category: 'Accessories',
        color: 'Silver',
    },
    {
        id: 2,
        name: 'Designer Sunglasses',
        price: 249,
        image: 'https://images.unsplash.com/photo-1722842529114-f2d851f91597?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNpZ25lciUyMHN1bmdsYXNzZXMlMjBwcm9kdWN0fGVufDF8fHx8MTc3MDIzNDQxNnww&ixlib=rb-4.1.0&q=80&w=1080',
        category: 'Accessories',
        color: 'Black',
    },
    {
        id: 3,
        name: 'Leather Handbag',
        price: 459,
        image: 'https://images.unsplash.com/photo-1760624294582-5341f33f9fa4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsZWF0aGVyJTIwYmFnJTIwZWxlZ2FudHxlbnwxfHx8fDE3NzAyNTE0Njl8MA&ixlib=rb-4.1.0&q=80&w=1080',
        category: 'Bags',
        color: 'Brown',
    },
    {
        id: 4,
        name: 'Minimalist Sneakers',
        price: 189,
        image: 'https://images.unsplash.com/photo-1620989928625-08536e746255?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwc25lYWtlcnN8ZW58MXx8fHwxNzcwMjMxNDAxfDA&ixlib=rb-4.1.0&q=80&w=1080',
        category: 'Footwear',
        color: 'White',
    },
    {
        id: 5,
        name: 'Premium Headphones',
        price: 349,
        image: 'https://images.unsplash.com/photo-1723961617032-ef69c454cb31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmVtaXVtJTIwaGVhZHBob25lc3xlbnwxfHx8fDE3NzAyMTQ2NDV8MA&ixlib=rb-4.1.0&q=80&w=1080',
        category: 'Electronics',
        color: 'Black',
    },
    {
        id: 6,
        name: 'Elegant Perfume',
        price: 129,
        image: 'https://images.unsplash.com/photo-1747052881000-a640a4981dd0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwcGVyZnVtZSUyMGJvdHRsZXxlbnwxfHx8fDE3NzAyNTE0NzB8MA&ixlib=rb-4.1.0&q=80&w=1080',
        category: 'Fragrance',
        color: 'Gold',
    },
    {
        id: 7,
        name: 'Leather Wallet',
        price: 89,
        image: 'https://images.unsplash.com/photo-1703355685738-23256fc1d9ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3YWxsZXQlMjBsZWF0aGVyfGVufDF8fHx8MTc3MDI1MTQ3MXww&ixlib=rb-4.1.0&q=80&w=1080',
        category: 'Accessories',
        color: 'Black',
    },
    {
        id: 8,
        name: 'Designer Scarf',
        price: 159,
        image: 'https://images.unsplash.com/photo-1769509456084-dacd3cde0e20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNpZ25lciUyMHNjYXJmJTIwbHV4dXJ5fGVufDF8fHx8MTc3MDI1MTQ3MXww&ixlib=rb-4.1.0&q=80&w=1080',
        category: 'Accessories',
        color: 'Multicolor',
    },
];

// LocalStorage Helper Functions
const getCart = () => {
    const cart = localStorage.getItem('cart');
    return cart ? JSON.parse(cart) : [];
};

const setCart = (cart) => {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
};

const getWishlist = () => {
    const wishlist = localStorage.getItem('wishlist');
    return wishlist ? JSON.parse(wishlist) : [];
};

const setWishlist = (wishlist) => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
};

// Cart Functions
const addToCart = (productId) => {
    const cart = getCart();
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    setCart(cart);
    showNotification('Product added to cart!');
};

const removeFromCart = (productId) => {
    const cart = getCart().filter(item => item.id !== productId);
    setCart(cart);
};

const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
        removeFromCart(productId);
        return;
    }
    
    const cart = getCart();
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = quantity;
        setCart(cart);
    }
};

const getTotalItems = () => {
    return getCart().reduce((total, item) => total + item.quantity, 0);
};

const getSubtotal = () => {
    return getCart().reduce((total, item) => total + (item.price * item.quantity), 0);
};

// Wishlist Functions
const toggleWishlist = (productId) => {
    const wishlist = getWishlist();
    const index = wishlist.indexOf(productId);
    
    if (index > -1) {
        wishlist.splice(index, 1);
    } else {
        wishlist.push(productId);
    }
    
    setWishlist(wishlist);
    updateWishlistUI();
};

// Update Cart Count Badge
const updateCartCount = () => {
    const countElements = document.querySelectorAll('#cart-count');
    const totalItems = getTotalItems();
    
    countElements.forEach(element => {
        element.textContent = totalItems;
        if (totalItems > 0) {
            element.classList.remove('hidden');
        } else {
            element.classList.add('hidden');
        }
    });
};

// Notification Function
const showNotification = (message) => {
    // Simple alert for now - you can enhance this with a custom notification
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #10b981;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        z-index: 9999;
        animation: slideIn 0.3s ease-out;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
};

// Add CSS animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===== PRODUCT LISTING PAGE =====
if (document.getElementById('product-grid')) {
    let currentFilters = {
        categories: [],
        colors: [],
        maxPrice: 600
    };

    const renderProducts = () => {
        const grid = document.getElementById('product-grid');
        const wishlist = getWishlist();
        
        // Filter products
        const filteredProducts = PRODUCTS.filter(product => {
            const matchesPrice = product.price <= currentFilters.maxPrice;
            const matchesCategory = currentFilters.categories.length === 0 || 
                                  currentFilters.categories.includes(product.category);
            const matchesColor = currentFilters.colors.length === 0 || 
                               currentFilters.colors.includes(product.color);
            return matchesPrice && matchesCategory && matchesColor;
        });

        // Update count
        document.getElementById('product-count').textContent = filteredProducts.length;

        // Render products
        grid.innerHTML = filteredProducts.map(product => `
            <div class="product-card">
                <div class="product-image-wrapper">
                    <img src="${product.image}" alt="${product.name}" class="product-image">
                    <button class="wishlist-btn ${wishlist.includes(product.id) ? 'active' : ''}" 
                            onclick="toggleWishlist(${product.id})">
                        <svg fill="${wishlist.includes(product.id) ? 'currentColor' : 'none'}" 
                             stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                        </svg>
                    </button>
                </div>
                <div class="product-info">
                    <h3 class="product-name">${product.name}</h3>
                    <p class="product-price">$${product.price}</p>
                    <button class="btn btn-primary btn-block" onclick="addToCart(${product.id})">
                        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-width="2" d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                            <line x1="3" y1="6" x2="21" y2="6"></line>
                            <path d="M16 10a4 4 0 0 1-8 0"></path>
                        </svg>
                        Add to Cart
                    </button>
                </div>
            </div>
        `).join('');
    };

    const updateWishlistUI = () => {
        renderProducts();
    };

    // Category Filters
    document.querySelectorAll('.category-filter').forEach(checkbox => {
        checkbox.addEventListener('change', (e) => {
            if (e.target.checked) {
                currentFilters.categories.push(e.target.value);
            } else {
                currentFilters.categories = currentFilters.categories.filter(
                    cat => cat !== e.target.value
                );
            }
            renderProducts();
        });
    });

    // Color Filters
    document.querySelectorAll('.color-filter').forEach(checkbox => {
        checkbox.addEventListener('change', (e) => {
            if (e.target.checked) {
                currentFilters.colors.push(e.target.value);
            } else {
                currentFilters.colors = currentFilters.colors.filter(
                    col => col !== e.target.value
                );
            }
            renderProducts();
        });
    });

    // Price Range Filter
    const priceSlider = document.getElementById('price-range');
    const maxPriceDisplay = document.getElementById('max-price');
    
    priceSlider.addEventListener('input', (e) => {
        currentFilters.maxPrice = parseInt(e.target.value);
        maxPriceDisplay.textContent = `$${currentFilters.maxPrice}`;
        renderProducts();
    });

    // Initial render
    renderProducts();
}

// ===== SHOPPING CART PAGE =====
if (document.getElementById('cart-items-list')) {
    const renderCart = () => {
        const cart = getCart();
        const emptyCart = document.getElementById('empty-cart');
        const cartContent = document.getElementById('cart-content');
        const itemsList = document.getElementById('cart-items-list');

        if (cart.length === 0) {
            emptyCart.style.display = 'block';
            cartContent.style.display = 'none';
            return;
        }

        emptyCart.style.display = 'none';
        cartContent.style.display = 'grid';

        // Render cart items
        itemsList.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-details">
                    <h3 class="cart-item-name">${item.name}</h3>
                    <p class="cart-item-price">$${item.price}</p>
                    <div class="cart-item-actions">
                        <div class="quantity-controls">
                            <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity - 1})">
                                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <line x1="5" y1="12" x2="19" y2="12"></line>
                                </svg>
                            </button>
                            <span class="quantity-value">${item.quantity}</span>
                            <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity + 1})">
                                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <line x1="12" y1="5" x2="12" y2="19"></line>
                                    <line x1="5" y1="12" x2="19" y2="12"></line>
                                </svg>
                            </button>
                        </div>
                        <button class="delete-btn" onclick="removeFromCart(${item.id}); renderCart();">
                            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <polyline points="3 6 5 6 21 6"></polyline>
                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                            </svg>
                        </button>
                    </div>
                </div>
                <div class="cart-item-total">
                    <p class="cart-item-total-price">$${(item.price * item.quantity).toFixed(2)}</p>
                </div>
            </div>
        `).join('');

        // Update summary
        const subtotal = getSubtotal();
        const shipping = subtotal > 0 ? 15 : 0;
        const total = subtotal + shipping;

        document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
        document.getElementById('shipping').textContent = `$${shipping.toFixed(2)}`;
        document.getElementById('total').textContent = `$${total.toFixed(2)}`;
    };

    renderCart();
    // Make renderCart available globally for inline event handlers
    window.renderCart = renderCart;
}

// ===== CHECKOUT PAGE =====
if (document.getElementById('checkout-form')) {
    const cart = getCart();
    
    // Redirect if cart is empty
    if (cart.length === 0) {
        window.location.href = 'cart.html';
    }

    // Update summary
    const subtotal = getSubtotal();
    const shipping = 15;
    const total = subtotal + shipping;

    document.getElementById('checkout-subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('checkout-shipping').textContent = `$${shipping.toFixed(2)}`;
    document.getElementById('checkout-total').textContent = `$${total.toFixed(2)}`;

    // Payment method toggle
    const paymentRadios = document.querySelectorAll('.payment-radio');
    const cardDetails = document.getElementById('card-details');
    const cardInputs = ['card-number', 'card-expiry', 'card-cvv'];

    paymentRadios.forEach(radio => {
        radio.addEventListener('change', (e) => {
            if (e.target.value === 'credit-card') {
                cardDetails.classList.remove('hidden');
                cardInputs.forEach(id => {
                    document.getElementById(id).required = true;
                });
            } else {
                cardDetails.classList.add('hidden');
                cardInputs.forEach(id => {
                    document.getElementById(id).required = false;
                });
            }
        });
    });

    // Form submission
    document.getElementById('checkout-form').addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Clear cart
        setCart([]);
        
        // Show success message
        alert('Order placed successfully! Thank you for your purchase.');
        
        // Redirect to home
        window.location.href = 'index.html';
    });
}

// Initialize cart count on all pages
updateCartCount();
