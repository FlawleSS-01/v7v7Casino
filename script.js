// Exchange rates animation
const exchangeRates = {
    usd: { min: 110, max: 115, current: 112.45 },
    eur: { min: 116, max: 122, current: 118.32 },
    gbp: { min: 138, max: 145, current: 140.75 }
};

// Winner notifications array
const winnerMessages = [
    "Ahmed just won ৳35,000 on Dragon Queen Megaways!",
    "Fatima hit ৳1.2M on Penalty Duel!",
    "Rafiq won ৳950,000 playing Grand Mustang!",
    "Sabina hit a 2500x in Lady Licky Gun bonus round!",
    "Nayem won big on Blackjack Multihand PRO2!",
    "Rashid just won ৳75,000 on Joker vs Joker!",
    "Kulsum hit the jackpot on BigTuna Bonanza!",
    "Karim won ৳2.3M on Lightning Roulette!",
    "Nasir scored big on Teen Patti Live!",
    "Marium won ৳180,000 on Cat's Soup!"
];

let currentWinnerIndex = 0;

// Update exchange rates with animation
function updateExchangeRates() {
    Object.keys(exchangeRates).forEach(currency => {
        const rate = exchangeRates[currency];
        const change = (Math.random() - 0.5) * 0.5;
        rate.current = Math.max(rate.min, Math.min(rate.max, rate.current + change));
        
        const element = document.getElementById(`${currency}-rate`);
        if (element) {
            element.textContent = rate.current.toFixed(2);
            element.style.animation = 'none';
            setTimeout(() => {
                element.style.animation = 'pulse 2s infinite';
            }, 10);
        }
    });
}

// Update winner notifications
function updateWinnerNotification() {
    const winnerElement = document.getElementById('winner-text');
    if (winnerElement) {
        winnerElement.style.animation = 'none';
        setTimeout(() => {
            winnerElement.textContent = winnerMessages[currentWinnerIndex];
            winnerElement.style.animation = 'bounce 2s infinite';
            currentWinnerIndex = (currentWinnerIndex + 1) % winnerMessages.length;
        }, 100);
    }
}

// Mobile menu functionality
function initMobileMenu() {
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            mobileToggle.classList.toggle('active');
        });
    }
}

// Intersection Observer for animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                
                // Add animation classes based on element position
                if (element.classList.contains('hero-card')) {
                    element.classList.add('fade-in');
                } else if (element.classList.contains('category-card')) {
                    element.classList.add('slide-in-left');
                } else if (element.classList.contains('feature-item')) {
                    element.classList.add('scale-in');
                } else if (element.classList.contains('content-card')) {
                    element.classList.add('fade-in');
                }
                
                observer.unobserve(element);
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animatedElements = document.querySelectorAll(
        '.hero-card, .category-card, .feature-item, .content-card'
    );
    
    animatedElements.forEach(el => observer.observe(el));
}

// Button hover effects
function initButtonEffects() {
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px) scale(1.05)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
        
        button.addEventListener('click', function(e) {
            // Create ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.3);
                transform: scale(0);
                animation: ripple 0.6s linear;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                pointer-events: none;
            `;
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

// Add ripple animation CSS
function addRippleAnimation() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// Floating buttons visibility on scroll
function initFloatingButtons() {
    const floatingButtons = document.querySelector('.floating-buttons');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 300) {
            floatingButtons.style.opacity = '1';
            floatingButtons.style.transform = 'translateY(0)';
        } else {
            floatingButtons.style.opacity = '0.7';
            floatingButtons.style.transform = 'translateY(10px)';
        }
        
        lastScrollTop = scrollTop;
    });
}

// Card tilt effect
function initCardTiltEffect() {
    const cards = document.querySelectorAll('.hero-card, .category-card, .content-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
        });
    });
}

// Parallax effect for hero section
function initParallaxEffect() {
    const hero = document.querySelector('.hero');
    
    if (hero) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            
            if (hero.style) {
                hero.style.transform = `translateY(${rate}px)`;
            }
        });
    }
}

// Typewriter effect for hero text
function initTypewriterEffect() {
    const heroTitle = document.querySelector('.main-card h1');
    
    if (heroTitle) {
        const text = heroTitle.textContent;
        heroTitle.textContent = '';
        let i = 0;
        
        const typeWriter = () => {
            if (i < text.length) {
                heroTitle.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        };
        
        setTimeout(typeWriter, 1000);
    }
}

// Initialize smooth scrolling for anchor links
function initSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Preloader
function initPreloader() {
    window.addEventListener('load', () => {
        const preloader = document.querySelector('.preloader');
        if (preloader) {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.remove();
            }, 500);
        }
    });
}

// Performance optimization - lazy loading
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Initialize all functions when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initMobileMenu();
    initScrollAnimations();
    initButtonEffects();
    addRippleAnimation();
    initFloatingButtons();
    initCardTiltEffect();
    initParallaxEffect();
    initSmoothScrolling();
    initPreloader();
    initLazyLoading();
    
    // Start periodic updates
    setInterval(updateExchangeRates, 5000); // Update rates every 5 seconds
    setInterval(updateWinnerNotification, 8000); // Update winner every 8 seconds
    
    // Initial calls
    updateExchangeRates();
    updateWinnerNotification();
    
    // Add loading states to buttons
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            if (!this.classList.contains('loading')) {
                const originalText = this.innerHTML;
                this.classList.add('loading');
                this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
                
                setTimeout(() => {
                    this.classList.remove('loading');
                    this.innerHTML = originalText;
                }, 2000);
            }
        });
    });
    
    // Console welcome message
    console.log(`
    🎰 Welcome to v7v7 Casino Developer Console! 🎰
    
    🎮 Bangladesh's Premier Online Casino
    💰 300% Welcome Bonus + 200 Free Spins
    ⚡ Lightning Fast Withdrawals in 90 seconds
    🎯 Over 2,000+ Games Available
    
    Happy Gaming! 🎲
    `);
});

// Add CSS for mobile menu
 