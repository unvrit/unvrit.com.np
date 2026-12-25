'use client';

import Link from 'next/link';
import Header from '../components/Header';
import Footer from '../components/Footer';

const WHATSAPP_NUMBER = '9779856075934';
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}`;
const WHATSAPP_DISPLAY = '9856075934';

const BRAND_NAME = 'UNVR TECH';
const BRAND_TAGLINE = "Fueling innovation through tech education. Invest in yourself";

const DIVISIONS = [
  {
    id: 'a',
    title: 'Division A: Future Tech Education',
    subtitle: 'For Students & Aspiring Developers',
    audience: '+2 graduates, BCA/CSIT/BIT students, IT beginners, and aspiring freelancers or software builders.',
    color: '#00bf63',
    courseCount: 5,
    link: '/courses/division-a',
  },
  {
    id: 'b',
    title: 'Division B: Business Digital Transformation',
    subtitle: 'For Non-IT Professionals & Business Owners',
    audience: 'Entrepreneurs, hotel and restaurant owners, shopkeepers, school administrators, managers, consultants, and working professionals.',
    color: '#c9a961',
    courseCount: 5,
    link: '/courses/division-b',
  },
  {
    id: 'more',
    title: 'More Courses',
    subtitle: 'Additional Programs & Short Courses',
    audience: 'Contact us for schedules, fees, and current offers (up to 40% off, free admission, 15-day internship).',
    color: '#c9a961',
    courseCount: 6,
    link: '/courses/more-courses',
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

export default function CoursesPage() {
  return (
    <>
      <Header />
      <section className="courses-page" style={{ padding: '6rem 2rem', background: '#fbfbfd' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 2rem' }}>
          <div style={{ maxWidth: '900px', margin: '0 auto 5rem', background: '#fff', border: '1px solid rgba(0,0,0,0.06)', borderRadius: '22px', boxShadow: '0 12px 40px -8px rgba(0,0,0,0.08)', overflow: 'hidden' }}>
            <div style={{ padding: '2.5rem 2rem 2rem', textAlign: 'center', borderBottom: '1px solid rgba(0,0,0,0.06)' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.78rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.8px', color: '#00bf63', marginBottom: '1rem' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', boxShadow: '0 0 8px rgba(0,191,99,0.6)' }}></span>
                <span>2027 Course Catalogue</span>
              </div>
              <h2 style={{ fontSize: '2.25rem', color: '#1d1d1f', margin: '0 0 1rem', fontWeight: '800', letterSpacing: '-1px', lineHeight: '1.1' }}>Course Catalogue &amp; Training Programs</h2>
              <p style={{ color: '#424245', fontSize: '1.05rem', lineHeight: '1.7', margin: '0 auto', maxWidth: '640px', textAlign: 'center' }}>
                Learn Technology. Build Skills. Grow Business. Practical In-Person &amp; Live Online Cohorts.
              </p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem', padding: '1.75rem' }}>
              <div style={{ padding: '1.5rem', background: '#fbfbfd', border: '1px solid rgba(0,0,0,0.06)', borderRadius: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.05rem', fontWeight: '700', color: '#1d1d1f', marginBottom: '0.4rem' }}>
                  <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#00bf63' }}></span>
                  <span>Future Tech Education</span>
                </div>
                <p style={{ fontSize: '0.9rem', color: '#6e6e73', margin: 0, lineHeight: '1.5' }}>portfolio-ready developers</p>
              </div>
              <div style={{ padding: '1.5rem', background: '#fbfbfd', border: '1px solid rgba(0,0,0,0.06)', borderRadius: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.05rem', fontWeight: '700', color: '#1d1d1f', marginBottom: '0.4rem' }}>
                  <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#c9a961' }}></span>
                  <span>Business Digital Transformation</span>
                </div>
                <p style={{ fontSize: '0.9rem', color: '#6e6e73', margin: 0, lineHeight: '1.5' }}>AI &amp; automation for owners</p>
              </div>
            </div>
          </div>

          <div style={{ marginBottom: '3rem', textAlign: 'center' }}>
            <h3 style={{ fontSize: '1.6rem', color: '#1d1d1f', fontWeight: '700', letterSpacing: '-0.3px', marginBottom: '1.5rem' }}>Choose Your Division</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '2rem' }}>
              {DIVISIONS.map((division) => (
                <div key={division.id} style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.06)', borderRadius: '20px', padding: '2rem', transition: 'all 0.3s ease', cursor: 'pointer', display: 'flex', flexDirection: 'column' }}
                     onMouseEnter={(e) => { e.currentTarget.style.boxShadow = '0 12px 40px -8px rgba(0,0,0,0.1)'; e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.borderColor = 'rgba(0,0,0,0.12)'; }}
                     onMouseLeave={(e) => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = 'rgba(0,0,0,0.06)'; }}
                     onClick={() => { window.location.href = division.link; }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.1rem', fontWeight: '700', color: '#1d1d1f', marginBottom: '0.5rem' }}>
                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: division.color }}></span>
                    <span>{division.title}</span>
                  </div>
                  <p style={{ fontSize: '0.9rem', color: '#6e6e73', marginBottom: '1rem', lineHeight: '1.6' }}>{division.audience}</p>
                  <div style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid rgba(0,0,0,0.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.85rem', fontWeight: '600', color: '#424245' }}>{division.courseCount} courses</span>
                    <span style={{ fontSize: '0.8rem', color: division.color, fontWeight: '600' }}>View All →</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ marginTop: '5rem', textAlign: 'center' }}>
            <p style={{ color: '#6e6e73', marginBottom: '1.5rem', fontSize: '1.1rem' }}>Ready to enroll?</p>
            <button style={{ background: '#34c759', color: '#fff', border: 'none', borderRadius: '980px', fontWeight: '600', fontSize: '0.88rem', padding: '0.6rem 1.4rem', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.3rem', transition: 'all 0.2s ease' }} onClick={openWhatsApp}>
              <i style={{ fontSize: '0.8rem' }} className="fab fa-whatsapp" aria-hidden="true" /> WhatsApp {WHATSAPP_DISPLAY} to Enroll
            </button>
          </div>
        </div>
      </section>
      <Footer />
      <style jsx>{`
        .courses-page { }
        @media (max-width: 1100px) {
          .courses-page { padding: 6rem 1.5rem !important; }
          .courses-page > div > div { padding: 0 1.5rem !important; }
        }
        @media (max-width: 768px) {
          .courses-page { padding: 5rem 1rem !important; }
          .courses-page > div > div { padding: 0 1rem !important; }
        }
        @media (max-width: 600px) {
          .courses-page { padding: 4rem 1rem !important; }
        }
        @media (max-width: 480px) {
          .courses-page { padding: 3rem 0.75rem !important; }
        }
      `}</style>
    </>
  );
}
