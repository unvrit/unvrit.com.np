'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { createBrowserSupabaseClient } from '../lib/supabase-browser';

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About Us' },
  { href: '#courses', label: 'Courses' },
  { href: '#why-choose-us', label: 'Why Choose Us' },
  { href: '#testimonials', label: 'Testimonials' },
  { href: '#contact', label: 'Contact Us' },
];

// Social media URLs - updated with official UNVR Tech links
const SOCIAL_LINKS = {
  facebook: 'https://www.facebook.com/unvrtech/',
  twitter: 'https://twitter.com/unvrtech',
  linkedin: 'https://np.linkedin.com/in/unvrtechnologies-592141338',
  instagram: 'https://www.instagram.com/reel/DEwy1MsK95p/',
  whatsapp: 'https://wa.me/9779856075934',
  email: 'mailto:unvrit@gmail.com',
  webmasterEmail: 'mailto:webmaster@unvrit.com',
  phone: '+977 985-6075934',
};

export default function Home() {
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [menuOpen, setMenuOpen] = useState(false);
  const [showTestimonial, setShowTestimonial] = useState(0);

  useEffect(() => {
    const supabase = createBrowserSupabaseClient();
    let mounted = true;

    (async () => {
      setLoading(true);
      try {
        const { data, error: err } = await supabase
          .from('courses')
          .select('*')
          .eq('is_published', true)
          .order('created_at', { ascending: true });

        if (err) throw err;
        if (mounted) {
          setCourses(data || []);
          setError(null);
        }
      } catch (err) {
        console.error('Error loading courses:', err);
        if (mounted) setError('Failed to load courses. Please try again later.');
      } finally {
        if (mounted) setLoading(false);
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setShowTestimonial((prev) => (prev + 1) % 4);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Extract unique categories and levels from courses
  const categories = ['all', ...Array.from(new Set(courses.map(c => c.category).filter(Boolean)))];
  const levels = ['all', ...Array.from(new Set(courses.map(c => c.level).filter(Boolean)))];

  const filteredCourses = courses.filter((c) => {
    const matchesSearch = c.title.toLowerCase().includes(search.toLowerCase()) ||
                         c.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || c.category === selectedCategory;
    const matchesLevel = selectedLevel === 'all' || c.level === selectedLevel;
    return matchesSearch && matchesCategory && matchesLevel;
  });

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <>
      <header>
        <div className="logo">UNVR TECH</div>
        <nav>
          <ul className={menuOpen ? 'open' : ''}>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={() => scrollTo(link.href)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="header-actions">
          <button className="apply-btn" onClick={() => scrollTo('contact')}>
            Apply Now
          </button>
          <button
            className="menu-toggle"
            id="menu-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            &#9776;
          </button>
        </div>
      </header>

      <section id="home" className="hero">
        <div className="hero-content">
          <h1>Shaping Future Innovators in Nepal</h1>
          <p>Welcome to the premier technology training center in Pokhara, where your future in tech begins.</p>
          <div className="hero-buttons">
            <button className="cta-btn" onClick={() => scrollTo('courses')}>
              Explore Courses
            </button>
            <button className="cta-btn" onClick={() => scrollTo('contact')}>
              Contact Us
            </button>
          </div>
        </div>
      </section>

      <section id="about" className="about">
        <div className="about-image">
          <div className="about-overlay">
            <h2>About UNVR Tech</h2>
            <p>Your trusted partner in advancing technology education in Pokhara, Nepal.</p>
          </div>
        </div>
        <div className="about-content">
          <h3>Who We Are</h3>
          <p>
            UNVR Tech is a premier technology training center dedicated to empowering students,
            professionals, and technology enthusiasts in Nepal. With a focus on practical,
            hands-on learning, we offer courses that cover the latest trends in digital
            marketing, UI/UX design, and full-stack development.
          </p>
          <h3>Our Mission</h3>
          <p>
            Our mission is to nurture the next generation of tech innovators by providing
            high-quality, industry-relevant training that opens doors to global opportunities.
            We believe in a future where technology and innovation transform Nepal into a hub
            of digital excellence.
          </p>
        </div>
      </section>

      <section id="courses" className="courses">
        <h2>Job-Ready Courses</h2>
        <div className="course-search-bar">
          <div className="search-input-wrap">
            <i className="fas fa-search search-icon" aria-hidden="true" />
            <input
              id="course-search"
              type="text"
              placeholder="Search courses by title or description..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select className="course-filter-select" value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
            <option value="all">All Categories</option>
            {categories.filter(c => c !== 'all').map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          <select className="course-filter-select" value={selectedLevel} onChange={(e) => setSelectedLevel(e.target.value)}>
            <option value="all">All Levels</option>
            {levels.filter(l => l !== 'all').map((lvl) => (
              <option key={lvl} value={lvl}>{lvl.charAt(0).toUpperCase() + lvl.slice(1)}</option>
            ))}
          </select>
          <button className="course-clear-btn" onClick={() => { setSearch(''); setSelectedCategory('all'); setSelectedLevel('all'); }}>
            Clear
          </button>
        </div>
        <div className="course-count">{filteredCourses.length} course(s) available</div>
        <div className="course-container">
          {loading ? (
            <div className="loading">Loading courses...</div>
          ) : error ? (
            <p className="error">{error}</p>
          ) : filteredCourses.length === 0 ? (
            <p className="no-courses">No courses match your filters.</p>
          ) : (
            filteredCourses.map((course) => (
              <div key={course.id} className="course-card">
                {course.thumbnail_url && (
                  <img src={course.thumbnail_url} alt={course.title} className="course-thumbnail" loading="lazy" />
                )}
                <div className="course-front">
                  <h3>{course.title}</h3>
                  <p>{course.duration_text || `Duration: ${course.duration_months} Months`}</p>
                  <div className="course-meta">
                    {course.category && <span className="meta-badge">{course.category}</span>}
                    {course.mode && <span className="meta-badge">{course.mode}</span>}
                    {course.level && <span className="meta-badge level">{course.level.charAt(0).toUpperCase() + course.level.slice(1)}</span>}
                  </div>
                </div>
                <div className="course-back">
                  <h3>{course.title}</h3>
                  <p>{course.description}</p>
                  <ul>
                    {Array.isArray(course.curriculum)
                      ? course.curriculum.map((item: string, i: number) => (
                          <li key={i}>{item}</li>
                        ))
                      : null}
                  </ul>
                  <div className="course-share-bar">
                    <button className="share-btn share-copy" onClick={() => copyCourseLink(course.slug)}>
                      <i className="fas fa-link" aria-hidden="true" /> Share
                    </button>
                    <a className="share-btn share-fb" href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.origin + '/course/' + course.slug)}`} target="_blank" rel="noopener noreferrer">
                      <i className="fab fa-facebook-f" aria-hidden="true" /> Facebook
                    </a>
                    <a className="share-btn share-ig" href={`https://twitter.com/intent/tweet?text=${encodeURIComponent('Check out ' + course.title + ' at UNVR TECH')}&url=${encodeURIComponent(window.location.origin + '/course/' + course.slug)}`} target="_blank" rel="noopener noreferrer">
                      <i className="fab fa-twitter" aria-hidden="true" /> X
                    </a>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      <section id="why-choose-us" className="why-choose-us">
        <h2>Why Choose Us</h2>
        <div className="reasons-container">
          {[ 'Expert Instructors', 'Supportive Environment', 'Strong Community', 'Career-Ready Skills', 'Trusted Quality' ].map((title, i) => (
            <div key={i} className={`reason-card fade-in ${i === 0 ? 'visible' : ''}`}>
              <i className={`icon fas fa-${['chalkboard-teacher','hands-helping','users','briefcase','thumbs-up'][i]}`} aria-hidden="true" />
              <h3>{title}</h3>
              <p>{i === 0 ? 'Learn from professionals with years of industry experience, ready to share their knowledge and inspire you to succeed.' : i === 1 ? 'We prioritize each student\u2019s journey with personalized guidance and mentorship, building confidence along the way.' : i === 2 ? 'Be part of a vibrant community that celebrates achievements, fosters connections, and encourages growth.' : i === 3 ? 'Our courses are designed to prepare you for the demands of the job market, giving you practical and applicable skills.' : 'With a track record of success, we are committed to delivering high-quality education that empowers our students.'}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="testimonials" className="testimonials">
        <h2>What Our Students Say</h2>
        <div className="testimonial-slider">
          {[
            { text: 'UNVR Tech provided me with the best learning experience! The courses are practical and have made me job-ready in record time.', author: '- Maya P., Full-Stack Developer' },
            { text: 'The instructors are so knowledgeable and supportive. I couldn\u2019t have made it this far in my career without UNVR Tech.', author: '- Ramesh K., UI/UX Designer' },
            { text: 'From beginner to advanced, every lesson was structured to make learning enjoyable and effective. Highly recommended!', author: '- Sita T., Digital Marketer' },
            { text: 'UNVR Tech opened doors for me! The hands-on approach made me confident and skilled in just a few months.', author: '- John D., Data Analyst' },
          ].map((t, i) => (
            <div key={i} className={`testimonial ${i === showTestimonial ? 'active' : ''}`}>
              <p className="testimonial-text">"{t.text}"</p>
              <p className="testimonial-author">{t.author}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="contact-section">
        <h2>We\u2019d Love to Hear from You!</h2>
        <p>Whether you have a question about our courses, pricing, or anything else, our team is ready to answer all your questions.</p>
        <div className="contact-container">
          <div className="contact-details">
            <h3>Contact Information</h3>
            <p><strong>Email:</strong> <a href={SOCIAL_LINKS.email}>unvrit@gmail.com</a></p>
            <p><strong>Phone:</strong> <a href={`tel:${SOCIAL_LINKS.phone.replace(/\s/g, '')}`}>{SOCIAL_LINKS.phone}</a></p>
            <p><strong>WhatsApp:</strong> <a href={SOCIAL_LINKS.whatsapp} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a></p>
            <p><strong>Address:</strong> Bagar-1 (PN Campus Gate) & Nadipur Rd / Bindabashini, Pokhara 33700, Gandaki Province, Nepal</p>
            <p>Follow us on:</p>
            <div className="social-icons">
              <a href={SOCIAL_LINKS.facebook} aria-label="Facebook" target="_blank" rel="noopener noreferrer"><i className="fab fa-facebook-f" /></a>
              <a href={SOCIAL_LINKS.linkedin} aria-label="LinkedIn" target="_blank" rel="noopener noreferrer"><i className="fab fa-linkedin-in" /></a>
              <a href={SOCIAL_LINKS.instagram} aria-label="Instagram" target="_blank" rel="noopener noreferrer"><i className="fab fa-instagram" /></a>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>

      <footer id="footer" className="footer">
        <div className="footer-container">
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              {NAV_LINKS.map((l) => (
                <li key={l.href}><a href={l.href} onClick={() => scrollTo(l.href)}>{l.label}</a></li>
              ))}
            </ul>
          </div>
          <div className="footer-section">
            <h4>Contact Us</h4>
            <ul>
              <li><i className="fas fa-map-marker-alt" /> Bagar-1 (PN Campus Gate) & Nadipur Rd / Bindabashini, Pokhara 33700, Gandaki Province, Nepal</li>
              <li><i className="fas fa-phone-alt" /> <a href={`tel:${SOCIAL_LINKS.phone.replace(/\s/g, '')}`}>{SOCIAL_LINKS.phone}</a></li>
              <li><i className="fas fa-envelope" /> <a href={SOCIAL_LINKS.email}>unvrit@gmail.com</a></li>
              <li><i className="fab fa-whatsapp" /> <a href={SOCIAL_LINKS.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Follow Us</h4>
            <div className="social-links">
              <a href={SOCIAL_LINKS.facebook} className="social-icon" aria-label="Facebook" target="_blank" rel="noopener noreferrer"><i className="fab fa-facebook" /></a>
              <a href={SOCIAL_LINKS.linkedin} className="social-icon" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer"><i className="fab fa-linkedin" /></a>
              <a href={SOCIAL_LINKS.instagram} className="social-icon" aria-label="Instagram" target="_blank" rel="noopener noreferrer"><i className="fab fa-instagram" /></a>
            </div>
          </div>
          <div className="footer-section">
            <h4>Subscribe to Our Newsletter</h4>
            <NewsletterForm />
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} UNVR Tech. All Rights Reserved.</p>
        </div>
      </footer>

      <style jsx>{`
        .loading, .no-courses, .error { text-align: center; padding: 2rem; color: #666; }
        .error { color: #dc3545; }
        .course-thumbnail {
          width: 100%;
          height: 150px;
          object-fit: cover;
          border-radius: 10px 10px 0 0;
          margin-bottom: 0.5rem;
        }
        .meta-badge.level {
          background: #fff3cd;
          color: #856404;
        }
      `}</style>
    </>
  );
}

function copyCourseLink(slug: string) {
  const url = `${window.location.origin}/course/${slug}`;
  navigator.clipboard.writeText(url).then(() => {
    // Could show a toast here
  });
}

function ContactForm() {
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<{ text: string; type: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement;
    const name = (form.elements.namedItem('name') as HTMLInputElement).value.trim();
    const email = (form.elements.namedItem('email') as HTMLInputElement).value.trim();
    const msg = (form.elements.namedItem('message') as HTMLTextAreaElement).value.trim();

    if (!name || !email || !msg) {
      setMessage({ text: 'Please fill out all fields before submitting.', type: 'error' });
      return;
    }

    setSubmitting(true);
    try {
      const supabase = createBrowserSupabaseClient();
      const { error } = await supabase.from('leads').insert({ name, email, message: msg, source: 'contact_form' });
      if (error) throw error;
      setMessage({ text: `Thank you, ${name}! Your message has been sent.`, type: 'success' });
      form.reset();
    } catch (err) {
      console.error(err);
      setMessage({ text: 'Failed to send message. Please try again.', type: 'error' });
    } finally {
      setSubmitting(false);
      setTimeout(() => setMessage(null), 4000);
    }
  };

  return (
    <form id="contactForm" className="contact-form" onSubmit={handleSubmit}>
      <label htmlFor="name">Name:</label>
      <input id="name" name="name" type="text" required placeholder="Your Name" />
      <label htmlFor="email">Email:</label>
      <input id="email" name="email" type="email" required placeholder="Your Email" />
      <label htmlFor="message">Message:</label>
      <textarea id="message" name="message" rows={4} required placeholder="Your Message" />
      <button type="submit" className="submit-btn" disabled={submitting}>
        {submitting ? 'Sending...' : 'Send Message'}
      </button>
      {message && <p className={`toast-message toast-${message.type}`}>{message.text}</p>}
    </form>
  );
}

function NewsletterForm() {
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<{ text: string; type: string } | null>(null);

  const validateEmail = (email: string) => /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement;
    const email = (form.elements.namedItem('email') as HTMLInputElement).value.trim();

    if (!validateEmail(email)) {
      setMessage({ text: 'Please enter a valid email address!', type: 'error' });
      return;
    }

    setSubmitting(true);
    try {
      const supabase = createBrowserSupabaseClient();
      const { error } = await supabase.from('subscribers').insert({ email, source: 'newsletter' });
      if (error) {
        if ((error as any).code === '23505') throw new Error('This email is already subscribed.');
        throw error;
      }
      setMessage({ text: 'Thank you for subscribing!', type: 'success' });
      form.reset();
    } catch (err) {
      setMessage({ text: (err as Error).message || 'Failed to subscribe. Please try again.', type: 'error' });
    } finally {
      setSubmitting(false);
      setTimeout(() => setMessage(null), 4000);
    }
  };

  return (
    <form className="newsletter-form" onSubmit={handleSubmit}>
      <input name="email" type="email" placeholder="Enter your email" required />
      <button type="submit" disabled={submitting}>
        {submitting ? 'Subscribing...' : 'Subscribe'}
      </button>
      {message && <p className={`toast-message toast-${message.type}`}>{message.text}</p>}
    </form>
  );
}