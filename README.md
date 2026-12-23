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
- `src/scripts/forms.ts`: sends enquiry and valuation forms to the email endpoint and to Supabase.
- `src/pages/api/notify.ts`: serverless function that emails each submission via Resend.
- `supabase/migrations/`: the two form tables. Public visitors can insert only.

## Forms
Each submission is emailed to `FORM_NOTIFY_TO` (via Resend, from `/api/notify`) and also saved to `bramstone_enquiries` and `bramstone_valuation_requests` in the
Supabase project "GreenLight" (temporary home while the free plan is full).
Read them in the Supabase dashboard, Table editor. The visitor sees success if either the
email or the database save works.

Email needs these Vercel environment variables (Production and Preview):
- `RESEND_API_KEY`: from resend.com, API Keys.
- `FORM_NOTIFY_TO`: the receiving inbox (comma-separate for several).
- `FORM_NOTIFY_FROM` (optional): a sender on a domain verified in Resend, e.g.
  `Bramstone Atthill website <forms@bramstoneatthill.co.uk>`. Without it, Resend's test sender
  is used, which only delivers to the email the Resend account was created with.

## Going live
Set `PUBLIC_SITE_ENV=production` in Vercel to remove the preview banner and the noindex tag,
and update `site` in astro.config.mjs and src/data/site.ts to the real domain.

## Photos

Photos are listed in `src/data/photos.ts` (Unsplash and Pexels, used under their free licences; credits at `/photo-credits`). They are downloaded and resized to WebP at build time, so the build needs access to `images.unsplash.com` and `images.pexels.com`. For an offline build, serve stand-in JPEGs named `photo-<file id>` from a local server and run `PHOTO_BASE=http://localhost:8099 npm run build`.
