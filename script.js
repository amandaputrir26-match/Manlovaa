// Cart Data Initialization
let cart = JSON.parse(localStorage.getItem('manlova_cart')) || [];

// Product Data
const productsData = {
    chocolate: {
        title: 'Chocolate Dream Cake',
        price: 'Rp 350.000',
        image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&h=800&fit=crop',
        description: 'Kue coklat premium dengan lapisan ganache Belgian yang kaya dan lembut. Dibuat dengan coklat pilihan berkualitas tinggi dan butter premium. Setiap gigitan memberikan sensasi coklat yang meleleh di lidah dengan tekstur yang sempurna.',
        ingredients: [
            'Coklat Belgian Premium 70%',
            'Butter Anchor New Zealand',
            'Tepung Protein Tinggi',
            'Telur Organik',
            'Gula Pasir Premium',
            'Vanilla Ekstrak Murni'
        ],
        sizes: [
            { name: '15cm', price: 'Rp 350.000' },
            { name: '20cm', price: 'Rp 550.000' },
            { name: '25cm', price: 'Rp 750.000' }
        ]
    },
    strawberry: {
        title: 'Strawberry Delight',
        price: 'Rp 320.000',
        image: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=800&h=800&fit=crop',
        description: 'Kue strawberry segar dengan krim susu lembut yang manis. Menggunakan strawberry segar pilihan dan krim chantilly yang dikocok sempurna. Kombinasi yang sempurna antara kesegaran buah dan kelembutan krim.',
        ingredients: [
            'Strawberry Segar Pilihan',
            'Whipping Cream Elle & Vire',
            'Sponge Cake Lembut',
            'Gula Halus',
            'Selai Strawberry Homemade',
            'Vanilla Ekstrak'
        ],
        sizes: [
            { name: '15cm', price: 'Rp 320.000' },
            { name: '20cm', price: 'Rp 520.000' },
            { name: '25cm', price: 'Rp 720.000' }
        ]
    },
    cupcakes: {
        title: 'Premium Cupcakes',
        price: 'Rp 180.000',
        image: 'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?w=800&h=800&fit=crop',
        description: 'Set 6 cupcakes premium dengan berbagai rasa pilihan. Setiap cupcake dibuat dengan resep rahasia kami dan dihias dengan buttercream Swiss meringue yang lembut. Cocok untuk berbagai acara atau sebagai hadiah spesial.',
        ingredients: [
            'Tepung Protein Sedang Premium',
            'Butter Premium',
            'Telur Omega-3',
            'Buttercream Swiss Meringue',
            'Berbagai Varian Topping',
            'Food Coloring Natural'
        ],
        sizes: [
            { name: '6 pcs', price: 'Rp 180.000' },
            { name: '12 pcs', price: 'Rp 350.000' },
            { name: '24 pcs', price: 'Rp 680.000' }
        ]
    },
    redvelvet: {
        title: 'Red Velvet Classic',
        price: 'Rp 380.000',
        image: 'https://images.unsplash.com/photo-1616031037011-087000171abe?w=800&h=800&fit=crop',
        description: 'Kue red velvet klasik dengan cream cheese frosting yang creamy. Tekstur yang lembut seperti beludru dengan rasa yang khas. Dilapisi dengan cream cheese frosting yang tidak terlalu manis, menciptakan keseimbangan rasa yang sempurna.',
        ingredients: [
            'Cocoa Powder Premium',
            'Buttermilk Fresh',
            'Cream Cheese Philadelphia',
            'Red Food Coloring Natural',
            'Vanilla Ekstrak Madagascar',
            'Butter Unsalted'
        ],
        sizes: [
            { name: '15cm', price: 'Rp 380.000' },
            { name: '20cm', price: 'Rp 580.000' },
            { name: '25cm', price: 'Rp 780.000' }
        ]
    },
    macarons: {
        title: 'French Macarons',
        price: 'Rp 220.000',
        image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800&h=800&fit=crop',
        description: 'Box berisi 12 macaron khas Perancis dengan berbagai rasa pilihan. Dibuat dengan teknik tradisional Prancis, menghasilkan cangkang yang renyah di luar namun lembut di dalam. Setiap gigitan adalah pengalaman rasa yang istimewa.',
        ingredients: [
            'Almond Flour Import',
            'Gula Halus Ultra Fine',
            'Putih Telur Fresh',
            'Berbagai Ganache Premium',
            'Food Coloring Premium',
            'Essens Natural'
        ],
        sizes: [
            { name: '12 pcs', price: 'Rp 220.000' },
            { name: '24 pcs', price: 'Rp 420.000' },
            { name: '36 pcs', price: 'Rp 600.000' }
        ]
    },
    tiramisu: {
        title: 'Tiramisu Supreme',
        price: 'Rp 390.000',
        image: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=800&h=800&fit=crop',
        description: 'Tiramisu Italia autentik dengan mascarpone premium. Dibuat dengan espresso pilihan dan lady fingers berkualitas tinggi. Dibalut dengan cocoa powder premium, menciptakan dessert klasik yang sempurna untuk pecinta kopi.',
        ingredients: [
            'Mascarpone Cheese Italy',
            'Espresso Arabica Premium',
            'Lady Fingers Savoiardi',
            'Cocoa Powder Van Houten',
            'Marsala Wine',
            'Kuning Telur Organik'
        ],
        sizes: [
            { name: 'Small', price: 'Rp 390.000' },
            { name: 'Medium', price: 'Rp 590.000' },
            { name: 'Large', price: 'Rp 790.000' }
        ]
    }
};

// Feature Data
const featuresData = {
    premium: {
        title: 'Bahan Premium Berkualitas Tinggi',
        description: 'Kami hanya menggunakan bahan-bahan terbaik dari berbagai belahan dunia. Setiap bahan dipilih dengan cermat untuk memastikan kualitas dan cita rasa yang konsisten. Dari tepung protein tinggi, butter premium, hingga coklat Belgian, semua bahan kami adalah yang terbaik di kelasnya.',
        images: [
            'https://images.unsplash.com/photo-1595855759920-86582396756a?w=400&h=300&fit=crop',
            'https://images.unsplash.com/photo-1607920591413-4ec007e70023?w=400&h=300&fit=crop',
            'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=400&h=300&fit=crop'
        ],
        highlights: [
            'Butter Premium dari New Zealand',
            'Coklat Belgian 70% Kakao',
            'Tepung Protein Tinggi Import',
            'Telur Organik Fresh',
            'Vanilla Ekstrak Murni Madagascar',
            'Buah-buahan Segar Pilihan'
        ]
    },
    chef: {
        title: 'Chef Profesional Berpengalaman',
        description: 'Tim chef kami terdiri dari pastry chef bersertifikat internasional dengan pengalaman lebih dari 15 tahun. Mereka telah mengikuti berbagai pelatihan di Eropa dan terus berinovasi untuk menciptakan kue-kue terbaik. Setiap chef memiliki keahlian khusus dan dedikasi tinggi untuk menghasilkan produk berkualitas.',
        images: [
            'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=400&h=300&fit=crop',
            'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400&h=300&fit=crop',
            'https://images.unsplash.com/photo-1574966740133-84e003e6b9b1?w=400&h=300&fit=crop'
        ],
        highlights: [
            'Sertifikasi Pastry Chef Internasional',
            'Pengalaman 15+ Tahun di Industri',
            'Pelatihan di Le Cordon Bleu Paris',
            'Spesialisasi French & Italian Pastry',
            'Pemenang Berbagai Kompetisi Pastry',
            'Komitmen terhadap Kualitas Premium'
        ]
    },
    love: {
        title: 'Dibuat dengan Cinta & Perhatian',
        description: 'Setiap kue yang kami buat adalah hasil dari dedikasi dan cinta kami terhadap seni pastry. Kami percaya bahwa kue bukan hanya soal rasa, tetapi juga tentang emosi dan kenangan yang diciptakan. Setiap detail, dari pemilihan bahan hingga dekorasi akhir, dilakukan dengan penuh perhatian dan kasih sayang.',
        images: [
            'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=400&h=300&fit=crop',
            'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=400&h=300&fit=crop',
            'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&h=300&fit=crop'
        ],
        highlights: [
            'Proses Pembuatan Handmade',
            'Quality Control Ketat di Setiap Tahap',
            'Packaging Cantik & Higienis',
            'Resep Rahasia Turun Temurun',
            'Customisasi Sesuai Keinginan',
            'Garansi Kepuasan Pelanggan'
        ]
    }
};

// Login Modal Functions
function openLoginModal() {
    document.getElementById('loginModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLoginModal() {
    document.getElementById('loginModal').classList.remove('active');
    document.body.style.overflow = 'auto';
}

function showRegisterModal() {
    closeLoginModal();
    document.getElementById('registerModal').classList.add('active');
}

function closeRegisterModal() {
    document.getElementById('registerModal').classList.remove('active');
    document.body.style.overflow = 'auto';
}

function showLoginModal() {
    closeRegisterModal();
    openLoginModal();
}

// Login Form Handler (Static Version)
document.getElementById('loginForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    const users = JSON.parse(localStorage.getItem('manlova_users')) || [];
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        localStorage.setItem('manlova_is_logged_in', 'true');
        localStorage.setItem('manlova_user', JSON.stringify(user));
        alert('Login berhasil! Selamat datang, ' + user.name);
        closeLoginModal();
        updateNavbarAfterLogin();
    } else {
        alert('Email atau password salah!');
    }
});

function updateNavbarAfterLogin() {
    const loginBtn = document.querySelector('.btn-login');
    if (loginBtn) {
        loginBtn.textContent = 'Logout';
        loginBtn.onclick = function (e) {
            e.preventDefault();
            if (confirm('Apakah Anda yakin ingin logout?')) {
                localStorage.removeItem('manlova_is_logged_in');
                localStorage.removeItem('manlova_user_email');
                window.location.href = 'login.html';
            }
        };
    }
}

// Check initial state
if (localStorage.getItem('manlova_is_logged_in') === 'true') {
    updateNavbarAfterLogin();
}

// Register Form Handler (Static Version)
document.getElementById('registerForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;
    const confirmPassword = document.getElementById('regConfirmPassword').value;

    if (password !== confirmPassword) {
        alert('Password dan konfirmasi password tidak sama!');
        return;
    }

    let users = JSON.parse(localStorage.getItem('manlova_users')) || [];

    // Cek apakah email sudah terdaftar
    if (users.find(u => u.email === email)) {
        alert('Email sudah terdaftar!');
        return;
    }

    const newUser = {
        id: Date.now(),
        name: name,
        email: email,
        password: password
    };

    users.push(newUser);
    localStorage.setItem('manlova_users', JSON.stringify(users));

    alert('Pendaftaran berhasil! Silakan login dengan akun Anda.');
    closeRegisterModal();
    openLoginModal();
});

// Product Detail Modal Functions
function openProductDetail(productId) {
    const product = productsData[productId];
    const modal = document.getElementById('productModal');

    document.getElementById('productModalTitle').textContent = product.title;
    document.getElementById('productModalImage').src = product.image;
    document.getElementById('productModalPrice').textContent = product.price;
    document.getElementById('productModalDescription').textContent = product.description;

    // Ingredients
    const ingredientsList = document.getElementById('productModalIngredients');
    ingredientsList.innerHTML = '';
    product.ingredients.forEach(ingredient => {
        const li = document.createElement('li');
        li.textContent = ingredient;
        ingredientsList.appendChild(li);
    });

    // Sizes
    const sizesContainer = document.getElementById('productModalSizes');
    sizesContainer.innerHTML = '';
    product.sizes.forEach((size, index) => {
        const sizeDiv = document.createElement('div');
        sizeDiv.className = 'size-option' + (index === 0 ? ' active' : '');
        sizeDiv.innerHTML = `<strong>${size.name}</strong><br>${size.price}`;
        sizeDiv.onclick = function () {
            document.querySelectorAll('.size-option').forEach(s => s.classList.remove('active'));
            this.classList.add('active');
            document.getElementById('productModalPrice').textContent = size.price;
        };
        sizesContainer.appendChild(sizeDiv);
    });

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeProductModal() {
    document.getElementById('productModal').classList.remove('active');
    document.body.style.overflow = 'auto';
}

function changeQty(amount) {
    const qtyInput = document.getElementById('productQty');
    let newVal = parseInt(qtyInput.value) + amount;
    if (newVal < 1) newVal = 1;
    qtyInput.value = newVal;
}

function orderProduct() {
    const productTitle = document.getElementById('productModalTitle').textContent;
    const selectedSizeElement = document.querySelector('.size-option.active');
    const selectedSizeText = selectedSizeElement.querySelector('strong').textContent;
    const priceText = document.getElementById('productModalPrice').textContent;
    const imageSrc = document.getElementById('productModalImage').src;

    // Tambahkan produk langsung ke keranjang dan buka checkout
    const cartItem = {
        id: Date.now(),
        title: productTitle,
        size: selectedSizeText,
        price: priceText,
        numericPrice: parseInt(priceText.replace(/[^0-9]/g, '')),
        image: imageSrc
    };

    cart.push(cartItem);
    saveCart();

    closeProductModal();
    window.location.href = 'checkout.html';
}

function addToCart() {
    const productTitle = document.getElementById('productModalTitle').textContent;
    const selectedSizeElement = document.querySelector('.size-option.active');
    const selectedSizeText = selectedSizeElement.querySelector('strong').textContent;
    const priceText = document.getElementById('productModalPrice').textContent;
    const imageSrc = document.getElementById('productModalImage').src;
    const qty = parseInt(document.getElementById('productQty').value);

    const cartItem = {
        id: Date.now(),
        title: productTitle,
        size: selectedSizeText,
        price: priceText,
        numericPrice: parseInt(priceText.replace(/[^0-9]/g, '')),
        qty: qty,
        image: imageSrc,
        selected: true
    };

    cart.push(cartItem);
    saveCart();
    updateCartUI();

    alert(`${qty} ${productTitle} berhasil ditambahkan ke keranjang!`);
}

function saveCart() {
    localStorage.setItem('manlova_cart', JSON.stringify(cart));
}

function updateCartUI() {
    const badge = document.getElementById('cartBadge');
    if (badge) {
        badge.textContent = cart.length;
    }

    const container = document.getElementById('cartItemsContainer');
    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = '<p class="empty-cart-msg">Keranjang Anda masih kosong</p>';
        document.getElementById('cartTotalText').textContent = 'Rp 0';
        return;
    }

    container.innerHTML = '';
    let total = 0;

    cart.forEach((item, index) => {
        // Fallback untuk selected
        if (item.selected === undefined) item.selected = true;

        if (item.selected) {
            total += (item.numericPrice * item.qty);
        }

        const itemDiv = document.createElement('div');
        itemDiv.className = 'cart-item';
        itemDiv.innerHTML = `
            <div class="cart-item-checkbox">
                <label class="checkbox-container">
                    <input type="checkbox" ${item.selected ? 'checked' : ''} onchange="toggleItemSelection(${index})">
                    <span class="checkmark"></span>
                </label>
            </div>
            <div class="cart-item-info">
                <h4>${item.title}</h4>
                <p>${item.size} x ${item.qty} - Rp ${(item.numericPrice * item.qty).toLocaleString('id-ID')}</p>
            </div>
            <div class="cart-item-actions">
                <button class="btn-remove" onclick="removeFromCart(${index})">🗑️</button>
            </div>
        `;
        container.appendChild(itemDiv);
    });

    document.getElementById('cartTotalText').textContent = 'Rp ' + total.toLocaleString('id-ID');
}

function toggleItemSelection(index) {
    cart[index].selected = !cart[index].selected;
    saveCart();
    updateCartUI();
}

function toggleSelectAll(checkbox) {
    cart.forEach(item => item.selected = checkbox.checked);
    saveCart();
    updateCartUI();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    updateCartUI();
}

function toggleCartModal() {
    const modal = document.getElementById('cartModal');
    modal.classList.toggle('active');
    if (modal.classList.contains('active')) {
        updateCartUI();
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = 'auto';
    }
}

function checkoutCart() {
    // Pastikan semua barang memiliki properti selected jika belum ada (migrasi data lama)
    cart.forEach(item => {
        if (item.selected === undefined) item.selected = true;
    });
    saveCart();

    const selectedItems = cart.filter(item => item.selected);
    if (selectedItems.length === 0) {
        alert('Silakan pilih minimal satu produk untuk di-checkout!');
        return;
    }

    // Simpan barang terpilih ke storage sementara untuk halaman checkout
    localStorage.setItem('manlova_checkout_items', JSON.stringify(selectedItems));

    // Navigasi eksplisit
    window.location.href = 'checkout.html';
}

// Initialize UI on load
document.addEventListener('DOMContentLoaded', () => {
    updateCartUI();
    checkSuccessMessage();
});

function checkSuccessMessage() {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('success') === 'true') {
        const orderId = urlParams.get('orderId');
        alert(`Terima kasih! Pesanan ${orderId} Anda telah kami terima dan sedang diproses. Silakan cek email/WhatsApp Anda untuk berita selanjutnya.`);
        // Bersihkan URL agar alert tidak muncul lagi saat refresh
        window.history.replaceState({}, document.title, window.location.pathname);
    }
}

// Feature Detail Modal Functions
function openFeatureModal(featureId) {
    const feature = featuresData[featureId];
    const modal = document.getElementById('featureModal');

    document.getElementById('featureModalTitle').textContent = feature.title;
    document.getElementById('featureModalDescription').textContent = feature.description;

    // Images
    const imagesContainer = document.getElementById('featureModalImages');
    imagesContainer.innerHTML = '';
    feature.images.forEach(imageSrc => {
        const img = document.createElement('img');
        img.src = imageSrc;
        img.alt = feature.title;
        imagesContainer.appendChild(img);
    });

    // Highlights
    const highlightsContainer = document.getElementById('featureModalHighlights');
    highlightsContainer.innerHTML = '<h4>Keunggulan:</h4><ul></ul>';
    const ul = highlightsContainer.querySelector('ul');
    feature.highlights.forEach(highlight => {
        const li = document.createElement('li');
        li.textContent = highlight;
        ul.appendChild(li);
    });

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeFeatureModal() {
    document.getElementById('featureModal').classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
window.onclick = function (event) {
    if (event.target.classList.contains('modal')) {
        event.target.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
};

// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', (e) => {
        if (link.classList.contains('btn-login')) {
            e.preventDefault();
        }
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        if (!this.classList.contains('btn-login') && this.getAttribute('href').startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// Navbar Background on Scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.style.boxShadow = '0 5px 30px rgba(139, 111, 71, 0.15)';
    } else {
        header.style.boxShadow = '0 2px 20px rgba(139, 111, 71, 0.1)';
    }
});

// Intersection Observer for Fade-in Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

// Contact Form Handler
const contactForm = document.querySelector('.contact-form form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Terima kasih! Pesan Anda telah terkirim. Kami akan segera menghubungi Anda.');
        contactForm.reset();
    });
}

// Gallery Item Click Handler
document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
        const imgSrc = item.querySelector('img').src;
        const caption = item.querySelector('.gallery-overlay span').textContent;

        const modal = document.createElement('div');
        modal.className = 'modal active';
        modal.innerHTML = `
            <div class="modal-dialog modal-large" style="max-width: 800px;">
                <div class="modal-header">
                    <h2>${caption}</h2>
                    <span class="close-btn" onclick="this.closest('.modal').remove(); document.body.style.overflow='auto';">&times;</span>
                </div>
                <div class="modal-body">
                    <img src="${imgSrc}" alt="${caption}" style="width: 100%; border-radius: 10px;">
                </div>
            </div>
        `;

        document.body.appendChild(modal);
        document.body.style.overflow = 'hidden';

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
                document.body.style.overflow = 'auto';
            }
        });
    });
});

// Parallax Effect for Hero
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Add animation to products and gallery on scroll
const productCards = document.querySelectorAll('.product-card');
const galleryItems = document.querySelectorAll('.gallery-item');

const animateOnScroll = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 100);
        }
    });
}, {
    threshold: 0.1
});

// Initially hide elements and handle visibility
const setupScrollAnimations = () => {
    productCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease';
        animateOnScroll.observe(card);

        // Fallback: show if not intersecting after 2 seconds
        setTimeout(() => {
            if (card.style.opacity === '0') {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }
        }, 2000 + (index * 100));
    });

    galleryItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = 'all 0.6s ease';
        animateOnScroll.observe(item);

        // Fallback: show if not intersecting after 2.5 seconds
        setTimeout(() => {
            if (item.style.opacity === '0') {
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
            }
        }, 2500 + (index * 100));
    });
};

setupScrollAnimations();

// Scroll to Top Button
const scrollToTopBtn = document.createElement('button');
scrollToTopBtn.innerHTML = '↑';
scrollToTopBtn.className = 'scroll-to-top';
scrollToTopBtn.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    background: var(--brown-medium);
    color: white;
    border: none;
    border-radius: 50%;
    font-size: 1.5rem;
    cursor: pointer;
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
    z-index: 999;
    box-shadow: 0 5px 20px rgba(139, 111, 71, 0.3);
`;

document.body.appendChild(scrollToTopBtn);

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollToTopBtn.style.opacity = '1';
        scrollToTopBtn.style.visibility = 'visible';
    } else {
        scrollToTopBtn.style.opacity = '0';
        scrollToTopBtn.style.visibility = 'hidden';
    }
});

scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

scrollToTopBtn.addEventListener('mouseenter', () => {
    scrollToTopBtn.style.background = 'var(--brown-dark)';
    scrollToTopBtn.style.transform = 'translateY(-5px)';
});

scrollToTopBtn.addEventListener('mouseleave', () => {
    scrollToTopBtn.style.background = 'var(--brown-medium)';
    scrollToTopBtn.style.transform = 'translateY(0)';
});

// Loading Animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

console.log('Manlova Website Loaded Successfully! 🍰');
console.log('Features: Login, Register, Product Details, Feature Details');
