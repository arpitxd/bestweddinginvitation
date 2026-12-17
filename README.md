# BestWeddingInvitation — Interactive Wedding Invitation SaaS

Self-serve digital wedding invitation platform for **Couples** and **Wedding Planners / Studios**, built with Next.js 16 (App Router, TypeScript), Tailwind CSS + SCSS, Framer Motion, Supabase (Postgres, Auth, Storage, RLS), and Razorpay Checkout.

---

## Key Features

- **Public Marketing Landing Page (`/`)**: Interactive `?to=` guest personalization tester, 3 live template showcases, B2B Wedding Planner suite overview, comparison table, pricing, and FAQs.
- **3 Live Interactive Demos (No Login Required)**:
  - `/demo/royal-heritage` — Deep plum & antique gold Pan-Indian luxury
  - `/demo/ivory-minimalist` — Warm ivory, sage & champagne editorial
  - `/demo/temple-lotus` — Deep maroon, marigold & heritage gold
- **Guest Invitation Engine (`/i/[slug]` & `/preview/[id]`)**:
  - Theatrical Splash Screen reveal with user-triggered ambient celebration audio (WhatsApp-browser safe)
  - Working `?to=` & `?g=[token]` guest greeting personalization and RSVP name pre-fill
  - Multi-event schedule with Google Maps links, live countdown, 10-photo WebP gallery with adjacent-image preloading lightbox, YouTube/Vimeo story embed, venue/travel notes, `.ics` calendar export, WhatsApp share, and dynamic OpenGraph metadata
- **Multi-Workspace Host & Planner Dashboard (`/dashboard`)**:
  - Personal (`personal`) and Wedding Planner (`agency`) workspace switcher + agency creation modal
  - Starter draft scaffolding for all 3 templates
- **Split-Screen Live Builder (`/builder/[id]`)**:
  - 5-step wizard with client-side WebP compression (`browser-image-compression`, max 1600px, <400KB) uploaded to Supabase Storage
  - Live Mobile (`375px`) / Desktop preview pane with debounced auto-save
- **RSVP & WhatsApp Link Command Center (`/dashboard/[id]/rsvps`)**:
  - Real-time headcounts (adults/children + event breakdown), filterable table, escaped CSV export, and `?to=` WhatsApp link generator
- **Razorpay Checkout & Planner Credit Packs**:
  - `Standard` (₹999), `Signature` (₹1,999), `Planner 5-Pack` (₹6,999 — 5 credits), and 1-click **Publish with 1 Credit**

---

## Local Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure `.env.local`

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Fill in the environment variables:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key

# Application URL (used for auth callbacks & OpenGraph links)
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# Razorpay Configuration
NEXT_PUBLIC_MOCK_PAYMENTS=true
RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
```

### 3. Run Supabase SQL Migrations

Open your Supabase Dashboard → **SQL Editor**, and run the migration files in order:

1. `supabase/migrations/001_init.sql` — Creates `workspaces`, `invitations`, `events`, `guest_links`, `rsvps`, `orders`, indexes, `updated_at` trigger, and Row Level Security (RLS) policies.
2. `supabase/migrations/002_storage_bucket.sql` — Creates the public-read `invitation-media` storage bucket and workspace-scoped upload/update/delete policies (`{workspace_id}/*`).
3. `supabase/migrations/003_credit_rpc.sql` — Creates atomic `increment_workspace_credits` and `decrement_workspace_credit` RPC functions.
4. `supabase/migrations/003_flexible_templates.sql` — Removes the hardcoded `template_id` SQL check constraint and enables template-wise `'single_template'` orders.

### 4. Configure Supabase Auth (Google + Email Magic Link)

In **Supabase Dashboard → Authentication**:

1. **URL Configuration**:
   - **Site URL**: `http://localhost:3000` (update to your production domain when deploying)
   - **Redirect URLs**: Add `http://localhost:3000/auth/callback` (and `https://your-domain.vercel.app/auth/callback` for production)
2. **Providers**:
   - Enable **Email** (OTP / Magic Link enabled).
   - Enable **Google** and enter your Google Cloud OAuth Client ID and Client Secret.

### 5. Razorpay Test / Mock vs. Live Mode

- **Local Mock Mode (No Razorpay Keys Required)**:
  Keep `NEXT_PUBLIC_MOCK_PAYMENTS=true` in `.env.local`. Clicking a plan in the Builder or Dashboard opens the simulated checkout dialog so you can test the entire `draft` → `published` unlock and 5-Pack credit flow end-to-end.
- **Live / Razorpay Test Keys Mode**:
  Set `NEXT_PUBLIC_MOCK_PAYMENTS=false` and configure `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` from your Razorpay Dashboard. Payments are verified server-side via HMAC-SHA256 in `POST /api/checkout/verify`.

### 6. Start Development Server

```bash
npm run dev
```

Visit `http://localhost:3000`.

---

## Verification Scripts

```bash
npm run typecheck   # TypeScript compiler check (tsc --noEmit)
npm test            # Vitest unit & component test suite
npm run lint        # ESLint
npm run build       # Production Next.js build
```

---

## Deploying to Vercel

1. Push this repository to GitHub/GitLab/Bitbucket and import it into **Vercel**.
2. Add all environment variables from `.env.example` in **Vercel → Project Settings → Environment Variables**:
   - Set `NEXT_PUBLIC_SITE_URL` to your deployed URL (`https://your-app.vercel.app`).
   - Set `NEXT_PUBLIC_MOCK_PAYMENTS=false` and add live/test `RAZORPAY_KEY_ID` + `RAZORPAY_KEY_SECRET` when ready for real payments.
3. Add `https://your-app.vercel.app/auth/callback` to **Supabase → Authentication → URL Configuration → Redirect URLs** and update **Site URL** to `https://your-app.vercel.app`.
4. Deploy — Vercel runs `npm run build` automatically.
