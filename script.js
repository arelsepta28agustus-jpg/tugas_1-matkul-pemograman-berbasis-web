const dataPengguna = [
    {
        id: 1,
        nama: "Rina Wulandari",
        email: "rina@ut.ac.id",
        password: "rina123",
        role: "UPBJJ-UT",
        lokasi: "UPBJJ Jakarta",
        tanggalDaftar: "2024-01-15"
    },
    {
        id: 2,
        nama: "Agus Pranoto",
        email: "agus@ut.ac.id",
        password: "agus123",
        role: "UPBJJ-UT",
        lokasi: "UPBJJ Makassar",
        tanggalDaftar: "2024-02-20"
    },
    {
        id: 3,
        nama: "Siti Marlina",
        email: "siti@ut.ac.id",
        password: "siti123",
        role: "Puslaba",
        lokasi: "Pusat",
        tanggalDaftar: "2024-01-10"
    },
    {
        id: 4,
        nama: "Doni Setiawan",
        email: "doni@ut.ac.id",
        password: "doni123",
        role: "Fakultas",
        lokasi: "FISIP",
        tanggalDaftar: "2024-03-05"
    },
    {
        id: 5,
        nama: "Admin SITTA",
        email: "admin@ut.ac.id",
        password: "admin123",
        role: "Administrator",
        lokasi: "Pusat",
        tanggalDaftar: "2024-01-01"
    }
];

const dataBahanAjar = [
    {
        kodeLokasi: "0TMP01",
        kodeBarang: "ASIP4301",
        namaBarang: "Pengantar Ilmu Komunikasi",
        jenisBarang: "BMP",
        edisi: "2",
        stok: 548,
        cover: "pengantar_komunikasi.jpg",
        rating: 4.5
    },
    {
        kodeLokasi: "0JKT01",
        kodeBarang: "EKMA4216",
        namaBarang: "Manajemen Keuangan",
        jenisBarang: "BMP",
        edisi: "3",
        stok: 392,
        cover: "manajemen_keuangan.jpg",
        rating: 4.2
    },
    {
        kodeLokasi: "0SBY02",
        kodeBarang: "EKMA4310",
        namaBarang: "Kepemimpinan",
        jenisBarang: "BMP",
        edisi: "1",
        stok: 278,
        cover: "kepemimpinan.jpg",
        rating: 4.0
    },
    {
        kodeLokasi: "0MLG01",
        kodeBarang: "BIOL4211",
        namaBarang: "Mikrobiologi Dasar",
        jenisBarang: "BMP",
        edisi: "2",
        stok: 165,
        cover: "mikrobiologi.jpg",
        rating: 4.3
    },
    {
        kodeLokasi: "0UPBJJBDG",
        kodeBarang: "PAUD4401",
        namaBarang: "Perkembangan Anak Usia Dini",
        jenisBarang: "BMP",
        edisi: "4",
        stok: 204,
        cover: "paud_perkembangan.jpeg",
        rating: 4.7
    }
];

const dataTracking = {
    "2023001234": {
        nomorDO: "2023001234",
        nama: "Rina Wulandari",
        status: "Dalam Perjalanan",
        ekspedisi: "JNE",
        tanggalKirim: "2025-08-25",
        paket: "0JKT01",
        total: "Rp 180.000",
        perjalanan: [
            {
                waktu: "2025-08-25 10:12:20",
                keterangan: "Penerimaan di Loket: TANGERANG SELATAN. Pengirim: Universitas Terbuka"
            },
            {
                waktu: "2025-08-25 14:07:56",
                keterangan: "Tiba di Hub: TANGERANG SELATAN"
            },
            {
                waktu: "2025-08-25 16:30:10",
                keterangan: "Diteruskan ke Kantor Jakarta Selatan"
            }
        ]
    },
    "2023005678": {
        nomorDO: "2023005678",
        nama: "Agus Pranoto",
        status: "Dikirim",
        ekspedisi: "Pos Indonesia",
        tanggalKirim: "2025-08-25",
        paket: "0UPBJJBDG",
        total: "Rp 220.000",
        perjalanan: [
            {
                waktu: "2025-08-25 10:12:20",
                keterangan: "Penerimaan di Loket: TANGERANG SELATAN. Pengirim: Universitas Terbuka"
            },
            {
                waktu: "2025-08-25 14:07:56",
                keterangan: "Tiba di Hub: TANGERANG SELATAN"
            },
            {
                waktu: "2025-08-25 16:30:10",
                keterangan: "Diteruskan ke Kantor Kota Bandung"
            },
            {
                waktu: "2025-08-26 12:15:33",
                keterangan: "Tiba di Hub: Kota BANDUNG"
            },
            {
                waktu: "2025-08-26 15:06:12",
                keterangan: "Proses antar ke Cimahi"
            },
            {
                waktu: "2025-08-26 20:00:00",
                keterangan: "Selesai Antar. Penerima: Agus Pranoto"
            }
        ]
    }
};

// Application State
let currentUser = null;
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let orders = JSON.parse(localStorage.getItem('orders')) || {};
let userTracking = JSON.parse(localStorage.getItem('userTracking')) || {};
let registeredUsers = JSON.parse(localStorage.getItem('registeredUsers')) || [...dataPengguna];
let currentTheme = localStorage.getItem('theme') || 'light';

// DOM Elements
const loginSection = document.getElementById('loginSection');
const registerSection = document.getElementById('registerSection');
const homeSection = document.getElementById('homeSection');
const catalogSection = document.getElementById('catalogSection');
const cartSection = document.getElementById('cartSection');
const dashboardSection = document.getElementById('dashboardSection');
const aboutSection = document.getElementById('aboutSection');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    loadPopularMaterials();
    loadAllMaterials();
    applyTheme(currentTheme);
    updateCartCount();
});

function initializeApp() {
    // Check if user is already logged in
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        showHomePage();
        updateNavigation();
    } else {
        showLoginPage();
    }
}

function setupEventListeners() {
    // Navigation
    document.getElementById('navHome').addEventListener('click', showHomePage);
    document.getElementById('navCatalog').addEventListener('click', showCatalogPage);
    document.getElementById('navAbout').addEventListener('click', showAboutPage);
    document.getElementById('navCart').addEventListener('click', showCartPage);
    document.getElementById('navLogin').addEventListener('click', showLoginPage);
    document.getElementById('navRegister').addEventListener('click', showRegisterPage);
    document.getElementById('navDashboard').addEventListener('click', showDashboardPage);
    document.getElementById('navLogout').addEventListener('click', logout);
    
    // Forms
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    document.getElementById('registerForm').addEventListener('submit', handleRegister);
    
    // Links between login and register
    document.getElementById('showRegister').addEventListener('click', showRegisterPage);
    document.getElementById('showLogin').addEventListener('click', showLoginPage);
    
    // Theme toggle
    document.getElementById('themeToggle').addEventListener('click', toggleTheme);
    
    // Search
    document.getElementById('searchButton').addEventListener('click', searchMaterials);
    document.getElementById('searchMaterial').addEventListener('keyup', function(event) {
        if (event.key === 'Enter') {
            searchMaterials();
        }
    });
    
    // Checkout
    document.getElementById('checkoutButton').addEventListener('click', showCheckoutModal);
    document.getElementById('confirmCheckout').addEventListener('click', confirmCheckout);
    
    // Dashboard tabs
    document.querySelectorAll('[data-tab]').forEach(tab => {
        tab.addEventListener('click', function() {
            switchDashboardTab(this.getAttribute('data-tab'));
        });
    });
    
    // Home page buttons
    document.getElementById('goToCatalog').addEventListener('click', showCatalogPage);
    document.getElementById('goToTracking').addEventListener('click', function() {
        if (currentUser) {
            showDashboardPage();
            switchDashboardTab('tracking');
        } else {
            showLoginPage();
        }
    });
    
    // Admin export buttons
    document.getElementById('exportUsersBtn').addEventListener('click', exportUsersData);
    document.getElementById('exportOrdersBtn').addEventListener('click', exportOrdersData);
    document.getElementById('exportReportBtn').addEventListener('click', exportReportData);
}

function applyTheme(theme) {
    document.body.setAttribute('data-theme', theme);
    const themeIcon = document.querySelector('#themeToggle i');
    if (theme === 'dark') {
        themeIcon.className = 'fas fa-sun';
    } else {
        themeIcon.className = 'fas fa-moon';
    }
    localStorage.setItem('theme', theme);
}

function toggleTheme() {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    applyTheme(currentTheme);
}

function showLoginPage() {
    hideAllSections();
    loginSection.classList.remove('d-none');
    loginSection.classList.add('fade-in');
}

function showRegisterPage() {
    hideAllSections();
    registerSection.classList.remove('d-none');
    registerSection.classList.add('fade-in');
}

function showHomePage() {
    hideAllSections();
    homeSection.classList.remove('d-none');
    homeSection.classList.add('fade-in');
    updateNavigation();
}

function showCatalogPage() {
    hideAllSections();
    catalogSection.classList.remove('d-none');
    catalogSection.classList.add('fade-in');
    updateNavigation();
}

function showCartPage() {
    hideAllSections();
    cartSection.classList.remove('d-none');
    cartSection.classList.add('fade-in');
    updateCartDisplay();
    updateNavigation();
}

function showDashboardPage() {
    hideAllSections();
    dashboardSection.classList.remove('d-none');
    dashboardSection.classList.add('fade-in');
    updateDashboard();
    updateNavigation();
}

function showAboutPage() {
    hideAllSections();
    aboutSection.classList.remove('d-none');
    aboutSection.classList.add('fade-in');
    updateNavigation();
}

function hideAllSections() {
    loginSection.classList.add('d-none');
    registerSection.classList.add('d-none');
    homeSection.classList.add('d-none');
    catalogSection.classList.add('d-none');
    cartSection.classList.add('d-none');
    dashboardSection.classList.add('d-none');
    aboutSection.classList.add('d-none');
}

function updateNavigation() {
    const navLogin = document.getElementById('navLogin');
    const navRegister = document.getElementById('navRegister');
    const navDashboard = document.getElementById('navDashboard');
    const navLogout = document.getElementById('navLogout');
    const userNameNav = document.getElementById('userNameNav');
    
    if (currentUser) {
        navLogin.classList.add('d-none');
        navRegister.classList.add('d-none');
        navDashboard.classList.remove('d-none');
        navLogout.classList.remove('d-none');
        userNameNav.textContent = currentUser.nama.split(' ')[0];
        
        // Add admin class if user is admin
        if (currentUser.role === 'Administrator') {
            document.body.classList.add('user-admin');
            // Tampilkan semua menu admin
            document.querySelectorAll('.admin-only').forEach(el => {
                el.style.display = 'block';
            });
        } else {
            document.body.classList.remove('user-admin');
            // Sembunyikan menu admin untuk non-admin
            document.querySelectorAll('.admin-only').forEach(el => {
                el.style.display = 'none';
            });
        }
    } else {
        navLogin.classList.remove('d-none');
        navRegister.classList.remove('d-none');
        navDashboard.classList.add('d-none');
        navLogout.classList.add('d-none');
        userNameNav.textContent = 'Akun';
        document.body.classList.remove('user-admin');
        // Sembunyikan menu admin saat logout
        document.querySelectorAll('.admin-only').forEach(el => {
            el.style.display = 'none';
        });
    }
    
    // Update cart count
    updateCartCount();
}

function updateCartCount() {
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    document.getElementById('cartCount').textContent = totalItems;
}

function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    const user = registeredUsers.find(u => u.email === email && u.password === password);
    
    if (user) {
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(user));
        showHomePage();
        showAlert('Login berhasil! Selamat datang ' + user.nama, 'success');
        
        // Refresh menu admin jika user adalah admin
        if (user.role === 'Administrator') {
            setTimeout(() => {
                document.querySelectorAll('.admin-only').forEach(el => {
                    el.style.display = 'block';
                });
            }, 100);
        }
    } else {
        showAlert('Email atau password salah!', 'danger');
    }
}

function handleRegister(event) {
    event.preventDefault();
    
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const role = document.getElementById('registerRole').value;
    const location = document.getElementById('registerLocation').value;
    
    // Check if email already exists
    if (registeredUsers.find(u => u.email === email)) {
        showAlert('Email sudah terdaftar!', 'danger');
        return;
    }
    
    const newUser = {
        id: registeredUsers.length + 1,
        nama: name,
        email: email,
        password: password,
        role: role,
        lokasi: location,
        tanggalDaftar: new Date().toISOString().split('T')[0]
    };
    
    registeredUsers.push(newUser);
    localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
    
    showAlert('Pendaftaran berhasil! Silakan login.', 'success');
    showLoginPage();
}

function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    showLoginPage();
    showAlert('Anda telah logout.', 'info');
}

function loadPopularMaterials() {
    const container = document.getElementById('popularMaterials');
    container.innerHTML = '';
    
    // Sort materials by rating (popularity)
    const popularMaterials = [...dataBahanAjar].sort((a, b) => b.rating - a.rating).slice(0, 4);
    
    popularMaterials.forEach(material => {
        const col = document.createElement('div');
        col.className = 'col-md-3 mb-4';
        
        col.innerHTML = `
            <div class="card material-card h-100 animate-card" data-code="${material.kodeBarang}">
                <img src="${material.cover}" class="card-img-top material-image" alt="${material.namaBarang}">
                <div class="card-body">
                    <h5 class="card-title">${material.namaBarang}</h5>
                    <p class="card-text"><small class="text-muted">${material.kodeBarang}</small></p>
                    <div class="d-flex justify-content-between align-items-center mb-2">
                        <span class="badge bg-warning">
                            <i class="fas fa-star me-1"></i>${material.rating}
                        </span>
                        <span class="badge bg-info">Stok: ${material.stok}</span>
                    </div>
                    <button class="btn btn-primary btn-sm add-to-cart" data-code="${material.kodeBarang}">
                        <i class="fas fa-cart-plus me-1"></i>Tambah ke Keranjang
                    </button>
                </div>
            </div>
        `;
        
        container.appendChild(col);
    });
    
    // Add event listeners to material cards and buttons
    document.querySelectorAll('.material-card').forEach(card => {
        card.addEventListener('click', function(e) {
            if (!e.target.classList.contains('add-to-cart')) {
                const materialCode = this.getAttribute('data-code');
                showMaterialDetail(materialCode);
            }
        });
    });
    
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            const materialCode = this.getAttribute('data-code');
            addToCart(materialCode);
        });
    });
}

function loadAllMaterials() {
    const container = document.getElementById('materialsList');
    container.innerHTML = '';
    
    dataBahanAjar.forEach(material => {
        const col = document.createElement('div');
        col.className = 'col-md-4 mb-4';
        
        col.innerHTML = `
            <div class="card material-card h-100 animate-card" data-code="${material.kodeBarang}">
                <img src="${material.cover}" class="card-img-top material-image" alt="${material.namaBarang}">
                <div class="card-body">
                    <h5 class="card-title">${material.namaBarang}</h5>
                    <p class="card-text"><small class="text-muted">${material.kodeBarang}</small></p>
                    <div class="d-flex justify-content-between align-items-center mb-2">
                        <span class="badge bg-warning">
                            <i class="fas fa-star me-1"></i>${material.rating}
                        </span>
                        <span class="badge bg-info">Stok: ${material.stok}</span>
                    </div>
                    <button class="btn btn-primary btn-sm add-to-cart" data-code="${material.kodeBarang}">
                        <i class="fas fa-cart-plus me-1"></i>Tambah ke Keranjang
                    </button>
                </div>
            </div>
        `;
        
        container.appendChild(col);
    });
    
    // Add event listeners to material cards and buttons
    document.querySelectorAll('.material-card').forEach(card => {
        card.addEventListener('click', function(e) {
            if (!e.target.classList.contains('add-to-cart')) {
                const materialCode = this.getAttribute('data-code');
                showMaterialDetail(materialCode);
            }
        });
    });
    
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            const materialCode = this.getAttribute('data-code');
            addToCart(materialCode);
        });
    });
}

function searchMaterials() {
    const query = document.getElementById('searchMaterial').value.toLowerCase();
    const materials = document.querySelectorAll('#materialsList .col-md-4');
    
    materials.forEach(material => {
        const title = material.querySelector('.card-title').textContent.toLowerCase();
        const code = material.querySelector('.card-text small').textContent.toLowerCase();
        
        if (title.includes(query) || code.includes(query)) {
            material.style.display = 'block';
        } else {
            material.style.display = 'none';
        }
    });
}

function showMaterialDetail(materialCode) {
    const material = dataBahanAjar.find(m => m.kodeBarang === materialCode);
    
    if (material) {
        document.getElementById('materialModalTitle').textContent = material.namaBarang;
        document.getElementById('materialModalName').textContent = material.namaBarang;
        document.getElementById('materialModalCode').textContent = material.kodeBarang;
        document.getElementById('materialModalType').textContent = material.jenisBarang;
        document.getElementById('materialModalEdition').textContent = material.edisi;
        document.getElementById('materialModalStock').textContent = material.stok;
        document.getElementById('materialModalLocation').textContent = material.kodeLokasi;
        document.getElementById('materialModalImage').src = material.cover;
        
        // Update add to cart button
        document.getElementById('addToCartModal').setAttribute('data-code', material.kodeBarang);
        
        const modal = new bootstrap.Modal(document.getElementById('materialModal'));
        modal.show();
        
        // Add event listener to modal add to cart button
        document.getElementById('addToCartModal').addEventListener('click', function() {
            addToCart(material.kodeBarang);
            modal.hide();
        });
    }
}

function addToCart(materialCode) {
    if (!currentUser) {
        showAlert('Silakan login terlebih dahulu!', 'warning');
        showLoginPage();
        return;
    }
    
    const material = dataBahanAjar.find(m => m.kodeBarang === materialCode);
    
    if (material) {
        // Check if material is already in cart
        const existingItem = cart.find(item => item.kodeBarang === materialCode);
        
        if (existingItem) {
            if (existingItem.quantity < material.stok) {
                existingItem.quantity += 1;
            } else {
                showAlert('Stok tidak mencukupi!', 'warning');
                return;
            }
        } else {
            cart.push({
                ...material,
                quantity: 1,
                price: calculatePrice(material)
            });
        }
        
        // Save to localStorage
        localStorage.setItem('cart', JSON.stringify(cart));
        
        updateCartCount();
        showAlert(`${material.namaBarang} ditambahkan ke keranjang!`, 'success');
    }
}

function calculatePrice(material) {
    // Simple price calculation based on material type and edition
    let basePrice = 50000;
    
    if (material.jenisBarang === 'BMP') basePrice = 75000;
    if (material.edisi > 1) basePrice += (material.edisi - 1) * 10000;
    
    return basePrice;
}

function updateCartDisplay() {
    const container = document.getElementById('cartItems');
    const totalElement = document.getElementById('cartTotal');
    const checkoutButton = document.getElementById('checkoutButton');
    
    if (cart.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-shopping-cart text-muted"></i>
                <h4 class="text-muted">Keranjang belanja kosong</h4>
                <p class="text-muted">Tambahkan bahan ajar ke keranjang untuk memulai pemesanan</p>
                <a href="#" class="btn btn-primary" id="goToCatalogFromCart">Lihat Katalog</a>
            </div>
        `;
        totalElement.textContent = 'Rp 0';
        checkoutButton.disabled = true;
        
        // Add event listener
        setTimeout(() => {
            document.getElementById('goToCatalogFromCart').addEventListener('click', showCatalogPage);
        }, 100);
        
        return;
    }
    
    let total = 0;
    container.innerHTML = '';
    
    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'card cart-item mb-3 animate-card';
        cartItem.innerHTML = `
            <div class="card-body">
                <div class="row align-items-center">
                    <div class="col-md-2">
                        <img src="${item.cover}" class="cart-item-image" alt="${item.namaBarang}">
                    </div>
                    <div class="col-md-4">
                        <h5 class="mb-1">${item.namaBarang}</h5>
                        <p class="mb-1 text-muted">${item.kodeBarang}</p>
                        <p class="mb-0 text-primary fw-bold">Rp ${item.price.toLocaleString()}</p>
                    </div>
                    <div class="col-md-3">
                        <div class="quantity-controls">
                            <button class="quantity-btn decrease-quantity" data-index="${index}">
                                <i class="fas fa-minus"></i>
                            </button>
                            <span class="mx-2 fw-bold">${item.quantity}</span>
                            <button class="quantity-btn increase-quantity" data-index="${index}">
                                <i class="fas fa-plus"></i>
                            </button>
                        </div>
                    </div>
                    <div class="col-md-2">
                        <h5 class="text-success">Rp ${itemTotal.toLocaleString()}</h5>
                    </div>
                    <div class="col-md-1">
                        <button class="btn btn-danger btn-sm remove-item" data-index="${index}">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        container.appendChild(cartItem);
    });
    
    totalElement.textContent = `Rp ${total.toLocaleString()}`;
    checkoutButton.disabled = false;
    
    // Add event listeners to cart buttons
    document.querySelectorAll('.increase-quantity').forEach(button => {
        button.addEventListener('click', function() {
            const index = parseInt(this.getAttribute('data-index'));
            const material = dataBahanAjar.find(m => m.kodeBarang === cart[index].kodeBarang);
            
            if (cart[index].quantity < material.stok) {
                cart[index].quantity += 1;
                localStorage.setItem('cart', JSON.stringify(cart));
                updateCartDisplay();
                updateCartCount();
            } else {
                showAlert('Stok tidak mencukupi!', 'warning');
            }
        });
    });
    
    document.querySelectorAll('.decrease-quantity').forEach(button => {
        button.addEventListener('click', function() {
            const index = parseInt(this.getAttribute('data-index'));
            if (cart[index].quantity > 1) {
                cart[index].quantity -= 1;
                localStorage.setItem('cart', JSON.stringify(cart));
                updateCartDisplay();
                updateCartCount();
            } else {
                cart.splice(index, 1);
                localStorage.setItem('cart', JSON.stringify(cart));
                updateCartDisplay();
                updateCartCount();
            }
        });
    });
    
    document.querySelectorAll('.remove-item').forEach(button => {
        button.addEventListener('click', function() {
            const index = parseInt(this.getAttribute('data-index'));
            cart.splice(index, 1);
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartDisplay();
            updateCartCount();
            showAlert('Item dihapus dari keranjang', 'info');
        });
    });
}

function showCheckoutModal() {
    if (cart.length === 0) {
        showAlert('Keranjang belanja kosong!', 'warning');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.getElementById('checkoutTotal').textContent = `Rp ${total.toLocaleString()}`;
    
    const modal = new bootstrap.Modal(document.getElementById('checkoutModal'));
    modal.show();
}

function confirmCheckout() {
    if (cart.length === 0) return;
    
    // Generate order number
    const orderNumber = 'ORD' + Date.now();
    
    // Create order
    const order = {
        id: orderNumber,
        userId: currentUser.id,
        items: [...cart],
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        date: new Date().toISOString(),
        status: 'Diproses'
    };
    
    // Generate tracking data
    const trackingData = generateTrackingData(order);
    
    // Save order
    if (!orders[currentUser.id]) {
        orders[currentUser.id] = [];
    }
    orders[currentUser.id].push(order);
    localStorage.setItem('orders', JSON.stringify(orders));
    
    // Save tracking data
    userTracking[orderNumber] = trackingData;
    localStorage.setItem('userTracking', JSON.stringify(userTracking));
    
    // Clear cart
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    
    // Close modal
    const modal = bootstrap.Modal.getInstance(document.getElementById('checkoutModal'));
    modal.hide();
    
    // Show success message
    showAlert('Pesanan berhasil dibuat! Silakan cek menu Tracking untuk melihat status pengiriman.', 'success');
    
    // Redirect to dashboard
    showDashboardPage();
    switchDashboardTab('orders');
}

function generateTrackingData(order) {
    const statuses = ['Diproses', 'Dikirim', 'Dalam Perjalanan', 'Tiba di Hub', 'Selesai'];
    const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
    
    const ekspedisiList = ['JNE', 'Pos Indonesia', 'Tiki', 'J&T'];
    const randomEkspedisi = ekspedisiList[Math.floor(Math.random() * ekspedisiList.length)];
    
    const trackingData = {
        nomorDO: 'TRK' + Date.now(),
        nama: currentUser.nama,
        status: randomStatus,
        ekspedisi: randomEkspedisi,
        tanggalKirim: new Date().toISOString().split('T')[0],
        paket: order.items[0]?.kodeLokasi || '0TMP01',
        total: `Rp ${order.total.toLocaleString()}`,
        perjalanan: generateTrackingJourney(randomStatus)
    };
    
    return trackingData;
}

function generateTrackingJourney(status) {
    const now = new Date();
    const baseJourney = [
        {
            waktu: now.toISOString().replace('T', ' ').substring(0, 19),
            keterangan: "Penerimaan di Loket: TANGERANG SELATAN. Pengirim: Universitas Terbuka"
        }
    ];
    
    if (status === 'Dikirim' || status === 'Dalam Perjalanan' || status === 'Tiba di Hub' || status === 'Selesai') {
        baseJourney.push({
            waktu: new Date(now.getTime() + 2*60*60*1000).toISOString().replace('T', ' ').substring(0, 19),
            keterangan: "Tiba di Hub: TANGERANG SELATAN"
        });
    }
    
    if (status === 'Dalam Perjalanan' || status === 'Tiba di Hub' || status === 'Selesai') {
        baseJourney.push({
            waktu: new Date(now.getTime() + 4*60*60*1000).toISOString().replace('T', ' ').substring(0, 19),
            keterangan: "Diteruskan ke Kantor Tujuan"
        });
    }
    
    if (status === 'Tiba di Hub' || status === 'Selesai') {
        baseJourney.push({
            waktu: new Date(now.getTime() + 6*60*60*1000).toISOString().replace('T', ' ').substring(0, 19),
            keterangan: "Tiba di Hub: Kota TUJUAN"
        });
    }
    
    if (status === 'Selesai') {
        baseJourney.push({
            waktu: new Date(now.getTime() + 8*60*60*1000).toISOString().replace('T', ' ').substring(0, 19),
            keterangan: "Selesai Antar. Penerima: " + currentUser.nama
        });
    }
    
    return baseJourney;
}

function updateDashboard() {
    // Update profile
    if (currentUser) {
        document.getElementById('profileName').textContent = currentUser.nama;
        document.getElementById('profileEmail').textContent = currentUser.email;
        document.getElementById('profileRole').textContent = currentUser.role;
        document.getElementById('profileLocation').textContent = currentUser.lokasi;
        
        // Update status based on orders
        const hasOrders = orders[currentUser.id] && orders[currentUser.id].length > 0;
        document.getElementById('profileStatus').textContent = hasOrders ? 'Aktif dengan Pesanan' : 'Aktif';
        document.getElementById('profileStatus').className = hasOrders ? 'badge bg-success' : 'badge bg-info';
        
        // Untuk user biasa (non-admin), atur tampilan menu berdasarkan pesanan
        if (currentUser.role !== 'Administrator') {
            const ordersTabLink = document.querySelector('[data-tab="orders"]');
            const trackingTabLink = document.querySelector('[data-tab="tracking"]');
            
            if (ordersTabLink && trackingTabLink) {
                if (!hasOrders) {
                    // Sembunyikan menu jika belum ada pesanan
                    ordersTabLink.style.display = 'none';
                    trackingTabLink.style.display = 'none';
                    
                    // Default ke tab profile
                    switchDashboardTab('profile');
                } else {
                    // Tampilkan menu jika sudah ada pesanan
                    ordersTabLink.style.display = 'block';
                    trackingTabLink.style.display = 'block';
                }
            }
        } else {
            // Untuk admin, pastikan semua menu ditampilkan
            const ordersTabLink = document.querySelector('[data-tab="orders"]');
            const trackingTabLink = document.querySelector('[data-tab="tracking"]');
            
            if (ordersTabLink && trackingTabLink) {
                ordersTabLink.style.display = 'block';
                trackingTabLink.style.display = 'block';
            }
            
            // Tampilkan menu admin
            document.querySelectorAll('.admin-only').forEach(el => {
                el.style.display = 'block';
            });
        }
    }
    
    // Update user orders
    updateUserOrders();
    
    // Update user tracking
    updateUserTracking();
    
    // Update admin data if user is admin
    if (currentUser && currentUser.role === 'Administrator') {
        updateAdminUsers();
        updateAdminOrders();
        updateAdminReports();
    }
}

function switchDashboardTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.dashboard-tab').forEach(tab => {
        tab.classList.add('d-none');
    });
    
    // Remove active class from all tab links
    document.querySelectorAll('[data-tab]').forEach(link => {
        link.classList.remove('active');
    });
    
    // Show selected tab and activate its link
    const selectedTab = document.getElementById(tabName + 'Tab');
    if (selectedTab) {
        selectedTab.classList.remove('d-none');
    }
    
    const selectedLink = document.querySelector(`[data-tab="${tabName}"]`);
    if (selectedLink) {
        selectedLink.classList.add('active');
    }
    
    // Update tab content if needed
    if (tabName === 'orders') {
        updateUserOrders();
    } else if (tabName === 'tracking') {
        updateUserTracking();
    } else if (tabName === 'adminUsers') {
        updateAdminUsers();
    } else if (tabName === 'adminOrders') {
        updateAdminOrders();
    } else if (tabName === 'adminReports') {
        updateAdminReports();
    }
}

function updateUserOrders() {
    const container = document.getElementById('userOrders');
    
    if (!currentUser) return;
    
    // Cek apakah user memiliki pesanan
    const userHasOrders = orders[currentUser.id] && orders[currentUser.id].length > 0;
    
    if (!userHasOrders) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-clipboard-list text-muted"></i>
                <h4 class="text-muted">Belum ada pesanan</h4>
                <p class="text-muted">Anda belum melakukan pemesanan bahan ajar</p>
                <a href="#" class="btn btn-primary" id="goToCatalogFromOrders">Pesan Sekarang</a>
            </div>
        `;
        
        // Add event listener to the button
        setTimeout(() => {
            const goToCatalogBtn = document.getElementById('goToCatalogFromOrders');
            if (goToCatalogBtn) {
                goToCatalogBtn.addEventListener('click', showCatalogPage);
            }
        }, 100);
        
        return;
    }
    
    container.innerHTML = '';
    
    orders[currentUser.id].forEach(order => {
        const orderCard = document.createElement('div');
        orderCard.className = 'card mb-3 animate-card';
        
        orderCard.innerHTML = `
            <div class="card-body">
                <div class="d-flex justify-content-between align-items-center">
                    <div>
                        <h5 class="card-title">Pesanan #${order.id}</h5>
                        <p class="card-text mb-1">Tanggal: ${new Date(order.date).toLocaleDateString('id-ID', {
                            weekday: 'long',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                        })}</p>
                        <p class="card-text mb-1">Status: <span class="badge bg-warning">${order.status}</span></p>
                        <p class="card-text">Total: <strong>Rp ${order.total.toLocaleString()}</strong></p>
                    </div>
                    <div>
                        <button class="btn btn-outline-primary btn-sm view-order-details" data-order="${order.id}">
                            <i class="fas fa-eye me-1"></i>Lihat Detail
                        </button>
                    </div>
                </div>
                <div class="order-details mt-3 d-none" id="details-${order.id}">
                    <h6>Detail Pesanan:</h6>
                    <div class="table-responsive">
                        <table class="table table-sm">
                            <thead>
                                <tr>
                                    <th>Bahan Ajar</th>
                                    <th>Kode</th>
                                    <th>Jumlah</th>
                                    <th>Harga</th>
                                    <th>Subtotal</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${order.items.map(item => `
                                    <tr>
                                        <td>${item.namaBarang}</td>
                                        <td>${item.kodeBarang}</td>
                                        <td>${item.quantity}</td>
                                        <td>Rp ${item.price.toLocaleString()}</td>
                                        <td>Rp ${(item.price * item.quantity).toLocaleString()}</td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        `;
        
        container.appendChild(orderCard);
    });
    
    // Add event listeners to view details buttons
    document.querySelectorAll('.view-order-details').forEach(button => {
        button.addEventListener('click', function() {
            const orderId = this.getAttribute('data-order');
            const details = document.getElementById(`details-${orderId}`);
            details.classList.toggle('d-none');
            
            if (details.classList.contains('d-none')) {
                this.innerHTML = '<i class="fas fa-eye me-1"></i>Lihat Detail';
            } else {
                this.innerHTML = '<i class="fas fa-eye-slash me-1"></i>Sembunyikan Detail';
            }
        });
    });
}

function updateUserTracking() {
    const container = document.getElementById('userTracking');
    
    if (!currentUser) return;
    
    // Cek apakah user memiliki pesanan
    const userHasOrders = orders[currentUser.id] && orders[currentUser.id].length > 0;
    
    if (!userHasOrders) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-truck text-muted"></i>
                <h4 class="text-muted">Tidak ada data tracking</h4>
                <p class="text-muted">Anda belum memiliki pesanan yang dapat dilacak</p>
                <a href="#" class="btn btn-primary" id="goToCatalogFromTracking">Pesan Sekarang</a>
            </div>
        `;
        
        // Add event listener
        setTimeout(() => {
            const goToCatalogBtn = document.getElementById('goToCatalogFromTracking');
            if (goToCatalogBtn) {
                goToCatalogBtn.addEventListener('click', showCatalogPage);
            }
        }, 100);
        
        return;
    }
    
    container.innerHTML = '';
    
    // Get tracking data for current user
    const userTrackingData = Object.values(userTracking).filter(tracking => 
        tracking.nama === currentUser.nama
    );
    
    // Also include predefined tracking data for demo users
    Object.values(dataTracking).forEach(tracking => {
        if (tracking.nama === currentUser.nama && !userTrackingData.find(t => t.nomorDO === tracking.nomorDO)) {
            userTrackingData.push(tracking);
        }
    });
    
    if (userTrackingData.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-truck text-muted"></i>
                <h4 class="text-muted">Belum ada data tracking</h4>
                <p class="text-muted">Data tracking untuk pesanan Anda sedang diproses</p>
            </div>
        `;
        return;
    }
    
    userTrackingData.forEach(tracking => {
        const trackingCard = document.createElement('div');
        trackingCard.className = 'card mb-3 animate-card';
        
        // Determine badge color based on status
        let badgeClass = 'bg-primary';
        if (tracking.status === 'Selesai') badgeClass = 'bg-success';
        else if (tracking.status === 'Dalam Perjalanan') badgeClass = 'bg-warning';
        else if (tracking.status === 'Dikirim') badgeClass = 'bg-info';
        
        trackingCard.innerHTML = `
            <div class="card-body">
                <div class="d-flex justify-content-between align-items-center">
                    <div>
                        <h5 class="card-title">No. DO: ${tracking.nomorDO}</h5>
                        <p class="card-text mb-1">Status: <span class="badge ${badgeClass}">${tracking.status}</span></p>
                        <p class="card-text mb-1">Ekspedisi: ${tracking.ekspedisi}</p>
                        <p class="card-text">Tanggal Kirim: ${tracking.tanggalKirim}</p>
                    </div>
                    <div>
                        <button class="btn btn-outline-primary btn-sm view-tracking-details" data-tracking="${tracking.nomorDO}">
                            <i class="fas fa-search me-1"></i>Detail Tracking
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        container.appendChild(trackingCard);
    });
    
    // Add event listeners to view tracking details buttons
    document.querySelectorAll('.view-tracking-details').forEach(button => {
        button.addEventListener('click', function() {
            const trackingId = this.getAttribute('data-tracking');
            showTrackingDetails(trackingId);
        });
    });
}

function showTrackingDetails(trackingId) {
    const tracking = userTracking[trackingId] || dataTracking[trackingId];
    
    if (tracking) {
        document.getElementById('trackingModalTitle').textContent = `Tracking No. DO: ${tracking.nomorDO}`;
        
        const content = document.getElementById('trackingModalContent');
        content.innerHTML = `
            <div class="tracking-info mb-4">
                <p><strong>Nama:</strong> ${tracking.nama}</p>
                <p><strong>Status:</strong> ${tracking.status}</p>
                <p><strong>Ekspedisi:</strong> ${tracking.ekspedisi}</p>
                <p><strong>Tanggal Kirim:</strong> ${tracking.tanggalKirim}</p>
                <p><strong>Total:</strong> ${tracking.total}</p>
            </div>
            <h6>Riwayat Perjalanan:</h6>
            <div class="tracking-timeline">
                ${tracking.perjalanan.map((step, index) => `
                    <div class="tracking-item ${index === tracking.perjalanan.length - 1 ? 'current' : ''}">
                        <p class="mb-1"><strong>${step.waktu}</strong></p>
                        <p class="mb-0">${step.keterangan}</p>
                    </div>
                `).join('')}
            </div>
        `;
        
        const modal = new bootstrap.Modal(document.getElementById('trackingModal'));
        modal.show();
    }
}

function updateAdminUsers() {
    const container = document.getElementById('adminUsersTable');
    container.innerHTML = '';
    
    registeredUsers.forEach(user => {
        // Check if user has orders
        const userOrders = orders[user.id] || [];
        const hasOrders = userOrders.length > 0;
        const totalOrders = userOrders.length;
        const totalSpent = userOrders.reduce((sum, order) => sum + order.total, 0);
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${user.id}</td>
            <td>${user.nama}</td>
            <td>${user.email}</td>
            <td>${user.role}</td>
            <td>${user.lokasi}</td>
            <td>
                <span class="badge ${hasOrders ? 'bg-success' : 'bg-secondary'}">
                    ${hasOrders ? 'Sudah Pesan' : 'Belum Pesan'}
                </span>
            </td>
            <td>${totalOrders}</td>
            <td>${user.tanggalDaftar || '2024-01-01'}</td>
        `;
        
        container.appendChild(row);
    });
}

function updateAdminOrders() {
    const container = document.getElementById('adminOrdersTable');
    container.innerHTML = '';
    
    // Collect all orders from all users
    const allOrders = [];
    
    Object.keys(orders).forEach(userId => {
        if (orders[userId]) {
            orders[userId].forEach(order => {
                const user = registeredUsers.find(u => u.id == userId);
                if (user) {
                    allOrders.push({
                        ...order,
                        userName: user.nama,
                        orderType: 'Pesanan Baru',
                        itemCount: order.items.reduce((sum, item) => sum + item.quantity, 0)
                    });
                }
            });
        }
    });
    
    // Add tracking data from the provided file
    Object.values(dataTracking).forEach(tracking => {
        allOrders.push({
            id: tracking.nomorDO,
            userName: tracking.nama,
            status: tracking.status,
            ekspedisi: tracking.ekspedisi,
            tanggalKirim: tracking.tanggalKirim,
            total: tracking.total,
            orderType: 'Data Contoh',
            itemCount: 1
        });
    });
    
    // Add user tracking data
    Object.values(userTracking).forEach(tracking => {
        allOrders.push({
            id: tracking.nomorDO,
            userName: tracking.nama,
            status: tracking.status,
            ekspedisi: tracking.ekspedisi,
            tanggalKirim: tracking.tanggalKirim,
            total: tracking.total,
            orderType: 'Pesanan User',
            itemCount: 1
        });
    });
    
    if (allOrders.length === 0) {
        container.innerHTML = '<tr><td colspan="8" class="text-center">Tidak ada data pemesanan.</td></tr>';
        return;
    }
    
    allOrders.forEach(order => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${order.id}</td>
            <td>${order.userName}</td>
            <td>
                <span class="badge ${
                    order.status === 'Selesai' ? 'bg-success' : 
                    order.status === 'Dalam Perjalanan' ? 'bg-warning' : 
                    order.status === 'Dikirim' ? 'bg-info' : 'bg-primary'
                }">${order.status}</span>
            </td>
            <td>${order.ekspedisi || '-'}</td>
            <td>${order.tanggalKirim || (order.date ? new Date(order.date).toLocaleDateString('id-ID') : '-')}</td>
            <td>${order.total || (order.total ? `Rp ${order.total.toLocaleString()}` : 'Rp 0')}</td>
            <td>${order.itemCount || 1}</td>
            <td>
                <button class="btn btn-sm btn-outline-primary view-admin-tracking" data-order="${order.id}">
                    <i class="fas fa-eye"></i>
                </button>
            </td>
        `;
        
        container.appendChild(row);
    });
    
    // Add event listeners to view tracking buttons
    document.querySelectorAll('.view-admin-tracking').forEach(button => {
        button.addEventListener('click', function() {
            const orderId = this.getAttribute('data-order');
            showTrackingDetails(orderId);
        });
    });
}

function updateAdminReports() {
    // Calculate statistics
    const totalUsers = registeredUsers.length;
    const usersWithOrders = registeredUsers.filter(user => orders[user.id] && orders[user.id].length > 0).length;
    
    // Calculate total orders and revenue
    let totalOrders = 0;
    let totalRevenue = 0;
    
    Object.values(orders).forEach(userOrders => {
        totalOrders += userOrders.length;
        userOrders.forEach(order => {
            totalRevenue += order.total;
        });
    });
    
    // Update statistics cards
    document.getElementById('totalUsers').textContent = totalUsers;
    document.getElementById('usersWithOrders').textContent = usersWithOrders;
    document.getElementById('totalOrders').textContent = totalOrders;
    document.getElementById('totalRevenue').textContent = `Rp ${totalRevenue.toLocaleString()}`;
    
    // Calculate role distribution
    const roleDistribution = {};
    registeredUsers.forEach(user => {
        roleDistribution[user.role] = (roleDistribution[user.role] || 0) + 1;
    });
    
    // Create role distribution chart
    const roleCtx = document.getElementById('roleDistributionChart').getContext('2d');
    if (roleCtx) {
        new Chart(roleCtx, {
            type: 'pie',
            data: {
                labels: Object.keys(roleDistribution),
                datasets: [{
                    data: Object.values(roleDistribution),
                    backgroundColor: [
                        '#0d6efd',
                        '#198754',
                        '#ffc107',
                        '#dc3545',
                        '#6c757d'
                    ]
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }
    
    // Create orders trend chart (sample data)
    const ordersCtx = document.getElementById('ordersTrendChart').getContext('2d');
    if (ordersCtx) {
        new Chart(ordersCtx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun'],
                datasets: [{
                    label: 'Jumlah Pesanan',
                    data: [12, 19, 15, 25, 22, 30],
                    borderColor: '#0d6efd',
                    backgroundColor: 'rgba(13, 110, 253, 0.1)',
                    fill: true
                }]
            },
            options: {
                responsive: true,
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }
    
    // Update detailed report table
    updateDetailedReportTable();
}

function updateDetailedReportTable() {
    const container = document.getElementById('detailedReportTable');
    if (!container) return;
    
    container.innerHTML = '';
    
    // Calculate statistics by role
    const roleStats = {};
    
    registeredUsers.forEach(user => {
        const role = user.role;
        if (!roleStats[role]) {
            roleStats[role] = {
                totalUsers: 0,
                usersWithOrders: 0,
                totalOrders: 0
            };
        }
        
        roleStats[role].totalUsers++;
        const userOrders = orders[user.id] || [];
        if (userOrders.length > 0) {
            roleStats[role].usersWithOrders++;
            roleStats[role].totalOrders += userOrders.length;
        }
    });
    
    // Create table rows
    Object.keys(roleStats).forEach(role => {
        const stats = roleStats[role];
        const activePercentage = ((stats.usersWithOrders / stats.totalUsers) * 100).toFixed(1);
        const avgOrdersPerUser = stats.totalOrders / stats.totalUsers;
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>${role}</strong></td>
            <td>${stats.totalUsers}</td>
            <td>${stats.usersWithOrders}</td>
            <td>${activePercentage}%</td>
            <td>${stats.totalOrders}</td>
            <td>${avgOrdersPerUser.toFixed(1)}</td>
        `;
        
        container.appendChild(row);
    });
}

// Export functions
function exportUsersData() {
    const csvContent = "data:text/csv;charset=utf-8," 
        + "ID,Nama,Email,Peran,Lokasi,Status Pemesanan,Total Pesanan,Tanggal Daftar\n"
        + registeredUsers.map(user => {
            const hasOrders = orders[user.id] && orders[user.id].length > 0;
            const totalOrders = orders[user.id] ? orders[user.id].length : 0;
            return `${user.id},"${user.nama}","${user.email}","${user.role}","${user.lokasi}","${hasOrders ? 'Sudah Pesan' : 'Belum Pesan'}",${totalOrders},"${user.tanggalDaftar || '2024-01-01'}"`;
        }).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "data_pengguna_sitta.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    showAlert('Data pengguna berhasil di-export!', 'success');
}

function exportOrdersData() {
    let csvContent = "data:text/csv;charset=utf-8,No DO,Nama,Status,Ekspedisi,Tanggal Kirim,Total,Jumlah Item\n";
    
    // Collect all orders
    const allOrders = [];
    Object.keys(orders).forEach(userId => {
        if (orders[userId]) {
            orders[userId].forEach(order => {
                const user = registeredUsers.find(u => u.id == userId);
                if (user) {
                    allOrders.push({
                        id: order.id,
                        userName: user.nama,
                        status: order.status,
                        ekspedisi: '-',
                        tanggalKirim: order.date.split('T')[0],
                        total: order.total,
                        itemCount: order.items.reduce((sum, item) => sum + item.quantity, 0)
                    });
                }
            });
        }
    });
    
    // Add tracking data
    Object.values(userTracking).forEach(tracking => {
        allOrders.push({
            id: tracking.nomorDO,
            userName: tracking.nama,
            status: tracking.status,
            ekspedisi: tracking.ekspedisi,
            tanggalKirim: tracking.tanggalKirim,
            total: tracking.total.replace('Rp ', ''),
            itemCount: 1
        });
    });
    
    csvContent += allOrders.map(order => 
        `"${order.id}","${order.userName}","${order.status}","${order.ekspedisi}","${order.tanggalKirim}","${order.total}","${order.itemCount}"`
    ).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "data_pemesanan_sitta.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    showAlert('Data pemesanan berhasil di-export!', 'success');
}

function exportReportData() {
    const totalUsers = registeredUsers.length;
    const usersWithOrders = registeredUsers.filter(user => orders[user.id] && orders[user.id].length > 0).length;
    
    let totalOrders = 0;
    let totalRevenue = 0;
    Object.values(orders).forEach(userOrders => {
        totalOrders += userOrders.length;
        userOrders.forEach(order => {
            totalRevenue += order.total;
        });
    });
    
    const csvContent = "data:text/csv;charset=utf-8," 
        + "Laporan Statistik SITTA\n\n"
        + "Metrik,Nilai\n"
        + `Total Pengguna,${totalUsers}\n`
        + `Pengguna dengan Pesanan,${usersWithOrders}\n`
        + `Total Pesanan,${totalOrders}\n`
        + `Total Pendapatan,Rp ${totalRevenue.toLocaleString()}\n`
        + `Persentase Pengguna Aktif,${((usersWithOrders / totalUsers) * 100).toFixed(1)}%\n\n`
        + "Distribusi Peran Pengguna\n"
        + "Peran,Jumlah Pengguna\n";
    
    // Add role distribution
    const roleDistribution = {};
    registeredUsers.forEach(user => {
        roleDistribution[user.role] = (roleDistribution[user.role] || 0) + 1;
    });
    
    const roleData = Object.keys(roleDistribution).map(role => 
        `"${role}",${roleDistribution[role]}`
    ).join("\n");
    
    const fullCsvContent = csvContent + roleData;
    
    const encodedUri = encodeURI(fullCsvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "laporan_statistik_sitta.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    showAlert('Laporan statistik berhasil di-export!', 'success');
}

function showAlert(message, type) {
    // Create alert element
    const alert = document.createElement('div');
    alert.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
    alert.style.top = '20px';
    alert.style.right = '20px';
    alert.style.zIndex = '9999';
    alert.style.minWidth = '300px';
    
    alert.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    // Add to page
    document.body.appendChild(alert);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (alert.parentNode) {
            alert.parentNode.removeChild(alert);
        }
    }, 5000);
}

// Fungsi untuk inisialisasi data contoh
function initializeDemoData() {
    // Pastikan data tracking contoh tersedia untuk user Rina dan Agus
    if (!userTracking['2023001234']) {
        userTracking['2023001234'] = dataTracking['2023001234'];
    }
    if (!userTracking['2023005678']) {
        userTracking['2023005678'] = dataTracking['2023005678'];
    }
    
    // Tambahkan beberapa pesanan contoh untuk user Rina dan Agus
    if (!orders[1]) {
        orders[1] = [{
            id: 'ORD20240001',
            userId: 1,
            items: [{
                ...dataBahanAjar[0],
                quantity: 1,
                price: calculatePrice(dataBahanAjar[0])
            }],
            total: calculatePrice(dataBahanAjar[0]),
            date: '2024-08-20T10:00:00Z',
            status: 'Selesai'
        }];
    }
    
    if (!orders[2]) {
        orders[2] = [{
            id: 'ORD20240002',
            userId: 2,
            items: [{
                ...dataBahanAjar[1],
                quantity: 2,
                price: calculatePrice(dataBahanAjar[1])
            }],
            total: calculatePrice(dataBahanAjar[1]) * 2,
            date: '2024-08-22T14:30:00Z',
            status: 'Dalam Perjalanan'
        }];
    }
    
    // Simpan ke localStorage
    localStorage.setItem('userTracking', JSON.stringify(userTracking));
    localStorage.setItem('orders', JSON.stringify(orders));
}

// Panggil fungsi inisialisasi data contoh
initializeDemoData();