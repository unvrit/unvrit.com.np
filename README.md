# UNVR TECH — Website

A responsive, production-ready marketing website for **UNVR TECH**, a technology training center in Pokhara, Nepal. Built with **Next.js 15 (App Router)** + **React 18**, backed by **Supabase** (Postgres, Auth, Storage).

It showcases courses, handles contact/newsletter forms, supports user accounts (sign up / login / password reset / OAuth), and is hardened for production (security headers, SEO, XSS protection, retry logic, rate limiting, offline detection).

---

## Tech stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 15 (App Router), React 18, TypeScript |
| Styling | CSS (ported from original styles.css) |
| Backend / BaaS | Supabase (Postgres, Auth, Storage) |
| Icons | Font Awesome 6.4.0 (CDN) |
| Hosting | Vercel (vercel.json included) |
| Deployment | `next build` → static export / Vercel |

---

## Project structure

```
app/
  layout.tsx        # Root layout + metadata (SEO, OG tags)
  globals.css       # All styles (ported from styles.css)
  page.tsx          # Home page: hero, about, courses, why-us, testimonials, contact, footer
  account/page.tsx  # Auth: login, signup, forgot password, profile, OAuth
lib/
  supabase-browser.ts  # Supabase client factory (env-validated)
public/
  image/            # Course/hero images
  robots.txt        # SEO
  sitemap.xml       # SEO
vercel.json         # Security headers, caching, redirects (Vercel)
supabase-migration.sql   # Database schema (tables, RLS, triggers, seed data)
add-courses-2026-2030.sql # Additional course catalog (run in Supabase SQL Editor)
.env.example        # Environment variable template
```

---

## 1. Local setup

```bash
# Install dependencies
npm install

# Copy env template and fill in your Supabase credentials
cp .env.example .env.local

# Run dev server
npm run dev
# → http://localhost:3000
```

### Required environment variables (`.env.local`)

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Get these from Supabase → Settings → API.

---

## 2. Database setup

Run these in **Supabase Dashboard → SQL Editor**:

1. `supabase-migration.sql` — creates tables, RLS policies, triggers, seed courses
2. `add-courses-2026-2030.sql` — adds level/category/mode columns + 12-course catalog

Then in **Supabase → Authentication → Settings**:
- **Site URL**: `https://your-domain.com`
- **Redirect URLs**: `https://your-domain.com/account`, `http://localhost:3000/account`
- Enable Email/Password, Google, GitHub providers as needed

---

## 3. Scripts

| Script | Purpose |
|--------|---------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

---

## 4. Deploy (Vercel)

1. Push to GitHub
2. Import project in Vercel
3. Add env vars: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_SITE_URL`
4. Deploy

`vercel.json` already configures security headers (CSP, HSTS, X-Frame-Options), immutable asset caching, and `/apply` → `/account` redirect.

---

## 5. Post-deployment

1. Update Supabase **Site URL** and **Redirect URLs** with your production domain
2. Test all auth flows on production
3. Set up custom domain if needed
