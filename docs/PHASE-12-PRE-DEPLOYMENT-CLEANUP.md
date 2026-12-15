# Phase 12 — Pre-Deployment Cleanup & Infrastructure Preparation

**Date:** 2026-12-04
**Scope:** Preparation only. **No deploy, no DNS change, no domain purchase, no credentials, no commit/push. `IS_DEMO=true`, Demo notice and noindex protections unchanged.**
**Full Phase 11 audit:** `docs/PHASE-11-PRODUCTION-READINESS.md`.

---

## 1. Deployment asset isolation

### Changes made

1. **`.vercelignore` (new)** — excludes `local-assets/`, local build output (`.next/`, `out/`, `build/`), all `.env*` files, `node_modules/`, logs, `*.tsbuildinfo` and `*.pem` from Vercel uploads. Vercel performs its own clean install/build; none of these are runtime inputs.
2. **`next.config.ts`** — added `outputFileTracingExcludes: { "/*": ["./local-assets/**/*"] }`. This applies to every route, including statically prerendered pages, so the temporary photograph and demo CV cannot be traced into a deployment.
3. **`src/lib/local-assets.ts` and `src/app/api/cv-demo/route.ts`** — kept/restored the `/* turbopackIgnore: true */` hints on their dynamic `path.join(...)` calls and corrected the comments to describe the real protection (Turbopack hint + config-level exclusion). A clean build without those hints warned that dynamic filesystem access would trace the whole project; with them the build is warning-free.
4. **`.gitignore`** — added a full `local-assets/` catch-all that keeps only the three `README.md` documentation placeholders tracked. Every photo/PDF/other dev artifact is ignored.

**No user-owned files were deleted.** The temporary photograph (`local-assets/profile/Tariqul Islam pic.jpeg`) and local demo CV (`local-assets/cv-demo/tariqul-islam-demo-cv.pdf`) remain in place so local development still works. Nothing was copied into `public/`.

### Local development behaviour verified (unchanged)

With a dev server running: `GET /` → 200, `/api/local-photo` → 200 (`image/jpeg`, 264451 bytes), `/api/cv-demo` → 200 (`application/pdf`, 11637 bytes). Both local files are still present.

### Clean build and output inspection

`.next` and `tsconfig.tsbuildinfo` were deleted, then `npm run build` was run from a clean state. Results:

| Check | Result |
| --- | --- |
| Build warnings | None |
| `.nft.json` manifests scanned | 11 |
| Manifests referencing `local-assets`, `public/`, PDF/JPEG/JPG/WebP | **0** |
| Any `local-assets` text in any manifest | **0** |
| Binary assets (`.pdf/.jpeg/.jpg/.webp/.avif`) anywhere in `.next` | **0** |
| `.next/dev/cache/images` (dev photo derivatives) after clean build | Absent |
| Server-only env names in `.next/static` | **0** |
| Local-only filenames / demo watermark in `.next/static` | **0** |
| Typecheck after clean build | Pass (`next-env.d.ts` regenerated with build types) |

**Remaining references to local-only assets:** none in deployment output. The strings `Tariqul Islam pic` and `tariqul-islam-demo-cv` remain only in **source comments/constants** (`src/lib/local-assets.ts`, `src/lib/cv.ts`), which is expected and harmless: they are filenames, not bundled assets, and all read paths are gated to non-production.

### Production behaviour re-verified on the clean build
`GET /` → 200 with `noindex, nofollow, noarchive, nosnippet, noimageindex`; Demo notice visible; Person JSON-LD absent; canonical still `http://localhost:3000` (env unset); `/robots.txt` → `Disallow: /`; `/api/cv-demo` → 404; `/api/local-photo` → 404; `POST /api/contact` with no Upstash → 503 fail-safe.

---

## 2. Git repository preparation

Git was **not** initialized (`git status` → `fatal: not a git repository`). A repository was initialized in the project root with default branch `main`. No existing Git history or remote configuration was overwritten (none existed).

Policy applied:
- `.gitignore` reviewed and hardened (see above); `.next/`, `node_modules/`, `*.tsbuildinfo`, `next-env.d.ts`, all `.env*` variants, `*.pem`, and every local-only binary are ignored.
- Only source code, documentation and required project files are staged via `git add -A` (which honours `.gitignore`).
- **No commit and no push were performed.**
- Actual staged file list and status are reported in the Phase 12 final response.

---

## 3. Production configuration audit

| Item | Current state | Launch requirement |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Unset; canonical/OG/sitemap fall back to `http://localhost:3000` | Set the real production origin (no trailing slash) in Vercel; rebuild — `NEXT_PUBLIC_*` is inlined at build time. |
| `RESEND_API_KEY` | Unset | Set in Vercel as a **server-only** variable; also `CONTACT_EMAIL` and `FROM_EMAIL` (sender verified in Resend). Missing → safe 503. |
| `UPSTASH_REDIS_REST_URL` / `_TOKEN` | Unset | Set in Vercel as **server-only** variables. Missing/unreachable in production → safe 503 (no fail-open). |
| Node.js | `engines: >=20.9.0`; local v24.18.0, npm 11.16.0 | Pin Node 20 LTS / 22 / 24 in Project Settings. |
| Vercel build | Zero-config Next.js; `npm ci` + `npm run build`; all API routes `runtime = "nodejs"`; no `vercel.json` needed | Import the Git repo after commit; `.vercelignore` keeps local artifacts out. |
| Secrets | No real values in repo; `.env.example` blank; no secret patterns found | Never add real values to tracked files; never prefix secrets with `NEXT_PUBLIC_`. |

No domain or credentials were invented or changed.

---

## 4. Content discrepancy report (unresolved by design)

1. **Professional summary provenance conflict.** `src/data/site.ts` says the summary was "reproduced from Profile.pdf 'Summary' with only grammar fixes", while `docs/PHASE-10-CONTENT-MIGRATION.md` says "No verbatim Profile.pdf summary was available … built strictly from confirmed facts". The client must provide the exact approved wording; this was not silently resolved.
2. **Education wording** (`src/data/education.ts`, `educationCopy.intro`) needs final client approval of the exact qualification wording.
3. **Public contact details — CONFIRMED (Phase 13).** The project owner approved publication of `islamtariq.bd@gmail.com`, `+971 50 354 8843` and `https://www.linkedin.com/in/tariqulislambdm/`; this is no longer outstanding. See `docs/PHASE-13-CLIENT-APPROVAL-CHECKLIST.md` §4.1.
4. **Demo-era public copy** still present and must be rewritten before launch: `siteConfig.description` ("illustrative and not verified professional history"), `contactCopy.intro` ("this remains a demo portfolio"), `experienceCopy.intro` (exposes the internal filename `Profile.pdf`), and the internal-sounding about-section text. The `DEMO_NOTICE` banner must stay until the launch step.
5. **Profile.pdf provenance** should be confirmed as the authoritative source for all "confirmed" content.

---

## 5. Production asset replacement procedure (NOT executed)

### 5.1 Original high-quality photograph
1. Obtain the client's original approved photograph and permission to publish. Do not generate or derive it from the temporary photo.
2. Optimise it and place it at a stable **committed** public path, e.g. `public/profile/tariqul-islam.webp`. Never place it in `local-assets/` and never rely on `/api/local-photo` in production.
3. In `src/data/site.ts`, set `profile.image` to that path (e.g. `"/profile/tariqul-islam.webp"`). In production `resolveLocalPhotoSrc()` returns `null`, so `profile.image` becomes the source; `Portrait` supplies alt text.
4. Keep the neutral TI portrait placeholder and `profile.image = null` until the original is supplied and approved.
5. Rebuild and verify: the hero shows the real photo, `/api/local-photo` still returns 404, and no image binaries from `local-assets/` appear in the output. Only after approval may an OG image be added (none is fabricated now).
6. The temporary local photograph may be removed only after the original is installed and verified; it is never copied into `public/` or deployed.

### 5.2 Official approved CV PDF
1. Obtain the client's original approved CV PDF; confirm it matches the public site data and the intended public filename. The generated demo CV is never acceptable in production.
2. Place it at `public/cv/tariqul-islam-cv.pdf` (the `CV_PATH` constant in `src/lib/cv.ts`).
3. In `src/data/site.ts`, set `profile.cvUrl = CV_PATH` and `profile.cvDownloadName = "Tariqul-Islam-CV.pdf"`. Header and hero switches from disabled buttons to real download links automatically.
4. Until then, keep `profile.cvUrl = null` in production and `/api/cv-demo` returning 404. Never commit or deploy the demo PDF.
5. Rebuild and verify: `GET /cv/tariqul-islam-cv.pdf` → 200 + `application/pdf`, correct filename, `/api/cv-demo` → 404, and `DEMO CV — NOT AN OFFICIAL OR APPROVED CV` absent from build output.

---

## 6. Verification results

`npm run lint` — pass. `npm run typecheck` — pass (also after clean build). `npm run test` — 14/14 pass (one non-blocking Node `MODULE_TYPELESS_PACKAGE_JSON` warning). `npm audit` — 0 vulnerabilities. `npm run build` — pass from a cleared `.next`, no warnings. Output/manifest/client-bundle inspection — see §1. Git status and staged file list — see the Phase 12 final response.

---

## 7. Next steps (after approval)

1. Obtain client approvals in §4 and originals in §5.
2. Configure Vercel (domain + five server-only secrets + Node version).
3. Commit the staged source files (explicit approval required), add a remote, then deploy with `IS_DEMO` still `true` to validate infrastructure.
4. After launch sign-off: remove the Demo notice, set `IS_DEMO=false`, set the real `NEXT_PUBLIC_SITE_URL`, rewrite demo-era copy, rebuild, verify indexing signals, and only then submit to search engines.

**Status: PREPARATION COMPLETE — awaiting approval. Nothing was deployed, committed or pushed.**
