'use client';

import Link from 'next/link';
import Header from '../components/Header';
import Footer from '../components/Footer';

const WHATSAPP_NUMBER = '9779856075934';
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}`;
const WHATSAPP_DISPLAY = '9856075934';
const EMAIL = 'unvrit@gmail.com';
const ADDRESS = 'Quantum Leaf Automation, gandaki Shree Bindhyabasini Temple, Pokhara, Gandaki Province 33700';
const WEBSITE = 'https://unvrit.com/';
const PHONE_PRIMARY = '+977 985-6075934';
const PHONE_SECONDARY = '+977 984-0275934';

const BRAND_NAME = 'UNVR TECH';
const BRAND_TAGLINE = "Fueling innovation through tech education. Invest in yourself";

const STATS = [
  { value: '20+', label: 'Years of Experience', note: 'Serving Pokhara since early 2000s', icon: 'fas fa-award' },
  { value: '5.0', label: 'Google Rating', note: '40+ student reviews', icon: 'fas fa-star' },
  { value: '100%', label: 'Practical Training', note: 'Hands-on project-based learning', icon: 'fas fa-laptop-code' },
  { value: 'Free', label: 'Internship', note: '15 days with select courses', icon: 'fas fa-briefcase' },
];

const TESTIMONIALS = [
  {
    text: 'I really enjoyed studying at UNVR Tech. I was able to easily learn the things I wanted, and the teachers are friendly. Highly recommended for beginners.',
    author: 'Sangita B., Google Review · Aug 2025',
    rating: 5,
  },
  {
    text: 'One of the most practically educational institutions with amazing guidelines I have ever experienced.',
    author: 'Uma K., Google Review · Dec 2023',
    rating: 5,
  },
  {
    text: 'Great experience learning fundamentals at UNVR Technologies. The instructors were friendly and helpful.',
    author: 'Tilkumari P., Google Review · May 2025',
    rating: 5,
  },
  {
    text: 'Very good computer training center with a friendly atmosphere.',
    author: 'Barsha C., Google Review · Aug 2023',
    rating: 5,
  },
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

export default function AboutPage() {
  return (
    <>
      <Header />
      <section className="about-page" style={{ padding: '6rem 2rem', background: '#fff' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 2rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.78rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.8px', color: '#00bf63', marginBottom: '1rem' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', boxShadow: '0 0 8px rgba(0,191,99,0.6)' }}></span>
              <span>About Us</span>
            </div>
            <h1 style={{ fontSize: '2.5rem', color: '#1d1d1f', marginBottom: '1rem', fontWeight: '800', letterSpacing: '-1px', lineHeight: '1.1' }}>About UNVR TECH</h1>
            <p style={{ color: '#424245', fontSize: '1.05rem', lineHeight: '1.7', margin: '0 auto', maxWidth: '640px' }}>
              Practical tech education in Pokhara since 2009. Learn technology, build skills, grow your career.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', alignItems: 'flex-start' }}>
            <div className="about-flex-row" style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start', justifyContent: 'center', background: '#fff', border: '1px solid rgba(0,0,0,0.06)', borderRadius: '18px', padding: '2rem', boxShadow: '0 2px 12px rgba(0,0,0,0.04)', width: '100%' }}>
              <div style={{ flex: '0 1 520px', minWidth: '0' }}>
                <h2 style={{ fontSize: '1.75rem', color: '#1d1d1f', marginBottom: '1rem', fontWeight: '700', letterSpacing: '-0.3px' }}>About UNVR TECH</h2>
                <p style={{ color: '#424245', marginBottom: '1.2rem', maxWidth: '520px', lineHeight: '1.7' }}>
                  {BRAND_NAME} (UNVR Technologies Pvt. Ltd.) is a research and training center based in Bindhyabasini Temple, Pokhara, with more than 2 decade of experience in technology education. We are passionate about making advanced technology accessible and understandable for everyone, bridging the gap between traditional education and the fast-evolving tech industry. Started in 2009.
                </p>
                <h3 style={{ color: '#1d1d1f', margin: '1.5rem 0 0.75rem', fontSize: '1.2rem', fontWeight: '600' }}>Our Story</h3>
                <p style={{ color: '#424245', marginBottom: '1.2rem', maxWidth: '520px', lineHeight: '1.7' }}>
                  For over two decades, UNVR TECH has served learners in Pokhara and across Nepal with practical, project-based training. From basic computer skills to AI, web and mobile development, design, and digital marketing, we help students build real skills without needing to go abroad.
                </p>
              </div>
              <div style={{ flex: '0 0 340px', minWidth: '0', marginTop: '2rem', width: '100%' }}>
                <div style={{ background: '#1d1d1f', color: '#fff', borderRadius: '16px', padding: '1.2rem 1.5rem', boxShadow: '0 8px 24px -6px rgba(0,0,0,0.12)', marginTop: 0 }}>
                  <h3 style={{ color: '#fff', marginBottom: '0.3rem', fontSize: '1.1rem', fontWeight: '600' }}>Trusted by Students &amp; Businesses</h3>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.35rem', marginBottom: '0.3rem' }}>
                    <span style={{ fontSize: '1.35rem', fontWeight: '700', color: '#fbbf24', letterSpacing: '-0.5px' }}>5.0</span>
                    <span style={{ color: '#fbbf24', fontSize: '0.85rem', letterSpacing: '1px' }}>★★★★★</span>
                  </div>
                  <span style={{ fontSize: '0.7rem', color: '#a1a1a6', fontWeight: '600', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', display: 'block', marginBottom: '0.6rem' }}>5000+ students · 40+ businesses</span>
                  <p style={{ color: '#a1a1a6', fontSize: '0.75rem', marginBottom: '0.6rem', lineHeight: '1.35' }}>Exceptional practical education with friendly, patient instructors. One of the best computer training centers in Pokhara.</p>
                </div>
              </div>
            </div>

            <div style={{ width: '100%', background: '#f5f5f7', border: '1px solid rgba(0,0,0,0.04)', borderRadius: '18px', padding: '2rem', marginTop: '1.5rem' }}>
              <h3 style={{ color: '#1d1d1f', margin: '0 0 1rem', fontSize: '1.2rem', fontWeight: '600' }}>Leadership</h3>
              <div className="leadership-row" style={{ display: 'flex', gap: '2.5rem', alignItems: 'stretch' }}>
                <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start', flex: '1', minWidth: '240px', background: '#fff', border: '1px solid rgba(0,0,0,0.06)', borderRadius: '14px', padding: '1.5rem 2rem', boxShadow: '0 2px 8px rgba(0,0,0,0.04)', flexDirection: 'column' }}>
                  <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: '#1d1d1f', color: '#fff', fontWeight: '700', fontSize: '1.2rem', display: 'grid', placeItems: 'center', flexShrink: 0 }}>ST</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', flex: '1' }}>
                    <p style={{ color: '#1d1d1f', fontWeight: '700', fontSize: '1rem', letterSpacing: '-0.2px', margin: 0 }}>Sagar Thapa</p>
                    <p style={{ color: '#00bf63', fontWeight: '600', fontSize: '0.88rem', margin: 0 }}>Founder · CTO · AI Officer</p>
                    <p style={{ color: '#424245', fontSize: '0.86rem', lineHeight: '1.55', marginTop: '0.4rem', flex: 1 }}>Technical vision behind UNVR TECH. Leads engineering, AI strategy, and product development. Also CEO of Quantum Leaf Automation.</p>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start', flex: '1', minWidth: '240px', background: '#fff', border: '1px solid rgba(0,0,0,0.06)', borderRadius: '14px', padding: '1.5rem 2rem', boxShadow: '0 2px 8px rgba(0,0,0,0.04)', flexDirection: 'column' }}>
                  <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: '#1d1d1f', color: '#fff', fontWeight: '700', fontSize: '1.2rem', display: 'grid', placeItems: 'center', flexShrink: 0 }}>SK</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', flex: '1' }}>
                    <p style={{ color: '#1d1d1f', fontWeight: '700', fontSize: '1rem', letterSpacing: '-0.2px', margin: 0 }}>Sushma Khatri</p>
                    <p style={{ color: '#00bf63', fontWeight: '600', fontSize: '0.88rem', margin: 0 }}>Managing Director · CEO</p>
                    <p style={{ color: '#424245', fontSize: '0.86rem', lineHeight: '1.55', marginTop: '0.4rem', flex: 1 }}>Drives operations, growth, and student experience. Also Founder &amp; CEO of Susma Abstract Art.</p>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start', flex: '1', minWidth: '240px', background: 'linear-gradient(135deg, #f5f5f7 0%, #fafafa 100%)', border: '1px solid rgba(0,0,0,0.08)', borderRadius: '14px', padding: '1.5rem 2rem', boxShadow: '0 2px 8px rgba(0,0,0,0.04)', flexDirection: 'column' }}>
                  <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: '#00bf63', color: '#fff', fontWeight: '700', fontSize: '1.2rem', display: 'grid', placeItems: 'center', flexShrink: 0 }}>PM</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', flex: '1' }}>
                    <p style={{ color: '#1d1d1f', fontWeight: '700', fontSize: '1rem', letterSpacing: '-0.2px', margin: 0 }}>Past Managing Directors</p>
                    <p style={{ color: '#1d1d1f', fontWeight: '600', fontSize: '0.88rem', margin: 0 }}>UNVR TECH Leadership History</p>
                    <p style={{ color: '#424245', fontSize: '0.86rem', lineHeight: '1.55', marginTop: '0.4rem', flex: 1 }}>Nabin Thapa (2009–2016) · Janak Sen Thakuri (2016–2021) · Pradip Thapa (2021–2023) · Sushma Khatri (2023–present)</p>
                  </div>
                </div>
              </div>
            </div>

            <div style={{ background: '#f5f5f7', textAlign: 'center', padding: '7rem 2rem', borderRadius: '18px', marginTop: '3rem' }}>
              <h2 style={{ fontSize: '2.25rem', color: '#1d1d1f', marginBottom: '0.75rem', fontWeight: '700', letterSpacing: '-0.5px' }}>What Our Students Say</h2>
              <p style={{ color: '#6e6e73', marginBottom: '3rem', fontSize: '1rem' }}>Rated 5.0★ by students on Google.</p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
                {TESTIMONIALS.map((t, i) => (
                  <div key={i} style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.06)', borderRadius: '18px', padding: '1.75rem', textAlign: 'left' }}>
                    <div style={{ color: '#fbbf24', fontSize: '0.95rem', marginBottom: '1rem', letterSpacing: '2px' }}>{'★'.repeat(t.rating)}</div>
                    <p style={{ fontSize: '0.92rem', color: '#424245', fontStyle: 'italic', lineHeight: '1.6', marginBottom: '1rem' }}>{'“' + t.text + '”'}</p>
                    <p style={{ fontSize: '0.8rem', color: '#6e6e73', fontWeight: '600' }}>{t.author}</p>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ marginTop: '4rem', textAlign: 'center' }}>
              <p style={{ color: '#6e6e73', marginBottom: '1.5rem', fontSize: '1.1rem' }}>Ready to start your tech career?</p>
              <button style={{ background: '#34c759', color: '#fff', border: 'none', borderRadius: '980px', fontWeight: '600', fontSize: '0.88rem', padding: '0.6rem 1.4rem', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.3rem', transition: 'all 0.2s ease' }} onClick={openWhatsApp}>
                <i style={{ fontSize: '0.8rem' }} className="fab fa-whatsapp" aria-hidden="true" /> WhatsApp {WHATSAPP_DISPLAY} to Enroll
              </button>
            </div>
          </div>
        </div>
      </section>
      <Footer />
      <style jsx>{`
        .about-page { }
        @media (max-width: 1100px) {
          .about-page { padding: 6rem 1.5rem !important; }
          .about-flex-row { gap: 1.5rem !important; padding: 1.75rem !important; }
          .leadership-row { gap: 1.5rem !important; }
        }
        @media (max-width: 768px) {
          .about-page { padding: 5rem 1rem !important; }
          .about-flex-row { flex-direction: column !important; align-items: stretch !important; gap: 1.5rem !important; padding: 1.5rem !important; }
          .about-flex-row > div { width: 100% !important; flex: 1 1 auto !important; min-width: 0 !important; }
          .leadership-row { flex-direction: column !important; align-items: stretch !important; gap: 1rem !important; }
          .leadership-row > div { width: 100% !important; min-width: 0 !important; padding: 1.25rem 1.5rem !important; }
        }
        @media (max-width: 600px) {
          .about-page { padding: 4rem 1rem !important; }
          .about-flex-row { padding: 1.25rem !important; gap: 1.25rem !important; }
          .leadership-row > div { padding: 1.1rem 1.25rem !important; }
        }
        @media (max-width: 480px) {
          .about-page { padding: 3rem 0.75rem !important; }
          .about-flex-row { padding: 1rem !important; gap: 1rem !important; }
          .leadership-row > div { padding: 1rem !important; }
        }
      `}</style>
    </>
  );
}
