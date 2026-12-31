-- Aabha Trust: project media storage and privacy-conscious audit events.
-- Apply once in the Supabase SQL Editor after the initial schema migration.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'aabha-project-media',
  'aabha-project-media',
  true,
  8388608,
  array['image/jpeg','image/png','image/webp','image/avif']
)
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Project media is publicly viewable" on storage.objects;
create policy "Project media is publicly viewable"
on storage.objects for select
to anon, authenticated
using (bucket_id = 'aabha-project-media');

drop policy if exists "Content staff upload project media" on storage.objects;
create policy "Content staff upload project media"
on storage.objects for insert
to authenticated
with check (
  bucket_id = 'aabha-project-media'
  and (select public.can_manage_content())
);

drop policy if exists "Content staff update project media" on storage.objects;
create policy "Content staff update project media"
on storage.objects for update
to authenticated
using (
  bucket_id = 'aabha-project-media'
  and (select public.can_manage_content())
)
with check (
  bucket_id = 'aabha-project-media'
  and (select public.can_manage_content())
);

drop policy if exists "Content staff delete project media" on storage.objects;
create policy "Content staff delete project media"
on storage.objects for delete
to authenticated
using (
  bucket_id = 'aabha-project-media'
  and (select public.can_manage_content())
);

create or replace function public.write_aabha_audit_event()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  event_action text;
  event_status text;
  event_id uuid;
begin
  event_action := lower(tg_op);
  event_id := coalesce(new.id, old.id);
  if tg_op = 'DELETE' then
    event_status := null;
  else
    event_status := to_jsonb(new) ->> 'status';
  end if;

  insert into public.audit_logs (actor_id, action, entity_type, entity_id, metadata)
  values (
    (select auth.uid()),
    event_action,
    tg_table_name,
    event_id,
    jsonb_strip_nulls(jsonb_build_object('status', event_status))
  );

  if tg_op = 'DELETE' then return old; end if;
  return new;
end;
$$;

revoke all on function public.write_aabha_audit_event() from public;

drop trigger if exists audit_projects_changes on public.projects;
create trigger audit_projects_changes
after insert or update or delete on public.projects
for each row execute function public.write_aabha_audit_event();

drop trigger if exists audit_donation_changes on public.donations;
create trigger audit_donation_changes
after insert or update or delete on public.donations
for each row execute function public.write_aabha_audit_event();

drop trigger if exists audit_volunteer_changes on public.volunteer_applications;
create trigger audit_volunteer_changes
after insert or update or delete on public.volunteer_applications
for each row execute function public.write_aabha_audit_event();

drop trigger if exists audit_partner_changes on public.partner_enquiries;
create trigger audit_partner_changes
after insert or update or delete on public.partner_enquiries
for each row execute function public.write_aabha_audit_event();

drop trigger if exists audit_contact_changes on public.contact_messages;
create trigger audit_contact_changes
after insert or update or delete on public.contact_messages
for each row execute function public.write_aabha_audit_event();
