-- =========================================
-- CLEANUP
-- =========================================

drop trigger if exists on_auth_user_created on auth.users;
drop function if exists public.handle_new_user;

drop policy if exists "Profiles are viewable by everyone" on profiles;
drop policy if exists "Users can insert their own profile" on profiles;
drop policy if exists "Users can update their profile" on profiles;

drop table if exists profiles;

drop policy if exists "Avatar images are publicly accessible." on storage.objects;
drop policy if exists "Users can upload avatar." on storage.objects;
drop policy if exists "Users can update avatar." on storage.objects;

--delete from storage.buckets where id = 'avatars';


-- =========================================
-- TABLE: PROFILES
-- =========================================

create table public.profiles (

  id uuid primary key references auth.users(id) on delete cascade,

  email text not null,

  username text unique,
  name text,

  avatar_url text,

  bio text,
  website text,
  location text,

  phone text,
  country_code text,

  provider text,

  role text default 'user',

  email_verified boolean default false,

  onboarding_completed boolean default false,

  last_login timestamptz,

  created_at timestamptz default now(),
  updated_at timestamptz default now()

);


-- =========================================
-- ENABLE RLS
-- =========================================

alter table public.profiles enable row level security;


-- =========================================
-- POLICIES
-- =========================================

create policy "Profiles are public"
on public.profiles
for select
using (true);


create policy "Users can insert their profile"
on public.profiles
for insert
with check (
  auth.uid() = id
);


create policy "Users can update their profile"
on public.profiles
for update
using (
  auth.uid() = id
);


-- =========================================
-- FUNCTION: CREATE PROFILE
-- =========================================

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$

declare

  user_name text;
  user_avatar text;
  user_provider text;
  generated_username text;

begin

  user_provider := new.raw_app_meta_data ->> 'provider';

  user_name := coalesce(
    new.raw_user_meta_data ->> 'full_name',
    new.raw_user_meta_data ->> 'name',
    new.raw_user_meta_data ->> 'user_name',
    split_part(new.email, '@', 1)
  );

  user_avatar := coalesce(
    new.raw_user_meta_data ->> 'avatar_url',
    new.raw_user_meta_data ->> 'picture'
  );

  generated_username := lower(
    regexp_replace(user_name, '[^a-zA-Z0-9]', '', 'g')
  );

  insert into public.profiles (

    id,
    email,

    name,
    username,

    avatar_url,

    provider,

    email_verified,

    created_at,
    updated_at

  )

  values (

    new.id,
    new.email,

    user_name,
    generated_username,

    user_avatar,

    user_provider,

    coalesce(
    (new.raw_user_meta_data ->> 'email_verified')::boolean,
    new.confirmed_at is not null,
    false
  ),


    now(),
    now()

  );

  return new;

end;
$$;


-- =========================================
-- TRIGGER
-- =========================================

create trigger on_auth_user_created
after insert on auth.users
for each row
execute procedure public.handle_new_user();


-- =========================================
-- STORAGE BUCKET
-- =========================================

insert into storage.buckets (id, name, public)
values ('avatars', 'avatars', true);


-- =========================================
-- STORAGE POLICIES
-- =========================================

create policy "Avatar images public read"
on storage.objects
for select
using (bucket_id = 'avatars');


create policy "Users can upload avatar"
on storage.objects
for insert
with check (
  bucket_id = 'avatars'
  and auth.uid() = owner
);


create policy "Users can update avatar"
on storage.objects
for update
using (
  auth.uid() = owner
)
with check (
  bucket_id = 'avatars'
);