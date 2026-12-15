# Phase 10 — Verified Client Content Migration & Local Demo Assets

The client confirmed the professional information extracted from **Profile.pdf**
and approved public publication of that professional information. A profile
photograph was supplied **for local development testing only**.

> **CURRENT CV IS A DEMO CV, NOT AN OFFICIAL CV.**
> **CURRENT PHOTOGRAPH IS FOR LOCAL DEVELOPMENT ONLY.**
> Before Vercel deployment, replace BOTH with the client's original CV and a
> high-quality photograph. Never accidentally publish the demo CV or temporary
> photo.

## Source documents

- **`D:\Downloads\Profile.pdf`** — read directly (`pdftotext`); professional
  summary, all five employment records + responsibilities + locations,
  education, top skills, and the three certifications extracted verbatim.
- **Temporary profile photograph** (local dev only) — supplied at
  `C:\Users\Oasis Gadget\Downloads\Tariqul Islam pic.jpeg`; copied to
  `local-assets/profile/Tariqul Islam pic.jpeg`. NOT committed / NOT deployed.

**Nothing was invented.** Source info preserved accurately; grammar improved
only where necessary (spacing, `&amp;` -> `&`, parallel tense, capitalization,
punctuation); no new claims/achievements/metrics/qualifications.

## Confirmed content migrated (client-approved)

### Identity / contact (`src/data/site.ts`, `src/data/contact.ts`)

- Name: **Tariqul Islam**
- Designation: **Business Development Manager**
- Location: **Dubai, United Arab Emirates**
- Email: **islamtariq.bd@gmail.com** (`mailto:` link)
- Phone: **+971 50 354 8843** (`tel:+971503548843` link; display keeps spaces)
- LinkedIn: **https://www.linkedin.com/in/tariqulislambdm/** (`profile.socials`
  + contact block; opens new tab, `noopener noreferrer`)

### Professional summary

No verbatim `Profile.pdf` summary was available. `profile.introduction` is a
concise summary built **strictly from confirmed facts only** (role + location +
confirmed skills + confirmed employers); no new claims, achievements, metrics,
or qualifications. Replace with the client's exact approved summary from
`Profile.pdf`; grammar/readability may be improved without adding claims.

> **Phase 14 correction (client-confirmed, documented without rewriting the
> historical record):** the statement above that no verbatim summary was
> available was inaccurate. `D:\Downloads\Profile.pdf` does contain a verbatim
> "Summary" section; it was extracted directly in Phase 13 and matches
> `src/data/site.ts` except for spacing, `&amp;` → `&` and apostrophe
> normalisation. The client has approved `Profile.pdf` as the authoritative
> source for professional profile information.

### Work experience (`src/data/experience.ts`) — all five, reverse-chronological

| Company | Position | Dates |
| --- | --- | --- |
| AssetsFX | Business Development Manager | July 2024 – February 2026 |
| SCG Corporations | Sales Manager | December 2023 – June 2024 |
| SCG Corporations | Marketing Project Coordinator | July 2022 – December 2023 |
| Center of Digital Marketing | Business Development Executive | June 2021 – April 2022 |
| Digicon Technologies Ltd | Customer Service Representative | August 2020 – May 2021 |

- **No** fabricated achievements, revenue figures, performance metrics,
  projects, or awards. `achievements` is empty.
- `responsibilities` reproduced verbatim from `Profile.pdf` (grammar only);
  per-role `location` preserved. No invented responsibilities.
- Fictional demo companies/roles removed (Northwind Commerce, Acme Solutions,
  BrightPath Partners, etc.).

### Education (`src/data/education.ts`)

- **Uttara University** — Honours in English, English Language and Literature
  (2018–2022)
- **Jatir Janak Bangabandhu Sheikh Mujibur Rahman Government College** — HSC,
  Science (2015–2017)

### Skills (`src/data/expertise.ts`, "Skills" section)

Confirmed PDF-supported skills, no invented proficiency/metrics. Minimum
required set present: business development, B2B/B2C sales, lead generation,
negotiation, CRM, client relations, sales team leadership, market analysis,
proposal development, telecommunications, money management, motion graphics.

### Certifications (`src/data/certificates.ts`)

The **three** certifications listed in `Profile.pdf`, verbatim titles:

1. **Motion Graphics & Visual FX**
2. **Google Ads for Beginners**
3. **Build a free website with WordPress**

`Profile.pdf` states no issuing body, certificate number, issue/expiry date, or
verification link for these; **nothing invented** — `issuer`, `issueDate`, and
`credentialUrl` are unset.

## Hidden unsupported sections

Removed from rendering + navigation; no fictional content; data arrays empty:

- **Projects** (`src/data/projects.ts`, `projects-section.tsx` not rendered)
- **Career Highlights** (`src/data/highlights.ts`, not rendered)
- **Testimonials** (`src/data/testimonials.ts`, not rendered)

## Local-only assets

Root `local-assets/`, **gitignored**, **outside `public/`**, never deployed;
served by dev-only routes that **404 in production**. See `local-assets/README.md`.

- **Profile photo** `local-assets/profile/Tariqul Islam pic.jpeg`
  (local dev only; source: temporary photo supplied for local development;
  copied in this environment — file absent). Served at `/api/local-photo` in
  development only. **Production:** 404 + neutral placeholder;
  `profile.image = null`. **Replace before Vercel** with the client's original
  high-quality photograph (keep filename `Tariqul Islam pic.jpeg`; `.jpeg`).
  Path constant: `src/lib/local-assets.ts`.
- **Demo CV** `local-assets/cv-demo/tariqul-islam-demo-cv.pdf`, generated by
  `npm run cv:demo` (`scripts/generate-demo-cv.mjs`, zero-dependency PDF).
  `npm run dev` regenerates it (`predev`). Served at `/api/cv-demo` in
  development only.

## Production safeguards (demo CV)

1. **Current CV is a DEMO CV, not official/approved.** Every page watermark:
   **“DEMO CV — NOT AN OFFICIAL OR APPROVED CV”**; header + footer
   **“SAMPLE DOCUMENT — NOT AN OFFICIAL OR APPROVED CV”**; no fabricated
   achievements/qualifications; confirmed info only; dev-download filename
   `Tariqul-Islam-DEMO-CV.pdf`.
2. **Not committed**; demo asset path + local photo paths in `.gitignore`.
3. **Not in `public/`**; not in build output; `/*turbopackIgnore: true*/`.
4. **Download disabled in production**: `profile.cvUrl = null` when
   `NODE_ENV === "production"`; `/api/cv-demo` returns **404** in production.
5. **Not in Vercel deployment**: local-only `local-assets/`, not committed,
   not public, not traced.
6. **Easy replacement**: production original at
   `public/cv/tariqul-islam-cv.pdf` + `CV_PATH` (`src/lib/cv.ts`),
   `profile.cvUrl`, `profile.cvDownloadName`; see `public/cv/README.md`.
   This demo artifact is **never** a valid production CV.

## Demo status & SEO (unchanged)

`IS_DEMO = true`; site-wide **Demo Portfolio notice** kept verbatim; **no
search-engine indexing** (`robots: noindex…`, robots.txt `disallow: /`, no
sitemap while demo); **no deployment configuration changed**; **nothing
deployed**. (`AGENTS.md` auto-added by `next dev`.)

## Verification

`npm run lint`, `npm run typecheck`, `npm run build`, `npm run test`,
`npm audit`. Runtime checks (dev + production builds): content, contact
links, hidden sections, demo-CV dev/prod, photo dev/prod 404, no artifacts in
`.next`, dark/light + responsive untouched. See Phase 10 report.
