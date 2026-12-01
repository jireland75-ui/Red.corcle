-- Red Circle Media: initial multi-tenant foundation.
-- Review in a non-production Supabase project before applying to production.
create extension if not exists pgcrypto;

create table if not exists public.organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  created_at timestamptz not null default now()
);

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.memberships (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('super_admin','admin','project_manager','creative','marketing','customer')),
  created_at timestamptz not null default now(),
  unique (organization_id, user_id)
);

create table if not exists public.clients (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  name text not null,
  email text,
  status text not null default 'prospect' check (status in ('prospect','active','inactive')),
  created_at timestamptz not null default now()
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  client_id uuid references public.clients(id) on delete set null,
  name text not null,
  description text,
  status text not null default 'planned' check (status in ('planned','active','on_hold','completed','archived')),
  due_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references public.organizations(id) on delete set null,
  actor_user_id uuid references auth.users(id) on delete set null,
  action text not null,
  entity_type text not null,
  entity_id uuid,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists memberships_user_idx on public.memberships(user_id);
create index if not exists clients_org_idx on public.clients(organization_id);
create index if not exists projects_org_idx on public.projects(organization_id);
create index if not exists projects_client_idx on public.projects(client_id);

create or replace function public.is_org_member(target_org uuid)
returns boolean language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.memberships m where m.organization_id = target_org and m.user_id = auth.uid()) $$;

create or replace function public.has_org_role(target_org uuid, allowed_roles text[])
returns boolean language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.memberships m where m.organization_id = target_org and m.user_id = auth.uid() and m.role = any(allowed_roles)) $$;

alter table public.organizations enable row level security;
alter table public.profiles enable row level security;
alter table public.memberships enable row level security;
alter table public.clients enable row level security;
alter table public.projects enable row level security;
alter table public.audit_logs enable row level security;

create policy "members can view their organizations" on public.organizations for select using (public.is_org_member(id));
create policy "users can view own profile" on public.profiles for select using (id = auth.uid());
create policy "users can update own profile" on public.profiles for update using (id = auth.uid()) with check (id = auth.uid());
create policy "members can view memberships in their org" on public.memberships for select using (public.is_org_member(organization_id));
create policy "admins manage memberships" on public.memberships for all using (public.has_org_role(organization_id, array['super_admin','admin'])) with check (public.has_org_role(organization_id, array['super_admin','admin']));
create policy "members can view clients" on public.clients for select using (public.is_org_member(organization_id));
create policy "admins and marketing can manage clients" on public.clients for all using (public.has_org_role(organization_id, array['super_admin','admin','marketing'])) with check (public.has_org_role(organization_id, array['super_admin','admin','marketing']));
create policy "members can view projects" on public.projects for select using (public.is_org_member(organization_id));
create policy "authorized team can manage projects" on public.projects for all using (public.has_org_role(organization_id, array['super_admin','admin','project_manager'])) with check (public.has_org_role(organization_id, array['super_admin','admin','project_manager']));
create policy "admins can view audit logs" on public.audit_logs for select using (public.has_org_role(organization_id, array['super_admin','admin']));

-- Intentionally no public signup-to-organization policy or seeded admin account.
-- Provision the first organization and administrator through a trusted, reviewed server-side process.
