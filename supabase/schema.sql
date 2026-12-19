-- Run this once in your Supabase project's SQL Editor.
create table if not exists public.student_workspaces (
  user_id uuid primary key references auth.users (id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.student_workspaces enable row level security;

-- A student can access only their own workspace. The client never receives a service-role key.
drop policy if exists "Students can read their own workspace" on public.student_workspaces;
create policy "Students can read their own workspace"
  on public.student_workspaces for select to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Students can create their own workspace" on public.student_workspaces;
create policy "Students can create their own workspace"
  on public.student_workspaces for insert to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "Students can update their own workspace" on public.student_workspaces;
create policy "Students can update their own workspace"
  on public.student_workspaces for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
