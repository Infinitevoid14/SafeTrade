-- SafeTrade admin access. Run AFTER schema.sql.
-- 1) In Supabase: Authentication > Users > Add user (your email and a strong password).
-- 2) Replace the email below with that email, then run this whole file.

create table public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);
alter table public.admins enable row level security;
-- No policies on admins: nobody can read or change it from the website.

create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
stable
as $$ select exists (select 1 from public.admins where user_id = auth.uid()) $$;

grant execute on function public.is_admin() to authenticated;

insert into public.admins (user_id)
select id from auth.users where email = 'you@example.com';

create policy "admin reads reports" on public.reports
  for select to authenticated using (public.is_admin());
create policy "admin updates reports" on public.reports
  for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin deletes reports" on public.reports
  for delete to authenticated using (public.is_admin());

create policy "admin reads disputes" on public.disputes
  for select to authenticated using (public.is_admin());
create policy "admin updates disputes" on public.disputes
  for update to authenticated using (public.is_admin()) with check (public.is_admin());
