-- UNVR TECH Supabase Database Migration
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
  duration_months int,
  price_cents int default 0,
  curriculum jsonb, -- array of module titles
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

-- Enable Row Level Security on all tables
alter table public.profiles enable row level security;
alter table public.courses enable row level security;
alter table public.enrollments enable row level security;
alter table public.leads enable row level security;
alter table public.subscribers enable row level security;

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

-- RLS Policies for leads (anyone can insert, authenticated users can view)
create policy "Anyone can submit leads" on public.leads
  for insert with check (true);

create policy "Authenticated users can view leads" on public.leads
  for select using (auth.role() = 'authenticated');

-- RLS Policies for subscribers (anyone can insert, authenticated users can view)
create policy "Anyone can subscribe" on public.subscribers
  for insert with check (true);

create policy "Authenticated users can view subscribers" on public.subscribers
  for select using (auth.role() = 'authenticated');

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

-- Seed initial course data
insert into public.courses (title, slug, description, duration_months, price_cents, curriculum, thumbnail_url, is_published) values
  ('Full Stack Development', 'full-stack-development', 'Covers frontend and backend development with HTML, CSS, JavaScript, React, and Node.js.', 6, 0, '["HTML & CSS Basics", "JavaScript Mastery", "React & Node.js", "Database Management", "Project Deployment"]', null, true),
  ('UI/UX Design', 'ui-ux-design', 'Learn user-centered design with Figma, Adobe XD, and web accessibility standards.', 4, 0, '["User Research", "Wireframing & Prototyping", "Visual Design", "User Testing", "Portfolio Creation"]', null, true),
  ('Digital Marketing', 'digital-marketing', 'Master social media marketing, SEO, content creation, and Google Analytics.', 3, 0, '["SEO Fundamentals", "Social Media Strategy", "Content Marketing", "Google Analytics", "Ad Campaign Management"]', null, true);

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
