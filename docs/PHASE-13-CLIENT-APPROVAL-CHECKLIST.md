# Phase 13 — Client Approval & Final Content Readiness

**Date:** 2026-12-04
**Scope:** Audit and documentation only. **No deploy, no commit, no push, no DNS/domain change, no credentials, no production settings changed. `IS_DEMO=true`; Demo Portfolio notice, noindex and robots.txt protection preserved.**
**Source document inspected this phase:** `D:\Downloads\Profile.pdf` (54,751 bytes). Text was extracted directly from the PDF's compressed streams and ToUnicode CMap; no content was invented.

This checklist supersedes the earlier "public contact details outstanding" classification in Phase 11 (`docs/PHASE-11-PRODUCTION-READINESS.md` §4/§8.4) and Phase 12 (`docs/PHASE-12-PRE-DEPLOYMENT-CLEANUP.md` §4). The project owner has **confirmed** publication of the email, mobile number and LinkedIn URL; they must not be reported as unapproved.

---

## 1. Source-of-truth audit

- **Documented as authoritative:** `README.md` (Phase 10) states "Nothing was invented; `Profile.pdf` (`D:\Downloads\Profile.pdf`) was read directly"; `docs/PHASE-10-CONTENT-MIGRATION.md` lists `D:\Downloads\Profile.pdf` as the source document for the summary, five employment records, education, skills and three certifications. `src/data/*.ts` repeatedly cites `Profile.pdf` as the source.
- **Caveat:** Phase 11 §4 and Phase 12 §4 still list "Profile.pdf provenance confirmation" as an outstanding client sign-off. The document is documented as the source of truth in the repository, but the client has not yet explicitly confirmed that acceptance in this audit trail.
- **Conclusion:** treat `D:\Downloads\Profile.pdf` as the documented source of truth for "confirmed" content, while keeping **client provenance sign-off** as an outstanding approval. Do not replace or regenerate this file.

---

## 2. Professional summary — exact comparison

### 2.1 Exact summary available in `Profile.pdf` (verbatim, line-break joins normalised)

> Business Development Manager with 5+ years of experience in business development, sales, client relationship management, strategic partnerships, and digital marketing. I specialize in identifying growth opportunities, acquiring and retaining clients, developing sales strategies, building strategic partnerships, and driving revenue growth.My key strengths include B2B &amp;B2C Sales, Lead Generation, Business Negotiation, CRM, Client Relations, Sales Team Leadership, Market Analysis, and Proposal Development.I’m passionate about building strong business relationships, creating value, and turning opportunities into sustainable growth. Open to connecting with professionals, businesses, and potential partners for new opportunities and collaborations.

Genuine quirks present in the PDF: no space after `growth.` and after `Proposal Development.`; the literal HTML entity `&amp;` in `B2B &amp;B2C`; a typographic apostrophe in `I’m`. (Apparent missing spaces such as `inbusiness` are only PDF line-wrap extraction artifacts, not source content.)

### 2.2 Summary currently used on the website

`src/data/site.ts` → `professionalSummary` (also used as `about.biography`):

> Business Development Manager with 5+ years of experience in business development, sales, client relationship management, strategic partnerships, and digital marketing. I specialize in identifying growth opportunities, acquiring and retaining clients, developing sales strategies, building strategic partnerships, and driving revenue growth. My key strengths include B2B & B2C Sales, Lead Generation, Business Negotiation, CRM, Client Relations, Sales Team Leadership, Market Analysis, and Proposal Development. I'm passionate about building strong business relationships, creating value, and turning opportunities into sustainable growth. Open to connecting with professionals, businesses, and potential partners for new opportunities and collaborations.

### 2.3 Differences

| PDF | Website | Nature of change |
| --- | --- | --- |
| `growth.My key strengths` | `growth. My key strengths` | Added space |
| `Development.I’m passionate` | `Development. I'm passionate` | Added space; `’` → `'` |
| `B2B &amp;B2C` | `B2B & B2C` | HTML entity decoded |
| PDF line wrapping | Single flowing paragraph | Layout only |

No claims, achievements, metrics, qualifications or employers were added or removed.

### 2.4 The discrepancy (not silently resolved)

- `src/data/site.ts` comment: "Reproduced from Profile.pdf 'Summary' with only grammar fixes (spacing, `&amp;` -> `&`, punctuation)" — **accurate**: the PDF does contain a verbatim Summary section and the site text matches it with only the fixes above.
- `docs/PHASE-10-CONTENT-MIGRATION.md`: "No verbatim `Profile.pdf` summary was available … built strictly from confirmed facts only" — **inaccurate** as written; the verbatim Summary was present and has now been extracted.
- Phase 11 §4 / Phase 12 §4 recorded this as a provenance conflict. **Resolution status:** factual conflict identified, not silently resolved in content. **Client decision required:** confirm which final public wording to publish — (a) the grammar-corrected version currently on the site, or (b) a strictly verbatim rendering. Grammar/spacing cleanup is acceptable only if the client approves it.

---

## 3. Education wording — exact comparison

| Record | Exact wording in `Profile.pdf` | Current website wording (`src/data/education.ts`) |
| --- | --- | --- |
| 1 | `Uttara University` — `Hons in English, English Language and Literature, General` · `(2018 - June 2022)` | `Uttara University` — `Honours in English, English Language and Literature`; `2018` – `2022` |
| 2 | `Jatir Janak Bangabandhu Sheikh Mujibur Rahman Government College` — `H.S.C., Science` · `(April 2015 - March 2017)` | same institution — `HSC, Science`; `2015` – `2017` |

Differences requiring a client decision:
- `Hons` vs `Honours`; the word `General` is present in the PDF but omitted on the site.
- `H.S.C.` vs `HSC`.
- PDF gives `June 2022` and `April 2015 - March 2017`; the site shows years only (`2018`–`2022`, `2015`–`2017`).

The current site wording is a normalised/grammar-improved rendering of the same two records; no institution or qualification was invented. **Client decision required:** approve exact qualification wording and whether to show month-level dates.

---

## 4. Client approval checklist

### 4.1 Confirmed by the project owner (this phase)
- [x] Publication of `islamtariq.bd@gmail.com` on the public site.
- [x] Publication of mobile number `+971 50 354 8843` on the public site.
- [x] Publication of LinkedIn URL `https://www.linkedin.com/in/tariqulislambdm/`.
These are **confirmed**, not outstanding. Do not re-request or mark unapproved.

### 4.2 Previously confirmed information (Phase 10)
- [x] Public publication of the professional information extracted from `Profile.pdf`.
- [x] Identity: Tariqul Islam; designation: Business Development Manager; location: Dubai, United Arab Emirates.
- [x] All five employment records (employer, role, dates, location, responsibilities).
- [x] Two education records (institutions and qualifications at record level).
- [x] Twelve skills supported by the profile (summary + Top Skills).
- [x] Three certifications listed in `Profile.pdf` (titles only; no issuer/number/date invented).

### 4.3 Outstanding approvals / decisions
- [ ] Final professional-summary wording (§2.4).
- [ ] Exact education wording and date granularity (§3).
- [ ] Explicit client confirmation that `D:\Downloads\Profile.pdf` is the authoritative source of truth.
- [ ] Final approved public copy for the demo-era strings in §6.
- [ ] Original high-quality photograph supplied and approved for publication.
- [ ] Original approved CV PDF supplied and approved for publication.
- [ ] Launch decision: when to remove the Demo notice and set `IS_DEMO=false` (kept `true` now).
- [ ] Domain choice and `NEXT_PUBLIC_SITE_URL`; Resend sender/domain; Upstash credentials; Vercel commit/remote authorization.

### 4.4 Information that must NOT be published without confirmation
- The temporary local photograph or the generated watermarked demo CV.
- Any new achievement, revenue figure, metric, project, award, testimonial or certification not present in `Profile.pdf`.
- Any new contact channel or changed phone/email/LinkedIn detail beyond the three confirmed in §4.1.
- Any alternate/fabricated professional summary or education wording.
- Original photo/CV before they are supplied and explicitly approved.

---

## 5. Original asset replacement audit (procedures only — no files changed)

### 5.1 Original high-quality photograph
- **Documented in:** `docs/PHASE-11-PRODUCTION-READINESS.md` §3.1, `docs/PHASE-12-PRE-DEPLOYMENT-CLEANUP.md` §5.1, `local-assets/README.md`, `local-assets/profile/README.md`.
- **Procedure:** obtain the client's original approved photograph + publishing permission; optimise and place at a committed public path (e.g. `public/profile/tariqul-islam.webp`); set `profile.image` in `src/data/site.ts` to that path (production `resolveLocalPhotoSrc()` returns `null`, so `profile.image` becomes the source); keep the neutral TI placeholder and `profile.image = null` until the original is supplied; rebuild and verify the hero shows the real photo while `/api/local-photo` still returns 404.
- **Safety:** never copy the temporary photograph into `public/`, never use `/api/local-photo` in production, do not fabricate or derive an image. Remove the temporary local photo only after the original is installed and verified.

### 5.2 Official approved CV PDF
- **Documented in:** `docs/PHASE-11-PRODUCTION-READINESS.md` §3.2, `docs/PHASE-12-PRE-DEPLOYMENT-CLEANUP.md` §5.2, `public/cv/README.md`, `src/lib/cv.ts`, `local-assets/README.md`.
- **Procedure:** obtain the client's original approved CV PDF; place at `public/cv/tariqul-islam-cv.pdf`; set `profile.cvUrl = CV_PATH` and `profile.cvDownloadName = "Tariqul-Islam-CV.pdf"` in `src/data/site.ts`; rebuild; verify `200` + `application/pdf`, correct filename, `/api/cv-demo` → 404, and no demo watermark string in build output.
- **Safety:** until then, keep `profile.cvUrl = null` in production and the disabled download control active. The generated watermarked demo CV is never a production artifact and must not be committed or deployed.

### 5.3 Isolation verified without deletion
`.gitignore` (full `local-assets/` catch-all with README placeholders), `.vercelignore` (`local-assets/`, `.next/`, local env files), `next.config.ts` (`outputFileTracingExcludes`) and the `turbopackIgnore` hints in the two dev-only routes remain in place. Both temporary files are still present locally and are **not** in `public/`, the build output, tracing manifests or the client bundle. No files were deleted or replaced in Phase 13.

---

## 6. Public-facing copy audit (rewrite required at launch — not changed now)

The Demo Portfolio notice itself is **excluded from this rewrite list and must remain untouched** until the explicit launch step.

| Location | Current wording | Why it needs changing | Suggested direction |
| --- | --- | --- | --- |
| `src/data/site.ts` → `siteConfig.description` (also meta/OG/Twitter description) | "Demo portfolio (design preview) for Tariqul Islam, Business Development Manager. Content shown is illustrative and not verified professional history." | Now inaccurate: content is client-confirmed, not illustrative/unverified. | Accurate, client-approved professional description without "demo"/"illustrative". |
| `src/data/contact.ts` → `contactCopy.intro` | "Confirmed contact details are below. The form sends through the site's email delivery once configured; this remains a demo portfolio." | Exposes internal configuration status and demo status to visitors. | Visitor-facing invitation to get in touch, e.g. "Use the details below or send a message." |
| `src/data/experience.ts` → `experienceCopy.intro` | "Confirmed employment history for Tariqul Islam, reverse-chronological. Company, role, dates, location, and responsibilities are sourced from the client's CV (Profile.pdf); grammar may be improved without adding claims." | Internal provenance wording and filename leak into public UI. | Neutral section intro such as "A reverse-chronological record of professional experience." |
| `src/data/education.ts` → `educationCopy.intro` | "Confirmed academic background for Tariqul Islam." | Internal "confirmed" phrasing; also tied to the education wording decision in §3. | Neutral "Academic background." + approved qualification wording. |
| `src/data/expertise.ts` → `expertiseCopy.intro` | "Professional skills supported by Tariqul Islam's confirmed profile and career record." | Internal-sounding third-person provenance. | Visitor-facing skills intro. |
| `src/data/certificates.ts` → `certificatesCopy.intro` | "Professional certifications listed in Tariqul Islam's confirmed profile." | Third-person internal phrasing. | Visitor-facing certifications intro; keep the three titles unchanged. |
| `src/data/site.ts` → `about.biography` | Full `professionalSummary` from §2.2 | Subject to the summary wording decision in §2.4. | Use the client-approved final summary only. |
| `src/data/site.ts` → `about.careerOverview` | "Confirmed employment history spans AssetsFX, SCG Corporations, Center of Digital Marketing, and Digicon Technologies Ltd. See the Experience section for full dates." | Reads like an audit note, not public copy. | Natural first-person/neutral overview without "Confirmed…spans". |
| `src/components/sections/about-section.tsx` (line 12) | "Confirmed professional profile for {profile.name}, {profile.role}." | Third-person internal phrasing. | Natural visitor-facing line, e.g. "Professional profile of {name}." |
| `src/components/sections/about-section.tsx` (placeholder branches) | "Placeholder content — awaiting client information"; "To be added"; "Approved career overview and professional philosophy will appear here once provided." | Hidden now (`about.isPlaceholder=false`, `careerOverview` set), but must not surface at launch if data changes. | Remove or gate placeholder copy once all content is approved. |
| `src/components/sections/hero-section.tsx`, `src/components/layout/site-header.tsx` | "Download CV (Demo)"; disabled "Download CV" with title "CV will be available when provided" | Demo label is dev-only; production control is intentionally disabled until the original CV is supplied. | At launch, with the real CV: "Download CV" linked to `CV_PATH`. Keep disabled until then. |
| `src/components/ui/portrait.tsx` | Visible "Portrait placeholder"; `aria-label="Portrait placeholder — client photo pending"` | Correct while no original photo exists; must not remain after the photo is installed. | Real image with proper alt text; keep placeholder until original supplied. |
| `src/components/layout/demo-banner.tsx` + `src/data/demo.ts` | DEMO_NOTICE: "Demo Portfolio — Content shown is illustrative and not verified professional history."; DEMO_SAMPLE_LABEL: "Illustrative demo example — not verified professional history." | Required safety notice **now**. | **Do not change in Phase 13.** Remove/gate only at the approved launch step. |
| `src/components/ui/section-heading.tsx` | `sample` prop renders DEMO_SAMPLE_LABEL when true (currently inactive on visible sections) | Demo-era code path that must not reappear. | Remove/gate at launch with the demo module. |
| `src/app/layout.tsx` | Metadata derived from `siteConfig.description`; canonical/OG from `siteConfig.url`; JSON-LD gated on `!IS_DEMO` | Correct while demo; must be updated at launch with real domain and approved description. | Set real `NEXT_PUBLIC_SITE_URL`; enable indexing + verified Person JSON-LD only at launch. |

---

## 7. Production infrastructure requirements (unchanged, still outstanding)

- `NEXT_PUBLIC_SITE_URL` — real production origin, no trailing slash; currently falls back to `http://localhost:3000`. Rebuild after setting.
- `RESEND_API_KEY`, `CONTACT_EMAIL`, `FROM_EMAIL` — server-only; verified sender domain; missing values keep safe 503.
- `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` — server-only; distributed rate limiting; missing/unavailable keeps safe 503 (no fail-open).
- Node `>=20.9.0` (`engines`; local v24.18.0); pin Node 20/22/24 in Vercel. Zero-config Next.js build; no new `vercel.json` needed.
- No credentials or domains were created, invented or modified in Phase 13.

---

## 8. Verification performed (Phase 13)

| Command | Result |
| --- | --- |
| `npm run lint` | Pass |
| `npm run typecheck` | Pass |
| `npm run test` | 14/14 pass (one non-blocking Node module-type warning) |
| `npm audit` | 0 vulnerabilities |
| `npm run build` | Pass, no warnings |

Safety invariants confirmed:
- `src/data/demo.ts`: `IS_DEMO = true` — demo mode still enabled.
- Built `/`: `noindex, nofollow, noarchive, nosnippet, noimageindex` still present.
- Built `robots.txt`: `User-Agent: *` / `Disallow: /` — indexing still blocked.
- `.nft.json` manifests referencing `local-assets`: **0**; binary assets in `.next`: **0**; server-only env names / local-only filenames in `.next/static`: **0**.
- Temporary photo and demo CV still present locally, untouched, outside `public/` and excluded from Git/deployment.
- Git status unchanged from Phase 12: 76 staged new files, **no commits, no remote**; no deployment-related configuration changed this phase.

---

## Phase 14 update — client decisions received

- `D:\Downloads\Profile.pdf` is **confirmed as the authoritative source** for professional profile information (client decision 3).
- **Final public-facing website copy is approved** (client decision 4); the audited copy improvements in §6 were applied in Phase 14.
- Education wording and dates are **approved exactly as documented in `Profile.pdf`** (decision 2) and were applied in Phase 14.
- The Hero now uses a short introduction while the About section retains the full approved summary (decision 1).
- The original professional photograph and official CV **will be provided at the end of the project** (decision 5); the temporary local assets and placeholder/disabled controls remain in place until then.

**Status: AUDIT COMPLETE — decisions now received and applied in Phase 14. No deploy, commit, push, domain/DNS change, credential change, `IS_DEMO` change or indexing enablement.**
