'use client';

const WHATSAPP_NUMBER = '9779856075934';
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}`;
const WHATSAPP_DISPLAY = '9856075934';
const PHONE_PRIMARY = '+977 985-6075934';
const EMAIL = 'unvrit@gmail.com';
const ADDRESS = 'Quantum Leaf Automation, gandaki Shree Bindhyabasini Temple, Pokhara, Gandaki Province 33700';
const WEBSITE = 'https://unvrit.com/';

const BRAND_NAME = 'UNVR TECH';
const BRAND_TAGLINE = "Fueling innovation through tech education. Invest in yourself";

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/courses', label: 'Courses' },
  { href: '/enrollment', label: 'Enrollment' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

const SOCIAL_LINKS = [
  { label: 'Facebook', href: 'https://facebook.com/519021284799182', icon: 'fab fa-facebook-f' },
  { label: 'Instagram', href: 'https://www.instagram.com/unvrtech/', icon: 'fab fa-instagram' },
  { label: 'WhatsApp', href: WHATSAPP_LINK, icon: 'fab fa-whatsapp' },
  { label: 'TikTok', href: 'https://tiktok.com/@unvr.tech', icon: 'fab fa-tiktok' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/unvr-technologies-592141338', icon: 'fab fa-linkedin-in' },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <div className="footer-logo">
            <span className="logo-text">
              <span className="logo-letter">U</span>
              <span className="logo-letter logo-green">N</span>
              <span className="logo-letter">V</span>
              <span className="logo-letter logo-green">R</span>
              <span className="logo-letter"> </span>
              <span className="logo-letter">T</span>
              <span className="logo-letter">E</span>
              <span className="logo-letter">C</span>
              <span className="logo-letter">H</span>
            </span>
          </div>
          <p>{BRAND_TAGLINE}</p>
          <p className="footer-location">{ADDRESS}</p>
        </div>
        <div className="footer-contacts">
          <h4>Contact</h4>
          <p><i className="fab fa-whatsapp" aria-hidden="true" /> WhatsApp: <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">{WHATSAPP_DISPLAY}</a></p>
          <p><i className="fas fa-phone" aria-hidden="true" /> Phone: <a href={`tel:${PHONE_PRIMARY.replace(/\s/g, '')}`}>{PHONE_PRIMARY}</a></p>
          <p><i className="fas fa-envelope" aria-hidden="true" /> Email: <a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
          <p><i className="fas fa-globe" aria-hidden="true" /> Web: <a href={WEBSITE} target="_blank" rel="noopener noreferrer">{WEBSITE}</a></p>
        </div>
        <div className="footer-links">
          <h4>Quick Links</h4>
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </div>
        <div className="footer-social">
          <h4>Follow Us</h4>
          <div className="social-icons">
            {SOCIAL_LINKS.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                <i className={s.icon} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} {BRAND_NAME} (UNVR Technologies Pvt. Ltd.). All Rights Reserved.</p>
      </div>
      <style jsx>{`
        .site-footer { background: #1d1d1f; color: #f5f5f7; padding: 9rem 2rem 4rem; }
        .footer-inner { max-width: 1100px; margin: 0 auto; padding: 0 2rem; display: grid; grid-template-columns: 1fr 1fr 1fr 1fr; gap: 3rem; align-items: start; }
        .footer-brand { max-width: 320px; }
        .footer-brand .footer-logo { display: flex; align-items: center; gap: 0.6rem; font-size: 24px; font-weight: 800; color: #fff; margin-bottom: 0.75rem; letter-spacing: -0.5px; }
        .footer-brand .footer-logo .logo-text { color: #fff; }
        .footer-brand p { font-size: 0.9rem; color: #a1a1a6; margin-bottom: 0.5rem; line-height: 1.6; }
        .footer-brand .footer-location { font-size: 0.82rem; color: #6e6e73; margin-bottom: 0; }
        .footer-contacts { margin-bottom: 1rem; }
        .footer-contacts h4 { font-size: 0.82rem; color: #fff; margin-bottom: 0.75rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; }
        .footer-contacts p { font-size: 0.88rem; color: #a1a1a6; margin-bottom: 0.9rem; display: flex; align-items: flex-start; gap: 0.5rem; line-height: 1.5; }
        .footer-contacts i { color: #fbbf24; width: 16px; text-align: center; flex-shrink: 0; margin-top: 2px; }
        .footer-contacts a { color: #4da3ff; font-weight: 600; text-decoration: none; }
        .footer-contacts a:hover { text-decoration: underline; color: #00bf63; }
        .footer-links h4, .footer-social h4 { font-size: 0.82rem; color: #fff; margin-bottom: 0.75rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; }
        .footer-links a { font-size: 0.88rem; color: #a1a1a6; transition: color 0.2s; display: block; margin-bottom: 0.5rem; }
        .footer-links a:hover { color: #fff; }
        .social-icons { display: flex; gap: 0.75rem; }
        .social-icons a { width: 42px; height: 42px; background: rgba(255,255,255,0.08); border-radius: 50%; display: grid; place-items: center; color: #a1a1a6; transition: all 0.2s; font-size: 1rem; }
        .social-icons a:hover { background: #00bf63; color: #fff; transform: translateY(-2px); }
        .footer-bottom { border-top: 1px solid rgba(255,255,255,0.08); margin-top: 4rem; padding-top: 2rem; text-align: center; font-size: 0.8rem; color: #6e6e73; }
        @media (max-width: 1100px) {
          .footer-inner { gap: 2.5rem; padding: 0 1.5rem; }
        }
        @media (max-width: 768px) {
          .site-footer { padding: 6rem 1rem 3rem; }
          .footer-inner { grid-template-columns: 1fr 1fr; gap: 2rem; padding: 0 1.25rem; }
          .footer-brand { grid-column: 1 / -1; max-width: none; }
          .footer-brand .footer-logo { font-size: 22px; margin-bottom: 0.6rem; }
          .footer-brand p { font-size: 0.85rem; margin-bottom: 0.4rem; }
          .footer-brand .footer-location { font-size: 0.78rem; }
          .footer-contacts h4 { font-size: 0.8rem; margin-bottom: 0.6rem; }
          .footer-contacts p { font-size: 0.85rem; margin-bottom: 0.7rem; gap: 0.4rem; }
          .footer-contacts i { width: 14px; font-size: 0.85rem; margin-top: 1px; }
          .footer-links h4, .footer-social h4 { font-size: 0.8rem; margin-bottom: 0.6rem; }
          .footer-links a { font-size: 0.85rem; margin-bottom: 0.4rem; }
          .social-icons { gap: 0.6rem; }
          .social-icons a { width: 38px; height: 38px; font-size: 0.9rem; }
          .footer-bottom { margin-top: 3rem; padding-top: 1.5rem; font-size: 0.75rem; }
        }
        @media (max-width: 600px) {
          .site-footer { padding: 5rem 1rem 2.5rem; }
          .footer-inner { grid-template-columns: 1fr; gap: 1.5rem; padding: 0 1rem; }
          .footer-brand { grid-column: 1 / -1; }
          .footer-contacts p { font-size: 0.82rem; }
          .footer-links a { font-size: 0.82rem; }
          .footer-bottom { font-size: 0.72rem; }
        }
        @media (max-width: 480px) {
          .site-footer { padding: 4rem 0.75rem 2rem; }
          .footer-inner { padding: 0 0.75rem; gap: 1rem; }
          .footer-links h4, .footer-social h4 { font-size: 0.75rem; }
          .footer-links a { font-size: 0.8rem; }
        }
      `}</style>
    </footer>
  );
}
