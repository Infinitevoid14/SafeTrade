# SafeTrade: public version

A static website plus a Supabase database. No server to run.

## Set up (about 15 minutes)

1. Create a free project at supabase.com.
2. Open **SQL Editor**, paste all of `schema.sql`, and run it.
3. Open **Project Settings > API**. Copy the **Project URL** and the **anon public** key.
4. In `index.html`, replace `YOUR_SUPABASE_URL` and `YOUR_SUPABASE_ANON_KEY` with those two values. The anon key is meant to be public. The security rules in `schema.sql` are what protect the data. Never put the `service_role` key in this file.
5. Upload the folder to a static host: Cloudflare Pages, Netlify or Vercel. Drag-and-drop works on Netlify.
6. Add your domain in the host's settings.

## Moderating reports

New reports arrive as `pending` and stay hidden. In the admin page (or, if you prefer, in Supabase **Table Editor > reports**), filter `status = pending`, read each one, and change `status` to `approved` or `rejected`. Visitors never see pending or rejected reports.

## Bot protection (Cloudflare Turnstile)

Reports and disputes are now sent through a small Supabase function that checks Turnstile on the server before saving anything. Do these steps in order:

1. In the Cloudflare dashboard, open **Turnstile > Add widget**. Add your domain, choose **Managed**, and copy the **site key** and the **secret key**. The site key is public. The secret key must stay private.
2. Put the site key in `index.html` (`turnstileSiteKey`).
3. Install the Supabase CLI, log in, and link your project: `supabase login` then `supabase link --project-ref YOUR_PROJECT_REF`.
4. Save the secret and deploy the function from this folder:
   `supabase secrets set TURNSTILE_SECRET=YOUR_SECRET_KEY`
   `supabase functions deploy submit`
   Optional, after you have a domain: `supabase secrets set ALLOWED_ORIGIN=https://yourdomain.com`
5. Test the site: submit a report and a dispute. They should appear as `pending` and `open` in Supabase.
6. Only then run `schema-turnstile.sql`. This removes the direct-insert back door, so the function is the only way in. If you skip this step, a bot with your public key can still bypass Turnstile.

To test before you have a domain, Cloudflare provides test keys: site key `1x00000000000000000000AA` (always passes) with secret `1x0000000000000000000000000000000AA`. Switch to your real keys before launch.

## Languages

The main page is available in English, French, Spanish and Portuguese. It picks the visitor's browser language and remembers their choice. All the text lives in `i18n.js`.

- To improve a translation, edit that line in `i18n.js`.
- To add a language, copy the `en` block, translate each line, add the two-letter code to the language menu in `index.html`, and you are done. Arabic and other right-to-left languages also need layout changes.
- Please have a native speaker read the French, Spanish and Portuguese before launch, especially the scam wording. The Portuguese leans Brazilian and the Spanish is neutral.
- The Terms, Privacy and admin pages are English only. Translate the legal pages only with a lawyer, because the translation is what people will rely on.

## Admin page (moderate without the dashboard)

`admin.html` lists pending reports and open disputes with one-click actions: approve, reject, mark disputed, keep or reject a disputed report.

1. In Supabase, go to **Authentication > Sign In / Providers > Email** and turn off **Allow new users to sign up**.
2. Go to **Authentication > Users > Add user** and create your own account with a strong password.
3. Open `schema-admin.sql`, replace `you@example.com` with that email, and run it in the SQL Editor (after `schema.sql`). This makes your account the only admin. Even if someone else could sign in, the database refuses to show them anything.
4. Put the same URL and anon key at the top of `admin.html`.
5. Upload it with the rest. Open `yourdomain.com/admin.html`. The page tells search engines not to list it.

For extra safety, put the admin page behind Cloudflare Access or a similar login gate, and use a password manager for your password.

## Handling disputes

Every "Dispute this report" click adds a row to the `disputes` table, which only you can read. In **Table Editor > disputes**, filter `status = open`. For each one:

1. Read the details and, if an email was given, reply to ask for proof.
2. Decide: keep the report, edit it, or set the report's `status` to `rejected` to remove it.
3. To show visitors a report is being looked at, set `disputed = true` on that report. It then displays a "Disputed" label. Set it back to `false` when you're done.
4. Set the dispute's `status` to `resolved`.

Answer disputes quickly. A clear, fair process protects both visitors and you.

## Before you launch

- Open `terms.html` and `privacy.html`, fill in every highlighted placeholder (name, contact email, country, database region, hosting provider, reply and retention times), then have a lawyer review them for the countries you serve. They are templates, not legal advice. Remove the comment at the top of each file when done.
- Decide how you will handle disputes. People and businesses named in reports will contact you.
- Tell reporters not to include their own personal details or other people's private data.
- Reject reports that name private individuals with no evidence. Naming a number or account is lower risk than naming a person.

## Improvements, in order

1. Add more languages (Arabic and Hindi first) and translate the legal pages with a lawyer.
