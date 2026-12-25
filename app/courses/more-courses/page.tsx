'use client';

import Link from 'next/link';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

const WHATSAPP_NUMBER = '9779856075934';
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}`;
const WHATSAPP_DISPLAY = '9856075934';

const BRAND_NAME = 'UNVR TECH';
const BRAND_TAGLINE = "Fueling innovation through tech education. Invest in yourself";

const COURSES = [
  {
    title: 'Graphic Design',
    duration: 'Contact us',
    price: 'Up to 40% OFF',
    outcome: 'Photoshop, Canva, Illustrator, InDesign. Create social media posts, logos, banners, posters, and brand designs.',
  },
  {
    title: 'Python Programming',
    duration: 'Contact us',
    price: 'Up to 40% OFF',
    outcome: 'Python basics, logic building, simple automation, and file handling. 15 days free internship.',
  },
  {
    title: 'Backend Development (Node.js)',
    duration: 'Contact us',
    price: 'Up to 40% OFF',
    outcome: 'Node.js, API creation, PostgreSQL, and login systems. 100% free admission + 15 days internship.',
  },
  {
    title: 'Web Development',
    duration: '2 Months',
    price: 'Up to 40% OFF',
    outcome: 'HTML & CSS, JavaScript, GitHub, and basic backend. Build and deploy professional websites.',
  },
  {
    title: 'Freelancing with Web Design',
    duration: 'Contact us',
    price: 'Up to 40% OFF',
    outcome: 'Simple website design, Figma/Canva, freelancing guide, and client communication.',
  },
  {
    title: 'Digital Marketing',
    duration: 'Contact us',
    price: 'Up to 30% OFF',
    outcome: 'Social media marketing, SEO & content strategy, Facebook & Instagram Ads, Google Analytics.',
  },
];

const openWhatsApp = (courseTitle: string) => {
  const base = `Hello UNVR TECH, Pokhara!
I'm interested in "${courseTitle}" (More Courses).
Please share schedules, fees, and current offers.
Name:
Email:
Phone:`;
  window.open(`${WHATSAPP_LINK}?text=${encodeURIComponent(base)}`, '_blank');
};

export default function MoreCoursesPage() {
  return (
    <>
      <Header />
      <section className="division-page" style={{ padding: '6rem 2rem', background: '#fbfbfd' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 2rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.78rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.8px', color: '#c9a961', marginBottom: '1rem' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', boxShadow: '0 0 8px rgba(201,169,97,0.6)' }}></span>
              <span>More Courses</span>
            </div>
            <h1 style={{ fontSize: '2.5rem', color: '#1d1d1f', marginBottom: '1rem', fontWeight: '800', letterSpacing: '-1px', lineHeight: '1.1' }}>More Courses</h1>
            <p style={{ color: '#424245', fontSize: '1.05rem', lineHeight: '1.7', margin: '0 auto', maxWidth: '640px' }}>
              Contact us for schedules, fees, and current offers (up to 40% off, free admission, 15-day internship).
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {COURSES.map((course) => (
              <div key={course.title} style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.06)', borderRadius: '20px', padding: '2rem', display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', marginBottom: '1.2rem' }}>
                  <h4 style={{ fontSize: '1.05rem', fontWeight: '600', color: '#1d1d1f', lineHeight: '1.35', letterSpacing: '-0.2px' }}>{course.title}</h4>
                  <span style={{ fontSize: '0.78rem', fontWeight: '600', color: '#6e6e73', whiteSpace: 'nowrap', background: '#f5f5f7', padding: '0.25rem 0.6rem', borderRadius: '980px' }}>{course.duration}</span>
                </div>
                <div style={{ flex: 1, marginTop: 'auto' }}>
                  <p style={{ fontSize: '0.88rem', color: '#424245', marginBottom: '1.25rem', lineHeight: '1.6' }}><strong>Core Outcome:</strong> {course.outcome}</p>
                  <div style={{ marginBottom: '1.25rem' }}>
                    <span style={{ fontSize: '0.95rem', fontWeight: '600', color: '#00bf63' }}>{course.price}</span>
                  </div>
                </div>
                <button style={{ background: '#1d1d1f', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: '600', fontSize: '0.85rem', width: '100%', padding: '0.55rem 1rem', cursor: 'pointer', marginTop: 'auto', transition: 'all 0.2s ease' }} onClick={() => openWhatsApp(course.title)}>
                  <i style={{ fontSize: '0.8rem' }} className="fab fa-whatsapp" aria-hidden="true" /> Apply via WhatsApp
                </button>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '5rem', textAlign: 'center' }}>
            <p style={{ color: '#6e6e73', marginBottom: '1.5rem', fontSize: '1.1rem' }}>Have questions? Chat with us directly.</p>
            <button style={{ background: '#34c759', color: '#fff', border: 'none', borderRadius: '980px', fontWeight: '600', fontSize: '0.88rem', padding: '0.6rem 1.4rem', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.3rem', transition: 'all 0.2s ease' }} onClick={() => openWhatsApp('More Courses')}>
              <i style={{ fontSize: '0.8rem' }} className="fab fa-whatsapp" aria-hidden="true" /> WhatsApp {WHATSAPP_DISPLAY}
            </button>
          </div>

          <div style={{ marginTop: '3rem', display: 'flex', justifyContent: 'center', gap: '1rem' }}>
            <Link href="/courses" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.88rem', fontWeight: '600', color: '#c9a961', textDecoration: 'none' }}>
              ← Back to All Courses
            </Link>
          </div>
        </div>
      </section>
      <Footer />
      <style jsx>{`
        .division-page { }
        @media (max-width: 1100px) {
          .division-page { padding: 6rem 1.5rem !important; }
          .division-page > div > div { padding: 0 1.5rem !important; }
        }
        @media (max-width: 768px) {
          .division-page { padding: 5rem 1rem !important; }
          .division-page > div > div { padding: 0 1rem !important; }
          .division-page h1 { font-size: 2rem !important; }
        }
        @media (max-width: 600px) {
          .division-page { padding: 4rem 1rem !important; }
          .division-page h1 { font-size: 1.8rem !important; }
        }
        @media (max-width: 480px) {
          .division-page { padding: 3rem 0.75rem !important; }
          .division-page h1 { font-size: 1.6rem !important; }
        }
      `}</style>
    </>
  );
}
