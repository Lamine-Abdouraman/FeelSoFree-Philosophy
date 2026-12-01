-- Feel So Free – Supabase schema.
-- Run once in the Supabase dashboard: SQL Editor → New query → paste → Run.

-- One row per user: profile, preferences and favorites as JSON (see src/lib/account.ts).
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  invite_code text unique,
  invited_by text,
  updated_at timestamptz not null default now()
);

-- Row level security: every user can only see and change their own row.
alter table public.profiles enable row level security;

drop policy if exists "Own profile: read" on public.profiles;
create policy "Own profile: read" on public.profiles
  for select to authenticated using ((select auth.uid()) = id);

drop policy if exists "Own profile: insert" on public.profiles;
create policy "Own profile: insert" on public.profiles
  for insert to authenticated with check ((select auth.uid()) = id);

drop policy if exists "Own profile: update" on public.profiles;
create policy "Own profile: update" on public.profiles
  for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

-- How many people signed up with my invite code (without exposing their profiles).
create or replace function public.invite_count()
returns integer
language sql
stable
security definer
set search_path = ''
as $$
  select count(*)::integer
  from public.profiles p
  where p.invited_by = (select invite_code from public.profiles where id = (select auth.uid()))
    and p.id <> (select auth.uid());
$$;

-- Whether an invite code exists – lets the app validate a code a friend typed in.
create or replace function public.invite_code_exists(code text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.profiles where invite_code = upper(code));
$$;

-- Lets a signed-in user delete their own account (App Store requirement). Cascades to profiles.
create or replace function public.delete_user()
returns void
language sql
security definer
set search_path = ''
as $$
  delete from auth.users where id = (select auth.uid());
$$;

revoke execute on function public.invite_count() from public, anon;
revoke execute on function public.delete_user() from public, anon;
revoke execute on function public.invite_code_exists(text) from public;
grant execute on function public.invite_count() to authenticated;
grant execute on function public.delete_user() to authenticated;
grant execute on function public.invite_code_exists(text) to anon, authenticated;
