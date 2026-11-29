-- Applied to the GreenLight Supabase project (rngbdevqxvzyuwgezgce) on 29 Nov 2026.
-- Public visitors may insert only; reading needs the dashboard or the service role.
-- If the site moves to its own Supabase project, run this file there and update the env vars.
create table public.bramstone_enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 1 and 120),
  email text not null check (char_length(email) between 3 and 200 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  phone text check (char_length(phone) <= 40),
  enquiry_type text not null default 'general' check (enquiry_type in ('general','lettings','management','block','hmo','short-lets','commercial','tenant','repair','landlord-login','tenant-login')),
  client_role text check (char_length(client_role) <= 80),
  units text check (char_length(units) <= 10),
  postcode text check (char_length(postcode) <= 10),
  message text not null check (char_length(message) between 1 and 4000),
  consent_privacy boolean not null default false check (consent_privacy),
  source_page text check (char_length(source_page) <= 200),
  utm jsonb,
  status text not null default 'new'
);

create table public.bramstone_valuation_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 1 and 120),
  email text not null check (char_length(email) between 3 and 200 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  phone text not null check (char_length(phone) between 5 and 40),
  postcode text not null check (char_length(postcode) between 2 and 10),
  property_type text not null check (property_type in ('flat','maisonette','house','studio','hmo','block','commercial')),
  bedrooms smallint not null check (bedrooms between 0 and 5),
  timing text not null check (timing in ('now','1-3-months','3-plus-months','researching','switching')),
  service_interest text default 'not-sure' check (service_interest in ('not-sure','fully-managed','let-only','rent-collection','hmo','short-lets','block','commercial')),
  message text check (char_length(message) <= 4000),
  consent_privacy boolean not null default false check (consent_privacy),
  consent_contact boolean not null default false,
  source_page text check (char_length(source_page) <= 200),
  utm jsonb,
  status text not null default 'new'
);

alter table public.bramstone_enquiries enable row level security;
alter table public.bramstone_valuation_requests enable row level security;
create policy "Website visitors can submit enquiries" on public.bramstone_enquiries
  for insert to anon, authenticated with check (status = 'new');
create policy "Website visitors can request valuations" on public.bramstone_valuation_requests
  for insert to anon, authenticated with check (status = 'new');
revoke all on public.bramstone_enquiries from anon, authenticated;
revoke all on public.bramstone_valuation_requests from anon, authenticated;
grant insert (name, email, phone, enquiry_type, client_role, units, postcode, message, consent_privacy, source_page, utm) on public.bramstone_enquiries to anon, authenticated;
grant insert (name, email, phone, postcode, property_type, bedrooms, timing, service_interest, message, consent_privacy, consent_contact, source_page, utm) on public.bramstone_valuation_requests to anon, authenticated;
create index on public.bramstone_enquiries (created_at desc);
create index on public.bramstone_valuation_requests (created_at desc);
