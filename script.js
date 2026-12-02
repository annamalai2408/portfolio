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
    }, observerOptions);

    animateElements.forEach(element => {
        elementObserver.observe(element);
    });

    // ----------------------------------------------------
    // EmailJS Configuration
    // ----------------------------------------------------
    const EMAILJS_CONFIG = {
        PUBLIC_KEY: 'kWWevqd4UpxtIWwrB',
        SERVICE_ID: 'service_dppi2c7',
        TEMPLATE_ID: 'template_z6yx4gi'
    };

    const isEmailJSConfigured = () => {
        const { PUBLIC_KEY, SERVICE_ID, TEMPLATE_ID } = EMAILJS_CONFIG;
        return (
            Boolean(PUBLIC_KEY && SERVICE_ID && TEMPLATE_ID) &&
            !PUBLIC_KEY.startsWith('YOUR_') &&
            !SERVICE_ID.startsWith('YOUR_') &&
            !TEMPLATE_ID.startsWith('YOUR_')
        );
    };

    if (typeof emailjs !== 'undefined' && isEmailJSConfigured()) {
        emailjs.init({
            publicKey: EMAILJS_CONFIG.PUBLIC_KEY
        });
    }

    // ----------------------------------------------------
    // Contact Form Logic (EmailJS Integration)
    // ----------------------------------------------------
    const contactForm = document.getElementById('contact-form');
    const nameInput = document.getElementById('form-name');
    const emailInput = document.getElementById('form-email');
    const subjectInput = document.getElementById('form-subject');
    const messageInput = document.getElementById('form-message');
    const submitBtn = document.getElementById('form-submit-btn');
    const toastSuccess = document.getElementById('toast-success');
    const toastError = document.getElementById('toast-error');

    const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    let isSubmitting = false;
    let toastTimer = null;

    // Use custom validation feedback rather than browser default bubbles
    contactForm.setAttribute('novalidate', '');

    [nameInput, emailInput, subjectInput, messageInput].forEach(input => {
        input.addEventListener('input', () => {
            input.classList.remove('input-error');
        });
    });

    const showToast = (toastElement, messageText) => {
        if (toastTimer) {
            clearTimeout(toastTimer);
        }

        toastSuccess.style.display = 'none';
        toastError.style.display = 'none';

        if (messageText) {
            toastElement.textContent = messageText;
        }
        toastElement.style.display = 'block';

        toastTimer = setTimeout(() => {
            toastElement.style.display = 'none';
        }, 5000);
    };

    const validateForm = () => {
        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const subject = subjectInput.value.trim();
        const message = messageInput.value.trim();

        [nameInput, emailInput, subjectInput, messageInput].forEach(input => {
            input.classList.remove('input-error');
        });

        let firstInvalid = null;

        if (!name) {
            nameInput.classList.add('input-error');
            firstInvalid = firstInvalid || nameInput;
        }
        if (!email || !EMAIL_REGEX.test(email)) {
            emailInput.classList.add('input-error');
            firstInvalid = firstInvalid || emailInput;
        }
        if (!subject) {
            subjectInput.classList.add('input-error');
            firstInvalid = firstInvalid || subjectInput;
        }
        if (!message) {
            messageInput.classList.add('input-error');
            firstInvalid = firstInvalid || messageInput;
        }

        if (firstInvalid) {
            firstInvalid.focus();
            const errorMsg = (!email || !EMAIL_REGEX.test(email)) && name && subject && message
                ? 'Please enter a valid email address.'
                : 'Please fill in all required fields with a valid email.';
            showToast(toastError, errorMsg);
            return null;
        }

        return { name, email, subject, message };
    };

    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        if (isSubmitting) {
            return;
        }

        const formData = validateForm();
        if (!formData) {
            return;
        }

        // Prevent duplicate submissions & show loading feedback
        isSubmitting = true;
        submitBtn.disabled = true;
        const originalBtnHTML = submitBtn.innerHTML;
        submitBtn.innerHTML = `Sending message... <svg class="spinner" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style="animation: spin 1s linear infinite;"><path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 1121.21 7.89M9 11l3 3L22 4"></path></svg>`;

        try {
            if (typeof emailjs === 'undefined') {
                throw new Error('EmailJS SDK failed to load.');
            }
            if (!isEmailJSConfigured()) {
                throw new Error('EmailJS credentials are not configured yet.');
            }

            const templateParams = {
                from_name: formData.name,
                from_email: formData.email,
                subject: formData.subject,
                message: formData.message,
                reply_to: formData.email
            };

            await emailjs.send(
                EMAILJS_CONFIG.SERVICE_ID,
                EMAILJS_CONFIG.TEMPLATE_ID,
                templateParams
            );

            contactForm.reset();
            showToast(toastSuccess, "Message sent successfully! I'll get back to you soon.");
        } catch (error) {
            console.error('EmailJS submission failed:', error);
            showToast(toastError, 'Message could not be sent. Please try again.');
        } finally {
            isSubmitting = false;
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnHTML;
        }
    });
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
