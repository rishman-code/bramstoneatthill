// Central place for business facts. Anything marked TODO is a placeholder
// that the agency still needs to confirm before launch.

// On the live site, anything not yet confirmed by the agency is hidden.
export const isLive = import.meta.env.PUBLIC_SITE_ENV === 'production';

export const site = {
  name: 'Bramstone Atthill',
  url: 'https://www.bramstoneatthill.co.uk', // TODO: confirm domain
  phone: '+44 7939 578707',
  phoneHref: 'tel:+447939578707',
  emergencyPhone: isLive ? '+44 7939 578707' : '020 0000 0001', // TODO: 24/7 repairs line
  address: {
    line1: 'Lyndhurst House, Lyndhurst Avenue',
    locality: 'London',
    postcode: 'HA5 3XA',
  },
  hours: 'Mon–Fri 9am–6pm, Sat 10am–4pm', // TODO: confirm hours
  hoursSchema: ['Mo-Fr 09:00-18:00', 'Sa 10:00-16:00'], // TODO
  companyNumber: '12287710',
  // TODO: confirm each membership and the deposit scheme actually used.
  memberships: isLive ? [] : [
    'ARLA Propertymark member',
    'Client Money Protection',
    'The Property Ombudsman',
    'Deposits protected with TDS or DPS',
  ],
  // Confirmed by RAS on 29 Nov 2026. Both fees include VAT.
  managementFee: '17%', // fully managed, inc. VAT (RAS, 29 Nov 2026)
  letAndCollectFee: '12%', // let only is combined with rent collection (RAS, 29 Nov 2026)
  shortLetFee: '24%',
  placeholdersPending: true,
};

export type Service = {
  slug: string;
  href: string;
  title: string;
  short: string;
  nav: string;
};

export const services: Service[] = [
  {
    slug: 'lettings',
    href: '/landlords/lettings',
    title: 'Residential lettings',
    nav: 'Residential lettings',
    short: 'Finding and referencing the right tenant, from first viewing to handing over the keys.',
  },
  {
    slug: 'property-management',
    href: '/landlords/property-management',
    title: 'Property management',
    nav: 'Property management',
    short: 'Rent collection, repairs, inspections and every safety certificate, tracked and handled for you.',
  },
  {
    slug: 'guaranteed-rent',
    href: '/landlords/guaranteed-rent',
    title: 'Guaranteed rent',
    nav: 'Guaranteed rent',
    short: 'We lease your property and pay a fixed rent every month, occupied or empty, with no tenants to manage.',
  },
  {
    slug: 'block-management',
    href: '/block-management',
    title: 'Block management',
    nav: 'Block management',
    short: "Service charges, budgets, cleaning and major works for freeholders and residents' companies.",
  },
  {
    slug: 'hmo-management',
    href: '/landlords/hmo-management',
    title: 'HMO management',
    nav: 'HMO management',
    short: "Licensing, fire safety and room-by-room tenancies, kept compliant with your council's rules.",
  },
  {
    slug: 'short-lets',
    href: '/short-lets',
    title: 'Short lets',
    nav: 'Short lets',
    short: 'Furnished stays of a few weeks to a few months, with cleaning, linen and check-in arranged.',
  },
  {
    slug: 'commercial',
    href: '/commercial',
    title: 'Commercial',
    nav: 'Commercial',
    short: 'Shops, offices and mixed-use buildings let to the right business and managed properly.',
  },
];

export type Region = {
  slug: string;
  name: string;
  href: string;
  areas: { name: string; slug?: string }[];
};

// Neighbourhood lists follow the SEO brief. TODO: confirm exact lists with the agency.
export const regions: Region[] = [
  {
    slug: 'north-london',
    name: 'North London',
    href: '/areas/north-london',
    areas: [
      { name: 'Islington', slug: 'islington' },
      { name: 'Camden' },
      { name: 'Hampstead' },
      { name: 'Highgate' },
      { name: 'Highbury' },
      { name: 'Crouch End' },
      { name: 'Muswell Hill' },
    ],
  },
  {
    slug: 'north-west-london',
    name: 'North West London',
    href: '/areas/north-west-london',
    areas: [
      { name: "St John's Wood" },
      { name: 'Maida Vale' },
      { name: 'West Hampstead' },
      { name: 'Belsize Park' },
      { name: 'Swiss Cottage' },
      { name: 'Kilburn' },
    ],
  },
  {
    slug: 'central-london',
    name: 'Central London',
    href: '/areas/central-london',
    areas: [
      { name: 'Kensington', slug: 'kensington' },
      { name: 'Chelsea' },
      { name: 'Notting Hill' },
      { name: 'Marylebone' },
      { name: 'Mayfair' },
      { name: 'Fitzrovia' },
      { name: 'Bloomsbury' },
    ],
  },
];
