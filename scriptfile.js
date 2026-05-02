// ==========================================
// TECH STORE - JavaScript Interactions
// ==========================================

// ==========================================
// 0. CONFIGURATION & TRANSLATIONS
// ==========================================
const translations = {
    ar: {
        "search-placeholder": "عن ماذا تبحث؟",
        "nav-home": "الرئيسية",
        "nav-categories": "الفئات",
        "nav-offers": "العروض الخاصة",
        "nav-brands": "العلامات التجارية",
        "nav-about": "عن المتجر",
        "nav-contact": "اتصل بنا",
        "hero-title": "أحدث المنتجات التكنولوجية",
        "hero-subtitle": "اكتشف أفضل العروض على الحواسيب والهواتف والإكسسوارات",
        "shop-now": "تسوق الآن",
        "cat-title": "تسوق حسب الفئة",
        "feat-title": "المنتجات المميزة",
        "footer-about": "عن المتجر",
        "footer-shop": "التسوق",
        "footer-support": "الدعم",
        "footer-follow": "تابعنا",
        "about-us": "من نحن",
        "terms": "الشروط والأحكام",
        "privacy": "سياسة الخصوصية",
        "cat-laptops": "الحواسيب المحمولة",
        "cat-laptops-desc": "أداء عالي وتصميم أنيق",
        "cat-desktops": "الحواسيب المكتبية",
        "cat-desktops-desc": "قوة ومتانة للعمل",
        "cat-phones": "الهواتف الذكية",
        "cat-phones-desc": "أحدث التقنيات",
        "cat-acc": "الإكسسوارات",
        "cat-acc-desc": "جودة عالية وأسعار مميزة",
        "cat-input": "أجهزة الإدخال",
        "cat-input-desc": "لوحات مفاتيح وفأرات",
        "cat-printers": "الطابعات والماسحات",
        "cat-printers-desc": "حلول طباعة مختلفة",
        "add-to-cart": "أضف للسلة"
    },
    en: {
        "search-placeholder": "What are you looking for?",
        "nav-home": "Home",
        "nav-categories": "Categories",
        "nav-offers": "Special Offers",
        "nav-brands": "Brands",
        "nav-about": "About Us",
        "nav-contact": "Contact",
        "hero-title": "Latest Tech Products",
        "hero-subtitle": "Discover the best deals on laptops, phones, and accessories",
        "shop-now": "Shop Now",
        "cat-title": "Shop by Category",
        "feat-title": "Featured Products",
        "footer-about": "About Store",
        "footer-shop": "Shopping",
        "footer-support": "Support",
        "footer-follow": "Follow Us",
        "about-us": "About Us",
        "terms": "Terms & Conditions",
        "privacy": "Privacy Policy",
        "cat-laptops": "Laptops",
        "cat-laptops-desc": "High performance & sleek design",
        "cat-desktops": "Desktops",
        "cat-desktops-desc": "Power & durability",
        "cat-phones": "Smartphones",
        "cat-phones-desc": "Latest technology",
        "cat-acc": "Accessories",
        "cat-acc-desc": "High quality & great prices",
        "cat-input": "Input Devices",
        "cat-input-desc": "Keyboards & mice",
        "cat-printers": "Printers & Scanners",
        "cat-printers-desc": "Various printing solutions",
        "add-to-cart": "Add to Cart"
    }
};

function toggleLanguage() {
    const currentLang = document.documentElement.lang === 'ar' ? 'en' : 'ar';
    applyLanguage(currentLang);
}

function applyLanguage(lang) {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    localStorage.setItem('techStoreLang', lang);

    // Update text content
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });

    // Update placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (translations[lang][key]) {
            el.placeholder = translations[lang][key];
        }
    });
}

function toggleDarkMode() {
    const isDark = document.body.classList.toggle('dark-mode');
    localStorage.setItem('techStoreDarkMode', isDark);
    updateThemeIcon(isDark);
}

function updateThemeIcon(isDark) {
    const icon = document.getElementById('themeIcon');
    if (icon) icon.textContent = isDark ? '☀️' : '🌙';
}

function initPreferences() {
    // Theme
    const savedTheme = localStorage.getItem('techStoreDarkMode') === 'true';
    if (savedTheme) {
        document.body.classList.add('dark-mode');
        updateThemeIcon(true);
    }

    // Language
    const savedLang = localStorage.getItem('techStoreLang') || 'ar';
    applyLanguage(savedLang);
}

// Initialize cart array
let cart = JSON.parse(localStorage.getItem('techCart')) || [];
let currentUser = null;

// ==========================================
// 0. PAGE NAVIGATION FUNCTIONS
// ==========================================
function navigateTo(pageId) {
    const pages = ['mainContent', 'cartPage', 'loginPage', 'termsPage', 'privacyPage', 'faqPage', 'trackOrderPage'];
    pages.forEach(p => {
        const el = document.getElementById(p);
        if (el) el.style.display = (p === pageId ? 'block' : 'none');
    });
    document.querySelector('.main-nav').classList.remove('open');
    window.scrollTo(0, 0);
}

function showHome() {
    navigateTo('mainContent');
    
    // إعادة إظهار جميع الأقسام التي قد تكون مخفية بسبب الفلترة
    document.querySelector('.hero-section').style.display = 'block';
    document.querySelector('.featured-products').style.display = 'block';
    document.getElementById('offers').style.display = 'block';
    document.getElementById('brands').style.display = 'block';
    document.querySelectorAll('.category-products-section').forEach(section => {
        section.style.display = 'block';
    });

    // إعادة ضبط نتائج البحث وإظهار كافة المنتجات
    resetSearch();
}

function showCartPage() {
    navigateTo('cartPage');
    updateCartPageDisplay();
}

function showLoginPage() {
    navigateTo('loginPage');
}

function showTermsPage() {
    navigateTo('termsPage');
}

function showPrivacyPage() {
    navigateTo('privacyPage');
}

function showAboutPage() {
    document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
    document.querySelector('.main-nav').classList.remove('open');
}

function showFAQPage() {
    navigateTo('faqPage');
}

function showTrackOrderPage() {
    navigateTo('trackOrderPage');
}

function switchTab(tabName) {
    // Hide all tabs
    document.getElementById('loginTab').classList.remove('active');
    document.getElementById('signupTab').classList.remove('active');
    
    // Remove active class from all buttons
    document.querySelectorAll('.login-tab').forEach(btn => btn.classList.remove('active'));
    
    // Show selected tab
    if (tabName === 'login') {
        document.getElementById('loginTab').classList.add('active');
        document.querySelectorAll('.login-tab')[0].classList.add('active');
    } else {
        document.getElementById('signupTab').classList.add('active');
        document.querySelectorAll('.login-tab')[1].classList.add('active');
    }
}

function handleLogin(event) {
    event.preventDefault();
    const form = event.target;
    const email = form.querySelector('input[type="email"]').value;
    const password = form.querySelector('input[type="password"]').value;
    
    currentUser = { email: email };
    showNotification(`✅ مرحباً ${email}! تم تسجيل دخولك بنجاح`);
    setTimeout(() => showHome(), 2000);
}

function handleSignup(event) {
    event.preventDefault();
    const form = event.target;
    const inputs = form.querySelectorAll('input');
    const name = inputs[0].value;
    const email = inputs[1].value;
    
    currentUser = { name: name, email: email };
    showNotification(`✅ مرحباً ${name}! تم إنشاء حسابك بنجاح`);
    setTimeout(() => showHome(), 2000);
}

// ==========================================
// 1. Menu Toggle (Mobile)
// ==========================================
// (Moved to main DOMContentLoaded below)

// ==========================================
// 2. Search Functionality
// ==========================================
function initSearch() {
    const searchInput = document.querySelector('.search-bar input');
    const searchBtn = document.querySelector('.search-btn');
    
    if (searchBtn) {
        searchBtn.addEventListener('click', performSearch);
    }
    
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }
}

// دالة لتنظيف النصوص العربية للبحث
function normalizeArabic(text) {
    return text.toLowerCase()
        .replace(/[أإآ]/g, 'ا')
        .replace(/ى/g, 'ي')
        .replace(/ة/g, 'ه')
        .trim();
}

function performSearch() {
    const searchInput = document.querySelector('.search-bar input');
    const searchTerm = normalizeArabic(searchInput.value);
    
    if (searchTerm === '') {
        showHome();
        return;
    }
    
    let exactMatchProductName = null;
    for (const productNameKey in products) {
        if (normalizeArabic(productNameKey) === searchTerm) {
            exactMatchProductName = productNameKey;
            break;
        }
    }

    if (exactMatchProductName) {
        openProductModal(exactMatchProductName);
        searchInput.value = '';
        return;
    }

    const generalSections = ['.hero-section', '.featured-products', '#offers', '#brands'];
    generalSections.forEach(selector => {
        const el = document.querySelector(selector);
        if (el) el.style.display = 'none';
    });

    const categorySections = document.querySelectorAll('.category-products-section');
    let totalFound = false;
    
    categorySections.forEach(section => {
        const cards = section.querySelectorAll('.product-card');
        let sectionHasMatch = false;
        
        cards.forEach(card => {
            const productName = normalizeArabic(card.querySelector('h3').textContent);
            const specsElem = card.querySelector('.specs');
            const specsText = specsElem ? normalizeArabic(specsElem.textContent) : "";
            
            if (productName.includes(searchTerm) || specsText.includes(searchTerm)) {
                card.style.display = 'block';
                sectionHasMatch = true;
                totalFound = true;
            } else {
                card.style.display = 'none';
            }
        });
        
        // إظهار القسم فقط إذا كان يحتوي على منتجات مطابقة للبحث
        section.style.display = sectionHasMatch ? 'block' : 'none';
    });
    
    if (!totalFound) {
        showNotification('لم يتم العثور على منتجات تطابق بحثك');
        showHome(); 
    } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function resetSearch() {
    const searchInput = document.querySelector('.search-bar input');
    if (searchInput) searchInput.value = '';
    
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        card.style.display = 'block';
    });

    // إعادة إظهار كافة الأقسام
    document.querySelectorAll('.category-products-section').forEach(sec => sec.style.display = 'block');
    const generalSections = ['.hero-section', '.featured-products', '#offers', '#brands'];
    generalSections.forEach(selector => {
        const el = document.querySelector(selector);
        if (el) el.style.display = 'block';
    });
}

// ==========================================
// 3. Add to Cart Functionality
// ==========================================
function initAddToCart() {
    const addCartButtons = document.querySelectorAll('.add-cart-btn');
    
    addCartButtons.forEach((btn, index) => {
        btn.addEventListener('click', function(e) {
            const productCard = e.target.closest('.product-card');
            const productName = productCard.querySelector('h3').textContent;
            const priceElem = productCard.querySelector('.price');
            const specsElem = productCard.querySelector('.specs');
            const product = products[productName];
            
            addToCart({
                name: productName,
                price: priceElem ? priceElem.textContent : (product ? product.price : '0'),
                specs: specsElem ? specsElem.textContent : (product ? product.specs : ''),
                emoji: product ? product.emoji : '📦',
                quantity: 1
            });
            
            // Show success message
            showNotification(`✓ تم إضافة "${productName}" إلى السلة`);
            
            // Animate button
            btn.textContent = 'تمت الإضافة ✓';
            btn.style.backgroundColor = '#27ae60';
            setTimeout(() => {
                btn.textContent = 'أضف للسلة';
                btn.style.backgroundColor = '#3FBCE0';
            }, 2000);
        });
    });
}

function addToCart(product) {
    // Check if it's already in cart
    const existingProduct = cart.find(item => item.name === (typeof product === 'string' ? product : product.name));
    
    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        if (typeof product === 'string') {
            // If product is just a string (name), convert to object
            const productData = products[product];
            if (productData) {
                cart.push({
                    name: product,
                    price: productData.price,
                    specs: productData.specs,
                    emoji: productData.emoji,
                    quantity: 1
                });
            }
        } else {
            // If it's already an object, add it directly
            cart.push(product);
        }
    }
    
    updateCartCount();
    console.log('السلة الحالية:', cart);
}

function updateCartCount() {
    const cartIcon = document.querySelector('[title="السلة"]');
    if (cartIcon) {
        const count = cart.reduce((total, item) => total + item.quantity, 0);
        cartIcon.textContent = count > 0 ? `🛒(${count})` : '🛒';
    }
}

// ==========================================
// 4. Category Filtering
// ==========================================
function initCategoryFiltering() {
    const categoryCards = document.querySelectorAll('.category-card');
    
    categoryCards.forEach(card => {
        card.addEventListener('click', function() {
            const categoryName = this.querySelector('h3').textContent;
            filterProductsByCategory(categoryName);
        });
    });
}

function filterProductsByCategory(categoryName) {
    // 1. إخفاء الأقسام العامة للتركيز على الفئة المختارة
    const hero = document.querySelector('.hero-section');
    const featured = document.querySelector('.featured-products');
    const offers = document.getElementById('offers');
    const brands = document.getElementById('brands');
    
    if (hero) hero.style.display = 'none';
    if (featured) featured.style.display = 'none';
    if (offers) offers.style.display = 'none';
    if (brands) brands.style.display = 'none';

    // 2. التعامل مع أقسام الفئات
    const categorySections = document.querySelectorAll('.category-products-section');
    let found = false;
    
    categorySections.forEach(section => {
        const sectionHeader = section.querySelector('h2').textContent;
        
        // منطق المطابقة بين اسم الفئة المضغطوطة وعنوان القسم
        // نستخدم includes لأن العناوين تحتوي على رموز تعبيرية (Emojis)
        const isMatch = sectionHeader.includes(categoryName);

        if (isMatch) {
            section.style.display = 'block';
            found = true;
            // التمرير إلى القسم المختار
            section.scrollIntoView({ behavior: 'smooth' });
        } else {
            section.style.display = 'none';
        }
    });
    
    if (!found) {
        showNotification(`جاري العمل على توفير منتجات فئة "${categoryName}" قريباً`);
    }
}

// ==========================================
// 5. Smooth Scrolling
// ==========================================
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#' || !href) return; // Skip if just "#"
            
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// ==========================================
// 6. Shop Now Button
// ==========================================
function initShopButton() {
    const shopBtn = document.querySelector('.shop-btn');
    if (shopBtn) {
        shopBtn.addEventListener('click', function() {
            const categoriesSection = document.getElementById('categories');
            categoriesSection.scrollIntoView({ behavior: 'smooth' });
        });
    }
}

// ==========================================
// 7. Notification System
// ==========================================
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background-color: #1abc9c;
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        z-index: 2000;
        animation: slideIn 0.3s ease-out;
        font-weight: 500;
    `;
    
    // Add animation styles
    const style = document.createElement('style');
    if (!document.querySelector('style[data-notification]')) {
        style.setAttribute('data-notification', 'true');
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
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideIn 0.3s ease-out reverse';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// ==========================================
// 8. Brand Hover Effects
// ==========================================
function initBrandHover() {
    const brandItems = document.querySelectorAll('.brand-item');
    
    brandItems.forEach(brand => {
        brand.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1)';
        });
        
        brand.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
}

// ==========================================
// 9. View Cart and Cart Page Display
// ==========================================
function updateCartPageDisplay() {
    const container = document.getElementById('cartItemsContainer');
    const totalItems = document.getElementById('totalItems');
    const cartTotal = document.getElementById('cartTotal');
    
    if (cart.length === 0) {
        container.innerHTML = '<div class="empty-cart"><p>🛒 السلة فارغة</p><p style="font-size: 0.9em;">لم تضف أي منتجات بعد</p></div>';
        totalItems.textContent = '0';
        cartTotal.textContent = '0 د.ع';
        return;
    }
    
    let html = '';
    let total = 0;
    
    cart.forEach((item, index) => {
        const itemTotal = parseInt(item.price.replace(/,/g, '')) * item.quantity;
        total += itemTotal;
        const uniqueId = `cart-item-${index}-${item.name.replace(/\s+/g, '-')}`;
        
        html += `
            <div class="cart-item" data-cart-index="${index}">
                <div class="cart-item-image">${item.emoji || '📦'}</div>
                <div class="cart-item-details">
                    <h3>${item.name}</h3>
                    <p>الكمية: ${item.quantity}</p>
                </div>
                <div class="cart-item-price">${item.price} د.ع</div>
                <button class="cart-item-delete" data-delete-index="${index}">حذف</button>
            </div>
        `;
    });
    
    container.innerHTML = html;
    
    // Add event listeners to delete buttons
    const deleteButtons = container.querySelectorAll('.cart-item-delete');
    deleteButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const index = parseInt(this.dataset.deleteIndex);
            deleteFromCart(index);
        });
    });
    
    totalItems.textContent = cart.length;
    cartTotal.textContent = total.toLocaleString() + ' د.ع';
}

function deleteFromCart(index) {
    if (confirm('هل تريد حذف هذا المنتج من السلة؟')) {
        cart.splice(index, 1);
        updateCartCount();
        updateCartPageDisplay();
        showNotification('تم حذف المنتج من السلة');
    }
}

function viewCart() {
    showCartPage();
}

// ==========================================
// 10. Contact Form
// ==========================================
function initContactForm() {
    const contactSection = document.getElementById('contact');
    if (contactSection && !contactSection.querySelector('form')) {
        const form = document.createElement('div');
        form.innerHTML = `
            <div style="max-width: 600px; margin: 20px auto; background: #f9f9f9; padding: 20px; border-radius: 8px;">
                <form id="contactForm" style="display: none;">
                    <div style="margin-bottom: 15px;">
                        <input type="text" placeholder="اسمك" required style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 5px;">
                    </div>
                    <div style="margin-bottom: 15px;">
                        <input type="email" placeholder="بريدك الإلكتروني" required style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 5px;">
                    </div>
                    <div style="margin-bottom: 15px;">
                        <textarea placeholder="رسالتك" required style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 5px; height: 100px; font-family: inherit;"></textarea>
                    </div>
                    <button type="submit" style="width: 100%; background-color: #1abc9c; color: white; padding: 10px; border: none; border-radius: 5px; cursor: pointer; font-weight: bold;">إرسال الرسالة</button>
                </form>
            </div>
        `;
        
        const contactInfo = contactSection.querySelector('.contact-info');
        if (contactInfo) {
            contactInfo.parentNode.insertBefore(form, contactInfo);
        }
    }
}

// ==========================================
// 11. Language Support (English/Arabic)
// ==========================================
function toggleLanguage() {
    const currentLang = document.documentElement.lang;
    const newLang = currentLang === 'ar' ? 'en' : 'ar';
    
    // This would require translation data
    showNotification('اللغة: ' + (newLang === 'ar' ? 'العربية' : 'English'));
}

// ==========================================
// 12. Product Price Summary
// ==========================================
function calculateTotalSavings() {
    const productCards = document.querySelectorAll('.product-card');
    let totalSavings = 0;
    
    productCards.forEach(card => {
        const discountText = card.querySelector('.discount').textContent;
        const discountPercent = parseInt(discountText.replace(/[^0-9]/g, ''));
        const priceText = card.querySelector('.price').textContent;
        const originalPrice = parseInt(priceText.replace(/[^0-9]/g, ''));
        
        const savings = Math.round(originalPrice * (discountPercent / 100));
        totalSavings += savings;
    });
    
    return totalSavings;
}

// ==========================================
// 13. Initialize Carousel
// ==========================================
let currentCarouselIndex = 0;
let carouselInterval;

function initCarousel() {
    const productNames = Object.keys(products);
    const carouselTrack = document.getElementById('carouselTrack');
    const carouselDots = document.getElementById('carouselDots');
    
    if (!carouselTrack) return;
    
    // Create carousel items (double for continuous loop)
    let carouselHTML = '';
    productNames.forEach((productName, index) => {
        const product = products[productName];
        carouselHTML += `
            <div class="carousel-item" onclick="openProductModal('${productName}')">
                <div class="carousel-item-image">${product.emoji || '📦'}</div>
                <div class="carousel-item-name">${productName}</div>
                <div class="carousel-item-price">${product.price} د.ع</div>
                <div class="carousel-item-stock">المخزن: ${product.stock} وحدة</div>
                <button class="carousel-item-btn" onclick="event.stopPropagation(); addToCart('${productName}')">أضف للسلة</button>
            </div>
        `;
    });
    
    carouselTrack.innerHTML = carouselHTML + carouselHTML; // Double for loop effect
    
    // Create dots
    let dotsHTML = '';
    productNames.forEach((_, index) => {
        dotsHTML += `<div class="carousel-dot ${index === 0 ? 'active' : ''}" onclick="goToCarouselSlide(${index})"></div>`;
    });
    carouselDots.innerHTML = dotsHTML;
    
    // Start auto-scroll
    startCarouselAutoScroll();
    
    // Add pause on hover
    carouselTrack.addEventListener('mouseenter', () => {
        carouselTrack.classList.add('paused');
        clearInterval(carouselInterval);
    });
    
    carouselTrack.addEventListener('mouseleave', () => {
        carouselTrack.classList.remove('paused');
        startCarouselAutoScroll();
    });
}

function startCarouselAutoScroll() {
    carouselInterval = setInterval(() => {
        slideCarousel('next');
    }, 5000);
}

function slideCarousel(direction) {
    const track = document.getElementById('carouselTrack');
    const items = document.querySelectorAll('.carousel-item');
    const itemWidth = items[0].offsetWidth + 20; // + gap
    const productCount = items.length / 2;
    
    if (direction === 'next') {
        currentCarouselIndex++;
    } else {
        currentCarouselIndex--;
    }
    
    if (currentCarouselIndex >= productCount) {
        currentCarouselIndex = 0;
    }
    if (currentCarouselIndex < 0) {
        currentCarouselIndex = productCount - 1;
    }
    
    track.style.transform = `translateX(-${currentCarouselIndex * itemWidth}px)`;
    updateCarouselDots();
}

function goToCarouselSlide(index) {
    currentCarouselIndex = index;
    const track = document.getElementById('carouselTrack');
    const items = document.querySelectorAll('.carousel-item');
    const itemWidth = items[0].offsetWidth + 20;
    
    track.style.transform = `translateX(-${currentCarouselIndex * itemWidth}px)`;
    updateCarouselDots();
    
    clearInterval(carouselInterval);
    startCarouselAutoScroll();
}

function updateCarouselDots() {
    const dots = document.querySelectorAll('.carousel-dot');
    const productCount = Object.keys(products).length;
    const index = currentCarouselIndex % productCount;
    
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
}
// (Merged with main DOMContentLoaded below)

// ==========================================
// 14. Window Resize Handler (Responsive)
// ==========================================
window.addEventListener('resize', function() {
    const navList = document.querySelector('.nav-list');
    if (window.innerWidth > 768 && navList) {
        navList.style.display = 'flex';
    }
});

// ==========================================
// 15. Add Keyboard Shortcuts
// ==========================================
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + H to view cart
    if ((e.ctrlKey || e.metaKey) && e.key === 'h') {
        e.preventDefault();
        viewCart();
    }
    
    // Ctrl/Cmd + K to focus search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        const searchInput = document.querySelector('.search-bar input');
        if (searchInput) {
            searchInput.focus();
        }
    }
    
    // ESC to reset search
    if (e.key === 'Escape') {
        resetSearch();
    }
});

// ==========================================
// 16. Print Friendly Functions
// ==========================================
function printCart() {
    const printWindow = window.open('', '_blank');
    let cartHTML = '<h2 style="text-align: center;">سلة التسوق - TECH STORE</h2>';
    cartHTML += '<table style="width: 100%; border-collapse: collapse;"><tr><th style="border: 1px solid #ddd; padding: 10px;">المنتج</th><th style="border: 1px solid #ddd; padding: 10px;">السعر</th><th style="border: 1px solid #ddd; padding: 10px;">الكمية</th><th style="border: 1px solid #ddd; padding: 10px;">المجموع</th></tr>';
    
    let total = 0;
    cart.forEach(item => {
        const priceNum = parseInt(item.price.replace(/[^0-9]/g, ''));
        const itemTotal = priceNum * item.quantity;
        cartHTML += `<tr><td style="border: 1px solid #ddd; padding: 10px;">${item.name}</td><td style="border: 1px solid #ddd; padding: 10px;">${item.price}</td><td style="border: 1px solid #ddd; padding: 10px;">${item.quantity}</td><td style="border: 1px solid #ddd; padding: 10px;">${itemTotal.toLocaleString()} د.ع</td></tr>`;
        total += itemTotal;
    });
    
    cartHTML += '</table>';
    cartHTML += `<h3 style="text-align: right; margin-top: 20px;">المجموع الكلي: ${total.toLocaleString()} د.ع</h3>`;
    
    printWindow.document.write(cartHTML);
    printWindow.document.close();
    printWindow.print();
}

// ==========================================
// 17. Product Comparison
// ==========================================
function compareProducts(productName1, productName2) {
    const productCards = document.querySelectorAll('.product-card');
    let product1 = null;
    let product2 = null;
    
    productCards.forEach(card => {
        const name = card.querySelector('h3').textContent;
        if (name.includes(productName1)) product1 = card;
        if (name.includes(productName2)) product2 = card;
    });
    
    if (product1 && product2) {
        showNotification('تم تحديد المنتجات للمقارنة');
    } else {
        showNotification('لم يتم العثور على المنتجات');
    }
}

// ==========================================
// 18. Clear Cart
// ==========================================
function clearCart() {
    if (cart.length === 0) {
        showNotification('السلة فارغة بالفعل');
        return;
    }
    
    if (confirm('هل تريد تفريغ السلة؟')) {
        cart = [];
        updateCartCount();
        updateCartPageDisplay();
        showNotification('تم تفريغ السلة');
    }
}

// ==========================================
// 19. Product Data with Images and Variants
// ==========================================
const products = {
    'حاسوب محمول Dell XPS 13': {
        image: 'imges/dell xps 13.jpg',
        emoji: '💻',
        price: '1,200,000',
        specs: 'Intel Core i5 • 8GB RAM • 512GB SSD',
        description: 'جهاز كمبيوتر محمول عالي الأداء مع شاشة Full HD وبطارية طويلة الأمد',
        stock: 15,
        colors: ['فضي', 'رمادي داكن', 'أبيض'],
        storage: ['512GB SSD', '1TB SSD'],
        ram: ['8GB', '16GB']
    },
    'حاسوب HP Pavilion 15': {
        image: 'imges/hp pavilion 15.jpg',
        emoji: '💻',
        price: '950,000',
        specs: 'AMD Ryzen 5 • 8GB RAM • 256GB SSD',
        description: 'أداء عالي وتصميم أنيق بسعر مناسب',
        stock: 12,
        colors: ['فضي', 'أسود'],
        storage: ['256GB SSD', '512GB SSD']
    },
    'حاسوب Lenovo ThinkPad': {
        image: 'imges/lenovo thinkpad.jpg',
        emoji: '💻',
        price: '1,500,000',
        specs: 'Intel Core i7 • 16GB RAM • 512GB SSD',
        description: 'موثوقية عالية للمحترفين والموظفين',
        stock: 8,
        colors: ['أسود'],
        storage: ['512GB SSD', '1TB SSD']
    },
    'حاسوب ASUS VivoBook': {
        image: 'imges/asus vivobook.jpg',
        emoji: '💻',
        price: '880,000',
        specs: 'Intel Core i5 • 8GB RAM • 512GB SSD',
        description: 'شاشة عريضة مع لوحة مفاتيح مريحة',
        stock: 20,
        colors: ['فضي', 'أزرق'],
        storage: ['512GB SSD']
    },
    'هاتف iPhone 14 Pro': {
        image: 'imges/iphone 14 pro.jpg',
        emoji: '📱',
        price: '1,100,000',
        specs: 'A16 Bionic • 6.1" • 256GB',
        description: 'أداء فائق مع كاميرا بجودة سينمائية',
        stock: 10,
        colors: ['أسود', 'ذهبي', 'أرجواني'],
        storage: ['128GB', '256GB', '512GB']
    },
    'هاتف Samsung Galaxy S24': {
        image: 'imges/samsung s24 ultra.jpg',
        emoji: '📱',
        price: '850,000',
        specs: 'Snapdragon 8 Gen 3 • 6.1" AMOLED • 256GB',
        description: 'شاشة رائعة مع أداء استثنائي',
        stock: 14,
        colors: ['أسود', 'أبيض', 'أزرق'],
        storage: ['128GB', '256GB']
    },
    'هاتف Google Pixel 8': {
        image: 'imges/google pixel 8.jpg',
        emoji: '📱',
        price: '750,000',
        specs: 'Tensor G3 • 6.2" • 256GB',
        description: 'كاميرا بتقنية AI متقدمة جداً',
        stock: 9,
        colors: ['أسود', 'أبيض']
    },
    'هاتف OnePlus 12': {
        image: 'imges/oneplus 12.jpg',
        emoji: '📱',
        price: '700,000',
        specs: 'Snapdragon 8 Gen 3 • 6.7" • 256GB',
        description: 'أداء عالي بسعر منافس',
        stock: 18,
        colors: ['أسود', 'أخضر'],
        storage: ['256GB', '512GB']
    },
    'سماعات Bose QuietComfort': {
        image: 'imges/bose quietcomfort.jpg',
        emoji: '🎧',
        price: '450,000',
        specs: 'تقنية ANC • بطارية 24 ساعة • Bluetooth 5.0',
        description: 'إلغاء ضوضاء نشط متقدم جداً',
        stock: 11,
        colors: ['أسود', 'فضي'],
        noiseCancelling: ['بدون', 'مع إلغاء الضوضاء']
    },
    'سماعات Sony WH-1000XM5': {
        image: 'imges/sony wh-1000xm5.jpg',
        emoji: '🎧',
        price: '520,000',
        specs: 'ANC ذكي • 30 ساعة • Equalizer',
        description: 'أفضل سماعات للموسيقى والاستماع',
        stock: 7,
        colors: ['أسود', 'فضي', 'أزرق'],
        noiseCancelling: ['مع إلغاء الضوضاء']
    },
    'شاحن سريع Anker 65W': {
        image: 'imges/anker 65w.jpg',
        emoji: '📷',
        price: '180,000',
        specs: '65W • منفذين USB-C • حماية ذكية',
        description: 'شحن سريع وآمن لجميع الأجهزة',
        stock: 50,
        colors: ['أسود', 'أبيض']
    },
    'حقيبة لابتوب متقدمة': {
        image: 'imges/laptop bag.jpg',
        emoji: '🎒',
        price: '280,000',
        specs: 'مقاوم للماء • حجرات متعددة • كابل USB',
        description: 'حماية كاملة لحاسوبك وأغراضك',
        stock: 25,
        colors: ['أسود', 'رمادي', 'أزرق']
    },
    'لوحة مفاتيح Mechanical RGB': {
        image: 'imges/mechanical RGB.jpg',
        emoji: '⌨️',
        price: '280,000',
        specs: 'مفاتيح ميكانيكية • RGB • قابلة للاستبدال',
        description: 'مثالية للكتابة والألعاب المتقدمة',
        stock: 16,
        colors: ['أسود', 'أبيض'],
        switches: ['Brown', 'Blue', 'Red']
    },
    'فأرة Logitech MX Master 3S': {
        image: 'imges/logitech mx master 3s.jpg',
        emoji: '🖱️',
        price: '320,000',
        specs: 'لاسلكية • 8000 DPI • Bluetooth/USB',
        description: 'أفضل فأرة للإنتاجية العالية',
        stock: 13,
        colors: ['أسود', 'رمادي'],
        dpi: ['8000 DPI', '12000 DPI', '16000 DPI']
    },
    'فأرة ألعاب Razer DeathAdder': {
        image: 'imges/razer deathadder.jpg',
        emoji: '🎮',
        price: '350,000',
        specs: '30000 DPI • لاسلكي • وزن خفيف',
        description: 'أسرع فأرة للألعاب التنافسية',
        stock: 19,
        colors: ['أسود', 'أحمر'],
        dpi: ['8000 DPI', '16000 DPI', '30000 DPI']
    },
};

// ==========================================
// 20. Modal Functions
// ==========================================
function openProductModal(productName) {
    const product = products[productName];
    if (!product) return;

    // Create modal
    const modal = document.createElement('div');
    modal.className = 'product-modal';
    modal.id = 'productModal';
    
    let variantHTML = '';
    
    // Add color options
    if (product.colors) {
        variantHTML += `
            <div class="modal-variant">
                <label>الألوان المتاحة:</label>
                <div class="color-options">
                    ${product.colors.map((color, i) => `
                        <button class="color-btn ${i === 0 ? 'active' : ''}" data-color="${color}" title="${color}">
                            ${color}
                        </button>
                    `).join('')}
                </div>
            </div>
        `;
    }
    
    // Add storage options if available
    if (product.storage) {
        variantHTML += `
            <div class="modal-variant">
                <label>السعة التخزينية:</label>
                <select id="storageSelect">
                    ${product.storage.map(storage => `<option>${storage}</option>`).join('')}
                </select>
            </div>
        `;
    }
    
    // Add RAM options if available
    if (product.ram) {
        variantHTML += `
            <div class="modal-variant">
                <label>ذاكرة الوصول العشوائي:</label>
                <select id="ramSelect">
                    ${product.ram.map(ram => `<option>${ram}</option>`).join('')}
                </select>
            </div>
        `;
    }
    
    // Add refresh rate options if available
    if (product.refreshRate) {
        variantHTML += `
            <div class="modal-variant">
                <label>تحديث الشاشة:</label>
                <select id="refreshRateSelect">
                    ${product.refreshRate.map(rate => `<option>${rate}</option>`).join('')}
                </select>
            </div>
        `;
    }

    // Add DPI options for mice
    if (product.dpi) {
        variantHTML += `
            <div class="modal-variant">
                <label>دقة الحساس (DPI):</label>
                <select id="dpiSelect">
                    ${product.dpi.map(d => `<option>${d}</option>`).join('')}
                </select>
            </div>
        `;
    }
    
    // Add switches if available
    if (product.switches) {
        variantHTML += `
            <div class="modal-variant">
                <label>نوع المفاتيح:</label>
                <select id="switchesSelect">
                    ${product.switches.map(s => `<option>${s}</option>`).join('')}
                </select>
            </div>
        `;
    }

    modal.innerHTML = `
        <div class="modal-content">
            <button class="modal-close" onclick="closeProductModal()">✕</button>
            <div class="modal-body">
                <div class="modal-image">
                    <img src="${product.image}" alt="${productName}" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22300%22 height=%22300%22%3E%3Crect fill=%22%23f0f0f0%22 width=%22300%22 height=%22300%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 text-anchor=%22middle%22 dy=%22.3em%22%3Eصورة%3C/text%3E%3C/svg%3E'">
                </div>
                <div class="modal-details">
                    <h2>${productName}</h2>
                    <p class="modal-specs">${product.specs}</p>
                    <p class="modal-description">${product.description}</p>
                    
                    <div class="modal-price">
                        <span class="modal-price-value">${product.price} د.ع</span>
                        <span class="modal-price-discount">-20%</span>
                    </div>
                    
                    <div class="modal-stock ${product.stock === 0 ? 'stock-out' : product.stock <= 5 ? 'stock-low' : ''}">
                        <div class="modal-stock-label">📦 الكمية المتاحة في المخزن:</div>
                        <div class="modal-stock-number">${product.stock > 0 ? product.stock + ' وحدة' : 'غير متوفر حالياً'}</div>
                    </div>
                    
                    <div class="modal-variants">
                        ${variantHTML}
                    </div>
                    
                    <div class="modal-quantity">
                        <label>الكمية:</label>
                        <div class="quantity-selector">
                            <button class="qty-btn" onclick="decreaseQty()">−</button>
                            <input type="number" id="modalQty" value="1" min="1" max="100">
                            <button class="qty-btn" onclick="increaseQty()">+</button>
                        </div>
                    </div>
                    
                    <button class="modal-add-to-cart" onclick="addToCartFromModal('${productName}')" ${product.stock === 0 ? 'disabled style="opacity: 0.5; cursor: not-allowed;"' : ''}>
                        ${product.stock === 0 ? '❌ غير متوفر' : '✅ أضف إلى السلة'}
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    modal.style.display = 'flex';
    
    // Add color button listeners
    const colorBtns = modal.querySelectorAll('.color-btn');
    colorBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            colorBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

function closeProductModal() {
    const modal = document.getElementById('productModal');
    if (modal) {
        modal.remove();
    }
}

function increaseQty() {
    const input = document.getElementById('modalQty');
    input.value = Math.min(parseInt(input.value) + 1, 100);
}

function decreaseQty() {
    const input = document.getElementById('modalQty');
    input.value = Math.max(parseInt(input.value) - 1, 1);
}

function addToCartFromModal(productName) {
    const product = products[productName];
    if (!product || product.stock === 0) {
        showNotification('❌ المنتج غير متوفر');
        return;
    }
    
    const qty = parseInt(document.getElementById('modalQty').value) || 1;
    
    for (let i = 0; i < qty; i++) {
        addToCart(productName);
    }
    
    showNotification(`✓ تم إضافة ${qty} من ${productName} إلى السلة`);
    closeProductModal();
}

// ==========================================
// 21. Attach Click Handlers to Product Cards
// ==========================================
function initProductCardClicks() {
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        card.addEventListener('click', function(e) {
            // Don't open modal if clicking on add-to-cart button
            if (e.target.classList.contains('add-cart-btn')) return;
            
            const productName = this.querySelector('h3').textContent;
            openProductModal(productName);
        });
    });
}

// Initialize everything when page loads
// ==========================================
// MAIN INITIALIZATION - All DOMContentLoaded functions consolidated here
// ==========================================
document.addEventListener('DOMContentLoaded', function() {
    // Load User Preferences (Lang & Theme)
    initPreferences();

    // Menu button toggle for mobile
    const menuBtn = document.querySelector('.menu-btn');
    const navList = document.querySelector('.nav-list');
    const mainNav = document.querySelector('.main-nav'); // Get the main nav container

    if (menuBtn && mainNav) { // التأكد من وجود العناصر قبل إضافة المستمعات
        menuBtn.addEventListener('click', function(event) {
            event.stopPropagation(); // منع حدث النقر على المستند من إغلاق القائمة فوراً
            mainNav.classList.toggle('open'); // تبديل حالة الفتح/الإغلاق
        });

        // إغلاق القائمة الجانبية عند إبعاد الماوس عنها
        mainNav.addEventListener('mouseleave', function() {
            mainNav.classList.remove('open');
        });

        // إغلاق القائمة الجانبية عند النقر في أي مكان خارج القائمة أو زر القائمة
        document.addEventListener('click', function(event) {
            if (!mainNav.contains(event.target) && !menuBtn.contains(event.target)) {
                mainNav.classList.remove('open');
            }
        });
    }

    // إغلاق القائمة عند الضغط على أي رابط داخلها
    const navLinks = document.querySelectorAll('.nav-list a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            mainNav.classList.remove('open');
        });
    });
    
    // Initialize all functionality
    initSearch();
    initAddToCart();
    initCategoryFiltering();
    initSmoothScrolling();
    initShopButton();
    initBrandHover();
    initContactForm();
    initCarousel();
    initProductCardClicks();
    
    // Add cart icon click handler
    const cartIcon = document.querySelector('[title="السلة"]');
    if (cartIcon) {
        cartIcon.style.cursor = 'pointer';
        cartIcon.addEventListener('click', function(e) {
            e.preventDefault();
            showCartPage();
        });
    }
    
    // Log total savings
    console.log('إجمالي التوفير: ' + calculateTotalSavings().toLocaleString() + ' د.ع');
    
    // Show welcome message
    setTimeout(() => {
        showNotification('✅ مرحباً بك في TECH STORE - أفضل مكان لشراء أحدث الأجهزة الإلكترونية!');
    }, 500);
});

console.log('✅ تم تحميل جميع التفاعلات بنجاح');
console.log('🔍 يمكنك الآن البحث عن المنتجات، تصفح الفئات، وإضافة المنتجات إلى سلة التسوق بكل سهولة!');
