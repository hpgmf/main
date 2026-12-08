# College selection update

This is the complete original `hpgmf-main (1).zip` Next.js project with the requested additions. It is not a static rebuild or a patch.

## Routes

- `/` — new selection screen with two clickable college cards.
- `/medical-college` — original homepage, copied byte-for-byte from the original `src/app/page.tsx`. Original hero carousel, navbar, marquee, home sections, footer, assets, global stylesheet, layout and animations remain in use.
- `/nursing-college` — new dedicated nursing college page, using the original brand theme and enhanced building image at `public/nursing/nimta-campus.webp`.
- `/about`, `/academics`, `/careers`, `/contact` — original pages remain at their existing URLs.

Only the original navbar/footer Home and logo link destinations and homepage pathname detection were adjusted to `/medical-college`. Their visual markup and styling are unchanged. No unrelated design or database changes have been made. Existing links to unimplemented routes and placeholder links in the original archive are not part of this update.

The supplied nursing text describes institutional objectives rather than confirmed approvals or admissions. The nursing page therefore labels the programmes as proposed and does not claim regulatory approval. The building photo is an AI-enhanced rendering of the provided reference.

## Run locally on Windows

1. Extract the ZIP into a new, empty folder, for example `C:\office\hpgmf-updated`. The ZIP contains `package.json` directly at its root.
2. Open that exact folder in VS Code and open PowerShell.
3. Restore your own `.env` from your previous installation or hosting settings if required. No real credentials are included here. The new public pages do not query a database. The original Prisma configuration remains unchanged.
4. Run the commands below (use the existing lockfile and a supported Node.js version for the original Next.js dependencies):

```powershell
cd C:\office\hpgmf-updated
Test-Path .\package.json
npm ci
npm run dev -- --port 3100
```

5. Open `http://localhost:3100/`. Click Medical College to see the original homepage; click Nursing College to see the new page. Return to `/` to select another institution.

If your current folder contains an old `.next` directory, stop its dev server before removing the directory or use the new folder above. For production, run `npm run build` followed by `npm start`, or deploy the updated source to the same Next.js hosting configuration and retain your existing environment variables. This is a Next.js source package, not a static `public_html` upload.

## Verification

Original homepage source compared byte-for-byte; original files compared against the input ZIP. New/edited TSX syntax and local route/image references checked. Full dependency install and Next.js production build could not be completed in the offline test environment. No live database, browser rendering or production deployment has been verified.
