# Zealthy EMR & Patient Portal

A full-stack mini Electronic Medical Records (EMR) system and Patient Portal application built with Next.js, TypeScript, Prisma, and Supabase.

## 🎯 Features

### Mini-EMR (Admin Interface) - `/admin`
- **No authentication required** - Direct access to admin panel
- View all patients in a comprehensive table
- Drill down into individual patient records
- **Full CRUD operations** for:
  - Patient data (Create, Read, Update)
  - Appointments (Create, Read, Update, Delete)
  - Prescriptions (Create, Read, Update, Delete)
- Support for recurring appointments (weekly/monthly)
- Ability to end recurring appointments with end dates
- Medication selection from predefined list
- Dosage selection from standard dosages

### Patient Portal - `/`
- **Secure login** with email and password
- Dashboard showing:
  - Appointments in the next 7 days
  - Medication refills due in the next 7 days
  - Basic patient information
- Full appointment schedule (up to 3 months)
- Complete prescription list with upcoming refills

## 🛠️ Tech Stack

- **Frontend & Backend:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Database:** PostgreSQL (via Supabase)
- **ORM:** Prisma
- **Styling:** Tailwind CSS
- **Authentication:** Cookie-based sessions with bcrypt
- **Deployment:** Vercel

## 📋 Prerequisites

- Node.js 18+ installed
- A Supabase account (free tier works)
- A Vercel account (free tier works)
- Git installed

## 🚀 Local Development Setup

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd zealthy-emr
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Supabase Database

1. Go to [https://supabase.com](https://supabase.com) and sign up/login
2. Create a new project
3. Wait for the database to be provisioned
4. Go to **Settings** → **Database**
5. Scroll down to **Connection string** → **Connection pooling**
6. Copy the connection string (it looks like: `postgresql://postgres.xxx:password@xxx.pooler.supabase.com:6543/postgres`)

### 4. Configure Environment Variables

1. Copy the example env file:
   ```bash
   cp .env.example .env
   ```

2. Edit `.env` and add your Supabase connection string:
   ```env
   DATABASE_URL="your-supabase-connection-string-here"
   ```

### 5. Set Up the Database

1. Push the Prisma schema to your database:
   ```bash
   npm run db:push
   ```

2. Seed the database with sample data:
   ```bash
   npm run db:seed
   ```

### 6. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🧪 Test the Application

### Patient Portal (Root `/`)

**Demo Credentials:**

**User 1:**
- Email: `mark@some-email-provider.net`
- Password: `Password123!`

**User 2:**
- Email: `lisa@some-email-provider.net`
- Password: `Password123!`

### Admin EMR Interface (`/admin`)
- No login required
- Navigate to: [http://localhost:3000/admin](http://localhost:3000/admin)
- Create, view, update, and delete patients, appointments, and prescriptions

## 🌐 Deployment to Vercel

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

### 2. Deploy on Vercel

1. Go to [https://vercel.com](https://vercel.com) and sign up/login
2. Click **"New Project"**
3. Import your GitHub repository
4. Add environment variable:
   - Key: `DATABASE_URL`
   - Value: Your Supabase connection string
5. Click **"Deploy"**

### 3. Done! 🎉

Your application will be live at: `https://your-project-name.vercel.app`

## 📁 Project Structure

```
zealthy-emr/
├── app/
│   ├── admin/                    # Admin EMR interface
│   │   ├── page.tsx             # Patient list
│   │   └── patients/[id]/       # Patient detail with CRUD
│   ├── dashboard/               # Patient portal
│   │   ├── page.tsx            # Dashboard (7-day summary)
│   │   ├── appointments/       # Full appointments list
│   │   └── prescriptions/      # Full prescriptions list
│   ├── api/                    # API routes
│   │   ├── auth/              # Login/logout
│   │   ├── patients/          # Patient CRUD
│   │   ├── appointments/      # Appointment CRUD
│   │   └── prescriptions/     # Prescription CRUD
│   ├── layout.tsx             # Root layout
│   ├── page.tsx               # Login page
│   └── globals.css            # Global styles
├── lib/
│   ├── prisma.ts              # Prisma client
│   ├── auth.ts                # Authentication utilities
│   └── utils.ts               # Helper functions
├── prisma/
│   ├── schema.prisma          # Database schema
│   └── seed.ts                # Seed data
└── package.json
```

## 🔐 Security Notes

- Passwords are hashed using bcrypt before storage
- Session-based authentication using HTTP-only cookies
- SQL injection protected via Prisma's parameterized queries
- **Note:** In production, the admin interface should be protected with authentication

## 📝 API Endpoints

### Authentication
- `POST /api/auth/login` - Patient login
- `POST /api/auth/logout` - Patient logout

### Patients
- `GET /api/patients` - Get all patients or single patient
- `POST /api/patients` - Create new patient
- `PUT /api/patients` - Update patient

### Appointments
- `GET /api/appointments` - Get appointments
- `POST /api/appointments` - Create appointment
- `PUT /api/appointments` - Update appointment
- `DELETE /api/appointments` - Delete appointment

### Prescriptions
- `GET /api/prescriptions` - Get prescriptions
- `POST /api/prescriptions` - Create prescription
- `PUT /api/prescriptions` - Update prescription
- `DELETE /api/prescriptions` - Delete prescription

## 🐛 Troubleshooting

### Database Connection Issues
- Ensure your Supabase connection string is correct
- Make sure you're using the **pooling connection string**, not the direct connection
- Check that your Supabase project is active

### Seed Data Not Working
- Run `npm run db:push` first to create tables
- Then run `npm run db:seed`
- Check for error messages in the console

### Build Errors on Vercel
- Make sure `DATABASE_URL` environment variable is set in Vercel
- Check that all dependencies are in `package.json`
- Review build logs for specific errors

## 📧 Contact

For questions or issues, please contact:
- Sagar Idnani: sagar.idnani@getzealthy.com
- Shanti Bradford: shantibraford@gmail.com
- Travante Richardson: travante.richardson@getzealthy.com

## 📄 License

This project was created as a coding exercise for Zealthy.
