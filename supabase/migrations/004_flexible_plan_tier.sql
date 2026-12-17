-- 004_flexible_plan_tier.sql
-- Removes the hardcoded plan_tier check constraint so template-level tiers
-- (e.g. 'premium', 'royal', 'signature', 'template_unlock') can be stored cleanly.

alter table public.invitations
  drop constraint if exists invitations_plan_tier_check;
