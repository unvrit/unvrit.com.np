// Supabase Configuration
// Uses config.js if available, otherwise falls back to placeholders
const SUPABASE_URL = (window.ENV && window.ENV.SUPABASE_URL) || 'YOUR_SUPABASE_URL';
const SUPABASE_ANON_KEY = (window.ENV && window.ENV.SUPABASE_ANON_KEY) || 'YOUR_SUPABASE_ANON_KEY';

// Initialize Supabase client
const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Initialize Upload Service (optional: must not break course loading)
let uploadService = null;
try {
    if (window.createUploadService) {
        uploadService = window.createUploadService(supabase);
    }
} catch (e) {
    console.warn('Upload service unavailable:', e);
}

// Warn clearly if Supabase credentials are still placeholders (nothing will load)
(function checkSupabaseConfig() {
    const url = SUPABASE_URL || '';
    const key = SUPABASE_ANON_KEY || '';
    const placeholder = /YOUR_SUPABASE_URL|YOUR_SUPABASE_ANON_KEY|your-project-ref|your-anon-key/i;
    if (placeholder.test(url) || placeholder.test(key) || !url.includes('.supabase.co')) {
        const banner = document.createElement('div');
        banner.style.cssText = 'position:fixed;bottom:0;left:0;right:0;background:#b00020;color:#fff;padding:0.75rem 1rem;text-align:center;font-weight:600;z-index:99999;font-size:0.9rem;';
        banner.textContent = 'Supabase not configured: create config.js from config.example.js with your project URL + publishable key. Courses cannot load until then.';
        document.body.appendChild(banner);
        console.error('[UNVR] Supabase config missing/placeholder. See config.example.js');
    }
})();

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

// Admin course thumbnail upload state
let adminUploadUI = null;
let adminCourses = [];
let allCourses = []; // full dataset for client-side search/filter
let currentFilters = { query: '', level: '', duration: '' };

// Social media links — set your real profiles here (or edit the hrefs in index.html)
const SOCIAL_LINKS = {
  facebook: 'https://www.facebook.com/unvrtech',
  instagram: 'https://www.instagram.com/unvrtech',
  twitter: 'https://twitter.com/unvrtech',
  linkedin: 'https://www.linkedin.com/company/unvrtech',
};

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

    // Initialize admin course thumbnail upload
    initAdminUpload();

    // Apply social links + initialize course search & filters
    applySocialLinks();
    initCourseSearch();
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

        // Store for admin course select and client-side search
        adminCourses = courses || [];
        allCourses = courses || [];

        renderCourses();
    } catch (error) {
        console.error('Error loading courses:', error);
        const msg = (error && (error.message || error.error_description || error.hint)) || 'Unknown error';
        courseContainer.innerHTML = '<p class="error">Could not load courses. ' + escapeHtml(msg) + '</p>';
    }
}

// Apply search + level/duration filters and render matching course cards
function renderCourses() {
    const courseContainer = document.getElementById('course-container');
    if (!courseContainer) return;

    const query = currentFilters.query.trim().toLowerCase();
    const level = currentFilters.level;
    const duration = currentFilters.duration;

    const matches = allCourses.filter((course) => {
        if (query) {
            const haystack = [
                course.title,
                course.description,
                Array.isArray(course.curriculum) ? course.curriculum.join(' ') : '',
            ]
                .join(' ')
                .toLowerCase();
            if (!haystack.includes(query)) return false;
        }
        if (level && course.level && course.level !== level) return false;
        if (duration) {
            const months = Number(course.duration_months) || 0;
            if (duration === '0-3' && !(months > 0 && months <= 3)) return false;
            if (duration === '3-6' && !(months > 3 && months <= 6)) return false;
            if (duration === '6+' && !(months > 6)) return false;
        }
        return true;
    });

    const countEl = document.getElementById('course-count');
    if (countEl) {
        countEl.textContent = `${matches.length} course${matches.length === 1 ? '' : 's'} found`;
    }

    courseContainer.innerHTML = '';
    if (matches.length === 0) {
        courseContainer.innerHTML = '<p class="no-courses">No courses match your search. Try a different keyword.</p>';
        return;
    }
    matches.forEach((course) => courseContainer.appendChild(createCourseCard(course)));
}

// Create course card element (XSS-safe)
function createCourseCard(course) {
    const courseCard = document.createElement("div");
    courseCard.classList.add("course-card");

    const front = document.createElement("div");
    front.classList.add("course-front");
    const durationText = course.duration_text || (course.duration_months ? `${course.duration_months} Months` : '');
    front.innerHTML = `<h3>${escapeHtml(course.title)}</h3><p>Duration: ${escapeHtml(durationText)}</p>`;

    const back = document.createElement("div");
    back.classList.add("course-back");
    back.innerHTML = `<h3>${escapeHtml(course.title)}</h3><p>${escapeHtml(course.description)}</p>`;

    // Category / mode badges
    if (course.category || course.mode) {
        const meta = document.createElement("div");
        meta.classList.add("course-meta");
        if (course.category) {
            const cat = document.createElement("span");
            cat.className = "meta-badge";
            cat.textContent = "📚 " + escapeHtml(course.category);
            meta.appendChild(cat);
        }
        if (course.mode) {
            const mode = document.createElement("span");
            mode.className = "meta-badge";
            mode.textContent = "🎓 " + escapeHtml(course.mode);
            meta.appendChild(mode);
        }
        back.insertBefore(meta, back.querySelector('p')?.nextSibling || null);
    }

    const ul = document.createElement("ul");
    if (course.curriculum && Array.isArray(course.curriculum)) {
        course.curriculum.forEach((item) => {
            const li = document.createElement("li");
            li.textContent = escapeHtml(item);
            ul.appendChild(li);
        });
    }
    back.appendChild(ul);

    // Share actions (Facebook share + copy link; Instagram has no reliable web share, so copy-link covers it)
    const shareBar = document.createElement("div");
    shareBar.classList.add("course-share-bar");
    const pageUrl = window.location.href.split('#')[0];
    const shareUrl = pageUrl + '#courses';
    const fbUrl = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(shareUrl);
    const fbBtn = document.createElement("a");
    fbBtn.href = fbUrl;
    fbBtn.target = '_blank';
    fbBtn.rel = 'noopener noreferrer';
    fbBtn.className = 'share-btn share-fb';
    fbBtn.innerHTML = '<i class="fab fa-facebook-f"></i> Facebook';
    const copyBtn = document.createElement("button");
    copyBtn.type = 'button';
    copyBtn.className = 'share-btn share-copy';
    copyBtn.innerHTML = '<i class="fas fa-link"></i> Copy Link';
    copyBtn.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(shareUrl);
            showMessage('Course link copied to clipboard!', 'success');
        } catch (e) {
            // Fallback for non-secure contexts
            const ta = document.createElement('textarea');
            ta.value = shareUrl;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            ta.remove();
            showMessage('Course link copied to clipboard!', 'success');
        }
    });
    shareBar.appendChild(fbBtn);
    const igBtn = document.createElement("button");
    igBtn.type = 'button';
    igBtn.className = 'share-btn share-ig';
    igBtn.innerHTML = '<i class="fab fa-instagram"></i> Instagram';
    igBtn.addEventListener('click', async () => {
        if (navigator.share) {
            try {
                await navigator.share({ title: course.title, text: course.description || '', url: shareUrl });
                return;
            } catch (e) { /* user cancelled */ }
        }
        try {
            await navigator.clipboard.writeText(shareUrl);
            showMessage('Link copied — post it to Instagram!', 'success');
        } catch (e) {
            showMessage('Copy the link and share it on Instagram.', 'info');
        }
    });
    shareBar.appendChild(igBtn);
    shareBar.appendChild(copyBtn);
    back.appendChild(shareBar);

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
    const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/;
    return re.test(String(email).toLowerCase());
}

// Initialize admin course thumbnail upload UI
function initAdminUpload() {
    const dropZone = document.getElementById('admin-drop-zone');
    const courseSelect = document.getElementById('admin-course-select');
    const statusEl = document.getElementById('admin-upload-status');

    if (!dropZone || !courseSelect || !statusEl) return;

    if (!uploadService) {
        statusEl.textContent = 'Upload service unavailable (check config.js).';
        statusEl.style.color = '#dc3545';
        return;
    }

    // Populate course select
    courseSelect.innerHTML = '<option value="">-- Choose a course --</option>';
    adminCourses.forEach((c) => {
        const opt = document.createElement('option');
        opt.value = c.id;
        opt.textContent = c.title;
        courseSelect.appendChild(opt);
    });

    // Init UploadUI on drop zone
    adminUploadUI = new UploadUI({
        container: dropZone,
        uploadService,
        accept: 'image/*',
        multiple: false,
        onComplete: async (entry, result) => {
            const courseId = courseSelect.value;
            if (!courseId) {
                statusEl.textContent = 'Please select a course first.';
                statusEl.style.color = '#dc3545';
                return;
            }
            statusEl.textContent = 'Saving thumbnail to course...';
            statusEl.style.color = '#0066cc';
            try {
                const { error } = await supabase
                    .from('courses')
                    .update({ thumbnail_url: result.publicUrl })
                    .eq('id', courseId);
                if (error) throw error;
                statusEl.textContent = 'Thumbnail uploaded & saved!';
                statusEl.style.color = '#28a745';
                // Refresh courses to show new thumbnail
                loadCourses();
            } catch (error) {
                console.error('Course thumbnail save error:', error);
                statusEl.textContent = 'Failed to save: ' + error.message;
                statusEl.style.color = '#dc3545';
            }
        },
        onError: (entry, error) => {
            statusEl.textContent = 'Upload failed: ' + error.message;
            statusEl.style.color = '#dc3545';
        },
    });
}

// Apply social links from SOCIAL_LINKS config to footer icons
function applySocialLinks() {
    document.querySelectorAll('[data-social]').forEach((a) => {
        const key = a.dataset.social;
        if (SOCIAL_LINKS[key]) {
            a.href = SOCIAL_LINKS[key];
        }
    });
}

// Initialize course search & filter controls
function initCourseSearch() {
    const searchInput = document.getElementById('course-search');
    const levelFilter = document.getElementById('course-level-filter');
    const durationFilter = document.getElementById('course-duration-filter');
    const clearBtn = document.getElementById('course-search-clear');
    if (!searchInput && !levelFilter && !durationFilter) return;

    if (searchInput) {
        searchInput.addEventListener('input', () => {
            currentFilters.query = searchInput.value;
            renderCourses();
        });
    }
    if (levelFilter) {
        levelFilter.addEventListener('change', () => {
            currentFilters.level = levelFilter.value;
            renderCourses();
        });
    }
    if (durationFilter) {
        durationFilter.addEventListener('change', () => {
            currentFilters.duration = durationFilter.value;
            renderCourses();
        });
    }
    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            currentFilters = { query: '', level: '', duration: '' };
            if (searchInput) searchInput.value = '';
            if (levelFilter) levelFilter.value = '';
            if (durationFilter) durationFilter.value = '';
            renderCourses();
        });
    }

    // Refresh: pull the latest courses from Supabase (so backend updates appear)
    const refreshBtn = document.getElementById('course-refresh');
    if (refreshBtn) {
        refreshBtn.addEventListener('click', async () => {
            refreshBtn.disabled = true;
            const original = refreshBtn.innerHTML;
            refreshBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Refreshing...';
            await loadCourses();
            refreshBtn.disabled = false;
            refreshBtn.innerHTML = original;
        });
    }

    // Auto-refresh when the tab regains focus or every 10 minutes, so frontend
    // stays up to date with any courses added/changed in Supabase.
    let refreshTimer = null;
    function scheduleRefresh() {
        if (refreshTimer) clearInterval(refreshTimer);
        refreshTimer = setInterval(() => loadCourses(), 10 * 60 * 1000); // 10 min
    }
    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') loadCourses();
    });
    window.addEventListener('focus', () => loadCourses());
    scheduleRefresh();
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
