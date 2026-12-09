# HPGMF website — contact and CV mail setup

## What changed

- `/contact`: working enquiry submission; the Medical College home contact button links here.
- `/careers#apply`: general Foundation application form with CV, optional photograph and certificates. Campus-specific application links are provided here as well.
- `/medical-college#faculty-apply`: dedicated faculty application; replaces the old Send Your CV mailto action with a form link.
- `/nursing-college#careers`: dedicated Nursing College application form.
- `POST /api/submissions`: Node.js Next.js route, server-side recipient selection, Microsoft Graph email with actual file attachments, applicant Reply-To, size/format checks, honeypot, basic rate limiting and user-visible status. No additional npm dependencies. No CV files written to local disk by this code.

## 1. Confirm recipients

| Form | Server environment variable | Original recipient / required value |
|---|---|---|
| General enquiries | CONTACT_TO | info@hpgmf.org (existing homepage contact) |
| Foundation careers | CAREERS_TO | info@hpgmf.org (existing careers page) |
| Medical faculty | MEDICAL_FACULTY_TO | info@hpgmf.org (existing recruitment CTA) |
| Nursing faculty | NURSING_CAREERS_TO | Set the confirmed Nursing College recruitment address; none was supplied in the original source |

The first three defaults preserve the source code. Do not change `.org` to `.com` until the actual recipient mailbox is confirmed. Comma-separated addresses are supported (up to five); use only authorized recipients because every recipient receives the applicant's documents. Existing public email labels remain as in the original website. If the public addresses change, update the footer and contact/careers display copy too. Nursing submissions return a clear configuration error until that recipient is set.

## 2. Configure the Microsoft 365 sender (administrator required)

1. Sign in at https://entra.microsoft.com/ using an authorized tenant administrator account.
2. Open **App registrations** → **New registration**. Name it `HPGMF Website Mailer`; select single tenant; no redirect URI is needed.
3. Copy the **Application (client) ID** and **Directory (tenant) ID** from Overview.
4. Under **Certificates & secrets**, create a client secret and securely store its **Value** (not its Secret ID). Rotate before expiry. Do not share the secret in chat, GitHub, or browser code.
5. Ask the Exchange Online administrator to authorize application sending for a dedicated website sender mailbox only. Microsoft Graph uses the application `Mail.Send` permission; Exchange Online Application RBAC can scope `Application Mail.Send` to a specific mailbox. Prefer scoped RBAC without an overlapping unscoped Entra grant. If the administrator instead uses an Entra Graph `Mail.Send` application grant with admin consent, it is tenant-wide unless constrained by an appropriate Exchange application access policy. Do not leave the sender unrestricted. See Microsoft's current instructions below.
6. Confirm the sender is a provisioned Exchange Online mailbox, not simply an unverified domain or an alias without a mailbox. Recipients may be on another mail provider or domain. Existing MX records need not be changed to use the forms.

Microsoft documentation:
- https://learn.microsoft.com/en-us/graph/api/user-sendmail?view=graph-rest-1.0
- https://learn.microsoft.com/en-us/graph/auth-limit-mailbox-access
- https://learn.microsoft.com/en-us/entra/identity-platform/v2-oauth2-client-creds-grant-flow

## 3. Configure and deploy

Copy `.env.example` to `.env.local` for local development, or add its keys to your hosting provider's server environment settings. Fill the four M365 fields, the nursing recipient, and any approved recipient changes. Optionally set `SITE_ORIGIN` to the exact canonical website origin, for example `https://hpgmf.com` if that is the deployed hostname. Use one canonical hostname or leave this option unset if there are multiple legitimate origins; cross-site browser submissions are still rejected. Do not overwrite unrelated existing database or authentication variables.

```sh
npm ci
npm run build
npm start
```

Use a Next.js Node.js-capable hosting environment, not static file hosting. Allow outbound HTTPS to login.microsoftonline.com and graph.microsoft.com. Set a request body limit of at least 2.65 MB (and a function timeout sufficient for the two API calls, up to 35 seconds). Production rate limiting should be enforced by the hosting platform/WAF; the included memory-based limiter is a basic per-process safeguard only. If the proxy strips and sets a verified client-IP header, set `TRUSTED_IP_HEADER` accordingly. Do not trust a client-controlled forwarding header. For public recruitment use, enable additional anti-bot protection and attachment malware screening in your mail/security gateway. Signature checks in the route are not antivirus scanning or complete file-format verification.

## 4. Test after deployment

Submit one test enquiry and three CV applications with non-sensitive test PDFs. Verify the correct recipient, attachments, subject line, and Reply-To in the actual inbox and sender's Sent Items. Check spam/quarantine if needed. Graph HTTP 202 indicates submission accepted, not guaranteed delivery. A form must not show success if Graph refuses the request. Confirm the recruitment deadlines and placeholder phone/date copy before public launch; those were not changed in this mail update.

Attachments: required PDF/DOCX CV, optional JPEG/PNG photograph and up to two PDF certificate files. All attachments combined must be at most 2.5 MB (decimal). This deliberately keeps the Graph JSON request under its small-attachment limit; larger submissions would need a different upload and mail implementation.

## Automated verification

On Node.js 22.16 or later run:

```sh
node --experimental-transform-types --test tests/submissions.test.mjs
```

14 tests passed in the update environment using mocked OAuth and Microsoft Graph requests. Tests cover all four recipients, applicant Reply-To, attachment content, optional documents, invalid/oversized/missing files, bad email, honeypot, origin rejection, missing recipient/credentials, and Graph failure. No real email was sent. Full dependency installation and Next.js build could not be verified in the offline update environment; perform the production build and real mailbox tests before deployment.
