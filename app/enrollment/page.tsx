'use client';

import Link from 'next/link';
import Header from '../components/Header';
import Footer from '../components/Footer';

const WHATSAPP_NUMBER = '9779856075934';
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}`;
const WHATSAPP_DISPLAY = '9856075934';

const BRAND_NAME = 'UNVR TECH';
const BRAND_TAGLINE = "Fueling innovation through tech education. Invest in yourself";

const TERMS = [
  {
    title: 'Seat Confirmation',
    text: 'A seat-hold deposit of NPR 4,000–5,000 confirms enrollment for short-term and introductory cohorts.',
    icon: 'fas fa-ticket-alt',
  },
  {
    title: 'Installment Plan',
    text: 'For courses priced above NPR 30,000, students may pay 60% upfront at enrollment and 40% at the course midpoint.',
    icon: 'fas fa-credit-card',
  },
  {
    title: 'Software & Hardware Costs',
    text: 'Automation and AI courses run on free/open-source tiers wherever possible. IoT, Robotics & Embedded Systems hardware kits (ESP32, Arduino, sensors) are billed separately from tuition.',
    icon: 'fas fa-microchip',
  },
  {
    title: 'Delivery Modes',
    text: 'Available in-person in Pokhara and via live online classes for learners across Nepal.',
    icon: 'fas fa-globe',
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

export default function EnrollmentPage() {
  return (
    <>
      <Header />
      <section className="enrollment-page" style={{ padding: '6rem 2rem', background: '#fbfbfd' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 2rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.78rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.8px', color: '#00bf63', marginBottom: '1rem' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', boxShadow: '0 0 8px rgba(0,191,99,0.6)' }}></span>
              <span>Enrollment</span>
            </div>
            <h1 style={{ fontSize: '2.5rem', color: '#1d1d1f', marginBottom: '1rem', fontWeight: '800', letterSpacing: '-1px', lineHeight: '1.1' }}>Enrollment, Payment &amp; Delivery Terms</h1>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
            {TERMS.map((t) => (
              <div key={t.title} style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.06)', borderRadius: '18px', padding: '1.75rem', textAlign: 'center' }}>
                <div style={{ width: '48px', height: '48px', margin: '0 auto 1rem', background: '#f5f5f7', borderRadius: '12px', display: 'grid', placeItems: 'center', fontSize: '1.1rem', color: '#1d1d1f' }}>
                  <i className={t.icon} aria-hidden="true" />
                </div>
                <h3 style={{ fontSize: '1rem', color: '#1d1d1f', marginBottom: '0.6rem', fontWeight: '600' }}>{t.title}</h3>
                <p style={{ fontSize: '0.88rem', color: '#6e6e73', lineHeight: '1.6' }}>{t.text}</p>
              </div>
            ))}
          </div>

          <p style={{ fontSize: '0.85rem', color: '#6e6e73', textAlign: 'left', marginTop: '1rem', marginBottom: '2rem', maxWidth: '700px', marginLeft: 'auto', marginRight: 'auto' }}>
            Listed fees are introductory rates for 2027 batches and may be adjusted based on total instructional hours, cohort size, or customized corporate training requirements.
          </p>

          <div style={{ textAlign: 'center', background: '#1d1d1f', borderRadius: '24px', padding: '3rem 2rem', color: '#fff', boxShadow: '0 20px 60px -10px rgba(0,0,0,0.2)' }}>
            <p style={{ color: '#a1a1a6', marginBottom: '1.5rem', fontSize: '1.1rem' }}>Ready to start your tech career?</p>
            <button style={{ background: '#34c759', color: '#fff', border: 'none', borderRadius: '980px', fontWeight: '600', fontSize: '0.88rem', padding: '0.6rem 1.4rem', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.3rem', width: '100%', textAlign: 'center', transition: 'all 0.2s ease' }} onClick={openWhatsApp}>
              <i style={{ fontSize: '0.8rem' }} className="fab fa-whatsapp" aria-hidden="true" /> WhatsApp {WHATSAPP_DISPLAY} to Enroll
            </button>
          </div>
        </div>
      </section>
      <Footer />
      <style jsx>{`
        .enrollment-page { }
        @media (max-width: 1100px) {
          .enrollment-page { padding: 6rem 1.5rem !important; }
          .enrollment-page > div > div { padding: 0 1.5rem !important; }
        }
        @media (max-width: 768px) {
          .enrollment-page { padding: 5rem 1rem !important; }
          .enrollment-page > div > div { padding: 0 1rem !important; }
        }
        @media (max-width: 600px) {
          .enrollment-page { padding: 4rem 1rem !important; }
        }
        @media (max-width: 480px) {
          .enrollment-page { padding: 3rem 0.75rem !important; }
        }
      `}</style>
    </>
  );
}
