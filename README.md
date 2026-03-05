<div align="center">

# 💰 FinanceTracker

**A personal finance dashboard built with Next.js 15, TypeScript, and Supabase.**

Track your income, expenses, and budgets — all in one place with real-time data sync and secure authentication.

![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue?logo=typescript)
![Supabase](https://img.shields.io/badge/Supabase-Auth%20%2B%20DB-green?logo=supabase)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8?logo=tailwindcss)

</div>

---

## ✨ Features

- 🔐 **Authentication** — Secure email/password sign-up and sign-in via Supabase Auth
- 🛡️ **Protected Routes** — Middleware redirects unauthenticated users to `/login`
- 📊 **Dashboard** — Real-time balance, total income, and total expenses computed from your data
- ➕ **Add Transactions** — Log income or expenses with category, date, and notes
- 📋 **Transaction History** — Browse, search, and filter all your transactions by type
- 📈 **Analytics** — Visual spending breakdown and budget progress
- ⚙️ **Settings** — View your account info and sign out securely
- 💾 **Persistent Storage** — All data stored in Supabase Postgres with Row Level Security

---

## 🗂️ Project Structure

```
finance-tracker/
├── app/
│   ├── page.tsx                   # Dashboard (real data from Supabase)
│   ├── login/page.tsx             # Auth page (sign in / sign up)
│   ├── add-transaction/page.tsx   # Add a new transaction
│   ├── transactions/
│   │   ├── page.tsx               # Transactions list (server)
│   │   └── TransactionList.tsx    # Search + filter (client)
│   ├── analytics/page.tsx         # Charts and budget progress
│   ├── settings/
│   │   ├── page.tsx               # Settings (server)
│   │   └── SettingsClient.tsx     # Sign-out logic (client)
│   └── auth/callback/route.ts     # OAuth / magic-link callback
├── components/
│   └── Navigation.tsx             # Top nav with user dropdown + logout
├── lib/
│   ├── supabase/
│   │   ├── client.ts              # Browser-side Supabase client
│   │   └── server.ts              # Server-side Supabase client
│   └── category-icons.ts          # Category → icon mapping
├── middleware.ts                   # Route protection middleware
├── supabase_schema.sql             # SQL schema to run in Supabase
└── .env.local                      # Environment variables (not committed)
```

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) 18+
- A [Supabase](https://supabase.com) project (free tier works)

### 1. Clone and install dependencies

```bash
git clone <your-repo-url>
cd finance-tracker
npm install
```

### 2. Set up environment variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

> Find these in your Supabase Dashboard → **Settings → API**

### 3. Create the database tables

1. Go to your Supabase project → **SQL Editor** → **New Query**
2. Paste and run the contents of [`supabase_schema.sql`](./supabase_schema.sql)

This creates the `profiles`, `transactions`, and `budgets` tables with:
- Row Level Security (users only see their own data)
- Indexed columns for fast queries
- A trigger to auto-create user profiles on sign-up

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — you'll be redirected to `/login` to create an account.

---

## 🗄️ Database Schema

| Table | Description |
|---|---|
| `profiles` | User profile (name, currency preference) — auto-created on sign-up |
| `transactions` | Income/expense records with amount, category, date, and note |
| `budgets` | Monthly spending limits per category |

All tables have **Row Level Security** enabled — users can only access their own rows.

---

## 🔑 Authentication Flow

```
Visit any page
    ↓
Not authenticated? → Redirect to /login
    ↓
Sign up or sign in with email + password
    ↓
Supabase sets a secure session cookie
    ↓
Access the dashboard — all data is scoped to your account
```

---

## 🛠️ Tech Stack

| Tool | Purpose |
|---|---|
| [Next.js 15](https://nextjs.org) | React framework (App Router) |
| [TypeScript](https://www.typescriptlang.org) | Type safety |
| [Tailwind CSS 4](https://tailwindcss.com) | Styling |
| [Supabase](https://supabase.com) | Auth + Postgres database |
| [@supabase/ssr](https://github.com/supabase/ssr) | Cookie-based auth for Next.js |
| [Lucide React](https://lucide.dev) | Icons |

---

## 📝 Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

---

## 🔒 Security Notes

- `.env.local` is gitignored — never commit your Supabase keys
- Row Level Security ensures users cannot access each other's data even if the anon key is exposed
- Session tokens are stored in HTTP-only cookies managed by `@supabase/ssr`
