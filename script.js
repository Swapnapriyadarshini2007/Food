// Sample menu data
const menuData = {
    starters: [
        {
            id: 1,
            name: "Crispy Spring Rolls",
            description: "Fresh vegetables wrapped in crispy pastry",
            price: 8.99,
            image: "https://images.unsplash.com/photo-1529589510304-b7e994a92f60?w=400",
            category: "starters",
            veg: true
        },
        {
            id: 2,
            name: "Chicken Wings",
            description: "Spicy buffalo wings with ranch dip",
            price: 12.99,
            image: "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=400",
            category: "starters",
            veg: false
        },
        {
            id: 3,
            name: "Mozzarella Sticks",
            description: "Golden fried cheese sticks with marinara",
            price: 9.99,
            image: "https://images.unsplash.com/photo-1531749668029-2db88e4276c7?w=400",
            category: "starters",
            veg: true
        }
    ],
    mainCourse: [
        {
            id: 4,
            name: "Grilled Salmon",
            description: "Fresh salmon with herbs and lemon butter",
            price: 24.99,
            image: "https://images.unsplash.com/photo-1485921325833-c519f76c4927?w=400",
            category: "mainCourse",
            veg: false
        },
        {
            id: 5,
            name: "Margherita Pizza",
            description: "Classic pizza with fresh mozzarella and basil",
            price: 16.99,
            image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400",
            category: "mainCourse",
            veg: true
        },
        {
            id: 6,
            name: "Beef Burger",
            description: "Juicy beef patty with cheese and special sauce",
            price: 14.99,
            image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400",
            category: "mainCourse",
            veg: false
        },
        {
            id: 7,
            name: "Pasta Carbonara",
            description: "Creamy pasta with bacon and parmesan",
            price: 15.99,
            image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400",
            category: "mainCourse",
            veg: false
        },
        {
            id: 8,
            name: "Vegetable Stir Fry",
            description: "Asian-style vegetables with soy sauce",
            price: 13.99,
            image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400",
            category: "mainCourse",
            veg: true
        }
    ],
    desserts: [
        {
            id: 9,
            name: "Chocolate Lava Cake",
            description: "Warm chocolate cake with molten center",
            price: 7.99,
            image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400",
            category: "desserts",
            veg: true
        },
        {
            id: 10,
            name: "Tiramisu",
            description: "Classic Italian coffee-flavored dessert",
            price: 8.99,
            image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400",
            category: "desserts",
            veg: true
        },
        {
            id: 11,
            name: "Ice Cream Sundae",
            description: "Vanilla ice cream with toppings",
            price: 6.99,
            image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400",
            category: "desserts",
            veg: true
        }
    ],
    drinks: [
        {
            id: 12,
            name: "Fresh Lemonade",
            description: "Freshly squeezed lemon juice",
            price: 4.99,
            image: "https://images.unsplash.com/photo-1523677011781-c91d1bbe2f9d?w=400",
            category: "drinks",
            veg: true
        },
        {
            id: 13,
            name: "Mango Smoothie",
            description: "Thick and creamy mango smoothie",
            price: 5.99,
            image: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=400",
            category: "drinks",
            veg: true
        },
        {
            id: 14,
            name: "Iced Coffee",
            description: "Cold brew coffee with ice",
            price: 4.49,
            image: "https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=400",
            category: "drinks",
            veg: true
        }
    ]
};

// Cart management
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Update cart count
function updateCartCount() {
    const cartCount = document.querySelector('.cart-count');
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
}

// Add to cart
function addToCart(itemId) {
    const allItems = [...menuData.starters, ...menuData.mainCourse, ...menuData.desserts, ...menuData.drinks];
    const item = allItems.find(i => i.id === itemId);
    
    if (!item) return;
    
    const existingItem = cart.find(i => i.id === itemId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...item, quantity: 1 });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showNotification('Item added to cart!');
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #27ae60;
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 5px 20px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Create dish card
function createDishCard(item) {
    return `
        <div class="dish-card" data-id="${item.id}">
            <img src="${item.image}" alt="${item.name}" class="dish-image">
            <div class="dish-info">
                <h3 class="dish-name">${item.name} ${item.veg ? '🌱' : '🍖'}</h3>
                <p class="dish-description">${item.description}</p>
                <div class="dish-footer">
                    <span class="dish-price">$${item.price.toFixed(2)}</span>
                    <button class="add-to-cart" onclick="addToCart(${item.id})">Add to Cart</button>
                </div>
            </div>
        </div>
    `;
}

// Load popular dishes on homepage
function loadPopularDishes() {
    const container = document.getElementById('popularDishes');
    if (!container) return;
    
    const popularItems = [
        menuData.mainCourse[0], // Grilled Salmon
        menuData.mainCourse[1], // Margherita Pizza
        menuData.mainCourse[2], // Beef Burger
        menuData.desserts[0]     // Chocolate Lava Cake
    ];
    
    container.innerHTML = popularItems.map(item => createDishCard(item)).join('');
}

// Load menu page
function loadMenuPage() {
    const menuContainer = document.getElementById('menuContainer');
    if (!menuContainer) return;
    
    let html = '';
    
    // Starters
    html += '<div class="menu-section"><h2 class="category-title">🍽️ Starters</h2><div class="dishes-grid">';
    html += menuData.starters.map(item => createDishCard(item)).join('');
    html += '</div></div>';
    
    // Main Course
    html += '<div class="menu-section"><h2 class="category-title">🍖 Main Course</h2><div class="dishes-grid">';
    html += menuData.mainCourse.map(item => createDishCard(item)).join('');
    html += '</div></div>';
    
    // Desserts
    html += '<div class="menu-section"><h2 class="category-title">🍰 Desserts</h2><div class="dishes-grid">';
    html += menuData.desserts.map(item => createDishCard(item)).join('');
    html += '</div></div>';
    
    // Drinks
    html += '<div class="menu-section"><h2 class="category-title">🥤 Drinks</h2><div class="dishes-grid">';
    html += menuData.drinks.map(item => createDishCard(item)).join('');
    html += '</div></div>';
    
    menuContainer.innerHTML = html;
}

// Load cart page
function loadCartPage() {
    const cartItemsContainer = document.getElementById('cartItems');
    const cartSummary = document.getElementById('cartSummary');
    
    if (!cartItemsContainer) return;
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <div class="empty-cart-icon">🛒</div>
                <h2>Your cart is empty</h2>
                <p>Add some delicious items to get started!</p>
                <a href="menu.html" class="btn btn-primary" style="margin-top: 2rem;">Browse Menu</a>
            </div>
        `;
        if (cartSummary) cartSummary.style.display = 'none';
        return;
    }
    
    let itemsHtml = '';
    let subtotal = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        
        itemsHtml += `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-info">
                    <h3 class="cart-item-name">${item.name}</h3>
                    <p class="cart-item-price">$${item.price.toFixed(2)} each</p>
                    <div class="quantity-controls">
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">−</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                    <p><strong>Total: $${itemTotal.toFixed(2)}</strong></p>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        `;
    });
    
    cartItemsContainer.innerHTML = itemsHtml;
    
    const tax = subtotal * 0.1;
    const delivery = subtotal > 30 ? 0 : 4.99;
    const total = subtotal + tax + delivery;
    
    if (cartSummary) {
        cartSummary.innerHTML = `
            <h3>Order Summary</h3>
            <div class="summary-row">
                <span>Subtotal:</span>
                <span>$${subtotal.toFixed(2)}</span>
            </div>
            <div class="summary-row">
                <span>Tax (10%):</span>
                <span>$${tax.toFixed(2)}</span>
            </div>
            <div class="summary-row">
                <span>Delivery:</span>
                <span>${delivery === 0 ? 'FREE' : '$' + delivery.toFixed(2)}</span>
            </div>
            <div class="summary-row total">
                <span>Total:</span>
                <span>$${total.toFixed(2)}</span>
            </div>
            <button class="checkout-btn" onclick="proceedToCheckout()">Proceed to Checkout</button>
        `;
    }
}

// Update quantity
function updateQuantity(itemId, change) {
    const item = cart.find(i => i.id === itemId);
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(itemId);
        return;
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    loadCartPage();
    updateCartCount();
}

// Remove from cart
function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    localStorage.setItem('cart', JSON.stringify(cart));
    loadCartPage();
    updateCartCount();
    showNotification('Item removed from cart');
}

// Proceed to checkout
function proceedToCheckout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    window.location.href = 'checkout.html';
}

// Handle checkout form
function handleCheckout(event) {
    event.preventDefault();
    
    const orderId = 'ORD' + Date.now().toString().slice(-8);
    localStorage.setItem('currentOrderId', orderId);
    
    // Clear cart
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    
    window.location.href = 'confirmation.html';
}

// Load order confirmation
function loadConfirmation() {
    const orderId = localStorage.getItem('currentOrderId') || 'ORD12345678';
    const confirmationContainer = document.getElementById('confirmationContainer');
    
    if (confirmationContainer) {
        const deliveryTime = new Date(Date.now() + 30 * 60000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        confirmationContainer.innerHTML = `
            <div class="success-icon">✅</div>
            <h1>Order Confirmed!</h1>
            <p>Thank you for your order. Your delicious food is being prepared!</p>
            <div class="order-id">Order ID: ${orderId}</div>
            <div class="order-details">
                <h3>Delivery Details</h3>
                <p><strong>Estimated Delivery Time:</strong> ${deliveryTime}</p>
                <p><strong>Status:</strong> Preparing your order</p>
            </div>
            <div style="margin-top: 2rem;">
                <a href="menu.html" class="btn btn-secondary" style="margin-right: 1rem;">Order Again</a>
                <a href="index.html" class="btn btn-primary">Back to Home</a>
            </div>
        `;
    }
}

// Handle contact form
function handleContactForm(event) {
    event.preventDefault();
    showNotification('Thank you! We will get back to you soon.');
    event.target.reset();
}

// Mobile menu toggle
function setupMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
        
        // Close menu when clicking on a link
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
            });
        });
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    setupMobileMenu();
    
    // Load content based on current page
    if (document.getElementById('popularDishes')) {
        loadPopularDishes();
    }
    
    if (document.getElementById('menuContainer')) {
        loadMenuPage();
    }
    
    if (document.getElementById('cartItems')) {
        loadCartPage();
    }
    
    if (document.getElementById('confirmationContainer')) {
        loadConfirmation();
    }
    
    // Setup form handlers
    const checkoutForm = document.getElementById('checkoutForm');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', handleCheckout);
    }
    
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }
});

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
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
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
