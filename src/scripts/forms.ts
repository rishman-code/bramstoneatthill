// Sends enquiry and valuation forms two ways at once:
//  1. /api/notify emails the submission to the office inbox (see src/pages/api/notify.ts).
//  2. Supabase's REST API keeps a copy in the database as a backup. Row level
//     security only allows anonymous inserts, so the publishable key can live in the browser.
// The visitor sees success if either one works, so a lead is never lost to one outage.
const url = import.meta.env.PUBLIC_SUPABASE_URL as string | undefined;
const key = import.meta.env.PUBLIC_SUPABASE_ANON_KEY as string | undefined;

function setStatus(form: HTMLFormElement, text: string, kind: 'info' | 'error' = 'info') {
  const el = form.querySelector<HTMLElement>('.form-status');
  if (!el) return;
  el.textContent = '';
  el.dataset.kind = kind;
  // Turn the office phone number into a tap-to-call link.
  const phone = form.dataset.phone;
  const href = form.dataset.phoneHref;
  const i = phone && href ? text.indexOf(phone) : -1;
  if (i < 0 || !phone || !href) { el.textContent = text; return; }
  const a = document.createElement('a');
  a.href = href;
  a.textContent = phone;
  el.append(text.slice(0, i), a, text.slice(i + phone.length));
}

function readFields(form: HTMLFormElement) {
  const data: Record<string, unknown> = {};
  const fd = new FormData(form);
  for (const [name, value] of fd.entries()) {
    if (name === 'website') continue; // honeypot
    const v = String(value).trim();
    if (v === '') continue;
    if (name === 'consent_contact' || name === 'consent_privacy') data[name] = true;
    else if (name === 'bedrooms') data[name] = Number(v);
    else data[name] = v;
  }
  data.source_page = location.pathname;
  const params = new URLSearchParams(location.search);
  const utm: Record<string, string> = {};
  params.forEach((v, k) => { if (k.startsWith('utm_')) utm[k] = v; });
  if (Object.keys(utm).length) data.utm = utm;
  return data;
}

for (const form of document.querySelectorAll<HTMLFormElement>('form[data-table]')) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const honeypot = form.querySelector<HTMLInputElement>('input[name="website"]');
    const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
    if (honeypot?.value) { form.dispatchEvent(new CustomEvent('form:done')); return; }
    button && (button.disabled = true);
    setStatus(form, 'Sending…');
    const fields = readFields(form);
    const ok = (res: Response) => { if (!res.ok) throw new Error(`HTTP ${res.status}`); };
    const email = fetch('/api/notify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ form: form.dataset.table, fields }),
    }).then(ok);
    const backup = url && key
      ? fetch(`${url}/rest/v1/${form.dataset.table}`, {
          method: 'POST',
          headers: {
            apikey: key,
            Authorization: `Bearer ${key}`,
            'Content-Type': 'application/json',
            Prefer: 'return=minimal',
          },
          body: JSON.stringify(fields),
        }).then(ok)
      : Promise.reject(new Error('Supabase not configured'));
    try {
      const results = await Promise.allSettled([email, backup]);
      results.forEach((r, i) => r.status === 'rejected' && console.warn(i ? 'Backup save failed' : 'Email failed', r.reason));
      if (!results.some((r) => r.status === 'fulfilled')) throw new Error('Both email and backup failed');
      const done = form.parentElement?.querySelector<HTMLElement>('.form-done');
      form.hidden = true;
      if (done) { done.hidden = false; done.focus(); }
      // Conversion hook for analytics once it is added.
      (window as any).dataLayer?.push({ event: 'form_submit', form: form.dataset.table });
    } catch (err) {
      console.error(err);
      setStatus(form, `Sorry, that did not send. Please try again, or call us on ${form.dataset.phone}.`, 'error');
      button && (button.disabled = false);
    }
  });
}

// Pre-select an enquiry type from ?type= in the URL.
const type = new URLSearchParams(location.search).get('type');
if (type) {
  const sel = document.querySelector<HTMLSelectElement>('select[name="enquiry_type"]');
  if (sel && [...sel.options].some((o) => o.value === type)) sel.value = type;
}

// Prefill fields from links such as /valuation?postcode=N1&service=short-lets
const qs = new URLSearchParams(location.search);
const prefill: Record<string, string> = { postcode: 'postcode', service: 'service_interest' };
for (const [param, field] of Object.entries(prefill)) {
  const v = qs.get(param);
  if (!v) continue;
  document.querySelectorAll<HTMLInputElement | HTMLSelectElement>(`[name="${field}"]`).forEach((el) => {
    if (el instanceof HTMLSelectElement) {
      if ([...el.options].some((o) => o.value === v)) el.value = v;
    } else if (!el.value) el.value = v.slice(0, 10);
  });
}
