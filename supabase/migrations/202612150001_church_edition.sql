-- Wende Nyasaye Church Edition: initial multi-church schema.
-- Run this migration in the Supabase SQL Editor after reviewing it.

create table if not exists public.churches (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 2 and 160),
  created_at timestamptz not null default now()
);

create table if not exists public.church_memberships (
  id uuid primary key default gen_random_uuid(),
  church_id uuid not null references public.churches(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null default 'viewer' check (role in ('owner', 'admin', 'editor', 'viewer')),
  created_at timestamptz not null default now(),
  unique (church_id, user_id)
);

create table if not exists public.church_collections (
  id uuid primary key default gen_random_uuid(),
  church_id uuid not null references public.churches(id) on delete cascade,
  name text not null check (char_length(trim(name)) between 1 and 120),
  description text not null default '',
  created_by uuid not null references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.church_collection_hymns (
  id uuid primary key default gen_random_uuid(),
  collection_id uuid not null references public.church_collections(id) on delete cascade,
  hymn_number integer not null check (hymn_number > 0),
  position integer not null default 0 check (position >= 0),
  added_at timestamptz not null default now(),
  unique (collection_id, hymn_number)
);

create index if not exists church_memberships_user_id_idx on public.church_memberships(user_id);
create index if not exists church_collections_church_id_idx on public.church_collections(church_id);
create index if not exists church_collection_hymns_collection_id_idx on public.church_collection_hymns(collection_id);

create or replace function public.is_church_member(target_church uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.church_memberships
    where church_id = target_church and user_id = auth.uid()
  );
$$;

create or replace function public.has_church_role(target_church uuid, allowed_roles text[])
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.church_memberships
    where church_id = target_church
      and user_id = auth.uid()
      and role = any(allowed_roles)
  );
$$;

alter table public.churches enable row level security;
alter table public.church_memberships enable row level security;
alter table public.church_collections enable row level security;
alter table public.church_collection_hymns enable row level security;

drop policy if exists "Members can view their churches" on public.churches;
create policy "Members can view their churches"
on public.churches for select to authenticated
using (public.is_church_member(id));

drop policy if exists "Owners and admins can update their churches" on public.churches;
create policy "Owners and admins can update their churches"
on public.churches for update to authenticated
using (public.has_church_role(id, array['owner','admin']))
with check (public.has_church_role(id, array['owner','admin']));

drop policy if exists "Members can view church memberships" on public.church_memberships;
create policy "Members can view church memberships"
on public.church_memberships for select to authenticated
using (user_id = auth.uid() or public.has_church_role(church_id, array['owner','admin']));

drop policy if exists "Owners and admins can manage memberships" on public.church_memberships;
create policy "Owners and admins can manage memberships"
on public.church_memberships for all to authenticated
using (public.has_church_role(church_id, array['owner','admin']))
with check (public.has_church_role(church_id, array['owner','admin']));

drop policy if exists "Church members can view collections" on public.church_collections;
create policy "Church members can view collections"
on public.church_collections for select to authenticated
using (public.is_church_member(church_id));

drop policy if exists "Church editors can create collections" on public.church_collections;
create policy "Church editors can create collections"
on public.church_collections for insert to authenticated
with check (
  created_by = auth.uid()
  and public.has_church_role(church_id, array['owner','admin','editor'])
);

drop policy if exists "Church editors can update collections" on public.church_collections;
create policy "Church editors can update collections"
on public.church_collections for update to authenticated
using (public.has_church_role(church_id, array['owner','admin','editor']))
with check (public.has_church_role(church_id, array['owner','admin','editor']));

drop policy if exists "Church admins can delete collections" on public.church_collections;
create policy "Church admins can delete collections"
on public.church_collections for delete to authenticated
using (public.has_church_role(church_id, array['owner','admin']));

drop policy if exists "Church members can view collection hymns" on public.church_collection_hymns;
create policy "Church members can view collection hymns"
on public.church_collection_hymns for select to authenticated
using (
  exists (
    select 1 from public.church_collections c
    where c.id = collection_id and public.is_church_member(c.church_id)
  )
);

drop policy if exists "Church editors can manage collection hymns" on public.church_collection_hymns;
create policy "Church editors can manage collection hymns"
on public.church_collection_hymns for all to authenticated
using (
  exists (
    select 1 from public.church_collections c
    where c.id = collection_id
      and public.has_church_role(c.church_id, array['owner','admin','editor'])
  )
)
with check (
  exists (
    select 1 from public.church_collections c
    where c.id = collection_id
      and public.has_church_role(c.church_id, array['owner','admin','editor'])
  )
);

-- Create a church workspace and owner membership when an administrator signs up.
create or replace function public.handle_new_church_admin()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  requested_church_name text;
  new_church_id uuid;
begin
  requested_church_name := trim(coalesce(new.raw_user_meta_data ->> 'church_name', ''));

  if coalesce(new.raw_user_meta_data ->> 'account_type', '') = 'church_admin'
     and char_length(requested_church_name) between 2 and 160 then
    insert into public.churches (name)
    values (requested_church_name)
    returning id into new_church_id;

    insert into public.church_memberships (church_id, user_id, role)
    values (new_church_id, new.id, 'owner');
  end if;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created_church on auth.users;
create trigger on_auth_user_created_church
after insert on auth.users
for each row execute procedure public.handle_new_church_admin();
