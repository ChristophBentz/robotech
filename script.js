// Global JavaScript for RoboTech Website

// Slider functionality
function initSlider() {
    const slides = document.querySelectorAll('.slide');
    const navBtns = document.querySelectorAll('.nav-btn');
    
    if (slides.length === 0 || navBtns.length === 0) {
        return; // No slider on this page
    }
    
    let currentSlide = 0;

    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        navBtns.forEach(btn => btn.classList.remove('active'));
        
        slides[index].classList.add('active');
        navBtns[index].classList.add('active');
        currentSlide = index;
    }

    // Add click events to navigation buttons
    navBtns.forEach((btn, index) => {
        btn.addEventListener('click', () => showSlide(index));
    });

    // Auto-advance slides every 4 seconds
    setInterval(() => {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }, 4000);
}


// Mobile menu toggle
function initMobileMenu() {
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (!mobileToggle || !navMenu) return;
    
    mobileToggle.addEventListener('click', function() {
        mobileToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Close menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
        if (!event.target.closest('.navigation')) {
            mobileToggle.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

// Navigation active state management
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    // Function to update active state
    function updateActiveNav() {
        const currentHash = window.location.hash || '#home';
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === currentHash) {
                link.classList.add('active');
            }
        });
    }
    
    // Add click event to nav links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // If it's a hash link (internal)
            if (href.startsWith('#')) {
                e.preventDefault();
                
                // Update URL
                window.location.hash = href;
                
                // Scroll to target
                const target = document.querySelector(href);
                if (target) {
                    smoothScrollTo(target);
                }
                
                // Update active state
                updateActiveNav();
            }
        });
    });
    
    // Update active state on hash change
    window.addEventListener('hashchange', updateActiveNav);
    
    // Set initial active state
    updateActiveNav();
}

// Back to Top Button functionality
function initBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');
    
    if (!backToTopBtn) return;
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });
    
    // Scroll to top when clicked
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initSlider();
    initMobileMenu();
    initNavigation();
    initBackToTop();
});

// Additional global functions can be added here
function smoothScrollTo(element) {
    element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}