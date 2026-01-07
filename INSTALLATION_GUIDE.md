# Portfolio Website Installation Guide

## Quick Start

When you deploy this project to Vercel for the first time, follow these steps:

### 1. Deploy to Vercel
- Clone/download this project
- Push to GitHub
- Import repository to Vercel
- Deploy

### 2. First Load - Installation Wizard
When you open your deployed URL for the first time:

1. **Supabase Setup Screen**
   - Go to your Supabase project: https://supabase.com
   - Copy your **Project URL** from Settings → API → Project URL
   - Copy **Anon Public Key** from Settings → API → Anon public
   - Paste both into the installation form

2. **Admin Account Setup**
   - Enter your admin email (e.g., admin@example.com)
   - Enter a secure password (minimum 6 characters)
   - Click "Install"

3. **Wait for Installation**
   - The wizard will automatically:
     - Create database tables (projects, admin_users, contact_messages)
     - Insert sample projects
     - Create your admin account
     - Redirect you to the portfolio

### 3. After Installation
- Your portfolio is live at the deployment URL
- Access admin panel at `/admin`
- Login with your email and password
- Manage projects from the admin dashboard

## Manual Database Setup (Alternative)

If automatic setup fails, run these SQL commands in Supabase:

```sql
-- Create projects table
CREATE TABLE projects (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  image_url VARCHAR(500),
  project_url VARCHAR(500),
  github_url VARCHAR(500),
  technologies VARCHAR(255)[],
  featured BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create admin_users table
CREATE TABLE admin_users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create contact_messages table
CREATE TABLE contact_messages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample projects
INSERT INTO projects (title, description, image_url, project_url, github_url, technologies, featured) VALUES
('E-commerce Platform', 'Full-stack e-commerce platform with Next.js and Stripe integration', '/placeholder.svg', 'https://example.com', 'https://github.com', ARRAY['Next.js', 'React', 'Stripe', 'Supabase'], true),
('Task Management App', 'Collaborative task management tool with real-time updates', '/placeholder.svg', 'https://example.com', 'https://github.com', ARRAY['Next.js', 'React', 'WebSocket', 'PostgreSQL'], true),
('AI Chat Interface', 'Modern chat interface powered by AI models', '/placeholder.svg', 'https://example.com', 'https://github.com', ARRAY['Next.js', 'React', 'AI SDK', 'Tailwind'], true);
```

## Environment Variables

No need to set manually - installation wizard handles this automatically!

If you need to reinstall:
1. Clear browser localStorage
2. Visit `/install` again
3. Go through the wizard

## Customization

After installation:
- Edit portfolio content in components (header, about, etc.)
- Add your projects through admin panel
- Customize colors in `app/globals.css`
- Update your name and info in metadata

## Security Notes

- Admin credentials are stored securely in Supabase
- Passwords are hashed before storage
- Installation files are not deleted automatically (consider removing `/install` route after setup)
- Use strong passwords for admin accounts

## Troubleshooting

**"Installation Failed" Error**
- Check Supabase credentials are correct
- Ensure Supabase project is active
- Check browser console for detailed error

**Can't Login to Admin**
- Make sure password is at least 6 characters
- Check email is exactly as entered during setup
- Try reinstalling by visiting `/install`

**Projects Not Showing**
- Run the SQL manually from Supabase SQL editor
- Refresh the page
- Check Network tab in browser DevTools for errors
