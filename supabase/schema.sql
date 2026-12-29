-- Pratik Mishra Portfolio CMS
-- Run this in the Supabase SQL Editor for your project.

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text unique not null,
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;

drop policy if exists "Admins can read their own access" on public.admin_users;
create policy "Admins can read their own access"
on public.admin_users for select
to authenticated
using (auth.uid() = user_id);

create table if not exists public.site_content (
  id integer primary key check (id = 1),
  content jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

insert into public.site_content (id, content)
values (1, '{}'::jsonb)
on conflict (id) do nothing;

alter table public.site_content enable row level security;

drop policy if exists "Published portfolio is public" on public.site_content;
create policy "Published portfolio is public"
on public.site_content for select
to anon, authenticated
using (true);

drop policy if exists "Admins can manage portfolio content" on public.site_content;
create policy "Admins can manage portfolio content"
on public.site_content for all
to authenticated
using (
  exists (select 1 from public.admin_users where user_id = auth.uid())
)
with check (
  exists (select 1 from public.admin_users where user_id = auth.uid())
);

-- Publicly readable assets. Only allowlisted admins can upload or delete them.
insert into storage.buckets (id, name, public)
values ('portfolio-assets', 'portfolio-assets', true)
on conflict (id) do update set public = true;

drop policy if exists "Portfolio assets are public" on storage.objects;
create policy "Portfolio assets are public"
on storage.objects for select
to anon, authenticated
using (bucket_id = 'portfolio-assets');

drop policy if exists "Admins can upload portfolio assets" on storage.objects;
create policy "Admins can upload portfolio assets"
on storage.objects for insert
to authenticated
with check (
  bucket_id = 'portfolio-assets'
  and exists (select 1 from public.admin_users where user_id = auth.uid())
);

drop policy if exists "Admins can update portfolio assets" on storage.objects;
create policy "Admins can update portfolio assets"
on storage.objects for update
to authenticated
using (
  bucket_id = 'portfolio-assets'
  and exists (select 1 from public.admin_users where user_id = auth.uid())
)
with check (
  bucket_id = 'portfolio-assets'
  and exists (select 1 from public.admin_users where user_id = auth.uid())
);

drop policy if exists "Admins can delete portfolio assets" on storage.objects;
create policy "Admins can delete portfolio assets"
on storage.objects for delete
to authenticated
using (
  bucket_id = 'portfolio-assets'
  and exists (select 1 from public.admin_users where user_id = auth.uid())
);

-- ONE-TIME ADMIN SETUP
-- 1. Create your user in Supabase Dashboard > Authentication > Users.
-- 2. Copy that user's UUID, then run the statement below with your exact email:
-- insert into public.admin_users (user_id, email)
-- values ('PASTE-AUTH-USER-UUID-HERE', 'your-email@example.com');
-- Do not expose a Supabase service-role key in this frontend project.
