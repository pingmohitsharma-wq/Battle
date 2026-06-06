# IdeaWatts

A minimal brainstorm app: create discussion threads, share links, post ideas, upvote the best ones, and reveal a leaderboard.

Built with **Next.js**, **Supabase** (auth + Postgres), and **Tailwind CSS**. Deploy-ready for **Vercel**.

## Features

- Email sign up / sign in (Supabase Auth)
- Create threads with optional 5min, 10min, or immediate leaderboard reveal
- Shareable thread URLs (`/thread/[id]`)
- Post ideas and upvote others (one upvote per user per idea)
- Animated UI for posts and upvotes
- Live countdown until leaderboard unlocks

## Setup

### 1. Supabase project

1. Create a project at [supabase.com](https://supabase.com).
2. Open **SQL Editor** and run the contents of [`supabase/schema.sql`](./supabase/schema.sql).
3. In **Authentication → Providers**, enable **Email** (email + password).
4. In **Authentication → URL Configuration**, set:
   - **Site URL**: `http://localhost:3000` (or your Vercel URL after deploy)
   - **Redirect URLs**: `http://localhost:3000/auth/callback` and `https://your-app.vercel.app/auth/callback`

### 2. Environment variables

Copy the example file and fill in your Supabase keys from **Project Settings → API**:

```bash
cp .env.local.example .env.local
```

```
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 3. Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy to Vercel

1. Push this repo to GitHub.
2. Import the project in [Vercel](https://vercel.com).
3. Add the same two environment variables in **Project Settings → Environment Variables**.
4. Update Supabase **Site URL** and **Redirect URLs** to your Vercel domain.
5. Deploy — no extra config needed.

## Project structure

```
src/
  app/              # Next.js App Router pages
  components/       # UI components
  lib/              # Supabase clients, queries, types
supabase/
  schema.sql        # Database schema + RLS policies
```
