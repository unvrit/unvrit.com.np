# UNVR TECH - Supabase Migration & Scalability Plan

## Current State
- Static HTML/CSS/JS marketing site
- No backend, no database, no authentication
- Forms show alerts only
- Hosted on static hosting (implied)

## Target Architecture
```
Frontend (Vercel/Netlify) ←→ Supabase (PostgreSQL + Auth + Realtime + Edge Functions)
```

---

## Phase 1: Supabase Project Setup
- [ ] Create Supabase project
- [ ] Configure Auth providers: Email/Password, Google, GitHub, Magic Links
- [ ] Enable MFA (TOTP)
- [ ] Set up Row Level Security (RLS) policies
- [ ] Configure redirect URLs for Vercel/Netlify domains
- [ ] Set up custom SMTP for transactional emails

## Phase 2: Database Schema Design
```sql
-- Users (extends auth.users via trigger)
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text,
  avatar_url text,
  phone text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Courses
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

-- Enrollments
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
```

## Phase 3: Frontend Migration Strategy

### Option A: Progressive Enhancement (Recommended)
Keep current HTML/CSS, add Supabase client progressively:
1. Add `@supabase/supabase-js` via CDN or npm
2. Replace form `alert()` with actual Supabase calls
3. Add auth UI components
4. Migrate course data from `script.js` → Supabase + dynamic rendering

### Option B: Full SPA Rewrite
Use React/Vue/Svelte with Supabase - more work, better DX long-term

**Decision**: Start with Option A, plan Option B for v2.

## Phase 4: Feature Implementation

### Authentication
- [ ] Sign up page → `supabase.auth.signUp({email, password})`
- [ ] Login page → `supabase.auth.signInWithPassword({email, password})`
- [ ] OAuth buttons → `supabase.auth.signInWithOAuth({provider})`
- [ ] Magic link → `supabase.auth.signInWithOtp({email})`
- [ ] Password reset → `supabase.auth.resetPasswordForEmail(email)`
- [ ] MFA setup → `supabase.auth.mfa.enroll({factorType: 'totp'})`
- [ ] Protected routes via `supabase.auth.getSession()`
- [ ] User profile page → read/write `public.profiles`

### Courses (Public)
- [ ] Fetch published courses from Supabase
- [ ] Dynamic course cards (replace hardcoded `coursesData`)
- [ ] Course detail pages with curriculum
- [ ] SEO-friendly URLs (`/courses/[slug]`)

### Courses (Authenticated)
- [ ] "Enroll" button → insert into `enrollments`
- [ ] Student dashboard: my courses, progress
- [ ] Course content delivery (videos, materials) - use Supabase Storage

### Contact/Leads
- [ ] Contact form → insert into `leads`
- [ ] Newsletter form → insert into `subscribers` + send confirmation email
- [ ] Admin dashboard to view leads (v2)

## Phase 5: DevOps & Scaling

### CI/CD (GitHub Actions)
```yaml
# .github/workflows/deploy.yml
on: [push to main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
      - run: npm ci && npm run build
      - uses: amondnet/vercel-action@v25  # or netlify/actions
```

### Environment Variables
```env
# Vercel/Netlify
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
SUPABASE_SERVICE_ROLE_KEY=...  # server-only

# Supabase Dashboard
SITE_URL=https://your-domain.com
```

### Performance
- [ ] Enable Supabase CDN for assets
- [ ] Configure cache headers for static assets
- [ ] Add lazy loading for images
- [ ] Implement `preload` for critical resources
- [ ] Use Supabase Edge Functions for dynamic APIs

### Monitoring
- [ ] Supabase Logs + Metrics dashboard
- [ ] Vercel/Netlify Analytics
- [ ] Error tracking (Sentry free tier)

## Phase 6: Security Hardening
- [ ] RLS policies on all tables
- [ ] Rate limiting via Supabase Edge Functions
- [ ] CSP headers
- [ ] Input validation (Zod schemas)
- [ ] Secure password requirements
- [ ] Session management (short expiry, refresh tokens)

---

## Migration Order (Low Risk → High Risk)

| Priority | Task | Risk | Effort |
|----------|------|------|--------|
| 1 | Supabase project + Auth config | Low | 1hr |
| 2 | Database schema + RLS | Low | 2hr |
| 3 | Newsletter form → Supabase | Low | 30min |
| 4 | Contact form → Supabase | Low | 30min |
| 5 | Course data migration (read-only) | Medium | 2hr |
| 6 | Auth UI (signup/login/reset) | Medium | 4hr |
| 7 | Protected routes + profile | Medium | 2hr |
| 8 | Enrollment system | High | 4hr |
| 9 | Student dashboard | High | 4hr |
| 10 | CI/CD + monitoring | Low | 2hr |

---

## Open Questions for Implementation
1. **Course content delivery**: Videos hosted where? (Supabase Storage, Mux, Cloudflare Stream)
2. **Payments**: Need Stripe integration for paid courses?
3. **Admin panel**: Who manages courses? Separate admin users or role-based?
4. **Email templates**: Custom branding for auth emails?
5. **Domain**: Custom domain configured on Vercel/Netlify + Supabase?

---

## Recommended Next Steps
1. Create Supabase project
2. Run database migration SQL
3. Add Supabase client to `index.html` and `account.html`
4. Replace newsletter/contact forms first (quick wins)
5. Migrate course data to Supabase
6. Build auth flows on `account.html`
7. Set up Vercel/Netlify deployment