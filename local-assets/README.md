# local-assets/ — LOCAL DEVELOPMENT ONLY

Everything in this directory is **local-only**.

- **Never commit** anything here except these `README.md` placeholder files.
- **Never deploy** anything here. It is outside `public/`, so Next.js never
  serves it statically; the dev-only API routes read it from disk in
  development and return 404 in production.
- **Gitignored** binaries: `*.webp`, `*.png`, `*.jpg`, `*.jpeg`, `*.avif`,
  `*.pdf` (see root `.gitignore`, Phase 10 section).

## profile/ — local-only profile photograph

- **Current file (local dev only):** `profile/Tariqul Islam pic.jpeg`
  (temporary photo for local development testing; source in Phase 10:
  temporary photo supplied for local development).
- **NOT** for production. Before Vercel deployment, **replace** it with the
  client's original high-quality photograph.
- Served in development only at `/api/local-photo`; production returns 404
  and renders the neutral portrait placeholder. `profile.image` stays `null`
  in `src/data/site.ts`.
- **Easy to replace:** drop the new image at
  `local-assets/profile/Tariqul Islam pic.jpeg` (keep the exact filename;
  `.jpeg` also accepted; see `src/lib/local-assets.ts` `LOCAL_PHOTO_BASENAME`). No code
  change needed. For production, do NOT ship this file; use a separate
  production asset path.

## cv-demo/ — local-only DEMO CV

- **Generated:** `npm run cv:demo` -> `cv-demo/tariqul-islam-demo-cv.pdf`.
- **Sample only.** Every page carries watermark
  **“DEMO CV — NOT AN OFFICIAL OR APPROVED CV”**; header + footer state it is
  a **SAMPLE DOCUMENT**. No fabricated achievements, metrics, projects,
  awards, certificate numbers, dates, or verification links. Confirmed work
  experience, education, skills, and contact info only.
- **Local development testing only.** Not committed; not in `public/`; not
  deployed. Served in development only at `/api/cv-demo`; production returns
  404 and the download control is disabled (`profile.cvUrl = null`).
- **Easy to replace with the original CV later:** put the client's ORIGINAL
  CV PDF at `public/cv/tariqul-islam-cv.pdf`, point `profile.cvUrl` at
  `CV_PATH` (`src/lib/cv.ts`), set `profile.cvDownloadName`, and remove this
  demo artifact. See `public/cv/README.md`. **The demo PDF must not be
  committed or deployed.**
