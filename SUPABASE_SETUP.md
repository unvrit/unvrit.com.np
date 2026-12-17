# UNVR TECH - Supabase Setup Instructions

## 1. Create Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign up/log in
2. Click "New Project"
3. Choose organization, enter project name (e.g., "unvr-tech")
4. Set a strong database password
5. Choose a region close to your users (e.g., Asia Pacific - Singapore for Nepal)
6. Click "Create new project" and wait for setup to complete

## 2. Get API Credentials

1. In your Supabase dashboard, go to **Settings** → **API**
2. Copy the **Project URL** and **anon public** key
3. These will be your `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## 3. Run Database Migration

1. In Supabase dashboard, go to **SQL Editor**
2. Click "New Query"
3. Copy and paste the contents of `supabase-migration.sql`
4. Click "Run" to execute the migration
4. This will create all tables, RLS policies, triggers, and seed initial course data

## 4. Configure Authentication

1. Go to **Authentication** → **Settings**
2. Under **Site URL**, add your production URL (e.g., `https://your-domain.com`)
3. Under **Redirect URLs**, add:
   - `http://localhost:3000/account.html` (for local development)
   - `https://your-domain.com/account.html` (for production)
4. Enable providers:
   - **Email/Password**: Enabled by default
   - **Google**: Click "Google" → Add your OAuth credentials from Google Cloud Console
   - **GitHub**: Click "GitHub" → Add your OAuth credentials from GitHub Developer Settings
5. Configure email templates (optional): Go to **Authentication** → **Email Templates**

## 5. Configure Environment Variables

Create a `.env` file in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

For local development with a static server, you can also create a `config.js` file:

```js
// config.js - Add to .gitignore
window.ENV = {
  SUPABASE_URL: 'https://your-project-ref.supabase.co',
  SUPABASE_ANON_KEY: 'your-anon-key-here'
};
```

Then update `script.js` and `account.js` to use `window.ENV.SUPABASE_URL` instead of the placeholder.

## 6. Local Development

### Option A: VS Code Live Server (Simplest)
1. Install "Live Server" extension in VS Code
2. Right-click `index.html` → "Open with Live Server"
3. This serves on `http://127.0.0.1:5500` or similar

### Option B: Python HTTP Server
```bash
python3 -m http.server 3000
# Serves on http://localhost:3000
```

### Option C: Node.js http-server
```bash
npx http-server -p 3000
# Serves on http://localhost:3000
```

**Important**: Use `http://localhost:3000` (not `127.0.0.1`) for OAuth redirects to work properly.

## 7. Update Supabase Credentials in Code

Replace the placeholder values in both `script.js` and `account.js`:

```javascript
const SUPABASE_URL = 'https://your-project-ref.supabase.co';
const SUPABASE_ANON_KEY = 'your-anon-key-here';
```

Or better, use the config.js approach above.

## 8. Deploy to Vercel/Netlify

### Vercel
1. Push to GitHub
2. Import project in Vercel
3. Add environment variables in Vercel dashboard:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy

### Netlify
1. Push to GitHub
2. Import project in Netlify
3. Add environment variables in Netlify dashboard
4. Deploy

## 9. Post-Deployment

1. Update Supabase **Site URL** and **Redirect URLs** with your production domain
2. Test all auth flows on production
3. Set up custom domain if needed

## 10. Optional: Supabase Storage for Course Images & Avatars

Supabase Storage is used for scalable file uploads (avatars, course thumbnails, documents). Set it up as follows:

### 10.1 Create Storage Buckets

1. Go to **Storage** in your Supabase dashboard
2. Create the following buckets (all **public**):
   - `avatars` — user profile pictures
   - `course-thumbnails` — course cover images
   - `documents` — general documents (optional, private)
   - `general` — general uploads (optional)

### 10.2 Configure Storage Policies

In the SQL Editor, run these policies to allow authenticated uploads and public reads:

```sql
-- Enable RLS on storage.objects
-- (Supabase manages this automatically for buckets; policies below control access)

-- Public read for avatars bucket
create policy "Public read for avatars" on storage.objects
  for select using (bucket_id = 'avatars');

-- Public read for course-thumbnails bucket
create policy "Public read for course thumbnails" on storage.objects
  for select using (bucket_id = 'course-thumbnails');

-- Authenticated users can upload to avatars (own folder)
create policy "Users can upload avatars" on storage.objects
  for insert with check (bucket_id = 'avatars' and auth.uid()::text = (storage.foldername(name))[1]);

-- Authenticated users can upload course thumbnails
create policy "Users can upload course thumbnails" on storage.objects
  for insert with check (bucket_id = 'course-thumbnails');

-- Users can delete their own uploads
create policy "Users can delete own uploads" on storage.objects
  for delete using (auth.uid()::text = (storage.foldername(name))[1]);
```

### 10.3 Configure CORS for Storage

In **Storage** → **Settings**, add your domain to allowed origins:
- `http://localhost:3000` (local)
- `https://your-domain.com` (production)

### 10.4 Update Database

Run the updated `supabase-migration.sql` which now includes the `public.uploads` table for tracking every file upload (audit, cleanup, per-user quotas).

### 10.5 Update Credentials

Ensure `config.js` / `.env` has your Supabase URL and anon key. The upload service uses the anon client directly from the browser (RLS protects access).

## File Structure After Setup

```
unvrit/
├── index.html          # Main marketing page + admin upload section
├── account.html        # Auth pages + avatar upload
├── script.js           # Main page logic + upload service + admin course upload
├── account.js          # Auth logic + upload service + avatar upload
├── js/
│   ├── upload-config.js   # Centralized upload config (buckets, limits, compression)
│   ├── upload-service.js  # Chunked, compressed, retry, queue, progress upload engine
│   └── upload-ui.js       # Drag-drop UI, progress bars, previews
├── styles.css          # Main styles (+ upload styles)
├── account.css         # Auth page styles (+ upload/avatar styles)
├── supabase-migration.sql  # Database schema incl. uploads table
├── .env.example        # Environment template
├── .env                # Your local credentials (gitignored)
├── config.js           # Local config (gitignored)
└── image/              # Static images
```

## Testing Checklist

- [ ] Newsletter form submits to `subscribers` table
- [ ] Contact form submits to `leads` table
- [ ] Courses load from Supabase on index.html
- [ ] Sign up creates user in Supabase Auth + profile
- [ ] Email verification works
- [ ] Login works with email/password
- [ ] Google OAuth works
- [ ] GitHub OAuth works
- [ ] Password reset sends email
- [ ] Logout works
- [ ] User profile shows in header when logged in
- [ ] **Avatar upload works** (compressed, progress bar, DB record)
- [ ] **Course thumbnail upload works** (admin section)
- [ ] **Uploads tracked** in `public.uploads` table
- [ ] **Large files chunked** (>5 MB)
- [ ] **Retry on failure** works
- [ ] **Offline queue** stores failed uploads

## Troubleshooting

**Avatar not uploading?**
- Verify `avatars` bucket exists and is public
- Check RLS policy allows insert for authenticated users
- Confirm CORS includes your domain

**Course thumbnail not saving?**
- Verify `course-thumbnails` bucket exists
- Check the admin select is populated (user must be authenticated)
- Check browser console for errors

**Uploads table empty?**
- Ensure `supabase-migration.sql` was run with the new `public.uploads` table
- Check RLS policies on `uploads` table allow insert for authenticated users

**OAuth not working?** See section 10 above for redirect URL requirements.

## File Structure After Setup

```
unvrit/
├── index.html          # Main marketing page
├── account.html        # Auth pages
├── script.js           # Main page logic + Supabase integration
├── account.js          # Auth logic + Supabase integration
├── styles.css          # Main styles
├── account.css         # Auth page styles
├── supabase-migration.sql  # Database schema
├── .env.example        # Environment template
├── .env                # Your local credentials (gitignored)
├── config.js           # Local config (gitignored)
└── image/              # Static images
```

## Testing Checklist

- [ ] Newsletter form submits to `subscribers` table
- [ ] Contact form submits to `leads` table
- [ ] Courses load from Supabase on index.html
- [ ] Sign up creates user in Supabase Auth + profile
- [ ] Email verification works
- [ ] Login works with email/password
- [ ] Google OAuth works
- [ ] GitHub OAuth works
- [ ] Password reset sends email
- [ ] Logout works
- [ ] User profile shows in header when logged in

## Troubleshooting

**OAuth not working?**
- Check redirect URLs in Supabase Auth settings match exactly
- Use `http://localhost:3000` not `http://127.0.0.1:5500`
- Clear browser cookies/cache

**Courses not loading?**
- Check browser console for errors
- Verify `is_published = true` in courses table
- Check RLS policy allows public read

**Forms not submitting?**
- Check browser console for network errors
- Verify Supabase URL and anon key are correct
- Check RLS policies allow insert
