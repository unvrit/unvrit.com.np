-- UNVR TECH Supabase Database Migration (with Scalable Upload Support)
-- Run this in Supabase SQL Editor

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Profiles table (extends auth.users via trigger)
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text,
  avatar_url text,
  phone text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Courses table
create table public.courses (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  slug text unique not null,
  description text,
  duration_months numeric(5,2),
  duration_text text, -- full display string e.g. "2 Months (+ 15–30 Days Free Internship)"
  category text,
  mode text, -- 'Physical', 'Hybrid', etc.
  price_cents int default 0,
  curriculum jsonb, -- array of module titles
  level text check (level in ('beginner', 'intermediate', 'advanced')) default 'beginner',
  thumbnail_url text,
  is_published boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Enrollments table
create table public.enrollments (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade,
  course_id uuid references public.courses on delete cascade,
  status text check (status in ('pending', 'active', 'completed', 'cancelled')) default 'pending',
  enrolled_at timestamptz default now(),
  completed_at timestamptz,
  unique(user_id, course_id)
);

-- Contact/Lead submissions
create table public.leads (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  email text not null,
  message text,
  course_interest uuid references public.courses,
  source text, -- 'contact_form', 'newsletter', 'course_page'
  created_at timestamptz default now()
);

-- Newsletter subscribers
create table public.subscribers (
  id uuid default gen_random_uuid() primary key,
  email text unique not null,
  name text,
  confirmed boolean default false,
  subscribed_at timestamptz default now()
);

-- Uploads table: tracks every file uploaded to Supabase Storage
-- Scalable: separates storage metadata from business tables, supports audit, cleanup, and per-user quotas
create table public.uploads (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete set null,
  bucket text not null,
  storage_path text not null,
  file_name text not null,
  file_size bigint not null,
  mime_type text not null,
  width int,
  height int,
  duration_seconds int, -- for audio/video
  public_url text,
  signed_url text,
  signed_url_expires_at timestamptz,
  reference_type text, -- 'avatar', 'course-thumbnail', 'document', 'other'
  reference_id uuid, -- polymorphic reference to profiles/courses/etc.
  metadata jsonb default '{}'::jsonb,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Indexes for upload scalability
create index if not exists idx_uploads_user_id on public.uploads(user_id);
create index if not exists idx_uploads_bucket on public.uploads(bucket);
create index if not exists idx_uploads_reference on public.uploads(reference_type, reference_id);
create index if not exists idx_uploads_created_at on public.uploads(created_at);
create index if not exists idx_uploads_storage_path on public.uploads(bucket, storage_path);

-- Enable Row Level Security on all tables
alter table public.profiles enable row level security;
alter table public.courses enable row level security;
alter table public.enrollments enable row level security;
alter table public.leads enable row level security;
alter table public.subscribers enable row level security;
alter table public.uploads enable row level security;

-- RLS Policies for profiles
create policy "Users can view own profile" on public.profiles
  for select using (auth.uid() = id);

create policy "Users can update own profile" on public.profiles
  for update using (auth.uid() = id);

create policy "Users can insert own profile" on public.profiles
  for insert with check (auth.uid() = id);

-- RLS Policies for courses (public read for published courses)
create policy "Published courses are publicly readable" on public.courses
  for select using (is_published = true);

-- RLS Policies for enrollments
create policy "Users can view own enrollments" on public.enrollments
  for select using (auth.uid() = user_id);

create policy "Users can create own enrollments" on public.enrollments
  for insert with check (auth.uid() = user_id);

create policy "Users can update own enrollments" on public.enrollments
  for update using (auth.uid() = user_id);

-- RLS Policies for leads
create policy "Anyone can submit leads" on public.leads
  for insert with check (true);

create policy "Authenticated users can view leads" on public.leads
  for select using (auth.role() = 'authenticated');

-- RLS Policies for subscribers
create policy "Anyone can subscribe" on public.subscribers
  for insert with check (true);

create policy "Authenticated users can view subscribers" on public.subscribers
  for select using (auth.role() = 'authenticated');

-- RLS Policies for uploads
-- Users can view their own uploads
create policy "Users can view own uploads" on public.uploads
  for select using (auth.uid() = user_id);

-- Users can insert their own uploads
create policy "Users can insert own uploads" on public.uploads
  for insert with check (auth.uid() = user_id);

-- Users can update their own uploads
create policy "Users can update own uploads" on public.uploads
  for update using (auth.uid() = user_id);

-- Users can delete their own uploads
create policy "Users can delete own uploads" on public.uploads
  for delete using (auth.uid() = user_id);

-- Public read for avatars and course thumbnails (public buckets)
create policy "Public read for avatar uploads" on public.uploads
  for select using (bucket = 'avatars' and reference_type = 'avatar');

create policy "Public read for course thumbnails" on public.uploads
  for select using (bucket = 'course-thumbnails' and reference_type = 'course-thumbnail');

-- Trigger to auto-create profile on user signup
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name, avatar_url)
  values (new.id, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'avatar_url');
  return new;
end $$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Function to update updated_at timestamp
create or replace function public.handle_updated_at()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  new.updated_at = now();
  return new;
end $$;

create trigger profiles_updated_at
  before update on public.profiles
  for each row execute procedure public.handle_updated_at();

create trigger courses_updated_at
  before update on public.courses
  for each row execute procedure public.handle_updated_at();

create trigger uploads_updated_at
  before update on public.uploads
  for each row execute procedure public.handle_updated_at();

-- Seed initial course data (2026-2030 forward-looking tracks)
insert into public.courses (title, slug, description, duration_months, price_cents, curriculum, level, thumbnail_url, is_published) values
  ('Full Stack Development', 'full-stack-development', 'Covers frontend and backend development with HTML, CSS, JavaScript, React, and Node.js.', 6, 0, '["HTML & CSS Basics", "JavaScript Mastery", "React & Node.js", "Database Management", "Project Deployment"]', 'intermediate', null, true),
  ('UI/UX Design', 'ui-ux-design', 'Learn user-centered design with Figma, Adobe XD, and web accessibility standards.', 4, 0, '["User Research", "Wireframing & Prototyping", "Visual Design", "User Testing", "Portfolio Creation"]', 'beginner', null, true),
  ('Digital Marketing', 'digital-marketing', 'Master social media marketing, SEO, content creation, and Google Analytics.', 3, 0, '["SEO Fundamentals", "Social Media Strategy", "Content Marketing", "Google Analytics", "Ad Campaign Management"]', 'beginner', null, true),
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

-- 12-course catalog upsert (adds/updates with Category, Mode, full duration text).
-- Uses ON CONFLICT (slug) DO UPDATE so existing rows are refreshed, not duplicated.
alter table public.courses
  add column if not exists duration_text text,
  add column if not exists category text,
  add column if not exists mode text;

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

-- Indexes for query performance
create index if not exists idx_courses_is_published on public.courses(is_published);
create index if not exists idx_courses_slug on public.courses(slug);
create index if not exists idx_enrollments_user_id on public.enrollments(user_id);
create index if not exists idx_enrollments_course_id on public.enrollments(course_id);
create index if not exists idx_enrollments_status on public.enrollments(status);
create index if not exists idx_leads_email on public.leads(email);
create index if not exists idx_leads_created_at on public.leads(created_at);
create index if not exists idx_subscribers_email on public.subscribers(email);

-- updated_at triggers for remaining tables
create trigger enrollments_updated_at
  before update on public.enrollments
  for each row execute procedure public.handle_updated_at();

create trigger leads_updated_at
  before update on public.leads
  for each row execute procedure public.handle_updated_at();

create trigger subscribers_updated_at
  before update on public.subscribers
  for each row execute procedure public.handle_updated_at();
