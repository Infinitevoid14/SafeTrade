-- SafeTrade database. Run once in Supabase: SQL Editor > New query > Run.
create table public.reports (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  subject_type text not null check (char_length(subject_type) <= 40),
  subject_value text not null check (char_length(subject_value) between 3 and 120),
  subject_key text not null check (char_length(subject_key) between 3 and 140),
  scam_kind text not null check (char_length(scam_kind) <= 40),
  description text not null check (char_length(description) between 10 and 600),
  country text check (char_length(country) <= 60),
  amount text check (char_length(amount) <= 30),
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  disputed boolean not null default false
);

create index reports_key_idx on public.reports (subject_key) where status = 'approved';
create index reports_recent_idx on public.reports (created_at desc) where status = 'approved';

alter table public.reports enable row level security;

-- Visitors can only read approved reports.
create policy "public reads approved" on public.reports
  for select to anon using (status = 'approved');

-- Visitors can only submit new reports, and they always start as pending.
create policy "public submits pending" on public.reports
  for insert to anon with check (status = 'pending' and disputed = false);

-- No update or delete policy for visitors: only you, in the Supabase dashboard, can approve or remove.

-- Disputes: anyone can send one, nobody but you can read them.
create table public.disputes (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  report_id uuid not null references public.reports(id) on delete cascade,
  reason text not null check (char_length(reason) <= 100),
  details text not null check (char_length(details) between 10 and 600),
  contact text check (char_length(contact) <= 120),
  status text not null default 'open' check (status in ('open','resolved'))
);

create index disputes_report_idx on public.disputes (report_id);

alter table public.disputes enable row level security;

create policy "public sends dispute" on public.disputes
  for insert to anon with check (status = 'open');

-- No select policy: visitors cannot read disputes or the emails in them.
-- If you already ran the first version of this file, run only this block plus:
--   alter table public.reports add column disputed boolean not null default false;
--   drop policy "public submits pending" on public.reports;
--   create policy "public submits pending" on public.reports for insert to anon with check (status = 'pending' and disputed = false);
