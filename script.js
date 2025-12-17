/**
 * LUMIÈRE TOKYO - Luxury Hotel Website
 * JavaScript Interactions
 */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize loader first
    initLoader();
    
    // Initialize all modules
    initHeaderScroll();
    initMobileMenu();
    initScrollReveal();
    initFloatingButton();
    initSmoothScroll();
    initReservationForm();
    initScrollSpy();
    
    // Advanced animations
    initHeroAnimation();
    initParallax();
    initScrollProgress();
    initCursorGlow();
    initMagneticButtons();
    initTiltEffect();
    initPageTransition();
});

/**
 * Loading Screen
 * Shows elegant loading animation and hides when page is ready
 */
function initLoader() {
    const loader = document.getElementById('loader');
    
    if (!loader) return;

    // Minimum display time for the loader (for aesthetic purposes)
    const minLoadTime = 2500;
    const startTime = Date.now();

    // Hide loader when everything is ready
    function hideLoader() {
        const elapsedTime = Date.now() - startTime;
        const remainingTime = Math.max(0, minLoadTime - elapsedTime);

        setTimeout(() => {
            loader.classList.add('hidden');
            
            // Enable scroll
            document.body.style.overflow = '';
            
            // Remove loader from DOM after animation
            setTimeout(() => {
                loader.remove();
            }, 800);
        }, remainingTime);
    }

    // Disable scroll during loading
    document.body.style.overflow = 'hidden';

    // Wait for all resources to load
    if (document.readyState === 'complete') {
        hideLoader();
    } else {
        window.addEventListener('load', hideLoader);
    }
}

/**
 * Header Scroll Effect
 * Changes header style when scrolling
 */
function initHeaderScroll() {
    const header = document.getElementById('header');
    const scrollThreshold = 100;

    function updateHeader() {
        if (window.scrollY > scrollThreshold) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', throttle(updateHeader, 100));
    updateHeader(); // Check initial state
}

/**
 * Mobile Menu Toggle
 */
function initMobileMenu() {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-nav-links a');
    let isOpen = false;

    function toggleMenu() {
        isOpen = !isOpen;
        
        if (isOpen) {
            mobileMenu.classList.add('active');
            menuBtn.classList.add('active');
            document.body.style.overflow = 'hidden';
            
            // Animate menu button to X
            const spans = menuBtn.querySelectorAll('span');
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
        } else {
            closeMenu();
        }
    }

    function closeMenu() {
        isOpen = false;
        mobileMenu.classList.remove('active');
        menuBtn.classList.remove('active');
        document.body.style.overflow = '';
        
        // Reset menu button
        const spans = menuBtn.querySelectorAll('span');
        spans[0].style.transform = '';
        spans[1].style.opacity = '';
        spans[2].style.transform = '';
    }

    menuBtn.addEventListener('click', toggleMenu);

    // Close menu when clicking links
    mobileLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && isOpen) {
            closeMenu();
        }
    });
}

/**
 * Scroll Reveal Animation
 * Reveals elements as they enter the viewport
 */
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -100px 0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(element => {
        observer.observe(element);
    });
}

/**
 * Scroll Spy
 * Highlights current section in navigation
 */
function initScrollSpy() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-links a');
    
    function updateActiveLink() {
        const scrollPosition = window.scrollY + 150; // Offset for header
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                // Remove active class from all links
                navLinks.forEach(link => link.classList.remove('active'));
                mobileNavLinks.forEach(link => link.classList.remove('active'));
                
                // Add active class to current section link
                const activeLink = document.querySelector(`.nav-links a[href="#${sectionId}"]`);
                const activeMobileLink = document.querySelector(`.mobile-nav-links a[href="#${sectionId}"]`);
                
                if (activeLink) activeLink.classList.add('active');
                if (activeMobileLink) activeMobileLink.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', throttle(updateActiveLink, 100));
    updateActiveLink(); // Check initial state
}

/**
 * Floating Reserve Button
 * Shows/hides based on scroll position
 */
function initFloatingButton() {
    const floatingBtn = document.querySelector('.floating-reserve-btn');
    const hero = document.getElementById('hero');
    
    if (!floatingBtn || !hero) return;

    function updateFloatingBtn() {
        const heroBottom = hero.offsetTop + hero.offsetHeight;
        
        if (window.scrollY > heroBottom - 200) {
            floatingBtn.classList.add('visible');
        } else {
            floatingBtn.classList.remove('visible');
        }
    }

    window.addEventListener('scroll', throttle(updateFloatingBtn, 100));
}

/**
 * Smooth Scroll for Anchor Links
 */
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            
            // Skip if it's just "#"
            if (href === '#') return;
            
            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                
                const headerHeight = document.getElementById('header').offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Reservation Form
 * Handles form interactions and validation
 */
function initReservationForm() {
    const form = document.getElementById('reservationForm');
    
    if (!form) return;

    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    const checkinInput = document.getElementById('checkin');
    const checkoutInput = document.getElementById('checkout');
    
    if (checkinInput) {
        checkinInput.min = today;
        checkinInput.value = today;
    }
    
    // Update checkout min date when checkin changes
    if (checkinInput && checkoutInput) {
        checkinInput.addEventListener('change', () => {
            const checkinDate = new Date(checkinInput.value);
            checkinDate.setDate(checkinDate.getDate() + 1);
            const minCheckout = checkinDate.toISOString().split('T')[0];
            checkoutInput.min = minCheckout;
            
            // If checkout is before new checkin, update it
            if (checkoutInput.value && checkoutInput.value <= checkinInput.value) {
                checkoutInput.value = minCheckout;
            }
        });
        
        // Set initial checkout
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        checkoutInput.min = tomorrow.toISOString().split('T')[0];
        checkoutInput.value = tomorrow.toISOString().split('T')[0];
    }

    // Form submission
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());
        
        // Show confirmation (in real app, this would submit to server)
        showReservationConfirmation(data);
    });
}

/**
 * Show Reservation Confirmation
 * Displays a modal with reservation details
 */
function showReservationConfirmation(data) {
    // Create modal
    const modal = document.createElement('div');
    modal.className = 'reservation-modal';
    modal.innerHTML = `
        <div class="modal-overlay"></div>
        <div class="modal-content">
            <button class="modal-close" aria-label="閉じる">&times;</button>
            <div class="modal-header">
                <span class="modal-icon">✓</span>
                <h3>検索を受け付けました</h3>
            </div>
            <div class="modal-body">
                <p>以下の内容で空室を検索しています。</p>
                <ul class="reservation-details">
                    <li><strong>チェックイン:</strong> ${formatDate(data.checkin)}</li>
                    <li><strong>チェックアウト:</strong> ${formatDate(data.checkout)}</li>
                    <li><strong>ご人数:</strong> ${data.guests}名</li>
                    <li><strong>客室数:</strong> ${data.rooms}室</li>
                    ${data.roomtype ? `<li><strong>客室タイプ:</strong> ${getRoomTypeName(data.roomtype)}</li>` : ''}
                </ul>
                <p class="modal-note">※ これはデモ画面です。実際の予約処理は行われません。</p>
            </div>
            <button class="btn btn-primary modal-btn">閉じる</button>
        </div>
    `;

    // Add modal styles
    const style = document.createElement('style');
    style.textContent = `
        .reservation-modal {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            z-index: 2000;
            display: flex;
            align-items: center;
            justify-content: center;
            opacity: 0;
            animation: fadeIn 0.3s forwards;
        }
        .modal-overlay {
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(10, 22, 40, 0.9);
        }
        .modal-content {
            position: relative;
            background: #fff;
            padding: 48px;
            max-width: 480px;
            width: 90%;
            text-align: center;
            transform: translateY(20px);
            animation: slideUp 0.3s 0.1s forwards;
            opacity: 0;
        }
        .modal-close {
            position: absolute;
            top: 16px;
            right: 16px;
            background: none;
            border: none;
            font-size: 24px;
            cursor: pointer;
            color: #999;
            transition: color 0.3s;
        }
        .modal-close:hover {
            color: #333;
        }
        .modal-header {
            margin-bottom: 24px;
        }
        .modal-icon {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 64px;
            height: 64px;
            border-radius: 50%;
            background: #c9a962;
            color: #0a1628;
            font-size: 28px;
            margin-bottom: 16px;
        }
        .modal-header h3 {
            font-size: 22px;
            font-weight: 400;
        }
        .modal-body {
            margin-bottom: 32px;
        }
        .modal-body > p {
            font-size: 14px;
            color: #666;
            margin-bottom: 20px;
        }
        .reservation-details {
            list-style: none;
            text-align: left;
            background: #f8f6f2;
            padding: 20px 24px;
            margin-bottom: 16px;
        }
        .reservation-details li {
            padding: 8px 0;
            font-size: 14px;
            border-bottom: 1px solid rgba(0,0,0,0.05);
        }
        .reservation-details li:last-child {
            border-bottom: none;
        }
        .reservation-details strong {
            color: #c9a962;
            font-weight: 400;
            margin-right: 8px;
        }
        .modal-note {
            font-size: 12px !important;
            color: #999 !important;
        }
        .modal-btn {
            min-width: 200px;
        }
        @keyframes fadeIn {
            to { opacity: 1; }
        }
        @keyframes slideUp {
            to { 
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;

    document.head.appendChild(style);
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';

    // Close handlers
    const closeModal = () => {
        modal.style.animation = 'fadeIn 0.3s reverse';
        setTimeout(() => {
            modal.remove();
            style.remove();
            document.body.style.overflow = '';
        }, 300);
    };

    modal.querySelector('.modal-close').addEventListener('click', closeModal);
    modal.querySelector('.modal-overlay').addEventListener('click', closeModal);
    modal.querySelector('.modal-btn').addEventListener('click', closeModal);
    
    document.addEventListener('keydown', function escHandler(e) {
        if (e.key === 'Escape') {
            closeModal();
            document.removeEventListener('keydown', escHandler);
        }
    });
}

/**
 * Helper: Format Date
 */
function formatDate(dateString) {
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();
    const weekdays = ['日', '月', '火', '水', '木', '金', '土'];
    const weekday = weekdays[date.getDay()];
    
    return `${year}年${month}月${day}日（${weekday}）`;
}

/**
 * Helper: Get Room Type Name
 */
function getRoomTypeName(type) {
    const types = {
        'superior': 'スーペリアルーム',
        'deluxe': 'デラックスルーム',
        'suite': 'プレミアムスイート'
    };
    return types[type] || type;
}

/**
 * Utility: Throttle Function
 * Limits function execution rate
 */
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

/**
 * Utility: Debounce Function
 * Delays function execution until after wait period
 */
function debounce(func, wait) {
    let timeout;
    return function(...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), wait);
    };
}

/**
 * Hero Animation
 * Elegant fade-in animation for hero elements
 */
function initHeroAnimation() {
    const heroElements = document.querySelectorAll('.hero-fade');
    
    // Trigger animation after loader
    setTimeout(() => {
        heroElements.forEach(element => {
            element.classList.add('visible');
        });
    }, 2600);
}

/**
 * Parallax Effect
 * Creates depth with scroll-based movement
 */
function initParallax() {
    const parallaxElements = document.querySelectorAll('.hero-content, .section-header, .concept-visual, .spa-visual');
    
    function updateParallax() {
        const scrolled = window.scrollY;
        
        parallaxElements.forEach(element => {
            const rect = element.getBoundingClientRect();
            const elementTop = rect.top + scrolled;
            const elementCenter = elementTop + rect.height / 2;
            const viewportCenter = scrolled + window.innerHeight / 2;
            const distance = (viewportCenter - elementCenter) / 10;
            
            // Apply subtle parallax
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                element.style.transform = `translateY(${distance * 0.3}px)`;
            }
        });
        
        // Hero video parallax
        const heroVideo = document.querySelector('.hero-video');
        if (heroVideo && scrolled < window.innerHeight) {
            heroVideo.style.transform = `translate(-50%, calc(-50% + ${scrolled * 0.3}px))`;
        }
    }
    
    window.addEventListener('scroll', throttle(updateParallax, 16));
}

/**
 * Scroll Progress Indicator
 * Shows reading progress at top of page
 */
function initScrollProgress() {
    const progressBar = document.getElementById('scrollProgress');
    if (!progressBar) return;
    
    function updateProgress() {
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = window.scrollY;
        const progress = scrolled / scrollHeight;
        
        progressBar.style.transform = `scaleX(${progress})`;
    }
    
    window.addEventListener('scroll', throttle(updateProgress, 16));
}

/**
 * Cursor Glow Effect
 * Creates a subtle glow that follows the cursor
 */
function initCursorGlow() {
    const cursorGlow = document.getElementById('cursorGlow');
    if (!cursorGlow) return;
    
    // Only on desktop
    if (window.innerWidth < 1024) return;
    
    let mouseX = 0, mouseY = 0;
    let glowX = 0, glowY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursorGlow.classList.add('visible');
    });
    
    document.addEventListener('mouseleave', () => {
        cursorGlow.classList.remove('visible');
    });
    
    // Smooth follow animation
    function animateGlow() {
        glowX += (mouseX - glowX) * 0.1;
        glowY += (mouseY - glowY) * 0.1;
        
        cursorGlow.style.left = `${glowX}px`;
        cursorGlow.style.top = `${glowY}px`;
        
        requestAnimationFrame(animateGlow);
    }
    
    animateGlow();
}

/**
 * Magnetic Button Effect
 * Buttons slightly attract toward cursor on hover
 */
function initMagneticButtons() {
    const magneticBtns = document.querySelectorAll('.magnetic-btn');
    
    magneticBtns.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
        });
        
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translate(0, 0)';
        });
    });
}

/**
 * 3D Tilt Effect
 * Cards tilt based on mouse position
 */
function initTiltEffect() {
    const cards = document.querySelectorAll('.room-card, .facility-item');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
}

/**
 * Page Transition
 * Smooth transition when navigating between pages
 */
function initPageTransition() {
    const transition = document.getElementById('pageTransition');
    if (!transition) return;
    
    // Get all internal links
    const internalLinks = document.querySelectorAll('a[href$=".html"]');
    
    internalLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const href = link.getAttribute('href');
            
            // Trigger transition
            transition.classList.add('active');
            
            // Navigate after animation
            setTimeout(() => {
                window.location.href = href;
            }, 600);
        });
    });
}

/**
 * Enhanced Scroll Reveal with Stagger
 * Reveals elements with staggered timing
 */
function initStaggerReveal() {
    const staggerContainers = document.querySelectorAll('.reveal-stagger');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.2,
        rootMargin: '0px 0px -50px 0px'
    });
    
    staggerContainers.forEach(container => {
        observer.observe(container);
    });
}

