-- Add 2026-2030 forward-looking courses + level filter to an EXISTING UNVR TECH project.
-- Run in Supabase Dashboard > SQL Editor (or via CLI). Safe to re-run.

-- 1) Add the `level` column if it is not present yet (for the search/filter tab)
alter table public.courses
  add column if not exists level text check (level in ('beginner', 'intermediate', 'advanced')) default 'beginner';

-- 2) Update existing seed courses with levels
update public.courses set level = 'intermediate' where slug = 'full-stack-development';
update public.courses set level = 'beginner' where slug = 'ui-ux-design';
update public.courses set level = 'beginner' where slug = 'digital-marketing';

-- 3) Ensure catalog columns exist (Category, Mode, full duration text)
alter table public.courses
  add column if not exists duration_text text,
  add column if not exists category text,
  add column if not exists mode text;

-- 4) Upsert the 12-course catalog (adds new, refreshes existing, never duplicates)
insert into public.courses (title, slug, description, duration_months, duration_text, category, mode, curriculum, level, is_published) values
  ('Web Development', 'web-development', 'Learn to build modern, responsive websites from scratch using HTML, CSS, Bootstrap, JavaScript, GitHub, and AI development tools. Includes real-world projects and internship placement.', 2, '2 Months (+ 15–30 Days Free Internship)', 'Programming & Development', 'Hybrid', '["HTML & CSS", "Bootstrap", "JavaScript Basics", "GitHub & Version Control", "AI Dev Tools", "Real-World Project", "Internship Placement"]', 'beginner', true),
  ('Python Fundamentals', 'python-fundamentals', 'Master core Python programming, data structures, control flow, and Object-Oriented Programming (OOP) through practical, hands-on coding exercises.', 1.5, '1.5 Months', 'Programming & Development', 'Physical / Hybrid', '["Python Syntax", "Data Types & Variables", "Control Flow", "Data Structures", "Functions", "OOP", "Hands-On Exercises"]', 'beginner', true),
  ('Mobile App Development', 'mobile-app-development', 'Gain end-to-end skills in designing, building, testing, and deploying functional mobile applications for modern platforms.', 2, '2 Months', 'Programming & Development', 'Physical / Hybrid', '["Mobile Fundamentals", "Cross-Platform Frameworks", "State & Navigation", "APIs & Offline Data", "Testing & App Store Deployment"]', 'intermediate', true),
  ('Full-Stack Web Development (MERN)', 'full-stack-web-development-mern', 'Build dynamic, scalable web applications end-to-end using MongoDB, Express.js, React, and Node.js, complete with REST API integration and live deployment.', 3, '3 Months (+ 1 Month Internship)', 'Modern Software Engineering', 'Hybrid', '["MongoDB", "Express.js", "React", "Node.js", "REST APIs", "Live Deployment"]', 'advanced', true),
  ('Generative AI & Prompt Engineering', 'generative-ai', 'Master modern AI workflows, prompt engineering, LLM integration, and AI-powered productivity tools to automate tasks and build smart digital solutions.', 1.5, '1.5 Months', 'Artificial Intelligence & Automation', 'Hybrid', '["LLM Fundamentals", "Prompt Engineering", "LLM Integration", "AI Productivity Tools", "Automating Tasks"]', 'intermediate', true),
  ('Data Science & Machine Learning', 'data-science-analytics', 'Learn data analysis, visualization, statistical modeling, and machine learning algorithms using Python to turn raw data into actionable business insights.', 2.5, '2.5 Months', 'Artificial Intelligence & Data', 'Physical / Hybrid', '["Data Analysis", "Visualization", "Statistical Modeling", "Machine Learning Algorithms", "Python for Insights"]', 'intermediate', true),
  ('Cybersecurity & Ethical Hacking', 'cybersecurity-ethical-hacking', 'Understand network security, vulnerability assessment, penetration testing, and ethical hacking practices to protect modern web apps and digital infrastructure.', 2, '2 Months', 'Security & Networking', 'Physical / Hybrid', '["Network Security", "Vulnerability Assessment", "Penetration Testing", "Ethical Hacking", "Protecting Web Apps & Infrastructure"]', 'advanced', true),
  ('Cloud Computing & DevOps Essentials', 'cloud-devops', 'Learn cloud deployment, Linux fundamentals, Docker containerization, CI/CD pipelines, and server management for modern production environments.', 2, '2 Months', 'Modern Infrastructure', 'Hybrid', '["Linux Fundamentals", "Cloud Deployment", "Docker Containerization", "CI/CD Pipelines", "Server Management"]', 'advanced', true),
  ('UI/UX Design', 'ui-ux-design', 'Learn user research, wireframing, interactive prototyping, and modern interface design principles to create intuitive digital products.', 2, '2 Months (+ 15 Days Free Internship)', 'Design & Creative', 'Hybrid', '["User Research", "Wireframing", "Interactive Prototyping", "Interface Design Principles", "Intuitive Digital Products"]', 'beginner', true),
  ('Graphic Design', 'graphic-design', 'Develop professional visual communication skills covering brand identity, typography, layout design, and digital graphics using industry-standard tools.', 2, '2 Months (+ 15 Days Free Internship)', 'Design & Creative', 'Hybrid', '["Brand Identity", "Typography", "Layout Design", "Digital Graphics", "Industry-Standard Tools"]', 'beginner', true),
  ('Digital Marketing & Social Media', 'digital-marketing', 'Learn how to grow brands online through social media strategy, content creation, paid ad campaigns, and digital analytics.', 2, '2 Months (+ 15 Days Free Internship)', 'Marketing & Business', 'Hybrid', '["Social Media Strategy", "Content Creation", "Paid Ad Campaigns", "Digital Analytics", "Brand Growth Online"]', 'beginner', true),
  ('Basic Computer & IT Fundamentals', 'basic-computer-it-fundamentals', 'Build essential computer literacy, office productivity skills, and foundational IT knowledge designed for beginners and students.', 0, 'Flexible / Short-Term', 'Foundational IT', 'Physical', '["Computer Literacy", "Office Productivity", "Foundational IT Knowledge", "Beginner & Students"]', 'beginner', true)
on conflict (slug) do update set
  title = excluded.title,
  description = excluded.description,
  duration_months = excluded.duration_months,
  duration_text = excluded.duration_text,
  category = excluded.category,
  mode = excluded.mode,
  curriculum = excluded.curriculum,
  level = excluded.level,
  is_published = true;

-- 5) Insert additional 2026-2030 forward-looking courses (idempotent via ON CONFLICT on slug)
insert into public.courses (title, slug, description, duration_months, price_cents, curriculum, level, thumbnail_url, is_published) values
  ('Artificial Intelligence & Machine Learning', 'ai-machine-learning', 'Build real AI/ML products: Python, scikit-learn, neural networks, and deploy models.', 6, 0, '["Python for AI", "Data Preprocessing", "Classical ML", "Neural Networks & Deep Learning", "Model Deployment & MLOps"]', 'advanced', null, true),
  ('Generative AI & Prompt Engineering', 'generative-ai', 'Work effectively with LLMs, build AI-powered apps, RAG systems, and responsible AI practices.', 4, 0, '["LLM Fundamentals", "Prompt Engineering", "Embeddings & RAG", "Building AI Apps with APIs", "Responsible & Safe AI"]', 'intermediate', null, true),
  ('Data Science & Analytics', 'data-science-analytics', 'Analyze data, visualize insights, and make data-driven decisions with SQL, Python, and BI tools.', 5, 0, '["SQL & Data Modeling", "Python for Data", "Statistics & Probability", "Data Visualization", "Dashboards & Storytelling"]', 'intermediate', null, true),
  ('Cybersecurity & Ethical Hacking', 'cybersecurity-ethical-hacking', 'Learn defensive and offensive security: network, web, and cloud security with hands-on labs.', 6, 0, '["Security Fundamentals", "Networking & OS", "Web Application Security", "Ethical Hacking & Pen Testing", "Incident Response & Compliance"]', 'advanced', null, true),
  ('Cloud Computing & DevOps', 'cloud-devops', 'Master cloud platforms, containers, CI/CD, and Infrastructure as Code for reliable delivery.', 6, 0, '["Cloud Foundations (AWS/Azure/GCP)", "Docker & Kubernetes", "CI/CD Pipelines", "Infrastructure as Code (Terraform)", "Monitoring & SRE Practices"]', 'advanced', null, true),
  ('Mobile App Development', 'mobile-app-development', 'Build cross-platform iOS/Android apps with modern frameworks and publish to app stores.', 5, 0, '["Mobile Fundamentals", "Cross-Platform Frameworks", "State & Navigation", "APIs & Offline Data", "App Store Deployment"]', 'intermediate', null, true),
  ('Data Engineering', 'data-engineering', 'Design pipelines and data warehouses: ETL/ELT, streaming, and scalable data platforms.', 6, 0, '["Data Modeling", "ETL/ELT Pipelines", "Streaming & Kafka", "Data Warehousing", "Data Quality & Governance"]', 'advanced', null, true),
  ('Blockchain & Web3 Fundamentals', 'blockchain-web3', 'Understand blockchains, smart contracts, and build simple Web3 applications responsibly.', 4, 0, '["Blockchain Basics", "Smart Contracts", "Solidity Fundamentals", "Web3 Wallets & dApps", "Security & Compliance"]', 'beginner', null, true),
  ('IoT & Embedded Systems', 'iot-embedded-systems', 'Build connected devices: microcontrollers, sensors, and IoT cloud integrations.', 6, 0, '["Embedded C & Microcontrollers", "Sensors & Protocols", "Connectivity (BLE/WiFi/MQTT)", "IoT Cloud & Data", "Edge Computing Basics"]', 'intermediate', null, true),
  ('Quantum Computing Foundations', 'quantum-computing-foundations', 'Introductory concepts of quantum computing, qubits, and how it may complement classical systems by the late 2020s.', 4, 0, '["Quantum Mechanics Basics", "Qubits & Superposition", "Quantum Gates & Circuits", "Quantum Algorithms (Intro)", "Real-World Applications & Limits"]', 'beginner', null, true),
  ('Tech Career & Portfolio Bootcamp', 'tech-career-portfolio', 'Prepare for a tech career: resume, interviews, portfolios, and networking for 2026+ hiring.', 3, 0, '["Career Path Planning", "Resume & LinkedIn", "GitHub Portfolio", "Interview Prep & Coding Practice", "Freelance & Remote Work"]', 'beginner', null, true),
  ('Rust & Systems Programming', 'rust-systems-programming', 'Learn systems programming with Rust: memory safety, ownership, and building fast, reliable tools.', 6, 0, '["Rust Fundamentals", "Ownership & Borrowing", "Error Handling & Traits", "Concurrency", "Building CLI & Web Tools"]', 'advanced', null, true),
  ('Game Development with Unity', 'game-development-unity', 'Create 2D/3D games with Unity: C#, physics, UI, and publishing to multiple platforms.', 5, 0, '["Unity & C# Basics", "Game Mechanics & Physics", "UI/UX in Games", "Art & Animation Basics", "Build & Publish Games"]', 'intermediate', null, true),
  ('AR/VR & Immersive Experiences', 'ar-vr-immersive', 'Build augmented/virtual reality experiences with modern tools and understand the 2026+ hardware landscape.', 4, 0, '["AR/VR Fundamentals", "3D & Spatial Design", "Interaction & Input", "Building with Unity/WebXR", "Testing, Performance & Deployment"]', 'beginner', null, true),
  ('Product Management & Agile', 'product-management-agile', 'Learn to plan, prioritize, and ship products with agile/lean methods and user research.', 4, 0, '["Product Fundamentals", "User Research & Personas", "Agile/Scrum in Practice", "Roadmapping & Prioritization", "Metrics & Iteration"]', 'beginner', null, true)
on conflict (slug) do nothing;

-- Verify
select id, title, slug, duration_months, level, is_published
from public.courses
order by created_at;
