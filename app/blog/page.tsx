import Link from 'next/link';
import Header from '../components/Header';
import Footer from '../components/Footer';

export const metadata = {
  title: 'Tech Guides, Career Tips & Student Stories — Pokhara',
  description:
    'Practical tech guides, career tips, and student stories from UNVR TECH in Pokhara. Learn coding, AI, full-stack development, data analytics, and cybersecurity.',
  keywords: [
    'UNVR TECH blog',
    'tech education Pokhara',
    'coding guide Nepal',
    'AI career guide',
    'full stack roadmap',
    'data analytics Nepal',
    'cybersecurity basics',
  ],
  alternates: { canonical: 'https://unvrit.com/blog' },
  openGraph: {
    type: 'website',
    title: 'UNVR TECH Blog | Tech Guides & Career Tips',
    description:
      'Practical guides, career tips, and student stories from UNVR TECH, Pokhara. Learn technology, build skills, grow your career.',
    url: 'https://unvrit.com/blog',
    siteName: 'UNVR TECH',
    images: [{ url: '/image/image.avif', width: 1200, height: 630, alt: 'UNVR TECH Blog' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'UNVR TECH Blog | Tech Guides & Career Tips',
    description:
      'Practical guides, career tips, and student stories from UNVR TECH, Pokhara.',
    images: ['/image/image.avif'],
  },
};

const BLOG_POSTS = [
  {
    slug: 'why-learn-coding-in-pokhara-2027',
    title: 'Why Learn Coding in Pokhara in 2027',
    excerpt:
      'Discover why Pokhara is becoming a tech education hub in Nepal and how UNVR TECH helps students build real skills without going abroad.',
    date: 'Dec 20, 2026',
    readTime: '5 min read',
    category: 'Education',
    image: '/image/image.avif',
  },
  {
    slug: 'ai-automation-career-guide-nepal',
    title: 'AI & Automation: Career Guide for Nepali Students',
    excerpt:
      'A complete guide to starting a career in AI and automation in Nepal. Learn the tools, skills, and job opportunities available.',
    date: 'Dec 15, 2026',
    readTime: '6 min read',
    category: 'Career',
    image: '/image/image.avif',
  },
  {
    slug: 'full-stack-web-development-roadmap',
    title: 'Full-Stack Web Development Roadmap 2027',
    excerpt:
      'Step-by-step roadmap to become a full-stack developer in 2027. From HTML/CSS to Next.js, FastAPI, and PostgreSQL.',
    date: 'Dec 10, 2026',
    readTime: '7 min read',
    category: 'Web Development',
    image: '/image/image.avif',
  },
  {
    slug: 'data-analytics-business-intelligence-nepal',
    title: 'Data Analytics & Business Intelligence for Nepal Businesses',
    excerpt:
      'How Pokhara businesses can use Excel, SQL, Python, and Power BI to make data-driven decisions and grow revenue.',
    date: 'Dec 5, 2026',
    readTime: '5 min read',
    category: 'Data Analytics',
    image: '/image/image.avif',
  },
  {
    slug: 'cybersecurity-fundamentals-students',
    title: 'Cybersecurity Fundamentals Every Student Should Know',
    excerpt:
      'Practical cybersecurity basics for students in Nepal. Linux administration, secure networking, and web security labs.',
    date: 'Nov 28, 2026',
    readTime: '4 min read',
    category: 'Cybersecurity',
    image: '/image/image.avif',
  },
];

export default function BlogPage() {
  return (
    <>
      <Header />
      <section className="blog">
        <div className="section-inner blog-inner">
          <div className="blog-header">
            <div className="blog-badge">
              <span className="badge-dot" style={{ background: '#00bf63' }}></span>
              <span>UNVR TECH Blog</span>
            </div>
            <h1>Tech Insights &amp; Learning Stories</h1>
            <p className="blog-desc">
              Practical guides, career tips, and student stories from UNVR TECH, Pokhara. Learn technology, build skills, grow your career.
            </p>
          </div>

          <div className="blog-grid">
            {BLOG_POSTS.map((post) => (
              <article key={post.slug} className="blog-card">
                <Link href={`/blog/${post.slug}`} className="blog-card-link">
                  <div className="blog-image">
                    <img src={post.image} alt={post.title} />
                  </div>
                  <div className="blog-content">
                    <div className="blog-meta">
                      <span className="blog-category">{post.category}</span>
                      <span className="blog-date">{post.date}</span>
                      <span className="blog-read">{post.readTime}</span>
                    </div>
                    <h3 className="blog-title">{post.title}</h3>
                    <p className="blog-excerpt">{post.excerpt}</p>
                    <span className="blog-read-more">Read more →</span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
