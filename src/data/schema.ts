import { site, services, regions } from './site';

export const agentSchema = (extra: Record<string, unknown> = {}) => ({
  '@context': 'https://schema.org',
  '@type': 'RealEstateAgent',
  '@id': `${site.url}/#organization`,
  name: site.name,
  url: site.url,
  description:
    'London letting agent and property management company with 20 years managing London homes. Residential lettings, full property management, block management, HMO management, short lets and commercial property across North, North West and Central London.',
  telephone: site.phone,
  logo: new URL('/favicon.svg', site.url).href,
  identifier: { '@type': 'PropertyValue', propertyID: 'UK Companies House number', value: site.companyNumber },
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address.line1,
    addressLocality: site.address.locality,
    postalCode: site.address.postcode,
    addressCountry: 'GB',
  },
  openingHours: site.hoursSchema,
  areaServed: [
    ...regions.map((r) => ({ '@type': 'Place', name: `${r.name}, UK` })),
    ...regions.flatMap((r) => r.areas.map((a) => ({ '@type': 'Place', name: `${a.name}, London` }))),
  ],
  knowsAbout: ['Residential lettings', 'Property management', 'Block management', 'HMO licensing', 'Short-let management', 'Guaranteed rent', "Renters' Rights Act", 'Landlord compliance in England'],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Landlord services',
    itemListElement: services.map((sv) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: sv.title, description: sv.short, url: new URL(sv.href, site.url).href },
    })),
  },
  ...extra,
});

export const faqSchema = (items: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((i) => ({
    '@type': 'Question',
    name: i.q,
    acceptedAnswer: { '@type': 'Answer', text: i.a.replace(/<[^>]+>/g, '') },
  })),
});

export const serviceSchema = (name: string, description: string, path: string) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name,
  description,
  url: new URL(path, site.url).href,
  provider: { '@type': 'RealEstateAgent', '@id': `${site.url}/#organization`, name: site.name, url: site.url },
  areaServed: { '@type': 'City', name: 'London' },
});

export const breadcrumbSchema = (crumbs: { href: string; label: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [{ href: '/', label: 'Home' }, ...crumbs].map((c, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: c.label,
    item: new URL(c.href, site.url).href,
  })),
});
