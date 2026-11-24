import nodemailer from 'nodemailer';
import { company } from '@/data/site';
import { validateEnquiry } from '@/lib/enquiry';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const MIN_FILL_MS = 3000;
// Per-instance limit: on serverless hosts each instance keeps its own counts. It slows down
// casual abuse; the honeypot and fill-time checks below catch most bots.
const recent = new Map();

const reply = (status, success, message, errors = null) =>
  Response.json({ success, message, data: null, errors }, { status });

const OK_MESSAGE = 'Thank you. We have received your enquiry and will contact you soon.';

function isRateLimited(ip) {
  const now = Date.now();
  const hits = (recent.get(ip) || []).filter((time) => now - time < WINDOW_MS);
  hits.push(now);
  recent.set(ip, hits);
  if (recent.size > 5000) recent.clear();
  return hits.length > MAX_PER_WINDOW;
}

const escapeHtml = (value) =>
  value.replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);

function buildEmail(enquiry) {
  const rows = [
    ['Name', enquiry.name],
    ['Company', enquiry.company || '-'],
    ['Phone', enquiry.phone],
    ['Email', enquiry.email || '-'],
    ['Product', enquiry.product || '-'],
  ];
  const textBody = `${rows.map(([label, value]) => `${label}: ${value}`).join('\n')}\n\nMessage:\n${enquiry.message}`;
  const htmlBody = `<table cellpadding="6" style="font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse">${rows
    .map(([label, value]) => `<tr><td style="color:#555"><b>${label}</b></td><td>${escapeHtml(value)}</td></tr>`)
    .join('')}</table><p style="font-family:Arial,sans-serif;font-size:14px;white-space:pre-wrap">${escapeHtml(enquiry.message)}</p>`;
  return { textBody, htmlBody };
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return reply(400, false, 'Invalid request.', ['The request body must be JSON.']);
  }

  // Bots fill the hidden "website" field or submit instantly: accept silently, send nothing.
  const filledTooFast = typeof body?.startedAt === 'number' && Date.now() - body.startedAt < MIN_FILL_MS;
  if (body?.website || filledTooFast) return reply(200, true, OK_MESSAGE);

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
  if (isRateLimited(ip)) {
    return reply(429, false, 'Too many enquiries from this connection. Please call us instead.', ['Rate limit reached.']);
  }

  const { data, errors } = validateEnquiry(body);
  if (Object.keys(errors).length > 0) {
    return reply(422, false, 'Please check the highlighted fields.', Object.values(errors));
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO, CONTACT_FROM } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.error('[contact] SMTP_HOST, SMTP_USER and SMTP_PASS must be set to send enquiries.');
    return reply(503, false, 'Online enquiries are not available right now. Please call or WhatsApp us.', [
      'Email delivery is not configured.',
    ]);
  }

  const port = Number(SMTP_PORT) || 465;
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
  const { textBody, htmlBody } = buildEmail(data);

  try {
    await transporter.sendMail({
      from: CONTACT_FROM || `"${company.shortName} Website" <${SMTP_USER}>`,
      to: CONTACT_TO || company.emails[1],
      replyTo: data.email || undefined,
      subject: `Website enquiry: ${data.product || 'General'} - ${data.name}`,
      text: textBody,
      html: htmlBody,
    });
  } catch (error) {
    console.error('[contact] Sending failed:', error instanceof Error ? error.message : 'unknown error');
    return reply(502, false, 'We could not send your enquiry. Please call or WhatsApp us.', ['Email delivery failed.']);
  }

  return reply(200, true, OK_MESSAGE);
}
