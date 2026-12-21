// Guaranteed rent FAQs. The first few also appear on /landlords/guaranteed-rent;
// the full list is on /landlords/guaranteed-rent/faqs.
// No fee or rent figures here: those belong on /landlords/fees only.
// Scheme terms confirmed by RS on 21 Dec 2026: leases up to 5 years, rent paid on the
// same day each month, most maintenance handled by us, handback in good condition
// allowing for fair wear and tear, all property types accepted.

export type Faq = { q: string; a: string; group: string };

export const guaranteedRentFaqs: Faq[] = [
  // The basics
  {
    group: 'The basics',
    q: 'What is a guaranteed rent scheme?',
    a: 'It is an arrangement where Bramstone Atthill leases your property from you for a fixed term and pays you an agreed rent every month, whether or not the property is occupied. We then let the property to residents and take on the day-to-day running of it ourselves.',
  },
  {
    group: 'The basics',
    q: 'How is it different from fully managed lettings?',
    a: 'With <a href="/landlords/property-management">fully managed lettings</a>, the tenant rents directly from you, your income moves with the market and you carry the cost of empty weeks and arrears. With guaranteed rent, your agreement is with us. You receive the same agreed amount each month for the whole term, and the letting risk sits with us.\n\nThe trade-off is that the guaranteed figure is normally set below what the property might achieve on the open market, because we are taking on the voids, the arrears and the running costs.',
  },
  {
    group: 'The basics',
    q: 'Is guaranteed rent the same as rent guarantee insurance?',
    a: 'No. Rent guarantee insurance is a policy you buy that pays out if a tenant stops paying, usually after a claim and subject to exclusions. Guaranteed rent is a lease with us. There is no claim to make: the agreed rent is paid because it is what we owe you under the lease.',
  },
  {
    group: 'The basics',
    q: 'Who is it best suited to?',
    a: 'Landlords who value a predictable income over the highest possible rent. That often includes owners who live abroad or outside London, landlords with one or two properties who no longer want to deal with tenants, people who have inherited a property, and portfolio owners who want to simplify their accounts.',
  },
  // Rent and money
  {
    group: 'Rent and money',
    q: 'How is the guaranteed rent worked out?',
    a: 'We visit the property, look at what similar homes nearby are letting for, and take into account its condition, size and any licensing that applies. We then put a fixed monthly figure to you in writing. There is no obligation to accept it.',
  },
  {
    group: 'Rent and money',
    q: 'When and how is the rent paid?',
    a: 'By bank transfer on the same date each month for the whole term, with a monthly statement.',
  },
  {
    group: 'Rent and money',
    q: 'Are there any fees?',
    a: 'Every fee we charge, for every service, is listed on our <a href="/landlords/fees">fees page</a>, including VAT.',
  },
  {
    group: 'Rent and money',
    q: 'What happens if the property is empty?',
    a: 'You are still paid. Empty weeks between residents are our cost, not yours.',
  },
  // The lease
  {
    group: 'The lease',
    q: 'How long does the agreement last?',
    a: 'Leases run for up to five years, and we agree the length with you before anything is signed. A longer term gives you more certainty; a shorter one gives you more flexibility if your plans may change.',
  },
  {
    group: 'The lease',
    q: 'How quickly can you take on my property?',
    a: 'Once we have agreed the rent and the property meets the safety and licensing requirements, the lease can usually be signed and started within a few weeks. Any works needed before we take it on can add time, and we will tell you up front.',
  },
  {
    group: 'The lease',
    q: 'What happens at the end of the term?',
    a: 'You can renew with us, move to one of our standard management services, or take the property back. If you take it back, we return it in good condition, allowing for fair wear and tear, and check it against the inventory taken at the start.',
  },
  {
    group: 'The lease',
    q: "How does the Renters' Rights Act affect guaranteed rent?",
    a: "Your agreement is with us, a company, rather than with an individual tenant, so it is a commercial lease rather than an assured periodic tenancy. The residents we place in the property have their tenancies with us, and we are responsible for running those under the new rules. Read our <a href=\"/guides/renters-rights-act\">Renters' Rights Act guide</a> for the wider changes.",
  },
  // Your property
  {
    group: 'Your property',
    q: 'What kinds of property do you take on?',
    a: 'All property types. That includes studios, flats, maisonettes and houses of any size, HMOs, converted buildings, blocks and whole portfolios across North, North West and Central London. We also take on properties that are empty or need updating, agreeing any works with you first.',
  },
  {
    group: 'Your property',
    q: 'Who looks after repairs?',
    a: 'We do, for most maintenance. We arrange repairs with our own contractors and inspect regularly. Anything that stays with you as the owner is set out clearly in the lease before you sign.',
  },
  {
    group: 'Your property',
    q: 'Who pays the bills and council tax during the lease?',
    a: 'We do. Council tax, energy, water and broadband are transferred into our name, or the residents\u2019, for the length of the lease, so you are not chasing bills.',
  },
  {
    group: 'Your property',
    q: 'What if a resident damages the property?',
    a: 'Damage beyond fair wear and tear during the lease is our responsibility to put right. We take an inventory at the start, inspect during the term and compare the two at the end.',
  },
  {
    group: 'Your property',
    q: 'Does the property need to be furnished?',
    a: 'Not necessarily. We take on furnished and unfurnished homes. In unfurnished properties we usually ask for working kitchen appliances, and we will tell you exactly what is needed when we visit.',
  },
  // Before you start
  {
    group: 'Before you start',
    q: 'Do I need to tell my mortgage lender?',
    a: 'Yes. Most buy-to-let mortgages need the lender\u2019s consent before a property is leased to a company. If the property is leasehold, check your lease and the freeholder\u2019s consent too, and let your insurer know. We can help you with what each of them asks for.',
  },
  {
    group: 'Before you start',
    q: 'Will the property need a licence?',
    a: 'It depends on the borough, the type of property and how many people will live there. Many London councils run additional or selective licensing schemes, and larger shared homes need a mandatory HMO licence. We check the current rules for your address before agreeing anything. See our <a href="/landlords/hmo-management">HMO management</a> page for more on licensing.',
  },
  {
    group: 'Before you start',
    q: 'What documents will I need?',
    a: 'Proof of ownership, identification, a current gas safety record, an electrical installation condition report (EICR), an Energy Performance Certificate, and any licence, lender consent or freeholder consent that applies. If anything is missing, we can arrange it.',
  },
  {
    group: 'Before you start',
    q: 'How do I get started?',
    a: 'Call us or send an enquiry. A local manager will visit, check the property and its paperwork, and send you a written guaranteed rent offer with no obligation to accept.',
  },
];
