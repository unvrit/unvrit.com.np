// Supabase Configuration
// Uses config.js if available, otherwise falls back to placeholders
const SUPABASE_URL = (window.ENV && window.ENV.SUPABASE_URL) || 'YOUR_SUPABASE_URL';
const SUPABASE_ANON_KEY = (window.ENV && window.ENV.SUPABASE_ANON_KEY) || 'YOUR_SUPABASE_ANON_KEY';

// Initialize Supabase client
const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Escape HTML to prevent XSS when rendering user/course data
function escapeHtml(unsafe) {
    if (unsafe == null) return '';
    return String(unsafe)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

// Retry helper with exponential backoff for Supabase calls
async function retry(fn, { retries = 3, delay = 500, factor = 2 } = {}) {
    let lastError;
    for (let attempt = 0; attempt < retries; attempt++) {
        try {
            return await fn();
        } catch (error) {
            lastError = error;
            if (attempt < retries - 1) {
                await new Promise((resolve) => setTimeout(resolve, delay * Math.pow(factor, attempt)));
            }
        }
    }
    throw lastError;
}

// Offline detection
let isOnline = true;
const offlineIndicator = document.createElement('div');
offlineIndicator.className = 'offline-banner';
offlineIndicator.textContent = 'You are offline. Changes will sync when you reconnect.';
offlineIndicator.style.cssText = `
    position: fixed; top: 0; left: 0; right: 0; background: #dc3545; color: #fff;
    text-align: center; padding: 0.5rem; font-size: 0.85rem; z-index: 9999; display: none;
`;
document.body.appendChild(offlineIndicator);

window.addEventListener('online', () => {
    isOnline = true;
    offlineIndicator.style.display = 'none';
});
window.addEventListener('offline', () => {
    isOnline = false;
    offlineIndicator.style.display = 'block';
});

// Client-side rate limiting per form (prevents rapid-fire spam submissions)
const formRateLimit = new Map();
function isRateLimited(formId, windowMs = 5000) {
    const now = Date.now();
    const last = formRateLimit.get(formId) || 0;
    if (now - last < windowMs) return true;
    formRateLimit.set(formId, now);
    return false;
}

document.addEventListener("DOMContentLoaded", () => {
    // Smooth scrolling for navigation
    const navLinks = document.querySelectorAll("nav ul li a");
    navLinks.forEach((link) => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            const targetId = link.getAttribute("href").substring(1);
            const target = document.getElementById(targetId);
            if (target) target.scrollIntoView({ behavior: "smooth" });
        });
    });

    // Mobile menu toggle
    const menuToggle = document.getElementById("menu-toggle");
    const navMenu = document.querySelector("nav ul");
    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", () => {
            navMenu.classList.toggle("open");
        });
    }

    // Load courses from Supabase
    loadCourses();

    // Initialize forms
    initContactForm();
    initNewsletterForm();
});

// Interactive Background Effect for About Us Section (debounced)
const aboutImage = document.querySelector(".about-image");
let aboutFrameId = null;

if (aboutImage) {
    const handleMove = (e) => {
        if (aboutFrameId) cancelAnimationFrame(aboutFrameId);
        aboutFrameId = requestAnimationFrame(() => {
            const { offsetX, offsetY, target } = e;
            const width = target.offsetWidth;
            const height = target.offsetHeight;
            const moveX = (offsetX / width) * 10 - 5;
            const moveY = (offsetY / height) * 10 - 5;
            aboutImage.style.transform = `translate(${moveX}px, ${moveY}px)`;
        });
    };
    const handleLeave = () => {
        if (aboutFrameId) cancelAnimationFrame(aboutFrameId);
        aboutImage.style.transform = "translate(0px, 0px)";
    };
    aboutImage.addEventListener("mousemove", handleMove);
    aboutImage.addEventListener("mouseleave", handleLeave);
}

// Load courses from Supabase (with retry)
async function loadCourses() {
    const courseContainer = document.querySelector(".course-container");
    if (!courseContainer) return;

    courseContainer.innerHTML = '<div class="loading">Loading courses...</div>';

    try {
        const { data: courses, error } = await retry(() =>
            supabase
                .from('courses')
                .select('*')
                .eq('is_published', true)
                .order('created_at', { ascending: true })
        );

        if (error) throw error;

        if (!courses || courses.length === 0) {
            courseContainer.innerHTML = '<p class="no-courses">No courses available at the moment.</p>';
            return;
        }

        courseContainer.innerHTML = '';
        courses.forEach((course) => {
            const courseCard = createCourseCard(course);
            courseContainer.appendChild(courseCard);
        });
    } catch (error) {
        console.error('Error loading courses:', error);
        courseContainer.innerHTML = '<p class="error">Failed to load courses. Please try again later.</p>';
    }
}

// Create course card element (XSS-safe)
function createCourseCard(course) {
    const courseCard = document.createElement("div");
    courseCard.classList.add("course-card");

    const front = document.createElement("div");
    front.classList.add("course-front");
    front.innerHTML = `<h3>${escapeHtml(course.title)}</h3><p>Duration: ${escapeHtml(course.duration_months)} Months</p>`;

    const back = document.createElement("div");
    back.classList.add("course-back");
    back.innerHTML = `<h3>${escapeHtml(course.title)}</h3><p>${escapeHtml(course.description)}</p>`;

    const ul = document.createElement("ul");
    if (course.curriculum && Array.isArray(course.curriculum)) {
        course.curriculum.forEach((item) => {
            const li = document.createElement("li");
            li.textContent = escapeHtml(item);
            ul.appendChild(li);
        });
    }
    back.appendChild(ul);

    courseCard.appendChild(front);
    courseCard.appendChild(back);

    return courseCard;
}

// Scroll-triggered animations for Why Choose Us section (debounced)
document.addEventListener("DOMContentLoaded", () => {
    const reasonsContainer = document.querySelectorAll(".reason-card");

    function isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }

    reasonsContainer.forEach((card) => card.classList.add("fade-in"));

    let scrollFrameId = null;
    function checkCardsInView() {
        if (scrollFrameId) cancelAnimationFrame(scrollFrameId);
        scrollFrameId = requestAnimationFrame(() => {
            reasonsContainer.forEach((card) => {
                if (isInViewport(card)) {
                    card.classList.add("visible");
                }
            });
        });
    }

    window.addEventListener("scroll", checkCardsInView);
    window.addEventListener("load", checkCardsInView);
});

// Testimonial slider
document.addEventListener('DOMContentLoaded', () => {
    let currentTestimonial = 0;
    const testimonials = document.querySelectorAll('.testimonial');

    function showNextTestimonial() {
        testimonials[currentTestimonial].classList.remove('active');
        currentTestimonial = (currentTestimonial + 1) % testimonials.length;
        testimonials[currentTestimonial].classList.add('active');
    }

    setInterval(showNextTestimonial, 5000);
});

// Initialize Contact Form
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;

    contactForm.addEventListener('submit', async function (event) {
        event.preventDefault();

        if (isRateLimited('contactForm')) {
            showMessage('Please wait before submitting again.', 'error');
            return;
        }
        if (!isOnline) {
            showMessage('You are offline. Please reconnect and try again.', 'error');
            return;
        }

        const submitBtn = contactForm.querySelector('.submit-btn');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        if (!name || !email || !message) {
            showMessage('Please fill out all fields before submitting.', 'error');
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            return;
        }

        try {
            const { error } = await retry(() =>
                supabase
                    .from('leads')
                    .insert({
                        name,
                        email,
                        message,
                        source: 'contact_form'
                    })
            );

            if (error) throw error;

            showMessage(`Thank you, ${escapeHtml(name)}! Your message has been sent.`, 'success');
            contactForm.reset();
        } catch (error) {
            console.error('Error submitting contact form:', error);
            showMessage('Failed to send message. Please try again.', 'error');
        } finally {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }
    });
}

// Initialize Newsletter Form
function initNewsletterForm() {
    const newsletterForm = document.querySelector('.newsletter-form');
    if (!newsletterForm) return;

    newsletterForm.addEventListener('submit', async function (e) {
        e.preventDefault();

        if (isRateLimited('newsletterForm')) {
            showMessage('Please wait before subscribing again.', 'error');
            return;
        }
        if (!isOnline) {
            showMessage('You are offline. Please reconnect and try again.', 'error');
            return;
        }

        const emailInput = newsletterForm.querySelector('input');
        const submitBtn = newsletterForm.querySelector('button');
        const originalText = submitBtn.textContent;
        const email = emailInput.value.trim();

        if (!validateEmail(email)) {
            showMessage('Please enter a valid email address!', 'error');
            return;
        }

        submitBtn.textContent = 'Subscribing...';
        submitBtn.disabled = true;

        try {
            const { error } = await retry(() =>
                supabase
                    .from('subscribers')
                    .insert({
                        email,
                        source: 'newsletter'
                    })
            );

            if (error) {
                if (error.code === '23505') {
                    throw new Error('This email is already subscribed.');
                }
                throw error;
            }

            showMessage('Thank you for subscribing!', 'success');
            emailInput.value = '';
        } catch (error) {
            console.error('Error subscribing:', error);
            showMessage(error.message || 'Failed to subscribe. Please try again.', 'error');
        } finally {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }
    });
}

function validateEmail(email) {
    const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return re.test(String(email).toLowerCase());
}

// Show message to user (replaces alert)
function showMessage(message, type = 'info') {
    const existing = document.querySelector('.toast-message');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = `toast-message toast-${type}`;
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        z-index: 10000;
        animation: slideIn 0.3s ease;
        max-width: 350px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    `;

    if (type === 'success') toast.style.background = '#28a745';
    else if (type === 'error') toast.style.background = '#dc3545';
    else toast.style.background = '#0066cc';

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

// Add toast animations to document
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    .loading, .no-courses, .error {
        text-align: center;
        padding: 2rem;
        color: #666;
    }
    .error { color: #dc3545; }
    .offline-banner { display: none; }
`;
document.head.appendChild(style);
