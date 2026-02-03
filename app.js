// ===================================
// RENT MEDUSA - MAIN JAVASCRIPT
// Comprehensive Application Logic
// ===================================

// ============ GLOBAL STATE ============
const APP_STATE = {
    currentUser: null,
    isAdmin: false,
    products: [],
    bookings: [],
    users: [],
    messages: [],
    chatConversations: [],
    currentProduct: null,
    cart: []
};

// ============ SAMPLE DATA ============
const SAMPLE_PRODUCTS = [
    {
        id: 1,
        name: 'Qızılı Axşam Geyimi',
        category: 'evening',
        price: 250,
        brand: 'Versace',
        description: 'Lüks qızılı axşam geyimi. Xüsusi gecələr üçün mükəmməl seçim.',
        image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=400&h=533&fit=crop',
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
        available: true,
        bookedDates: []
    },
    {
        id: 2,
        name: 'Qara Kokteyl Geyimi',
        category: 'cocktail',
        price: 180,
        brand: 'Dior',
        description: 'Zərif qara kokteyl geyimi. Hər tədbirə uyğun.',
        image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=400&h=533&fit=crop',
        sizes: ['S', 'M', 'L'],
        available: true,
        bookedDates: []
    },
    {
        id: 3,
        name: 'Ağ Toy Geyimi',
        category: 'wedding',
        price: 350,
        brand: 'Vera Wang',
        description: 'Premium ağ toy geyimi. Sizin xüsusi gününüz üçün.',
        image: 'https://images.unsplash.com/photo-1594552072238-c2f3f5cec8bc?w=400&h=533&fit=crop',
        sizes: ['XS', 'S', 'M', 'L'],
        available: true,
        bookedDates: []
    },
    {
        id: 4,
        name: 'Qırmızı Balo Geyimi',
        category: 'prom',
        price: 220,
        brand: 'Sherri Hill',
        description: 'Parlaq qırmızı balo geyimi. Unutulmaz axşam üçün.',
        image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=400&h=533&fit=crop&sat=-50&hue=180',
        sizes: ['S', 'M', 'L', 'XL'],
        available: true,
        bookedDates: []
    },
    {
        id: 5,
        name: 'Göy Axşam Geyimi',
        category: 'evening',
        price: 280,
        brand: 'Elie Saab',
        description: 'Göy rəngli premium axşam geyimi.',
        image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=400&h=533&fit=crop&sat=-30&hue=220',
        sizes: ['XS', 'S', 'M', 'L'],
        available: true,
        bookedDates: []
    },
    {
        id: 6,
        name: 'Çəhrayı Kokteyl Geyimi',
        category: 'cocktail',
        price: 190,
        brand: 'Marchesa',
        description: 'Romantik çəhrayı kokteyl geyimi.',
        image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=400&h=533&fit=crop&sat=-20&hue=340',
        sizes: ['S', 'M', 'L'],
        available: true,
        bookedDates: []
    }
];

// ============ UTILITY FUNCTIONS ============
function generateId() {
    return '_' + Math.random().toString(36).substr(2, 9);
}

function formatDate(date) {
    return new Date(date).toLocaleDateString('az-AZ', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

function calculateDays(startDate, endDate) {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end - start);
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
}

function getCategoryName(category) {
    const categories = {
        'evening': 'Axşam Geyimləri',
        'cocktail': 'Kokteyl Geyimləri',
        'wedding': 'Toy Geyimləri',
        'prom': 'Balo Geyimləri'
    };
    return categories[category] || category;
}

// ============ LOCAL STORAGE ============
function saveToStorage(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

function getFromStorage(key) {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : null;
}

function initializeStorage() {
    if (!getFromStorage('products')) {
        saveToStorage('products', SAMPLE_PRODUCTS);
    }
    if (!getFromStorage('bookings')) {
        saveToStorage('bookings', []);
    }
    if (!getFromStorage('users')) {
        saveToStorage('users', []);
    }
    if (!getFromStorage('messages')) {
        saveToStorage('messages', []);
    }
    if (!getFromStorage('chatConversations')) {
        saveToStorage('chatConversations', []);
    }
    
    APP_STATE.products = getFromStorage('products');
    APP_STATE.bookings = getFromStorage('bookings');
    APP_STATE.users = getFromStorage('users');
    APP_STATE.messages = getFromStorage('messages');
    APP_STATE.chatConversations = getFromStorage('chatConversations');
}

// ============ AUTHENTICATION ============
function register(name, email, phone, password) {
    const users = getFromStorage('users') || [];
    
    if (users.find(u => u.email === email)) {
        showNotification('Bu e-poçt artıq qeydiyyatdan keçib', 'error');
        return false;
    }
    
    const newUser = {
        id: generateId(),
        name,
        email,
        phone,
        password,
        registeredAt: new Date().toISOString()
    };
    
    users.push(newUser);
    saveToStorage('users', users);
    APP_STATE.users = users;
    
    showNotification('Qeydiyyat uğurla tamamlandı! İndi daxil ola bilərsiniz.', 'success');
    return true;
}

function login(email, password) {
    const users = getFromStorage('users') || [];
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        APP_STATE.currentUser = user;
        saveToStorage('currentUser', user);
        showNotification(`Xoş gəldiniz, ${user.name}!`, 'success');
        closeAuthModal();
        updateAuthUI();
        return true;
    }
    
    showNotification('E-poçt və ya şifrə yanlışdır', 'error');
    return false;
}

function logout() {
    APP_STATE.currentUser = null;
    localStorage.removeItem('currentUser');
    showNotification('Çıxış edildi', 'success');
    updateAuthUI();
    window.location.href = 'index.html';
}

function adminLogin(username, password) {
    if (username === 'admin' && password === '1234') {
        APP_STATE.isAdmin = true;
        saveToStorage('adminSession', true);
        showNotification('Admin girişi uğurlu', 'success');
        window.location.href = 'admin-panel.html';
        return true;
    }
    showNotification('İstifadəçi adı və ya şifrə yanlışdır', 'error');
    return false;
}

function adminLogout() {
    APP_STATE.isAdmin = false;
    localStorage.removeItem('adminSession');
    window.location.href = 'admin-login.html';
}

function checkAdminSession() {
    const isAdmin = getFromStorage('adminSession');
    if (isAdmin) {
        APP_STATE.isAdmin = true;
    }
    return isAdmin;
}

function updateAuthUI() {
    const loginBtn = document.getElementById('loginBtn');
    const registerBtn = document.getElementById('registerBtn');
    const authButtons = document.querySelector('.auth-buttons');
    
    if (!authButtons) return;
    
    const currentUser = getFromStorage('currentUser');
    
    if (currentUser) {
        authButtons.innerHTML = `
            <span style="color: var(--primary-gold); margin-right: 1rem;">${currentUser.name}</span>
            <button class="btn-auth" onclick="logout()">Çıxış</button>
        `;
    }
}

// ============ NOTIFICATION SYSTEM ============
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 30px;
        background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 16px rgba(0,0,0,0.3);
        z-index: 9999;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ============ AI CHATBOT ============
const AI_RESPONSES = {
    greetings: [
        'Salam! Rent Medusa AI köməkçisiyəm. Sizə necə kömək edə bilərəm? 👗',
        'Xoş gəlmisiniz! Mən sizə geyim seçimində və kirayə prosesində kömək edə bilərəm. 🌟',
        'Salam! Lüks geyimlərimiz haqqında məlumat almaq istərdiniz? ✨'
    ],
    products: [
        'Bizdə axşam geyimləri, kokteyl geyimləri, toy və balo geyimləri var. Hansı kateqoriya sizi maraqlandırır?',
        'Kataloqda 50-dən çox premium geyim var. Ölçü və ya rəng üzrə tövsiyə istəyirsiniz?',
        'Xüsusi günləriniz üçün eksklyuziv geyimlər təklif edirik. Hansı tədbir üçün geyim axtarırsınız?'
    ],
    booking: [
        'Rezervasiya çox asandır! Geyimi seçin, tarixi təyin edin və biz qalanını həll edərik. 📅',
        'Kirayə müddəti minimum 1 gün, maksimum 7 gündür. Çatdırılma pulsuzdur!',
        'Rezervasiya üçün sadəcə geyimi seçib "Kirayə et" düyməsinə basın. Biz sizinlə əlaqə saxlayacağıq. ✅'
    ],
    pricing: [
        'Qiymətlər günlük 150-350 AZN arasında dəyişir. Depozit məbləği geyim dəyərinin 50%-i qədərdir.',
        'Çatdırılma Bakı daxilində pulsuzdur. Təmizlik xidməti qiymətə daxildir. 🎁',
        'Premium geyimlərimiz əlverişli qiymətlərlə kirayə verilir. Bütün geyimlər təmiz və ütülü halda təqdim olunur.'
    ],
    default: [
        'Mənim tövsiyəm: kataloqda gözəl geyimlərə baxın! 👗',
        'Sualınızı başa düşmədim. Məhsullar, qiymətlər və ya rezervasiya haqqında soruşa bilərsiniz.',
        'Sizə necə kömək edə bilərəm? Geyimlər, qiymətlər və ya kirayə prosesi haqqında məlumat verə bilərəm. 💫'
    ]
};

function getAIResponse(userMessage) {
    const message = userMessage.toLowerCase();
    
    // Greetings
    if (message.match(/salam|salamlar|hello|hi|xoş/)) {
        return AI_RESPONSES.greetings[Math.floor(Math.random() * AI_RESPONSES.greetings.length)];
    }
    
    // Products
    if (message.match(/geyim|kataloq|məhsul|nə var|göstər/)) {
        return AI_RESPONSES.products[Math.floor(Math.random() * AI_RESPONSES.products.length)];
    }
    
    // Booking
    if (message.match(/kirayə|rezervasiya|necə|sifariş|book/)) {
        return AI_RESPONSES.booking[Math.floor(Math.random() * AI_RESPONSES.booking.length)];
    }
    
    // Pricing
    if (message.match(/qiymət|nə qədər|pul|ödə|çatdırılma/)) {
        return AI_RESPONSES.pricing[Math.floor(Math.random() * AI_RESPONSES.pricing.length)];
    }
    
    // Size specific
    if (message.match(/ölçü|size|s|m|l|xl/)) {
        return 'Bütün geyimlərdə XS, S, M, L və XL ölçüləri mövcuddur. Kataloqda daha ətraflı məlumat tapa bilərsiniz. 📏';
    }
    
    // Contact
    if (message.match(/əlaqə|telefon|ünvan|harada/)) {
        return 'Bizimlə əlaqə: +994 XX XXX XX XX və ya qulievramazan@gmail.com. 28 Mall, Bakı. 📍';
    }
    
    // Help
    if (message.match(/kömək|help|yardım/)) {
        return 'Mən sizə məhsullar, qiymətlər, rezervasiya və çatdırılma haqqında məlumat verə bilərəm. Nə bilmək istərdiniz? 🤝';
    }
    
    // Default response
    return AI_RESPONSES.default[Math.floor(Math.random() * AI_RESPONSES.default.length)];
}

// ============ CHAT FUNCTIONALITY ============
function initChat() {
    const chatButton = document.getElementById('chatButton');
    const chatWidget = document.getElementById('chatWidget');
    const chatClose = document.getElementById('chatClose');
    const chatSend = document.getElementById('chatSend');
    const chatInput = document.getElementById('chatInput');
    const chatBody = document.getElementById('chatBody');
    
    if (!chatButton) return;
    
    chatButton.addEventListener('click', () => {
        chatWidget.classList.add('active');
    });
    
    if (chatClose) {
        chatClose.addEventListener('click', () => {
            chatWidget.classList.remove('active');
        });
    }
    
    function sendMessage() {
        const message = chatInput.value.trim();
        if (!message) return;
        
        // Add user message
        addChatMessage(message, 'user');
        chatInput.value = '';
        
        // Simulate AI thinking
        setTimeout(() => {
            const botResponse = getAIResponse(message);
            addChatMessage(botResponse, 'bot');
            
            // Save conversation for admin
            saveConversation(message, botResponse);
        }, 1000);
    }
    
    if (chatSend) {
        chatSend.addEventListener('click', sendMessage);
    }
    
    if (chatInput) {
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
}

function addChatMessage(message, type) {
    const chatBody = document.getElementById('chatBody');
    if (!chatBody) return;
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-message ${type}-message`;
    messageDiv.innerHTML = `
        <div class="message-content">${message}</div>
    `;
    
    chatBody.appendChild(messageDiv);
    chatBody.scrollTop = chatBody.scrollHeight;
}

function saveConversation(userMessage, botResponse) {
    const conversations = getFromStorage('chatConversations') || [];
    const currentUser = getFromStorage('currentUser');
    
    const conversation = {
        id: generateId(),
        userId: currentUser ? currentUser.id : 'guest_' + Date.now(),
        userName: currentUser ? currentUser.name : 'Qonaq',
        userMessage,
        botResponse,
        timestamp: new Date().toISOString()
    };
    
    conversations.push(conversation);
    saveToStorage('chatConversations', conversations);
    APP_STATE.chatConversations = conversations;
}

// ============ PRODUCTS DISPLAY ============
function displayProducts(containerId, products, limit = null) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    const productsToShow = limit ? products.slice(0, limit) : products;
    
    container.innerHTML = productsToShow.map(product => `
        <div class="product-card" onclick="viewProduct(${product.id})">
            <div class="product-image">
                ${product.available ? '' : '<div class="product-badge">Kirayədə</div>'}
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </div>
            <div class="product-info">
                <div class="product-category">${getCategoryName(product.category)}</div>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-price">${product.price} AZN <span>/ gün</span></div>
                <button class="btn btn-primary btn-block" onclick="event.stopPropagation(); goToBooking(${product.id})">
                    Kirayə Et
                </button>
            </div>
        </div>
    `).join('');
}

function filterProducts() {
    const products = getFromStorage('products') || [];
    let filtered = [...products];
    
    // Category filter
    const categoryCheckboxes = document.querySelectorAll('input[name="category"]:checked');
    if (categoryCheckboxes.length > 0 && !Array.from(categoryCheckboxes).some(cb => cb.value === 'all')) {
        const categories = Array.from(categoryCheckboxes).map(cb => cb.value);
        filtered = filtered.filter(p => categories.includes(p.category));
    }
    
    // Price filter
    const priceRadio = document.querySelector('input[name="price"]:checked');
    if (priceRadio && priceRadio.value !== 'all') {
        const [min, max] = priceRadio.value.split('-').map(v => v === '+' ? Infinity : parseInt(v));
        filtered = filtered.filter(p => p.price >= min && (max === Infinity || p.price <= max));
    }
    
    // Availability filter
    const availabilityCheckbox = document.querySelector('input[name="availability"]:checked');
    if (availabilityCheckbox) {
        filtered = filtered.filter(p => p.available);
    }
    
    // Sort
    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) {
        const sortValue = sortSelect.value;
        if (sortValue === 'price-low') {
            filtered.sort((a, b) => a.price - b.price);
        } else if (sortValue === 'price-high') {
            filtered.sort((a, b) => b.price - a.price);
        } else if (sortValue === 'newest') {
            filtered.reverse();
        }
    }
    
    // Update results count
    const resultsCount = document.getElementById('resultsCount');
    if (resultsCount) {
        resultsCount.textContent = `Məhsul tapıldı: ${filtered.length}`;
    }
    
    displayProducts('catalogProducts', filtered);
}

function viewProduct(productId) {
    saveToStorage('currentProduct', productId);
    window.location.href = 'product.html';
}

function goToBooking(productId) {
    saveToStorage('currentProduct', productId);
    window.location.href = 'booking.html';
}

// ============ PRODUCT DETAIL PAGE ============
function initProductDetail() {
    const productId = getFromStorage('currentProduct');
    if (!productId) {
        window.location.href = 'catalog.html';
        return;
    }
    
    const products = getFromStorage('products') || [];
    const product = products.find(p => p.id === productId);
    
    if (!product) {
        window.location.href = 'catalog.html';
        return;
    }
    
    document.getElementById('productTitle').textContent = product.name;
    document.getElementById('productPrice').textContent = `${product.price} AZN / gün`;
    document.getElementById('productDescription').innerHTML = `<p>${product.description}</p>`;
    
    const mainImage = document.getElementById('mainProductImage');
    mainImage.src = product.image;
    mainImage.alt = product.name;
    
    // Specs
    const specsHtml = `
        <li>Brend: ${product.brand}</li>
        <li>Kateqoriya: ${getCategoryName(product.category)}</li>
        <li>Mövcud ölçülər: ${product.sizes.join(', ')}</li>
        <li>Professional təmizlənib</li>
        <li>Premium keyfiyyət</li>
    `;
    document.getElementById('productSpecs').innerHTML = specsHtml;
    
    // Calendar
    generateCalendar(product.bookedDates);
    
    // Rent button
    const rentBtn = document.getElementById('rentNowBtn');
    if (rentBtn) {
        rentBtn.onclick = () => goToBooking(productId);
    }
}

function generateCalendar(bookedDates = []) {
    const calendar = document.getElementById('rentalCalendar');
    if (!calendar) return;
    
    const today = new Date();
    const nextMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0);
    const daysInMonth = nextMonth.getDate();
    
    let calendarHtml = '';
    for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(today.getFullYear(), today.getMonth(), day);
        const dateStr = date.toISOString().split('T')[0];
        const isBooked = bookedDates.includes(dateStr);
        const isPast = date < today;
        
        calendarHtml += `
            <div class="calendar-day ${isBooked || isPast ? 'booked' : 'available'}">${day}</div>
        `;
    }
    
    calendar.innerHTML = calendarHtml;
}

// ============ BOOKING PAGE ============
function initBooking() {
    const productId = getFromStorage('currentProduct');
    if (!productId) {
        window.location.href = 'catalog.html';
        return;
    }
    
    const products = getFromStorage('products') || [];
    const product = products.find(p => p.id === productId);
    
    if (!product) {
        window.location.href = 'catalog.html';
        return;
    }
    
    // Fill summary
    document.getElementById('summaryImage').src = product.image;
    document.getElementById('summaryTitle').textContent = product.name;
    document.getElementById('summaryCategory').textContent = getCategoryName(product.category);
    document.getElementById('dailyPrice').textContent = `${product.price} AZN`;
    
    // Pre-fill user data if logged in
    const currentUser = getFromStorage('currentUser');
    if (currentUser) {
        document.getElementById('fullName').value = currentUser.name;
        document.getElementById('email').value = currentUser.email;
        document.getElementById('phone').value = currentUser.phone || '';
    }
    
    // Set minimum date to today
    const startDate = document.getElementById('startDate');
    const endDate = document.getElementById('endDate');
    const today = new Date().toISOString().split('T')[0];
    startDate.min = today;
    endDate.min = today;
    
    // Calculate totals on date change
    [startDate, endDate].forEach(input => {
        input.addEventListener('change', calculateBookingTotal);
    });
    
    // Handle form submit
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', handleBookingSubmit);
    }
}

function calculateBookingTotal() {
    const productId = getFromStorage('currentProduct');
    const products = getFromStorage('products') || [];
    const product = products.find(p => p.id === productId);
    
    if (!product) return;
    
    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;
    
    if (!startDate || !endDate) return;
    
    const days = calculateDays(startDate, endDate);
    const rentalTotal = product.price * days;
    const deposit = rentalTotal * 0.5;
    const grandTotal = rentalTotal + deposit;
    
    document.getElementById('totalDays').textContent = days;
    document.getElementById('rentalTotal').textContent = `${rentalTotal} AZN`;
    document.getElementById('depositAmount').textContent = `${deposit} AZN`;
    document.getElementById('grandTotal').textContent = `${grandTotal} AZN`;
}

function handleBookingSubmit(e) {
    e.preventDefault();
    
    const productId = getFromStorage('currentProduct');
    const products = getFromStorage('products') || [];
    const product = products.find(p => p.id === productId);
    
    const booking = {
        id: generateId(),
        bookingNumber: 'RM' + Date.now().toString().slice(-6),
        productId: product.id,
        productName: product.name,
        productImage: product.image,
        customerName: document.getElementById('fullName').value,
        customerPhone: document.getElementById('phone').value,
        customerEmail: document.getElementById('email').value,
        startDate: document.getElementById('startDate').value,
        endDate: document.getElementById('endDate').value,
        size: document.getElementById('size').value,
        address: document.getElementById('address').value,
        notes: document.getElementById('notes').value,
        status: 'Yeni',
        createdAt: new Date().toISOString(),
        totalAmount: calculateTotalAmount(product.price)
    };
    
    // Check if dates are already booked
    const existingBookings = getFromStorage('bookings') || [];
    const isDateBooked = existingBookings.some(b => {
        if (b.productId !== productId) return false;
        const bookingStart = new Date(b.startDate);
        const bookingEnd = new Date(b.endDate);
        const newStart = new Date(booking.startDate);
        const newEnd = new Date(booking.endDate);
        
        return (newStart <= bookingEnd && newEnd >= bookingStart);
    });
    
    if (isDateBooked) {
        showNotification('Bu tarixlər artıq rezerv edilib. Başqa tarix seçin.', 'error');
        return;
    }
    
    // Save booking
    existingBookings.push(booking);
    saveToStorage('bookings', existingBookings);
    APP_STATE.bookings = existingBookings;
    
    // Show success modal
    document.getElementById('bookingNumber').textContent = booking.bookingNumber;
    const successModal = document.getElementById('successModal');
    successModal.style.display = 'flex';
    
    // Send email notification (using EmailJS if configured)
    sendBookingEmail(booking);
}

function calculateTotalAmount(dailyPrice) {
    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;
    const days = calculateDays(startDate, endDate);
    return dailyPrice * days;
}

function sendBookingEmail(booking) {
    // This would integrate with EmailJS
    console.log('Booking email sent:', booking);
}

// ============ CONTACT FORM ============
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const message = {
            id: generateId(),
            name: document.getElementById('contactName').value,
            email: document.getElementById('contactEmail').value,
            phone: document.getElementById('contactPhone').value,
            subject: document.getElementById('contactSubject').value,
            message: document.getElementById('contactMessage').value,
            timestamp: new Date().toISOString(),
            read: false
        };
        
        const messages = getFromStorage('messages') || [];
        messages.push(message);
        saveToStorage('messages', messages);
        APP_STATE.messages = messages;
        
        // Show success modal
        document.getElementById('contactSuccessModal').style.display = 'flex';
        contactForm.reset();
        
        // Send email (EmailJS integration)
        sendContactEmail(message);
    });
}

function sendContactEmail(message) {
    // EmailJS integration here
    // For now, just log
    console.log('Contact email sent:', message);
}

// ============ AUTH MODAL ============
function initAuthModal() {
    const authModal = document.getElementById('authModal');
    const loginBtn = document.getElementById('loginBtn');
    const registerBtn = document.getElementById('registerBtn');
    const modalClose = document.getElementById('modalClose');
    const showRegister = document.getElementById('showRegister');
    const showLogin = document.getElementById('showLogin');
    
    if (loginBtn) {
        loginBtn.addEventListener('click', () => {
            openAuthModal('login');
        });
    }
    
    if (registerBtn) {
        registerBtn.addEventListener('click', () => {
            openAuthModal('register');
        });
    }
    
    if (modalClose) {
        modalClose.addEventListener('click', closeAuthModal);
    }
    
    if (showRegister) {
        showRegister.addEventListener('click', (e) => {
            e.preventDefault();
            switchAuthForm('register');
        });
    }
    
    if (showLogin) {
        showLogin.addEventListener('click', (e) => {
            e.preventDefault();
            switchAuthForm('login');
        });
    }
    
    // Login form
    const loginFormSubmit = document.getElementById('loginFormSubmit');
    if (loginFormSubmit) {
        loginFormSubmit.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;
            login(email, password);
        });
    }
    
    // Register form
    const registerFormSubmit = document.getElementById('registerFormSubmit');
    if (registerFormSubmit) {
        registerFormSubmit.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('regName').value;
            const email = document.getElementById('regEmail').value;
            const phone = document.getElementById('regPhone').value;
            const password = document.getElementById('regPassword').value;
            
            if (register(name, email, phone, password)) {
                setTimeout(() => switchAuthForm('login'), 1500);
            }
        });
    }
    
    // Close on outside click
    authModal?.addEventListener('click', (e) => {
        if (e.target === authModal) {
            closeAuthModal();
        }
    });
}

function openAuthModal(type = 'login') {
    const authModal = document.getElementById('authModal');
    authModal.style.display = 'flex';
    switchAuthForm(type);
}

function closeAuthModal() {
    const authModal = document.getElementById('authModal');
    authModal.style.display = 'none';
}

function switchAuthForm(type) {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    if (type === 'login') {
        loginForm.classList.remove('hidden');
        registerForm.classList.add('hidden');
    } else {
        loginForm.classList.add('hidden');
        registerForm.classList.remove('hidden');
    }
}

// ============ ADMIN PANEL ============
function initAdminPanel() {
    if (!checkAdminSession()) {
        window.location.href = 'admin-login.html';
        return;
    }
    
    loadAdminData();
    initAdminNavigation();
    initAdminForms();
    
    // Logout
    const logoutBtn = document.getElementById('adminLogout');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', adminLogout);
    }
}

function loadAdminData() {
    APP_STATE.products = getFromStorage('products') || [];
    APP_STATE.bookings = getFromStorage('bookings') || [];
    APP_STATE.users = getFromStorage('users') || [];
    APP_STATE.messages = getFromStorage('messages') || [];
    APP_STATE.chatConversations = getFromStorage('chatConversations') || [];
    
    updateAdminStats();
    loadRecentBookings();
    loadRecentMessages();
}

function updateAdminStats() {
    document.getElementById('totalProducts').textContent = APP_STATE.products.length;
    document.getElementById('totalBookings').textContent = APP_STATE.bookings.length;
    document.getElementById('totalUsers').textContent = APP_STATE.users.length;
    
    const totalRevenue = APP_STATE.bookings.reduce((sum, b) => sum + (b.totalAmount || 0), 0);
    document.getElementById('totalRevenue').textContent = `${totalRevenue} AZN`;
}

function loadRecentBookings() {
    const recent = APP_STATE.bookings.slice(-5).reverse();
    const container = document.getElementById('recentBookings');
    
    if (!container) return;
    
    container.innerHTML = recent.map(booking => `
        <div style="padding: 0.75rem; background: var(--dark-surface); border-radius: 8px; margin-bottom: 0.5rem;">
            <strong>${booking.customerName}</strong><br>
            <small style="color: var(--text-muted);">${booking.productName} - ${formatDate(booking.startDate)}</small>
        </div>
    `).join('') || '<p style="color: var(--text-muted);">Hələ rezervasiya yoxdur</p>';
}

function loadRecentMessages() {
    const recent = APP_STATE.messages.slice(-5).reverse();
    const container = document.getElementById('recentMessages');
    
    if (!container) return;
    
    container.innerHTML = recent.map(msg => `
        <div style="padding: 0.75rem; background: var(--dark-surface); border-radius: 8px; margin-bottom: 0.5rem;">
            <strong>${msg.name}</strong><br>
            <small style="color: var(--text-muted);">${msg.message.substring(0, 50)}...</small>
        </div>
    `).join('') || '<p style="color: var(--text-muted);">Hələ mesaj yoxdur</p>';
}

function initAdminNavigation() {
    const navItems = document.querySelectorAll('.admin-nav-item');
    const sections = document.querySelectorAll('.admin-section');
    
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const sectionId = item.dataset.section;
            
            navItems.forEach(nav => nav.classList.remove('active'));
            sections.forEach(sec => sec.classList.remove('active'));
            
            item.classList.add('active');
            document.getElementById(sectionId).classList.add('active');
            
            document.getElementById('pageTitle').textContent = item.querySelector('span').textContent;
            
            // Load section data
            loadSectionData(sectionId);
        });
    });
}

function loadSectionData(sectionId) {
    switch(sectionId) {
        case 'products':
            loadAdminProducts();
            break;
        case 'bookings':
            loadAdminBookings();
            break;
        case 'chats':
            loadAdminChats();
            break;
        case 'messages':
            loadAdminMessages();
            break;
        case 'users':
            loadAdminUsers();
            break;
    }
}

function loadAdminProducts() {
    const tbody = document.getElementById('productsTable');
    if (!tbody) return;
    
    tbody.innerHTML = APP_STATE.products.map(product => `
        <tr>
            <td><img src="${product.image}" alt="${product.name}"></td>
            <td>${product.name}</td>
            <td>${getCategoryName(product.category)}</td>
            <td>${product.price} AZN</td>
            <td><span class="status-badge ${product.available ? 'approved' : 'cancelled'}">${product.available ? 'Mövcud' : 'Kirayədə'}</span></td>
            <td>
                <div class="action-buttons">
                    <button class="btn-edit" onclick="editProduct(${product.id})"><i class="fas fa-edit"></i></button>
                    <button class="btn-delete" onclick="deleteProduct(${product.id})"><i class="fas fa-trash"></i></button>
                </div>
            </td>
        </tr>
    `).join('');
}

function loadAdminBookings(filter = 'all') {
    const tbody = document.getElementById('bookingsTable');
    if (!tbody) return;
    
    let bookings = APP_STATE.bookings;
    if (filter !== 'all') {
        bookings = bookings.filter(b => b.status === filter);
    }
    
    tbody.innerHTML = bookings.map(booking => `
        <tr>
            <td>${booking.bookingNumber}</td>
            <td>${booking.customerName}</td>
            <td>${booking.productName}</td>
            <td>${formatDate(booking.startDate)}</td>
            <td>${booking.totalAmount} AZN</td>
            <td><span class="status-badge ${booking.status === 'Yeni' ? 'new' : booking.status === 'Təsdiqləndi' ? 'approved' : 'cancelled'}">${booking.status}</span></td>
            <td>
                <div class="action-buttons">
                    <button class="btn-edit" onclick="changeBookingStatus('${booking.id}', 'Təsdiqləndi')"><i class="fas fa-check"></i></button>
                    <button class="btn-delete" onclick="changeBookingStatus('${booking.id}', 'Ləğv edildi')"><i class="fas fa-times"></i></button>
                </div>
            </td>
        </tr>
    `).join('');
}

function loadAdminChats() {
    const chatList = document.getElementById('adminChatList');
    if (!chatList) return;
    
    const chats = APP_STATE.chatConversations;
    const grouped = {};
    
    chats.forEach(chat => {
        if (!grouped[chat.userId]) {
            grouped[chat.userId] = [];
        }
        grouped[chat.userId].push(chat);
    });
    
    chatList.innerHTML = Object.entries(grouped).map(([userId, messages]) => {
        const lastMessage = messages[messages.length - 1];
        return `
            <div class="chat-list-item" onclick="loadChatMessages('${userId}')">
                <h4>${lastMessage.userName}</h4>
                <p>${lastMessage.userMessage.substring(0, 30)}...</p>
            </div>
        `;
    }).join('') || '<p style="color: var(--text-muted); padding: 1rem;">Hələ danışıq yoxdur</p>';
}

function loadChatMessages(userId) {
    const messages = APP_STATE.chatConversations.filter(c => c.userId === userId);
    const container = document.getElementById('adminChatMessages');
    const header = document.getElementById('activeChatUser');
    
    if (messages.length === 0) return;
    
    header.textContent = messages[0].userName;
    
    container.innerHTML = messages.map(msg => `
        <div class="chat-message user-message">
            <div class="message-content">${msg.userMessage}</div>
        </div>
        <div class="chat-message bot-message">
            <div class="message-content">${msg.botResponse}</div>
        </div>
    `).join('');
    
    container.scrollTop = container.scrollHeight;
}

function loadAdminMessages() {
    const container = document.getElementById('messagesList');
    if (!container) return;
    
    container.innerHTML = APP_STATE.messages.map(msg => `
        <div class="message-card">
            <div class="message-card-header">
                <h4>${msg.name}</h4>
                <div class="message-meta">
                    <div>${formatDate(msg.timestamp)}</div>
                    <div>${msg.subject}</div>
                </div>
            </div>
            <div class="message-card-body">
                <p><strong>Email:</strong> ${msg.email}</p>
                <p><strong>Telefon:</strong> ${msg.phone || '-'}</p>
                <p>${msg.message}</p>
            </div>
            <div class="message-card-footer">
                <button class="btn btn-sm btn-outline" onclick="deleteMessage('${msg.id}')">
                    <i class="fas fa-trash"></i> Sil
                </button>
            </div>
        </div>
    `).join('') || '<p style="color: var(--text-muted);">Hələ mesaj yoxdur</p>';
}

function loadAdminUsers() {
    const tbody = document.getElementById('usersTable');
    if (!tbody) return;
    
    tbody.innerHTML = APP_STATE.users.map(user => `
        <tr>
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${user.phone || '-'}</td>
            <td>${formatDate(user.registeredAt)}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn-delete" onclick="deleteUser('${user.id}')"><i class="fas fa-trash"></i></button>
                </div>
            </td>
        </tr>
    `).join('');
}

function initAdminForms() {
    // Add product button
    const addProductBtn = document.getElementById('addProductBtn');
    if (addProductBtn) {
        addProductBtn.addEventListener('click', () => {
            document.getElementById('productModalTitle').textContent = 'Yeni Məhsul';
            document.getElementById('productForm').reset();
            document.getElementById('productId').value = '';
            document.getElementById('productModal').style.display = 'flex';
        });
    }
    
    // Product form
    const productForm = document.getElementById('productForm');
    if (productForm) {
        productForm.addEventListener('submit', (e) => {
            e.preventDefault();
            saveProduct();
        });
    }
    
    // Filter buttons
    const filterButtons = document.querySelectorAll('.filter-buttons .btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            loadAdminBookings(btn.dataset.status);
        });
    });
    
    // Clear filters
    const clearFilters = document.getElementById('clearFilters');
    if (clearFilters) {
        clearFilters.addEventListener('click', () => {
            document.querySelectorAll('.filter-option input').forEach(input => {
                if (input.value === 'all') {
                    input.checked = true;
                } else {
                    input.checked = false;
                }
            });
        });
    }
}

function saveProduct() {
    const productId = document.getElementById('productId').value;
    const product = {
        id: productId || Date.now(),
        name: document.getElementById('productName').value,
        category: document.getElementById('productCategory').value,
        price: parseInt(document.getElementById('productPrice').value),
        brand: document.getElementById('productBrand').value,
        description: document.getElementById('productDescription').value,
        image: document.getElementById('productImage').value || 'https://via.placeholder.com/400x533',
        sizes: document.getElementById('productSizes').value.split(',').map(s => s.trim()),
        available: true,
        bookedDates: []
    };
    
    if (productId) {
        const index = APP_STATE.products.findIndex(p => p.id == productId);
        APP_STATE.products[index] = product;
    } else {
        APP_STATE.products.push(product);
    }
    
    saveToStorage('products', APP_STATE.products);
    document.getElementById('productModal').style.display = 'none';
    loadAdminProducts();
    updateAdminStats();
    showNotification('Məhsul yadda saxlanıldı', 'success');
}

function editProduct(productId) {
    const product = APP_STATE.products.find(p => p.id === productId);
    if (!product) return;
    
    document.getElementById('productModalTitle').textContent = 'Məhsulu Redaktə Et';
    document.getElementById('productId').value = product.id;
    document.getElementById('productName').value = product.name;
    document.getElementById('productCategory').value = product.category;
    document.getElementById('productPrice').value = product.price;
    document.getElementById('productBrand').value = product.brand;
    document.getElementById('productDescription').value = product.description;
    document.getElementById('productImage').value = product.image;
    document.getElementById('productSizes').value = product.sizes.join(', ');
    document.getElementById('productModal').style.display = 'flex';
}

function deleteProduct(productId) {
    if (!confirm('Bu məhsulu silmək istədiyinizdən əminsiniz?')) return;
    
    APP_STATE.products = APP_STATE.products.filter(p => p.id !== productId);
    saveToStorage('products', APP_STATE.products);
    loadAdminProducts();
    updateAdminStats();
    showNotification('Məhsul silindi', 'success');
}

function changeBookingStatus(bookingId, newStatus) {
    const booking = APP_STATE.bookings.find(b => b.id === bookingId);
    if (!booking) return;
    
    booking.status = newStatus;
    saveToStorage('bookings', APP_STATE.bookings);
    loadAdminBookings();
    showNotification('Status dəyişdirildi', 'success');
}

function deleteMessage(messageId) {
    if (!confirm('Bu mesajı silmək istədiyinizdən əminsiniz?')) return;
    
    APP_STATE.messages = APP_STATE.messages.filter(m => m.id !== messageId);
    saveToStorage('messages', APP_STATE.messages);
    loadAdminMessages();
    showNotification('Mesaj silindi', 'success');
}

function deleteUser(userId) {
    if (!confirm('Bu istifadəçini silmək istədiyinizdən əminsiniz?')) return;
    
    APP_STATE.users = APP_STATE.users.filter(u => u.id !== userId);
    saveToStorage('users', APP_STATE.users);
    loadAdminUsers();
    updateAdminStats();
    showNotification('İstifadəçi silindi', 'success');
}

// ============ ADMIN LOGIN ============
function initAdminLogin() {
    const adminLoginForm = document.getElementById('adminLoginForm');
    if (!adminLoginForm) return;
    
    adminLoginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('adminUsername').value;
        const password = document.getElementById('adminPassword').value;
        adminLogin(username, password);
    });
}

// ============ PAGE INITIALIZATION ============
document.addEventListener('DOMContentLoaded', () => {
    // Initialize storage
    initializeStorage();
    
    // Initialize chat on all pages
    initChat();
    
    // Initialize auth modal
    initAuthModal();
    
    // Update auth UI
    updateAuthUI();
    
    // Page-specific initialization
    const page = window.location.pathname.split('/').pop();
    
    switch(page) {
        case 'index.html':
        case '':
            displayProducts('featuredProducts', APP_STATE.products, 6);
            break;
            
        case 'catalog.html':
            displayProducts('catalogProducts', APP_STATE.products);
            document.getElementById('resultsCount').textContent = `Məhsul tapıldı: ${APP_STATE.products.length}`;
            
            // Add filter listeners
            document.querySelectorAll('.filter-option input').forEach(input => {
                input.addEventListener('change', filterProducts);
            });
            
            const sortSelect = document.getElementById('sortSelect');
            if (sortSelect) {
                sortSelect.addEventListener('change', filterProducts);
            }
            break;
            
        case 'product.html':
            initProductDetail();
            break;
            
        case 'booking.html':
            initBooking();
            break;
            
        case 'contact.html':
            initContactForm();
            break;
            
        case 'admin-login.html':
            initAdminLogin();
            break;
            
        case 'admin-panel.html':
            initAdminPanel();
            break;
    }
});

// Animation styles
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