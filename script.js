/* ================================================================
   $HI - HUMAN INTELLIGENCE WEBSITE JAVASCRIPT
   All Interactive Functionality
   ================================================================ */

// ================================================================
// SMOOTH SCROLL NAVIGATION
// ================================================================

// Smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        
        // Skip if it's just "#" (placeholder links)
        if (href === '#') {
            e.preventDefault();
            return;
        }
        
        // Scroll to target section
        const targetId = href.substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
            e.preventDefault();
            const navHeight = 80; // Offset for sticky nav
            const targetPosition = targetElement.offsetTop - navHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
            
            // Close mobile menu if open
            const mobileMenu = document.querySelector('.mobile-menu');
            if (mobileMenu.classList.contains('active')) {
                mobileMenu.classList.remove('active');
                document.querySelector('.hamburger').classList.remove('active');
            }
        }
    });
});

// Scroll to top when clicking logo
document.querySelector('.nav-logo').addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ================================================================
// COPY TO CLIPBOARD (Contract Address)
// ================================================================

const copyButton = document.querySelector('.copy-button');
const contractAddress = document.querySelector('.contract-address');

if (copyButton && contractAddress) {
    copyButton.addEventListener('click', async () => {
        try {
            // Copy to clipboard
            await navigator.clipboard.writeText(contractAddress.textContent);
            
            // Change button state
            const originalText = copyButton.textContent;
            copyButton.textContent = 'Copied!';
            copyButton.classList.add('copied');
            
            // Revert after 2 seconds
            setTimeout(() => {
                copyButton.textContent = originalText;
                copyButton.classList.remove('copied');
            }, 2000);
        } catch (err) {
            console.error('Failed to copy:', err);
            // Fallback for older browsers
            const textArea = document.createElement('textarea');
            textArea.value = contractAddress.textContent;
            document.body.appendChild(textArea);
            textArea.select();
            try {
                document.execCommand('copy');
                copyButton.textContent = 'Copied!';
                copyButton.classList.add('copied');
                setTimeout(() => {
                    copyButton.textContent = 'Copy';
                    copyButton.classList.remove('copied');
                }, 2000);
            } catch (err) {
                console.error('Fallback copy failed:', err);
            }
            document.body.removeChild(textArea);
        }
    });
}

// ================================================================
// MODAL FUNCTIONALITY
// ================================================================

const comingSoonModal = document.getElementById('comingSoonModal');
const realityCheckModal = document.getElementById('realityCheckModal');
const comingSoonButtons = document.querySelectorAll('.coming-soon-button');
const realityCheckLink = document.querySelector('.reality-check-link');
const modalCloseButtons = document.querySelectorAll('.modal-close');
const modalOverlays = document.querySelectorAll('.modal-overlay');

// Open "Coming Soon" modal
comingSoonButtons.forEach(button => {
    button.addEventListener('click', () => {
        openModal(comingSoonModal);
    });
});

// Open "Reality Check" modal
if (realityCheckLink) {
    realityCheckLink.addEventListener('click', (e) => {
        e.preventDefault();
        openModal(realityCheckModal);
    });
}

// Close modals when clicking close button
modalCloseButtons.forEach(button => {
    button.addEventListener('click', () => {
        const modal = button.closest('.modal-overlay');
        closeModal(modal);
    });
});

// Close modals when clicking overlay
modalOverlays.forEach(overlay => {
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            closeModal(overlay);
        }
    });
});

// Close modals with ESC key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        modalOverlays.forEach(overlay => {
            if (overlay.classList.contains('active')) {
                closeModal(overlay);
            }
        });
    }
});

// Modal helper functions
function openModal(modal) {
    modal.classList.add('active');
    document.body.classList.add('modal-open');
}

function closeModal(modal) {
    modal.classList.remove('active');
    document.body.classList.remove('modal-open');
}

// ================================================================
// MOBILE MENU TOGGLE
// ================================================================

const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');

if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        mobileMenu.classList.toggle('active');
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
            hamburger.classList.remove('active');
            mobileMenu.classList.remove('active');
        }
    });
    
    // Close mobile menu when clicking a link
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            mobileMenu.classList.remove('active');
        });
    });
}

// ================================================================
// STICKY NAV SHADOW ON SCROLL
// ================================================================

const nav = document.getElementById('main-nav');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// ================================================================
// SCROLL ANIMATIONS (Fade-in on scroll)
// ================================================================

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Optionally unobserve after animation
            // observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all elements with fade-in class
const fadeInElements = document.querySelectorAll('.fade-in-element');
fadeInElements.forEach(element => {
    observer.observe(element);
});

// Also observe major sections for scroll reveal
const sections = document.querySelectorAll('section');
sections.forEach(section => {
    section.classList.add('fade-in-element');
    observer.observe(section);
});

// ================================================================
// DYNAMIC COUNTER (Optional Enhancement)
// ================================================================

// This is a placeholder function that can be enhanced later
// to fetch real-time data from a backend or smart contract
function updateCounter() {
    const counterElement = document.querySelector('.counter-number');
    if (counterElement) {
        // Placeholder: Animate from 0 to 1234
        const targetNumber = 1234;
        let currentNumber = 0;
        const increment = Math.ceil(targetNumber / 50);
        const duration = 2000; // 2 seconds
        const stepTime = duration / 50;
        
        const timer = setInterval(() => {
            currentNumber += increment;
            if (currentNumber >= targetNumber) {
                currentNumber = targetNumber;
                clearInterval(timer);
            }
            counterElement.textContent = currentNumber.toLocaleString();
        }, stepTime);
    }
}

// Trigger counter animation when footer is visible
const footerObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            updateCounter();
            footerObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });

const footer = document.querySelector('.footer');
if (footer) {
    footerObserver.observe(footer);
}

// ================================================================
// SMOOTH LOADING ANIMATION
// ================================================================

// Add fade-in class to body on page load
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// ================================================================
// HAMBURGER ANIMATION
// ================================================================

// Add animation to hamburger icon
if (hamburger) {
    const spans = hamburger.querySelectorAll('span');
    
    hamburger.addEventListener('click', () => {
        if (hamburger.classList.contains('active')) {
            // Transform to X
            spans[0].style.transform = 'rotate(45deg) translateY(9px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translateY(-9px)';
        } else {
            // Transform back to hamburger
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
}

// ================================================================
// PERFORMANCE OPTIMIZATION
// ================================================================

// Debounce scroll events for better performance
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

// Apply debounce to scroll handler
const debouncedScrollHandler = debounce(() => {
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
}, 10);

window.addEventListener('scroll', debouncedScrollHandler);

// ================================================================
// CONSOLE MESSAGE (Easter Egg)
// ================================================================

console.log('%c$HI - HUMAN INTELLIGENCE', 'color: #d4af37; font-size: 24px; font-weight: bold; font-family: serif;');
console.log('%cThe original intelligence. Built by humans, for humans.', 'color: #b0b0b0; font-size: 14px;');
console.log('%cThink before you prompt. 🧠', 'color: #d4af37; font-size: 12px;');

// ================================================================
// ACCESSIBILITY ENHANCEMENTS
// ================================================================

// Add keyboard navigation support for modals
document.addEventListener('keydown', (e) => {
    // Tab trapping in modal
    const activeModal = document.querySelector('.modal-overlay.active');
    if (activeModal) {
        const focusableElements = activeModal.querySelectorAll(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        
        if (e.key === 'Tab') {
            if (e.shiftKey) {
                if (document.activeElement === firstElement) {
                    e.preventDefault();
                    lastElement.focus();
                }
            } else {
                if (document.activeElement === lastElement) {
                    e.preventDefault();
                    firstElement.focus();
                }
            }
        }
    }
});

// Focus management for modals
function openModal(modal) {
    modal.classList.add('active');
    document.body.classList.add('modal-open');
    
    // Focus first focusable element in modal
    const focusableElements = modal.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    if (focusableElements.length > 0) {
        focusableElements[0].focus();
    }
}

// ================================================================
// UTILITY FUNCTIONS
// ================================================================

// Check if element is in viewport
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// Get scroll percentage
function getScrollPercentage() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    return (scrollTop / scrollHeight) * 100;
}

// ================================================================
// INITIALIZATION
// ================================================================

// Initialize all functionality when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    console.log('$HI Website Initialized');
    
    // Add loaded class to body
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);
    
    // Pre-load critical elements
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
        heroSection.classList.add('visible');
    }
});

// ================================================================
// END OF SCRIPT
// ================================================================
