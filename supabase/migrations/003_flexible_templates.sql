-- 003_flexible_templates.sql
-- Removes hardcoded template_id check constraint and adds 'single_template' order type

alter table public.invitations
  drop constraint if exists invitations_template_id_check;

alter table public.orders
  drop constraint if exists orders_order_type_check;

alter table public.orders
  add constraint orders_order_type_check
  check (
    order_type in (
      'single_template',
      'single_standard',
      'single_signature',
      'planner_pack_5'
    )
  );
