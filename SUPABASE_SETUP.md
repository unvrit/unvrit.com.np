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

## 10. Optional: Supabase Storage for Course Images

1. Go to **Storage** in Supabase dashboard
2. Create a new bucket called `course-images`
3. Set bucket to public
4. Add policy: "Public read access for course images"
5. Update course records with `thumbnail_url` pointing to storage URLs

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
