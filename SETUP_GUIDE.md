# Portfolio Website Setup Guide

Aapka professional portfolio website ready hai! Yeh guide follow karo deployment ke liye.

## Database Setup (Supabase)

### Step 1: Supabase Project Create Karo
1. https://supabase.com par jao
2. Sign up ya login karo
3. "New Project" button click karo
4. Project name aur password set karo
5. Region select karo (apke paas se close)

### Step 2: SQL Scripts Run Karo
1. Supabase dashboard mein jao → SQL Editor
2. Naya query create karo: "New Query"
3. `scripts/01_init_database.sql` ka code paste karo
4. Run button click karo (play icon)
5. Success message dekho
6. Fir `scripts/02_seed_data.sql` bhi same tarike se run karo

### Step 3: Environment Variables Add Karo
Supabase project settings mein se ye values copy karo:

**Settings → API**
- Copy: `Project URL` → NEXT_PUBLIC_SUPABASE_URL
- Copy: `anon public key` → NEXT_PUBLIC_SUPABASE_ANON_KEY
- Copy: `service_role key` → SUPABASE_SERVICE_ROLE_KEY

## Vercel Deployment

### Step 1: Repository Push Karo (GitHub)
```bash
git init
git add .
git commit -m "Initial portfolio setup"
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
git push -u origin main
```

### Step 2: Vercel mein Deploy Karo
1. https://vercel.com jao
2. "New Project" click karo
3. Apna GitHub repo select karo
4. Environment Variables add karo (Supabase se copy kiye gaye)
5. Deploy button click karo

### Step 3: Custom Domain (Optional)
1. Vercel project settings mein jao
2. "Domains" section mein jao
3. Apna custom domain add karo

## Important Notes

### Admin Panel Credentials
- **Email**: admin@example.com
- **Password**: admin123

**⚠️ Production mein change karo!**

### Database Schema
3 main tables hain:
- **projects** - Portfolio projects
- **admin_users** - Admin credentials
- **contact_messages** - Contact form submissions

### File Structure
```
app/
  ├── page.tsx (Home page)
  ├── admin/ (Admin dashboard)
  └── globals.css (Styling)
components/
  ├── header.tsx
  ├── hero.tsx
  ├── projects-showcase.tsx
  ├── about.tsx
  ├── contact.tsx
  ├── footer.tsx
  └── admin/ (Admin components)
scripts/
  ├── 01_init_database.sql
  └── 02_seed_data.sql
```

## Customization

### Name Change Karo
- `app/layout.tsx` → metadata.title
- `app/globals.css` → theme colors
- `components/header.tsx` → "DevStudio" name
- `components/footer.tsx` → Contact info

### Projects Update Karo
Admin panel se login karke:
1. "Add Project" button click karo
2. Project details fill karo
3. Submit karo

### Colors Change Karo
`app/globals.css` mein `--primary` aur `--accent` update karo
(OKLch color format use ho raha hai - color picker use karo!)

## API Routes (Next Steps)

Ye routes implement karne ke liye ready hain:
- `POST /api/auth/login` - Admin login
- `GET /api/projects` - Fetch projects
- `POST /api/projects` - Create project
- `DELETE /api/projects/[id]` - Delete project
- `POST /api/contact` - Contact form

## Support

Kisi error ya issue ka samna karo to:
1. Console error check karo (F12)
2. Supabase connection verify karo
3. Environment variables check karo
4. GitHub issue create karo!
