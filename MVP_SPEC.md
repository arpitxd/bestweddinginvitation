# MVP Engineering Specification: Self-Serve Wedding Invitation SaaS (B2C + B2B Planners)

> **Purpose:** This is the single source of truth for building **Phase 1 (14-Day Cashflow MVP)**.
> **Rule for Coding Agents:** Build **ONLY** what is specified in Phase 1 below. Keep the database schema extensible for Phase 2/3, **do not** build Phase 2/3 UI features (no custom domains, no automated WhatsApp API blasts, no AI copywriter, no drag-and-drop freeform canvas) until Phase 1 is live and verified.

---

## 1. Product & MVP Scope Guardrails

### What We Are Building (Phase 1)
1. **Public Landing Page (`/`)** with live interactive template demos, pricing, and instant *"Start Building Free"* onboarding.
2. **Workspace-Aware Auth & Dashboard (`/dashboard`)**:
   - Supports both **Individual** (`personal` workspace, 1+ invites) and **Wedding Planner** (`agency` workspace, multiple client invites in one dashboard).
3. **Split-Screen Live Builder (`/builder/[id]`)**:
   - Structured form wizard on the left + real-time mobile/desktop preview on the right.
   - Auto-saves draft state; generates a shareable watermarked **Live Preview** (`/preview/[id]`) before payment.
4. **Config-Driven Invitation Renderer (`/i/[slug]` & `/preview/[id]`)**:
   - 3 launch templates sharing one resilient component engine:
     - `royal-heritage` (Dark plum & antique gold, Pan-Indian luxury)
     - `ivory-minimalist` (Warm ivory & sage/champagne, modern photo-first)
     - `temple-lotus` (Deep maroon, marigold & heritage gold)
   - Full mobile-first experience: Splash cover reveal + music toggle, Hero, Couple & Parents, Multi-event schedule + Google Maps links, Live Countdown, 10-photo WebP Lightbox Gallery, Embedded YouTube/Vimeo video, Venue & Travel notes, Working `?to=` guest personalization, Interactive RSVP form, Share / Add to Calendar, and Brand/White-Label footer.
5. **Real-Time RSVP & Guest Link Dashboard (`/dashboard/[id]/rsvps`)**:
   - Live confirmed/declined/event-wise headcount, blessings list, CSV export, and a quick `?to=` WhatsApp personalized link generator.
6. **Razorpay Checkout (`/api/checkout/*`)**:
   - Unlocks draft from `preview` -> `published`, removes watermark, enables custom `/i/[slug]`, and supports single invite checkout (`₹999` / `₹1,999`) or Planner 5-Pack credits (`₹6,999`).

### Explicitly OUT of Scope for Phase 1
- Custom domain binding (`CNAME` / DNS verification).
- Native WhatsApp Business API automated message blasts (use `https://wa.me/?text=...` links instead).
- Drag-and-drop canvas positioning.
- Travel/flight arrival modules, live wedding photo wall uploads, or AI text generation.

---

## 2. Tech Stack

- **Framework:** Next.js 15+ (App Router, TypeScript)
- **Styling & Motion:** Tailwind CSS, Framer Motion, Lucide React
- **Backend / Auth / Storage:** Supabase (Postgres + Auth + Storage + RLS)
- **Media Optimization:** Client-side compression via `browser-image-compression` (convert uploads to WebP, max 1600px, <400KB) before uploading to Supabase Storage
- **Payments:** Razorpay Node SDK + Razorpay Standard Checkout (with a `NEXT_PUBLIC_MOCK_PAYMENTS=true` fallback toggle for local dev before keys are added)
- **Deployment:** Vercel

---

## 3. Core Database Schema (Supabase Postgres)

Create a SQL migration with these tables and enable Row Level Security (RLS):

```sql
-- 1. Workspaces (Supports both B2C Individuals and B2B Wedding Planners)
create table workspaces (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references auth.users(id) on delete cascade not null,
  type text not null check (type in ('personal', 'agency')) default 'personal',
  name text not null,
  agency_brand_name text,
  credits_balance int not null default 0,
  created_at timestamptz not null default now()
);

-- 2. Invitations
create table invitations (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid references workspaces(id) on delete cascade not null,
  slug text unique not null,
  template_id text not null check (template_id in ('royal-heritage', 'ivory-minimalist', 'temple-lotus')) default 'royal-heritage',
  plan_tier text not null check (plan_tier in ('free_preview', 'standard', 'signature', 'planner_credit')) default 'free_preview',
  status text not null check (status in ('draft', 'published', 'archived')) default 'draft',
  is_whitelabel boolean not null default false,
  content_json jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3. Wedding Events
create table events (
  id uuid primary key default gen_random_uuid(),
  invitation_id uuid references invitations(id) on delete cascade not null,
  title text not null,
  subtitle text,
  description text,
  start_time timestamptz not null,
  venue_name text not null,
  venue_address text,
  maps_url text,
  sort_order int not null default 0
);

-- 4. Personalized Guest Links (Phase 1 basic link generation + Phase 2 event gating ready)
create table guest_links (
  id uuid primary key default gen_random_uuid(),
  invitation_id uuid references invitations(id) on delete cascade not null,
  guest_name text not null,
  phone text,
  token text unique not null,
  allowed_event_ids jsonb, -- null = all events visible
  created_at timestamptz not null default now()
);

-- 5. RSVPs (Public insert allowed on published invites; host read/export via workspace ownership)
create table rsvps (
  id uuid primary key default gen_random_uuid(),
  invitation_id uuid references invitations(id) on delete cascade not null,
  guest_name text not null,
  status text not null check (status in ('attending', 'declined')),
  adults_count int not null default 1 check (adults_count >= 0 and adults_count <= 20),
  children_count int not null default 0 check (children_count >= 0 and children_count <= 20),
  attending_event_ids jsonb not null default '[]'::jsonb,
  message text,
  created_at timestamptz not null default now()
);

-- 6. Orders / Payments
create table orders (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid references workspaces(id) on delete cascade not null,
  invitation_id uuid references invitations(id) on delete set null,
  order_type text not null check (order_type in ('single_standard', 'single_signature', 'planner_pack_5')),
  amount_inr int not null,
  razorpay_order_id text unique,
  razorpay_payment_id text,
  status text not null check (status in ('created', 'paid', 'failed')) default 'created',
  created_at timestamptz not null default now()
);
```

### RLS Rules Summary
- `workspaces`, `invitations`, `events`, `guest_links`, `orders`: Full CRUD for authenticated users where `workspace.owner_id = auth.uid()`.
- Public Read: Anyone can `SELECT` from `invitations` and `events` when `status = 'published'` (or via `/preview/[id]` using the UUID directly).
- Public Insert on `rsvps`: Anyone can `INSERT` into `rsvps` if the target `invitation_id` has `status = 'published'`. Only the workspace owner can `SELECT` or `DELETE` RSVPs.

---

## 4. TypeScript Data Contract (`InvitationContent`)

Keep template rendering purely driven by this typed JSON structure inside `invitations.content_json`:

```ts
export type TemplateId = 'royal-heritage' | 'ivory-minimalist' | 'temple-lotus';

export interface InvitationContent {
  couple: {
    partner1Name: string;
    partner1Parents: string; // e.g. "Son of Khushal & Deepa Sharma"
    partner1PhotoUrl?: string;
    partner2Name: string;
    partner2Parents: string;
    partner2PhotoUrl?: string;
    heroPhotoUrl?: string;
    hashtag?: string; // e.g. "#PriyaWedsArjun"
  };
  primaryDateIso: string; // Used for Countdown & Hero date display
  story: {
    headline: string;
    message: string;
    youtubeUrl?: string;
  };
  venueGuide: {
    mainVenueName: string;
    address: string;
    mapsUrl: string;
    travelNotes: string[]; // Bullet points (dress code, parking, arrival time)
  };
  livestream?: {
    enabled: boolean;
    url?: string;
    note?: string;
  };
  galleryUrls: string[]; // Up to 10 compressed WebP URLs
  music: {
    enabled: boolean;
    trackId: 'shehnai-royal' | 'acoustic-love' | 'flute-serene' | 'none';
  };
  branding?: {
    customFooterText?: string; // Only applied if invitation.is_whitelabel === true
  };
}
```

---

## 5. UX & Engineering Quality Bar (Critical Requirements)

1. **Dynamic `?to=` Personalization (Must Actually Work):**
   - Reading `?to=Rahul%20Sharma` on `/i/[slug]` or `/preview/[id]` MUST:
     - Render a personalized greeting pill/line on the Splash screen and Hero (`"Warmly inviting Rahul Sharma"`).
     - Pre-fill the RSVP `"Your Name"` field with `"Rahul Sharma"`.
   - Also support `?g=[token]` lookup against `guest_links` if present.
2. **Mobile & In-App Browser Safety (WhatsApp Browser):**
   - Audio playback MUST ONLY trigger inside the `"Open Invitation"` button click handler (`audioRef.current.play()`). Never attempt raw autoplay on page load.
   - Floating bottom controls (like the `Sound On/Off` pill and any `Preview Watermark` bar) MUST NOT overlap the RSVP submit button or form fields—add bottom padding (`pb-24`) to the footer and keep sticky UI minimal.
3. **Instant Lightbox Gallery:**
   - Preload adjacent gallery images (`idx - 1`, `idx + 1`) when the lightbox modal opens so there are no blank/spinner states.
4. **Dynamic WhatsApp OpenGraph Previews (`/i/[slug]`):**
   - Implement Next.js `generateMetadata()` on `/i/[slug]` so sharing the link in WhatsApp displays the couple's names, wedding date, and `heroPhotoUrl` as the preview thumbnail.
5. **Seeded Live Demos (No Login Required to Explore):**
   - Pre-seed 3 polished demo invitations (`/demo/royal-heritage`, `/demo/ivory-minimalist`, `/demo/temple-lotus`) with consistent sample data (no mismatched placeholder names!).

---

## 6. Sprint-by-Sprint Coding Agent Prompt Pack

Copy and paste these prompts **one sprint at a time** into Antigravity:

### Sprint 1 (Days 1–2): Foundation & Database
> *"Read `MVP_SPEC.md`. Build ONLY Sprint 1: Initialize a Next.js (App Router, TypeScript, Tailwind CSS) project in this workspace with Framer Motion, Lucide React, and `@supabase/ssr`. Create the Supabase SQL migration file (`supabase/migrations/001_init.sql`) matching Section 3 including RLS policies, plus TypeScript types (`src/types/invitation.ts`) matching Section 4. Configure `.env.example`, Supabase browser/server clients, and a clean Auth flow (Google + Email Magic Link) that auto-creates a default `personal` workspace on first sign-in."*

### Sprint 2 (Days 3–5): Invitation Renderer + 3 Templates + Demos
> *"Read `MVP_SPEC.md`. Build ONLY Sprint 2: Create the config-driven Invitation Renderer component (`src/components/invite/InviteRenderer.tsx`) and 3 theme presets (`royal-heritage`, `ivory-minimalist`, `temple-lotus`). Include: Splash cover reveal + user-triggered audio toggle, Hero, Couple & Parents, Multi-event cards with Google Maps links, Live Countdown, 10-photo WebP Lightbox with adjacent image preloading, YouTube embed, Venue & Travel notes, working `?to=` personalization (greeting + RSVP prefill), interactive RSVP submission API (`POST /api/rsvp`), WhatsApp/Calendar/Copy Link share bar, and dynamic `generateMetadata()` for WhatsApp OG previews. Wire `/i/[slug]`, `/preview/[id]`, and 3 seeded `/demo/[template]` routes."*

### Sprint 3 (Days 6–8): Split-Screen Builder + Host & Planner Dashboard
> *"Read `MVP_SPEC.md`. Build ONLY Sprint 3: Build `/dashboard` supporting both `personal` and `agency` (Wedding Planner) workspaces (with a workspace switcher and 'Create Agency Workspace' modal so planners can manage multiple client invitations). Build `/builder/[id]` with a split-screen UI: left-side step-by-step form wizard (Couple, Events CRUD, Photo uploader with client-side `browser-image-compression` to WebP, Music & Template picker) and right-side live responsive preview pane (Mobile/Desktop toggle) with auto-save and 'Copy Preview Link'. Build `/dashboard/[id]/rsvps` showing live RSVP stats, attending/declined filter, blessings, CSV export, and a quick `?to=` WhatsApp invite link generator."*

### Sprint 4 (Days 9–10): Razorpay Checkout & Publish Unlock
> *"Read `MVP_SPEC.md`. Build ONLY Sprint 4: Implement Razorpay checkout (`POST /api/checkout/create-order` and `POST /api/checkout/verify`) supporting `single_standard` (₹999), `single_signature` (₹1,999), and `planner_pack_5` (₹6,999, adds 5 credits to `workspaces.credits_balance`), plus a 'Publish using 1 Planner Credit' action. Include `NEXT_PUBLIC_MOCK_PAYMENTS=true` support so the full unlock flow (`draft` -> `published`, watermark removal, custom slug validation) can be tested end-to-end without live Razorpay keys."*

### Sprint 5 (Days 11–14): Landing Page, Polish & Launch QA
> *"Read `MVP_SPEC.md`. Build ONLY Sprint 5: Build a high-converting homepage (`/`) showcasing the 3 live interactive template demos, Individual vs. Wedding Planner pricing cards, feature comparison, and instant 'Start Building Free' CTA. Audit all mobile viewports (375px wide) for zero overlapping sticky pills, verify `npm run build` passes with zero TypeScript/ESLint errors, and write a `README.md` with exact setup & deployment steps."*
