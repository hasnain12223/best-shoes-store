// =============================================
// SOULESTYLE - COMPLETE JAVASCRIPT
// =============================================

// =============================================
// PRODUCT DATA - 36 Products with Full Variety
// =============================================
const products = [
    // === SNEAKERS (9) ===
    { id:1, name:"Air Max Pulse", category:"sneakers", price:129.99, oldPrice:159.99, image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400", rating:4.8, reviews:124, badge:"Sale", color:"Red/Black", material:"Mesh & Leather", sizes:"7-13", gender:"Men" },
    { id:2, name:"UltraBoost Run", category:"sneakers", price:179.99, oldPrice:219.99, image:"https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400", rating:4.9, reviews:203, badge:"Best Seller", color:"White/Blue", material:"Primeknit", sizes:"7-14", gender:"Men" },
    { id:3, name:"Retro Runner", category:"sneakers", price:109.99, oldPrice:139.99, image:"https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400", rating:4.6, reviews:178, badge:"Sale", color:"Green/White", material:"Suede & Mesh", sizes:"6-13", gender:"Unisex" },
    { id:4, name:"Cloud Walker", category:"sneakers", price:149.99, oldPrice:null, image:"https://images.unsplash.com/photo-1597045566677-8cfd2c5e7e5e?w=400", rating:4.7, reviews:98, badge:"New", color:"All White", material:"Knit", sizes:"7-12", gender:"Women" },
    { id:5, name:"Street Glide", category:"sneakers", price:94.99, oldPrice:119.99, image:"https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=400", rating:4.4, reviews:156, badge:"Sale", color:"Black/Gum", material:"Canvas", sizes:"6-13", gender:"Unisex" },
    { id:6, name:"Flex Trainer Pro", category:"sneakers", price:139.99, oldPrice:null, image:"https://images.unsplash.com/photo-1595341888016-a392ef81b7de?w=400", rating:4.5, reviews:87, badge:null, color:"Gray/Neon", material:"Mesh", sizes:"7-14", gender:"Men" },
    { id:7, name:"Lifestyle Court", category:"sneakers", price:89.99, oldPrice:109.99, image:"https://images.unsplash.com/photo-1579338559194-a162d19bf842?w=400", rating:4.3, reviews:134, badge:"Sale", color:"White/Navy", material:"Leather", sizes:"7-13", gender:"Men" },
    { id:8, name:"Breeze Knit", category:"sneakers", price:119.99, oldPrice:null, image:"https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400", rating:4.6, reviews:72, badge:"New", color:"Pink/White", material:"Flyknit", sizes:"5-11", gender:"Women" },
    { id:9, name:"Urban Stride", category:"sneakers", price:79.99, oldPrice:99.99, image:"https://images.unsplash.com/photo-1463100099107-aa0980c362e6?w=400", rating:4.2, reviews:201, badge:"Sale", color:"Black/White", material:"Synthetic", sizes:"6-13", gender:"Unisex" },

    // === FORMAL (9) ===
    { id:10, name:"Classic Oxford", category:"formal", price:189.99, oldPrice:null, image:"https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=400", rating:4.6, reviews:89, badge:"New", color:"Black", material:"Calf Leather", sizes:"7-13", gender:"Men" },
    { id:11, name:"Leather Loafers", category:"formal", price:149.99, oldPrice:null, image:"https://images.unsplash.com/photo-1531315630201-bb15abeb1653?w=400", rating:4.5, reviews:92, badge:"New", color:"Brown", material:"Patent Leather", sizes:"7-12", gender:"Men" },
    { id:12, name:"Monk Strap Shoes", category:"formal", price:169.99, oldPrice:null, image:"https://images.unsplash.com/photo-1560343090-f0409e92791a?w=400", rating:4.5, reviews:73, badge:null, color:"Tan", material:"Leather", sizes:"7-13", gender:"Men" },
    { id:13, name:"Wingtip Brogues", category:"formal", price:199.99, oldPrice:249.99, image:"https://images.unsplash.com/photo-1605733160314-4fc7dac4bb16?w=400", rating:4.7, reviews:56, badge:"Sale", color:"Dark Brown", material:"Full Grain Leather", sizes:"7-14", gender:"Men" },
    { id:14, name:"Sleek Pump Heel", category:"formal", price:129.99, oldPrice:159.99, image:"https://images.unsplash.com/photo-1543168256-418811576931?w=400", rating:4.4, reviews:68, badge:"Sale", color:"Nude", material:"Satin", sizes:"5-11", gender:"Women" },
    { id:15, name:"Stiletto Heel", category:"formal", price:159.99, oldPrice:null, image:"https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?w=400", rating:4.3, reviews:45, badge:null, color:"Red", material:"Patent Leather", sizes:"5-10", gender:"Women" },
    { id:16, name:"Block Heel Pump", category:"formal", price:109.99, oldPrice:null, image:"https://images.unsplash.com/photo-1581101767113-1677fc2beaa8?w=400", rating:4.5, reviews:34, badge:"New", color:"Black Suede", material:"Suede", sizes:"5-11", gender:"Women" },
    { id:17, name:"Derby Shoe", category:"formal", price:139.99, oldPrice:169.99, image:"https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=400", rating:4.4, reviews:81, badge:"Sale", color:"Cognac", material:"Leather", sizes:"7-13", gender:"Men" },
    { id:18, name:"Evening Dress Sandal", category:"formal", price:179.99, oldPrice:null, image:"https://images.unsplash.com/photo-1596704017254-9b121068fb31?w=400", rating:4.6, reviews:29, badge:"New", color:"Gold", material:"Metallic Leather", sizes:"5-10", gender:"Women" },

    // === BOOTS (9) ===
    { id:19, name:"TrailBlazer Boots", category:"boots", price:159.99, oldPrice:199.99, image:"https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=400", rating:4.7, reviews:156, badge:"Sale", color:"Brown", material:"Full Grain Leather", sizes:"7-14", gender:"Men" },
    { id:20, name:"Winter Hiker Pro", category:"boots", price:219.99, oldPrice:259.99, image:"https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=400", rating:4.7, reviews:134, badge:"Sale", color:"Black/Orange", material:"Gore-Tex", sizes:"7-14", gender:"Men" },
    { id:21, name:"Desert Trekker", category:"boots", price:139.99, oldPrice:169.99, image:"https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=400", rating:4.4, reviews:112, badge:"Sale", color:"Tan", material:"Suede", sizes:"7-13", gender:"Men" },
    { id:22, name:"Chelsea Boot", category:"boots", price:179.99, oldPrice:null, image:"https://images.unsplash.com/photo-1638247025967-b4e38f787b76?w=400", rating:4.6, reviews:89, badge:"New", color:"Black", material:"Elastic Leather", sizes:"7-13", gender:"Men" },
    { id:23, name:"Ankle Fashion Boot", category:"boots", price:149.99, oldPrice:189.99, image:"https://images.unsplash.com/photo-1603808033192-082d6919d3e1?w=400", rating:4.5, reviews:67, badge:"Sale", color:"Camel", material:"Suede", sizes:"5-11", gender:"Women" },
    { id:24, name:"Knee High Boot", category:"boots", price:229.99, oldPrice:null, image:"https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=400", rating:4.7, reviews:43, badge:null, color:"Black", material:"Stretch Leather", sizes:"5-11", gender:"Women" },
    { id:25, name:"Combat Boot", category:"boots", price:119.99, oldPrice:149.99, image:"https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=400", rating:4.3, reviews:178, badge:"Sale", color:"Olive", material:"Nylon & Leather", sizes:"6-13", gender:"Unisex" },
    { id:26, name:"Snow Boot Extreme", category:"boots", price:259.99, oldPrice:299.99, image:"https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=400", rating:4.8, reviews:92, badge:"Best Seller", color:"Gray/Blue", material:"Insulated Waterproof", sizes:"7-14", gender:"Men" },
    { id:27, name:"Western Boot", category:"boots", price:199.99, oldPrice:null, image:"https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=400", rating:4.4, reviews:56, badge:"New", color:"Rust", material:"Exotic Leather", sizes:"7-13", gender:"Men" },

    // === SANDALS (9) ===
    { id:28, name:"Coastal Sandals", category:"sandals", price:49.99, oldPrice:null, image:"https://images.unsplash.com/photo-1603487742131-4160ec999306?w=400", rating:4.4, reviews:67, badge:null, color:"Brown", material:"Leather", sizes:"6-13", gender:"Unisex" },
    { id:29, name:"Beachcomber Slides", category:"sandals", price:34.99, oldPrice:null, image:"https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400", rating:4.3, reviews:45, badge:null, color:"Black/White", material:"EVA Foam", sizes:"6-14", gender:"Unisex" },
    { id:30, name:"Aqua Sport Sandals", category:"sandals", price:44.99, oldPrice:59.99, image:"https://images.unsplash.com/photo-1603487742131-4160ec999306?w=400", rating:4.2, reviews:58, badge:"Sale", color:"Blue/Teal", material:"Quick-Dry Mesh", sizes:"6-13", gender:"Men" },
    { id:31, name:"Gladiator Sandals", category:"sandals", price:59.99, oldPrice:79.99, image:"https://images.unsplash.com/photo-1603487742131-4160ec999306?w=400", rating:4.1, reviews:34, badge:"Sale", color:"Tan", material:"Leather Straps", sizes:"5-11", gender:"Women" },
    { id:32, name:"Espadrille Wedge", category:"sandals", price:69.99, oldPrice:null, image:"https://images.unsplash.com/photo-1603487742131-4160ec999306?w=400", rating:4.5, reviews:28, badge:"New", color:"Natural", material:"Jute & Canvas", sizes:"5-11", gender:"Women" },
    { id:33, name:"Sport Slide", category:"sandals", price:39.99, oldPrice:49.99, image:"https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400", rating:4.0, reviews:112, badge:"Sale", color:"Black", material:"Rubber", sizes:"6-14", gender:"Men" },
    { id:34, name:"Platform Sandal", category:"sandals", price:79.99, oldPrice:null, image:"https://images.unsplash.com/photo-1603487742131-4160ec999306?w=400", rating:4.4, reviews:39, badge:null, color:"White", material:"Synthetic", sizes:"5-11", gender:"Women" },
    { id:35, name:"Hiking Sandal", category:"sandals", price:89.99, oldPrice:109.99, image:"https://images.unsplash.com/photo-1603487742131-4160ec999306?w=400", rating:4.3, reviews:67, badge:"Sale", color:"Gray/Green", material:"Nylon & Rubber", sizes:"7-13", gender:"Men" },
    { id:36, name:"Pool Slide Premium", category:"sandals", price:29.99, oldPrice:null, image:"https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400", rating:4.1, reviews:89, badge:null, color:"Navy/White", material:"Memory Foam", sizes:"6-14", gender:"Unisex" }
];

const productImages = [
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
    "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400",
    "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400",
    "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=400",
    "https://images.unsplash.com/photo-1560343090-f0409e92791a?w=400",
    "https://images.unsplash.com/photo-1531315630201-bb15abeb1653?w=400"
];

// State
let cart = [];
let wishlist = [];
let compareList = [];
let recentlyViewed = [];
let currentFilter = 'all';
let currentSlide = 0;
let currentReview = 0;
let qvProductId = null;
let qvQuantity = 1;
let animationsEnabled = true;
let visibleProducts = 8;
const productsPerLoad = 4;

// DOM Shortcut
const $ = id => document.getElementById(id);

// =============================================
// 1. LOADING SCREEN
// =============================================
window.addEventListener('load', () => {
    setTimeout(() => {
        const loader = $('loader');
        loader.classList.remove('active');
        loader.style.display = 'none';
        document.body.style.overflow = '';
        initTypingEffect();
        initLiveNotifications();
    }, 2000);
});

// =============================================
// 2. TYPING EFFECT
// =============================================
function initTypingEffect() {
    const h1 = document.querySelector('.slide.active .hero-content h1');
    if (h1) {
        const text = h1.textContent;
        h1.textContent = '';
        h1.classList.add('typing-text');
        h1.style.maxWidth = '600px';
        h1.textContent = text;
    }
}

// =============================================
// 3. SCROLL REVEAL (Optimized with single observer)
// =============================================
let revealObserver = null;
function initScrollReveal() {
    if (revealObserver) revealObserver.disconnect();
    const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
    if (!els.length) return;
    revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); revealObserver.unobserve(e.target); } });
    }, { threshold: 0.15 });
    els.forEach(el => revealObserver.observe(el));
}

// =============================================
// 4. MOUSE FOLLOWER
// =============================================
function initMouseFollower() {
    const mf = $('mouseFollower');
    if (!mf || window.innerWidth < 768) return;
    document.addEventListener('mousemove', (e) => {
        mf.style.left = e.clientX + 'px';
        mf.style.top = e.clientY + 'px';
    });
    document.querySelectorAll('a, button, .product-card, .category-card').forEach(el => {
        el.addEventListener('mouseenter', () => mf.classList.add('hover'));
        el.addEventListener('mouseleave', () => mf.classList.remove('hover'));
    });
}

// =============================================
// 5. PARTICLES
// =============================================
function initParticles() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    const container = document.createElement('div');
    container.classList.add('particle-container');
    hero.appendChild(container);
    for (let i = 0; i < 30; i++) {
        const p = document.createElement('div');
        p.classList.add('particle');
        const size = Math.random() * 8 + 3;
        p.style.cssText = `left:${Math.random()*100}%;width:${size}px;height:${size}px;animation-duration:${Math.random()*10+8}s;animation-delay:${Math.random()*10}s;opacity:${Math.random()*0.5+0.2}`;
        container.appendChild(p);
    }
}

// =============================================
// 6. COUNTDOWN TIMER
// =============================================
function initCountdown() {
    const hours = $('cdHours'), minutes = $('cdMinutes'), seconds = $('cdSeconds');
    if (!hours) return;
    let h = 23, m = 59, s = 59;
    setInterval(() => {
        s--; if (s < 0) { s = 59; m--; } if (m < 0) { m = 59; h--; } if (h < 0) h = 23;
        hours.textContent = String(h).padStart(2,'0');
        minutes.textContent = String(m).padStart(2,'0');
        seconds.textContent = String(s).padStart(2,'0');
    }, 1000);
}

// =============================================
// 7. LIVE CLOCK
// =============================================
function initLiveClock() {
    const clock = $('liveClock');
    if (!clock) return;
    function update() {
        const now = new Date();
        clock.textContent = now.toLocaleTimeString('en-US',{hour12:false,hour:'2-digit',minute:'2-digit',second:'2-digit'}) + ' • ' + now.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'});
    }
    update();
    setInterval(update, 1000);
}

// =============================================
// 8. LIVE NOTIFICATIONS (Fake Social Proof)
// =============================================
function initLiveNotifications() {
    const notif = $('liveNotification');
    const img = $('liveNotifImg');
    const msg = $('liveNotifMsg');
    const time = $('liveNotifTime');
    const close = $('liveNotifClose');
    if (!notif) return;

    const names = ['Sarah J.', 'Mike C.', 'Emma R.', 'David P.', 'Lisa T.', 'Alex K.', 'John D.', 'Anna M.'];
    const actions = ['just purchased', 'added to cart', 'is loving', 'reviewed', 'bought'];

    function showRandomNotif() {
        const p = products[Math.floor(Math.random() * products.length)];
        const name = names[Math.floor(Math.random() * names.length)];
        const action = actions[Math.floor(Math.random() * actions.length)];
        img.src = p.image;
        msg.textContent = `${name} ${action} ${p.name}`;
        time.textContent = 'Just now';
        notif.classList.add('show');
        setTimeout(() => notif.classList.remove('show'), 5000);
    }

    close.addEventListener('click', () => notif.classList.remove('show'));

    // Show first notification after 5s, then every 15-25s
    setTimeout(showRandomNotif, 5000);
    setInterval(showRandomNotif, 15000 + Math.random() * 10000);
}

// =============================================
// 9. SHIPPING PROGRESS
// =============================================
function updateShippingProgress() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const threshold = 50;
    const msg = $('shippingMsg');
    const fill = $('progressFill');
    if (!msg || !fill) return;
    if (total >= threshold) {
        msg.innerHTML = '<i class="fas fa-check" style="color:#2ecc71"></i> You\'ve earned <strong>FREE Shipping</strong>!';
        fill.style.width = '100%';
        fill.style.background = 'linear-gradient(90deg,#2ecc71,#27ae60)';
    } else {
        const needed = (threshold - total).toFixed(2);
        const percent = (total / threshold) * 100;
        msg.innerHTML = `Add <strong>$${needed}</strong> more for <strong>FREE Shipping</strong>!`;
        fill.style.width = Math.min(percent, 100) + '%';
    }
}

// =============================================
// 10. SCROLL TO TOP (Throttled)
// =============================================
const scrollTop = $('scrollTop');
let scrollRAF = false;
window.addEventListener('scroll', () => {
    if (!scrollRAF) {
        scrollRAF = true;
        requestAnimationFrame(() => {
            scrollTop.classList.toggle('visible', window.scrollY > 500);
            scrollRAF = false;
        });
    }
});
scrollTop.addEventListener('click', () => window.scrollTo({ top:0, behavior:'smooth' }));

// =============================================
// 11. THEME CUSTOMIZER
// =============================================
function initThemeCustomizer() {
    const toggle = $('themeToggleBtn');
    const panel = $('themePanel');
    const darkToggle = $('darkModeToggle');
    const animToggle = $('animationsToggle');
    const presets = document.querySelectorAll('.color-preset');
    const fontBtns = document.querySelectorAll('.font-btn');

    toggle.addEventListener('click', () => panel.classList.toggle('active'));

    // Dark Mode
    darkToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        darkToggle.innerHTML = document.body.classList.contains('dark-mode') ? '<i class="fas fa-sun"></i> Light Mode' : '<i class="fas fa-moon"></i> Dark Mode';
        localStorage.setItem('solestyle-dark', document.body.classList.contains('dark-mode'));
    });

    // Load saved dark mode
    if (localStorage.getItem('solestyle-dark') === 'true') {
        document.body.classList.add('dark-mode');
        darkToggle.innerHTML = '<i class="fas fa-sun"></i> Light Mode';
    }

    // Color Presets
    presets.forEach(btn => {
        btn.addEventListener('click', () => {
            presets.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const color = btn.dataset.color;
            document.documentElement.style.setProperty('--primary', color);
            localStorage.setItem('solestyle-primary', color);
        });
    });

    // Load saved color
    const savedColor = localStorage.getItem('solestyle-primary');
    if (savedColor) {
        document.documentElement.style.setProperty('--primary', savedColor);
        presets.forEach(b => {
            b.classList.toggle('active', b.dataset.color === savedColor);
        });
    }

    // Font Size
    fontBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            fontBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const size = btn.dataset.size;
            const sizes = { small: '14px', medium: '16px', large: '18px' };
            document.body.style.fontSize = sizes[size] || '16px';
            localStorage.setItem('solestyle-font', size);
        });
    });

    // Load saved font
    const savedFont = localStorage.getItem('solestyle-font');
    if (savedFont) {
        fontBtns.forEach(b => {
            b.classList.toggle('active', b.dataset.size === savedFont);
        });
        const sizes = { small: '14px', medium: '16px', large: '18px' };
        document.body.style.fontSize = sizes[savedFont] || '16px';
    }

    // Animations Toggle
    animToggle.addEventListener('change', () => {
        animationsEnabled = animToggle.checked;
        document.querySelectorAll('.reveal, .reveal-scale, .fade-in, .slide-up, .float-anim').forEach(el => {
            el.style.animationPlayState = animationsEnabled ? 'running' : 'paused';
            el.style.transition = animationsEnabled ? '' : 'none';
        });
    });

    // Close panel on click outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.theme-customizer')) panel.classList.remove('active');
    });
}

// =============================================
// 12. PRODUCT RENDERING
// =============================================
function renderProducts(filter = currentFilter, sort = 'default', maxPrice = 300) {
    let filtered = filter === 'all' ? [...products] : products.filter(p => p.category === filter);
    filtered = filtered.filter(p => p.price <= maxPrice);

    switch (sort) {
        case 'price-asc': filtered.sort((a,b) => a.price - b.price); break;
        case 'price-desc': filtered.sort((a,b) => b.price - a.price); break;
        case 'rating': filtered.sort((a,b) => b.rating - a.rating); break;
        case 'name': filtered.sort((a,b) => a.name.localeCompare(b.name)); break;
    }

    const grid = $('productGrid');
    const loadMore = $('loadMoreBtn');
    const showCount = Math.min(visibleProducts, filtered.length);

    grid.innerHTML = filtered.slice(0, showCount).map((p, i) => `
        <div class="product-card reveal-scale" data-id="${p.id}" style="transition-delay:${i*0.05}s">
            <div class="product-image" onclick="openQuickView(${p.id})">
                <img src="${p.image}" alt="${p.name}">
                ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
                <div class="product-actions">
                    <button onclick="event.stopPropagation();addToCart(${p.id})" title="Add to Cart"><i class="fas fa-shopping-bag"></i></button>
                    <button onclick="event.stopPropagation();toggleWishlist(${p.id})" title="Wishlist" class="product-wishlist-btn ${wishlist.includes(p.id)?'wished':''}"><i class="fas fa-heart"></i></button>
                    <button onclick="event.stopPropagation();addToCompare(${p.id})" title="Compare" class="${compareList.includes(p.id)?'wished':''}"><i class="fas fa-chart-bar"></i></button>
                    <button onclick="event.stopPropagation();openQuickView(${p.id})" title="Quick View"><i class="fas fa-eye"></i></button>
                </div>
            </div>
            <div class="product-info">
                <p class="product-category">${p.category}</p>
                <h3>${p.name}</h3>
                <div class="product-rating">${generateStars(p.rating)}<span>(${p.reviews})</span></div>
                <div class="product-price">
                    <span class="current-price">$${p.price.toFixed(2)}</span>
                    ${p.oldPrice ? `<span class="old-price">$${p.oldPrice.toFixed(2)}</span>` : ''}
                </div>
                <button class="add-to-cart" onclick="addToCart(${p.id})"><i class="fas fa-shopping-bag"></i> Add to Cart</button>
            </div>
        </div>
    `).join('');

    // Load More button
    if (showCount < filtered.length) {
        loadMore.style.display = 'inline-flex';
        loadMore.innerHTML = `Load More (${filtered.length - showCount} left) <i class="fas fa-chevron-down"></i>`;
    } else {
        loadMore.style.display = 'none';
    }

    setTimeout(initScrollReveal, 100);
}

function generateStars(rating) {
    const f = Math.floor(rating), h = rating % 1 >= 0.5 ? 1 : 0, e = 5 - f - h;
    return '<i class="fas fa-star"></i>'.repeat(f) + (h ? '<i class="fas fa-star-half-alt"></i>' : '') + '<i class="far fa-star"></i>'.repeat(e);
}

// Load More
$('loadMoreBtn').addEventListener('click', () => {
    visibleProducts += productsPerLoad;
    renderProducts(currentFilter, $('sortSelect').value, parseInt($('priceRange').value));
});

// =============================================
// 13. FILTERS & SORT
// =============================================
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.filter;
        visibleProducts = 8;
        renderProducts(currentFilter, $('sortSelect').value, parseInt($('priceRange').value));
    });
});

window.filterProducts = function(category) {
    document.querySelectorAll('.filter-btn').forEach(b => {
        b.classList.remove('active');
        if (b.dataset.filter === category) b.classList.add('active');
    });
    currentFilter = category;
    visibleProducts = 8;
    renderProducts(category, $('sortSelect').value, parseInt($('priceRange').value));
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
};

$('sortSelect').addEventListener('change', () => {
    visibleProducts = 8;
    renderProducts(currentFilter, $('sortSelect').value, parseInt($('priceRange').value));
});

// Price Range Filter
$('priceRange').addEventListener('input', function() {
    $('priceRangeLabel').textContent = `$0 - $${this.value}`;
    visibleProducts = 8;
    renderProducts(currentFilter, $('sortSelect').value, parseInt(this.value));
});

// =============================================
// 14. QUICK VIEW WITH ZOOM
// =============================================
function openQuickView(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;
    qvProductId = id;
    qvQuantity = 1;
    $('qvQty').textContent = '1';

    // Recently viewed
    recentlyViewed = recentlyViewed.filter(r => r !== id);
    recentlyViewed.unshift(id);
    if (recentlyViewed.length > 5) recentlyViewed.pop();
    renderRecentlyViewed();

    $('qvImage').src = product.image;
    $('qvCategory').textContent = product.category;
    $('qvName').textContent = product.name;
    $('qvRating').innerHTML = generateStars(product.rating) + `<span>(${product.reviews})</span>`;
    $('qvPrice').innerHTML = `<span class="current-price">$${product.price.toFixed(2)}</span>${product.oldPrice ? `<span class="old-price">$${product.oldPrice.toFixed(2)}</span>` : ''}`;
    $('qvStock').innerHTML = '<i class="fas fa-check-circle"></i> In Stock';

    // Thumbnails
    $('qvThumbnails').innerHTML = productImages.map((img, i) => `<img src="${img}" class="${i===0?'active':''}" onclick="this.parentElement.querySelectorAll('img').forEach(el=>el.classList.remove('active'));this.classList.add('active');document.getElementById('qvImage').src=this.src">`).join('');

    // Sticky bar
    showStickyBar(product);

    $('quickViewModal').classList.add('active');
    document.body.style.overflow = 'hidden';

    // Init zoom
    setTimeout(initZoom, 300);
}

function closeQuickView() {
    $('quickViewModal').classList.remove('active');
    document.body.style.overflow = '';
    hideStickyBar();
}

$('quickViewClose').addEventListener('click', closeQuickView);
$('quickViewModal').addEventListener('click', (e) => { if (e.target === $('quickViewModal')) closeQuickView(); });

// QV Quantity
$('qvQtyMinus').addEventListener('click', () => { if (qvQuantity > 1) { qvQuantity--; $('qvQty').textContent = qvQuantity; } });
$('qvQtyPlus').addEventListener('click', () => { qvQuantity++; $('qvQty').textContent = qvQuantity; });

$('qvAddToCart').addEventListener('click', () => {
    if (qvProductId) {
        for (let i = 0; i < qvQuantity; i++) addToCart(qvProductId, true);
        closeQuickView();
    }
});

$('qvWishlistBtn').addEventListener('click', () => {
    if (qvProductId) { toggleWishlist(qvProductId); showToast(wishlist.includes(qvProductId) ? 'Added to wishlist! ❤️' : 'Removed from wishlist'); }
});

$('qvCompareBtn').addEventListener('click', () => {
    if (qvProductId) { addToCompare(qvProductId); closeQuickView(); }
});

$('qvShareBtn').addEventListener('click', () => {
    if (qvProductId) {
        const p = products.find(x => x.id === qvProductId);
        if (navigator.share) {
            navigator.share({ title: p.name, text: `Check out ${p.name} at SoleStyle!`, url: window.location.href });
        } else {
            navigator.clipboard.writeText(`Check out ${p.name} at SoleStyle! $${p.price}`);
            showToast('Link copied to clipboard!');
        }
    }
});

// Size & Color
document.querySelectorAll('.size-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    });
});
document.querySelectorAll('.color-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.color-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    });
});

// =============================================
// 15. IMAGE ZOOM
// =============================================
function initZoom() {
    const container = $('qvZoomContainer');
    const lens = $('qvZoomLens');
    const result = $('qvZoomResult');
    const img = $('qvImage');
    if (!container || !img) return;

    container.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const w = lens.offsetWidth / 2;
        const h = lens.offsetHeight / 2;

        let lx = x - w, ly = y - h;
        lx = Math.max(0, Math.min(lx, rect.width - lens.offsetWidth));
        ly = Math.max(0, Math.min(ly, rect.height - lens.offsetHeight));

        lens.style.left = lx + 'px';
        lens.style.top = ly + 'px';
        lens.style.display = 'block';
        result.style.display = 'block';

        const rx = (lx / (rect.width - lens.offsetWidth)) * (img.naturalWidth - result.offsetWidth);
        const ry = (ly / (rect.height - lens.offsetHeight)) * (img.naturalHeight - result.offsetHeight);
        result.style.backgroundImage = `url(${img.src})`;
        result.style.backgroundSize = `${img.naturalWidth * 2}px ${img.naturalHeight * 2}px`;
        result.style.backgroundPosition = `-${rx}px -${ry}px`;
    });

    container.addEventListener('mouseleave', () => {
        lens.style.display = 'none';
        result.style.display = 'none';
    });
}

// =============================================
// 16. STICKY CART BAR
// =============================================
function showStickyBar(product) {
    const bar = $('stickyCartBar');
    $('stickyCartImg').src = product.image;
    $('stickyCartName').textContent = product.name;
    $('stickyCartPrice').textContent = '$' + product.price.toFixed(2);
    $('stickyQty').textContent = '1';
    bar.classList.add('visible');
    window.stickyProduct = product;
    window.stickyQty = 1;
}

function hideStickyBar() {
    $('stickyCartBar').classList.remove('visible');
}

$('stickyQtyMinus').addEventListener('click', () => {
    if (window.stickyQty > 1) { window.stickyQty--; $('stickyQty').textContent = window.stickyQty; }
});
$('stickyQtyPlus').addEventListener('click', () => {
    window.stickyQty++; $('stickyQty').textContent = window.stickyQty;
});
$('stickyAddToCart').addEventListener('click', () => {
    if (window.stickyProduct) {
        for (let i = 0; i < window.stickyQty; i++) addToCart(window.stickyProduct.id, true);
        hideStickyBar();
        showToast(`${window.stickyProduct.name} added to cart!`);
    }
});

// =============================================
// 17. COMPARE
// =============================================
function addToCompare(id) {
    if (compareList.includes(id)) {
        compareList = compareList.filter(x => x !== id);
        showToast('Removed from compare');
    } else {
        if (compareList.length >= 3) { showToast('Maximum 3 products to compare!'); return; }
        compareList.push(id);
        showToast('Added to compare');
    }
    $('compareCount').textContent = compareList.length;
    renderProducts(currentFilter, $('sortSelect').value, parseInt($('priceRange').value));
    renderCompare();
}

function renderCompare() {
    const grid = $('compareGrid');
    if (compareList.length === 0) {
        grid.innerHTML = '<div class="compare-placeholder">Select up to 3 products to compare</div>';
        return;
    }
    grid.innerHTML = compareList.map(id => {
        const p = products.find(x => x.id === id);
        if (!p) return '';
        return `<div class="compare-card">
            <img src="${p.image}" alt="${p.name}">
            <h4>${p.name}</h4>
            <div class="product-rating" style="justify-content:center">${generateStars(p.rating)}</div>
            <div class="product-price" style="justify-content:center"><span class="current-price">$${p.price.toFixed(2)}</span></div>
            <button class="add-to-cart" style="border-radius:8px;padding:8px;font-size:0.85rem" onclick="addToCart(${p.id})">Add to Cart</button>
            <button class="remove-compare" onclick="addToCompare(${p.id})">Remove</button>
        </div>`;
    }).join('');
}

$('compareNavBtn').addEventListener('click', () => {
    $('compareModal').classList.add('active');
    document.body.style.overflow = 'hidden';
    renderCompare();
});
$('compareClose').addEventListener('click', () => {
    $('compareModal').classList.remove('active');
    document.body.style.overflow = '';
});
$('compareModal').addEventListener('click', (e) => { if (e.target === $('compareModal')) { $('compareModal').classList.remove('active'); document.body.style.overflow = ''; } });

// =============================================
// 18. ORDER TRACKING
// =============================================
window.openTrackModal = function() {
    $('trackModal').classList.add('active');
    document.body.style.overflow = 'hidden';
};
$('trackClose').addEventListener('click', () => {
    $('trackModal').classList.remove('active');
    document.body.style.overflow = '';
    $('trackProgress').style.display = 'none';
});
$('trackModal').addEventListener('click', (e) => { if (e.target === $('trackModal')) { $('trackModal').classList.remove('active'); document.body.style.overflow = ''; } });

$('trackForm').addEventListener('submit', (e) => {
    e.preventDefault();
    $('trackProgress').style.display = 'block';
    showToast('Order found! Tracking your package...');
});

// =============================================
// 19. WISHLIST
// =============================================
function toggleWishlist(id) {
    const idx = wishlist.indexOf(id);
    if (idx > -1) { wishlist.splice(idx, 1); } else { wishlist.push(id); }
    $('wishlistCount').textContent = wishlist.length;
    renderProducts(currentFilter, $('sortSelect').value, parseInt($('priceRange').value));
}

$('wishlistBtn').addEventListener('click', () => {
    if (wishlist.length === 0) { showToast('Your wishlist is empty! ❤️'); return; }
    showToast(`Wishlist: ${wishlist.length} items saved ❤️`);
});

// =============================================
// 20. CART
// =============================================
let lastRemovedItem = null;

function addToCart(productId, silent = false) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    const existing = cart.find(item => item.id === productId);
    if (existing) existing.quantity += 1;
    else cart.push({ id: product.id, name: product.name, price: product.price, image: product.image, quantity: 1 });
    updateCart();
    if (!silent) showToast(`${product.name} added to cart!`);
}

function removeFromCart(productId) {
    lastRemovedItem = cart.find(item => item.id === productId);
    cart = cart.filter(item => item.id !== productId);
    updateCart();
    $('toastUndoMessage').textContent = `${lastRemovedItem.name} removed.`;
    $('toastUndo').classList.add('show');
    setTimeout(() => $('toastUndo').classList.remove('show'), 4000);
}

$('undoBtn').addEventListener('click', () => {
    if (lastRemovedItem) {
        const existing = cart.find(item => item.id === lastRemovedItem.id);
        if (existing) existing.quantity += lastRemovedItem.quantity;
        else cart.push({...lastRemovedItem});
        updateCart();
        showToast('Item restored!');
        $('toastUndo').classList.remove('show');
    }
});

function updateQuantity(productId, delta) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;
    item.quantity += delta;
    if (item.quantity <= 0) cart = cart.filter(i => i.id !== productId);
    updateCart();
}

function updateCart() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    $('cartCount').textContent = count;
    $('cartTotal').textContent = `$${total.toFixed(2)}`;
    $('cartItemCount').textContent = `(${count})`;
    renderCartItems();
    updateShippingProgress();
}

function renderCartItems() {
    const items = $('cartItems');
    if (cart.length === 0) {
        items.innerHTML = `<div class="cart-empty"><i class="fas fa-shopping-bag"></i><p>Your cart is empty</p></div>`;
        return;
    }
    items.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image"><img src="${item.image}" alt="${item.name}"></div>
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p class="cart-item-price">$${item.price.toFixed(2)}</p>
                <div class="cart-item-quantity">
                    <button onclick="updateQuantity(${item.id}, -1)"><i class="fas fa-minus"></i></button>
                    <span>${item.quantity}</span>
                    <button onclick="updateQuantity(${item.id}, 1)"><i class="fas fa-plus"></i></button>
                </div>
            </div>
            <button class="cart-item-remove" onclick="removeFromCart(${item.id})"><i class="fas fa-trash-alt"></i></button>
        </div>
    `).join('');
}

// Cart Sidebar
function openCart() { $('cartSidebar').classList.add('active'); $('cartOverlay').classList.add('active'); document.body.style.overflow = 'hidden'; }
function closeCart() { $('cartSidebar').classList.remove('active'); $('cartOverlay').classList.remove('active'); document.body.style.overflow = ''; }
$('cartBtn').addEventListener('click', openCart);
$('cartClose').addEventListener('click', closeCart);
$('cartOverlay').addEventListener('click', closeCart);
$('continueShopping').addEventListener('click', closeCart);

$('checkoutBtn').addEventListener('click', () => {
    if (cart.length === 0) { showToast('Your cart is empty!'); return; }
    showToast('🎉 Order placed successfully! Thank you for your purchase.');
    launchConfetti();
    cart = []; updateCart(); closeCart();
});

// =============================================
// 21. CONFETTI
// =============================================
function launchConfetti() {
    const canvas = $('confettiCanvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#6c5ce7','#fd79a8','#00cec9','#ffd700','#2ecc71','#e74c3c','#3498db'];
    const particles = [];

    for (let i = 0; i < 150; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: -20,
            w: Math.random() * 10 + 5,
            h: Math.random() * 6 + 3,
            color: colors[Math.floor(Math.random() * colors.length)],
            speed: Math.random() * 3 + 2,
            rot: Math.random() * 360,
            rotSpeed: Math.random() * 10 - 5
        });
    }

    let frame = 0;
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.y += p.speed;
            p.rot += p.rotSpeed;
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot * Math.PI / 180);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.w/2, -p.h/2, p.w, p.h);
            ctx.restore();
        });
        frame++;
        if (frame < 200) requestAnimationFrame(animate);
        else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    animate();
}

// =============================================
// 22. MOBILE MENU
// =============================================
$('menuToggle').addEventListener('click', () => {
    $('navMenu').classList.toggle('active');
    const icon = $('menuToggle').querySelector('i');
    icon.classList.toggle('fa-bars');
    icon.classList.toggle('fa-times');
});
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        $('navMenu').classList.remove('active');
        $('menuToggle').querySelector('i').classList.remove('fa-times');
        $('menuToggle').querySelector('i').classList.add('fa-bars');
    });
});

// =============================================
// 23. SEARCH WITH VOICE
// =============================================
$('searchToggle').addEventListener('click', () => {
    $('searchBar').classList.toggle('active');
    if ($('searchBar').classList.contains('active')) $('searchInput').focus();
});
$('searchClose').addEventListener('click', () => {
    $('searchBar').classList.remove('active');
    $('searchInput').value = '';
    $('searchSuggestions').classList.remove('active');
    visibleProducts = 8;
    renderProducts();
});

$('searchInput').addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase().trim();
    if (term.length < 1) {
        $('searchSuggestions').classList.remove('active');
        if (term === '') { visibleProducts = 8; renderProducts(currentFilter, $('sortSelect').value, parseInt($('priceRange').value)); }
        return;
    }

    const matches = products.filter(p => p.name.toLowerCase().includes(term) || p.category.toLowerCase().includes(term));
    
    if (matches.length > 0) {
        $('searchSuggestions').innerHTML = matches.slice(0, 5).map(p => `
            <div class="search-suggestion" onclick="selectSearchSuggestion(${p.id})">
                <img src="${p.image}" alt="${p.name}">
                <div><h4>${p.name}</h4><span>$${p.price.toFixed(2)}</span></div>
                <small style="color:var(--dark-light)">${p.category}</small>
            </div>
        `).join('');
        $('searchSuggestions').classList.add('active');
    } else {
        $('searchSuggestions').innerHTML = `<div style="padding:20px;text-align:center;color:var(--dark-light)">No products found for "<strong>${term}</strong>"</div>`;
        $('searchSuggestions').classList.add('active');
    }

    // Render filtered grid
    $('productGrid').innerHTML = matches.map(p => `
        <div class="product-card reveal-scale" data-id="${p.id}">
            <div class="product-image" onclick="openQuickView(${p.id})">
                <img src="${p.image}" alt="${p.name}">
                ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
                <div class="product-actions">
                    <button onclick="event.stopPropagation();addToCart(${p.id})"><i class="fas fa-shopping-bag"></i></button>
                    <button onclick="event.stopPropagation();toggleWishlist(${p.id})" class="product-wishlist-btn ${wishlist.includes(p.id)?'wished':''}"><i class="fas fa-heart"></i></button>
                    <button onclick="event.stopPropagation();openQuickView(${p.id})"><i class="fas fa-eye"></i></button>
                </div>
            </div>
            <div class="product-info">
                <p class="product-category">${p.category}</p>
                <h3>${p.name}</h3>
                <div class="product-rating">${generateStars(p.rating)}<span>(${p.reviews})</span></div>
                <div class="product-price"><span class="current-price">$${p.price.toFixed(2)}</span>${p.oldPrice ? `<span class="old-price">$${p.oldPrice.toFixed(2)}</span>` : ''}</div>
                <button class="add-to-cart" onclick="addToCart(${p.id})"><i class="fas fa-shopping-bag"></i> Add to Cart</button>
            </div>
        </div>
    `).join('');
    $('loadMoreBtn').style.display = 'none';
});

window.selectSearchSuggestion = function(id) {
    $('searchInput').value = '';
    $('searchSuggestions').classList.remove('active');
    $('searchBar').classList.remove('active');
    openQuickView(id);
};

document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-wrapper')) $('searchSuggestions').classList.remove('active');
});

// Voice Search
$('voiceSearchBtn').addEventListener('click', function() {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
        showToast('Voice search not supported in this browser');
        return;
    }
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    this.classList.add('listening');
    this.innerHTML = '<i class="fas fa-microphone-alt"></i>';

    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        $('searchInput').value = transcript;
        $('searchInput').dispatchEvent(new Event('input'));
        this.classList.remove('listening');
        this.innerHTML = '<i class="fas fa-microphone"></i>';
    };

    recognition.onerror = () => {
        this.classList.remove('listening');
        this.innerHTML = '<i class="fas fa-microphone"></i>';
        showToast('Voice search failed. Try again.');
    };

    recognition.start();
});

// =============================================
// 24. REVIEWS CAROUSEL
// =============================================
function initReviewsCarousel() {
    const track = $('reviewsTrack');
    const cards = track.querySelectorAll('.review-card');
    const dots = $('reviewDots');
    if (!cards.length) return;

    cards.forEach((_, i) => {
        const dot = document.createElement('span');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToReview(i));
        dots.appendChild(dot);
    });

    window.goToReview = function(index) {
        currentReview = Math.max(0, Math.min(index, cards.length - 1));
        track.style.transform = `translateX(-${currentReview * 100}%)`;
        dots.querySelectorAll('span').forEach((d, i) => d.classList.toggle('active', i === currentReview));
    };

    document.querySelector('.review-arrow.prev')?.addEventListener('click', () => goToReview(currentReview - 1));
    document.querySelector('.review-arrow.next')?.addEventListener('click', () => goToReview(currentReview + 1));
}

// =============================================
// 25. RECENTLY VIEWED
// =============================================
function renderRecentlyViewed() {
    const items = recentlyViewed.map(id => products.find(p => p.id === id)).filter(Boolean);
    const grid = $('recentlyGrid');
    if (items.length === 0) {
        grid.innerHTML = `<div class="recently-empty"><i class="fas fa-clock"></i><p>No recently viewed items</p></div>`;
        return;
    }
    grid.innerHTML = items.map(p => `
        <div class="recently-card" onclick="openQuickView(${p.id})">
            <img src="${p.image}" alt="${p.name}">
            <h4>${p.name}</h4>
            <span>$${p.price.toFixed(2)}</span>
        </div>
    `).join('');
}

// =============================================
// 26. HERO SLIDER
// =============================================
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.slider-dot');
const totalSlides = slides.length;

function goToSlide(index) {
    slides.forEach(s => s.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    currentSlide = (index + totalSlides) % totalSlides;
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');

    const h1 = slides[currentSlide].querySelector('h1');
    if (h1) {
        h1.classList.remove('typing-text');
        const text = h1.textContent;
        h1.textContent = '';
        void h1.offsetWidth;
        h1.textContent = text;
        h1.classList.add('typing-text');
    }
}

function nextSlide() { goToSlide(currentSlide + 1); }
function prevSlide() { goToSlide(currentSlide - 1); }

let slideInterval = setInterval(nextSlide, 5000);
dots.forEach((dot, index) => { dot.addEventListener('click', () => { goToSlide(index); resetInterval(); }); });
$('sliderNext').addEventListener('click', () => { nextSlide(); resetInterval(); });
$('sliderPrev').addEventListener('click', () => { prevSlide(); resetInterval(); });
function resetInterval() { clearInterval(slideInterval); slideInterval = setInterval(nextSlide, 5000); }

// =============================================
// 27. FLOATING CATEGORY ICONS
// =============================================
document.querySelectorAll('.category-icon').forEach((icon, i) => {
    icon.classList.add('float-anim');
    icon.style.animationDelay = `${i * 0.5}s`;
});

// =============================================
// 28. TOAST
// =============================================
let toastTimeout;
function showToast(message) {
    $('toastMessage').textContent = message;
    $('toast').classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => $('toast').classList.remove('show'), 3000);
}

// =============================================
// 29. FORMS
// =============================================
$('newsletterForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = e.target.querySelector('input[type="email"]');
    showToast(`✅ Subscribed with ${input.value}! Check your inbox.`);
    input.value = '';
});

$('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('📬 Message sent successfully! We\'ll get back to you within 24hrs.');
    e.target.reset();
});

// =============================================
// 30. ACTIVE NAV LINK
// =============================================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const top = section.offsetTop;
        if (scrollY >= top - 200) current = section.getAttribute('id');
    });
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) link.classList.add('active');
    });
});

// =============================================
// 31. PARALLAX
// =============================================
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    if (hero && window.scrollY < window.innerHeight) {
        hero.style.transform = `translateY(${window.scrollY * 0.3}px)`;
    }
});

// =============================================
// 32. ANIMATED COUNTERS
// =============================================
function initAnimatedCounters() {
    const counters = document.querySelectorAll('.counter-value');
    const obs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseFloat(entry.target.dataset.target);
                animateCounter(entry.target, target, target % 1 !== 0);
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    counters.forEach(c => obs.observe(c));
}

function animateCounter(el, target, isFloat) {
    const start = performance.now();
    const dur = 2000;
    function update(now) {
        const p = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        const current = target * eased;
        el.textContent = isFloat ? current.toFixed(1) : Math.round(current).toLocaleString();
        if (p < 1) requestAnimationFrame(update);
        else el.textContent = isFloat ? target.toFixed(1) : Math.round(target).toLocaleString();
    }
    requestAnimationFrame(update);
}

// =============================================
// INIT
// =============================================
renderProducts();
updateCart();
initScrollReveal();
initAnimatedCounters();
initMouseFollower();
initParticles();
initCountdown();
initLiveClock();
initReviewsCarousel();
initThemeCustomizer();
renderRecentlyViewed();

console.log('🔥 SoleStyle - Premium Footwear Store v3.0');
console.log('Interactive features: Quick View with Zoom, Voice Search, Theme Customizer, Dark Mode, Product Comparison, Order Tracking, Live Notifications, Confetti, Sticky Cart Bar, Price Filter, Load More, Share, Wishlist, Undo Cart, Recently Viewed, Reviews Carousel, Countdown, Live Clock, Particles, Parallax, Mouse Follower, Typing Effect, Scroll Reveal, Floating Icons, Gradient Animation, Pulse, Loading Screen');