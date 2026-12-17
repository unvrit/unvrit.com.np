// Supabase Configuration
// Uses config.js if available, otherwise falls back to placeholders
const SUPABASE_URL = (window.ENV && window.ENV.SUPABASE_URL) || 'YOUR_SUPABASE_URL';
const SUPABASE_ANON_KEY = (window.ENV && window.ENV.SUPABASE_ANON_KEY) || 'YOUR_SUPABASE_ANON_KEY';

// Initialize Supabase client
const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Escape HTML to prevent XSS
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

// Client-side rate limiting per form
const formRateLimit = new Map();
function isRateLimited(formId, windowMs = 5000) {
    const now = Date.now();
    const last = formRateLimit.get(formId) || 0;
    if (now - last < windowMs) return true;
    formRateLimit.set(formId, now);
    return false;
}

// Offline detection
let isOnline = true;
window.addEventListener('online', () => { isOnline = true; });
window.addEventListener('offline', () => { isOnline = false; });

document.addEventListener("DOMContentLoaded", async () => {
    // Check for existing session
    const { data: { session } } = await supabase.auth.getSession();
    updateAuthUI(session);

    // Listen for auth changes
    supabase.auth.onAuthStateChange((event, session) => {
        updateAuthUI(session);
    });

    // Initialize social login buttons
    initSocialLogin();

    // Initialize form handlers
    initLoginForm();
    initSignupForm();
    initForgotPasswordForm();
});

// Update UI based on auth state
function updateAuthUI(session) {
    const user = session?.user;
    const authSections = document.querySelectorAll('.form-section');
    const header = document.querySelector('.apply-header');

    if (user) {
        // User is logged in - show profile/dashboard
        authSections.forEach(section => section.style.display = 'none');
        showUserProfile(user);
    } else {
        // User is not logged in - show auth forms
        authSections.forEach(section => section.style.display = 'block');
        hideUserProfile();
    }
}

// Show user profile in header
function showUserProfile(user) {
    const header = document.querySelector('.apply-header');
    let userMenu = document.getElementById('user-menu');

    if (!userMenu) {
        userMenu = document.createElement('div');
        userMenu.id = 'user-menu';
        userMenu.className = 'user-menu';
        header.appendChild(userMenu);
    }

    userMenu.innerHTML = `
        <div class="user-info">
            <span>${user.user_metadata.full_name || user.email}</span>
            <button id="logout-btn" class="btn-secondary">Logout</button>
        </div>
    `;

    document.getElementById('logout-btn').addEventListener('click', handleLogout);
}

// Hide user profile
function hideUserProfile() {
    const userMenu = document.getElementById('user-menu');
    if (userMenu) userMenu.remove();
}

// Handle logout
async function handleLogout() {
    const { error } = await supabase.auth.signOut();
    if (error) {
        showMessage('Failed to logout. Please try again.', 'error');
    }
}

// Initialize social login buttons
function initSocialLogin() {
    const socialLogin = document.getElementById("social-login");
    const socialPlatforms = [
        { name: "Google", provider: "google" },
        { name: "GitHub", provider: "github" },
    ];

    socialPlatforms.forEach(({ name, provider }) => {
        const button = document.createElement("button");
        button.textContent = `Sign in with ${name}`;
        button.classList.add(provider);
        socialLogin.appendChild(button);

        button.addEventListener("click", () => handleOAuthLogin(provider));
    });
}

// Handle OAuth login
async function handleOAuthLogin(provider) {
    if (!isOnline) {
        showMessage('You are offline. Please reconnect and try again.', 'error');
        return;
    }
    try {
        await retry(() =>
            supabase.auth.signInWithOAuth({
                provider,
                options: {
                    redirectTo: `${window.location.origin}/account.html`
                }
            })
        );
    } catch (error) {
        console.error(`${provider} login error:`, error);
        showMessage(`Failed to login with ${provider}. Please try again.`, 'error');
    }
}

// Initialize login form
function initLoginForm() {
    const loginForm = document.getElementById("login-form");
    if (!loginForm) return;

    loginForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        if (isRateLimited('loginForm')) {
            showMessage('Please wait before trying again.', 'error');
            return;
        }
        if (!isOnline) {
            showMessage('You are offline. Please reconnect and try again.', 'error');
            return;
        }

        const submitBtn = loginForm.querySelector('.btn-primary');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Signing in...';
        submitBtn.disabled = true;

        const email = document.getElementById("login-email").value.trim();
        const password = document.getElementById("login-password").value;

        if (!email || !password) {
            showMessage('Please fill in all fields.', 'error');
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            return;
        }

        try {
            await retry(() => supabase.auth.signInWithPassword({ email, password }));
            showMessage('Welcome back!', 'success');
        } catch (error) {
            console.error('Login error:', error);
            showMessage(error.message, 'error');
        }

        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    });
}

// Initialize signup form
function initSignupForm() {
    const signupForm = document.getElementById("signup-form");
    if (!signupForm) return;

    signupForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        if (isRateLimited('signupForm')) {
            showMessage('Please wait before creating another account.', 'error');
            return;
        }

        const submitBtn = signupForm.querySelector('.btn-primary');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Creating account...';
        submitBtn.disabled = true;

        const name = document.getElementById("signup-name").value.trim();
        const email = document.getElementById("signup-email").value.trim();
        const password = document.getElementById("signup-password").value;
        const terms = document.getElementById("terms").checked;

        if (!name || !email || !password) {
            showMessage('Please fill in all fields.', 'error');
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            return;
        }

        if (!terms) {
            showMessage('You must agree to the Terms and Conditions.', 'error');
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            return;
        }

        if (password.length < 6) {
            showMessage('Password must be at least 6 characters.', 'error');
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            return;
        }

        if (!isOnline) {
            showMessage('You are offline. Please reconnect and try again.', 'error');
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            return;
        }

        try {
            const { data, error } = await retry(() => supabase.auth.signUp({
                email,
                password,
                options: {
                    data: {
                        full_name: name
                    },
                    emailRedirectTo: `${window.location.origin}/account.html`
                }
            }));

            if (error) throw error;

            if (data.user && !data.session) {
                showMessage('Account created! Please check your email to verify your account.', 'success');
            } else {
                showMessage('Welcome to UNVR TECH!', 'success');
            }
        } catch (error) {
            console.error('Signup error:', error);
            showMessage(error.message, 'error');
        }

        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    });
}

// Initialize forgot password form
function initForgotPasswordForm() {
    const forgotForm = document.getElementById("forgot-password-form");
    if (!forgotForm) return;

    forgotForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        if (isRateLimited('forgotForm')) {
            showMessage('Please wait before requesting another reset.', 'error');
            return;
        }
        if (!isOnline) {
            showMessage('You are offline. Please reconnect and try again.', 'error');
            return;
        }

        const submitBtn = forgotForm.querySelector('.btn-primary');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending reset link...';
        submitBtn.disabled = true;

        const email = document.getElementById("reset-email").value.trim();

        if (!email) {
            showMessage('Please enter your email address.', 'error');
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            return;
        }

        try {
            await retry(() => supabase.auth.resetPasswordForEmail(email, {
                redirectTo: `${window.location.origin}/account.html#reset-password`
            }));
            showMessage('Password reset link sent! Check your email.', 'success');
            forgotForm.reset();
        } catch (error) {
            console.error('Password reset error:', error);
            showMessage(error.message, 'error');
        }

        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    });
}

// Show message to user
function showMessage(message, type = 'info') {
    // Remove existing messages
    const existing = document.querySelector('.toast-message');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = `toast-message toast-${type}`;
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        top: 20px;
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
    .user-menu {
        margin-left: auto;
        padding: 0.5rem 1rem;
    }
    .user-info {
        display: flex;
        align-items: center;
        gap: 1rem;
    }
    .btn-secondary {
        background: #fff;
        color: #0066cc;
        border: 1px solid #0066cc;
        padding: 0.4rem 0.8rem;
        border-radius: 4px;
        cursor: pointer;
        font-size: 0.9rem;
    }
    .btn-secondary:hover {
        background: #f0f0f0;
    }
    .terms-section {
        max-width: 600px;
        margin: 2rem auto;
        padding: 1.5rem;
        background: #fff;
        border: 1px solid #ccc;
        border-radius: 8px;
    }
    .terms-section h2 {
        margin-bottom: 1rem;
        color: #0066cc;
    }
    .terms-section p {
        line-height: 1.6;
        color: #555;
    }
`;
document.head.appendChild(style);
