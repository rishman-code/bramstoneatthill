import { site } from './site';

export const agentSchema = (extra: Record<string, unknown> = {}) => ({
  '@context': 'https://schema.org',
  '@type': 'RealEstateAgent',
  name: site.name,
  url: site.url,
  telephone: site.phone,
  email: site.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address.line1,
    addressLocality: site.address.locality,
    postalCode: site.address.postcode,
    addressCountry: 'GB',
  },
  openingHours: site.hoursSchema,
  areaServed: ['North London', 'North West London', 'Central London'],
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
  provider: { '@type': 'RealEstateAgent', name: site.name, url: site.url },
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
