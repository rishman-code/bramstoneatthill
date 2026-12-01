// Emails each website form submission to the office inbox via Resend.
// Runs on Vercel as a serverless function; every other page stays static.
//
// Environment variables (set in Vercel, never in the browser):
//   RESEND_API_KEY   API key from resend.com (required)
//   FORM_NOTIFY_TO   inbox that receives submissions; comma-separate for several
//   FORM_NOTIFY_FROM sender, e.g. "Bramstone Atthill website <forms@bramstoneatthill.co.uk>".
//                    Defaults to Resend's test sender, which can only deliver to
//                    the email address the Resend account was created with.
import type { APIRoute } from 'astro';

export const prerender = false;

type Kind = 'bramstone_enquiries' | 'bramstone_valuation_requests';

const LABELS: Record<string, string> = {
  name: 'Name',
  email: 'Email',
  phone: 'Phone',
  enquiry_type: 'Enquiry type',
  client_role: 'Role',
  units: 'Number of flats',
  postcode: 'Postcode',
  property_type: 'Property type',
  bedrooms: 'Bedrooms',
  timing: 'Timing',
  service_interest: 'Service wanted',
  message: 'Message',
  consent_contact: 'Happy to be contacted about services',
  consent_privacy: 'Agreed to privacy notice',
  source_page: 'Sent from page',
  utm: 'Campaign (UTM)',
};

const SUBJECTS: Record<Kind, string> = {
  bramstone_enquiries: 'New website enquiry',
  bramstone_valuation_requests: 'New valuation request',
};

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

function show(v: unknown): string {
  if (v === true) return 'Yes';
  if (v === false) return 'No';
  if (v && typeof v === 'object') return Object.entries(v).map(([k, x]) => `${k}=${x}`).join(', ');
  return String(v);
}

const json = (status: number, body: object) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

export const POST: APIRoute = async ({ request }) => {
  const env = import.meta.env;
  const apiKey = env.RESEND_API_KEY ?? process.env.RESEND_API_KEY;
  const to = (env.FORM_NOTIFY_TO ?? process.env.FORM_NOTIFY_TO ?? '').split(',').map((s: string) => s.trim()).filter(Boolean);
  const from = env.FORM_NOTIFY_FROM ?? process.env.FORM_NOTIFY_FROM ?? 'Bramstone Atthill website <onboarding@resend.dev>';
  if (!apiKey || to.length === 0) return json(503, { error: 'Email is not configured' });

  const raw = await request.text();
  if (raw.length > 20_000) return json(413, { error: 'Too large' });
  let body: { form?: string; fields?: Record<string, unknown> };
  try { body = JSON.parse(raw); } catch { return json(400, { error: 'Bad JSON' }); }

  const kind = body.form as Kind;
  const f = body.fields ?? {};
  if (!(kind in SUBJECTS)) return json(400, { error: 'Unknown form' });
  if (f.website) return json(200, { ok: true }); // honeypot: pretend it worked
  const name = String(f.name ?? '').trim().slice(0, 120);
  const email = String(f.email ?? '').trim().slice(0, 200);
  if (!name || !EMAIL_RE.test(email)) return json(400, { error: 'Name and a valid email are required' });

  const rows = Object.keys(LABELS)
    .filter((k) => f[k] !== undefined && f[k] !== '')
    .map((k) => [LABELS[k], show(f[k]).slice(0, 4000)] as const);

  const subjectBits = [SUBJECTS[kind], name, f.postcode ? String(f.postcode).slice(0, 10) : ''].filter(Boolean);
  const subject = subjectBits.join(' · ').replace(/[\r\n]+/g, ' ');
  const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n') + '\n\nReply to this email to answer them directly.';
  const html =
    `<p style="font-family:sans-serif">${esc(SUBJECTS[kind])} from the website.</p>` +
    `<table style="font-family:sans-serif;border-collapse:collapse">` +
    rows.map(([k, v]) =>
      `<tr><th align="left" valign="top" style="padding:4px 12px 4px 0;color:#555">${esc(k)}</th>` +
      `<td style="padding:4px 0;white-space:pre-wrap">${esc(v)}</td></tr>`).join('') +
    `</table><p style="font-family:sans-serif;color:#555">Reply to this email to answer them directly.</p>`;

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from, to, reply_to: email, subject, text, html }),
    });
    if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
  } catch (err) {
    console.error(err);
    return json(502, { error: 'Email failed' });
  }
  return json(200, { ok: true });
};
