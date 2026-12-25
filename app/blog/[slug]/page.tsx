import Link from 'next/link';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

type Post = {
  slug: string;
  title: string;
  date: string;
  datePublished: string;
  readTime: string;
  category: string;
  author: string;
  image: string;
  metaDescription: string;
  keywords: string[];
  content: string;
};

const BLOG_POSTS: Record<string, Post> = {
  'why-learn-coding-in-pokhara-2027': {
    slug: 'why-learn-coding-in-pokhara-2027',
    title: 'Why Learn Coding in Pokhara in 2027',
    date: 'Dec 20, 2026',
    datePublished: '2026-12-20T09:00:00Z',
    readTime: '8 min read',
    category: 'Education',
    author: 'UNVR TECH Team',
    image: '/image/image.avif',
    metaDescription:
      'Discover why 2027 is the right year to learn coding in Pokhara, what skills matter, and how UNVR TECH helps you build a tech career without going abroad.',
    keywords: ['learn coding Pokhara', 'coding course Nepal', 'tech education Pokhara', 'programming for beginners', 'UNVR TECH'],
    content: `
      <p>Coding used to feel like something only engineers or people going abroad should learn. That is no longer true. In 2027, basic programming and digital skills are becoming part of everyday work in Pokhara, from offices and hotels to small shops and online businesses. Learning to code is no longer a luxury — it is a practical career skill.</p>
      <p>Pokhara is one of the best places in Nepal to start that journey. It has a growing student community, a lower cost of living than the capital, and a steady rise in demand for people who understand technology. At UNVR TECH, we have been training Pokhara learners for more than two decades. Our belief is simple: you do not need to leave your city to build a world-class tech career.</p>

      <h2>Why Coding Matters More in 2027</h2>
      <p>Technology is quietly running almost everything now. Businesses use software to manage customers, payments, inventory, and communication. Automations handle repetitive work, and AI tools help people write, design, and analyze data faster. As these tools spread, the people who understand them have an advantage.</p>
      <p>This does not mean every job will be a programmer job. It means even in non-tech roles, comfort with digital tools and basic logic sets you apart. A hotel manager who can automate a report, a shop owner who can analyze sales data, and a student who can build a simple website all benefit from learning to code.</p>

      <h2>Why Pokhara Is a Smart Place to Learn</h2>
      <ul>
        <li><strong>Lower cost of living:</strong> You can study, practice, and live without the higher costs of Kathmandu, leaving more time and money for learning.</li>
        <li><strong>Growing tech community:</strong> More students, freelancers, and small businesses are adopting digital tools, creating local demand and collaboration.</li>
        <li><strong>Focused environment:</strong> A quieter city can be ideal for deep study, practice, and building projects without constant distraction.</li>
        <li><strong>Local mentors and trainers:</strong> You can learn from people in your city, ask questions in person, and get feedback on real work.</li>
        <li><strong>Access to remote work:</strong> Pokhara-based skills can open remote opportunities for Nepali students and professionals.</li>
      </ul>

      <h2>What You Can Learn at UNVR TECH</h2>
      <ul>
        <li>Web and mobile development, from fundamentals to building real applications</li>
        <li>AI, Python, and automation for everyday work</li>
        <li>Data analytics and business intelligence for informed decisions</li>
        <li>Cybersecurity fundamentals for safer digital habits</li>
        <li>Digital marketing to grow a brand or business online</li>
      </ul>
      <p>These courses are designed to be practical. You learn by building, not only by watching. That approach helps you leave with skills you can actually use in a job, a freelance project, or your own business.</p>

      <h2>A Realistic Path for Beginners</h2>
      <ol>
        <li><strong>Start with the basics:</strong> Learn the fundamentals of one area first, such as web development or programming logic, rather than jumping between tools.</li>
        <li><strong>Practice daily:</strong> Small, regular practice beats rare long sessions. Build tiny projects as you learn.</li>
        <li><strong>Build a portfolio:</strong> Create 2–3 simple projects that show what you can do. A portfolio often matters more than certificates.</li>
        <li><strong>Apply and iterate:</strong> Use real tasks, get feedback, and improve. Learning continues after the course ends.</li>
      </ol>

      <h2>Common Questions</h2>
      <h3>Do I need a strong math background?</h3>
      <p>Not for most beginner tech paths. Basic logic and problem-solving matter more than advanced math at the start. Specific areas like data science or machine learning may use more math later.</p>

      <h3>How long does it take to become job-ready?</h3>
      <p>It depends on your starting point and how much you practice. Structured courses help you stay on track, but consistent practice and projects are what turn learning into skill.</p>

      <h3>Can I learn while working or studying?</h3>
      <p>Yes. Many learners balance courses with school or work. Choose a schedule that fits your life and focus on steady progress.</p>

      <h2>Start with a Free Consultation</h2>
      <p>Not sure which course fits your goals? Message us on WhatsApp at <strong>9856075934</strong> or visit our center at Bindhyabasini Temple, Pokhara. We will help you choose the right path for your level and budget.</p>
    `,
  },
  'ai-automation-career-guide-nepal': {
    slug: 'ai-automation-career-guide-nepal',
    title: 'AI & Automation: Career Guide for Nepali Students',
    date: 'Dec 15, 2026',
    datePublished: '2026-12-15T09:00:00Z',
    readTime: '9 min read',
    category: 'Career',
    author: 'UNVR TECH Team',
    image: '/image/image.avif',
    metaDescription:
      'A clear career guide to AI and automation in Nepal: what these roles involve, the skills to learn, whether you need to code, and how to start.',
    keywords: ['AI career Nepal', 'automation course Nepal', 'AI tools for students', 'workflow automation', 'future proof career Nepal'],
    content: `
      <p>Artificial intelligence and automation are changing how work gets done. Businesses in Nepal — from Kathmandu startups to Pokhara hotels, shops, and offices — are looking for people who can apply AI tools and automation to save time, reduce errors, and grow revenue. This guide explains what these roles involve, which skills matter, and how you can start building a career in this space.</p>
      <p>You do not need to be a professional coder to begin. Many AI and automation tasks are about choosing the right tools, structuring a process, and using them correctly. That said, a little technical knowledge helps you go further.</p>

      <h2>What Is AI and Automation, Simply?</h2>
      <p><strong>Artificial intelligence (AI)</strong> is software that can perform tasks that normally need human thinking, such as understanding language, recognizing patterns, or generating content. <strong>Automation</strong> means making a process run with less manual effort — for example, automatically sending a reply, moving data between sheets, or posting on a schedule.</p>
      <p>When combined, AI and automation can handle repetitive workflows: a customer message gets classified, a summary is generated, or a report is assembled automatically. The human then focuses on judgment, relationships, and decisions that need a person.</p>

      <h2>Why Nepali Businesses Care</h2>
      <p>Small and medium businesses often do many manual tasks: replying to messages, entering data, creating invoices, preparing reports, and managing social media. Automating parts of this work can save hours and reduce mistakes. It also lets a small team do more with the same people.</p>
      <p>For students, this creates new kinds of jobs and freelance work. Employers and clients increasingly value people who can set up and maintain these workflows, not just people who can write code from scratch.</p>

      <h2>Career Paths in AI & Automation</h2>
      <ul>
        <li><strong>AI Automation Specialist:</strong> Sets up tools and workflows that automate routine business processes.</li>
        <li><strong>Chatbot Developer:</strong> Builds and configures chatbots for websites, messaging apps, and customer support.</li>
        <li><strong>Workflow Automation Consultant:</strong> Identifies repetitive tasks and designs automated solutions for a business.</li>
        <li><strong>Digital Transformation Lead:</strong> Helps a team adopt digital tools and improve how work is organized.</li>
        <li><strong>AI Productivity Assistant (freelance/role):</strong> Helps individuals and teams use AI tools efficiently for writing, research, and data tasks.</li>
      </ul>

      <h2>Skills That Matter</h2>
      <ul>
        <li><strong>Logical thinking:</strong> Breaking a problem into clear steps is the core of automation.</li>
        <li><strong>Tool literacy:</strong> Familiarity with popular AI and no-code/low-code automation platforms.</li>
        <li><strong>Data basics:</strong> Understanding spreadsheets, simple data handling, and how data flows between systems.</li>
        <li><strong>Communication:</strong> Explaining what a workflow does and why it saves time to non-technical people.</li>
        <li><strong>Basic scripting (helpful):</strong> Light Python or similar can unlock more advanced automation.</li>
      </ul>

      <h2>Do You Need to Code?</h2>
      <p>Not always. Many automation and AI-tool tasks can be done with visual, no-code or low-code builders. However, knowing some programming makes you more flexible, especially when a task needs custom logic or integration. A good approach is to start with tool-based automation and add simple coding as you grow.</p>

      <h2>How UNVR TECH Helps</h2>
      <p>Our <strong>AI Tools &amp; Productivity Mastery</strong> course is designed for non-IT professionals who want to work smarter. It focuses on practical AI tools and productivity workflows you can apply immediately in your job or business. If you want to go deeper into building automated systems, our <strong>Applied AI &amp; Automation Engineering</strong> course covers workflow automation, integrations, and AI-powered applications.</p>

      <h2>Common Questions</h2>
      <h3>Is AI only for tech people?</h3>
      <p>No. Many AI tools are designed for general users. Knowing how to choose the right tool and apply it to a real task is often the first and most valuable skill.</p>

      <h3>Can this lead to freelance work?</h3>
      <p>Yes, many people offer automation and AI-assisted services to small businesses. Starting with simple, repeatable tasks and documenting your workflow helps you build trust and repeat business.</p>

      <h3>How long does it take to get useful?</h3>
      <p>You can become productive with common tools relatively quickly, but real expertise comes from practicing on actual workflows. A structured course plus hands-on projects accelerates this.</p>

      <h2>Ready to Future-Proof Your Career?</h2>
      <p>Contact UNVR TECH on WhatsApp at <strong>9856075934</strong> to discuss the right course for your goals, schedule, and budget.</p>
    `,
  },
  'full-stack-web-development-roadmap': {
    slug: 'full-stack-web-development-roadmap',
    title: 'Full-Stack Web Development Roadmap 2027',
    date: 'Dec 10, 2026',
    datePublished: '2026-12-10T09:00:00Z',
    readTime: '10 min read',
    category: 'Web Development',
    author: 'UNVR TECH Team',
    image: '/image/image.avif',
    metaDescription:
      'A practical full-stack web development roadmap for 2027: frontend, backend, databases, deployment, and how to build a portfolio as a beginner.',
    keywords: ['full stack roadmap 2027', 'learn web development Nepal', 'frontend backend roadmap', 'React Next.js beginner', 'become full stack developer'],
    content: `
      <p>Full-stack development means you can build a complete web application from the user interface (frontend) to the server and database (backend). It is one of the most practical tech skills because you can create something people actually use. This roadmap outlines a realistic path for 2027, assuming you are starting with little or no experience.</p>
      <p>The goal is not to learn everything at once. It is to build a foundation, then a backend, then learn to deploy and ship a real project.</p>

      <h2>What "Full-Stack" Actually Means</h2>
      <p>The <strong>frontend</strong> is what users see and interact with: pages, buttons, forms, and layout. The <strong>backend</strong> handles logic, data, and security on a server. A <strong>database</strong> stores information such as users, orders, or posts. A full-stack developer works across all three.</p>

      <h2>Phase 1: Frontend Foundations (Months 1–2)</h2>
      <ul>
        <li><strong>HTML5 and CSS3:</strong> Structure content and style it. Learn the box model, flexbox, and grid.</li>
        <li><strong>Modern JavaScript (ES6+):</strong> Variables, functions, arrays, objects, events, and asynchronous basics.</li>
        <li><strong>Responsive design:</strong> Build layouts that work on phones, tablets, and desktops.</li>
        <li><strong>A framework:</strong> Learn React or Next.js basics for building interactive interfaces efficiently.</li>
      </ul>
      <p>Practice by recreating simple pages and building small interactive apps such as a to-do list or a calculator.</p>

      <h2>Phase 2: Backend &amp; Database (Months 3–4)</h2>
      <ul>
        <li><strong>A server runtime:</strong> Node.js (JavaScript) or Python with FastAPI are common starting points.</li>
        <li><strong>Databases:</strong> Learn PostgreSQL basics and how to design simple tables and relationships.</li>
        <li><strong>REST APIs:</strong> Understand how the frontend and backend communicate.</li>
        <li><strong>Authentication:</strong> Learn how users sign up, log in, and stay securely identified.</li>
      </ul>
      <p>Build a simple API and connect it to a frontend. Even a small CRUD app (create, read, update, delete) teaches a lot.</p>

      <h2>Phase 3: Deploy &amp; Ship (Months 5–6)</h2>
      <ul>
        <li><strong>Version control:</strong> Learn Git and GitHub to track changes and collaborate.</li>
        <li><strong>Deployment:</strong> Put your project online using a platform such as Vercel or a server you understand.</li>
        <li><strong>A portfolio project:</strong> Build something complete and deploy it, with a clear description of what it does.</li>
        <li><strong>Basics of security and performance:</strong> Understand common risks and how to keep simple apps safe and fast.</li>
      </ul>

      <h2>Build a Portfolio, Not Just Certificates</h2>
      <p>Hiring and clients often care more about what you can build than how many courses you finished. Aim for 2–3 polished projects. Each should explain the problem, what you built, and how to use it. A deployed link is powerful evidence.</p>

      <h2>Common Beginner Mistakes to Avoid</h2>
      <ul>
        <li>Chasing too many tools at once instead of mastering a stack.</li>
        <li>Watching tutorials without building your own projects.</li>
        <li>Skipping fundamentals and jumping to advanced features.</li>
        <li>Never deploying, so you never experience real-world issues.</li>
      </ul>

      <h2>How UNVR TECH's Course Fits</h2>
      <p>Our <strong>AI-Assisted Full-Stack Development</strong> course is a 4-month program covering Next.js, FastAPI, and PostgreSQL, with the goal of shipping a deployed application. AI assistance is used to speed up learning and building, while you still practice core concepts.</p>

      <h2>Common Questions</h2>
      <h3>Do I need to master math?</h3>
      <p>No advanced math is required for typical web development. Logical thinking and problem-solving are what matter most.</p>

      <h3>How long until I can build something?</h3>
      <p>You can build simple things early, but a reliable full-stack project usually takes several months of consistent practice and structured learning.</p>

      <h3>Is AI-assisted learning cheating?</h3>
      <p>No, if you understand what the AI produces. Use AI to explain, speed up, and explore — but verify, practice, and be able to build the same thing yourself.</p>

      <h2>Ready to Start?</h2>
      <p>Message UNVR TECH on WhatsApp at <strong>9856075934</strong> for batch details, fees, and current offers for the full-stack course.</p>
    `,
  },
  'data-analytics-business-intelligence-nepal': {
    slug: 'data-analytics-business-intelligence-nepal',
    title: 'Data Analytics & Business Intelligence for Nepal Businesses',
    date: 'Dec 5, 2026',
    datePublished: '2026-12-05T09:00:00Z',
    readTime: '8 min read',
    category: 'Data Analytics',
    author: 'UNVR TECH Team',
    image: '/image/image.avif',
    metaDescription:
      'How data analytics and business intelligence help Nepali businesses, the tools involved (Excel, SQL, Python, Power BI), and what a practical course covers.',
    keywords: ['data analytics Nepal', 'business intelligence Pokhara', 'Excel SQL Python Power BI', 'data-driven decisions Nepal', 'analytics course'],
    content: `
      <p>Data is often called the new oil, but data only creates value when someone can understand it and act on it. Many Nepali businesses — hotels in Lakeside, shops in New Road, restaurants, and service companies — generate useful data every day: sales, customer inquiries, expenses, and inventory. Without analysis, that data stays unused. This guide explains what data analytics and business intelligence are and how they can help a business make better decisions.</p>

      <h2>What Is Data Analytics and Business Intelligence?</h2>
      <p><strong>Data analytics</strong> is the process of examining data to find patterns, trends, and insights that support decisions. <strong>Business intelligence (BI)</strong> is about turning data into readable reports and dashboards that people can act on. Together, they help answer questions like: Which products sell best? When do customers arrive? Where are we losing money?</p>

      <h2>Why Nepali Businesses Need This</h2>
      <ul>
        <li><strong>Better decisions:</strong> Use evidence instead of guesswork when setting prices, staffing, or stock.</li>
        <li><strong>Find opportunities:</strong> Spot which products, services, or customer groups are growing.</li>
        <li><strong>Reduce waste:</strong> Identify costs and inefficiencies that can be improved.</li>
        <li><strong>Report clearly:</strong> Share simple, readable summaries with owners, managers, or partners.</li>
      </ul>

      <h2>The Core Tools</h2>
      <ul>
        <li><strong>Excel:</strong> The everyday tool for tables, calculations, charts, and quick analysis. Widely used and easy to start.</li>
        <li><strong>SQL:</strong> A language for asking questions of a database, such as "total sales by month." Essential for working with larger data.</li>
        <li><strong>Python:</strong> A flexible programming language for more advanced analysis, automation, and cleaning data.</li>
        <li><strong>Power BI:</strong> A tool for building interactive dashboards and reports that make data easy to read.</li>
      </ul>

      <h2>What You'll Build</h2>
      <ul>
        <li><strong>Revenue dashboards:</strong> Visual summaries of sales, trends, and performance.</li>
        <li><strong>Automated business reports:</strong> Reports generated with less manual work.</li>
        <li><strong>Sales forecasting models:</strong> Simple projections to help plan.</li>
        <li><strong>Customer analytics:</strong> Insights into customer behavior and preferences.</li>
      </ul>

      <h2>Real Business Use Cases</h2>
      <p>A hotel might analyze booking patterns to adjust staffing and offers. A shop might study which products repeat and plan inventory. A service business might track inquiry sources to see where customers come from. The same skills apply across many industries.</p>

      <h2>How the Course Is Structured</h2>
      <p>Our <strong>Data Analytics &amp; Business Intelligence</strong> course runs about 2.5 months and teaches Excel, SQL, Python, and Power BI through real Nepal business case studies. It is available in-person in Pokhara or live online. The focus is practical: you learn by analyzing data and building reports you can actually use.</p>

      <h2>Common Questions</h2>
      <h3>Do I need to be good at math?</h3>
      <p>Basic comfort with numbers and logic is enough to start. Advanced statistics can come later if your role needs it.</p>

      <h3>Is this useful for small businesses?</h3>
      <p>Yes. Small businesses often benefit greatly because simple analysis can reveal clear opportunities and costs without expensive systems.</p>

      <h3>Can I learn this without a tech background?</h3>
      <p>Yes. The course is designed to be practical and approachable, building skills step by step.</p>

      <h2>Enroll or Ask a Question</h2>
      <p>WhatsApp <strong>9856075934</strong> to enroll or ask about batch timings, fees, and current offers.</p>
    `,
  },
  'cybersecurity-fundamentals-students': {
    slug: 'cybersecurity-fundamentals-students',
    title: 'Cybersecurity Fundamentals Every Student Should Know',
    date: 'Nov 28, 2026',
    datePublished: '2026-11-28T09:00:00Z',
    readTime: '7 min read',
    category: 'Cybersecurity',
    author: 'UNVR TECH Team',
    image: '/image/image.avif',
    metaDescription:
      'Cybersecurity basics every student should know: password security, 2FA, phishing, safe Wi-Fi, and simple web security habits — plus a practical course path.',
    keywords: ['cybersecurity for students', 'phishing awareness', 'password security 2FA', 'network basics', 'cyber safety Nepal'],
    content: `
      <p>Cybersecurity is not just for IT professionals. Every student who uses email, social media, online banking, or school platforms should understand the basics to protect their data, accounts, and future career. A few good habits prevent most common problems, and knowing how threats work helps you respond correctly.</p>

      <h2>Why Students Should Care</h2>
      <p>Students hold valuable data: personal documents, academic records, payment details, and social accounts. A compromised account can lead to lost data, unwanted messages sent to contacts, or financial loss. Learning basics early builds habits that last and makes you safer online every day.</p>

      <h2>Common Threats</h2>
      <ul>
        <li><strong>Phishing:</strong> Fake messages or sites that trick you into giving passwords or payment details.</li>
        <li><strong>Malware:</strong> Harmful software that can damage devices or steal data.</li>
        <li><strong>Weak or reused passwords:</strong> Make it easier for attackers to access multiple accounts.</li>
        <li><strong>Unsafe networks:</strong> Public or poorly configured Wi-Fi can increase risk.</li>
        <li><strong>Social engineering:</strong> Manipulating you into sharing information or taking an action.</li>
      </ul>

      <h2>Password Security and 2FA</h2>
      <ul>
        <li>Use long, unique passwords for each account. A password manager helps you keep track.</li>
        <li>Turn on two-factor authentication (2FA) wherever possible. It adds a second check beyond your password.</li>
        <li>Never share passwords or one-time codes with anyone, even someone claiming to be support.</li>
      </ul>

      <h2>Safe Wi-Fi and Network Basics</h2>
      <ul>
        <li>Avoid sensitive tasks on unfamiliar public Wi-Fi when possible, and prefer trusted networks.</li>
        <li>Keep devices and apps updated so security fixes are applied.</li>
        <li>Lock your devices and use screen locks.</li>
        <li>Understand the basics of secure connection settings and why they matter.</li>
      </ul>

      <h2>Basic Web Security Concepts</h2>
      <p>You do not need to be an expert to understand the ideas: websites use encryption (HTTPS) to protect data in transit, and some sites are less secure than others. Recognizing suspicious links and verifying sources is a practical habit. Our course also covers practical web security assessment labs in a controlled, educational way.</p>

      <h2>What the Course Covers</h2>
      <p>Our <strong>Cybersecurity &amp; Network Fundamentals</strong> course (4 months) covers Linux administration, secure office networking, and practical web security labs. It builds a foundation for safer practices and further study in security.</p>

      <h2>Common Questions</h2>
      <h3>Is cybersecurity only for IT careers?</h3>
      <p>No. These habits protect everyone, and basic knowledge is useful in almost every job that uses digital systems.</p>

      <h3>How long until I understand the basics?</h3>
      <p>Foundational habits can be learned quickly, while deeper skills take practice and structured study. A course helps you build systematically.</p>

      <h3>Is it safe to learn about attacks?</h3>
      <p>Yes, when done in educational, controlled environments. The goal is defense and awareness, not harming systems.</p>

      <h2>Protect Yourself — and Ask Us</h2>
      <p>For batch timings, fees, and current offers, WhatsApp UNVR TECH at <strong>9856075934</strong>.</p>
    `,
  },
};

export function generateStaticParams() {
  return Object.keys(BLOG_POSTS).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = BLOG_POSTS[slug];
  if (!post) {
    return { title: 'Post Not Found | UNVR TECH Blog' };
  }
  const url = `https://unvrit.com/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.metaDescription,
    keywords: post.keywords,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      title: `${post.title} | UNVR TECH`,
      description: post.metaDescription,
      url,
      siteName: 'UNVR TECH',
      images: [{ url: post.image, width: 1200, height: 630, alt: post.title }],
      publishedTime: post.datePublished,
      authors: [{ name: post.author }],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.metaDescription,
      images: [post.image],
    },
    robots: { index: true, follow: true },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = BLOG_POSTS[slug];

  const jsonLd = post
    ? {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: post.title,
        description: post.metaDescription,
        image: `https://unvrit.com${post.image}`,
        datePublished: post.datePublished,
        author: { '@type': 'Organization', name: post.author },
        publisher: { '@type': 'Organization', name: 'UNVR TECH', url: 'https://unvrit.com/' },
        mainEntityOfPage: { '@type': 'WebPage', '@id': `https://unvrit.com/blog/${post.slug}` },
      }
    : {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Post Not Found',
      };

  return (
    <>
      <Header />
      <section className="blog">
        <div className="section-inner blog-inner">
          {post ? (
            <>
              <div className="blog-post-header">
                <div className="blog-post-badge">
                  <span className="badge-dot" style={{ background: '#00bf63' }} />
                  <span>{post.category}</span>
                </div>
                <h1>{post.title}</h1>
                <div className="blog-post-meta">
                  <span>{post.author}</span>
                  <span>·</span>
                  <span>{post.date}</span>
                  <span>·</span>
                  <span>{post.readTime}</span>
                </div>
              </div>

              <article className="blog-post-content" dangerouslySetInnerHTML={{ __html: post.content }} />

              <div className="blog-post-actions">
                <Link href="/blog" className="btn outline">
                  ← Back to Blog
                </Link>
                <a
                  href={`https://wa.me/9779856075934?text=Hi UNVR TECH, I read your blog post "${post.title}" and want more details.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn whatsapp"
                >
                  <i className="fab fa-whatsapp" aria-hidden="true" /> Ask on WhatsApp
                </a>
              </div>
            </>
          ) : (
            <div className="blog-header">
              <h1>Post Not Found</h1>
              <p>The blog post you're looking for doesn't exist.</p>
              <Link href="/blog" className="btn primary">
                ← Back to Blog
              </Link>
            </div>
          )}
        </div>
      </section>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
