-- Apply in the Supabase SQL editor after creating a project.
-- Row ownership is tied to Supabase Auth's authenticated user ID.
create table if not exists public.user_state (
  user_id uuid primary key references auth.users(id) on delete cascade,
  pantry jsonb not null default '[]'::jsonb,
  shopping jsonb not null default '[]'::jsonb,
  meal_plan jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now(),
  constraint pantry_is_array check (jsonb_typeof(pantry)='array'),
  constraint shopping_is_array check (jsonb_typeof(shopping)='array'),
  constraint meal_plan_is_array check (jsonb_typeof(meal_plan)='array'),
  constraint state_size_limit check (
    pg_column_size(pantry) <= 2000000 and
    pg_column_size(shopping) <= 2000000 and
    pg_column_size(meal_plan) <= 2000000
  )
);
alter table public.user_state enable row level security;
revoke all on public.user_state from anon;
grant select,insert,update,delete on public.user_state to authenticated;
drop policy if exists "User reads own state" on public.user_state;
create policy "User reads own state" on public.user_state for select to authenticated
  using ((select auth.uid()) = user_id);
drop policy if exists "User inserts own state" on public.user_state;
create policy "User inserts own state" on public.user_state for insert to authenticated
  with check ((select auth.uid()) = user_id);
drop policy if exists "User updates own state" on public.user_state;
create policy "User updates own state" on public.user_state for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
drop policy if exists "User deletes own state" on public.user_state;
create policy "User deletes own state" on public.user_state for delete to authenticated
  using ((select auth.uid()) = user_id);
-- No service-role key should ever be used in the browser.
