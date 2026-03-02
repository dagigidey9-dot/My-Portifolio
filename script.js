// script.js — enhanced with special effects

document.addEventListener('DOMContentLoaded', () => {
    
    /* ===== DARK/LIGHT MODE TOGGLE ===== */
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = themeToggle.querySelector('i');
    
    // check for saved theme
    if (localStorage.getItem('theme') === 'light') {
        document.body.classList.add('light-mode');
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    }
    
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        
        if (document.body.classList.contains('light-mode')) {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
            localStorage.setItem('theme', 'light');
        } else {
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
            localStorage.setItem('theme', 'dark');
        }
    });
    
    /* ===== TYPING ANIMATION ===== */
    const typedContainer = document.querySelector('.typed-container');
    const words = ['experiences.', 'interfaces.', 'systems.', 'tomorrow.', 'possibilities.'];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    
    function typeEffect() {
        if (!typedContainer) return;
        
        const currentWord = words[wordIndex];
        
        if (!isDeleting && charIndex <= currentWord.length) {
            typedContainer.textContent = currentWord.substring(0, charIndex);
            charIndex++;
            setTimeout(typeEffect, 100);
        } else if (isDeleting && charIndex >= 0) {
            typedContainer.textContent = currentWord.substring(0, charIndex);
            charIndex--;
            setTimeout(typeEffect, 60);
        } else {
            isDeleting = !isDeleting;
            if (!isDeleting) wordIndex = (wordIndex + 1) % words.length;
            setTimeout(typeEffect, 1500);
        }
    }
    
    typeEffect();
    
    /* ===== MOBILE MENU ===== */
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }
    
    // close menu when clicking a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    /* ===== ACTIVE LINK ON SCROLL ===== */
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        let current = '';
        const scrollY = window.scrollY;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
    
    /* ===== SKILL BARS ANIMATION ===== */
    const skillBars = document.querySelectorAll('.skill-bar-fill');
    
    const barObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const width = bar.getAttribute('data-width');
                bar.style.width = width + '%';
                barObserver.unobserve(bar);
            }
        });
    }, { threshold: 0.3 });
    
    skillBars.forEach(bar => barObserver.observe(bar));
    
    /* ===== SCROLL REVEAL ANIMATION ===== */
    const fadeElements = document.querySelectorAll('.scroll-fade');
    
    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                fadeObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });
    
    fadeElements.forEach(el => fadeObserver.observe(el));
    
    /* ===== SMOOTH SCROLL ===== */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = anchor.getAttribute('href');
            if (targetId === '#') return;
            
            const target = document.querySelector(targetId);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    /* ===== CONTACT FORM ===== */
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // simple validation
            const inputs = contactForm.querySelectorAll('input[required], textarea[required]');
            let isValid = true;
            
            inputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.style.borderColor = 'var(--accent-primary)';
                    
                    setTimeout(() => {
                        input.style.borderColor = '';
                    }, 2000);
                }
            });
            
            if (isValid) {
                // show success message
                alert('✨ thank you! i\'ll reply within 48 hours.');
                contactForm.reset();
            } else {
                alert('please fill in all required fields.');
            }
        });
    }
    
    /* ===== PARALLAX EFFECT ===== */
    window.addEventListener('scroll', () => {
        const heroImage = document.querySelector('.portrait-img');
        const scrollY = window.scrollY;
        
        if (heroImage && scrollY < window.innerHeight) {
            heroImage.style.transform = `translateY(${scrollY * 0.05}px)`;
        }
    });
    
    /* ===== CREATE DYNAMIC PARTICLES ===== */
    function createParticles() {
        const particlesContainer = document.querySelector('.particles');
        if (!particlesContainer) return;
        
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');
            
            // random positioning
            const size = Math.random() * 10 + 5;
            const posX = Math.random() * 100;
            const posY = Math.random() * 100;
            const duration = Math.random() * 20 + 10;
            const delay = Math.random() * 5;
            
            particle.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                background: var(--accent-primary);
                border-radius: 50%;
                left: ${posX}%;
                top: ${posY}%;
                opacity: 0.1;
                filter: blur(${size/2}px);
                animation: floatParticle ${duration}s ease-in-out ${delay}s infinite;
                pointer-events: none;
            `;
            
            particlesContainer.appendChild(particle);
        }
    }
    
    // add keyframe animation for particles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes floatParticle {
            0%, 100% { transform: translate(0, 0) scale(1); }
            25% { transform: translate(10px, -15px) scale(1.2); }
            50% { transform: translate(-10px, 10px) scale(0.8); }
            75% { transform: translate(15px, 5px) scale(1.1); }
        }
    `;
    document.head.appendChild(style);
    
    createParticles();
    
    /* ===== ADD 3D TILT EFFECT TO SERVICE CARDS ===== */
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
    
    /* ===== COUNT UP STATS WHEN IN VIEW ===== */
    const statNumbers = document.querySelectorAll('.stat-number, .stat-box-number');
    let counted = false;
    
    function countUpStats() {
        if (counted) return;
        
        const statsSection = document.querySelector('.about-stats-row');
        if (!statsSection) return;
        
        const rect = statsSection.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
        
        if (isVisible) {
            statNumbers.forEach(stat => {
                const text = stat.textContent;
                const number = parseInt(text.replace(/[^0-9]/g, ''));
                if (isNaN(number)) return;
                
                let current = 0;
                const increment = number / 50;
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= number) {
                        stat.textContent = text.includes('+') ? number + '+' : number.toString();
                        clearInterval(timer);
                    } else {
                        stat.textContent = text.includes('+') ? Math.floor(current) + '+' : Math.floor(current).toString();
                    }
                }, 20);
            });
            
            counted = true;
        }
    }
    
    window.addEventListener('scroll', countUpStats);
    
    console.log('✨ dagmawit gidey portfolio loaded with special effects');
});