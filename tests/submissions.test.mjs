import { test } from 'node:test';
import assert from 'node:assert/strict';
import { POST } from '../src/app/api/submissions/route.ts';

Object.assign(process.env, { M365_TENANT_ID: 'test-tenant', M365_CLIENT_ID: 'test-client', M365_CLIENT_SECRET: 'test-secret', M365_SENDER_EMAIL: 'sender@example.com', NURSING_CAREERS_TO: 'nursing@example.com', SITE_ORIGIN: 'https://example.com' });
delete process.env.CONTACT_TO; delete process.env.CAREERS_TO; delete process.env.MEDICAL_FACULTY_TO;
let sent = []; let fail = false;
globalThis.fetch = async (url, options) => {
  if (url.includes('login.microsoftonline.com')) { assert.equal(options.body.get('grant_type'), 'client_credentials'); return Response.json({ access_token: 'mock-token' }); }
  assert.equal(url, 'https://graph.microsoft.com/v1.0/users/sender%40example.com/sendMail');
  assert.equal(options.headers.Authorization, 'Bearer mock-token');
  sent.push(JSON.parse(options.body));
  return new Response(null, { status: fail ? 503 : 202 });
};
function form(kind) {
  const data = new FormData();
  for (const [key, value] of Object.entries({ kind, name: 'Test Applicant', email: 'applicant@example.com', phone: '+91 1234567890', website: '', message: 'Test enquiry', subject: 'Admissions', position: 'Professor', specialty: 'Anatomy', location: 'Ambassa' })) data.set(key, value);
  if (kind !== 'enquiry') data.set('cv', new File(['%PDF-1.4\nTest'], 'cv.pdf', { type: 'application/pdf' }));
  return data;
}
const request = (data, origin = 'https://example.com') => new Request('https://example.com/api/submissions', { method: 'POST', body: data, headers: { origin } });
for (const [kind, recipient] of Object.entries({ enquiry: 'info@hpgmf.org', careers: 'info@hpgmf.org', faculty: 'info@hpgmf.org', nursing: 'nursing@example.com' })) {
  test(`${kind} sends to the correct recipient`, async () => {
    const data = form(kind); data.set('to', 'attacker@example.com');
    const response = await POST(request(data)); assert.equal(response.status, 200);
    const { message } = sent.at(-1); assert.equal(message.toRecipients[0].emailAddress.address, recipient);
    assert.equal(message.replyTo[0].emailAddress.address, 'applicant@example.com');
    if (kind !== 'enquiry') { assert.equal(message.attachments[0].name, 'cv.pdf'); assert.equal(Buffer.from(message.attachments[0].contentBytes, 'base64').toString(), '%PDF-1.4\nTest'); }
    else assert.equal(message.attachments, undefined);
  });
}
test('optional photograph and certificates are included', async () => {
  const data = form('careers'); data.set('photo', new File([new Uint8Array([255,216,255,0])], 'photo.jpg')); data.append('certificates', new File(['%PDF-1.4'], 'certificate.pdf'));
  assert.equal((await POST(request(data))).status, 200); assert.equal(sent.at(-1).message.attachments.length, 3);
});
test('missing CV rejected', async () => { const data = form('faculty'); data.delete('cv'); assert.equal((await POST(request(data))).status, 400); });
test('invalid file rejected', async () => { const data = form('careers'); data.set('cv', new File(['malformed'], 'cv.pdf')); assert.equal((await POST(request(data))).status, 400); });
test('oversized file rejected', async () => { const data = form('careers'); data.set('cv', new File([new Uint8Array(2_700_000)], 'cv.pdf')); assert.equal((await POST(request(data))).status, 413); });
test('invalid address rejected', async () => { const data = form('enquiry'); data.set('email', 'bad'); assert.equal((await POST(request(data))).status, 400); });
test('honeypot rejected', async () => { const data = form('enquiry'); data.set('website', 'spam'); assert.equal((await POST(request(data))).status, 400); });
test('cross-origin request rejected', async () => { assert.equal((await POST(request(form('enquiry'), 'https://elsewhere.example'))).status, 403); });
test('missing nursing recipient rejected instead of misrouting', async () => { delete process.env.NURSING_CAREERS_TO; assert.equal((await POST(request(form('nursing')))).status, 503); });
test('missing mail credentials rejected', async () => { delete process.env.M365_CLIENT_SECRET; assert.equal((await POST(request(form('enquiry')))).status, 503); process.env.M365_CLIENT_SECRET = 'test-secret'; });
test('provider failure is not reported as success', async () => { fail = true; assert.equal((await POST(request(form('enquiry')))).status, 502); });
