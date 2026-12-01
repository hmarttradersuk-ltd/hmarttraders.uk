interface PagesContext {
  request: Request;
  env: Record<string, string | undefined>;
}

const ALLOWED_TYPES = new Set([
  'Mobile App',
  'Custom Software',
  'E-Commerce',
  'Plugins & APIs',
  'Shopify Store',
  'Supplier B2B',
  'Amazon Software',
  'Other',
]);

const ALLOWED_BUDGETS = new Set([
  '£1,500 – £5,000',
  '£5,000 – £15,000',
  '£15,000+',
  'Ongoing Support',
]);

const DEFAULT_TO_EMAIL = 'hmarttraders.uk@gmail.com';
const MAX_BODY_BYTES = 16_384;
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;

// Best-effort per-isolate rate limiter (not a global counter across all isolates).
const rateStore = new Map<string, { count: number; reset: number }>();

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
    },
  });
}

function clean(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  // Strip control characters (except tab/newline/carriage return) and trim.
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLen);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function onRequestPost(context: PagesContext): Promise<Response> {
  const { request, env } = context;

  // 1. Content type guard.
  const contentType = request.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    return json({ ok: false, error: 'Unsupported content type.' }, 415);
  }

  // 2. Body size guard.
  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) {
    return json({ ok: false, error: 'Request too large.' }, 413);
  }

  let data: Record<string, unknown>;
  try {
    data = JSON.parse(raw) as Record<string, unknown>;
  } catch {
    return json({ ok: false, error: 'Malformed request.' }, 400);
  }

  // 3. Honeypot: if the hidden field is filled, silently accept without sending.
  if (clean(data.website, 200).length > 0) {
    return json({ ok: true, ref: `HMT-${String(Date.now()).slice(-6)}` });
  }

  // 4. Rate limiting (per IP, best effort).
  const ip =
    request.headers.get('cf-connecting-ip') ||
    request.headers.get('x-forwarded-for') ||
    'unknown';
  const now = Date.now();
  const entry = rateStore.get(ip);
  if (entry && entry.reset > now && entry.count >= RATE_LIMIT_MAX) {
    return json(
      { ok: false, error: 'Too many requests. Please try again later.' },
      429,
    );
  }
  rateStore.set(ip, {
    count: entry && entry.reset > now ? entry.count + 1 : 1,
    reset: entry && entry.reset > now ? entry.reset : now + RATE_LIMIT_WINDOW_MS,
  });
  // Opportunistic cleanup to keep the map bounded.
  if (rateStore.size > 1000) {
    for (const [key, value] of rateStore) {
      if (value.reset <= now) rateStore.delete(key);
    }
  }

  // 5. Validate + sanitize fields.
  const fullName = clean(data.fullName, 120);
  const companyName = clean(data.companyName, 160);
  const designation = clean(data.designation, 120);
  const email = clean(data.email, 254);
  const brief = clean(data.brief, 5000);
  const budget = clean(data.budget, 60);
  const selectedTypes = Array.isArray(data.selectedTypes)
    ? data.selectedTypes
        .filter((t): t is string => typeof t === 'string')
        .map((t) => clean(t, 40))
        .filter((t) => ALLOWED_TYPES.has(t))
    : [];

  const fieldErrors: Record<string, string> = {};
  if (fullName.length < 2) fieldErrors.fullName = 'Please enter your full name.';
  if (companyName.length < 2)
    fieldErrors.companyName = 'Please enter your company name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    fieldErrors.email = 'Please enter a valid business email address.';
  if (selectedTypes.length === 0)
    fieldErrors.selectedTypes = 'Please select at least one valid option.';
  if (!ALLOWED_BUDGETS.has(budget)) fieldErrors.budget = 'Please select a valid budget.';
  if (brief.length < 15)
    fieldErrors.brief = 'Please outline your project or support brief (minimum 15 characters).';

  if (Object.keys(fieldErrors).length > 0) {
    return json({ ok: false, error: 'Validation failed.', fieldErrors }, 422);
  }

  // 6. Configuration check.
  const apiKey = env.RESEND_API_KEY;
  const fromEmail = env.CONTACT_FROM_EMAIL;
  const toEmail = env.CONTACT_TO_EMAIL || DEFAULT_TO_EMAIL;
  if (!apiKey || !fromEmail) {
    return json(
      {
        ok: false,
        error:
          'The contact service is not configured yet. Please email us directly at inquiry@hmarttraders.uk.',
      },
      503,
    );
  }

  const referenceCode = `HMT-${String(now).slice(-6)}`;
  const subject = `New Project Inquiry [${referenceCode}] — ${companyName}`;
  const text = [
    `Reference: ${referenceCode}`,
    `Name: ${fullName}`,
    `Company: ${companyName}`,
    designation ? `Designation: ${designation}` : '',
    `Email: ${email}`,
    `Scope: ${selectedTypes.join(', ')}`,
    `Budget: ${budget}`,
    '',
    'Project Brief:',
    brief,
  ]
    .filter((line) => line !== '')
    .join('\n');

  const html = `<div style="font-family:Arial,sans-serif;font-size:14px;line-height:1.6;color:#141518">
  <h2 style="font-size:18px;margin:0 0 12px">New Project Inquiry — ${escapeHtml(referenceCode)}</h2>
  <p><strong>Name:</strong> ${escapeHtml(fullName)}<br>
  <strong>Company:</strong> ${escapeHtml(companyName)}${
    designation ? `<br><strong>Designation:</strong> ${escapeHtml(designation)}` : ''
  }<br>
  <strong>Email:</strong> ${escapeHtml(email)}<br>
  <strong>Scope:</strong> ${escapeHtml(selectedTypes.join(', '))}<br>
  <strong>Budget:</strong> ${escapeHtml(budget)}</p>
  <h3 style="font-size:15px;margin:16px 0 6px">Project Brief</h3>
  <p style="white-space:pre-wrap">${escapeHtml(brief)}</p>
  <hr style="border:none;border-top:1px solid #e5e5e5;margin:16px 0">
  <p style="font-size:12px;color:#666">Reply-To is set to the customer's email: ${escapeHtml(email)}</p>
</div>`;

  // 7. Send via Resend.
  let resendResponse: Response;
  try {
    resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        authorization: `Bearer ${apiKey}`,
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject,
        text,
        html,
      }),
    });
  } catch {
    return json(
      { ok: false, error: 'Unable to reach the email service. Please try again later.' },
      502,
    );
  }

  if (!resendResponse.ok) {
    // Do not leak provider internals or secrets; log a generic server-side marker only.
    console.error('Resend delivery failed with status', resendResponse.status);
    return json(
      {
        ok: false,
        error:
          'We could not send your message right now. Please email us directly at inquiry@hmarttraders.uk.',
      },
      502,
    );
  }

  return json({ ok: true, ref: referenceCode });
}

// Reject non-POST methods cleanly.
export async function onRequest(context: PagesContext): Promise<Response> {
  if (context.request.method === 'POST') {
    return onRequestPost(context);
  }
  return json({ ok: false, error: 'Method not allowed.' }, 405);
}