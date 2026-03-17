// ===== DOM Elements =====
const preloader = document.querySelector('.preloader');
const navbar = document.querySelector('.navbar');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const themeSwitch = document.getElementById('theme-switch');
const backToTop = document.querySelector('.back-to-top');
const cursor = document.querySelectorAll('.cursor');
const filterBtns = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');
const contactForm = document.getElementById('contactForm');
const newsletterForm = document.getElementById('newsletterForm');
const navLinks = document.querySelectorAll('.nav-link');

// ===== PRELOADER =====
window.addEventListener('load', () => {
    setTimeout(() => {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 300);
    }, 1000);
});

// ===== THEME TOGGLE =====
const setTheme = (isDark) => {
    if (isDark) {
        document.body.classList.remove('light-theme');
        document.body.classList.add('dark-theme');
        localStorage.setItem('theme', 'dark');
    } else {
        document.body.classList.remove('dark-theme');
        document.body.classList.add('light-theme');
        localStorage.setItem('theme', 'light');
    }
};

// Check saved theme
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    themeSwitch.checked = true;
    setTheme(true);
} else {
    setTheme(false);
}

themeSwitch.addEventListener('change', (e) => {
    setTheme(e.target.checked);
});

// ===== NAVBAR SCROLL EFFECT =====
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
        backToTop.classList.add('show');
    } else {
        navbar.classList.remove('scrolled');
        backToTop.classList.remove('show');
    }
});

// ===== MOBILE MENU =====
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when clicking a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ===== CUSTOM CURSOR =====
if (window.innerWidth > 768) {
    document.addEventListener('mousemove', (e) => {
        cursor.forEach(cursor => {
            cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
        });
    });

    // Hover effect on links and buttons
    const hoverElements = document.querySelectorAll('a, button, .service-card, .portfolio-item, .team-card');

    hoverElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            cursor[1].style.transform += ' scale(1.5)';
        });

        element.addEventListener('mouseleave', () => {
            cursor[1].style.transform = cursor[1].style.transform.replace(' scale(1.5)', '');
        });
    });
}

// ===== ACTIVE NAV LINK ON SCROLL =====
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;

        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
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

// ===== PORTFOLIO FILTER =====
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Update active button
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset.filter;

        portfolioItems.forEach(item => {
            if (filter === 'all' || item.dataset.category === filter) {
                item.style.display = 'block';
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1)';
                }, 100);
            } else {
                item.style.opacity = '0';
                item.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    item.style.display = 'none';
                }, 300);
            }
        });
    });
});

// ===== TESTIMONIALS SLIDER =====
const sliderTrack = document.querySelector('.testimonials-track');
const prevBtn = document.querySelector('.slider-prev');
const nextBtn = document.querySelector('.slider-next');
const testimonialCards = document.querySelectorAll('.testimonial-card');

if (sliderTrack && testimonialCards.length > 0) {
    let currentIndex = 0;
    const cardWidth = testimonialCards[0].offsetWidth + 32; // including gap

    const updateSlider = () => {
        sliderTrack.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
    };

    nextBtn.addEventListener('click', () => {
        if (currentIndex < testimonialCards.length - 1) {
            currentIndex++;
            updateSlider();
        }
    });

    prevBtn.addEventListener('click', () => {
        if (currentIndex > 0) {
            currentIndex--;
            updateSlider();
        }
    });
}

// ===== ANIMATION ON SCROLL =====
const animateElements = document.querySelectorAll('[data-animation]');

const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const element = entry.target;
            const animation = element.dataset.animation;
            const delay = element.dataset.delay || 0;

            setTimeout(() => {
                element.style.animation = `${animation} 0.8s ease forwards`;
            }, delay);

            observer.unobserve(element);
        }
    });
}, observerOptions);

animateElements.forEach(element => {
    element.style.opacity = '0';
    observer.observe(element);
});

// ===== CONTACT FORM =====
if (contactForm) {
    contactForm.addEventListener('submit', async(e) => {
        e.preventDefault();

        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        const messageDiv = document.querySelector('.form-message');

        // Show loading state
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });

            const result = await response.json();

            if (result.success) {
                messageDiv.innerHTML = `<div class="success">${result.message}</div>`;
                contactForm.reset();
            } else {
                messageDiv.innerHTML = `<div class="error">${result.message}</div>`;
            }
        } catch (error) {
            messageDiv.innerHTML = '<div class="error">Something went wrong. Please try again.</div>';
        } finally {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;

            // Clear message after 5 seconds
            setTimeout(() => {
                messageDiv.innerHTML = '';
            }, 5000);
        }
    });
}

// ===== NEWSLETTER FORM =====
if (newsletterForm) {
    newsletterForm.addEventListener('submit', async(e) => {
        e.preventDefault();

        const email = document.getElementById('newsletter-email').value;
        const messageDiv = document.querySelector('.newsletter-message');
        const submitBtn = newsletterForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;

        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
        submitBtn.disabled = true;

        try {
            const response = await fetch('/api/newsletter', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email })
            });

            const result = await response.json();

            if (result.success) {
                messageDiv.innerHTML = `<div class="success">${result.message}</div>`;
                newsletterForm.reset();
            } else {
                messageDiv.innerHTML = `<div class="error">${result.message}</div>`;
            }
        } catch (error) {
            messageDiv.innerHTML = '<div class="error">Something went wrong. Please try again.</div>';
        } finally {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;

            setTimeout(() => {
                messageDiv.innerHTML = '';
            }, 5000);
        }
    });
}

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== BACK TO TOP =====
backToTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ===== PARALLAX EFFECT =====
window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const heroImage = document.querySelector('.hero-image');

    if (heroImage) {
        heroImage.style.transform = `translateY(${scrolled * 0.1}px)`;
    }
});

// ===== COUNTDOWN STATS =====
const statValues = document.querySelectorAll('.stat-value');

const countUp = (element, target) => {
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + (element.textContent.includes('+') ? '+' : '');
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + (element.textContent.includes('+') ? '+' : '');
        }
    }, 20);
};

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const element = entry.target;
            const target = parseInt(element.textContent);
            countUp(element, target);
            statsObserver.unobserve(element);
        }
    });
}, { threshold: 0.5 });

statValues.forEach(stat => {
    statsObserver.observe(stat);
});

// ===== LAZY LOADING IMAGES =====
const images = document.querySelectorAll('img[data-src]');

const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
            imageObserver.unobserve(img);
        }
    });
});

images.forEach(img => {
    imageObserver.observe(img);
});