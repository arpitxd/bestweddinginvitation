-- 001_init.sql
-- Phase 1 MVP Database Schema & RLS Policies

-- Extensions
create extension if not exists "pgcrypto";

-- ============================================================================
-- 1. Tables
-- ============================================================================

-- 1. Workspaces (Supports both B2C Individuals and B2B Wedding Planners)
create table if not exists public.workspaces (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references auth.users(id) on delete cascade not null,
  type text not null check (type in ('personal', 'agency')) default 'personal',
  name text not null,
  agency_brand_name text,
  credits_balance int not null default 0,
  created_at timestamptz not null default now()
);

-- 2. Invitations
create table if not exists public.invitations (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid references public.workspaces(id) on delete cascade not null,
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
create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  invitation_id uuid references public.invitations(id) on delete cascade not null,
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
create table if not exists public.guest_links (
  id uuid primary key default gen_random_uuid(),
  invitation_id uuid references public.invitations(id) on delete cascade not null,
  guest_name text not null,
  phone text,
  token text unique not null,
  allowed_event_ids jsonb, -- null = all events visible
  created_at timestamptz not null default now()
);

-- 5. RSVPs (Public insert allowed on published invites; host read/export via workspace ownership)
create table if not exists public.rsvps (
  id uuid primary key default gen_random_uuid(),
  invitation_id uuid references public.invitations(id) on delete cascade not null,
  guest_name text not null,
  status text not null check (status in ('attending', 'declined')),
  adults_count int not null default 1 check (adults_count >= 0 and adults_count <= 20),
  children_count int not null default 0 check (children_count >= 0 and children_count <= 20),
  attending_event_ids jsonb not null default '[]'::jsonb,
  message text,
  created_at timestamptz not null default now()
);

-- 6. Orders / Payments
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid references public.workspaces(id) on delete cascade not null,
  invitation_id uuid references public.invitations(id) on delete set null,
  order_type text not null check (order_type in ('single_standard', 'single_signature', 'planner_pack_5')),
  amount_inr int not null,
  razorpay_order_id text unique,
  razorpay_payment_id text,
  status text not null check (status in ('created', 'paid', 'failed')) default 'created',
  created_at timestamptz not null default now()
);

-- ============================================================================
-- 2. Indexes & Triggers
-- ============================================================================

create index if not exists idx_workspaces_owner_id on public.workspaces(owner_id);
create index if not exists idx_invitations_workspace_id on public.invitations(workspace_id);
create index if not exists idx_invitations_slug on public.invitations(slug);
create index if not exists idx_events_invitation_sort on public.events(invitation_id, sort_order);
create index if not exists idx_guest_links_invitation_id on public.guest_links(invitation_id);
create index if not exists idx_guest_links_token on public.guest_links(token);
create index if not exists idx_rsvps_invitation_id on public.rsvps(invitation_id);
create index if not exists idx_orders_workspace_id on public.orders(workspace_id);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_invitations_updated_at on public.invitations;
create trigger trg_invitations_updated_at
  before update on public.invitations
  for each row
  execute function public.set_updated_at();

-- ============================================================================
-- 3. Row Level Security (RLS)
-- ============================================================================

alter table public.workspaces enable row level security;
alter table public.invitations enable row level security;
alter table public.events enable row level security;
alter table public.guest_links enable row level security;
alter table public.rsvps enable row level security;
alter table public.orders enable row level security;

-- Workspaces: Full CRUD for authenticated owner
create policy "workspaces_owner_all"
  on public.workspaces
  for all
  to authenticated
  using (owner_id = auth.uid())
  with check (owner_id = auth.uid());

-- Invitations: Full CRUD for authenticated workspace owner
create policy "invitations_owner_all"
  on public.invitations
  for all
  to authenticated
  using (
    exists (
      select 1 from public.workspaces w
      where w.id = invitations.workspace_id
        and w.owner_id = auth.uid()
    )
  )
  with check (
    exists (
      select 1 from public.workspaces w
      where w.id = invitations.workspace_id
        and w.owner_id = auth.uid()
    )
  );

-- Invitations: Public read when published
create policy "invitations_public_select_published"
  on public.invitations
  for select
  to anon, authenticated
  using (status = 'published');

-- Events: Full CRUD for authenticated workspace owner
create policy "events_owner_all"
  on public.events
  for all
  to authenticated
  using (
    exists (
      select 1
      from public.invitations i
      join public.workspaces w on w.id = i.workspace_id
      where i.id = events.invitation_id
        and w.owner_id = auth.uid()
    )
  )
  with check (
    exists (
      select 1
      from public.invitations i
      join public.workspaces w on w.id = i.workspace_id
      where i.id = events.invitation_id
        and w.owner_id = auth.uid()
    )
  );

-- Events: Public read when parent invitation is published
create policy "events_public_select_published"
  on public.events
  for select
  to anon, authenticated
  using (
    exists (
      select 1 from public.invitations i
      where i.id = events.invitation_id
        and i.status = 'published'
    )
  );

-- Guest Links: Full CRUD for authenticated workspace owner
create policy "guest_links_owner_all"
  on public.guest_links
  for all
  to authenticated
  using (
    exists (
      select 1
      from public.invitations i
      join public.workspaces w on w.id = i.workspace_id
      where i.id = guest_links.invitation_id
        and w.owner_id = auth.uid()
    )
  )
  with check (
    exists (
      select 1
      from public.invitations i
      join public.workspaces w on w.id = i.workspace_id
      where i.id = guest_links.invitation_id
        and w.owner_id = auth.uid()
    )
  );

-- RSVPs: Public insert allowed when target invitation is published
create policy "rsvps_public_insert_published"
  on public.rsvps
  for insert
  to anon, authenticated
  with check (
    exists (
      select 1 from public.invitations i
      where i.id = rsvps.invitation_id
        and i.status = 'published'
    )
  );

-- RSVPs: Workspace owner can read RSVPs
create policy "rsvps_owner_select"
  on public.rsvps
  for select
  to authenticated
  using (
    exists (
      select 1
      from public.invitations i
      join public.workspaces w on w.id = i.workspace_id
      where i.id = rsvps.invitation_id
        and w.owner_id = auth.uid()
    )
  );

-- RSVPs: Workspace owner can delete RSVPs
create policy "rsvps_owner_delete"
  on public.rsvps
  for delete
  to authenticated
  using (
    exists (
      select 1
      from public.invitations i
      join public.workspaces w on w.id = i.workspace_id
      where i.id = rsvps.invitation_id
        and w.owner_id = auth.uid()
    )
  );

-- Orders: Full CRUD for authenticated workspace owner
create policy "orders_owner_all"
  on public.orders
  for all
  to authenticated
  using (
    exists (
      select 1 from public.workspaces w
      where w.id = orders.workspace_id
        and w.owner_id = auth.uid()
    )
  )
  with check (
    exists (
      select 1 from public.workspaces w
      where w.id = orders.workspace_id
        and w.owner_id = auth.uid()
    )
  );
