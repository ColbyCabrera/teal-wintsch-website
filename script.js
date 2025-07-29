document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('.nav-link');
    const ctaButtons = document.querySelectorAll('.cta-button');
    const pages = document.querySelectorAll('.page');
    const homePage = document.querySelector('#home');

    // Check if View Transitions API is supported
    const supportsViewTransitions = 'startViewTransition' in document;

    // Function to switch pages with view transitions
    function showPage(pageId) {
        if (supportsViewTransitions) {
            // Use View Transitions API if supported
            document.startViewTransition(() => {
                updatePageDisplay(pageId);
            });
        } else {
            // Fallback for browsers without View Transitions
            updatePageDisplay(pageId);
        }
    }

    // Function to update page display
    function updatePageDisplay(pageId) {
        pages.forEach(page => {
            if (page.id === pageId) {
                page.classList.add('active');
                // Update view-transition-name for smooth transitions
                if (supportsViewTransitions) {
                    page.style.viewTransitionName = 'page-content';
                }
            } else {
                page.classList.remove('active');
                if (supportsViewTransitions) {
                    page.style.viewTransitionName = 'none';
                }
            }
        });
    }

    // Navigation link click handling
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const pageId = link.getAttribute('href').substring(1);
            
            // Update active link
            navLinks.forEach(navLink => navLink.classList.remove('active'));
            link.classList.add('active');

            // Show the selected page with transitions
            showPage(pageId);
        });
    });

    // CTA button click handling
    ctaButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const pageId = button.getAttribute('href').substring(1);
            
            // Update active nav link
            navLinks.forEach(navLink => navLink.classList.remove('active'));
            const targetNavLink = document.querySelector(`a[href="#${pageId}"]`);
            if (targetNavLink) {
                targetNavLink.classList.add('active');
            }

            // Show the selected page with transitions
            showPage(pageId);
        });
    });

    // Initially show the home page
    showPage('home');

    // Scroll-triggered animations & Parallax effect
    const scrollElements = document.querySelectorAll('.card, .gallery-item, .about-text, .about-image, .rentals-content, .contact-info, .preview-card');
    const heroImg = document.querySelector('.hero img');

    const elementInView = (el, dividend = 1) => {
        const elementTop = el.getBoundingClientRect().top;
        return (
            elementTop <= (window.innerHeight || document.documentElement.clientHeight) / dividend
        );
    };

    const displayScrollElement = (element) => {
        element.classList.add('visible');
    };

    const handleScrollAnimation = () => {
        scrollElements.forEach((el) => {
            if (elementInView(el, 1.25)) {
                displayScrollElement(el);
            }
        });
    };

    const handleParallax = () => {
        if (heroImg) {
            const scrolled = window.scrollY;
            if (scrolled < window.innerHeight) {
                heroImg.style.transform = `translateY(${scrolled * 0.5}px)`;
            }
        }
    };

    // Throttle function to limit how often a function can be called.
    const throttle = (func, limit) => {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    };

    const onScroll = () => {
        handleScrollAnimation();
        handleParallax();
    };
    
    // Add class to elements for animation
    scrollElements.forEach(el => el.classList.add('scroll-animate'));

    // Add throttled scroll event listener
    window.addEventListener('scroll', throttle(onScroll, 16));

    // Initial check
    handleScrollAnimation();
});
