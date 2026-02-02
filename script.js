/**
 * Multi-Agent Landing Page - JavaScript
 * Tôm Đại Hiệp + Đội Thợ Coding
 */

document.addEventListener('DOMContentLoaded', () => {
    initScrollAnimations();
    initSmoothScroll();
    initMatrixHover();
});

/**
 * Scroll-based animations
 */
function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Trigger staggered animations for children
                const children = entry.target.querySelectorAll('.stagger-child');
                children.forEach((child, index) => {
                    setTimeout(() => {
                        child.classList.add('visible');
                    }, index * 100);
                });
            }
        });
    }, observerOptions);

    // Elements to animate on scroll
    const animateElements = document.querySelectorAll(
        '.pain-card, .feature, .agent-card, .phase, .step'
    );

    animateElements.forEach(el => {
        el.classList.add('animate-on-scroll');
        observer.observe(el);
    });

    // Section titles
    const sectionTitles = document.querySelectorAll('.section-title, .section-desc');
    sectionTitles.forEach(el => {
        el.classList.add('animate-on-scroll');
        observer.observe(el);
    });
}

/**
 * Smooth scroll for anchor links
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 20;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Matrix table hover effects
 */
function initMatrixHover() {
    const matrixRows = document.querySelectorAll('.matrix-row');
    
    matrixRows.forEach(row => {
        row.addEventListener('mouseenter', () => {
            const cells = row.querySelectorAll('.matrix-cell');
            cells.forEach((cell, index) => {
                if (index > 0) {
                    cell.style.transform = 'scale(1.1)';
                    cell.style.transition = 'transform 0.2s ease';
                }
            });
        });
        
        row.addEventListener('mouseleave', () => {
            const cells = row.querySelectorAll('.matrix-cell');
            cells.forEach(cell => {
                cell.style.transform = 'scale(1)';
            });
        });
    });
}

/**
 * Typing animation for ASCII art (optional enhancement)
 */
function typeAsciiArt() {
    const asciiElement = document.querySelector('.ascii-art');
    if (!asciiElement) return;
    
    const originalText = asciiElement.textContent;
    asciiElement.textContent = '';
    
    let charIndex = 0;
    const typeSpeed = 5; // ms per character
    
    function typeChar() {
        if (charIndex < originalText.length) {
            asciiElement.textContent += originalText[charIndex];
            charIndex++;
            setTimeout(typeChar, typeSpeed);
        }
    }
    
    // Start typing after a delay
    setTimeout(typeChar, 1000);
}

/**
 * Add glow effect to cards on mouse move
 */
document.addEventListener('mousemove', (e) => {
    const cards = document.querySelectorAll('.glass-card');
    
    cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        // Only apply effect if mouse is near the card
        if (x >= -50 && x <= rect.width + 50 && y >= -50 && y <= rect.height + 50) {
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        }
    });
});

/**
 * Parallax effect for hero background
 */
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroGrid = document.querySelector('.hero-bg-grid');
    
    if (heroGrid && scrolled < window.innerHeight) {
        heroGrid.style.transform = `translate(${scrolled * 0.1}px, ${scrolled * 0.1}px)`;
    }
});

/**
 * Active section highlighting (for navigation if added later)
 */
function highlightActiveSection() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 100;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            // Can be used to highlight nav items
            console.log('Active section:', sectionId);
        }
    });
}

// Debounce scroll handler for performance
let scrollTimeout;
window.addEventListener('scroll', () => {
    if (scrollTimeout) {
        window.cancelAnimationFrame(scrollTimeout);
    }
    scrollTimeout = window.requestAnimationFrame(() => {
        highlightActiveSection();
    });
});
