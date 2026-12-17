# UNVR TECH — Website

A responsive, static marketing website for **UNVR TECH**, a technology training center in Pokhara, Nepal. Built with plain HTML, CSS, and vanilla JavaScript, backed by **Supabase** (Postgres + Auth + Storage).

It showcases courses, handles contact/newsletter forms, supports user accounts (sign up / login / password reset / OAuth), and includes a scalable file-upload system (avatars, course thumbnails, documents).

---

## Tech stack

| Layer | Technology |
|-------|-----------|
| Frontend | Static HTML/CSS/Vanilla JS (no build step, no framework) |
| Backend / BaaS | Supabase (Postgres, Auth, Storage, Edge-ready) |
| Hosting | Vercel (or any static host) |
| Icons | Font Awesome 6.4.0 (CDN) |

---

## Prerequisites

- A modern browser (Chrome, Firefox, Edge, Safari)
- Node.js (only needed if you want to use a local static server or Supabase CLI)
- A Supabase project (free tier is fine)

---

## 1. Local setup

### Option A — VS Code Live Server (simplest)

1. Install the **Live Server** extension in VS Code.
2. Right-click `index.html` → **Open with Live Server**.
3. Open the URL it provides (e.g. `http://127.0.0.1:5500`).

> Use `http://localhost:3000` (not `127.0.0.1:5500`) if you plan to test OAuth redirects, since Supabase redirect URLs must match exactly.

### Option B — Python HTTP server

```bash
python3 -m http.server 3000
# Open http://localhost:3000
```

### Option C — Node static server

```bash
npx http-server -p 3000
# Open http://localhost:3000
```

### Configure Supabase credentials

1. Copy the example config to a local `config.js`:

   ```bash
   cp config.example.js config.js
   ```

2. Open `config.js` and fill in your Supabase project URL and anon/publishable key:

   ```js
   window.ENV = {
     SUPABASE_URL: 'https://YOUR-PROJECT-REF.supabase.co',
     SUPABASE_ANON_KEY: 'your-publishable-or-anon-key-here'
   };
   ```

3. `config.js` is gitignored — never commit real credentials.

> Alternative: set `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` in a `.env` file (see `.env.example`) if you later add a build step. The current static build reads `config.js`.

---

## 2. Set up your Supabase project

1. Create a project at [supabase.com](https://supabase.com) and note the **Project URL** and **Publishable/Anon key** (Settings → API).
2. Run the database schema. In the Supabase Dashboard → **SQL Editor**, run `supabase-migration.sql`. This creates tables, RLS policies, triggers, and seeds the initial courses.
3. (Optional) To add the extra 2026–2030 courses on an **existing** project, run `add-courses-2026-2030.sql`.

### Storage (for uploads)

1. In Supabase → **Storage**, create public buckets:
   - `avatars`
   - `course-thumbnails`
2. Add storage policies so authenticated users can upload and public users can read (see section 10 of `SUPABASE_SETUP.md`).
3. Add your domain to Storage CORS allowed origins.

### Authentication

1. Supabase → **Authentication → Settings**:
   - Set **Site URL** to your site URL.
   - Add **Redirect URLs** for `http://localhost:3000/account.html` and your production URL.
2. Enable providers: Email/Password (on by default), Google, GitHub (add OAuth credentials in each provider's console).

---

## 3. Run the app

Just open `index.html` (via one of the servers above) in a browser. The courses load from Supabase; forms submit to Supabase tables.

- `index.html` — marketing page, courses, contact/newsletter forms
- `account.html` — login, signup, forgot password, and (when logged in) a profile panel with avatar upload

---

## 4. Deploy to Vercel

1. Push the project to a GitHub repository.
2. Import the repo in [Vercel](https://vercel.com).
3. Add environment variables if your setup uses them (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`), or ensure `config.js` is present (note: `config.js` is gitignored, so for Vercel either commit a non-secret config or use the env vars + a build step).
4. Deploy. Vercel serves static files and applies the security/CSP headers from `vercel.json`.

For a purely static deploy (no build), you can also use Netlify, Cloudflare Pages, or any static host.

---

## 5. Adding courses

Courses are stored in the Supabase `courses` table and render automatically on the site.

- To bulk-add new courses, run `add-courses-2026-2030.sql` (uses `ON CONFLICT (slug) DO NOTHING`, safe to re-run).
- To add a single course via the Dashboard, insert a row into `public.courses` with: `title`, `slug` (unique), `description`, `duration_months`, `price_cents`, `curriculum` (JSON array), `thumbnail_url`, `is_published = true`.

Required columns: `title` (not null), `slug` (unique not null). Optional: `description`, `duration_months`, `price_cents`, `curriculum` (jsonb), `thumbnail_url`, `is_published`.

---

## 6. Uploads (scalable)

The upload system is in `js/`:

- `js/upload-config.js` — buckets, size limits, allowed types, compression, chunking/retry config.
- `js/upload-service.js` — upload engine (compression, queue, retry with backoff, progress, offline queue, DB tracking in `public.uploads`).
- `js/upload-ui.js` — drag-and-drop UI, progress bars, previews.

Features: client-side image resize/compression, concurrent upload queue, retry with exponential backoff, per-file progress, offline queuing, and records every upload in the `public.uploads` table.

Buckets: `avatars`, `course-thumbnails`, `documents`, `general` (configurable in `upload-config.js`).

---

## 7. Project structure

```
unvrit/
├── index.html              # Main marketing page (+ admin course-thumbnail upload)
├── account.html            # Auth pages + profile/avatar upload
├── script.js               # Main page logic + upload service + admin course upload
├── account.js              # Auth logic + upload service + avatar upload
├── styles.css              # Main styles (+ upload styles)
├── account.css             # Auth page styles (+ upload/avatar styles)
├── js/
│   ├── upload-config.js    # Centralized upload config
│   ├── upload-service.js   # Upload engine (compression, queue, retry, progress, offline)
│   └── upload-ui.js        # Drag-drop UI, progress bars, previews
├── supabase-migration.sql  # Schema, RLS, triggers, seed courses
├── add-courses-2026-2030.sql # Extra courses for existing projects
├── image/                  # Static images
├── vercel.json             # Hosting + security/CSP headers + caching
├── config.example.js       # Local config template (copy to config.js)
├── .env.example            # Env template
├── SUPABASE_SETUP.md       # Detailed Supabase setup + storage policies + troubleshooting
└── add-courses-2026-2030.sql
```

---

## 8. Testing checklist

- [ ] Courses load from Supabase on `index.html`
- [ ] Contact form inserts into `leads`
- [ ] Newsletter form inserts into `subscribers` (duplicate email handled)
- [ ] Sign up creates a user in Auth + a `profiles` row
- [ ] Login / logout / password reset work
- [ ] Google & GitHub OAuth work (redirect URLs match)
- [ ] Logged-in profile shows avatar; avatar upload updates `profiles.avatar_url`
- [ ] Course thumbnail upload (admin section) updates `courses.thumbnail_url`
- [ ] Uploads appear in `public.uploads`
- [ ] Large images compress before upload; progress bar works; retry on failure works

---

## 9. Troubleshooting

**Courses not loading**
- Check the browser console for network errors.
- Confirm Supabase URL/publishable key in `config.js`.
- Confirm the course has `is_published = true` and RLS allows public read.

**Forms not submitting**
- Verify Supabase credentials and RLS policies (`leads`/`subscribers` allow insert).
- Check browser console for errors.

**OAuth not working**
- Redirect URLs must match exactly (`http://localhost:3000/account.html` vs `https://your-domain/account.html`).
- Use `http://localhost:3000`, not `127.0.0.1:5500`.
- Clear cookies/cache; re-authorize the provider.

**Avatar/thumbnail upload fails**
- Confirm the bucket exists and is public (or has correct policies).
- Confirm the user is authenticated (uploads require an authenticated user for path scoping/RLS).
- Check Storage CORS includes your domain.

**Stale files after deploy**
- `vercel.json` caches JS/CSS for 5 minutes (not immutable) so updates propagate. Hard-refresh if needed.

---

## 10. Security notes

- Never commit `config.js` or `.env` (both gitignored). Only the publishable/anon key is safe in the browser; the secret/service-role key must never be exposed client-side.
- All database access uses Row Level Security. Keep RLS enabled on every table.
- Content is escaped before rendering to prevent XSS.
- Add the `Content-Security-Policy` and security headers from `vercel.json` when deploying.

---

## License

Private / internal use for UNVR TECH. Contact the project owner for licensing details.
