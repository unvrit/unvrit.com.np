// Supabase Configuration
// Uses config.js if available, otherwise falls back to placeholders
const SUPABASE_URL = (window.ENV && window.ENV.SUPABASE_URL) || 'YOUR_SUPABASE_URL';
const SUPABASE_ANON_KEY = (window.ENV && window.ENV.SUPABASE_ANON_KEY) || 'YOUR_SUPABASE_ANON_KEY';

// Initialize Supabase client
const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Initialize Upload Service (optional: must not break auth)
const uploadService = (window.createUploadService && window.createUploadService(supabase)) || null;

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
        showUserProfilePanel(user);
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

// Show user profile panel (dashboard) when logged in
function showUserProfilePanel(user) {
    const authSections = document.querySelectorAll('.form-section');
    authSections.forEach(section => section.style.display = 'none');

    let profilePanel = document.getElementById('user-profile-panel');
    if (!profilePanel) {
        profilePanel = document.createElement('section');
        profilePanel.id = 'user-profile-panel';
        profilePanel.className = 'form-section';
        document.querySelector('.apply-container').appendChild(profilePanel);
    }

    const avatarUrl = user.user_metadata.avatar_url || getProfileAvatarUrl(user.id);
    profilePanel.innerHTML = `
        <h2>My Profile</h2>
        <div class="profile-card">
            <div class="profile-avatar-section">
                <img id="profile-avatar-img" src="${avatarUrl}" alt="Avatar" class="profile-avatar">
                <div class="avatar-upload">
                    <label class="avatar-upload-btn" for="avatar-file-input">
                        <i class="fas fa-camera"></i> Change Photo
                    </label>
                    <input type="file" id="avatar-file-input" accept="image/*" style="display:none;">
                    <div id="avatar-upload-status" class="avatar-status"></div>
                </div>
            </div>
            <div class="profile-details">
                <div class="profile-field">
                    <label>Email</label>
                    <span>${user.email}</span>
                </div>
                <div class="profile-field">
                    <label>Full Name</label>
                    <span>${user.user_metadata.full_name || 'Not set'}</span>
                </div>
                <div class="profile-field">
                    <label>Member Since</label>
                    <span>${new Date(user.created_at).toLocaleDateString()}</span>
                </div>
            </div>
            <button id="logout-panel-btn" class="btn-primary">Logout</button>
        </div>
    `;

    profilePanel.style.display = 'block';

    // Avatar upload
    const avatarInput = profilePanel.querySelector('#avatar-file-input');
    const avatarImg = profilePanel.querySelector('#profile-avatar-img');
    const avatarStatus = profilePanel.querySelector('#avatar-upload-status');

    if (avatarInput) {
        avatarInput.addEventListener('change', async (e) => {
            const file = e.target.files[0];
            if (!file) return;

            // Show preview immediately
            avatarImg.src = URL.createObjectURL(file);
            avatarStatus.textContent = 'Uploading...';
            avatarStatus.style.color = '#0066cc';

            try {
                const job = await uploadService.uploadImage(file, {
                    bucket: window.UPLOAD_CONFIG.buckets.avatar,
                    referenceType: 'avatar',
                    referenceId: user.id,
                    onProgress: (pct) => {
                        avatarStatus.textContent = `Uploading... ${pct}%`;
                    },
                });

                // Update profile avatar URL in DB
                const { error } = await supabase
                    .from('profiles')
                    .update({ avatar_url: job.result.publicUrl })
                    .eq('id', user.id);

                if (error) throw error;

                // Update user metadata
                await supabase.auth.updateUser({
                    data: { avatar_url: job.result.publicUrl, full_name: user.user_metadata.full_name }
                });

                avatarStatus.textContent = 'Uploaded!';
                avatarStatus.style.color = '#28a745';
            } catch (error) {
                console.error('Avatar upload error:', error);
                avatarStatus.textContent = 'Upload failed: ' + error.message;
                avatarStatus.style.color = '#dc3545';
            }
        });
    }

    document.getElementById('logout-panel-btn').addEventListener('click', handleLogout);
}

// Get profile avatar URL from profiles table (fallback)
async function getProfileAvatarUrl(userId) {
    try {
        const { data } = await supabase.from('profiles').select('avatar_url').eq('id', userId).single();
        return data?.avatar_url || null;
    } catch (e) {
        return null;
    }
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
