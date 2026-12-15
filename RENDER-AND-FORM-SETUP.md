# Render routing and enquiry form setup

## Fix direct-route 404s on Render

This is a Vite + React Router single-page app. In the existing Render Static Site, open **Settings → Redirects/Rewrites** and add:

- Source: `/*`
- Destination: `/index.html`
- Action: `Rewrite`

Save the rule and redeploy. This lets direct visits and refreshes on `/services/...`, `/guides/...` and `/policies/...` load the app router rather than returning a CDN 404. Do not use Redirect; use Rewrite so the browser keeps the requested URL.

## Enable real enquiry submissions

The enquiry form inserts records into the Supabase table `enquiry_submissions`. Before the form can submit:

1. Create or select the Supabase project.
2. Run the SQL migration in `supabase/migrations/20261211175336_create_enquiry_submissions.sql.sql` in the Supabase SQL Editor.
3. In the local project, create `.env` from `.env.example` and set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
4. Add the same two variables to the existing Render Static Site under **Environment**.
5. Trigger a new deploy, because Vite embeds `VITE_` variables at build time.

Only the public anon key belongs in the frontend. Never put a Supabase service-role key in a Vite environment variable or browser code.

## Test the submission

Submit a test enquiry with a business name, valid work email, region, service mode, system and both consent boxes checked. Confirm a row appears in Supabase Table Editor under `enquiry_submissions`. Then test the validation errors and a submission with consent unchecked.

If Supabase is not configured or the migration/policies have not been applied, the form intentionally shows an error instead of pretending the enquiry was sent.
