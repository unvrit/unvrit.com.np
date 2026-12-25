'use client';

import { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';

const WHATSAPP_NUMBER = '9779856075934';
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}`;
const WHATSAPP_DISPLAY = '9856075934';
const PHONE_PRIMARY = '+977 985-6075934';
const PHONE_SECONDARY = '+977 984-0275934';
const EMAIL = 'unvrit@gmail.com';
const ADDRESS = 'Quantum Leaf Automation, gandaki Shree Bindhyabasini Temple, Pokhara, Gandaki Province 33700';
const WEBSITE = 'https://unvrit.com/';
const FACEBOOK = 'https://facebook.com/519021284799182';
const INSTAGRAM = 'https://www.instagram.com/unvrtech/';
const TIKTOK = 'https://tiktok.com/@unvr.tech';
const LINKEDIN = 'https://www.linkedin.com/in/unvr-technologies-592141338';

const BRAND_NAME = 'UNVR TECH';
const BRAND_TAGLINE = "Fueling innovation through tech education. Invest in yourself";

const SOCIAL_LINKS = [
  { label: 'Facebook', href: FACEBOOK, icon: 'fab fa-facebook-f' },
  { label: 'Instagram', href: INSTAGRAM, icon: 'fab fa-instagram' },
  { label: 'WhatsApp', href: WHATSAPP_LINK, icon: 'fab fa-whatsapp' },
  { label: 'TikTok', href: TIKTOK, icon: 'fab fa-tiktok' },
  { label: 'LinkedIn', href: LINKEDIN, icon: 'fab fa-linkedin-in' },
];

const scrollTo = (id: string) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
};

const openWhatsApp = (courseTitle?: string) => {
  const base = `Hello UNVR TECH, Pokhara!
I'm interested in ${courseTitle || 'your training programs'}.
Please share admission details, batch timings, and current offers.
Name:
Email:
Phone:`;
  window.open(`${WHATSAPP_LINK}?text=${encodeURIComponent(base)}`, '_blank');
};

const STATS = [
  { value: '20+', label: 'Years of Experience', note: 'Serving Pokhara since early 2000s', icon: 'fas fa-award' },
  { value: '5.0', label: 'Google Rating', note: '40+ student reviews', icon: 'fas fa-star' },
  { value: '100%', label: 'Practical Training', note: 'Hands-on project-based learning', icon: 'fas fa-laptop-code' },
  { value: 'Free', label: 'Internship', note: '15 days with select courses', icon: 'fas fa-briefcase' },
];

const DIVISIONS = [
  {
    id: 'a',
    title: 'Division A: Future Tech Education',
    subtitle: 'For Students & Aspiring Developers',
    audience:
      '+2 graduates, BCA/CSIT/BIT students, IT beginners, and aspiring freelancers or software builders.',
    color: '#c9a961',
    approach:
      'Hands-on project labs, small cohort sizes (10–12 learners), free/open-source software tools where possible, and real-world case studies tailored to Nepal’s business environment.',
    courses: [
      {
        title: 'Applied AI & Automation Engineering',
        duration: '2 Months',
        inPerson: 'NPR 20,000',
        online: 'NPR 16,000',
        outcome:
          'Build a WhatsApp/Gmail lead bot, n8n workflow automation, and an AI customer-support agent.',
      },
      {
        title: 'AI-Assisted Full-Stack Development',
        duration: '4 Months',
        inPerson: 'NPR 45,000',
        online: 'NPR 35,000',
        outcome:
          'Next.js, FastAPI, and PostgreSQL. Ship a deployed hotel, school, billing, or e-commerce system.',
      },
      {
        title: 'Data Analytics & Business Intelligence',
        duration: '2.5 Months',
        inPerson: 'NPR 25,000',
        online: 'NPR 19,000',
        outcome:
          'Excel, SQL, Python, and Power BI. Create revenue dashboards and automated business reports.',
      },
      {
        title: 'Cybersecurity & Network Fundamentals',
        duration: '4 Months',
        inPerson: 'NPR 35,000',
        online: 'NPR 28,000',
        outcome:
          'Linux administration, secure office networking, and practical web security assessment labs.',
      },
      {
        title: 'IoT, Robotics & Embedded Systems',
        duration: '3 Months',
        inPerson: 'NPR 30,000 (+ kit fee)',
        online: 'In-person only',
        outcome:
          'ESP32, Arduino, and sensors. Build smart irrigation, water-level, or home automation prototypes.',
      },
    ],
  },
  {
    id: 'b',
    title: 'Division B: Business Digital Transformation',
    subtitle: 'For Non-IT Professionals & Business Owners',
    audience:
      'Entrepreneurs, hotel and restaurant owners, shopkeepers, school administrators, managers, consultants, and working professionals.',
    color: '#8fa99b',
    approach:
       'Apply AI, automation, and digital tools to save time and grow revenue - practical, no-coding-needed training.',
    courses: [
      {
        title: 'AI Tools & Productivity Mastery',
        duration: '3 Weeks',
        inPerson: 'NPR 10,000',
        online: 'NPR 8,000',
        outcome:
          'Save daily time on writing, presentations, research, email drafting, and office administration.',
      },
      {
        title: 'AI Business Automation & Smart Chatbots',
        duration: '4 Weeks',
        inPerson: 'NPR 16,000',
        online: 'NPR 13,000',
        outcome:
          'Automate customer inquiry replies, lead tracking, appointment bookings, and follow-up reminders.',
      },
      {
        title: 'Digital Marketing & Social Media Growth',
        duration: '4 Weeks',
        inPerson: 'NPR 16,000',
        online: 'NPR 13,000',
        outcome:
          'Plan Facebook, Instagram, and TikTok content, local ad campaigns, and lead capture workflows.',
      },
      {
        title: 'Business Software, Accounting & Digital Management',
        duration: '4 Weeks',
        inPerson: 'NPR 12,000',
        online: 'NPR 9,500',
        outcome:
          'Set up digital invoicing, inventory tracking, tax-ready recordkeeping, and monthly reporting.',
      },
      {
        title: 'E-commerce & Digital Business Setup',
        duration: '4 Weeks',
        inPerson: 'NPR 14,000',
        online: 'NPR 11,000',
        outcome:
          'Launch an online product catalog, order management flow, digital payment, and delivery setup.',
      },
    ],
  },
];

const EXTRA_COURSES = [
  {
    title: 'Graphic Design',
    duration: 'Contact us',
    price: 'Up to 40% OFF',
    outcome:
      'Photoshop, Canva, Illustrator, InDesign. Create social media posts, logos, banners, posters, and brand designs.',
  },
  {
    title: 'Python Programming',
    duration: 'Contact us',
    price: 'Up to 40% OFF',
    outcome:
      'Python basics, logic building, simple automation, and file handling. 15 days free internship.',
  },
  {
    title: 'Backend Development (Node.js)',
    duration: 'Contact us',
    price: 'Up to 40% OFF',
    outcome:
      'Node.js, API creation, PostgreSQL, and login systems. 100% free admission + 15 days internship.',
  },
  {
    title: 'Web Development',
    duration: '2 Months',
    price: 'Up to 40% OFF',
    outcome:
      'HTML & CSS, JavaScript, GitHub, and basic backend. Build and deploy professional websites.',
  },
  {
    title: 'Freelancing with Web Design',
    duration: 'Contact us',
    price: 'Up to 40% OFF',
    outcome:
      'Simple website design, Figma/Canva, freelancing guide, and client communication.',
  },
  {
    title: 'Digital Marketing',
    duration: 'Contact us',
    price: 'Up to 30% OFF',
    outcome:
      'Social media marketing, SEO & content strategy, Facebook & Instagram Ads, Google Analytics.',
  },
  {
    title: 'Mobile App Development with Flutter',
    duration: '3 Months',
    price: 'Contact for offer',
    outcome:
      'Build cross-platform mobile apps for Android and iOS with Flutter.',
  },
  {
    title: 'Mobile App Development with Flutter (Intro)',
    duration: '1.5 Months',
    price: 'Contact for offer',
    outcome:
      'Introductory Flutter course to get started with mobile app development.',
  },
  {
    title: 'AI & ML with Python',
    duration: '1 Month',
    price: 'Contact for offer',
    outcome:
      'Artificial Intelligence and Machine Learning using Python.',
  },
  {
    title: 'Web Development with Python Flask',
    duration: '1 Month',
    price: 'Contact for offer',
    outcome:
      'Build web applications using Python and the Flask framework.',
  },
  {
    title: 'Web Development with Python Django',
    duration: '1.5 Months',
    price: 'Contact for offer',
    outcome:
      'Full-featured web development with Python and Django.',
  },
  {
    title: 'Rust Fundamentals',
    duration: 'Contact us',
    price: 'Up to 40% OFF',
    outcome:
      'Pokhara’s first Rust course - memory management, concurrency, high-performance systems.',
  },
  {
    title: 'Final Year IT Projects',
    duration: 'Contact us',
    price: 'Project-based',
    outcome:
      'Thesis and dissertation writing, project completion, research and data analysis, assignment help.',
  },
];

const WHY_CHOOSE = [
  {
    title: '2 Decade of Experience',
    text: 'Since 2009, guiding students from beginner to professional.',
    icon: 'fas fa-medal',
  },
  {
    title: 'Practical, Project-Based Learning',
    text: 'Hands-on labs and real-world projects so you build a portfolio, not just theory.',
    icon: 'fas fa-project-diagram',
  },
  {
    title: 'Expert Instructors',
    text: 'Led by Founder CTO & AI Officer Sagar Thapa and Managing Director CEO Sushma Khatri.',
    icon: 'fas fa-chalkboard-teacher',
  },
  {
    title: '5.0★ Google Rating',
    text: 'Trusted by students with 40+ five-star reviews for friendly teaching and great guidance.',
    icon: 'fas fa-star',
  },
  {
    title: 'Free Internship',
    text: '15 days free internship with select courses to gain real workplace experience.',
    icon: 'fas fa-briefcase',
  },
  {
    title: 'Small Cohorts (10–12 learners)',
    text: 'Personal attention in every batch, in-person in Pokhara and live online across Nepal.',
    icon: 'fas fa-users',
  },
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

export default function Home() {
  const [toast, setToast] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const showToast = (text: string, type: 'success' | 'error' = 'success') => {
    setToast({ text, type });
    setTimeout(() => setToast(null), 4000);
  };

  const handleContact = (e: React.FormEvent, courseTitle?: string) => {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement;
    const name = (form.elements.namedItem('name') as HTMLInputElement)?.value.trim() || '';
    const email = (form.elements.namedItem('email') as HTMLInputElement)?.value.trim() || '';
    const msg = (form.elements.namedItem('message') as HTMLTextAreaElement)?.value.trim() || '';
    if (!name || !email || !msg) {
      showToast('Please fill in all fields before sending.', 'error');
      return;
    }
    openWhatsApp(courseTitle);
    form.reset();
    showToast('Opened WhatsApp to send your inquiry.');
  };

  return (
    <>
      <Header />

      <section id="home" className="hero">
        <div className="hero-inner">
          <div className="hero-text">
            <h1>
              <span className="logo-letter">U</span>
              <span className="logo-letter logo-green">N</span>
              <span className="logo-letter">V</span>
              <span className="logo-letter logo-green">R</span>
              <span className="logo-letter"> </span>
              <span className="logo-letter">T</span>
              <span className="logo-letter">E</span>
              <span className="logo-letter">C</span>
              <span className="logo-letter">H</span>
            </h1>
            <p className="tagline">{BRAND_TAGLINE}</p>
            <p className="hero-sub">
              Learn Technology. Build Skills. Grow Business.
              Teaching what matters today, building the UNVR physical and digital tech university the world will trust tomorrow.
            </p>
            <div className="hero-actions">
              <button className="btn primary" onClick={() => scrollTo('courses')}>
                <i className="fas fa-book-open" aria-hidden="true" /> Explore 2027 Catalogue
              </button>
              <button className="btn whatsapp" onClick={() => openWhatsApp()}>
                <i className="fab fa-whatsapp" aria-hidden="true" /> WhatsApp {WHATSAPP_DISPLAY}
              </button>
            </div>
            <div className="hero-trust">
              <span className="trust-dot"></span>
              <span className="trust-text">Trusted by 5000+ students and 40+ businesses</span>
            </div>
          </div>
          <div className="hero-stats">
            {STATS.map((s) => (
              <div key={s.label} className="stat-card">
                <i className={`${s.icon} stat-icon`} aria-hidden="true" />
                <span className="stat">{s.value}</span>
                <span className="stat-label">{s.label}</span>
                <span className="stat-note">{s.note}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="about">
        <div className="section-inner">
          <div className="about-grid">
            <div className="about-flex-card">
              <div className="about-left">
                <h2>About UNVR TECH</h2>
                <p>{BRAND_NAME} (UNVR Technologies Pvt. Ltd.) is a research and training center based in Bagar, Pokhara, with more than 2 decade of experience in technology education. We are passionate about making advanced technology accessible and understandable for everyone, bridging the gap between traditional education and the fast-evolving tech industry. Started in 2009.</p>
                <h3>Our Story</h3>
                <p>For over two decades, UNVR TECH has served learners in Pokhara and across Nepal with practical, project-based training. From basic computer skills to AI, web and mobile development, design, and digital marketing, we help students build real skills without needing to go abroad.</p>
              </div>
              <div className="about-right">
                <div className="trust-card">
                  <div className="trust-left">
                    <h3>Trusted by Students &amp; Businesses</h3>
                    <div className="rating">
                      <span className="rating-value">5.0</span>
                      <span className="stars">★★★★★</span>
                      <span className="rating-count">5000+ students · 40+ businesses</span>
                    </div>
                    <p className="trust-note">Exceptional practical education with friendly, patient instructors. One of the best computer training centers in Pokhara.</p>
                  </div>
                  <div className="trust-right">
                    <div className="trust-contacts">
                      <p><i className="fas fa-map-marker-alt" aria-hidden="true" /> {ADDRESS}</p>
                      <p><i className="fas fa-phone" aria-hidden="true" /> {PHONE_PRIMARY} / {PHONE_SECONDARY}</p>
                      <p><i className="fas fa-envelope" aria-hidden="true" /> {EMAIL}</p>
                      <p><i className="fas fa-globe" aria-hidden="true" /> <a href={WEBSITE} target="_blank" rel="noopener noreferrer">{WEBSITE}</a></p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="leadership-block">
              <h3>Leadership</h3>
              <div className="director-card">
                <div className="leader-three">
                  <div className="leader-card">
                    <div className="leader-avatar">ST</div>
                    <div className="leader-info">
                      <p className="leader-name">Sagar Thapa</p>
                      <p className="leader-role">Founder · CTO · AI Officer</p>
                      <p className="leader-desc">Technical vision behind UNVR TECH. Leads engineering, AI strategy, and product development. Also CEO of Quantum Leaf Automation.</p>
                    </div>
                  </div>
                  <div className="leader-card">
                    <div className="leader-avatar">SK</div>
                    <div className="leader-info">
                      <p className="leader-name">Sushma Khatri</p>
                      <p className="leader-role">Managing Director · CEO</p>
                      <p className="leader-desc">Drives operations, growth, and student experience. Also Founder &amp; CEO of Susma Abstract Art.</p>
                    </div>
                  </div>
                  <div className="leader-card past-card">
                    <div className="leader-avatar">PM</div>
                    <div className="leader-info">
                      <p className="leader-name">Past Managing Directors</p>
                      <p className="leader-role">UNVR TECH Leadership History</p>
                      <p className="leader-desc">Nabin Thapa (2009–2016) · Janak Sen Thakuri (2016–2021) · Pradip Thapa (2021–2023) · Sushma Khatri (2023–present)</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="courses" className="courses">
        <div className="section-inner">
          <div className="catalogue-card">
            <div className="catalogue-head">
              <div className="catalogue-badge">
                <span className="badge-dot" style={{ background: '#00bf63' }}></span>
                <span>2027 Course Catalogue</span>
              </div>
              <h2>Course Catalogue &amp; Training Programs</h2>
              <p className="catalogue-desc">
                Learn Technology. Build Skills. Grow Business. Practical In-Person &amp; Live Online Cohorts.
              </p>
            </div>
            <div className="catalogue-divisions">
              <div className="division-card" style={{ borderTop: '3px solid #00bf63' }}>
                <div className="division-card-title">
                  <span className="chip-dot" style={{ background: '#00bf63' }}></span>
                  Future Tech Education
                </div>
                <p className="division-card-desc">portfolio-ready developers</p>
              </div>
              <div className="division-card" style={{ borderTop: '3px solid #c9a961' }}>
                <div className="division-card-title">
                  <span className="chip-dot" style={{ background: '#c9a961' }}></span>
                  Business Digital Transformation
                </div>
                <p className="division-card-desc">AI &amp; automation for owners</p>
              </div>
            </div>
          </div>
          {DIVISIONS.map((division) => (
            <div key={division.id} className="division">
              <div className="division-header" style={{ borderColor: division.color }}>
                <h3><strong>{division.title}</strong></h3>
              </div>
              <p className="division-audience">
                <strong>{division.audience}</strong>
              </p>
              <div className="course-grid">
                {division.courses.map((course) => (
                  <div key={course.title} className="course-card">
                    <div className="course-head">
                      <h4>{course.title}</h4>
                      <span className="course-duration">{course.duration}</span>
                    </div>
                    <div className="course-body">
                      <p className="course-outcome"><strong>Core Practical Outcome:</strong> {course.outcome}</p>
                      <div className="course-pricing">
                        <div className="price">
                          <span className="price-label">In-Person</span>
                          <span className="price-value">{course.inPerson}</span>
                        </div>
                        <div className="price">
                          <span className="price-label">Online</span>
                          <span className="price-value">{course.online}</span>
                        </div>
                      </div>
                    </div>
                    <button className="btn apply full" onClick={() => openWhatsApp(course.title)}>
                      <i className="fab fa-whatsapp" aria-hidden="true" /> Apply via WhatsApp
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div className="division">
              <div className="division-header" style={{ borderColor: '#c9a961' }}>
                <h3><strong>More Courses</strong></h3>
              </div>
              <p className="division-audience">
                Contact us for schedules, fees, and current offers (up to 40% off, free admission, 15-day internship).
              </p>
            <div className="course-grid">
              {EXTRA_COURSES.map((course) => (
                <div key={course.title} className="course-card">
                  <div className="course-head">
                    <h4>{course.title}</h4>
                    <span className="course-duration">{course.duration}</span>
                  </div>
                  <div className="course-body">
                    <p className="course-outcome"><strong>Core Outcome:</strong> {course.outcome}</p>
                    <div className="course-price">
                      <span className="price-value">{course.price}</span>
                    </div>
                  </div>
                  <button className="btn apply full" onClick={() => openWhatsApp(course.title)}>
                    <i className="fab fa-whatsapp" aria-hidden="true" /> Apply via WhatsApp
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="why-choose-us" className="why-choose-us">
        <div className="section-inner">
          <div className="section-header">
            <h2>Why Choose UNVR TECH?</h2>
            <p>More than 20 years of trusted tech education in Pokhara.</p>
          </div>
          <div className="reasons-container">
            {WHY_CHOOSE.map((r, i) => (
              <div key={i} className="reason-card">
                <div className="reason-icon">
                  <i className={r.icon} aria-hidden="true" />
                </div>
                <div>
                  <h3>{r.title}</h3>
                  <p>{r.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="enrollment" className="enrollment">
        <div className="section-inner">
          <h2>Enrollment, Payment & Delivery Terms</h2>
          <div className="terms-grid">
            {TERMS.map((t) => (
              <div key={t.title} className="term-card">
                <div className="term-icon">
                  <i className={t.icon} aria-hidden="true" />
                </div>
                <h3>{t.title}</h3>
                <p>{t.text}</p>
              </div>
            ))}
          </div>
          <p className="terms-note">
            Listed fees are introductory rates for 2027 batches and may be adjusted based on total
            instructional hours, cohort size, or customized corporate training requirements.
          </p>
          <div className="enroll-cta">
            <p>Ready to start your tech career?</p>
            <button className="btn primary full" onClick={() => openWhatsApp()}>
              <i className="fab fa-whatsapp" aria-hidden="true" /> WhatsApp {WHATSAPP_DISPLAY} to Enroll
            </button>
          </div>
        </div>
      </section>

      <section id="contact" className="contact">
        <div className="section-inner">
          <div className="contact-grid">
            <div className="contact-form-wrap">
              <h2>Send Us a Message</h2>
              <p>Questions about courses, batches, fees, or internships? Reach us on WhatsApp or use the form.</p>
              <form onSubmit={(e) => handleContact(e)}>
                <label>Full Name</label>
                <input name="name" type="text" placeholder="Your full name" required />
                <label>Email Address</label>
                <input name="email" type="email" placeholder="you@example.com" required />
                <label>Message</label>
                <textarea name="message" rows={4} placeholder="Which course interests you?" required />
                <button type="submit" className="btn primary full">
                  <i className="fab fa-whatsapp" aria-hidden="true" /> Send Inquiry via WhatsApp
                </button>
              </form>
              <p className="form-note">
                Or message us directly: <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">WhatsApp {WHATSAPP_DISPLAY}</a>
              </p>
            </div>
            <div className="contact-details">
              <h3>Get in Touch</h3>
              <ul className="detail-list">
                <li><i className="fab fa-whatsapp" aria-hidden="true" /> <strong>WhatsApp / SMS:</strong> <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">{WHATSAPP_DISPLAY}</a></li>
                <li><i className="fas fa-phone" aria-hidden="true" /> <strong>Phone:</strong> <a href={`tel:${PHONE_PRIMARY.replace(/\s/g, '')}`}>{PHONE_PRIMARY}</a></li>
                <li><i className="fas fa-phone" aria-hidden="true" /> <strong>Phone:</strong> <a href={`tel:${PHONE_SECONDARY.replace(/\s/g, '')}`}>{PHONE_SECONDARY}</a></li>
                <li><i className="fas fa-envelope" aria-hidden="true" /> <strong>Email:</strong> <a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
                <li><i className="fas fa-map-marker-alt" aria-hidden="true" /> <strong>Location:</strong> {ADDRESS}</li>
              </ul>
              <div className="socials">
                {SOCIAL_LINKS.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                    <i className={s.icon} aria-hidden="true" /> {s.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="testimonials" className="testimonials">
        <div className="section-inner">
          <h2>What Our Students Say</h2>
          <p className="testimonial-intro">Rated 5.0★ by students on Google.</p>
          <div className="testimonial-grid">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="testimonial-card">
                <div className="stars">{'★'.repeat(t.rating)}</div>
                <p className="testimonial-text">“{t.text}”</p>
                <p className="testimonial-author">{t.author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />

      {toast && (
        <div className={`toast toast-${toast.type}`} role="alert">
          {toast.text}
        </div>
      )}

      <style jsx>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        html { font-size: 19px; }
        body { font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'Helvetica Neue', Helvetica, Arial, sans-serif; color: #1d1d1f; line-height: 1.6; background: #fbfbfd; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; letter-spacing: -0.01em; text-align: left; }
        p, li { text-align: left; }
        .section-header, .enroll-cta, .footer-bottom { text-align: center; }
        a { color: inherit; text-decoration: none; }
        img { max-width: 100%; display: block; }
        .section-inner { max-width: 1100px; margin: 0 auto; padding: 0 2rem; }

        /* Header */
        .site-header { position: sticky; top: 0; z-index: 50; background: rgba(251,251,253,0.85); backdrop-filter: saturate(200%) blur(24px); -webkit-backdrop-filter: saturate(200%) blur(24px); border-bottom: 1px solid rgba(0,0,0,0.08); }
        .header-inner { max-width: 1100px; margin: 0 auto; padding: 0 2rem; display: flex; align-items: center; justify-content: space-between; height: 72px; }
        .logo { display: flex; align-items: center; gap: 0.8rem; cursor: pointer; }
        .logo-text { font-family: 'Inter', -apple-system, 'SF Pro Display', sans-serif; font-size: 25px; font-weight: 800; letter-spacing: -0.5px; color: #1d1d1f; text-transform: uppercase; }
        .logo-letter { color: inherit; }
        .logo-letter.logo-green { color: #00bf63; }
        .site-nav ul { display: flex; gap: 3rem; list-style: none; align-items: center; }
        .site-nav a { font-weight: 600; font-size: 0.95rem; color: #424245; transition: color 0.2s; }
        .header-actions { display: flex; align-items: center; gap: 1rem; }
        .btn { display: inline-flex; align-items: center; justify-content: center; gap: 0.6rem; border: none; border-radius: 980px; font-weight: 600; font-size: 0.9rem; cursor: pointer; transition: all 0.2s ease; }
        .btn:active { transform: scale(0.97); }
        .btn.primary { background: #1d1d1f; color: #fff; padding: 0.6rem 1.4rem; }
        .btn.primary:hover { background: #424245; }
        .btn.whatsapp { background: #34c759; color: #fff; padding: 0.45rem 1rem; font-size: 0.82rem; gap: 0.3rem; }
        .btn.whatsapp:hover { background: #30b350; }
        .btn.whatsapp-btn { background: #34c759; color: #fff; padding: 0.45rem 1rem; font-size: 0.82rem; gap: 0.3rem; border-radius: 980px; }
        .btn.whatsapp-btn:hover { background: #30b350; }
        .btn.full { width: 100%; text-align: center; }
        .btn.apply { background: #1d1d1f; color: #fff; padding: 0.55rem 1rem; font-size: 0.85rem; width: 100%; border-radius: 8px; }
        .btn.apply:hover { background: #424245; }
        .menu-toggle { display: none; background: none; border: none; font-size: 1.2rem; color: #1d1d1f; cursor: pointer; }

        /* Hero */
        .hero { background: linear-gradient(180deg, #fbfbfd 0%, #f5f5f7 100%); padding: 8rem 2rem 10rem; }
        .hero-inner { max-width: 1100px; margin: 0 auto; padding: 0 2rem; display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; align-items: center; }
        .badge { display: inline-block; background: rgba(0,191,99,0.08); color: #00bf63; font-size: 0.72rem; font-weight: 600; padding: 0.35rem 0.85rem; border-radius: 980px; text-transform: uppercase; letter-spacing: 0.6px; margin-bottom: 1.5rem; }
        .hero-text h1 { font-size: 3.5rem; line-height: 1.05; color: #1d1d1f; margin-bottom: 2rem; letter-spacing: -1.5px; font-weight: 700; }
        .tagline { font-size: 1.2rem; color: #00bf63; font-weight: 600; margin-bottom: 2rem; letter-spacing: 0.5px; }
        .hero-sub { font-size: 1.1rem; color: #424245; margin-bottom: 3rem; max-width: 470px; line-height: 1.7; }
        .hero-actions { display: flex; gap: 1.5rem; flex-wrap: wrap; margin-bottom: 2.5rem; }
        .hero-trust { display: flex; align-items: center; gap: 1.25rem; margin-top: 2rem; font-size: 0.9rem; color: #6e6e73; font-weight: 500; }
        .hero-trust .trust-dot { width: 8px; height: 8px; background: #00bf63; border-radius: 50%; box-shadow: 0 0 8px rgba(0,191,99,0.5); }
        .hero-stats { display: grid; grid-template-columns: repeat(2, 1fr); gap: 2rem; }
        .stat-card { background: #fff; border: 1px solid rgba(0,0,0,0.06); border-radius: 20px; padding: 2rem; text-align: center; box-shadow: 0 2px 12px rgba(0,0,0,0.04); transition: transform 0.2s, box-shadow 0.2s; }
        .stat-icon { font-size: 1.3rem; color: #00bf63; margin-bottom: 1rem; }
        .stat { display: block; font-size: 1.75rem; font-weight: 700; color: #1d1d1f; letter-spacing: -0.5px; }
        .stat-label { font-size: 0.85rem; font-weight: 600; color: #1d1d1f; margin-top: 0.25rem; display: block; }
        .stat-note { font-size: 0.72rem; color: #6e6e73; margin-top: 0.35rem; display: block; }

        /* About */
        .about { padding: 8rem 2rem; background: #fff; }
        .section-header { text-align: center; margin-bottom: 5rem; }
        .section-header h2 { font-size: 2.25rem; color: #1d1d1f; margin-bottom: 1rem; font-weight: 700; letter-spacing: -0.5px; }
        .section-header p { color: #6e6e73; font-size: 1.05rem; margin-bottom: 0.75rem; }
        .about-grid { display: flex; flex-direction: column; gap: 2rem; align-items: start; }
        .about-flex-card { display: flex; flex-direction: row; gap: 2rem; align-items: flex-start; justify-content: center; background: #fff; border: 1px solid rgba(0,0,0,0.06); border-radius: 18px; padding: 2rem; box-shadow: 0 2px 12px rgba(0,0,0,0.04); width: 100%; }
        .about-left { flex: 0 1 520px; min-width: 0; }
        .about-left h2 { font-size: 1.75rem; color: #1d1d1f; margin-bottom: 1rem; font-weight: 700; letter-spacing: -0.3px; }
        .about-left p { color: #424245; margin-bottom: 1.2rem; max-width: 520px; line-height: 1.7; text-align: left; }
        .about-left h3 { color: #1d1d1f; margin: 1.5rem 0 0.75rem; font-size: 1.2rem; font-weight: 600; }
        .about-right { flex: 0 0 340px; min-width: 0; margin-top: 2rem; }
        .about-right .trust-card { width: 100%; }
        .leadership-block { width: 100%; }
        .leadership-block h3 { color: #1d1d1f; margin: 0 0 1rem; font-size: 1.2rem; font-weight: 600; }
        .director-card { background: #f5f5f7; border: 1px solid rgba(0,0,0,0.04); border-radius: 18px; padding: 2rem; margin-top: 1.5rem; }
        .director-text { font-style: italic; color: #424245; margin-bottom: 1rem; line-height: 1.7; font-size: 0.95rem; }
        .director-sign { color: #1d1d1f; font-weight: 600; font-size: 0.88rem; }
        .leader-three { display: flex; gap: 2.5rem; align-items: stretch; }
        .leader-card { display: flex; gap: 1.25rem; align-items: flex-start; flex: 1; min-width: 240px; background: #fff; border: 1px solid rgba(0,0,0,0.06); border-radius: 14px; padding: 1.5rem 2rem; box-shadow: 0 2px 8px rgba(0,0,0,0.04); transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease; display: flex; flex-direction: column; }
        .leader-card:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(0,0,0,0.08); border-color: rgba(0,0,0,0.12); }
        .leader-card.past-card { background: linear-gradient(135deg, #f5f5f7 0%, #fafafa 100%); border-color: rgba(0,0,0,0.08); }
        .leader-card.past-card:hover { background: linear-gradient(135deg, #f0f0f3 0%, #f5f5f7 100%); }
        .leader-avatar { width: 48px; height: 48px; border-radius: 14px; background: #1d1d1f; color: #fff; font-weight: 700; font-size: 1.2rem; display: grid; place-items: center; flex-shrink: 0; }
        .leader-card.past-card .leader-avatar { background: #00bf63; }
        .leader-info { display: flex; flex-direction: column; gap: 0.25rem; flex: 1; }
        .leader-name { color: #1d1d1f; font-weight: 700; font-size: 1rem; letter-spacing: -0.2px; margin: 0; }
        .leader-role { color: #00bf63; font-weight: 600; font-size: 0.88rem; margin: 0; }
        .leader-card.past-card .leader-role { color: #1d1d1f; font-weight: 600; }
        .leader-desc { color: #424245; font-size: 0.86rem; line-height: 1.55; margin-top: 0.4rem; flex: 1; }
        .trust-card { background: #1d1d1f; color: #fff; border-radius: 16px; padding: 1.2rem 1.5rem; box-shadow: 0 8px 24px -6px rgba(0,0,0,0.12); margin-top: 0; display: grid; grid-template-columns: 1fr; gap: 0.8rem; align-items: start; max-width: 100%; overflow: hidden; justify-self: start; }
        .trust-left h3 { color: #fff; margin-bottom: 0.3rem; font-size: 1.1rem; font-weight: 600; min-width: 0; }
        .trust-left .rating { display: flex; align-items: baseline; gap: 0.35rem; margin-bottom: 0.3rem; min-width: 0; }
        .trust-left .rating-value { font-size: 1.35rem; font-weight: 700; color: #fbbf24; letter-spacing: -0.5px; }
        .trust-left .stars { color: #fbbf24; font-size: 0.85rem; letter-spacing: 1px; }
        .trust-left .rating-count { font-size: 0.7rem; color: #a1a1a6; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .trust-left .trust-note { color: #a1a1a6; font-size: 0.75rem; margin-bottom: 0.6rem; line-height: 1.35; min-width: 0; }
        .trust-right .trust-contacts p { font-size: 0.75rem; color: #d2d2d7; margin-bottom: 0.3rem; display: flex; align-items: center; gap: 0.3rem; min-width: 0; word-break: break-all; }
        .trust-right .trust-contacts i { color: #fbbf24; width: 12px; text-align: center; flex-shrink: 0; }
        .trust-right .trust-contacts a { color: #4da3ff; text-decoration: none; font-weight: 600; word-break: break-all; }
        .trust-right .trust-contacts a:hover { text-decoration: underline; }

        /* Catalogue / Courses */
        .courses { padding: 8rem 2rem; background: #f5f5f7; }
        .catalogue-card { max-width: 900px; margin: 0 auto 5rem; background: #fff; border: 1px solid rgba(0,0,0,0.06); border-radius: 22px; box-shadow: 0 12px 40px -8px rgba(0,0,0,0.08); overflow: hidden; }
        .catalogue-head { padding: 2.5rem 2rem 2rem; text-align: center; border-bottom: 1px solid rgba(0,0,0,0.06); }
        .catalogue-badge { display: inline-flex; align-items: center; gap: 0.5rem; font-size: 0.78rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.8px; color: #00bf63; margin-bottom: 1rem; }
        .badge-dot { width: 8px; height: 8px; border-radius: 50%; box-shadow: 0 0 8px rgba(0,191,99,0.6); }
        .catalogue-head h2 { font-size: 2.25rem; color: #1d1d1f; margin: 0 0 1rem; font-weight: 800; letter-spacing: -1px; line-height: 1.1; }
        .catalogue-desc { color: #424245; font-size: 1.05rem; line-height: 1.7; margin: 0 auto; max-width: 640px; text-align: center; }
        .catalogue-divisions { display: grid; grid-template-columns: 1fr 1fr; gap: 1.25rem; padding: 1.75rem; }
        .division-card { padding: 1.5rem; background: #fbfbfd; border: 1px solid rgba(0,0,0,0.06); border-radius: 16px; transition: all 0.2s ease; }
        .division-card:hover { background: #fff; box-shadow: 0 8px 24px rgba(0,0,0,0.06); transform: translateY(-2px); }
        .division-card-title { display: flex; align-items: center; gap: 0.5rem; font-size: 1.05rem; font-weight: 700; color: #1d1d1f; margin-bottom: 0.4rem; }
        .division-card-desc { font-size: 0.9rem; color: #6e6e73; margin: 0; line-height: 1.5; }
        .division-chip { display: inline-flex; align-items: center; gap: 0.5rem; font-size: 0.85rem; color: #424245; padding: 0.5rem 0.9rem; border: 1px solid rgba(0,0,0,0.08); border-radius: 980px; background: #fbfbfd; }
        .chip-dot { width: 7px; height: 7px; border-radius: 50%; }
        .division { margin-bottom: 5rem; text-align: center; }
        .division-header { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 0.5rem; margin-bottom: 1rem; }
        .division-tag { font-size: 0.7rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.8px; padding: 0.35rem 0.8rem; border-radius: 980px; }
        .division-header h3 { font-size: 1.6rem; color: #1d1d1f; font-weight: 700; letter-spacing: -0.3px; margin: 0; }
        .division-header p { font-size: 0.95rem; color: #6e6e73; margin: 0; }
        .division-audience { font-size: 0.95rem; color: #424245; margin: 0 auto 2rem; max-width: 640px; font-style: italic; line-height: 1.6; text-align: center; }
        .course-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 2rem; }
        .course-card { background: #fff; border: 1px solid rgba(0,0,0,0.06); border-radius: 20px; padding: 2rem; display: flex; flex-direction: column; transition: all 0.3s ease; }
        .course-card:hover { box-shadow: 0 12px 40px -8px rgba(0,0,0,0.1); transform: translateY(-3px); border-color: rgba(0,0,0,0.12); }
        .course-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 1rem; margin-bottom: 1.2rem; }
        .course-head h4 { font-size: 1.05rem; font-weight: 600; color: #1d1d1f; line-height: 1.35; letter-spacing: -0.2px; }
        .course-duration { font-size: 0.78rem; font-weight: 600; color: #6e6e73; white-space: nowrap; background: #f5f5f7; padding: 0.25rem 0.6rem; border-radius: 980px; }
        .course-body { flex: 1; }
        .course-outcome { font-size: 0.88rem; color: #424245; margin-bottom: 1.25rem; line-height: 1.6; }
        .course-pricing { margin-bottom: 1.25rem; }
        .price { background: #f5f5f7; border-radius: 12px; padding: 0.7rem 0.85rem; margin-bottom: 0.75rem; }
        .price-label { display: block; font-size: 0.68rem; font-weight: 700; text-transform: uppercase; color: #6e6e73; margin-bottom: 0.2rem; letter-spacing: 0.5px; }
        .price-value { font-size: 0.9rem; font-weight: 600; color: #1d1d1f; }
        .course-price { margin-top: auto; padding-top: 0.75rem; margin-bottom: 1.25rem; }
        .course-price .price-value { font-size: 0.95rem; font-weight: 600; color: #00bf63; }

        /* Why Choose */
        .why-choose-us { padding: 7rem 2rem; background: #fff; }
        .reasons-container { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.5rem; }
        .reason-card { background: #f5f5f7; border: 1px solid rgba(0,0,0,0.04); border-radius: 18px; padding: 1.75rem; display: flex; gap: 1rem; align-items: flex-start; transition: all 0.2s; }
        .reason-card:hover { background: #fff; box-shadow: 0 8px 24px rgba(0,0,0,0.06); transform: translateY(-2px); }
        .reason-icon { flex-shrink: 0; width: 48px; height: 48px; background: #1d1d1f; color: #fff; border-radius: 12px; display: grid; place-items: center; font-size: 1.1rem; }
        .reason-card h3 { font-size: 1.1rem; color: #1d1d1f; margin-bottom: 0.4rem; font-weight: 600; }
        .reason-card p { font-size: 0.9rem; color: #6e6e73; line-height: 1.6; }

        /* Enrollment */
        .enrollment { padding: 7rem 2rem; background: #f5f5f7; }
        .terms-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1.5rem; margin-bottom: 2rem; }
        .term-card { background: #fff; border: 1px solid rgba(0,0,0,0.06); border-radius: 18px; padding: 1.75rem; text-align: center; }
        .term-icon { width: 48px; height: 48px; margin: 0 auto 1rem; background: #f5f5f7; border-radius: 12px; display: grid; place-items: center; font-size: 1.1rem; color: #1d1d1f; }
        .term-card h3 { font-size: 1rem; color: #1d1d1f; margin-bottom: 0.6rem; font-weight: 600; }
        .term-card p { font-size: 0.88rem; color: #6e6e73; line-height: 1.6; }
        .terms-note { font-size: 0.85rem; color: #6e6e73; text-align: left; margin-top: 1rem; margin-bottom: 2rem; max-width: 700px; margin-left: auto; margin-right: auto; }
        .enroll-cta { text-align: center; background: #1d1d1f; border-radius: 24px; padding: 3rem 2rem; color: #fff; box-shadow: 0 20px 60px -10px rgba(0,0,0,0.2); }
        .enroll-cta p { color: #a1a1a6; margin-bottom: 1.5rem; font-size: 1.1rem; }

        /* Contact */
        .contact { padding: 7rem 2rem; background: #fff; }
        .contact-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; }
        .contact-form-wrap h2 { font-size: 1.85rem; color: #1d1d1f; margin-bottom: 0.5rem; font-weight: 700; letter-spacing: -0.3px; }
        .contact-form-wrap p { color: #6e6e73; margin-bottom: 1.5rem; }
        .contact-form-wrap form { display: flex; flex-direction: column; gap: 1rem; }
        .contact-form-wrap label { font-size: 0.85rem; font-weight: 600; color: #1d1d1f; }
        .contact-form-wrap input, .contact-form-wrap textarea { width: 100%; padding: 0.75rem 1rem; border: 1px solid rgba(0,0,0,0.12); border-radius: 12px; font-size: 0.95rem; outline: none; background: #f5f5f7; transition: all 0.2s; }
        .contact-form-wrap input:focus, .contact-form-wrap textarea:focus { border-color: #00bf63; background: #fff; box-shadow: 0 0 0 3px rgba(0,191,99,0.1); }
        .form-note { margin-top: 0.75rem; font-size: 0.85rem; color: #6e6e73; }
        .form-note a { color: #00bf63; font-weight: 600; text-decoration: none; }
        .form-note a:hover { text-decoration: underline; }
        .contact-details h3 { font-size: 1.15rem; color: #1d1d1f; margin-bottom: 1.25rem; font-weight: 600; }
        .detail-list { list-style: none; margin-bottom: 1.75rem; }
        .detail-list li { margin-bottom: 0.75rem; font-size: 0.95rem; color: #424245; display: flex; align-items: center; gap: 0.75rem; }
        .detail-list i { color: #00bf63; width: 18px; text-align: center; }
        .detail-list strong { color: #1d1d1f; font-weight: 600; }
        .detail-list a { color: #00bf63; font-weight: 600; text-decoration: none; }
        .detail-list a:hover { text-decoration: underline; }
        .socials { display: flex; gap: 0.75rem; flex-wrap: wrap; }
        .socials a { font-size: 0.88rem; font-weight: 600; color: #1d1d1f; border: 1px solid rgba(0,0,0,0.12); padding: 0.5rem 1rem; border-radius: 980px; transition: all 0.2s; display: inline-flex; align-items: center; gap: 0.5rem; }
        .socials a:hover { border-color: #00bf63; color: #00bf63; background: rgba(0,191,99,0.04); }

        /* Testimonials */
        .testimonials { padding: 7rem 2rem; background: #f5f5f7; text-align: center; }
        .testimonials h2 { font-size: 2.25rem; color: #1d1d1f; margin-bottom: 0.75rem; font-weight: 700; letter-spacing: -0.5px; }
        .testimonial-intro { color: #6e6e73; margin-bottom: 3rem; font-size: 1rem; }
        .testimonial-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.5rem; }
        .testimonial-card { background: #fff; border: 1px solid rgba(0,0,0,0.06); border-radius: 18px; padding: 1.75rem; text-align: left; transition: all 0.2s; }
        .stars { color: #fbbf24; font-size: 0.95rem; margin-bottom: 1rem; letter-spacing: 2px; }
        .testimonial-text { font-size: 0.92rem; color: #424245; font-style: italic; line-height: 1.6; margin-bottom: 1rem; }
        .testimonial-author { font-size: 0.8rem; color: #6e6e73; font-weight: 600; }

        /* Footer */
        .site-footer { background: #1d1d1f; color: #f5f5f7; padding: 9rem 2rem 4rem; }
        .footer-inner { max-width: 1100px; margin: 0 auto; padding: 0 2rem; display: grid; grid-template-columns: 1fr 1fr 1fr 1fr; gap: 3rem; align-items: start; }
        .footer-brand { max-width: 320px; }
        .footer-brand .footer-logo { display: flex; align-items: center; gap: 0.6rem; font-size: 24px; font-weight: 800; color: #fff; margin-bottom: 0.75rem; letter-spacing: -0.5px; }
        .footer-brand .footer-logo .logo-text { color: #fff; }
        .footer-brand .footer-logo .footer-mark { width: 30px; height: 30px; font-size: 0.9rem; }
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

        /* Blog */
        .blog { padding: 7rem 2rem; background: #f5f5f7; }
        .blog-inner { max-width: 1100px; margin: 0 auto; padding: 0 2rem; }
        .blog-header { text-align: center; margin-bottom: 4rem; }
        .blog-badge { display: inline-flex; align-items: center; gap: 0.5rem; font-size: 0.78rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.8px; color: #00bf63; margin-bottom: 1rem; }
        .badge-dot { width: 8px; height: 8px; border-radius: 50%; box-shadow: 0 0 8px rgba(0,191,99,0.6); }
        .blog-header h1 { font-size: 2.5rem; color: #1d1d1f; margin-bottom: 1rem; font-weight: 800; letter-spacing: -1px; line-height: 1.1; }
        .blog-desc { color: #424245; font-size: 1.05rem; line-height: 1.7; margin: 0 auto; max-width: 640px; text-align: center; }
        .blog-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem; }
        .blog-card { background: #fff; border: 1px solid rgba(0,0,0,0.06); border-radius: 20px; overflow: hidden; transition: all 0.3s ease; display: flex; flex-direction: column; height: 100%; }
        .blog-card:hover { box-shadow: 0 12px 40px -8px rgba(0,0,0,0.1); transform: translateY(-3px); border-color: rgba(0,0,0,0.12); }
        .blog-card-link { text-decoration: none; color: inherit; display: block; height: 100%; }
        .blog-image { width: 100%; height: 200px; overflow: hidden; background: #f5f5f7; }
        .blog-image img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.3s ease; }
        .blog-card:hover .blog-image img { transform: scale(1.05); }
        .blog-content { padding: 1.5rem; flex: 1; display: flex; flex-direction: column; }
        .blog-meta { display: flex; gap: 0.75rem; align-items: center; margin-bottom: 0.75rem; flex-wrap: wrap; }
        .blog-category { font-size: 0.72rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.8px; color: #00bf63; }
        .blog-date, .blog-read { font-size: 0.78rem; color: #6e6e73; }
        .blog-title { font-size: 1.25rem; color: #1d1d1f; margin: 0 0 0.75rem; font-weight: 700; line-height: 1.3; }
        .blog-excerpt { color: #424245; font-size: 0.9rem; line-height: 1.6; margin-bottom: 1rem; flex: 1; }
        .blog-read-more { font-size: 0.88rem; font-weight: 600; color: #00bf63; text-decoration: none; display: inline-flex; align-items: center; gap: 0.3rem; }
        .blog-read-more:hover { gap: 0.6rem; }

        /* Blog Post */
        .blog-post-header { text-align: center; margin-bottom: 3rem; }
        .blog-post-badge { display: inline-flex; align-items: center; gap: 0.5rem; font-size: 0.78rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.8px; color: #00bf63; margin-bottom: 1rem; }
        .blog-post-header h1 { font-size: 2.5rem; color: #1d1d1f; margin-bottom: 1rem; font-weight: 800; letter-spacing: -1px; line-height: 1.1; }
        .blog-post-meta { display: flex; gap: 0.5rem; align-items: center; justify-content: center; color: #6e6e73; font-size: 0.9rem; margin-bottom: 1rem; }
        .blog-post-content { max-width: 700px; margin: 0 auto 3rem; color: #424245; line-height: 1.8; font-size: 1.05rem; }
        .blog-post-content h3 { color: #1d1d1f; font-size: 1.25rem; margin: 2rem 0 1rem; font-weight: 700; }
        .blog-post-content p { margin-bottom: 1.25rem; text-align: left; }
        .blog-post-content ul { margin-bottom: 1.25rem; padding-left: 1.5rem; color: #424245; line-height: 1.7; text-align: left; }
        .blog-post-content li { margin-bottom: 0.4rem; }
        .blog-post-actions { display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; margin-bottom: 2rem; }
        .btn.outline { background: transparent; border: 1px solid rgba(0,0,0,0.12); color: #1d1d1f; }
        .btn.outline:hover { background: rgba(0,0,0,0.04); border-color: #00bf63; color: #00bf63; }

        /* Toast */
        .toast { position: fixed; bottom: 1.5rem; left: 50%; transform: translateX(-50%); padding: 0.85rem 1.5rem; border-radius: 980px; color: #fff; font-weight: 600; font-size: 0.9rem; z-index: 100; box-shadow: 0 10px 40px rgba(0,0,0,0.2); opacity: 0; animation: toastIn 0.3s forwards; backdrop-filter: blur(10px); }
        .toast.success { background: rgba(52,199,89,0.95); }
        .toast.error { background: rgba(255,59,48,0.95); }
        @keyframes toastIn { from { opacity: 0; transform: translateX(-50%) translateY(10px); } to { opacity: 1; transform: translateX(-50%) translateY(0); } }

        /* Responsive - All Devices */
        @media (max-width: 1100px) {
          .site-header { z-index: 60; }
          .header-inner { padding: 0 1.5rem; }
          .section-inner { max-width: 100%; padding: 0 1.5rem; }
          .hero-inner { gap: 3rem; }
          .hero-text h1 { font-size: 3rem; }
          .about-flex-card { gap: 2rem; }
          .leader-three { gap: 2rem; }
          .footer-inner { gap: 2.5rem; }
          .catalogue-card { max-width: 100%; }
        }

        @media (max-width: 768px) {
          html { font-size: 17px; }
          body { line-height: 1.7; }
          .site-header { position: sticky; top: 0; z-index: 60; }
          .header-inner { height: 68px; padding: 0 1.25rem; }
          .logo-text { font-size: 22px; }
          .site-nav { display: none; }
          .menu-toggle { display: block; }
          .site-nav.open { display: block; position: absolute; top: 68px; left: 0; width: 100%; background: rgba(251,251,253,0.98); backdrop-filter: blur(20px); border-bottom: 1px solid rgba(0,0,0,0.06); padding: 1rem 1.5rem; z-index: 61; }
          .site-nav.open ul { flex-direction: column; gap: 1rem; align-items: flex-start; }
          .site-nav.open li { width: 100%; }
          .site-nav.open a { display: block; width: 100%; padding: 0.6rem 0; font-size: 1rem; }
          .header-actions { gap: 0.5rem; }
          .btn.whatsapp { padding: 0.4rem 0.8rem; font-size: 0.78rem; gap: 0.3rem; }

          /* Hero */
          .hero { padding: 6rem 1rem 8rem; }
          .hero-inner { grid-template-columns: 1fr; gap: 2.5rem; }
          .hero-text h1 { font-size: 2.5rem; line-height: 1.15; margin-bottom: 1.5rem; }
          .tagline { font-size: 1rem; margin-bottom: 1.25rem; }
          .hero-sub { font-size: 1rem; margin-bottom: 2rem; max-width: none; }
          .hero-actions { gap: 1rem; flex-direction: column; align-items: stretch; }
          .hero-actions .btn { width: 100%; justify-content: center; padding: 0.75rem 1rem; font-size: 0.95rem; }
          .hero-trust { gap: 0.75rem; font-size: 0.85rem; margin-top: 1.5rem; }
          .hero-stats { grid-template-columns: 1fr 1fr; gap: 1.5rem; }
          .stat-card { padding: 1.5rem; }
          .stat { font-size: 1.5rem; }
          .stat-label { font-size: 0.8rem; }
          .stat-note { font-size: 0.68rem; }

          /* About */
          .about { padding: 6rem 1rem; }
          .section-header { margin-bottom: 3rem; }
          .section-header h2 { font-size: 1.8rem; }
          .about-grid { flex-direction: column; gap: 2rem; align-items: stretch; }
          .about-flex-card { flex-direction: column; gap: 1.5rem; padding: 1.5rem; width: 100%; }
          .about-left { width: 100%; min-width: auto; }
          .about-left h2 { font-size: 1.5rem; }
          .about-left p { max-width: none; font-size: 0.95rem; }
          .about-right { width: 100%; min-width: auto; margin-top: 0; }
          .trust-card { grid-template-columns: 1fr; gap: 0.4rem; padding: 0.8rem; width: 100%; }
          .leadership-block { width: 100%; }
          .leadership-block h3 { font-size: 1.1rem; }
          .director-card { padding: 1.5rem; margin-top: 1rem; }
          .leader-three { flex-direction: column; align-items: stretch; gap: 1.5rem; }
          .leader-card { flex-direction: row; align-items: center; gap: 1rem; padding: 1rem 1.25rem; flex: none; min-width: auto; width: 100%; }
          .leader-avatar { width: 44px; height: 44px; font-size: 1.1rem; margin-bottom: 0; }
          .leader-info { gap: 0.2rem; align-items: flex-start; }
          .leader-name { font-size: 0.95rem; }
          .leader-role { font-size: 0.8rem; }
          .leader-desc { font-size: 0.82rem; }

          /* Courses */
          .courses { padding: 6rem 1rem; }
          .catalogue-card { max-width: none; margin: 0 auto 4rem; }
          .catalogue-head { padding: 2rem 1.25rem 1.5rem; }
          .catalogue-head h2 { font-size: 1.8rem; }
          .catalogue-desc { font-size: 1rem; max-width: none; }
          .catalogue-divisions { grid-template-columns: 1fr; gap: 1rem; padding: 1.5rem; }
          .division-card { padding: 1.25rem; }
          .division-card-title { font-size: 1rem; }
          .division { margin-bottom: 4rem; text-align: center; }
          .division-header h3 { font-size: 1.4rem; }
          .division-audience { font-size: 0.9rem; max-width: none; margin: 0 auto 1.5rem; }
          .course-grid { grid-template-columns: 1fr; gap: 1.5rem; }
          .course-card { padding: 1.5rem; }
          .course-head { gap: 0.75rem; margin-bottom: 1rem; }
          .course-head h4 { font-size: 1rem; }
          .course-duration { font-size: 0.72rem; padding: 0.2rem 0.5rem; }
          .course-outcome { font-size: 0.85rem; margin-bottom: 1rem; }
          .course-pricing { margin-bottom: 1rem; }
          .price { padding: 0.6rem 0.75rem; margin-bottom: 0.6rem; }
          .price-label { font-size: 0.65rem; }
          .price-value { font-size: 0.85rem; }
          .btn.apply { padding: 0.5rem 0.9rem; font-size: 0.85rem; }

          /* Why Choose */
          .why-choose-us { padding: 6rem 1rem; }
          .reasons-container { grid-template-columns: 1fr; gap: 1rem; }
          .reason-card { padding: 1.5rem; flex-direction: row; gap: 1rem; }
          .reason-icon { width: 44px; height: 44px; font-size: 1rem; flex-shrink: 0; }
          .reason-card h3 { font-size: 1rem; }
          .reason-card p { font-size: 0.88rem; }

          /* Enrollment */
          .enrollment { padding: 6rem 1rem; }
          .terms-grid { grid-template-columns: 1fr; gap: 1rem; }
          .term-card { padding: 1.5rem; text-align: left; }
          .term-icon { width: 44px; height: 44px; margin: 0 0 1rem 0; font-size: 1rem; }
          .term-card h3 { font-size: 1rem; }
          .term-card p { font-size: 0.88rem; }
          .terms-note { font-size: 0.8rem; text-align: left; margin: 1rem auto 0 auto; max-width: none; }
          .enroll-cta { padding: 2.5rem 1.5rem; border-radius: 20px; }
          .enroll-cta p { font-size: 1rem; margin-bottom: 1.25rem; }
          .enroll-cta .btn { width: 100%; padding: 0.75rem 1rem; font-size: 0.95rem; }

          /* Contact */
          .contact { padding: 6rem 1rem; }
          .contact-grid { grid-template-columns: 1fr; gap: 2.5rem; }
          .contact-form-wrap h2 { font-size: 1.7rem; }
          .contact-form-wrap p { font-size: 0.95rem; margin-bottom: 1.25rem; }
          .contact-form-wrap label { font-size: 0.8rem; }
          .contact-form-wrap input, .contact-form-wrap textarea { padding: 0.7rem 0.9rem; font-size: 0.9rem; }
          .form-note { font-size: 0.8rem; }
          .contact-details h3 { font-size: 1.1rem; margin-bottom: 1rem; }
          .detail-list { margin-bottom: 1.5rem; }
          .detail-list li { margin-bottom: 0.6rem; font-size: 0.9rem; gap: 0.6rem; }
          .detail-list i { width: 16px; font-size: 0.9rem; }
          .socials { gap: 0.6rem; }
          .socials a { font-size: 0.8rem; padding: 0.45rem 0.8rem; gap: 0.4rem; }

          /* Testimonials */
          .testimonials { padding: 6rem 1rem; }
          .testimonials h2 { font-size: 1.8rem; margin-bottom: 0.5rem; }
          .testimonial-intro { font-size: 0.9rem; margin-bottom: 2rem; }
          .testimonial-grid { grid-template-columns: 1fr; gap: 1rem; }
          .testimonial-card { padding: 1.5rem; }
          .stars { font-size: 0.9rem; margin-bottom: 0.75rem; }
          .testimonial-text { font-size: 0.9rem; margin-bottom: 0.75rem; }
          .testimonial-author { font-size: 0.78rem; }

          /* Footer */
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

          /* Blog */
          .blog { padding: 5rem 1rem; }
          .blog-inner { padding: 0 1.25rem; }
          .blog-header { margin-bottom: 3rem; }
          .blog-header h1 { font-size: 2rem; }
          .blog-desc { font-size: 1rem; max-width: none; }
          .blog-grid { grid-template-columns: 1fr; gap: 1.5rem; }
          .blog-image { height: 180px; }
          .blog-content { padding: 1.25rem; }
          .blog-meta { gap: 0.6rem; margin-bottom: 0.6rem; }
          .blog-category { font-size: 0.68rem; }
          .blog-date, .blog-read { font-size: 0.75rem; }
          .blog-title { font-size: 1.15rem; margin-bottom: 0.6rem; }
          .blog-excerpt { font-size: 0.88rem; margin-bottom: 0.75rem; }
          .blog-read-more { font-size: 0.82rem; gap: 0.25rem; }

          /* Blog Post */
          .blog-post-header { margin-bottom: 2rem; }
          .blog-post-header h1 { font-size: 2rem; }
          .blog-post-meta { gap: 0.4rem; font-size: 0.85rem; margin-bottom: 0.75rem; }
          .blog-post-content { max-width: none; font-size: 1rem; margin: 0 auto 2rem; padding: 0 1.25rem; }
          .blog-post-content h3 { font-size: 1.2rem; margin: 1.5rem 0 0.75rem; }
          .blog-post-content p { margin-bottom: 1rem; }
          .blog-post-actions { gap: 0.75rem; margin-bottom: 1.5rem; flex-direction: column; align-items: stretch; }
          .blog-post-actions .btn { width: 100%; justify-content: center; padding: 0.75rem 1rem; font-size: 0.9rem; }
          .btn.outline { width: 100%; text-align: center; }
          .btn.whatsapp { width: 100%; justify-content: center; }

          /* Toast */
          .toast { bottom: 1rem; left: 50%; transform: translateX(-50%); padding: 0.75rem 1.25rem; font-size: 0.85rem; }
        }

        @media (max-width: 600px) {
          html { font-size: 16px; }
          .site-header { background: rgba(251,251,253,0.95); }
          .header-inner { height: 64px; padding: 0 1rem; }
          .logo-text { font-size: 20px; }
          .btn.whatsapp { padding: 0.35rem 0.7rem; font-size: 0.72rem; gap: 0.2rem; }

          .hero { padding: 5rem 1rem 6rem; }
          .hero-inner { gap: 2rem; }
          .hero-text h1 { font-size: 2.2rem; margin-bottom: 1.25rem; }
          .tagline { font-size: 0.95rem; margin-bottom: 1rem; }
          .hero-sub { font-size: 0.95rem; margin-bottom: 1.5rem; }
          .hero-actions { gap: 0.75rem; }
          .hero-actions .btn { padding: 0.7rem 0.9rem; font-size: 0.9rem; }
          .hero-trust { gap: 0.6rem; font-size: 0.8rem; margin-top: 1.25rem; }
          .hero-stats { grid-template-columns: 1fr; gap: 1rem; }
          .stat-card { padding: 1.25rem; }
          .stat { font-size: 1.4rem; }

          .about { padding: 5rem 1rem; }
          .section-header h2 { font-size: 1.6rem; }
          .about-flex-card { padding: 1.25rem; gap: 1.25rem; }
          .about-left h2 { font-size: 1.4rem; }
          .about-left p { font-size: 0.9rem; }
          .trust-card { padding: 0.6rem; }
          .trust-left h3 { font-size: 1rem; }
          .trust-card .rating-value { font-size: 1.2rem; }
          .leader-card { padding: 0.9rem 1rem; gap: 0.8rem; }
          .leader-avatar { width: 40px; height: 40px; font-size: 1rem; }
          .leader-name { font-size: 0.9rem; }
          .leader-role { font-size: 0.75rem; }
          .leader-desc { font-size: 0.78rem; }

          .courses { padding: 5rem 1rem; }
          .catalogue-head { padding: 1.75rem 1rem 1.25rem; }
          .catalogue-head h2 { font-size: 1.6rem; }
          .catalogue-divisions { padding: 1.25rem; gap: 0.75rem; }
          .division-card { padding: 1rem; }
          .division-card-title { font-size: 0.95rem; }
          .division { margin-bottom: 3rem; }
          .division-header h3 { font-size: 1.3rem; }
          .course-card { padding: 1.25rem; }
          .course-head h4 { font-size: 0.95rem; }
          .course-outcome { font-size: 0.82rem; }
          .price { padding: 0.55rem 0.7rem; }
          .price-value { font-size: 0.82rem; }

          .why-choose-us { padding: 5rem 1rem; }
          .reason-card { padding: 1.25rem; flex-direction: column; gap: 0.75rem; align-items: flex-start; }
          .reason-icon { margin-bottom: 0.5rem; }
          .reason-card h3 { font-size: 1rem; }
          .reason-card p { font-size: 0.85rem; }

          .enrollment { padding: 5rem 1rem; }
          .term-card { padding: 1.25rem; }
          .enroll-cta { padding: 2rem 1rem; border-radius: 16px; }
          .enroll-cta p { font-size: 0.95rem; }

          .contact { padding: 5rem 1rem; }
          .contact-form-wrap h2 { font-size: 1.6rem; }
          .detail-list li { font-size: 0.88rem; gap: 0.5rem; }
          .detail-list i { width: 14px; }

          .testimonials { padding: 5rem 1rem; }
          .testimonial-card { padding: 1.25rem; }

          .site-footer { padding: 5rem 1rem 2.5rem; }
          .footer-inner { grid-template-columns: 1fr; gap: 1.5rem; padding: 0 1rem; }
          .footer-brand { grid-column: 1 / -1; }
          .footer-contacts p { font-size: 0.82rem; }
          .footer-links a { font-size: 0.82rem; }
          .footer-bottom { font-size: 0.72rem; }

          .blog { padding: 4rem 1rem; }
          .blog-header h1 { font-size: 1.8rem; }
          .blog-image { height: 160px; }
          .blog-post-header h1 { font-size: 1.8rem; }
          .blog-post-content { font-size: 0.95rem; padding: 0 1rem; }

          .toast { padding: 0.7rem 1.1rem; font-size: 0.8rem; }
        }

        @media (max-width: 480px) {
          html { font-size: 15px; }
          .header-inner { height: 60px; padding: 0 0.75rem; }
          .logo-text { font-size: 18px; }
          .menu-toggle { font-size: 1.1rem; }
          .btn.whatsapp { padding: 0.3rem 0.6rem; font-size: 0.68rem; gap: 0.2rem; }

          .hero { padding: 4rem 0.75rem 5rem; }
          .hero-text h1 { font-size: 1.8rem; line-height: 1.1; }
          .tagline { font-size: 0.9rem; }
          .hero-sub { font-size: 0.9rem; }
          .hero-actions .btn { padding: 0.65rem 0.8rem; font-size: 0.85rem; }

          .about { padding: 4rem 0.75rem; }
          .about-flex-card { padding: 1rem; }
          .about-left p { font-size: 0.88rem; }
          .leader-card { padding: 0.8rem 0.9rem; flex-direction: column; align-items: flex-start; text-align: left; }
          .leader-info { align-items: flex-start; }

          .courses { padding: 4rem 0.75rem; }
          .catalogue-head h2 { font-size: 1.4rem; }
          .division-header h3 { font-size: 1.2rem; }
          .course-card { padding: 1rem; }
          .course-head h4 { font-size: 0.9rem; }

          .why-choose-us { padding: 4rem 0.75rem; }
          .reason-card { padding: 1rem; flex-direction: column; }

          .enrollment { padding: 4rem 0.75rem; }
          .enroll-cta { padding: 1.5rem 0.75rem; }

          .contact { padding: 4rem 0.75rem; }
          .contact-form-wrap h2 { font-size: 1.5rem; }

          .testimonials { padding: 4rem 0.75rem; }

          .site-footer { padding: 4rem 0.75rem 2rem; }
          .footer-inner { padding: 0 0.75rem; gap: 1rem; }
          .footer-links h4, .footer-social h4 { font-size: 0.75rem; }
          .footer-links a { font-size: 0.8rem; }

          .blog { padding: 3rem 0.75rem; }
          .blog-header h1 { font-size: 1.6rem; }
          .blog-post-header h1 { font-size: 1.6rem; }

          .toast { padding: 0.65rem 1rem; font-size: 0.78rem; left: 5%; right: 5%; transform: none; width: 90%; text-align: center; }
        }

        /* Landscape mobile */
        @media (max-height: 500px) and (orientation: landscape) and (max-width: 900px) {
          .hero { padding: 3rem 1rem 4rem; }
          .hero-stats { grid-template-columns: 1fr 1fr 1fr 1fr; gap: 0.75rem; }
          .stat-card { padding: 0.75rem; }
          .about { padding: 3rem 1rem; }
          .courses { padding: 3rem 1rem; }
        }

        /* High DPI / Retina */
        @media (-webkit-min-device-pixel-ratio: 2), (min-resolution: 192dpi) {
          .logo-letter.logo-green { text-shadow: 0 0 1px rgba(0,191,99,0.3); }
        }
      `}</style>
    </>
  );
}
