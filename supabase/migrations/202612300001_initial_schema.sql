-- Aabha Trust: secure initial application schema
-- Apply once through Supabase SQL Editor. Do not add a public admin-signup path.

create extension if not exists pgcrypto;

create type public.app_role as enum ('super_admin', 'admin', 'editor', 'finance');
create type public.project_status as enum ('draft', 'published', 'archived');
create type public.submission_status as enum ('new', 'reviewing', 'accepted', 'declined', 'closed');
create type public.donation_status as enum ('pending', 'verified', 'rejected', 'refunded');

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  phone text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.app_role not null,
  created_at timestamptz not null default now(),
  unique (user_id, role)
);

-- These SECURITY DEFINER helpers read the protected role table without exposing it.
create or replace function public.has_any_staff_role()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.user_roles
    where user_id = (select auth.uid())
      and role in (
        'super_admin'::public.app_role,
        'admin'::public.app_role,
        'editor'::public.app_role,
        'finance'::public.app_role
      )
  );
$$;

create or replace function public.can_manage_content()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.user_roles
    where user_id = (select auth.uid())
      and role in (
        'super_admin'::public.app_role,
        'admin'::public.app_role,
        'editor'::public.app_role
      )
  );
$$;

create or replace function public.can_manage_finance()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.user_roles
    where user_id = (select auth.uid())
      and role in (
        'super_admin'::public.app_role,
        'admin'::public.app_role,
        'finance'::public.app_role
      )
  );
$$;

create or replace function public.is_trust_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.user_roles
    where user_id = (select auth.uid())
      and role in ('super_admin'::public.app_role, 'admin'::public.app_role)
  );
$$;

create table public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  summary text not null,
  description text,
  cover_image_url text,
  status public.project_status not null default 'draft',
  display_order integer not null default 0,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.donations (
  id uuid primary key default gen_random_uuid(),
  donor_name text not null,
  donor_email text,
  donor_phone text,
  amount numeric(12,2) not null check (amount > 0),
  currency text not null default 'INR' check (currency = 'INR'),
  payment_method text not null check (payment_method in ('upi', 'bank_transfer', 'other')),
  payment_reference text,
  status public.donation_status not null default 'pending',
  verified_by uuid references auth.users(id) on delete set null,
  verified_at timestamptz,
  internal_note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint verified_donation_has_verifier
    check (status <> 'verified' or (verified_by is not null and verified_at is not null))
);

create table public.volunteer_applications (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  phone text,
  area_of_interest text,
  availability text,
  message text,
  status public.submission_status not null default 'new',
  internal_note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.partner_enquiries (
  id uuid primary key default gen_random_uuid(),
  organisation_name text not null,
  contact_name text not null,
  email text not null,
  phone text,
  partnership_type text,
  message text not null,
  status public.submission_status not null default 'new',
  internal_note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  subject text,
  message text not null,
  status public.submission_status not null default 'new',
  internal_note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references auth.users(id) on delete set null,
  action text not null,
  entity_type text not null,
  entity_id uuid,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index projects_public_listing_idx
  on public.projects (status, display_order, created_at desc);
create index donations_status_created_idx
  on public.donations (status, created_at desc);
create index volunteer_applications_status_created_idx
  on public.volunteer_applications (status, created_at desc);
create index partner_enquiries_status_created_idx
  on public.partner_enquiries (status, created_at desc);
create index contact_messages_status_created_idx
  on public.contact_messages (status, created_at desc);
create index audit_logs_created_idx
  on public.audit_logs (created_at desc);

create trigger profiles_set_updated_at
before update on public.profiles
for each row execute function public.set_updated_at();
create trigger projects_set_updated_at
before update on public.projects
for each row execute function public.set_updated_at();
create trigger donations_set_updated_at
before update on public.donations
for each row execute function public.set_updated_at();
create trigger volunteer_applications_set_updated_at
before update on public.volunteer_applications
for each row execute function public.set_updated_at();
create trigger partner_enquiries_set_updated_at
before update on public.partner_enquiries
for each row execute function public.set_updated_at();
create trigger contact_messages_set_updated_at
before update on public.contact_messages
for each row execute function public.set_updated_at();

create or replace function public.handle_new_auth_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name)
  values (
    new.id,
    nullif(trim(coalesce(new.raw_user_meta_data ->> 'full_name', '')), '')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_auth_user();

-- Enable RLS on every application table.
alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;
alter table public.projects enable row level security;
alter table public.donations enable row level security;
alter table public.volunteer_applications enable row level security;
alter table public.partner_enquiries enable row level security;
alter table public.contact_messages enable row level security;
alter table public.audit_logs enable row level security;

-- Remove broad defaults, then grant only the operations used by the app.
revoke all on public.profiles, public.user_roles, public.projects,
  public.donations, public.volunteer_applications, public.partner_enquiries,
  public.contact_messages, public.audit_logs from anon, authenticated;

grant select, update on public.profiles to authenticated;
grant select on public.projects to anon, authenticated;
grant insert, update, delete on public.projects to authenticated;
grant insert on public.volunteer_applications, public.partner_enquiries,
  public.contact_messages to anon, authenticated;
grant select, update on public.volunteer_applications,
  public.partner_enquiries, public.contact_messages to authenticated;
grant select, update on public.donations to authenticated;
grant select on public.audit_logs to authenticated;

-- Profiles: users can read/update only their own profile; staff can read all.
create policy "Profiles readable by owner or staff"
on public.profiles for select to authenticated
using (id = (select auth.uid()) or (select public.has_any_staff_role()));

create policy "Users update own profile"
on public.profiles for update to authenticated
using (id = (select auth.uid()))
with check (id = (select auth.uid()));

-- user_roles intentionally has no client policies or client grants.
-- Role assignment is performed only by a trusted database owner/backend process.

create policy "Published projects are public"
on public.projects for select to anon, authenticated
using (status = 'published' or (select public.can_manage_content()));

create policy "Content staff create projects"
on public.projects for insert to authenticated
with check ((select public.can_manage_content()));

create policy "Content staff update projects"
on public.projects for update to authenticated
using ((select public.can_manage_content()))
with check ((select public.can_manage_content()));

create policy "Content staff delete projects"
on public.projects for delete to authenticated
using ((select public.can_manage_content()));

-- Donation rows are created only by a trusted server after payment reconciliation.
-- Finance/admin users may read and update them; the public cannot insert or read.
create policy "Finance staff read donations"
on public.donations for select to authenticated
using ((select public.can_manage_finance()));

create policy "Finance staff update donations"
on public.donations for update to authenticated
using ((select public.can_manage_finance()))
with check ((select public.can_manage_finance()));

-- Public form submissions can only create new records. Status/internal notes stay staff-only.
create policy "Public can submit volunteer application"
on public.volunteer_applications for insert to anon, authenticated
with check (status = 'new' and internal_note is null);

create policy "Staff read volunteer applications"
on public.volunteer_applications for select to authenticated
using ((select public.has_any_staff_role()));

create policy "Staff update volunteer applications"
on public.volunteer_applications for update to authenticated
using ((select public.has_any_staff_role()))
with check ((select public.has_any_staff_role()));

create policy "Public can submit partner enquiry"
on public.partner_enquiries for insert to anon, authenticated
with check (status = 'new' and internal_note is null);

create policy "Staff read partner enquiries"
on public.partner_enquiries for select to authenticated
using ((select public.has_any_staff_role()));

create policy "Staff update partner enquiries"
on public.partner_enquiries for update to authenticated
using ((select public.has_any_staff_role()))
with check ((select public.has_any_staff_role()));

create policy "Public can submit contact message"
on public.contact_messages for insert to anon, authenticated
with check (status = 'new' and internal_note is null);

create policy "Staff read contact messages"
on public.contact_messages for select to authenticated
using ((select public.has_any_staff_role()));

create policy "Staff update contact messages"
on public.contact_messages for update to authenticated
using ((select public.has_any_staff_role()))
with check ((select public.has_any_staff_role()));

create policy "Admins read audit logs"
on public.audit_logs for select to authenticated
using ((select public.is_trust_admin()));

-- No client INSERT/UPDATE/DELETE grants or policies for audit logs.
-- Server-side workflows must append audit events when privileged actions occur.

-- Restrict helper execution to application roles; the helpers reveal only the caller's role status.
revoke all on function public.has_any_staff_role() from public;
revoke all on function public.can_manage_content() from public;
revoke all on function public.can_manage_finance() from public;
revoke all on function public.is_trust_admin() from public;
grant execute on function public.has_any_staff_role() to anon, authenticated;
grant execute on function public.can_manage_content() to anon, authenticated;
grant execute on function public.can_manage_finance() to anon, authenticated;
grant execute on function public.is_trust_admin() to anon, authenticated;
