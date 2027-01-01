create extension if not exists pgcrypto with schema extensions;

create type public.listing_status as enum ('pending', 'published', 'rejected', 'removed');

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null default '',
  phone_e164 text,
  role text not null default 'landlord' check (role in ('landlord', 'admin')),
  created_at timestamptz not null default now(),
  constraint profiles_display_name_length check (char_length(display_name) <= 100),
  constraint profiles_phone_e164 check (phone_e164 is null or phone_e164 ~ '^\+2567[0-9]{8}$')
);

create table public.listings (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles (id) on delete cascade,
  title text not null check (char_length(title) between 5 and 80),
  type text not null check (char_length(type) between 2 and 60),
  area text not null check (char_length(area) between 2 and 80),
  rent integer not null check (rent > 0 and rent <= 100000000),
  beds smallint not null check (beds between 0 and 30),
  baths smallint not null check (baths between 0 and 30),
  description text not null check (char_length(description) between 20 and 2000),
  amenities text[] not null default '{}' check (cardinality(amenities) <= 20),
  phone_e164 text not null check (phone_e164 ~ '^\+2567[0-9]{8}$'),
  status public.listing_status not null default 'pending',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index listings_published_created_idx on public.listings (created_at desc) where status = 'published';
create index listings_owner_created_idx on public.listings (owner_id, created_at desc);

create function public.touch_listing_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger listings_touch_updated_at
  before update on public.listings
  for each row execute function public.touch_listing_updated_at();

create function public.create_landlord_profile()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'display_name', ''));
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.create_landlord_profile();

create function public.is_zuula_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles
    where id = (select auth.uid()) and role = 'admin'
  );
$$;

alter table public.profiles enable row level security;
alter table public.listings enable row level security;

revoke all on public.profiles from anon, authenticated;
grant select on public.profiles to authenticated;
grant update (display_name, phone_e164) on public.profiles to authenticated;

create policy "Users can read their own profile; admins can read all"
  on public.profiles for select to authenticated
  using (id = (select auth.uid()) or (select public.is_zuula_admin()));

create policy "Users can update their own profile"
  on public.profiles for update to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()));

revoke all on public.listings from anon, authenticated;
grant select on public.listings to anon, authenticated;
grant insert (owner_id, title, type, area, rent, beds, baths, description, amenities, phone_e164, status) on public.listings to authenticated;
grant update (title, type, area, rent, beds, baths, description, amenities, phone_e164, status, updated_at) on public.listings to authenticated;
grant delete on public.listings to authenticated;

create policy "Anyone can view published listings; owners and admins can view their queue"
  on public.listings for select to anon, authenticated
  using (status = 'published' or owner_id = (select auth.uid()) or (select public.is_zuula_admin()));

create policy "Landlords can submit their own pending listings"
  on public.listings for insert to authenticated
  with check (owner_id = (select auth.uid()) and status = 'pending');

create policy "Landlords can edit their pending listings; admins can review any listing"
  on public.listings for update to authenticated
  using ((owner_id = (select auth.uid()) and status = 'pending') or (select public.is_zuula_admin()))
  with check ((owner_id = (select auth.uid()) and status = 'pending') or (select public.is_zuula_admin()));

create policy "Landlords can delete their pending listings; admins can delete any listing"
  on public.listings for delete to authenticated
  using ((owner_id = (select auth.uid()) and status = 'pending') or (select public.is_zuula_admin()));
