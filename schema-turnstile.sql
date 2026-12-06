-- Run this AFTER you have deployed the "submit" function and tested it.
-- It closes the direct back door: from now on reports and disputes can only be created
-- through the function, which checks Cloudflare Turnstile first.
drop policy "public submits pending" on public.reports;
drop policy "public sends dispute" on public.disputes;
