# Phase 11 — Real Production Readiness Audit

**Date:** 2026-12-04
**Scope:** Audit and preparation only. **No deployment, no DNS change, no domain purchase, no credential creation or modification. `IS_DEMO` remains `true`. Demo notice, noindex and robots disallow remain active.**
**Runtime observed:** Node `v24.18.0`, npm `11.16.0`, Next.js `16.4.6` (Turbopack), React `19.3.1`.

---

## 1. Production readiness assessment

**Verdict: the codebase is build-ready and safely non-indexable, but it is NOT ready for public launch.** No launch blockers were introduced by the code; the remaining blockers are original assets, client sign-offs, real domain/credentials, a Git repository for the Vercel import, and launch-time copy/SEO changes.

| Area | State | Notes |
| --- | --- | --- |
| Next.js app & config | Ready | `next.config.ts` only sets `reactStrictMode`. No `vercel.json` needed; no config changes made. |
| Profile/content data | Ready with approvals pending | Five confirmed employment records, education, skills, three certifications. See §4. |
| Demo-mode implementation | Correct | `IS_DEMO = true`; noindex/nofollow/noarchive/nosnippet/noimageindex meta; `robots.txt` `Disallow: /`; JSON-LD suppressed; DemoBanner visible. |
| Local-only assets | Correct in code; one deployment hygiene risk | Both assets are outside `public/`, gitignored, dev-only routes 404 in production. Production file-tracing manifests still list the temp photo — see §7. |
| CV download | Correct | DEMO CV only in dev; `profile.cvUrl = null` in production; disabled control shown; `/api/cv-demo` → 404. Original CV slot documented. |
| Profile image | Correct | `profile.image = null`; neutral "TI" placeholder in production; `/api/local-photo` → 404. Original-photo slot documented. |
| Contact API | Ready | Validation, honeypot, 16 KB limit, JSON-only, safe errors, plain-text email, `Reply-To`, no false success. |
| Resend integration | Ready to configure | Server-only; no credentials in repo; all three env vars required else 503. |
| Upstash rate limiting | Ready to configure | Distributed `INCR`+`PEXPIRE`, trusted-IP keyed, fail-safe 503 when unconfigured/unavailable in production. |
| SEO/metadata | Safe but needs launch edits | Canonical/OG/sitemap currently fall back to `http://localhost:3000`; description and some section copy still describe a demo portfolio. |
| Robots/sitemap | Safe | `Disallow: /` in demo; sitemap still generated but not advertised. |
| Environment variables | Missing in production | `.env.example` only, all values blank. No real domain or credentials present. |
| Git ignore rules | Correct | `.env*`, `*.pem`, `*.tsbuildinfo`, local asset binaries ignored. |
| Vercel configuration | Not configured | No `vercel.json`; **no Git repository exists in this directory**, which blocks the documented Vercel Git import. |
| Node compatibility | Compatible | `engines: >=20.9.0`; current v24.18.0; Vercel should pin Node 20/22/24. |

---

## 2. Verification results (all run, all passing)

| Command | Result |
| --- | --- |
| `npm run lint` | Pass (no output/errors) |
| `npm run typecheck` | Pass, both before and after `npm run build` |
| `npm run build` | Pass. Routes: `/`, `/_not-found`, `/icon.svg`, `/robots.txt`, `/sitemap.xml` static; `/api/contact`, `/api/cv-demo`, `/api/local-photo` dynamic |
| `npm run test` | Pass — 14/14 rate-limit tests. One non-blocking Node warning: `MODULE_TYPELESS_PACKAGE_JSON` (no `"type": "module"` in `package.json`). |
| `npm audit` | `found 0 vulnerabilities` |

### Production-build smoke tests (`next start -p 3100`, `NODE_ENV=production`)

| Probe | Observed | Expected |
| --- | --- | --- |
| `GET /` | `200`; `<title>Tariqul Islam — Business Development Manager</title>` | Pass |
| Robots meta in HTML | `noindex, nofollow, noarchive, nosnippet, noimageindex` | Pass |
| Demo notice | Visible twice in rendered HTML | Pass (must stay until launch) |
| Person JSON-LD | Absent (0 occurrences) | Pass (suppressed in demo) |
| CV control | Disabled buttons, `Download CV — not available yet` | Pass |
| Portrait | `Portrait placeholder — client photo pending`, TI monogram | Pass |
| Five employers in HTML | AssetsFX, SCG Corporations ×2, Center of Digital Marketing, Digicon Technologies Ltd | Pass |
| Fictional demo markers | Northwind/Acme/BrightPath absent | Pass |
| `GET /api/cv-demo` | `404` | Pass |
| `GET /api/local-photo` | `404` | Pass |
| `GET /robots.txt` | `200`, `User-Agent: *` / `Disallow: /`, no sitemap line | Pass |
| `GET /sitemap.xml` | `200`; `<loc>http://localhost:3000</loc>` | **Needs env at launch** |
| Canonical link in HTML | `http://localhost:3000` | **Needs env at launch** |
| `GET /icon.svg` | `200 image/svg+xml` | Pass |
| Unknown route | `404` | Pass |
| `POST /api/contact` (valid JSON, no Upstash) | `503 Rate limiting is temporarily unavailable...` | Pass — fail-safe |
| `POST /api/contact` (honeypot filled) | `400 Submission rejected.` | Pass |
| `POST /api/contact` (`text/plain`) | `415 Unsupported content type.` | Pass |
| `GET /api/contact` | `405` | Pass |
| Server-only env names in `.next/static` | 0 occurrences | Pass |

**Note:** live Resend delivery and live Upstash `429` could not be exercised — no real credentials exist and none were invented.

---

## 3. Production assets — replacement procedures (NOT executed)

### 3.1 Original high-quality professional photograph

1. Obtain the client's original, approved, high-quality photograph and written permission to publish it. Do not generate, crop from the temporary photo, or substitute a stock image.
2. Optimise it (right dimensions, WebP/AVIF or JPEG) and place it at a stable **committed** public path, e.g. `public/profile/tariqul-islam.webp`. Never put it in `local-assets/` or rely on `/api/local-photo` in production.
3. In `src/data/site.ts`, set `profile.image` to that public path (e.g. `"/profile/tariqul-islam.webp"`). `resolveLocalPhotoSrc()` returns `null` in production, so `profile.image` is the production source. The `Portrait` component already supplies `alt` from name/role.
4. Delete the temporary file `local-assets/profile/Tariqul Islam pic.jpeg` and clear `.next` before building. Add `local-assets/` to `.vercelignore` as a belt-and-braces deployment exclude (see §7).
5. Rebuild and verify in production: hero shows the real photo, `/api/local-photo` still returns `404`, and no image binaries from `local-assets/` appear in the build output.
6. Only after the photo is approved may an OG image be considered; the current Twitter card is `summary` and no OG image is fabricated.

### 3.2 Tariqul Islam's original approved CV PDF

1. Obtain the client's original approved CV PDF. Confirm its content matches the public site data and the intended public filename. **The generated `tariqul-islam-demo-cv.pdf` is never acceptable in production.**
2. Place the original at `public/cv/tariqul-islam-cv.pdf` (exact path from `CV_PATH` in `src/lib/cv.ts`).
3. In `src/data/site.ts`, set `profile.cvUrl = CV_PATH` and `profile.cvDownloadName = "Tariqul-Islam-CV.pdf"`. The header and hero then switch from the disabled buttons to real download links automatically.
4. Leave `/api/cv-demo` inert (it already returns `404` in production). Remove the local demo PDF; it is gitignored and must never be committed. Optionally retire `npm run cv:demo` / `predev` once the original is in place.
5. Rebuild and verify: `GET /cv/tariqul-islam-cv.pdf` → `200` + `application/pdf`, filename correct, `/api/cv-demo` → `404`, and the string `DEMO CV — NOT AN OFFICIAL OR APPROVED CV` is absent from the build output.

---

## 4. Content verification

**Confirmed and correct in the rendered production HTML:**

- Identity: Tariqul Islam · Business Development Manager · Dubai, United Arab Emirates.
- Five employment records, reverse-chronological, with confirmed dates and locations: AssetsFX (BDM, Jul 2024–Feb 2026), SCG Corporations (Sales Manager, Dec 2023–Jun 2024), SCG Corporations (Marketing Project Coordinator, Jul 2022–Dec 2023), Center of Digital Marketing (BDE, Jun 2021–Apr 2022), Digicon Technologies Ltd (CSR, Aug 2020–May 2021). No invented achievements; all `achievements` arrays are empty.
- Certifications: exactly three profile-listed titles — Motion Graphics & Visual FX; Google Ads for Beginners; Build a free website with WordPress. No issuer, number, date or verification link was invented.
- Education: Uttara University (Honours in English, English Language and Literature, 2018–2022); Jatir Janak Bangabandhu Sheikh Mujibur Rahman Government College (HSC, Science, 2015–2017).
- Twelve confirmed skills, no proficiency/metrics invented.
- Projects, Career Highlights and Testimonials: empty arrays; their components return `null`, and nav links to them are removed. No fictional companies, metrics, projects or testimonials remain.
- Contact: email `islamtariq.bd@gmail.com`, phone `+971 50 354 8843` (`tel:+971503548843`), LinkedIn `https://www.linkedin.com/in/tariqulislambdm/`.

**Outstanding content approvals:**

1. **Professional summary provenance conflict.** `src/data/site.ts` says it is "reproduced from Profile.pdf 'Summary' with only grammar fixes", while `docs/PHASE-10-CONTENT-MIGRATION.md` says "No verbatim Profile.pdf summary was available … built strictly from confirmed facts". Obtain the client's exact approved summary and reconcile the claim before launch.
2. **Education wording** (`src/data/education.ts` and `educationCopy.intro`) is prepared but still needs final client approval of the exact qualification wording.
3. **Public contact details — CONFIRMED (Phase 13).** The project owner has approved publication of `islamtariq.bd@gmail.com`, `+971 50 354 8843` and `https://www.linkedin.com/in/tariqulislambdm/`. This item is no longer outstanding; see `docs/PHASE-13-CLIENT-APPROVAL-CHECKLIST.md` §4.1.
4. **Profile.pdf provenance** — confirm the client accepts `D:\Downloads\Profile.pdf` as the authoritative source for all "confirmed" content.
5. **Launch copy cleanup** (do not execute now): `siteConfig.description` still says "Content shown is illustrative and not verified professional history"; `contactCopy.intro` says "this remains a demo portfolio"; `experienceCopy.intro` exposes the internal filename `Profile.pdf`; `about-section.tsx` contains internal-sounding text ("Confirmed professional profile for…", "Confirmed employment history spans…"). These are now inaccurate/awkward next to verified content and must be rewritten with client-approved wording before `IS_DEMO=false`.

---

## 5. Production SEO launch procedure (documented, NOT executed)

Order matters. Perform only after §3 assets and §4 approvals are complete.

1. **Client sign-off** on all content, the original photo and CV, and the final public contact details.
2. **Remove the Demo Portfolio notice**: delete/gate `<DemoBanner />` in `src/components/layout/site-shell.tsx`. (Keep it while `IS_DEMO` is true.)
3. **Set `IS_DEMO = false`** in `src/data/demo.ts`. This single flag restores: `robots` meta `{ index: true, follow: true }`, `robots.txt` `Allow: /` + sitemap link, and suppresses the `DEMO_SAMPLE_LABEL` path where the sample flags are false. Remove the now-unused demo module/labels once no references remain.
4. **Set `NEXT_PUBLIC_SITE_URL`** in Vercel → Project → Settings → Environment Variables to the real production origin, no trailing slash. This fixes `metadataBase`, canonical, OG `url`, sitemap `<loc>`, robots sitemap link and JSON-LD `url`. **Rebuild after changing any `NEXT_PUBLIC_*` value.**
5. **Update canonical metadata**: replace the demo wording in `siteConfig.description` and title if needed; keep `alternates.canonical` pointing at the real origin. Do not leave `http://localhost:3000` anywhere in production output.
6. **Restore robots/sitemap behaviour**: with `IS_DEMO=false` and `NEXT_PUBLIC_SITE_URL` set, `robots.txt` becomes `Allow: /` plus `Sitemap: <real-url>/sitemap.xml`, and `/sitemap.xml` emits the real URL. Verify both after deploy.
7. **Enable verified Person structured data only when appropriate**: JSON-LD is already gated on `!IS_DEMO` and contains only `name`, `jobTitle`, `url`. Enable it only after the identity/role are client-approved and the real URL is set. Do not add `sameAs`, `worksFor`, `image`, `email` or `alumniOf` without verified sources.
8. **Rebuild, smoke-test, then deploy** in the sequence in §8. Submit for indexing only after verifying the live domain, and never before the demo notice is gone.

---

## 6. Production infrastructure audit

- **Resend** (`POST /api/contact`): `RESEND_API_KEY`, `CONTACT_EMAIL`, `FROM_EMAIL` are read server-side only; `from`/`to` from env, visitor email used as `reply_to`, plain-text body with CRLF stripped from name/subject; errors return `502`, missing config `503`; never a false success. No key exists in the repo.
- **Upstash Redis**: `@upstash/redis` REST, server-only URL/token env vars; fixed-window `INCR`+`PEXPIRE`; default 5 requests / 10 min per trusted IP; tunable via `CONTACT_RATE_LIMIT_MAX` / `CONTACT_RATE_LIMIT_WINDOW_SECONDS`; `RATE_LIMIT_REQUIRED` can force fail-safe outside production. Redis client is cached per instance and safe for serverless.
- **Distributed contact-form rate limiting**: no in-memory state; `getClientIp` prefers `x-vercel-forwarded-for`, then `x-real-ip`, then `x-forwarded-for`, falling back to a shared `unknown` bucket. **This relies on running behind a trusted proxy/platform (Vercel) that sanitises these headers** — a direct client must not be able to set `x-real-ip`. `429` includes `Retry-After` and `X-RateLimit-*` headers.
- **Fail-safe behaviour**: verified in the production smoke test — with no Upstash configured, a valid submission returns `503`, not success. Provider errors, unconfigured production and `RATE_LIMIT_REQUIRED=true` all deny. Non-production + unconfigured skips rate limiting for local dev.
- **Production-only environment variables**: `RESEND_API_KEY`, `CONTACT_EMAIL`, `FROM_EMAIL`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` are server-only; only `NEXT_PUBLIC_SITE_URL` is public. `.env.example` has blank values; no `.env.local` / `.env.production*` exists.
- **`NEXT_PUBLIC_SITE_URL`**: unset. Currently the production build emits `http://localhost:3000` in canonical, OG, sitemap and (when enabled) JSON-LD. Must be set to the real domain before launch.
- **Vercel compatibility**: zero-config Next.js; `runtime = "nodejs"` on all API routes; `reactStrictMode`; no `vercel.json` required. **No Git repository currently exists**, so the documented "Import the Git repo in Vercel" step cannot be performed yet.
- **Node.js compatibility**: `engines >=20.9.0`; observed v24.18.0 satisfies it. Pin Node 20 LTS / 22 / 24 in Vercel. `@types/node` is 26.x (ahead of the runtime; harmless).
- **Secret exposure**: no secret patterns found in the working tree; server-only env names absent from `.next/static`; no credentials invented or changed.

---

## 7. Deployment safety findings

| Requirement | Status | Evidence / action |
| --- | --- | --- |
| Demo CV excluded from production | **Pass** | Not in `public/`; gitignored; absent from `.nft.json` manifests; `/api/cv-demo` → `404`; download disabled. |
| Temporary photograph excluded from production | **Risk — action required** | File is outside `public/` and gitignored (so absent from a clean Git-based Vercel build), **but production `.nft.json` manifests for `/` and `/api/local-photo` still list `local-assets/profile/Tariqul Islam pic.jpeg`**. If deploying the current working tree, a prebuilt `.next`, or a standalone/serverless output from this machine, the temp photo can be traced into the deployment. Delete the file, clear `.next`, rebuild from a clean checkout, and add `local-assets/` to `.vercelignore` before deploying. |
| Dev image cache | **Action required** | `.next/dev/cache/images/` contains 3 WebP files produced by dev image optimisation of the temporary photo. `.next/` is gitignored and not part of a Git-based Vercel build, but never deploy a local `.next` from this machine; clear it before any prebuilt upload. |
| Local-only asset routes 404 in production | **Pass** | Both `/api/cv-demo` and `/api/local-photo` returned `404`. |
| No secrets committed | **Pass (working tree)** | No Git history exists to audit; working-tree scan found no secret files/patterns, `.env.example` blank, no `.env.local`. |
| No localhost URLs in production | **Not yet satisfied** | Production HTML contains `http://localhost:3000` four times (canonical + OG + RSC payload) and `/sitemap.xml` `<loc>` is localhost because `NEXT_PUBLIC_SITE_URL` is unset. Must set the real domain before deploy. |
| No accidental indexing while `IS_DEMO=true` | **Pass** | `noindex,nofollow,noarchive,nosnippet,noimageindex`, `robots.txt Disallow: /`, no sitemap advertisement, JSON-LD suppressed, 404 pages noindex. |
| Git repository for Vercel import | **Missing** | `git status` → `fatal: not a git repository`. Initialise/commit before Vercel import (do not commit local-only binaries). |

---

## 8. Final report

### 8.1 Production readiness assessment
Build-verified, security-hardened and safely hidden from search engines. **Not launch-ready** until original assets, client approvals, real domain/credentials, Git repository and launch copy/SEO edits are in place.

### 8.2 Completed requirements
- Full project audit against Phase 9 and Phase 10 requirements.
- All five verification commands executed and passing; production-build smoke tests executed.
- Confirmed demo CV and temporary photo are gated to development only; production routes return `404`.
- Confirmed no fictional companies, achievements, metrics, projects or testimonials in public content; five employment records accurate; certifications limited to three profile-listed titles.
- Documented photo and CV replacement procedures (§3) and the SEO launch procedure (§5). No launch changes were executed.

### 8.3 Missing original assets
1. Original high-quality professional photograph.
2. Tariqul Islam's original approved CV PDF.

### 8.4 Missing client approvals
1. Exact approved professional summary wording (source conflict between code comment and Phase 10 doc).
2. Final wording of the two education records.
3. Public contact publication approval — **confirmed by the project owner (Phase 13)**; no longer outstanding.
4. Confirmation that `Profile.pdf` is the authoritative source for all "confirmed" content.
5. Approved replacement public copy for the demo-era descriptions listed in §4 item 5.

### 8.5 Missing credentials and domain configuration
- `NEXT_PUBLIC_SITE_URL` (real production origin, no trailing slash).
- `RESEND_API_KEY`, `CONTACT_EMAIL`, `FROM_EMAIL` (sender domain verified in Resend).
- `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`.
- A Git repository/remote for Vercel import; Node version pinned in Vercel.

### 8.6 Security and SEO findings
- **Security:** contact API, Resend and Upstash usage, fail-safe behaviour and secret handling are sound; no secrets found. Rate-limit IP trust depends on Vercel-style proxy headers. One deployment-hygiene risk: production file tracing lists the temporary photo.
- **SEO:** demo protections are correct. Canonical/OG/sitemap still fall back to localhost, and several public strings still describe the site as a demo. Person JSON-LD is correctly suppressed and verified-only.

### 8.7 Exact remaining manual tasks
1. Obtain and approve the original photo and CV; place them at the documented public paths.
2. Reconcile the professional-summary source and obtain final education/contact/content sign-offs.
3. Rewrite demo-era public copy (`siteConfig.description`, `contactCopy.intro`, `experienceCopy.intro`, about-section text).
4. Delete `local-assets/profile/Tariqul Islam pic.jpeg` and the local demo PDF; clear `.next`; add `local-assets/` to `.vercelignore`.
5. Initialise a Git repository and commit **only** tracked source/docs (no local-only binaries, no `.env*`).
6. Configure Vercel: import repo, pin Node 20/22/24, set `NEXT_PUBLIC_SITE_URL` and all five server-only secrets.
7. At launch only: remove DemoBanner, set `IS_DEMO=false`, rebuild, verify canonical/robots/sitemap/JSON-LD, then deploy and submit to search engines.

### 8.8 Recommended deployment sequence (after approval)
1. Clean workspace + complete §8.7 items 1–5.
2. `npm ci && npm run lint && npm run typecheck && npm run test && npm audit && npm run build` on a clean checkout.
3. Verify production build locally: `noindex` while demo, `robots.txt`, asset routes `404`, no localhost in output, no secrets in client bundle.
4. Configure Vercel env vars (§8.7 item 6); deploy once with `IS_DEMO` still `true` to validate infrastructure in a real environment.
5. Exercise contact form with real Resend + Upstash (delivery, `429` + `Retry-After`, fail-safe `503`).
6. Obtain explicit launch approval; then apply §5 launch edits (remove notice, `IS_DEMO=false`, set real `NEXT_PUBLIC_SITE_URL`) and rebuild/redeploy.
7. Verify live domain: `200`, correct canonical/OG/sitemap/JSON-LD, `Allow: /`, real photo, real CV `200`, local-asset routes `404`, no console errors.
8. Only then submit the site/sitemap to search engines.

**Status: AUDIT COMPLETE — STOPPED AWAITING APPROVAL. No deployment, DNS change, domain purchase, credential change, `IS_DEMO` change or indexing enablement was performed.**
