-- 003_credit_rpc.sql
-- Atomic workspace credit balance helpers for Sprint 4

create or replace function public.increment_workspace_credits(
  p_workspace_id uuid,
  p_delta int
)
returns int
language plpgsql
security definer
as $$
declare
  v_new_balance int;
begin
  update public.workspaces
  set credits_balance = credits_balance + p_delta
  where id = p_workspace_id
  returning credits_balance into v_new_balance;

  if not found then
    raise exception 'Workspace not found: %', p_workspace_id;
  end if;

  return v_new_balance;
end;
$$;

create or replace function public.decrement_workspace_credit(
  p_workspace_id uuid
)
returns int
language plpgsql
security definer
as $$
declare
  v_new_balance int;
begin
  update public.workspaces
  set credits_balance = credits_balance - 1
  where id = p_workspace_id
    and credits_balance >= 1
  returning credits_balance into v_new_balance;

  if not found then
    return -1;
  end if;

  return v_new_balance;
end;
$$;
