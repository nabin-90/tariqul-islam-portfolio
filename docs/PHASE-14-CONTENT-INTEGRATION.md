# Phase 14 — Approved Content Integration

**Date:** 2026-12-04
**Scope:** Apply client-confirmed content decisions. No deploy, no commit/push, no DNS/domain change, no credentials, no production-setting changes. `IS_DEMO=true`, Demo notice, noindex and `robots.txt` protection unchanged.

## Client decisions applied

1. Hero summary shorter than About summary.
2. Education wording and dates approved exactly as documented in `Profile.pdf`.
3. `Profile.pdf` confirmed as authoritative source for professional profile information.
4. Final public-facing website copy approved.
5. Original photograph and official CV will arrive at the end of the project.

## Before / after — Hero wording

**Before (Hero duplicated the full About summary):**
> Business Development Manager with 5+ years of experience in business development, sales, client relationship management, strategic partnerships, and digital marketing. I specialize in identifying growth opportunities, acquiring and retaining clients, developing sales strategies, building strategic partnerships, and driving revenue growth. My key strengths include B2B & B2C Sales, Lead Generation, Business Negotiation, CRM, Client Relations, Sales Team Leadership, Market Analysis, and Proposal Development. I'm passionate about building strong business relationships, creating value, and turning opportunities into sustainable growth. Open to connecting with professionals, businesses, and potential partners for new opportunities and collaborations.

**After (Hero only):**
> Business Development Manager with 5+ years of experience in business development, sales, and building strong client relationships.

**About:** unchanged full approved summary (`src/data/site.ts` → `about.biography` → `src/data/site.ts` → `professionalSummary`). All claims in the short Hero line are already present in the approved PDF summary; no new achievements, metrics or qualifications were introduced.

## Education (client-approved source wording)

| Record | Rendered qualification | Rendered dates |
| --- | --- | --- |
| Uttara University | `Hons in English, English Language and Literature, General` | `2018 — June 2022` |
| Jatir Janak Bangabandhu Sheikh Mujibur Rahman Government College | `H.S.C., Science` | `April 2015 — March 2017` |

`Hons`, `H.S.C.`, `General`, and the month-level dates are preserved from `Profile.pdf`; nothing was simplified. Only the typographic separator is the site's existing em dash.

## Public-facing copy changes

| File | Change |
| --- | --- |
| `src/data/site.ts` | Meta/OG/Twitter description now an approved professional description; no "demo/illustrative" wording. `about.careerOverview` rewritten as visitor-facing text. Added `heroIntroduction`; full summary remains in `about.biography`. |
| `src/data/contact.ts` | Intro now "Get in touch using the details below, or send a message with the form." — removed demo/configuration notes. |
| `src/data/experience.ts` | Intro now "A reverse-chronological record of professional experience." — removed `Profile.pdf` reference and internal notes. |
| `src/data/education.ts` | Intro now "Academic background."; records set to approved PDF wording/dates. |
| `src/data/expertise.ts` | Intro now "Key professional skills." |
| `src/data/certificates.ts` | Intro now "Professional certifications."; three approved titles unchanged. |
| `src/components/sections/about-section.tsx` | "Confirmed professional profile for …" → "Professional profile of …"; removed internal placeholder/"To be added" branches. |
| `src/components/sections/hero-section.tsx` | Hero text now uses `profile.heroIntroduction`; dev CV label "Download CV (Demo)" → "Download sample CV". |
| `src/components/ui/portrait.tsx` | Placeholder labels now "Professional photograph — coming soon" / "Photo coming soon"; the neutral TI placeholder itself is unchanged and still active. |

No public-facing reference to `Profile.pdf`, internal audit notes, or development notes remains in the rendered page. **The Demo Portfolio notice was not changed.**

## Source-of-truth documentation

- `docs/PHASE-10-CONTENT-MIGRATION.md`: added a clearly marked **Phase 14 correction** beneath the historical statement, recording that the PDF does contain a verbatim Summary and that the client confirmed `Profile.pdf` as authoritative — the historical record was preserved, not rewritten.
- `docs/PHASE-13-CLIENT-APPROVAL-CHECKLIST.md`: appended a Phase 14 update recording all five client decisions.
- `README.md`: added a Phase 14 status paragraph.

## Original assets

No files were replaced or deleted. `local-assets/profile/Tariqul Islam pic.jpeg` and `local-assets/cv-demo/tariqul-islam-demo-cv.pdf` remain local-only, gitignored and excluded from Vercel via `.vercelignore` and `outputFileTracingExcludes`. Production continues to render the neutral portrait placeholder and the disabled CV control. Original photo and official CV are to be supplied at the end of the project (documented above).

## Verification results

| Command | Result |
| --- | --- |
| `npm run lint` | Pass |
| `npm run typecheck` | Pass |
| `npm run test` | 14/14 pass (one benign Node module-type warning) |
| `npm audit` | 0 vulnerabilities |
| `npm run build` | Pass, no warnings |

Rendered production output checks:
- Hero short introduction present; full summary present only in the About section — no duplication.
- Education strings `Hons in English, English Language and Literature, General`, `H.S.C., Science`, `2018 — June 2022`, `April 2015 — March 2017` present.
- `Profile.pdf`, "Confirmed professional profile", "To be added", "awaiting client information", "grammar may be improved", "Download CV (Demo)", "Portrait placeholder", and fictional demo markers (Northwind/Acme/BrightPath): 0 occurrences.
- Demo protection: `IS_DEMO=true`; noindex meta present; Demo notice present; Person JSON-LD absent; `robots.txt` = `Disallow: /`.
- Local-only isolation: 0 `.nft.json` references to `local-assets`, 0 binary assets in `.next`, 0 server-only env names/local-only filenames in `.next/static`.

## Remaining blockers

1. Original professional photograph (end of project).
2. Official approved CV PDF (end of project).
3. Domain / `NEXT_PUBLIC_SITE_URL`, Resend variables, Upstash variables, Node pin and Vercel Git authorization.
4. Explicit launch decision to remove the Demo notice, set `IS_DEMO=false`, enable indexing and verified Person JSON-LD.

**Status: VERIFICATION COMPLETE — no deployment, commit, push or production-setting change.**
