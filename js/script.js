/* ==========================================
   PREMIUM IMMIGRATION WEBSITE - JAVASCRIPT
   Advanced Animations & Interactive Features
   ========================================== */

// ==========================================
// GLOBAL VARIABLES & CONFIG
// ==========================================

const CONFIG = {
    whatsappNumber: "919876543210", // Replace with your number
    particleCount: 50,
    animationDelay: 100,
    scrollOffset: 100
};

let currentTestimonial = 0;
let isScrolling = false;

// ==========================================
// DOM CONTENT LOADED - INITIALIZE
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
    initAll();
    createParticles();
    initScrollAnimations();
    initPreloader();
});

function initAll() {
    initMobileMenu();
    initNavbarScroll();
    initCounter();
    initTestimonialSlider();
    initFAQ();
    initServiceFilters();
    initModals();
    initFormValidation();
    initBackToTop();
    initLazyLoad();
    initParallax();
    initTypingEffect();
    initCursorEffect();
    initScrollProgress();
}

// ==========================================
// PRELOADER
// ==========================================

function initPreloader() {
    const preloader = document.createElement('div');
    preloader.className = 'preloader';
    preloader.innerHTML = `
        <div class="preloader-content">
            <div class="preloader-spinner"></div>
            <h2>Global Immigration</h2>
            <p>Loading your dreams...</p>
        </div>
    `;
    
    const style = document.createElement('style');
    style.textContent = `
        .preloader {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 99999;
            transition: opacity 0.5s ease-out;
        }
        .preloader-content {
            text-align: center;
            color: white;
        }
        .preloader-spinner {
            width: 60px;
            height: 60px;
            border: 4px solid rgba(255,255,255,0.3);
            border-top-color: white;
            border-radius: 50%;
            animation: spin 1s linear infinite;
            margin: 0 auto 20px;
        }
        .preloader h2 {
            font-size: 32px;
            font-weight: 800;
            margin-bottom: 10px;
        }
        .preloader p {
            font-size: 16px;
            opacity: 0.9;
        }
        @keyframes spin {
            to { transform: rotate(360deg); }
        }
    `;
    document.head.appendChild(style);
    document.body.appendChild(preloader);
    
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.style.opacity = '0';
            setTimeout(() => preloader.remove(), 500);
        }, 800);
    });
}

// ==========================================
// PARTICLE ANIMATION IN HERO
// ==========================================

function createParticles() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    let particlesContainer = document.querySelector('.hero-particles');
    if (!particlesContainer) {
        particlesContainer = document.createElement('div');
        particlesContainer.className = 'hero-particles';
        hero.appendChild(particlesContainer);
    }
    
    for (let i = 0; i < CONFIG.particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 20 + 's';
        particle.style.animationDuration = (15 + Math.random() * 10) + 's';
        particlesContainer.appendChild(particle);
    }
}

// ==========================================
// MOBILE MENU WITH ANIMATIONS
// ==========================================

function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const body = document.body;
    
    if (!hamburger || !navMenu) return;
    
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });
    
    // Close on link click
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            body.style.overflow = '';
        });
    });
    
    // Close on outside click
    document.addEventListener('click', (e) => {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            body.style.overflow = '';
        }
    });
}

// ==========================================
// NAVBAR SCROLL EFFECT
// ==========================================

function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.classList.add('scrolled');
            
            // Hide/show on scroll
            if (currentScroll > lastScroll && currentScroll > 500) {
                navbar.style.transform = 'translateY(-100%)';
            } else {
                navbar.style.transform = 'translateY(0)';
            }
        } else {
            navbar.classList.remove('scrolled');
            navbar.style.transform = 'translateY(0)';
        }
        
        lastScroll = currentScroll;
    });
}

// ==========================================
// SCROLL PROGRESS BAR
// ==========================================

function initScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    document.body.appendChild(progressBar);
    
    const style = document.createElement('style');
    style.textContent = `
        .scroll-progress {
            position: fixed;
            top: 0;
            left: 0;
            width: 0%;
            height: 4px;
            background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
            z-index: 10001;
            transition: width 0.1s ease-out;
        }
    `;
    document.head.appendChild(style);
    
    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (window.pageYOffset / windowHeight) * 100;
        progressBar.style.width = scrolled + '%';
    });
}

// ==========================================
// ANIMATED COUNTER
// ==========================================

function initCounter() {
    const counters = document.querySelectorAll('.counter');
    
    const animateCounter = (counter) => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2500;
        const step = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += step;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
                
                // Add pulse animation
                counter.style.transform = 'scale(1.2)';
                setTimeout(() => {
                    counter.style.transform = 'scale(1)';
                }, 200);
            }
        };
        
        counter.style.transition = 'transform 0.3s ease';
        updateCounter();
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                animateCounter(entry.target);
                entry.target.classList.add('counted');
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => observer.observe(counter));
}

// ==========================================
// PREMIUM TESTIMONIAL SLIDER
// ==========================================

function initTestimonialSlider() {
    const dots = document.querySelectorAll('.dot');
    const cards = document.querySelectorAll('.testimonial-card');
    
    if (dots.length === 0) return;
    
    function updateSlider(index) {
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
        
        // Add animation to cards
        cards.forEach((card, i) => {
            if (i === index) {
                card.style.transform = 'scale(1.05)';
                card.style.zIndex = '10';
            } else {
                card.style.transform = 'scale(1)';
                card.style.zIndex = '1';
            }
        });
    }
    
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentTestimonial = index;
            updateSlider(currentTestimonial);
        });
    });
    
    // Auto slide
    setInterval(() => {
        currentTestimonial = (currentTestimonial + 1) % dots.length;
        updateSlider(currentTestimonial);
    }, 5000);
    
    // Initial update
    updateSlider(0);
}

// ==========================================
// FAQ ACCORDION WITH ANIMATION
// ==========================================

function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            const wasActive = item.classList.contains('active');
            
            // Close all
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
                const answer = otherItem.querySelector('.faq-answer');
                if (answer) {
                    answer.style.maxHeight = '0';
                }
            });
            
            // Open clicked (if wasn't active)
            if (!wasActive) {
                item.classList.add('active');
                const answer = item.querySelector('.faq-answer');
                if (answer) {
                    answer.style.maxHeight = answer.scrollHeight + 'px';
                }
            }
        });
    });
}

// ==========================================
// SERVICE FILTERS WITH ANIMATION
// ==========================================

function initServiceFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const serviceCards = document.querySelectorAll('.service-detail-card');
    
    if (filterBtns.length === 0) return;
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-filter');
            
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Filter and animate cards
            serviceCards.forEach((card, index) => {
                const category = card.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, index * 100);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
    
    // Set initial state
    serviceCards.forEach(card => {
        card.style.transition = 'all 0.4s ease';
    });
}

// ==========================================
// MODAL SYSTEM
// ==========================================

function initModals() {
    const closeButtons = document.querySelectorAll('.close-modal');
    
    closeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const modal = btn.closest('.modal');
            closeModal(modal);
        });
    });
    
    // Close on outside click
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            closeModal(e.target);
        }
    });
    
    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const activeModal = document.querySelector('.modal.active');
            if (activeModal) closeModal(activeModal);
        }
    });
}

function openConsultationForm() {
    const modal = document.getElementById('consultationModal');
    openModal(modal);
}

function openServiceForm(serviceName) {
    const modal = document.getElementById('serviceModal');
    const serviceTitle = document.getElementById('serviceTitle');
    const selectedService = document.getElementById('selectedService');
    
    if (serviceTitle) {
        serviceTitle.textContent = `Apply for ${serviceName}`;
    }
    if (selectedService) {
        selectedService.value = serviceName;
    }
    
    openModal(modal);
}

function closeServiceForm() {
    const modal = document.getElementById('serviceModal');
    closeModal(modal);
}

function openModal(modal) {
    if (!modal) return;
    
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    
    setTimeout(() => {
        modal.classList.add('active');
    }, 10);
}

function closeModal(modal) {
    if (!modal) return;
    
    modal.classList.remove('active');
    
    setTimeout(() => {
        modal.style.display = 'none';
        document.body.style.overflow = '';
        
        // Reset form if exists
        const form = modal.querySelector('form');
        if (form) form.reset();
    }, 300);
}

// ==========================================
// FORM SUBMISSIONS WITH WHATSAPP
// ==========================================

function submitConsultationForm(event) {
    event.preventDefault();
    
    const form = event.target;
    
    if (!validateForm(form)) return;
    
    const formData = new FormData(form);
    const message = createWhatsAppMessage('Consultation', formData);
    
    redirectToWhatsApp(message);
    closeModal(form.closest('.modal'));
    form.reset();
    
    showNotification('Redirecting to WhatsApp...', 'success');
}

function submitServiceForm(event) {
    event.preventDefault();
    
    const form = event.target;
    
    if (!validateForm(form)) return;
    
    const formData = new FormData(form);
    const message = createWhatsAppMessage('Service Application', formData);
    
    redirectToWhatsApp(message);
    closeServiceForm();
    form.reset();
    
    showNotification('Redirecting to WhatsApp...', 'success');
}

function submitContactForm(event) {
    event.preventDefault();
    
    const form = event.target;
    
    if (!validateForm(form)) return;
    
    const formData = new FormData(form);
    const message = createWhatsAppMessage('Contact Form', formData);
    
    redirectToWhatsApp(message);
    form.reset();
    
    showNotification('Redirecting to WhatsApp...', 'success');
}

function createWhatsAppMessage(type, formData) {
    let message = `🌍 *${type}*\n\n`;
    
    for (let [key, value] of formData.entries()) {
        if (value && key !== 'terms' && key !== 'newsletter') {
            const label = key.charAt(0).toUpperCase() + key.slice(1).replace('_', ' ');
            message += `*${label}:* ${value}\n`;
        }
    }
    
    return message;
}

function redirectToWhatsApp(message) {
    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodedMessage}`;
    window.open(whatsappURL, '_blank');
}

// ==========================================
// FORM VALIDATION
// ==========================================

function initFormValidation() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
        
        inputs.forEach(input => {
            input.addEventListener('blur', () => validateField(input));
            input.addEventListener('input', () => {
                if (input.classList.contains('invalid')) {
                    validateField(input);
                }
            });
        });
    });
}

function validateForm(form) {
    const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!validateField(input)) {
            isValid = false;
        }
    });
    
    return isValid;
}

function validateField(field) {
    const value = field.value.trim();
    
    // Required check
    if (field.hasAttribute('required') && value === '') {
        showFieldError(field, 'This field is required');
        return false;
    }
    
    // Email validation
    if (field.type === 'email' && value !== '') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            showFieldError(field, 'Please enter a valid email');
            return false;
        }
    }
    
    // Phone validation
    if (field.type === 'tel' && value !== '') {
        const phoneRegex = /^[0-9]{10}$/;
        if (!phoneRegex.test(value)) {
            showFieldError(field, 'Please enter a valid 10-digit phone number');
            return false;
        }
    }
    
    removeFieldError(field);
    return true;
}

function showFieldError(field, message) {
    field.classList.add('invalid');
    field.style.borderColor = '#ef4444';
    
    let errorElement = field.parentElement.querySelector('.error-message');
    if (!errorElement) {
        errorElement = document.createElement('span');
        errorElement.className = 'error-message';
        errorElement.style.cssText = `
            color: #ef4444;
            font-size: 13px;
            margin-top: 6px;
            display: block;
            animation: shake 0.3s ease;
        `;
        field.parentElement.appendChild(errorElement);
    }
    errorElement.textContent = message;
}

function removeFieldError(field) {
    field.classList.remove('invalid');
    field.style.borderColor = '';
    
    const errorElement = field.parentElement.querySelector('.error-message');
    if (errorElement) {
        errorElement.remove();
    }
}

// ==========================================
// SCROLL ANIMATIONS
// ==========================================

function initScrollAnimations() {
    const animatedElements = document.querySelectorAll(`
        .service-card,
        .country-card,
        .feature-item,
        .testimonial-card,
        .blog-card,
        .stat-item,
        .team-member,
        .achievement-card
    `);
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * CONFIG.animationDelay);
                
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(40px)';
        el.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        observer.observe(el);
    });
}

// ==========================================
// BACK TO TOP BUTTON
// ==========================================

function initBackToTop() {
    const backToTop = document.createElement('button');
    backToTop.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTop.className = 'back-to-top';
    backToTop.style.cssText = `
        position: fixed;
        bottom: 120px;
        right: 30px;
        width: 56px;
        height: 56px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        display: none;
        align-items: center;
        justify-content: center;
        font-size: 20px;
        z-index: 998;
        box-shadow: 0 8px 32px rgba(102, 126, 234, 0.4);
        transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    `;
    
    document.body.appendChild(backToTop);
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 400) {
            backToTop.style.display = 'flex';
            backToTop.style.animation = 'slideInRight 0.4s ease-out';
        } else {
            backToTop.style.display = 'none';
        }
    });
    
    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    backToTop.addEventListener('mouseenter', () => {
        backToTop.style.transform = 'scale(1.15) translateY(-4px)';
    });
    
    backToTop.addEventListener('mouseleave', () => {
        backToTop.style.transform = 'scale(1) translateY(0)';
    });
}

// ==========================================
// LAZY LOADING IMAGES
// ==========================================

function initLazyLoad() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => {
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.6s ease';
        
        img.addEventListener('load', () => {
            img.style.opacity = '1';
        });
        
        imageObserver.observe(img);
    });
}

// ==========================================
// PARALLAX EFFECT
// ==========================================

function initParallax() {
    const parallaxElements = document.querySelectorAll('.image-card, .experience-badge');
    
    window.addEventListener('scroll', () => {
        if (isScrolling) return;
        
        isScrolling = true;
        
        requestAnimationFrame(() => {
            const scrolled = window.pageYOffset;
            
            parallaxElements.forEach(el => {
                const rect = el.getBoundingClientRect();
                if (rect.top < window.innerHeight && rect.bottom > 0) {
                    const speed = el.dataset.speed || 0.5;
                    const yPos = -(scrolled * speed);
                    el.style.transform = `translateY(${yPos}px)`;
                }
            });
            
            isScrolling = false;
        });
    });
}

// ==========================================
// TYPING EFFECT FOR HERO
// ==========================================

function initTypingEffect() {
    const heroTitle = document.querySelector('.hero-text h1');
    if (!heroTitle) return;
    
    const text = heroTitle.textContent;
    heroTitle.textContent = '';
    heroTitle.style.opacity = '1';
    
    let index = 0;
    
    function type() {
        if (index < text.length) {
            heroTitle.textContent += text.charAt(index);
            index++;
            setTimeout(type, 50);
        }
    }
    
    setTimeout(type, 500);
}

// ==========================================
// CUSTOM CURSOR EFFECT
// ==========================================

function initCursorEffect() {
    if (window.innerWidth < 1024) return; // Skip on mobile
    
    const cursor = document.createElement('div');
    const cursorDot = document.createElement('div');
    
    cursor.className = 'custom-cursor';
    cursorDot.className = 'cursor-dot';
    
    cursor.style.cssText = `
        width: 40px;
        height: 40px;
        border: 2px solid #667eea;
        border-radius: 50%;
        position: fixed;
        pointer-events: none;
        z-index: 99999;
        transition: all 0.15s ease;
        opacity: 0;
    `;
    
    cursorDot.style.cssText = `
        width: 8px;
        height: 8px;
        background: #667eea;
        border-radius: 50%;
        position: fixed;
        pointer-events: none;
        z-index: 99999;
        transition: transform 0.1s ease;
        opacity: 0;
    `;
    
    document.body.appendChild(cursor);
    document.body.appendChild(cursorDot);
    
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        cursor.style.opacity = '1';
        cursorDot.style.opacity = '1';
        
        cursorDot.style.left = mouseX + 'px';
        cursorDot.style.top = mouseY + 'px';
    });
    
    function animateCursor() {
        cursorX += (mouseX - cursorX) * 0.1;
        cursorY += (mouseY - cursorY) * 0.1;
        
        cursor.style.left = cursorX - 20 + 'px';
        cursor.style.top = cursorY - 20 + 'px';
        
        requestAnimationFrame(animateCursor);
    }
    animateCursor();
    
    // Hover effects
    const hoverElements = document.querySelectorAll('a, button, .service-card, .country-card');
    
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(1.5)';
            cursor.style.borderColor = '#f5576c';
            cursorDot.style.transform = 'scale(2)';
            cursorDot.style.background = '#f5576c';
        });
        
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
            cursor.style.borderColor = '#667eea';
            cursorDot.style.transform = 'scale(1)';
            cursorDot.style.background = '#667eea';
        });
    });
    
    document.addEventListener('mouseleave', () => {
        cursor.style.opacity = '0';
        cursorDot.style.opacity = '0';
    });
}

// ==========================================
// NOTIFICATION SYSTEM
// ==========================================

function showNotification(message, type = 'info') {
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        warning: 'fa-exclamation-triangle',
        info: 'fa-info-circle'
    };
    
    notification.innerHTML = `
        <i class="fas ${icons[type]}"></i>
        <span>${message}</span>
    `;
    
    const colors = {
        success: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
        error: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
        warning: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
        info: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)'
    };
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 30px;
        padding: 20px 30px;
        border-radius: 12px;
        color: white;
        font-weight: 600;
        z-index: 100000;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
        background: ${colors[type]};
        display: flex;
        align-items: center;
        gap: 12px;
        animation: slideInRight 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.4s ease-in';
        setTimeout(() => notification.remove(), 400);
    }, 3500);
}

// Add animations
const animationStyle = document.createElement('style');
animationStyle.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
    
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        75% { transform: translateX(10px); }
    }
`;
document.head.appendChild(animationStyle);

// ==========================================
// SMOOTH SCROLL
// ==========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        
        e.preventDefault();
        const target = document.querySelector(href);
        
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ==========================================
// PREVENT FORM RESUBMISSION
// ==========================================

if (window.history.replaceState) {
    window.history.replaceState(null, null, window.location.href);
}

// ==========================================
// PAGE VISIBILITY - PAUSE ANIMATIONS
// ==========================================

document.addEventListener('visibilitychange', () => {
    const videos = document.querySelectorAll('video');
    const animations = document.querySelectorAll('.particle');
    
    if (document.hidden) {
        videos.forEach(v => v.pause());
        animations.forEach(a => a.style.animationPlayState = 'paused');
    } else {
        videos.forEach(v => v.play());
        animations.forEach(a => a.style.animationPlayState = 'running');
    }
});

// ==========================================
// PERFORMANCE OPTIMIZATION
// ==========================================

// Debounce function
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Optimize scroll events
const optimizedScroll = throttle(() => {
    // Scroll-related functions
}, 100);

window.addEventListener('scroll', optimizedScroll);

// ==========================================
// CONSOLE EASTER EGG
// ==========================================

console.log('%c🌍 Global Immigration Services', 'color: #667eea; font-size: 32px; font-weight: 900; text-shadow: 2px 2px 4px rgba(0,0,0,0.2);');
console.log('%c✨ Premium Website Design', 'color: #f5576c; font-size: 18px; font-weight: 700;');
console.log('%c💼 Making Dreams Come True Since 2009', 'color: #4a5568; font-size: 14px;');
console.log('%c\n🚀 Powered by Advanced JavaScript & Modern Web Technologies', 'color: #10b981; font-size: 12px;');
console.log('%c\n⚠️  Unauthorized copying or distribution is prohibited!', 'color: #ef4444; font-size: 12px; font-weight: bold;');

// ==========================================
// SERVICE WORKER (Optional - for PWA)
// ==========================================

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment to enable service worker
        // navigator.serviceWorker.register('/sw.js')
        //     .then(reg => console.log('Service Worker registered'))
        //     .catch(err => console.log('Service Worker registration failed'));
    });
}

// ==========================================
// EXPORT FOR TESTING (Optional)
// ==========================================

window.GlobalImmigration = {
    openConsultationForm,
    openServiceForm,
    closeServiceForm,
    submitConsultationForm,
    submitServiceForm,
    submitContactForm,
    showNotification
};