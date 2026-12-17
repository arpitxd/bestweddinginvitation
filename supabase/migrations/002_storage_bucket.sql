-- 002_storage_bucket.sql
-- Supabase Storage bucket & workspace-scoped RLS policies for invitation media

insert into storage.buckets (id, name, public)
values ('invitation-media', 'invitation-media', true)
on conflict (id) do update
  set public = true;

-- Public read access for published/preview invitation photos
create policy "invitation_media_public_read"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'invitation-media');

-- Authenticated workspace owners can upload into {workspace_id}/*
create policy "invitation_media_owner_insert"
  on storage.objects
  for insert
  to authenticated
  with check (
    bucket_id = 'invitation-media'
    and exists (
      select 1 from public.workspaces w
      where w.id::text = (storage.foldername(name))[1]
        and w.owner_id = auth.uid()
    )
  );

-- Authenticated workspace owners can update files in {workspace_id}/*
create policy "invitation_media_owner_update"
  on storage.objects
  for update
  to authenticated
  using (
    bucket_id = 'invitation-media'
    and exists (
      select 1 from public.workspaces w
      where w.id::text = (storage.foldername(name))[1]
        and w.owner_id = auth.uid()
    )
  )
  with check (
    bucket_id = 'invitation-media'
    and exists (
      select 1 from public.workspaces w
      where w.id::text = (storage.foldername(name))[1]
        and w.owner_id = auth.uid()
    )
  );

-- Authenticated workspace owners can delete files in {workspace_id}/*
create policy "invitation_media_owner_delete"
  on storage.objects
  for delete
  to authenticated
  using (
    bucket_id = 'invitation-media'
    and exists (
      select 1 from public.workspaces w
      where w.id::text = (storage.foldername(name))[1]
        and w.owner_id = auth.uid()
    )
  );
