// Supabase Configuration
// Uses config.js if available, otherwise falls back to placeholders
const SUPABASE_URL = (window.ENV && window.ENV.SUPABASE_URL) || 'YOUR_SUPABASE_URL';
const SUPABASE_ANON_KEY = (window.ENV && window.ENV.SUPABASE_ANON_KEY) || 'YOUR_SUPABASE_ANON_KEY';

// Initialize Supabase client
const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

document.addEventListener("DOMContentLoaded", () => {
    // Smooth scrolling for navigation
    const navLinks = document.querySelectorAll("nav ul li a");
    navLinks.forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            const targetId = link.getAttribute("href").substring(1);
            document.getElementById(targetId).scrollIntoView({ behavior: "smooth" });
        });
    });

    // Mobile menu toggle
    const menuToggle = document.getElementById("menu-toggle");
    const navMenu = document.querySelector("nav ul");
    menuToggle.addEventListener("click", () => {
        navMenu.classList.toggle("open");
    });

    // Load courses from Supabase
    loadCourses();

    // Initialize forms
    initContactForm();
    initNewsletterForm();
});

// Interactive Background Effect for About Us Section
const aboutImage = document.querySelector(".about-image");

if (aboutImage) {
    aboutImage.addEventListener("mousemove", (e) => {
        const { offsetX, offsetY, target } = e;
        const width = target.offsetWidth;
        const height = target.offsetHeight;
        const moveX = (offsetX / width) * 10 - 5;
        const moveY = (offsetY / height) * 10 - 5;

        aboutImage.style.transform = `translate(${moveX}px, ${moveY}px)`;
    });

    aboutImage.addEventListener("mouseleave", () => {
        aboutImage.style.transform = "translate(0px, 0px)";
    });
}

// Load courses from Supabase
async function loadCourses() {
    const courseContainer = document.querySelector(".course-container");
    if (!courseContainer) return;

    // Show loading state
    courseContainer.innerHTML = '<div class="loading">Loading courses...</div>';

    try {
        const { data: courses, error } = await supabase
            .from('courses')
            .select('*')
            .eq('is_published', true)
            .order('created_at', { ascending: true });

        if (error) throw error;

        if (!courses || courses.length === 0) {
            courseContainer.innerHTML = '<p class="no-courses">No courses available at the moment.</p>';
            return;
        }

        // Clear container and render courses
        courseContainer.innerHTML = '';
        courses.forEach(course => {
            const courseCard = createCourseCard(course);
            courseContainer.appendChild(courseCard);
        });
    } catch (error) {
        console.error('Error loading courses:', error);
        courseContainer.innerHTML = '<p class="error">Failed to load courses. Please try again later.</p>';
    }
}

// Create course card element
function createCourseCard(course) {
    const courseCard = document.createElement("div");
    courseCard.classList.add("course-card");

    // Front of the card
    const front = document.createElement("div");
    front.classList.add("course-front");
    front.innerHTML = `<h3>${course.title}</h3><p>Duration: ${course.duration_months} Months</p>`;

    // Back of the card
    const back = document.createElement("div");
    back.classList.add("course-back");
    back.innerHTML = `<h3>${course.title}</h3><p>${course.description}</p>`;

    const ul = document.createElement("ul");
    if (course.curriculum && Array.isArray(course.curriculum)) {
        course.curriculum.forEach(item => {
            const li = document.createElement("li");
            li.textContent = item;
            ul.appendChild(li);
        });
    }
    back.appendChild(ul);

    // Append front and back to card
    courseCard.appendChild(front);
    courseCard.appendChild(back);

    return courseCard;
}

// Scroll-triggered animations for Why Choose Us section
document.addEventListener("DOMContentLoaded", () => {
    const reasonsContainer = document.querySelectorAll(".reason-card");

    // Function to check if element is in viewport
    function isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }

    // Add initial animation classes to each reason card
    reasonsContainer.forEach(card => card.classList.add("fade-in"));

    // Check visibility of each reason card on scroll
    function checkCardsInView() {
        reasonsContainer.forEach(card => {
            if (isInViewport(card)) {
                card.classList.add("visible");
            }
        });
    }

    // Trigger function on scroll and load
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

    setInterval(showNextTestimonial, 5000); // Change testimonial every 5 seconds
});

// Initialize Contact Form
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;

    contactForm.addEventListener('submit', async function(event) {
        event.preventDefault();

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
            const { error } = await supabase
                .from('leads')
                .insert({
                    name,
                    email,
                    message,
                    source: 'contact_form'
                });

            if (error) throw error;

            showMessage(`Thank you, ${name}! Your message has been sent.`, 'success');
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

    newsletterForm.addEventListener('submit', async function(e) {
        e.preventDefault();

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
            const { error } = await supabase
                .from('subscribers')
                .insert({
                    email,
                    source: 'newsletter'
                });

            if (error) {
                if (error.code === '23505') { // Unique violation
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
    // Remove existing messages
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
`;
document.head.appendChild(style);
