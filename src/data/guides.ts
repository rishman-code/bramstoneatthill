// Landlord guides. Each guide page uses the Guide layout and is listed on /guides.
// Keep `updated` current whenever a guide's facts are re-checked.

export type GuideMeta = {
  slug: string;
  title: string; // H1 and card title
  seoTitle: string; // <title>
  description: string; // meta description and card text
  topic: 'Renters’ Rights Act' | 'Compliance' | 'Tax' | 'Standards';
  updated: string; // e.g. 'November 2026'
};

export const guides: GuideMeta[] = [
  {
    slug: 'renters-rights-act-key-dates',
    title: "Renters' Rights Act timeline: key dates for landlords",
    seoTitle: "Renters' Rights Act Timeline: Key Dates for Landlords 2026–2035",
    description: 'Every date London landlords need in their diary, from the end of section 21 in May 2026 to the landlord database, the ombudsman and the Decent Homes Standard.',
    topic: 'Renters’ Rights Act',
    updated: 'November 2026',
  },
  {
    slug: 'renters-rights-act',
    title: "The Renters' Rights Act: what it means for London landlords",
    seoTitle: "Renters' Rights Act: A Guide for London Landlords",
    description: "What the Renters' Rights Act changes for London landlords: the end of section 21, periodic tenancies, rent increases, pets and what is still to come.",
    topic: 'Renters’ Rights Act',
    updated: 'November 2026',
  },
  {
    slug: 'section-8-possession-grounds',
    title: 'Getting your property back after section 21: the section 8 grounds',
    seoTitle: 'Section 8 Grounds for Possession After Section 21 | Landlord Guide',
    description: 'Section 21 has gone. How landlords now regain possession: selling, moving in, rent arrears and anti-social behaviour, with notice periods and the rules that apply.',
    topic: 'Renters’ Rights Act',
    updated: 'November 2026',
  },
  {
    slug: 'rent-increases-section-13',
    title: "Rent increases under the Renters' Rights Act",
    seoTitle: 'How to Increase Rent Under the Renters’ Rights Act (Section 13)',
    description: 'How and when you can raise the rent now: one increase a year, the section 13 notice, two months’ notice and what happens if a tenant challenges it at tribunal.',
    topic: 'Renters’ Rights Act',
    updated: 'November 2026',
  },
  {
    slug: 'landlord-database-and-ombudsman',
    title: 'The private landlord database and ombudsman: what to expect',
    seoTitle: 'Private Rented Sector Database and Landlord Ombudsman Explained',
    description: 'Every landlord in England will have to register on a new database and join an ombudsman. What we know about timings, fees and what you will need to provide.',
    topic: 'Renters’ Rights Act',
    updated: 'November 2026',
  },
  {
    slug: 'epc-c-2030',
    title: 'EPC C by 2030: what London landlords need to know',
    seoTitle: 'EPC C by 2030 for Rental Properties: London Landlord Guide',
    description: 'Privately rented homes must reach the equivalent of EPC C by 1 October 2030. The deadline, the £10,000 cost cap, exemptions and how to plan the work.',
    topic: 'Standards',
    updated: 'November 2026',
  },
  {
    slug: 'decent-homes-standard',
    title: 'The Decent Homes Standard for private rentals',
    seoTitle: 'Decent Homes Standard for Private Landlords: 2035 Guide',
    description: 'The Decent Homes Standard is being extended to private rented homes from 2035. The five criteria, what they mean for London properties and Awaab’s Law.',
    topic: 'Standards',
    updated: 'November 2026',
  },
  {
    slug: 'making-tax-digital-landlords',
    title: 'Making Tax Digital for landlords: dates and thresholds',
    seoTitle: 'Making Tax Digital for Landlords: 2026, 2027 and 2028 Dates',
    description: 'Making Tax Digital for Income Tax started in April 2026 and reaches more landlords in 2027 and 2028. Who it applies to, the thresholds and what changes.',
    topic: 'Tax',
    updated: 'November 2026',
  },
  {
    slug: 'landlord-compliance-london',
    title: 'London landlord compliance checklist',
    seoTitle: 'Landlord Compliance Checklist London | Bramstone Atthill',
    description: 'The London landlord compliance checklist: gas safety, EICR, EPC, deposits, Right to Rent, alarms, licensing and more.',
    topic: 'Compliance',
    updated: 'November 2026',
  },
];

export const guideBySlug = (slug: string) => {
  const g = guides.find((x) => x.slug === slug);
  if (!g) throw new Error(`Unknown guide: ${slug}`);
  return g;
};
