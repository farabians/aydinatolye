/**
 * AYDIN ATÖLYE - Main JavaScript Module
 * Custom Furniture Atelier & Architectural Portfolio Script
 */

// Global Configuration
const whatsappNumber = "905334953978"; // Easily customizable WhatsApp phone number

document.addEventListener('DOMContentLoaded', () => {
    initHeaderState();
    initHeroSlider();
    initPortfolioFilter();
    initLightboxModal();
    initContactForm();
    initWhatsAppLinks();
    initScrollAnimations();
});

function initHeaderState() {
    initHeaderScroll();
    initMobileNav();
}

/**
 * 1. STICKY HEADER & ACTIVE NAV INDICATOR
 */
function initHeaderScroll() {
    const header = document.querySelector('.site-header');
    if (!header) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Highlight current page link
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPath || (currentPath === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });
}

/**
 * 2. MOBILE NAVIGATION DRAWER
 */
function initMobileNav() {
    const toggleBtn = document.querySelector('.mobile-toggle');
    const mainNav = document.querySelector('.main-nav');
    
    if (!toggleBtn || !mainNav) return;

    toggleBtn.addEventListener('click', () => {
        mainNav.classList.toggle('active');
        toggleBtn.classList.toggle('open');
    });

    // Close when clicking outside or link
    document.addEventListener('click', (e) => {
        if (!mainNav.contains(e.target) && !toggleBtn.contains(e.target)) {
            mainNav.classList.remove('active');
        }
    });
}

/**
 * 3. HERO IMAGE SLIDER
 */
function initHeroSlider() {
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.slider-dot');
    const prevBtn = document.querySelector('.slider-prev');
    const nextBtn = document.querySelector('.slider-next');

    if (!slides.length) return;

    let currentIndex = 0;
    let slideInterval;

    function goToSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));

        currentIndex = (index + slides.length) % slides.length;

        slides[currentIndex].classList.add('active');
        if (dots[currentIndex]) {
            dots[currentIndex].classList.add('active');
        }
    }

    function startAutoSlide() {
        slideInterval = setInterval(() => {
            goToSlide(currentIndex + 1);
        }, 5000);
    }

    function resetAutoSlide() {
        clearInterval(slideInterval);
        startAutoSlide();
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            goToSlide(currentIndex + 1);
            resetAutoSlide();
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            goToSlide(currentIndex - 1);
            resetAutoSlide();
        });
    }

    dots.forEach((dot, idx) => {
        dot.addEventListener('click', () => {
            goToSlide(idx);
            resetAutoSlide();
        });
    });

    startAutoSlide();
}

/**
 * 4. PORTFOLIO FILTER SYSTEM
 */
function initPortfolioFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const items = document.querySelectorAll('.portfolio-item');

    if (!filterBtns.length || !items.length) return;

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            items.forEach(item => {
                const category = item.getAttribute('data-category');
                if (filterValue === 'all' || category === filterValue) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'translateY(15px)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 350);
                }
            });
        });
    });
}

/**
 * 5. PORTFOLIO LIGHTBOX MODAL
 */
function initLightboxModal() {
    const modal = document.querySelector('.lightbox-modal');
    const modalImg = document.querySelector('.lightbox-img');
    const modalTitle = document.querySelector('.lightbox-title');
    const modalCategory = document.querySelector('.lightbox-category-badge');
    const modalDesc = document.querySelector('.lightbox-desc');
    const closeBtn = document.querySelector('.lightbox-close');
    const prevBtn = document.querySelector('.lightbox-prev');
    const nextBtn = document.querySelector('.lightbox-next');
    const triggerCards = document.querySelectorAll('[data-lightbox-img]');

    if (!modal || !triggerCards.length) return;

    let itemsData = [];
    let currentIdx = 0;

    triggerCards.forEach((card, idx) => {
        itemsData.push({
            img: card.getAttribute('data-lightbox-img'),
            title: card.getAttribute('data-lightbox-title') || 'Mobilya Projesi',
            category: card.getAttribute('data-lightbox-category') || 'ÖZEL ÜRETİM',
            desc: card.getAttribute('data-lightbox-desc') || 'Aydın Atölye mimari tasarım ve ustalık anlayışıyla üretilmiş özel mobilya uygulaması.'
        });

        card.addEventListener('click', (e) => {
            e.preventDefault();
            openModal(idx);
        });
    });

    function openModal(index) {
        currentIdx = index;
        updateModalContent();
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    function updateModalContent() {
        const item = itemsData[currentIdx];
        if (!item) return;

        if (modalImg) modalImg.src = item.img;
        if (modalTitle) modalTitle.textContent = item.title;
        if (modalCategory) modalCategory.textContent = item.category;
        if (modalDesc) modalDesc.textContent = item.desc;
    }

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            currentIdx = (currentIdx - 1 + itemsData.length) % itemsData.length;
            updateModalContent();
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            currentIdx = (currentIdx + 1) % itemsData.length;
            updateModalContent();
        });
    }

    document.addEventListener('keydown', (e) => {
        if (!modal.classList.contains('active')) return;
        if (e.key === 'Escape') closeModal();
        if (e.key === 'ArrowLeft' && prevBtn) prevBtn.click();
        if (e.key === 'ArrowRight' && nextBtn) nextBtn.click();
    });
}

/**
 * 6. CONTACT FORM HANDLING
 */
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;

        submitBtn.innerHTML = `GÖNDERİLİYOR...`;
        submitBtn.disabled = true;

        setTimeout(() => {
            submitBtn.innerHTML = `MESAJINIZ ALINDI ✓`;
            submitBtn.style.backgroundColor = '#4A8B57';
            submitBtn.style.borderColor = '#4A8B57';
            contactForm.reset();

            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.style.backgroundColor = '';
                submitBtn.style.borderColor = '';
                submitBtn.disabled = false;
            }, 4000);
        }, 1200);
    });
}

/**
 * 7. WHATSAPP LINK INTEGRATION
 */
function initWhatsAppLinks() {
    const waButtons = document.querySelectorAll('.whatsapp-link');
    waButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const message = encodeURIComponent("Merhaba Aydın Atölye, özel mobilya projem için teklif ve bilgi almak istiyorum.");
            window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');
        });
    });
}

/**
 * 8. SCROLL-TRIGGERED ANIMATIONS
 */
function initScrollAnimations() {
    // Intersection Observer için options
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -80px 0px'
    };

    // Observer callback
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Advantage items
    const advantageItems = document.querySelectorAll('.advantage-item');
    advantageItems.forEach((item, index) => {
        item.classList.add('scroll-animate', `animate-delay-${(index % 5) + 1}`);
        observer.observe(item);
    });

    // Project cards
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach((card, index) => {
        card.classList.add('scroll-animate', `animate-delay-${(index % 5) + 1}`);
        observer.observe(card);
    });

    // Service boxes
    const serviceBoxes = document.querySelectorAll('.service-box');
    serviceBoxes.forEach((box, index) => {
        box.classList.add('scroll-animate', `animate-delay-${(index % 5) + 1}`);
        observer.observe(box);
    });

    // Process steps
    const processSteps = document.querySelectorAll('.process-step');
    processSteps.forEach((step, index) => {
        step.classList.add('scroll-animate', `animate-delay-${(index % 5) + 1}`);
        observer.observe(step);
    });

    // Section titles
    const sectionTitles = document.querySelectorAll('.section-title');
    sectionTitles.forEach(title => {
        title.classList.add('scroll-animate');
        observer.observe(title);
    });

    // About section
    const aboutImage = document.querySelector('.about-image-wrapper');
    const aboutText = document.querySelector('.about-text-content');
    
    if (aboutImage) {
        aboutImage.classList.add('scroll-animate-left');
        observer.observe(aboutImage);
    }
    
    if (aboutText) {
        aboutText.classList.add('scroll-animate-right');
        observer.observe(aboutText);
    }

    // CTA Banner
    const ctaTitle = document.querySelector('.cta-title');
    if (ctaTitle) {
        ctaTitle.classList.add('scroll-animate');
        observer.observe(ctaTitle);
    }

    // Customer reviews and CTA actions
    const reviewCards = document.querySelectorAll('.review-card');
    reviewCards.forEach((card, index) => {
        card.classList.add('scroll-animate', `animate-delay-${(index % 3) + 1}`);
        observer.observe(card);
    });

    const reviewsIntro = document.querySelector('.reviews-intro');
    if (reviewsIntro) {
        reviewsIntro.classList.add('scroll-animate');
        observer.observe(reviewsIntro);
    }

    const ctaActions = document.querySelector('.cta-actions');
    if (ctaActions) {
        ctaActions.classList.add('scroll-animate');
        observer.observe(ctaActions);
    }
}
