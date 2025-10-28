// ===================================
// NAVIGATION
// ===================================

// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', function() {
    navMenu.classList.toggle('active');
    
    // Animate hamburger
    const spans = hamburger.querySelectorAll('span');
    if (navMenu.classList.contains('active')) {
        spans[0].style.transform = 'rotate(-45deg) translate(-5px, 6px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(45deg) translate(-5px, -6px)';
    } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
});

// Close mobile menu when clicking nav links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const spans = hamburger.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    });
});

// Active navigation link on scroll
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

// ===================================
// SKILLS ANIMATION
// ===================================

const skillsSection = document.getElementById('skills');
const skillBars = document.querySelectorAll('.skill-progress');
let skillsAnimated = false;

// If no data-progress is set, assign random values
skillBars.forEach(bar => {
    if (!bar.getAttribute('data-progress')) {
        const randomProgress = Math.floor(Math.random() * (95 - 70 + 1)) + 70;
        bar.setAttribute('data-progress', randomProgress);
    }
});

const animateSkills = () => {
    if (!skillsAnimated) {
        skillBars.forEach((bar, index) => {
            setTimeout(() => {
                const progress = bar.getAttribute('data-progress');
                bar.style.width = progress + '%';
            }, index * 100); // Stagger the animations
        });
        skillsAnimated = true;
    }
};

const observerOptions = {
    threshold: 0.3,
    rootMargin: '0px 0px -50px 0px'
};

const skillsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateSkills();
        }
    });
}, observerOptions);

if (skillsSection) {
    skillsObserver.observe(skillsSection);
}

// Fallback: Animate skills if section is already visible
window.addEventListener('load', () => {
    const rect = skillsSection?.getBoundingClientRect();
    if (rect && rect.top < window.innerHeight && rect.bottom > 0) {
        setTimeout(animateSkills, 500);
    }
});

// ===================================
// MULTIMEDIA GALLERY
// ===================================

// Filter functionality
const filterBtns = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');
        
        const filter = btn.getAttribute('data-filter');
        
        galleryItems.forEach(item => {
            if (filter === 'all' || item.getAttribute('data-category') === filter) {
                item.style.display = 'block';
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1)';
                }, 10);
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

// Enhanced Lightbox functionality for both images and videos
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.querySelector('.lightbox-caption');
const lightboxClose = document.querySelector('.lightbox-close');

// Handle all gallery items (both photos and videos)
document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', function(e) {
        const category = this.getAttribute('data-category');
        
        if (category === 'photography') {
            // Handle image click
            const img = this.querySelector('.gallery-img');
            if (img) {
                lightbox.style.display = 'block';
                lightboxImg.style.display = 'block';
                lightboxImg.src = img.src;
                lightboxCaption.textContent = img.alt || 'Photography';
                
                // Hide video if exists
                const existingVideo = lightbox.querySelector('video');
                if (existingVideo) {
                    existingVideo.style.display = 'none';
                    existingVideo.pause();
                }
            }
        } else if (category === 'videography') {
            // Handle video click
            const video = this.querySelector('.gallery-video');
            if (video) {
                lightbox.style.display = 'block';
                lightboxImg.style.display = 'none';
                
                // Create or use existing video element in lightbox
                let lightboxVideo = lightbox.querySelector('video.lightbox-video');
                if (!lightboxVideo) {
                    lightboxVideo = document.createElement('video');
                    lightboxVideo.className = 'lightbox-video';
                    lightboxVideo.controls = true;
                    lightboxVideo.style.margin = 'auto';
                    lightboxVideo.style.display = 'block';
                    lightboxVideo.style.maxWidth = '90%';
                    lightboxVideo.style.maxHeight = '80vh';
                    lightbox.insertBefore(lightboxVideo, lightboxCaption);
                }
                
                lightboxVideo.style.display = 'block';
                lightboxVideo.src = video.querySelector('source').src;
                lightboxCaption.textContent = 'Videography';
                
                // Auto play when opened
                lightboxVideo.play();
            }
        }
    });
});

// Close lightbox
if (lightboxClose) {
    lightboxClose.addEventListener('click', () => {
        closeLightbox();
    });
}

if (lightbox) {
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
}

// Escape key to close lightbox
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox && lightbox.style.display === 'block') {
        closeLightbox();
    }
});

function closeLightbox() {
    lightbox.style.display = 'none';
    
    // Stop any playing video
    const lightboxVideo = lightbox.querySelector('video.lightbox-video');
    if (lightboxVideo) {
        lightboxVideo.pause();
        lightboxVideo.currentTime = 0;
    }
}

// ===================================
// CONTACT FORM
// ===================================

const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form elements
        const btnText = this.querySelector('.btn-text');
        const btnLoading = this.querySelector('.btn-loading');
        const submitBtn = this.querySelector('button[type="submit"]');
        const formMessage = this.querySelector('.form-message');
        
        // Get form data
        const formData = new FormData(contactForm);
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            subject: formData.get('subject'),
            message: formData.get('message')
        };
        
        // Validate
        if (!data.name || !data.email || !data.subject || !data.message) {
            showMessage('Please fill in all fields', 'error');
            return;
        }
        
        if (!isValidEmail(data.email)) {
            showMessage('Please enter a valid email address', 'error');
            return;
        }
        
        // Show loading state
        btnText.style.display = 'none';
        btnLoading.style.display = 'inline';
        submitBtn.disabled = true;
        
        // Simulate sending (since we don't have PHP)
        // In a real application, you would send this data to a server
        setTimeout(() => {
            // Hide loading state
            btnText.style.display = 'inline';
            btnLoading.style.display = 'none';
            submitBtn.disabled = false;
            
            // Show success message
            showMessage('Thank you for your message! I will get back to you soon.', 'success');
            
            // Reset form
            contactForm.reset();
            
            // Log to console (for demonstration)
            console.log('Form Data:', data);
            
            // ALTERNATIVE METHODS TO HANDLE FORM:
            
            // 1. Using EmailJS (free email service)
            // emailjs.send("service_id", "template_id", data)
            
            // 2. Using Formspree (https://formspree.io)
            // <form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
            
            // 3. Using Netlify Forms (if hosted on Netlify)
            // Add netlify attribute to form tag
            
            // 4. Using mailto link (basic, opens email client)
            // window.location.href = `mailto:your.email@example.com?subject=${data.subject}&body=${data.message}`;
            
        }, 2000);
    });
}

function showMessage(message, type) {
    const formMessage = document.querySelector('.form-message');
    if (formMessage) {
        formMessage.textContent = message;
        formMessage.className = 'form-message ' + type;
        formMessage.style.display = 'block';
        
        // Hide message after 5 seconds
        setTimeout(() => {
            formMessage.style.display = 'none';
        }, 5000);
    }
}

function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// ===================================
// SCROLL ANIMATIONS
// ===================================

const observerAnim = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

// Apply animation to sections
document.querySelectorAll('.stat-card, .project-card, .skill-category, .gallery-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observerAnim.observe(el);
});

// ===================================
// TYPING EFFECT (OPTIONAL)
// ===================================

const typingText = document.querySelector('.tagline');
if (typingText) {
    const originalText = typingText.textContent;
    typingText.textContent = '';
    let i = 0;
    
    function typeWriter() {
        if (i < originalText.length) {
            typingText.textContent += originalText.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        }
    }
    
    // Start typing effect after page load
    setTimeout(typeWriter, 500);
}

// ===================================
// IMAGE PLACEHOLDER HANDLER
// ===================================

// Create placeholder for missing images
const placeholderImages = document.querySelectorAll('img');
placeholderImages.forEach(img => {
    img.addEventListener('error', function() {
        // Create a canvas placeholder
        const canvas = document.createElement('canvas');
        canvas.width = 800;
        canvas.height = 600;
        const ctx = canvas.getContext('2d');
        
        // Create gradient background
        const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        gradient.addColorStop(0, '#6366f1');
        gradient.addColorStop(1, '#8b5cf6');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Add text
        ctx.fillStyle = 'white';
        ctx.font = 'bold 40px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('Image Placeholder', canvas.width / 2, canvas.height / 2);
        ctx.font = '20px Arial';
        ctx.fillText('Add your image here', canvas.width / 2, canvas.height / 2 + 40);
        
        this.src = canvas.toDataURL();
    });
});

// ===================================
// PAGE LOAD ANIMATION
// ===================================

window.addEventListener('load', () => {
    // Animate hero content on load
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.style.opacity = '0';
        heroContent.style.transform = 'translateY(30px)';
        setTimeout(() => {
            heroContent.style.transition = 'opacity 1s ease, transform 1s ease';
            heroContent.style.opacity = '1';
            heroContent.style.transform = 'translateY(0)';
        }, 100);
    }
});

// ===================================
// PROJECT CARD TILT EFFECT
// ===================================

document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
    });
});

// ===================================
// INITIALIZE ON LOAD
// ===================================

console.log('Portfolio website loaded successfully!');
console.log('Joshua J. Cosep - Web Developer Portfolio');

// Add smooth reveal for page sections
document.addEventListener('DOMContentLoaded', function() {
    // Set initial states
    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
    });
    
    // Fade in after short delay
    setTimeout(() => {
        document.querySelectorAll('section').forEach(section => {
            section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        });
    }, 100);
});