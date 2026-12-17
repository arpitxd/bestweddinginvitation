# BestWeddingInvitation — Interactive Wedding Invitation SaaS

Self-serve digital wedding invitation platform for **Couples** and **Wedding Planners / Studios**, structured as two independent Vercel-ready projects in one repository:

- **`frontend/`** — Next.js 16 App Router UI (marketing site, template catalog, live demos, split-screen builder, dashboard, RSVP command center, and guest invitation renderer).
- **`backend/`** — Dedicated Next.js 16 API project with CORS + Supabase Bearer JWT authentication (RSVPs, Razorpay order creation & HMAC verification, workspace credit publishing, and dev instant magic-link helper).
- **`supabase/`** — Postgres schema, RLS policies, storage bucket, and atomic credit RPC migrations.

---

## Key Features

- **6 Luxury Interactive Templates**: `royal-heritage`, `ivory-minimalist`, `temple-lotus`, `sunset-vows`, `coastal-breeze`, and `nikah-emerald`, with live demos at `/demo/[template]`.
- **Guest Invitation Engine (`/i/[slug]` & `/preview/[id]`)**:
  - Custom door/envelope splash screens with user-triggered celebration audio
  - `?to=` & `?g=[token]` guest personalization and RSVP pre-fill
  - Multi-event schedule with Google Maps links, live countdown, 10-photo WebP lightbox gallery, YouTube/Vimeo embed, `.ics` calendar export, WhatsApp share, and dynamic OpenGraph metadata
- **Multi-Workspace Host & Planner Dashboard (`/dashboard`)**:
  - Personal (`personal`) and Wedding Planner (`agency`) workspaces
  - Template catalog & filter page (`/templates`)
- **Split-Screen Live Builder (`/builder/[id]`)**:
  - 5-step wizard with client-side WebP compression (`browser-image-compression`, max 1600px, <400KB) uploaded to Supabase Storage
  - Live Mobile (`375px`) / Desktop preview pane with debounced auto-save
- **RSVP & WhatsApp Link Command Center (`/dashboard/[id]/rsvps`)**:
  - Real-time headcounts (adults/children + event breakdown), filterable table, escaped CSV export, and `?to=` WhatsApp link generator
- **Razorpay Checkout & Planner Credit Packs**:
  - Per-template pricing, `Planner 5-Pack` credits, and 1-click **Publish with 1 Credit**

---

## Local Setup

### 1. Install Dependencies (Both Projects)

```bash
cd backend && npm install
cd ../frontend && npm install
```

### 2. Configure Environment Variables

Create `frontend/.env.local` from `frontend/.env.example` and `backend/.env.local` from `backend/.env.example`:

- **`frontend/.env.local`**:
  - `NEXT_PUBLIC_SUPABASE_URL`
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - `SUPABASE_SERVICE_ROLE_KEY` (optional; enables public `/preview/[id]` and `?g=[token]` resolution)
  - `NEXT_PUBLIC_SITE_URL=http://localhost:3000`
  - `NEXT_PUBLIC_API_URL=http://localhost:3001`
  - `NEXT_PUBLIC_MOCK_PAYMENTS=true`
- **`backend/.env.local`**:
  - `NEXT_PUBLIC_SUPABASE_URL`
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - `SUPABASE_SERVICE_ROLE_KEY`
  - `FRONTEND_URL=http://localhost:3000`
  - `CORS_ALLOWED_ORIGINS=http://localhost:3000`
  - `NEXT_PUBLIC_MOCK_PAYMENTS=true`
  - `RAZORPAY_KEY_ID` / `RAZORPAY_KEY_SECRET` (when `NEXT_PUBLIC_MOCK_PAYMENTS=false`)

### 3. Run Supabase SQL Migrations

Open your Supabase Dashboard → **SQL Editor**, and run the migration files in order:

1. `supabase/migrations/001_init.sql`
2. `supabase/migrations/002_storage_bucket.sql`
3. `supabase/migrations/003_credit_rpc.sql`
4. `supabase/migrations/003_flexible_templates.sql`
5. `supabase/migrations/004_flexible_plan_tier.sql`

### 4. Configure Supabase Auth (Google + Email Magic Link)

In **Supabase Dashboard → Authentication → URL Configuration**:
- **Site URL**: `http://localhost:3000` (update to your deployed frontend URL in production)
- **Redirect URLs**: Add `http://localhost:3000/auth/callback` and `https://your-frontend.vercel.app/auth/callback`

### 5. Start Local Servers (Single Command)

From the repository root, start both `backend` (`http://localhost:3001`) and `frontend` (`http://localhost:3000`) together:

```bash
npm run dev
```

Or run them individually in two terminals:

```bash
# Terminal 1 — Backend API (http://localhost:3001)
npm run dev:backend

# Terminal 2 — Frontend App (http://localhost:3000)
npm run dev:frontend
```

---

## Verification Scripts

Run inside both `frontend/` and `backend/`:

```bash
npm run typecheck   # tsc --noEmit
npm test            # Vitest suite
npm run lint        # ESLint
npm run build       # Next.js production build
```

---

## Deploying Backend & Frontend as 2 Separate Vercel Projects (via Git Push)

Connect the same GitHub repository (`arpitxd/bestweddinginvitation`) to **two** Vercel projects:

### Project 1: Backend API (`bestweddinginvitation-backend`)
1. **Import Git Repository** → select `arpitxd/bestweddinginvitation`.
2. **Root Directory**: Set to `backend`.
3. **Environment Variables**:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `FRONTEND_URL=https://your-frontend.vercel.app`
   - `CORS_ALLOWED_ORIGINS=https://your-frontend.vercel.app` (comma-separated if using custom domains or preview wildcards like `https://*.vercel.app`)
   - `NEXT_PUBLIC_MOCK_PAYMENTS=false` (or `true` for mock testing)
   - `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET`
4. Deploy and copy the backend URL (e.g. `https://bestweddinginvitation-backend.vercel.app`).

### Project 2: Frontend App (`bestweddinginvitation-frontend`)
1. **Import Git Repository** → select `arpitxd/bestweddinginvitation`.
2. **Root Directory**: Set to `frontend`.
3. **Environment Variables**:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` (optional, for public `/preview/[id]` links)
   - `NEXT_PUBLIC_SITE_URL=https://your-frontend.vercel.app`
   - `NEXT_PUBLIC_API_URL=https://bestweddinginvitation-backend.vercel.app`
   - `NEXT_PUBLIC_MOCK_PAYMENTS=false` (match backend)
4. Deploy, then add `https://your-frontend.vercel.app/auth/callback` to **Supabase → Authentication → URL Configuration → Redirect URLs**.

Every subsequent `git push origin main` will automatically build and deploy both Vercel projects independently.
