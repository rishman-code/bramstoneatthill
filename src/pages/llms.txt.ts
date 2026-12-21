// Plain-text guide to the site for AI assistants (llmstxt.org format).
// Built from the same data as the pages, so it stays in step with them.
import type { APIRoute } from 'astro';
import { site, services, regions } from '../data/site';
import { guides } from '../data/guides';

const abs = (p: string) => new URL(p, site.url).href;

export const GET: APIRoute = () => {
  const areas = regions
    .map((r) => `- [${r.name}](${abs(r.href)}): ${r.areas.map((a) => a.name).join(', ')}`)
    .join('\n');
  const body = `# ${site.name}

> ${site.name} is a London letting agent and property management company with 20 years' experience managing London homes. It lets and manages residential property, blocks of flats, HMOs, short lets and commercial property, and offers a guaranteed rent scheme, across North, North West and Central London, including Kensington. Office: ${site.address.line1}, ${site.address.locality} ${site.address.postcode}. Phone: ${site.phone}. Company number ${site.companyNumber}.

Landlords get one named property manager, a 24/7 emergency repairs line for tenants, and full handling of safety certificates, deposits, rent collection and the Renters' Rights Act. The agency does not advertise properties to rent; it serves landlords and property owners. Fees are published on one page and include VAT.

## Services

${services.map((s) => `- [${s.title}](${abs(s.href)}): ${s.short}`).join('\n')}
- [Fees](${abs('/landlords/fees')}): every fee for every service level, including VAT
- [Free rental valuation](${abs('/valuation')}): book a valuation from a local manager

## Areas covered

${areas}

## Landlord guides

${guides.map((g) => `- [${g.title}](${abs('/guides/' + g.slug)}): ${g.description}`).join('\n')}

## Optional

- [About](${abs('/about')})
- [Tenants](${abs('/tenants')})
- [Contact](${abs('/contact')})
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
