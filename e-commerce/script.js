// Product Data
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 79.99,
        emoji: "🎧",
        description: "High-quality wireless headphones with noise cancellation and 30-hour battery life.",
        fullDescription: "Experience premium audio with our wireless headphones. Features include active noise cancellation, comfortable over-ear design, and up to 30 hours of battery life. Perfect for music lovers and frequent travelers."
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 199.99,
        emoji: "⌚",
        description: "Feature-rich smartwatch with fitness tracking and heart rate monitor.",
        fullDescription: "Stay connected and track your fitness with our advanced smartwatch. Monitor your heart rate, steps, sleep patterns, and receive notifications on your wrist. Water-resistant design perfect for any activity."
    },
    {
        id: 3,
        name: "USB-C Cable",
        price: 19.99,
        emoji: "🔌",
        description: "Durable USB-C cable with fast charging capability and 10-year warranty.",
        fullDescription: "Fast and reliable USB-C charging cable. Supports up to 100W power delivery and high-speed data transfer. Made with durable materials and backed by our 10-year warranty."
    },
    {
        id: 4,
        name: "Phone Stand",
        price: 24.99,
        emoji: "📱",
        description: "Adjustable phone stand compatible with all smartphones and tablets.",
        fullDescription: "Versatile and sturdy phone stand suitable for all devices. Adjustable angles for video calls, streaming, or watching content. Non-slip pads protect your device from scratches."
    }
];

// Initialize app on page load
document.addEventListener('DOMContentLoaded', function() {
    loadProducts();
});

// Setup event listeners
function setupEventListeners() {
    // Removed - no login/logout needed
}

// Handle Login - Removed
function handleLogin(e) {
    // No longer needed
}

// Handle Logout - Removed
function handleLogout() {
    // No longer needed
}

// Check if user is logged in - Removed
function checkLoginStatus() {
    // No longer needed
}

// Show main page (home)
function showMainPage() {
    showSection('homeSection');
}

// Show products
function showProducts() {
    showSection('productsSection');
}

// Show specific section
function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Show specific section
    document.getElementById(sectionId).classList.add('active');
}

// Load and display products
function loadProducts() {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = '';
    
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image">${product.emoji}</div>
            <div class="product-info">
                <div class="product-name">${product.name}</div>
                <div class="product-price">$${product.price}</div>
                <div class="product-description">${product.description}</div>
                <button class="view-btn" onclick="showProductDetail(${product.id})">View Details</button>
            </div>
        `;
        grid.appendChild(productCard);
    });
}

// Show product detail
function showProductDetail(productId) {
    const product = products.find(p => p.id === productId);
    
    if (product) {
        const detailDiv = document.getElementById('productDetail');
        detailDiv.innerHTML = `
            <div class="detail-content">
                <div class="detail-image">${product.emoji}</div>
                <div class="detail-info">
                    <h2>${product.name}</h2>
                    <div class="detail-price">$${product.price}</div>
                    <div class="detail-description">${product.fullDescription}</div>
                    <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Add to Cart</button>
                </div>
            </div>
        `;
        
        showSection('productDetailSection');
    }
}

// Add to cart (simple demo)
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        alert(`${product.name} has been added to your cart!`);
    }
}
