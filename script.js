/* ==========================================================================
   PORTFOLIO INTERACTIVE SCRIPTS (L. Annamalai)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // Theme Toggle Functionality
    // ----------------------------------------------------
    const themeToggleBtn = document.getElementById('theme-toggle');
    const body = document.body;

    // Retrieve saved theme preference or fallback to system dark preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        body.setAttribute('data-theme', savedTheme);
    } else {
        const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        body.setAttribute('data-theme', systemPrefersDark ? 'dark' : 'light');
    }

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = body.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        body.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });

    // ----------------------------------------------------
    // Mobile Navigation Sidebar
    // ----------------------------------------------------
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        // Simple hamburger rotation transitions can be added via SVG class toggle
    });

    // Close menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });

    // Close menu when clicking outside of the navigation
    document.addEventListener('click', (e) => {
        if (!navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
            navMenu.classList.remove('active');
        }
    });

    // ----------------------------------------------------
    // Scroll-Spy & Active Section Highlighting
    // ----------------------------------------------------
    const sections = document.querySelectorAll('section');
    
    const scrollSpy = () => {
        const scrollPosition = window.scrollY + 120; // offset for nav height

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    };

    window.addEventListener('scroll', scrollSpy);

    // ----------------------------------------------------
    // Intersection Observer for Animating Elements on Scroll
    // ----------------------------------------------------
    const animateElements = document.querySelectorAll('.animate-on-scroll');
    const skillProgressBars = document.querySelectorAll('.skill-progress-bar');

    const observerOptions = {
        root: null, // viewport
        rootMargin: '0px',
        threshold: 0.15 // trigger when 15% of element is visible
    };

    const elementObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                
                // If it's a skill card, trigger progress bar animation inside it
                if (entry.target.classList.contains('skill-card')) {
                    const progressBar = entry.target.querySelector('.skill-progress-bar');
                    if (progressBar) {
                        const targetProgress = progressBar.getAttribute('data-progress');
                        progressBar.style.width = targetProgress;
                    }
                }
                
                // Once animated, stop observing this element
                observer.unobserve(entry.target);
            }
        });
    }, observerObserver = observerOptions);

    animateElements.forEach(element => {
        elementObserver.observe(element);
    });

    // ----------------------------------------------------
    // Contact Form Logic (Simulation)
    // ----------------------------------------------------
    const contactForm = document.getElementById('contact-form');
    const submitBtn = document.getElementById('form-submit-btn');
    const toastSuccess = document.getElementById('toast-success');
    const toastError = document.getElementById('toast-error');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('form-name').value.trim();
        const email = document.getElementById('form-email').value.trim();
        const subject = document.getElementById('form-subject').value.trim();
        const message = document.getElementById('form-message').value.trim();

        // Simple validation check
        if (!name || !email || !subject || !message) {
            showToast(toastError);
            return;
        }

        // Lock form submit state
        submitBtn.disabled = true;
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = `Sending... <svg class="spinner" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style="animation: spin 1s linear infinite;"><path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 1121.21 7.89M9 11l3 3L22 4"></path></svg>`;

        // Simulate network API request delay (1.5 seconds)
        setTimeout(() => {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
            
            // Log for verification
            console.log('Portfolio Contact Submit:', { name, email, subject, message });

            // Show success alert, reset form
            showToast(toastSuccess);
            contactForm.reset();
        }, 1500);
    });

    const showToast = (toastElement) => {
        // Hide both toasts first
        toastSuccess.style.display = 'none';
        toastError.style.display = 'none';

        // Show the desired toast
        toastElement.style.display = 'block';

        // Auto-fadeout toast after 4 seconds
        setTimeout(() => {
            toastElement.style.display = 'none';
        }, 4000);
    };
});

// Adding spin style for loader dynamically if needed
const style = document.createElement('style');
style.textContent = `
    @keyframes spin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
    }
`;
document.head.appendChild(style);
