# Implementation and QA status

## Implemented in source
- React Router routes for service directory and service detail pages.
- Individual guide detail routes, linked from each guide card.
- Individual policy routes remain dynamic under `/policies/:slug`.
- Pricing and Contact pages added; About Us page retained and updated.
- Enquiry page no longer includes a website-source download card.
- Removed the old region selector component from the page flow; service delivery is disclosed in-page.
- Removed fictional named testimonials and replaced them with an explicit note that verified testimonials will be published only with client approval.
- Removed US field-partner / technician delivery claims. US consultancy and configuration are disclosed as remote/off-site from India; clients arrange physical US work independently.
- Removed general response-time promise from the FAQ and enquiry confirmation.
- Enquiry service modes now match the database constraint: `remote` and `india_onsite`.
- Added Render SPA rewrite and Supabase setup instructions in `RENDER-AND-FORM-SETUP.md`.

## Not yet verifiable in this build environment
- Production build and TypeScript checks could not run because the `vite` executable was not installed in the extracted project environment and `npm ci` did not complete before the environment timeout.
- Live enquiry submission cannot be confirmed without the owner's Supabase project URL/key and the migration being applied to that Supabase project.
- No live Render deployment was performed.

## Required before production
1. Run `npm ci`, `npm run typecheck`, `npm run build`, and `npm run lint` locally or in CI.
2. Configure `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in local `.env` and Render Environment.
3. Apply the SQL migration in Supabase.
4. In the existing Render Static Site, add rewrite `/*` → `/index.html` with action **Rewrite**.
5. Submit a test enquiry and verify the row appears in Supabase `enquiry_submissions`.
6. Test all navigation links and direct refreshes on `/services/:slug`, `/guides/:slug`, and `/policies/:slug`.
7. Replace any unverified company contact details or pricing claims only with confirmed business information.
8. Add real testimonials only after obtaining client-approved quotes and permission to publish names/logos.
