// ============================================
// ANIMATIONS.JS
// ============================================

// Intersection Observer for scroll animations
function initScrollAnimations() {
    const animationElements = document.querySelectorAll('.service-card, .why-card, .stat-card, .testimonial-card, .faq-item');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                entry.target.style.animation = `slideInUp 0.8s ease-out ${index * 0.1}s forwards`;
                entry.target.style.opacity = '0';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animationElements.forEach(element => {
        observer.observe(element);
    });
}

// Counter animation for stats
function animateCounter(element, target, duration = 2000) {
    let count = 0;
    const increment = target / (duration / 16);
    const interval = setInterval(() => {
        count += increment;
        if (count >= target) {
            element.textContent = target.toLocaleString();
            clearInterval(interval);
        } else {
            element.textContent = Math.floor(count).toLocaleString();
        }
    }, 16);
}

// Trigger counter animation when stats section is visible
function initStatsAnimation() {
    const statsSection = document.querySelector('.stats-grid');
    if (!statsSection) return;

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statCards = document.querySelectorAll('.stat-card h3');
                statCards.forEach(card => {
                    const text = card.textContent;
                    const match = text.match(/\d+/);
                    if (match) {
                        const target = parseInt(match[0]);
                        animateCounter(card, target);
                    }
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    observer.observe(statsSection);
}

// Parallax effect on hero
function initParallaxEffect() {
    const heroSection = document.querySelector('.hero');
    if (!heroSection) return;

    window.addEventListener('scroll', () => {
        const scrollPosition = window.pageYOffset;
        const heroImage = heroSection.querySelector('.hero-image');
        if (heroImage) {
            heroImage.style.transform = `translateY(${scrollPosition * 0.5}px)`;
        }
    });
}

// Fade in on load
function fadeInOnLoad() {
    document.querySelectorAll('.fade-in').forEach((element, index) => {
        element.style.animation = `fadeIn 1s ease-out ${index * 0.2}s forwards`;
        element.style.opacity = '0';
    });
}

// Mouse tracking for interactive elements
function initMouseTracking() {
    const interactiveElements = document.querySelectorAll('.service-card, .why-card, .discount-card');
    
    interactiveElements.forEach(element => {
        element.addEventListener('mousemove', (e) => {
            const rect = element.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            element.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        });
        
        element.addEventListener('mouseleave', () => {
            element.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
        });
    });
}

// Add smooth transition class
function addSmoothTransitions() {
    document.querySelectorAll('a, button, input, select, textarea').forEach(element => {
        element.classList.add('smooth-transition');
    });
}

// Ripple effect on buttons
function initRippleEffect() {
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.className = 'ripple';
            
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
}

// Add ripple effect styles
function addRippleStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .btn {
            position: relative;
            overflow: hidden;
        }
        
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.6);
            transform: scale(0);
            animation: ripple-animation 0.6s ease-out;
            pointer-events: none;
        }
        
        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// Initialize all animations when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        initScrollAnimations();
        initStatsAnimation();
        initParallaxEffect();
        fadeInOnLoad();
        addSmoothTransitions();
        addRippleStyles();
        initRippleEffect();
        // Commented out as it might be too intensive
        // initMouseTracking();
    });
} else {
    initScrollAnimations();
    initStatsAnimation();
    initParallaxEffect();
    fadeInOnLoad();
    addSmoothTransitions();
    addRippleStyles();
    initRippleEffect();
}
