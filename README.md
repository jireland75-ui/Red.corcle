# Red Circle Media — Business Command Center

Phase 1 starter: Next.js dashboard, Supabase authentication foundation, PostgreSQL schema/RLS, and premium RCM design system.

## Stack
- Next.js App Router + TypeScript
- Supabase Auth + PostgreSQL + Row Level Security
- Tailwind CSS
- Lucide icons

## Requirements
- Node.js 20+
- A Supabase project
- A GitHub repository (create `red-circle-media-command-center`, preferably private)

## Local setup
1. Copy `.env.example` to `.env.local`.
2. Fill in the Supabase project URL and anon/publishable key.
3. Install and run:

```bash
npm install
npm run dev
```

4. In Supabase SQL Editor, run `supabase/migrations/0001_initial_schema.sql`.
5. Open `http://localhost:3000`. Create a user through Supabase Auth, then sign in.

## GitHub
Create a new repository named `red-circle-media-command-center`, then:

```bash
git init
git add .
git commit -m "Initial RCM command center foundation"
git branch -M main
git remote add origin https://github.com/YOUR_GITHUB_OWNER/red-circle-media-command-center.git
git push -u origin main
```

## Cloud deployment
1. Import the GitHub repository into Vercel.
2. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` (or publishable key) to Vercel project environment variables.
3. Deploy.
4. Configure the Supabase Auth Site URL and redirect URLs for the deployed domain.
5. Run database migrations against the production Supabase project only after reviewing them.

## Current scope
Implemented: authenticated shell, overview dashboard, navigation shell, design tokens, initial multi-tenant schema and RLS policies.

Not yet implemented: CRM workflows, projects CRUD, uploads, AI calls, analytics ingestion, messaging, bookings, billing, external OAuth connectors, mobile native app, CI deployment secrets.

## Security notes
- Never commit `.env.local` or service-role keys.
- The browser uses only the public anon/publishable key.
- Service-role keys must remain server-side and are intentionally not included.
- Review and test RLS policies with separate test users before production data is added.
- Do not treat the UI as an authorization boundary; enforce access in the database and server.
