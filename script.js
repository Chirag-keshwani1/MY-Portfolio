// script.js

// Global variables
let typingIndex = 0;
let isDeleting = false;
let typingSpeed = 100;
let deletingSpeed = 50;
let pauseDuration = 1000;

const typingTexts = [
    "Full Stack Developer",
    "UI/UX Designer",
    "Problem Solver",
    "Tech Enthusiast"
];

// Page loader
document.addEventListener('DOMContentLoaded', function() {
    // Hide loader after page loads
    setTimeout(() => {
        const loader = document.getElementById('pageLoader');
        loader.classList.add('hidden');
        
        // Start typing animation
        setTimeout(() => {
            typeWriter();
        }, 500);
        
        // Initialize scroll animations
        initScrollAnimations();
        
        // Initialize skill bars animation
        animateSkillBars();
    }, 2000);
});

// Typing animation for hero section
function typeWriter() {
    const typingElement = document.getElementById('typingText');
    const currentText = typingTexts[typingIndex];
    const currentChar = typingElement.textContent;

    if (!isDeleting) {
        if (currentChar.length < currentText.length) {
            typingElement.textContent = currentText.substring(0, currentChar.length + 1);
            setTimeout(typeWriter, typingSpeed);
        } else {
            setTimeout(() => {
                isDeleting = true;
                typeWriter();
            }, pauseDuration);
        }
    } else {
        if (currentChar.length > 0) {
            typingElement.textContent = currentText.substring(0, currentChar.length - 1);
            setTimeout(typeWriter, deletingSpeed);
        } else {
            isDeleting = false;
            typingIndex = (typingIndex + 1) % typingTexts.length;
            setTimeout(typeWriter, typingSpeed);
        }
    }
}

// Navigation functionality
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

// ✅ Updated hamburger click handler with aria-expanded
hamburger.addEventListener('click', function() {
  const expanded = this.getAttribute('aria-expanded') === 'true';
  this.setAttribute('aria-expanded', String(!expanded));
  hamburger.classList.toggle('active');
  navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navMenu.addEventListener('click', function(e) {
    if (e.target.tagName === 'A') {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// Navbar scroll effect
window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Dark/Light theme toggle
const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle.querySelector('i');

const preferred = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
const savedTheme = localStorage.getItem('theme') || (preferred ? 'dark' : 'light');
document.documentElement.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

themeToggle.addEventListener('click', function() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
});

function updateThemeIcon(theme) {
    themeIcon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
}

// Scroll animations
function initScrollAnimations() {
    const sections = document.querySelectorAll('.section');
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                if (entry.target.id === 'skills') {
                    animateSkillBars();
                }
            }
        });
    }, observerOptions);
    
    sections.forEach(section => observer.observe(section));
}

// Skill bars animation
function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    skillBars.forEach(bar => {
        const skillLevel = bar.getAttribute('data-skill');
        setTimeout(() => {
            bar.style.width = skillLevel + '%';
        }, 200);
    });
}

// Project card interactions
function openProject(projectId) {
  const modal = document.getElementById('projectModal');
  const titleEl = document.getElementById('projectTitle');
  const descEl = document.getElementById('projectDesc');
  const techEl = document.getElementById('projectTech');
  const linksEl = document.getElementById('projectLinks');
  const screenshot = document.getElementById('projectScreenshot');

  const p = projectInfo[projectId];
  if (!p) return;
  titleEl.textContent = p.title;
  descEl.textContent = p.description;
  techEl.innerHTML = p.technologies.map(t => `<span class="tech-tag">${t}</span>`).join(' ');
  linksEl.innerHTML = `<a href="${p.liveDemo}" target="_blank" rel="noopener noreferrer">Live</a>
                       <a href="${p.github}" target="_blank" rel="noopener noreferrer">GitHub</a>`;
  screenshot.src = p.screenshot || ''; // add screenshots to projectInfo
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden'; // trap background scroll
}
// close logic
document.getElementById('modalClose').addEventListener('click', () => {
  document.getElementById('projectModal').setAttribute('aria-hidden','true');
  document.body.style.overflow = '';
});


// Contact form validation and submission
const contactForm = document.getElementById('contactForm');
const submitButton = document.getElementById('submitButton');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    clearErrors();
    const formData = {
        name: document.getElementById('name').value.trim(),
        email: document.getElementById('email').value.trim(),
        subject: document.getElementById('subject').value.trim(),
        message: document.getElementById('message').value.trim()
    };
    
    let isValid = true;
    if (!formData.name) { showError('name', 'Name is required'); isValid = false; }
    if (!formData.email) {
        showError('email', 'Email is required'); isValid = false;
    } else if (!isValidEmail(formData.email)) {
        showError('email', 'Please enter a valid email address'); isValid = false;
    }
    if (!formData.subject) { showError('subject', 'Subject is required'); isValid = false; }
    if (!formData.message) {
        showError('message', 'Message is required'); isValid = false;
    } else if (formData.message.length < 10) {
        showError('message', 'Message must be at least 10 characters long'); isValid = false;
    }
    
    if (isValid) {
        submitButton.disabled = true;
        submitButton.textContent = 'Sending...';
                // ✅ Send form data to Formspree
        fetch('https://formspree.io/f/xanpnynj', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData)
        })
        .then(response => {
            if (response.ok) {
                alert("Thank you for your message! I'll get back to you soon.");
                contactForm.reset();
            } else {
                alert("Oops! There was a problem sending your message.");
            }
        })
        .catch(() => {
            alert("Network error. Please try again later.");
        })
        .finally(() => {
            submitButton.disabled = false;
            submitButton.textContent = 'Send Message';
        });
    }
});

function showError(fieldName, message) {
    const formGroup = document.getElementById(fieldName).parentElement;
    const errorElement = document.getElementById(fieldName + 'Error');
    formGroup.classList.add('error');
    errorElement.textContent = message;
}

function clearErrors() {
    document.querySelectorAll('.form-group').forEach(group => group.classList.remove('error'));
    document.querySelectorAll('.error-message').forEach(error => error.textContent = '');
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// CV Download functionality
function downloadCV() {
    const cvData = {
        name: "Alex Johnson",
        title: "Full Stack Developer",
        email: "alex.johnson@email.com",
        phone: "+1 (555) 123-4567",
        location: "San Francisco, CA",
        summary: "Passionate Full Stack Developer with 5+ years of experience...",
        skills: ["JavaScript", "React", "Node.js", "MongoDB", "Python", "AWS"],
        experience: [
            {
                title: "Senior Full Stack Developer",
                company: "Tech Solutions Inc.",
                period: "2021 - Present",
                description: "Led development of multiple web applications..."
            },
            {
                title: "Frontend Developer",
                company: "Creative Digital Agency",
                period: "2019 - 2021",
                description: "Developed responsive web applications..."
            }
        ]
    };
    
    const cvText = `
${cvData.name}
${cvData.title}

Contact Information:
Email: ${cvData.email}
Phone: ${cvData.phone}
Location: ${cvData.location}

Summary:
${cvData.summary}

Skills:
${cvData.skills.join(', ')}

Experience:
${cvData.experience.map(exp => `
${exp.title} at ${exp.company} (${exp.period})
${exp.description}
`).join('\n')}
    `;
    
    const blob = new Blob([cvText], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Alex_Johnson_CV.txt';
    link.click();
    window.URL.revokeObjectURL(url);
    showNotification('CV downloaded successfully!');
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--gradient);
        color: white;
        padding: 1rem 2rem;
        border-radius: 8px;
        box-shadow: var(--shadow-medium);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
    `;
    document.head.appendChild(style);
    document.body.appendChild(notification);
    setTimeout(() => {
        notification.style.animation = 'slideIn 0.3s ease reverse';
        setTimeout(() => {
            document.body.removeChild(notification);
            document.head.removeChild(style);
        }, 300);
    }, 3000);
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]:not([data-no-scroll])').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const targetID = this.getAttribute('href').substring(1);
    const target = document.getElementById(targetID);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});


// Scroll-to-top button
window.addEventListener('scroll', function() {
    if (window.scrollY > 300) {
        showScrollTopButton();
    } else {
        hideScrollTopButton();
    }
});

function showScrollTopButton() {
    let scrollBtn = document.getElementById('scrollTopBtn');
    if (!scrollBtn) {
        scrollBtn = document.createElement('button');
        scrollBtn.id = 'scrollTopBtn';
        scrollBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
        scrollBtn.style.cssText = `
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 50px;
            height: 50px;
            border: none;
            border-radius: 50%;
            background: var(--gradient);
            color: white;
            font-size: 1.2rem;
            cursor: pointer;
            box-shadow: var(--shadow-medium);
            z-index: 1000;
            transition: all 0.3s ease;
            opacity: 0;
            transform: translateY(20px);
        `;
        
        scrollBtn.addEventListener('click', function() {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
        scrollBtn.addEventListener('mouseover', function() {
            this.style.transform = 'translateY(-5px) scale(1.1)';
        });
        scrollBtn.addEventListener('mouseout', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
        document.body.appendChild(scrollBtn);
    }
    scrollBtn.style.opacity = '1';
    scrollBtn.style.transform = 'translateY(0)';
}

function hideScrollTopButton() {
    const scrollBtn = document.getElementById('scrollTopBtn');
    if (scrollBtn) {
        scrollBtn.style.opacity = '0';
        scrollBtn.style.transform = 'translateY(20px)';
    }
}

// Performance optimization: Debounce scroll events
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

const debouncedScroll = debounce(function() {}, 10);
window.addEventListener('scroll', debouncedScroll);

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('Portfolio website loaded successfully!');
});

// Interactive elements
function addInteractiveElements() {
    document.querySelectorAll('.skill-item').forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) scale(1.02)';
        });
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    document.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('click', function() {
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    });
}
setTimeout(addInteractiveElements, 100);

// Keyboard navigation support
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
    if (e.ctrlKey && e.key === 'ArrowDown') {
        e.preventDefault();
        scrollToNextSection();
    }
    if (e.ctrlKey && e.key === 'ArrowUp') {
        e.preventDefault();
        scrollToPrevSection();
    }
});

function scrollToNextSection() {
    const sections = document.querySelectorAll('section[id]');
    const currentScrollY = window.scrollY;
    for (let i = 0; i < sections.length; i++) {
        const sectionTop = sections[i].offsetTop - 100;
        if (sectionTop > currentScrollY) {
            sections[i].scrollIntoView({ behavior: 'smooth' });
            break;
        }
    }
}

function scrollToPrevSection() {
    const sections = Array.from(document.querySelectorAll('section[id]')).reverse();
    const currentScrollY = window.scrollY;
    for (let i = 0; i < sections.length; i++) {
        const sectionTop = sections[i].offsetTop - 100;
        if (sectionTop < currentScrollY) {
            sections[i].scrollIntoView({ behavior: 'smooth' });
            break;
        }
    }
}

// Page loader
document.addEventListener('DOMContentLoaded', function() {
    // Hide loader after page loads
    setTimeout(() => {
        const loader = document.getElementById('pageLoader');
        loader.classList.add('hidden');
        
        // Start typing animation
        setTimeout(() => {
            typeWriter();
        }, 500);
        
        // Initialize scroll animations
        initScrollAnimations();
        
        // Initialize skill bars animation
        animateSkillBars();

        // ✅ Attach CV button click event
        const cvButton = document.getElementById('cvButton');
        if (cvButton) {
            cvButton.addEventListener('click', downloadCV);
        }
    }, 2000);
});
