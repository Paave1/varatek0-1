document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu functionality
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');

    const mainNav = document.getElementById('mainNav');
    const menuOverlay = document.getElementById('menuOverlay');
    
    // Function to close menu
    function closeMenu() {
        mobileMenuToggle.classList.remove('active');
        mainNav.classList.remove('active');
        menuOverlay.classList.remove('active');
        document.body.classList.remove('menu-open');
    }
    
    // Toggle mobile menu
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            mainNav.classList.toggle('active');
            menuOverlay.classList.toggle('active');
            document.body.classList.toggle('menu-open');
        });
    }
    

    
    // Close menu when clicking on overlay
    if (menuOverlay) {
        menuOverlay.addEventListener('click', function(e) {
            // Close menu only if the click is directly on the overlay
            // and not on any of its children
            if (e.target === menuOverlay) {
                closeMenu();
            }
        });
    }
    
    // Close menu when clicking on a navigation link
    const navLinks = document.querySelectorAll('.nav-links a.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Don't prevent default here to allow smooth scrolling to work
            
            // Check if we need to handle language-specific behavior
            const currentLang = localStorage.getItem('selectedLanguage') || 'fi';
            const enSpan = this.querySelector('.en');
            const fiSpan = this.querySelector('.fi');
            
            // Make sure the correct language is visible
            if (currentLang === 'en') {
                if (enSpan) enSpan.classList.remove('hidden');
                if (fiSpan) fiSpan.classList.add('hidden');
            } else {
                if (enSpan) enSpan.classList.add('hidden');
                if (fiSpan) fiSpan.classList.remove('hidden');
            }
            
            // Close the menu
            closeMenu();
        });
    });
    
    // Language switching functionality
    const langButtons = document.querySelectorAll('.lang-btn');
    const enElements = document.querySelectorAll('.en');
    const fiElements = document.querySelectorAll('.fi');
    
    // Function to set language
    function setLanguage(lang) {
        // Save selected language to localStorage
        localStorage.setItem('selectedLanguage', lang);
        
        // Update active button
        langButtons.forEach(btn => {
            if (btn.getAttribute('data-lang') === lang) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
        
        // Show/hide elements based on language
        if (lang === 'en') {
            enElements.forEach(el => el.classList.remove('hidden'));
            fiElements.forEach(el => el.classList.add('hidden'));
        } else if (lang === 'fi') {
            enElements.forEach(el => el.classList.add('hidden'));
            fiElements.forEach(el => el.classList.remove('hidden'));
        }
    }
    
    // Add click event to language buttons
    langButtons.forEach(button => {
        button.addEventListener('click', function() {
            const lang = this.getAttribute('data-lang');
            setLanguage(lang);
        });
    });
    
    // Set initial language (default to Finnish if not set)
    const savedLanguage = localStorage.getItem('selectedLanguage') || 'fi';
    setLanguage(savedLanguage);
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                // Add a small delay to ensure menu is closed before scrolling
                setTimeout(() => {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80, // Offset for header height
                        behavior: 'smooth'
                    });
                }, 100);
            }
        });
    });
    
    // Form submission handling
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            // Here you would typically send the data to a server
            // For now, just log it and show a success message
            console.log('Form submitted:', { name, email, message });
            
            // Show success message based on current language
            const currentLang = localStorage.getItem('selectedLanguage') || 'fi';
            if (currentLang === 'fi') {
                alert('Kiitos viestistäsi! Otamme sinuun yhteyttä pian.');
            } else {
                alert('Thank you for your message! We will get back to you soon.');
            }
            
            // Reset form
            contactForm.reset();
        });
    }
    
    // Testimonials slider functionality
    const testimonialSlider = document.getElementById('testimonialsSlider');
    const testimonials = document.querySelectorAll('.testimonial');
    const dots = document.querySelectorAll('.testimonial-dots .dot');
    let currentIndex = 0;
    let interval;
    
    // Initialize first testimonial as active
    if (testimonials.length > 0) {
        testimonials[0].classList.add('active');
    }
    
    // Function to show a specific testimonial and handle language visibility
    function showTestimonial(index) {
        // Hide all testimonials
        testimonials.forEach(testimonial => {
            testimonial.classList.remove('active');
        });
        
        // Show the selected testimonial
        testimonials[index].classList.add('active');
        
        // Update active dot
        dots.forEach(dot => {
            dot.classList.remove('active');
        });
        dots[index].classList.add('active');
        
        // Make sure the correct language is shown in the active testimonial
        const currentLang = localStorage.getItem('selectedLanguage') || 'fi';
        const activeTestimonial = testimonials[index];
        
        const enElements = activeTestimonial.querySelectorAll('.en');
        const fiElements = activeTestimonial.querySelectorAll('.fi');
        
        if (currentLang === 'en') {
            enElements.forEach(el => el.classList.remove('hidden'));
            fiElements.forEach(el => el.classList.add('hidden'));
        } else {
            enElements.forEach(el => el.classList.add('hidden'));
            fiElements.forEach(el => el.classList.remove('hidden'));
        }
        
        currentIndex = index;
    }
    
    // Add click event to dots
    dots.forEach(dot => {
        dot.addEventListener('click', function() {
            const index = parseInt(this.getAttribute('data-index'));
            showTestimonial(index);
            resetInterval();
        });
    });
    
    // Function to show next testimonial
    function nextTestimonial() {
        let nextIndex = currentIndex + 1;
        if (nextIndex >= testimonials.length) {
            nextIndex = 0;
        }
        showTestimonial(nextIndex);
    }
    
    // Function to reset interval
    function resetInterval() {
        clearInterval(interval);
        interval = setInterval(nextTestimonial, 5000);
    }
    
    // Start automatic sliding
    resetInterval();
});