'use client';

import Link from 'next/link';
import Header from '../components/Header';
import Footer from '../components/Footer';

const WHATSAPP_NUMBER = '9779856075934';
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}`;
const WHATSAPP_DISPLAY = '9856075934';
const PHONE_PRIMARY = '+977 985-6075934';
const EMAIL = 'unvrit@gmail.com';
const ADDRESS = 'Quantum Leaf Automation, gandaki Shree Bindhyabasini Temple, Pokhara, Gandaki Province 33700';
const WEBSITE = 'https://unvrit.com/';

const BRAND_NAME = 'UNVR TECH';
const BRAND_TAGLINE = "Fueling innovation through tech education. Invest in yourself";

const SOCIAL_LINKS = [
  { label: 'Facebook', href: 'https://facebook.com/519021284799182', icon: 'fab fa-facebook-f' },
  { label: 'Instagram', href: 'https://www.instagram.com/unvrtech/', icon: 'fab fa-instagram' },
  { label: 'WhatsApp', href: WHATSAPP_LINK, icon: 'fab fa-whatsapp' },
  { label: 'TikTok', href: 'https://tiktok.com/@unvr.tech', icon: 'fab fa-tiktok' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/unvr-technologies-592141338', icon: 'fab fa-linkedin-in' },
];

const openWhatsApp = () => {
  const base = `Hello UNVR TECH, Pokhara!
I'm interested in your training programs.
Please share admission details, batch timings, and current offers.
Name:
Email:
Phone:`;
  window.open(`${WHATSAPP_LINK}?text=${encodeURIComponent(base)}`, '_blank');
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <section className="contact-page" style={{ padding: '6rem 2rem', background: '#fff' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 2rem' }}>
          <div className="contact-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem' }}>
            <div>
              <h2 style={{ fontSize: '1.85rem', color: '#1d1d1f', marginBottom: '0.5rem', fontWeight: '700', letterSpacing: '-0.3px' }}>Send Us a Message</h2>
              <p style={{ color: '#6e6e73', marginBottom: '1.5rem' }}>Questions about courses, batches, fees, or internships? Reach us on WhatsApp or use the form.</p>
              <form onSubmit={(e) => {
                e.preventDefault();
                openWhatsApp();
                (e.currentTarget as HTMLFormElement).reset();
              }} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: '600', color: '#1d1d1f' }}>Full Name</label>
                <input name="name" type="text" placeholder="Your full name" required style={{ width: '100%', padding: '0.75rem 1rem', border: '1px solid rgba(0,0,0,0.12)', borderRadius: '12px', fontSize: '0.95rem', outline: 'none', background: '#f5f5f7' }} />
                <label style={{ fontSize: '0.85rem', fontWeight: '600', color: '#1d1d1f' }}>Email Address</label>
                <input name="email" type="email" placeholder="you@example.com" required style={{ width: '100%', padding: '0.75rem 1rem', border: '1px solid rgba(0,0,0,0.12)', borderRadius: '12px', fontSize: '0.95rem', outline: 'none', background: '#f5f5f7' }} />
                <label style={{ fontSize: '0.85rem', fontWeight: '600', color: '#1d1d1f' }}>Message</label>
                <textarea name="message" rows={4} placeholder="Which course interests you?" required style={{ width: '100%', padding: '0.75rem 1rem', border: '1px solid rgba(0,0,0,0.12)', borderRadius: '12px', fontSize: '0.95rem', outline: 'none', background: '#f5f5f7' }} />
                <button type="submit" style={{ background: '#1d1d1f', color: '#fff', border: 'none', borderRadius: '980px', fontWeight: '600', fontSize: '0.9rem', padding: '0.6rem 1.4rem', cursor: 'pointer', width: '100%', textAlign: 'center', transition: 'all 0.2s ease' }}>
                  <i style={{ fontSize: '0.8rem' }} className="fab fa-whatsapp" aria-hidden="true" /> Send Inquiry via WhatsApp
                </button>
              </form>
              <p style={{ marginTop: '0.75rem', fontSize: '0.85rem', color: '#6e6e73' }}>
                Or message us directly: <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" style={{ color: '#00bf63', fontWeight: '600', textDecoration: 'none' }}>WhatsApp {WHATSAPP_DISPLAY}</a>
              </p>
            </div>
            <div>
              <h3 style={{ fontSize: '1.15rem', color: '#1d1d1f', marginBottom: '1.25rem', fontWeight: '600' }}>Get in Touch</h3>
              <ul style={{ listStyle: 'none', marginBottom: '1.75rem' }}>
                <li style={{ marginBottom: '0.75rem', fontSize: '0.95rem', color: '#424245', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <i className="fab fa-whatsapp" aria-hidden="true" style={{ color: '#00bf63', width: '18px', textAlign: 'center' }} />
                  <span><strong>WhatsApp / SMS:</strong> </span><a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" style={{ color: '#00bf63', fontWeight: '600', textDecoration: 'none' }}>{WHATSAPP_DISPLAY}</a>
                </li>
                <li style={{ marginBottom: '0.75rem', fontSize: '0.95rem', color: '#424245', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <i className="fas fa-phone" aria-hidden="true" style={{ color: '#00bf63', width: '18px', textAlign: 'center' }} />
                  <span><strong>Phone:</strong> </span><a href={`tel:${PHONE_PRIMARY.replace(/\s/g, '')}`} style={{ color: '#00bf63', fontWeight: '600', textDecoration: 'none' }}>{PHONE_PRIMARY}</a>
                </li>
                <li style={{ marginBottom: '0.75rem', fontSize: '0.95rem', color: '#424245', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <i className="fas fa-envelope" aria-hidden="true" style={{ color: '#00bf63', width: '18px', textAlign: 'center' }} />
                  <span><strong>Email:</strong> </span><a href={`mailto:${EMAIL}`} style={{ color: '#00bf63', fontWeight: '600', textDecoration: 'none' }}>{EMAIL}</a>
                </li>
                <li style={{ marginBottom: '0.75rem', fontSize: '0.95rem', color: '#424245', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <i className="fas fa-map-marker-alt" aria-hidden="true" style={{ color: '#00bf63', width: '18px', textAlign: 'center' }} />
                  <span><strong>Location:</strong> </span>{ADDRESS}
                </li>
              </ul>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                {SOCIAL_LINKS.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} style={{ fontSize: '0.88rem', fontWeight: '600', color: '#1d1d1f', border: '1px solid rgba(0,0,0,0.12)', padding: '0.5rem 1rem', borderRadius: '980px', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                    <i className={s.icon} aria-hidden="true" /> {s.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
      <style jsx>{`
        .contact-page { }
        @media (max-width: 1100px) {
          .contact-page { padding: 6rem 1.5rem !important; }
          .contact-grid { gap: 2.5rem !important; }
        }
        @media (max-width: 768px) {
          .contact-page { padding: 5rem 1rem !important; }
          .contact-grid { grid-template-columns: 1fr !important; gap: 2.5rem !important; }
        }
        @media (max-width: 600px) {
          .contact-page { padding: 4rem 1rem !important; }
        }
        @media (max-width: 480px) {
          .contact-page { padding: 3rem 0.75rem !important; }
        }
      `}</style>
    </>
  );
}
