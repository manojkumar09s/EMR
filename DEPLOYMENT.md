# Zealthy EMR - Vercel Deployment Guide

## Prerequisites ✅
- [x] Vercel account created
- [x] Application tested locally
- [x] Database (Supabase) set up with tables and seed data

## Deployment Steps

### 1. Install Vercel CLI (Optional but Recommended)
```bash
npm install -g vercel
```

### 2. Deploy via Vercel Dashboard (Easiest Method)

#### A. Push to GitHub (if not already done)
1. Go to [github.com](https://github.com) and create a new repository
2. Initialize git and push:
```bash
git init
git add .
git commit -m "Initial commit - Zealthy EMR"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/zealthy-emr.git
git push -u origin main
```

#### B. Import to Vercel
1. Go to [vercel.com/dashboard](https://vercel.com/dashboard)
2. Click "Add New" → "Project"
3. Import your GitHub repository
4. Configure project:
   - **Framework Preset:** Next.js
   - **Root Directory:** `./` (leave default)
   - **Build Command:** `npm run build` (auto-detected)
   - **Output Directory:** `.next` (auto-detected)

#### C. Add Environment Variables
In the Vercel project settings, add:

**Key:** `DATABASE_URL`
**Value:** `postgresql://postgres.gpqzaqgfnqgzlfjwzgmf:sLux2%23EpvuhH%405T@aws-1-us-east-2.pooler.supabase.com:6543/postgres?pgbouncer=true&connection_limit=1`

**IMPORTANT:** Make sure to use the URL-encoded password with `%23` and `%40`

5. Click "Deploy"

### 3. Deploy via Vercel CLI (Alternative Method)

```bash
# Login to Vercel
vercel login

# Deploy to production
vercel --prod
```

When prompted:
- Set up and deploy: **Y**
- Which scope: Select your account
- Link to existing project: **N**
- Project name: `zealthy-emr` (or your choice)
- Directory: `./` (press Enter)
- Override settings: **N**

Then add environment variable:
```bash
vercel env add DATABASE_URL production
```
Paste your DATABASE_URL when prompted.

Redeploy:
```bash
vercel --prod
```

## Post-Deployment

### Verify Deployment
1. Visit your deployed URL (e.g., `https://zealthy-emr.vercel.app`)
2. Test the following:
   - [ ] Admin page loads: `/admin`
   - [ ] Patient login page loads: `/`
   - [ ] Login with demo credentials works
   - [ ] Create/Edit/Delete operations work
   - [ ] Patient portal dashboard displays correctly

### Demo Credentials
- **Mark Johnson:** `mark@some-email-provider.net` / `Password123!`
- **Lisa Smith:** `lisa@some-email-provider.net` / `Password123!`

### Test Checklist
- [ ] Admin - View all patients
- [ ] Admin - Create new patient
- [ ] Admin - Edit patient details
- [ ] Admin - View patient details
- [ ] Admin - CRUD appointments
- [ ] Admin - CRUD prescriptions
- [ ] Patient Portal - Login
- [ ] Patient Portal - View dashboard
- [ ] Patient Portal - View appointments
- [ ] Patient Portal - View prescriptions
- [ ] Patient Portal - Logout

## Troubleshooting

### Build Errors
If you get build errors, check:
1. All dependencies are in `package.json`
2. No TypeScript errors: `npm run build` locally
3. Environment variables are set correctly in Vercel

### Database Connection Issues
1. Verify DATABASE_URL is correct in Vercel environment variables
2. Check Supabase pooler connection is active
3. Ensure password is properly URL-encoded

### 500 Errors
1. Check Vercel function logs in the dashboard
2. Verify Prisma client is generated: Add to `build` script if needed
3. Ensure all API routes are using correct imports

## URLs
- **Production:** Your Vercel URL (e.g., `https://zealthy-emr.vercel.app`)
- **Admin:** `https://your-url.vercel.app/admin`
- **Patient Portal:** `https://your-url.vercel.app/`

## Notes
- The database is already seeded with Mark Johnson and Lisa Smith
- Vercel will automatically rebuild on every git push to main
- You can add custom domain in Vercel project settings
