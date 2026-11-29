# Bramstone Atthill website

Astro static site for Bramstone Atthill, London lettings and managing agents.
Brand: Garden Square (see brand/brand-guide.md in the project files). Page plan: SEO brief.

## Run locally
    npm install
    cp .env.example .env   # add the Supabase URL and publishable key
    npm run dev

## Where things live
- `src/data/site.ts`: phone, email, address, hours, memberships, fee. Every TODO is a placeholder to confirm.
- `src/pages/`: one file per page (services, areas, valuation, contact, guides).
- `src/scripts/forms.ts`: sends enquiry and valuation forms to Supabase.
- `supabase/migrations/`: the two form tables. Public visitors can insert only.

## Forms
Submissions go to `bramstone_enquiries` and `bramstone_valuation_requests` in the
Supabase project "GreenLight" (temporary home while the free plan is full).
Read them in the Supabase dashboard, Table editor.

## Going live
Set `PUBLIC_SITE_ENV=production` in Vercel to remove the preview banner and the noindex tag,
and update `site` in astro.config.mjs and src/data/site.ts to the real domain.
