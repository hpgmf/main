import { Buffer } from 'node:buffer';

export const runtime = 'nodejs';

const MAX_FILES = 2_500_000;
const MAX_REQUEST = 2_650_000;
const WINDOW = 10 * 60_000;
const rates = new Map<string, { count: number; until: number }>();
const routes = {
  enquiry: { env: 'CONTACT_TO', fallback: 'info@hpgmf.org', label: 'General enquiry' },
  careers: { env: 'CAREERS_TO', fallback: 'info@hpgmf.org', label: 'Foundation careers' },
  faculty: { env: 'MEDICAL_FACULTY_TO', fallback: 'info@hpgmf.org', label: 'Medical College faculty' },
  nursing: { env: 'NURSING_CAREERS_TO', fallback: '', label: 'Nursing College careers' },
} as const;
type Route = keyof typeof routes;
const emailPattern = /^[^\s@<>;,]+@[^\s@<>;,]+\.[^\s@<>;,]+$/;
class InputError extends Error { constructor(message: string, public status = 400) { super(message); } }
function reply(message: string, status = 200) { return Response.json({ message }, { status, headers: { 'Cache-Control': 'no-store' } }); }
function field(data: FormData, key: string, max: number, required = true) {
  const value = data.get(key);
  if (value !== null && typeof value !== 'string') throw new InputError(`Invalid ${key}.`);
  const result = (value ?? '').trim();
  if ((required && !result) || result.length > max) throw new InputError(`Please provide a valid ${key}.`);
  return result;
}
function singleLine(value: string) { return value.replace(/[\r\n\t]+/g, ' '); }
function rateCheck(request: Request) {
  const now = Date.now();
  for (const [key, entry] of rates) if (entry.until <= now) rates.delete(key);
  // Only trust a client-IP header if your reverse proxy strips and sets it.
  const header = process.env.TRUSTED_IP_HEADER;
  const key = (header ? request.headers.get(header)?.split(',')[0]?.trim().slice(0, 128) : '') || 'shared';
  const current = rates.get(key) ?? { count: 0, until: now + WINDOW };
  if (current.count >= (key === 'shared' ? 60 : 8) || (!rates.has(key) && rates.size >= 10000)) throw new InputError('Too many submissions. Please try again later.', 429);
  current.count += 1; rates.set(key, current);
}
async function boundedForm(request: Request) {
  const contentType = request.headers.get('content-type') ?? '';
  if (!contentType.toLowerCase().startsWith('multipart/form-data;')) throw new InputError('Invalid form submission.', 415);
  if (Number(request.headers.get('content-length')) > MAX_REQUEST) throw new InputError('Attachments exceed the size limit.', 413);
  const reader = request.body?.getReader();
  if (!reader) throw new InputError('Missing form data.');
  const chunks: Uint8Array[] = []; let size = 0;
  try {
    while (true) {
      const { done, value } = await reader.read(); if (done) break;
      size += value.byteLength;
      if (size > MAX_REQUEST) { await reader.cancel(); throw new InputError('Attachments exceed the size limit.', 413); }
      chunks.push(value);
    }
  } finally { reader.releaseLock(); }
  try { return await new Response(new Uint8Array(Buffer.concat(chunks)), { headers: { 'Content-Type': contentType } }).formData(); }
  catch { throw new InputError('Unable to read the submitted form.'); }
}
const mimeTypes: Record<string, string> = { pdf: 'application/pdf', docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png' };
async function attachment(file: File, allowed: string[]) {
  const ext = file.name.split('.').pop()?.toLowerCase() ?? '';
  if (!allowed.includes(ext) || file.size === 0) throw new InputError('Please upload an accepted, non-empty file.');
  const bytes = Buffer.from(await file.arrayBuffer());
  const valid = ext === 'pdf' ? bytes.subarray(0, 5).toString() === '%PDF-' : ext === 'docx' ? bytes.subarray(0, 4).equals(Buffer.from([0x50,0x4b,0x03,0x04])) : ext === 'png' ? bytes.subarray(0, 8).equals(Buffer.from([137,80,78,71,13,10,26,10])) : bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255;
  if (!valid) throw new InputError('A file does not match its declared format.');
  return { '@odata.type': '#microsoft.graph.fileAttachment', name: file.name.replace(/[^a-zA-Z0-9._ -]/g, '_').slice(-120), contentType: mimeTypes[ext], contentBytes: bytes.toString('base64') };
}
async function sendMail(to: string[], from: string, name: string, email: string, subject: string, body: string, attachments: Awaited<ReturnType<typeof attachment>>[]) {
  const tenant = process.env.M365_TENANT_ID;
  const client = process.env.M365_CLIENT_ID;
  const secret = process.env.M365_CLIENT_SECRET;
  if (!tenant || !client || !secret || !emailPattern.test(from)) throw new InputError('Email service is not configured. Please contact the institution directly.', 503);
  const tokenResponse = await fetch(`https://login.microsoftonline.com/${encodeURIComponent(tenant)}/oauth2/v2.0/token`, {
    method: 'POST', cache: 'no-store', signal: AbortSignal.timeout(15000),
    body: new URLSearchParams({ client_id: client, client_secret: secret, scope: 'https://graph.microsoft.com/.default', grant_type: 'client_credentials' }),
  });
  if (!tokenResponse.ok) { console.error('Mail token request failed', tokenResponse.status); throw new Error('Mail authentication failed'); }
  const token = await tokenResponse.json() as { access_token?: string };
  if (!token.access_token) throw new Error('Mail authentication failed');
  const sent = await fetch(`https://graph.microsoft.com/v1.0/users/${encodeURIComponent(from)}/sendMail`, {
    method: 'POST', cache: 'no-store', signal: AbortSignal.timeout(20000),
    headers: { Authorization: `Bearer ${token.access_token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ message: { subject, body: { contentType: 'Text', content: body }, toRecipients: to.map(address => ({ emailAddress: { address } })), replyTo: [{ emailAddress: { address: email, name: singleLine(name) } }], ...(attachments.length ? { attachments } : {}) }, saveToSentItems: true }),
  });
  if (sent.status !== 202) { console.error('Mail submission failed', sent.status); throw new Error('Mail submission failed'); }
}
export async function POST(request: Request) {
  try {
    const origin = request.headers.get('origin');
    const expectedOrigin = process.env.SITE_ORIGIN;
    if (request.headers.get('sec-fetch-site') === 'cross-site' || (expectedOrigin && origin && origin !== expectedOrigin)) throw new InputError('Invalid submission origin.', 403);
    rateCheck(request);
    const data = await boundedForm(request);
    if (field(data, 'website', 200, false)) throw new InputError('Invalid submission.');
    const kind = field(data, 'kind', 20);
    if (!Object.hasOwn(routes, kind)) throw new InputError('Invalid enquiry type.');
    const route = routes[kind as Route];
    const recipients = (process.env[route.env] ?? route.fallback).split(',').map(s => s.trim()).filter(Boolean);
    if (!recipients.length || recipients.length > 5 || recipients.some(s => !emailPattern.test(s))) throw new InputError('The recipient mailbox has not been configured. Please contact the institution directly.', 503);
    const name = field(data, 'name', 120);
    const email = field(data, 'email', 254);
    const phone = field(data, 'phone', 40);
    if (!emailPattern.test(email) || !/^[+\d().\s-]{7,40}$/.test(phone) || phone.replace(/\D/g, '').length < 7) throw new InputError('Please enter a valid email and phone number.');
    const base = [`Name: ${name}`, `Email: ${email}`, `Phone: ${phone}`, `Form: ${route.label}`];
    const files = Array.from(data.values()).filter((v): v is File => typeof v !== 'string' && v.size > 0);
    if (files.length > 4 || files.reduce((sum, f) => sum + f.size, 0) > MAX_FILES) throw new InputError('Please keep all attachments within 2.5 MB total.', 413);
    let subject: string;
    const attachments: Awaited<ReturnType<typeof attachment>>[] = [];
    if (kind === 'enquiry') {
      if (files.length) throw new InputError('Attachments are only accepted for career applications.');
      subject = `[Website enquiry] ${singleLine(field(data, 'subject', 180))}`;
      base.push(`Message:\n${field(data, 'message', 4000)}`);
    } else {
      const position = field(data, 'position', 120);
      const specialty = field(data, 'specialty', 120, false);
      const location = field(data, 'location', 120);
      subject = `[${route.label}] ${singleLine(position)}${specialty ? ' | ' + singleLine(specialty) : ''} | ${singleLine(location)}`;
      base.push(`Position: ${position}`, `Specialty: ${specialty || 'Not specified'}`, `Preferred location: ${location}`, `Message:\n${field(data, 'message', 4000, false) || 'Not provided'}`);
      const cv = data.get('cv');
      if (!cv || typeof cv === 'string' || !cv.size) throw new InputError('Please attach your CV (PDF or DOCX).');
      attachments.push(await attachment(cv, ['pdf','docx']));
      const photo = data.get('photo');
      if (photo && typeof photo !== 'string' && photo.size) attachments.push(await attachment(photo, ['jpg','jpeg','png']));
      const certificates = data.getAll('certificates').filter((v): v is File => typeof v !== 'string' && v.size > 0);
      if (certificates.length > 2) throw new InputError('Upload up to two certificate PDFs.');
      for (const file of certificates) attachments.push(await attachment(file, ['pdf']));
      if (files.length !== attachments.length) throw new InputError('Unexpected attachment.');
    }
    await sendMail(recipients, process.env.M365_SENDER_EMAIL ?? '', name, email, subject, base.join('\n\n'), attachments);
    return reply(kind === 'enquiry' ? 'Your enquiry has been submitted successfully.' : 'Your application has been submitted successfully.');
  } catch (error) {
    if (error instanceof InputError) return reply(error.message, error.status);
    console.error('Website mail submission error', error instanceof Error ? error.name : 'Unknown');
    return reply('Unable to submit right now. Please try again later or contact the institution directly.', 502);
  }
}
