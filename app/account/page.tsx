'use client';

import { useEffect, useState } from 'react';
import { createBrowserSupabaseClient } from '../../lib/supabase-browser';

export default function Account() {
  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<'login' | 'signup' | 'forgot' | 'profile'>('login');
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<{ text: string; type: string } | null>(null);
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    const supabase = createBrowserSupabaseClient();

    const init = async () => {
      const { data } = await supabase.auth.getSession();
      setSession(data.session);
      setLoading(false);
    };
    init();

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    window.addEventListener('online', () => setIsOnline(true));
    window.addEventListener('offline', () => setIsOnline(false));

    return () => {
      authListener.subscription.unsubscribe();
      window.removeEventListener('online', () => setIsOnline(true));
      window.removeEventListener('offline', () => setIsOnline(false));
    };
  }, []);

  const showMessage = (text: string, type: string = 'info') => {
    setMessage({ text, type });
    setTimeout(() => setMessage(null), 4000);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isOnline) { showMessage('You are offline. Please reconnect and try again.', 'error'); return; }
    const form = e.currentTarget as HTMLFormElement;
    const email = (form.elements.namedItem('email') as HTMLInputElement).value.trim();
    const password = (form.elements.namedItem('password') as HTMLInputElement).value;
    if (!email || !password) { showMessage('Please fill in all fields.', 'error'); return; }

    setSubmitting(true);
    try {
      const supabase = createBrowserSupabaseClient();
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      showMessage('Welcome back!', 'success');
    } catch (err) {
      showMessage((err as Error).message, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isOnline) { showMessage('You are offline. Please reconnect and try again.', 'error'); return; }
    const form = e.currentTarget as HTMLFormElement;
    const name = (form.elements.namedItem('name') as HTMLInputElement).value.trim();
    const email = (form.elements.namedItem('email') as HTMLInputElement).value.trim();
    const password = (form.elements.namedItem('password') as HTMLInputElement).value;
    const terms = (form.elements.namedItem('terms') as HTMLInputElement).checked;
    if (!name || !email || !password) { showMessage('Please fill in all fields.', 'error'); return; }
    if (!terms) { showMessage('You must agree to the Terms and Conditions.', 'error'); return; }
    if (password.length < 6) { showMessage('Password must be at least 6 characters.', 'error'); return; }

    setSubmitting(true);
    try {
      const supabase = createBrowserSupabaseClient();
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: name },
          emailRedirectTo: `${window.location.origin}/account`,
        },
      });
      if (error) throw error;
      showMessage('Account created! Please check your email to verify your account.', 'success');
    } catch (err) {
      showMessage((err as Error).message, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleForgot = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isOnline) { showMessage('You are offline. Please reconnect and try again.', 'error'); return; }
    const form = e.currentTarget as HTMLFormElement;
    const email = (form.elements.namedItem('email') as HTMLInputElement).value.trim();
    if (!email) { showMessage('Please enter your email address.', 'error'); return; }

    setSubmitting(true);
    try {
      const supabase = createBrowserSupabaseClient();
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/account`,
      });
      if (error) throw error;
      showMessage('Password reset link sent! Check your email.', 'success');
      form.reset();
    } catch (err) {
      showMessage((err as Error).message, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleOAuth = async (provider: 'google' | 'github') => {
    if (!isOnline) { showMessage('You are offline. Please reconnect and try again.', 'error'); return; }
    try {
      const supabase = createBrowserSupabaseClient();
      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: { redirectTo: `${window.location.origin}/account` },
      });
      if (error) throw error;
    } catch (err) {
      showMessage(`Failed to login with ${provider}. Please try again.`, 'error');
    }
  };

  const handleLogout = async () => {
    const supabase = createBrowserSupabaseClient();
    const { error } = await supabase.auth.signOut();
    if (error) showMessage('Failed to logout. Please try again.', 'error');
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <main className="apply-container">
      <header className="apply-header">
        <div className="logo">UNVR TECH</div>
        <nav>
          <ul>
            <li><a href="#login" onClick={() => setView('login')}>Login</a></li>
            <li><a href="#signup" onClick={() => setView('signup')}>Sign Up</a></li>
            <li><a href="#forgot-password" onClick={() => setView('forgot')}>Forgot Password</a></li>
          </ul>
        </nav>
        {session?.user && (
          <div className="user-menu">
            <div className="user-info">
              <span>{session.user.user_metadata?.full_name || session.user.email}</span>
              <button className="btn-secondary" onClick={handleLogout}>Logout</button>
            </div>
          </div>
        )}
      </header>

      {session?.user ? (
        <section className="form-section profile-card">
          <div className="profile-avatar-section">
            <img
              className="profile-avatar"
              src={session.user.user_metadata?.avatar_url || 'https://ui-avatars.com/api/?name=' + encodeURIComponent(session.user.user_metadata?.full_name || session.user.email || 'User') + '&background=0066cc&color=fff'}
              alt="Profile"
            />
            <div className="avatar-upload">
              <label className="avatar-upload-btn">
                <i className="fas fa-camera" /> Change Photo
                <input type="file" accept="image/*" style={{ display: 'none' }} />
              </label>
              <span className="avatar-status">Profile image</span>
            </div>
          </div>
          <div className="profile-details">
            <div className="profile-field">
              <label>Email</label>
              <span>{session.user.email}</span>
            </div>
            <div className="profile-field">
              <label>Full Name</label>
              <span>{session.user.user_metadata?.full_name || 'Not set'}</span>
            </div>
            <div className="profile-field">
              <label>Member Since</label>
              <span>{new Date(session.user.created_at).toLocaleDateString()}</span>
            </div>
          </div>
        </section>
      ) : (
        <>
          <section id="login" className="form-section">
            <h2>Login</h2>
            <form className="form" onSubmit={handleLogin}>
              <div className="input-group">
                <label htmlFor="login-email"><i className="fas fa-envelope" /> Email</label>
                <input id="login-email" name="email" type="email" placeholder="Enter your email" required />
              </div>
              <div className="input-group">
                <label htmlFor="login-password"><i className="fas fa-lock" /> Password</label>
                <input id="login-password" name="password" type="password" placeholder="Enter your password" required />
              </div>
              <button type="submit" className="btn-primary" disabled={submitting}>
                {submitting ? 'Signing in...' : 'Login'}
              </button>
              <div className="divider">OR</div>
              <div id="social-login" className="social-buttons">
                <button className="google" onClick={() => handleOAuth('google')}>Sign in with Google</button>
                <button className="github" onClick={() => handleOAuth('github')}>Sign in with GitHub</button>
              </div>
            </form>
          </section>

          <section id="signup" className="form-section">
            <h2>Sign Up</h2>
            <form className="form" onSubmit={handleSignup}>
              <div className="input-group">
                <label htmlFor="signup-name"><i className="fas fa-user" /> Full Name</label>
                <input id="signup-name" name="name" type="text" placeholder="Enter your full name" required />
              </div>
              <div className="input-group">
                <label htmlFor="signup-email"><i className="fas fa-envelope" /> Email</label>
                <input id="signup-email" name="email" type="email" placeholder="Enter your email" required />
              </div>
              <div className="input-group">
                <label htmlFor="signup-password"><i className="fas fa-lock" /> Password</label>
                <input id="signup-password" name="password" type="password" placeholder="Create a password" required />
              </div>
              <div className="terms">
                <input id="terms" name="terms" type="checkbox" required />
                <label htmlFor="terms">I agree to the <a href="#terms-and-conditions">Terms and Conditions</a>.</label>
              </div>
              <button type="submit" className="btn-primary" disabled={submitting}>
                {submitting ? 'Creating account...' : 'Sign Up'}
              </button>
            </form>
          </section>

          <section id="forgot-password" className="form-section">
            <h2>Forgot Password</h2>
            <form className="form" onSubmit={handleForgot}>
              <div className="input-group">
                <label htmlFor="reset-email"><i className="fas fa-envelope" /> Email</label>
                <input id="reset-email" name="email" type="email" placeholder="Enter your email" required />
              </div>
              <button type="submit" className="btn-primary" disabled={submitting}>
                {submitting ? 'Sending reset link...' : 'Reset Password'}
              </button>
            </form>
          </section>

          <section id="terms-and-conditions" className="terms-section">
            <h2>Terms and Conditions</h2>
            <p>
              By using UNVR TECH, you agree to provide accurate information, protect your login
              credentials, and use the platform responsibly. We are not liable for misuse or
              third-party access. Terms may change, and continued use signifies acceptance.
            </p>
          </section>

          {message && (
            <p className={`toast-message toast-${message.type}`} style={{ marginTop: '1rem' }}>
              {message.text}
            </p>
          )}
        </>
      )}
    </main>
  );
}
