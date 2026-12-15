# Tariqul Islam — Professional Portfolio

Premium, responsive personal portfolio built with **Next.js App Router**, **TypeScript**, and **Tailwind CSS**. Design inspiration: RyanCV Marketing. Single-page marketing site with a light/dark theme, subtle CSS + Framer Motion animations, accessible navigation, and a server-validated contact form.

## Status

- **Phase 1 — Foundation & Setup:** complete.
- **Phase 2 — Layout & Navigation:** complete (navbar, mobile menu, footer, back-to-top).
- **Phase 3 — Hero & About:** complete (hero, portrait placeholder, about).
- **Phase 4 — Content sections:** complete (expertise with clearly marked samples; hidden-by-default highlights, experience, projects, certificates, testimonials; contact anchor placeholder).
- **Phase 5 — Contact form & CV:** complete (accessible contact form, client + server validation, Resend email delivery, spam safeguards, CV-ready download buttons).
- **Phase 6 — Animation, responsive polish & UI refinement:** complete (scroll reveal, motion-safe hero, responsive + typography + spacing audit, dark/light theme audit, accessibility + interaction polish, performance cleanup). See Phase 6 notes below.
- **Phase 7 — Final QA, production readiness & deployment preparation:** complete (functionality + responsive + SEO + security + accessibility + performance audit, error handling, not-found/error boundaries, structured data, Vercel deployment docs). No real deployment performed.
- **Phase 8 — Demo portfolio content integration:** complete.
- **Phase 9 — Public production launch preparation:** complete. **Not deployed.** Distributed Upstash Redis rate limiting on `POST /api/contact`; production security hardening; **noindex/nofollow + robots disallow while `IS_DEMO`**; accurate metadata + no fabricated structured data; Resend + Upstash + domain env documented; Vercel prep; rate-limit tests. No real domain, credentials, or deployment. **DEMO PORTFOLIO.** Site-wide visible notice; polished but clearly-labeled *illustrative* content for design preview; fictional companies/roles/projects/metrics; no verified history. Testimonials + certificates stay hidden; no social links; no fake CV; nothing invented is presented as verified. (functionality + responsive + SEO + security + accessibility + performance audit, error handling, not-found/error boundaries, structured data, Vercel deployment docs). **No real deployment was performed.**

**This is a DEMO PORTFOLIO.** A persistent Demo Portfolio notice stays active (`IS_DEMO=true`); **no search-engine indexing**; nothing is deployed. **Phase 10:** fictional profile/projects/metrics content has been replaced with **verified, client-confirmed professional information** (see Phase 10 below); unsupported sections (Projects, Career Highlights, Testimonials) stay hidden; nothing unverified is invented. **The current CV is a LOCAL-ONLY DEMO CV, not an official CV; the current photo is LOCAL-DEVELOPMENT ONLY; neither is committed or deployed, and both must be replaced before Vercel.** **Sections backed by empty data hide themselves.**

**Phase 14 — Approved content integration:** complete. `Profile.pdf` is client-confirmed as the authoritative professional source; the Hero uses a short approved introduction while the About section keeps the full approved summary; education wording and dates match `Profile.pdf` exactly; public-facing copy is visitor-facing and free of internal notes. The original photograph and official CV will be provided at the end of the project — the placeholder portrait and disabled CV control remain until then. **Demo mode, Demo notice, noindex and robots protection are unchanged. Not deployed.** See `docs/PHASE-14-CONTENT-INTEGRATION.md`.

## Technology stack

- [Next.js 16](https://nextjs.org/) App Router (React 19), static prerendering + one server API route
- [TypeScript](https://www.typescriptlang.org/) (strict)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/) (`m` + `LazyMotion`/`domAnimation`, `useReducedMotion`; no added animation dependency)
- [lucide-react](https://lucide.dev/) icons
- [zod](https://zod.dev/) validation (shared client/server schema + server re-validation)
- [EmailJS](https://www.emailjs.com/) (`@emailjs/nodejs`, server-side) email delivery for the contact form (optional; safe 503 when unconfigured)
- CSS-variable design tokens (`src/app/globals.css`) for light/dark theming

No animation dependency was added; existing dependencies are reused. `npm audit` reports 0 vulnerabilities.

## Local installation

```bash
npm install
cp .env.example .env.local   # then fill in values (see below); optional for local UI work
npm run dev
```

Open http://localhost:3000.

> The site renders and is fully navigable without any environment variables. Only contact **email delivery** requires EmailJS credentials, and the form fails safe (HTTP 503, clear message) when they are missing.

## Development commands

- `npm run dev` — development server
- `npm run build` — production build (`next build`)
- `npm run start` — serve the production build (`next start`)
- `npm run lint` — ESLint (`eslint .`)
- `npm run typecheck` — TypeScript check (`tsc --noEmit`)

Requires **Node.js >= 20.9.0** (Next.js 16); `engines` is set in `package.json`. A Node 24 LTS runtime is recommended.

## Environment variables

Copy `.env.example` to `.env.local`. Never commit `.env.local`; it is git-ignored. In production, set these in your host's environment (Vercel → Project → Settings → Environment Variables).

| Variable | Required | Scope | Purpose |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Public | Canonical production URL (e.g. `https://example.com`). Used for `metadataBase`, canonical URL, Open Graph `url`, sitemap, `robots.txt` sitemap link, and Person structured data. Falls back to `http://localhost:3000`. **No production domain is configured in this repo.** |
| `EMAILJS_SERVICE_ID` | For email | **Server-only** | EmailJS service ID (mail service connected in the dashboard). |
| `EMAILJS_TEMPLATE_ID` | For email | **Server-only** | EmailJS template ID (fixed recipient + Reply-To template). |
| `EMAILJS_PUBLIC_KEY` | For email | **Server-only** | EmailJS public key. |
| `EMAILJS_PRIVATE_KEY` | For email | **Server-only** | EmailJS private key (server-side API access). Never expose to the client; never prefix with `NEXT_PUBLIC_`. |

Contact-form email delivery requires **all four** of `EMAILJS_SERVICE_ID`, `EMAILJS_TEMPLATE_ID`, `EMAILJS_PUBLIC_KEY`, `EMAILJS_PRIVATE_KEY`. If any is missing the API returns `503` and **never reports a false success**.

## EmailJS configuration

1. Create an [EmailJS](https://www.emailjs.com/) account and connect the intended mailbox as an email service (official OAuth flow).
2. Create a contact-form template: fixed recipient (your inbox), sender = connected service, **Reply-To** mapped to the `reply_to` template parameter, plain-text body using `from_name` / `reply_to` / `subject` / `message`.
3. Enable **Hybrid / Server-side** API access (private key) in account settings.
4. Set the four `EMAILJS_*` variables in `.env.local` (dev) or in your host env (prod). Never expose the private key to the browser.
5. Submit a real message through `/#contact` and confirm delivery + `Reply-To`.

## Contact form

`src/components/sections/contact-section.tsx` + `POST /api/contact` (`src/app/api/contact/route.ts`):

- **Client-side** validation (reusing the shared `contactSchema`) + **server-side re-validation**; labels, `aria-invalid`, `aria-describedby`, field errors; `noValidate` + custom UI.
- States: idle → submitting ("Sending…", duplicate submissions blocked) → success (`role="status"`, only after confirmed server success; form reset) → error (`role="alert"`, input preserved, retry allowed; per-field errors; safe generic messages).
- Loading state, disabled submit while sending, `min-h-11` target, keyboard + screen-reader support.
- Hidden honeypot `website` field; `Content-Type` enforcement; **16 KB** body limit; JSON-only; safe error responses (no internals); no sensitive logging.
- Visitor email is used as **Reply-To**, never as `From`; email bodies are **plain text** (no HTML injection); header injection safe; recipient/sender are fixed in the EmailJS template (never visitor-controlled).
- EmailJS keys (incl. the private key) are read **server-only** in `src/lib/contact-email.ts`; nothing secret is shipped to the browser.

### API contract

`POST /api/contact` accepts JSON:

```json
{ "name": "Jane Doe", "email": "jane@example.com", "subject": "Enquiry", "message": "Hello, I would like to connect.", "website": "" }
```

- `200 { "ok": true }` — accepted by EmailJS.
- `400` — validation failure / honeypot, with optional `fieldErrors`.
- `413` — body exceeds 16 KB.
- `415` — non-JSON content type.
- `503` — email not configured.
- `502` — EmailJS / network failure.
- `405` — non-POST method.

Names/emails/subjects/messages are trimmed + length-limited; malformed input rejected. Plain-text email; `Reply-To` = sanitized visitor email; recipient/sender fixed in the EmailJS template. Hidden `website` honeypot.

**Abuse protection:** honeypot + size + type + validation + distributed Upstash rate limiting (5 requests / 10 minutes / IP, fail-closed in production). CAPTCHA is intentionally not used.

### Testing the API locally

```bash
# 503 when credentials are missing (not a fake success):
curl -i -X POST http://localhost:3000/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane Doe","email":"jane@example.com","subject":"Enquiry","message":"Hello, I would like to connect.","website":""}'

# 400 + fieldErrors for empty/invalid input; 415 for wrong content type; 413 for oversized body; 405 for GET.
```

## CV download

No real CV PDF is provided; **no fabricated document is included**. Place the client's actual PDF at:

```
public/cv/tariqul-islam-cv.pdf
```

Then set `profile.cvUrl` in `src/data/site.ts` to `/cv/tariqul-islam-cv.pdf` (`CV_PATH` in `src/lib/cv.ts`). Both download controls use descriptive filename `Tariqul-Islam-CV.pdf`. Until the file exists **and** `cvUrl` is set, the controls are safely **disabled** and never point to a nonexistent PDF. See `public/cv/README.md`. Recommend hosting the PDF at a stable path and verifying it returns `200` + `application/pdf` after deploy.

## SEO & structured data

- `metadataBase`, `title` (+template), `description`, canonical `alternates`, Open Graph, Twitter card, `robots` index/follow.
- `src/app/robots.ts` → `/robots.txt`; `src/app/sitemap.ts` → `/sitemap.xml` (canonical URL; `sitemap` link emitted when `NEXT_PUBLIC_SITE_URL` is set).
- `app/icon.svg` favicon; `theme-color` meta (light/dark); `lang="en"`.
- **Person JSON-LD** (`@type: Person`, name + jobTitle + url only — verified facts; no invented `sameAs`/`worksFor`/`image`/`email`).
- Semantic headings (single `h1`), landmarks, alt text, no duplicate metadata. Hidden/empty sections are not rendered.
- **Set `NEXT_PUBLIC_SITE_URL` to the real production domain** to emit correct canonical + sitemap + OG URLs; otherwise `http://localhost:3000` is used.

## Phase 6 — animation / responsive / UI refinement

- **Scroll reveal:** `src/components/ui/reveal.tsx`. Server renders **visible** content; hiding (`data-reveal="pending"`) is applied only client-side and only without `prefers-reduced-motion`; `IntersectionObserver`; `opacity`/`transform` only (no layout shift); no re-renders. **Content stays visible if JS is disabled, hydration fails, `IntersectionObserver` is unavailable, or reduced motion is set.**
- **Hero entrance:** pure **CSS keyframes** (`animate-rise-in`), no JS, no SSR-hidden styles, gated by `@media (prefers-reduced-motion: no-preference)`; hero is a server component.
- **Reduced motion:** global `@media (prefers-reduced-motion: reduce)` (instant transitions/animations, no smooth scroll); Framer `useReducedMotion`; `matchMedia` checks; `scroll-behavior:auto`.
- **Smooth scroll + sticky nav:** `scroll-behavior:smooth`, `scroll-margin-top`, `--header-height`, reduced-motion reset; correct active-section tracking (`useActiveSection` keeps a running intersection map; `aria-current`).
- **Theme:** existing `data-theme` architecture + `ThemeProvider`/`useTheme`/`theme-store`; pre-hydration init script (no flash/mismatch); persisted; `colorScheme`. WCAG-AA contrast review; **light `--accent` darkened `#e65347`→`#c8362c`** (same red hue; accent-on-bg/surface + on-accent-white ≥4.5:1); consistent tokens (no hardcoded conflicting colors); visible `:focus-visible`.
- **Responsive/typography/spacing:** 320→1440 audit; no horizontal overflow; `text-wrap:balance/pretty`; `overflow-wrap`; responsive `clamp()` headings; consistent `container-page`/`section-padding`; `text-[10px]`→`text-[11px]`, `text-[11px]`→`text-xs`; 44px+ targets.
- **Performance:** `m` + `LazyMotion domAnimation`; IntersectionObserver + rAF-throttled scroll; server components where possible; Next Image `fill` + `sizes` + stable `aspect-ratio`; `next/font` `swap`; no added deps.

## Phase 7 — QA / production readiness

See the final QA report. Highlights: full functional + responsive (320/375/430/768/1024/1280/1440) + theme + keyboard + reduced-motion + no-JS testing; Lighthouse (performance/accessibility/best-practices/SEO); axe-core; contact API test battery; `npm audit` 0; SEO + structured data; **not-found** (`app/not-found.tsx`) + **error boundary** (`app/error.tsx`); canonical + JSON-LD; safe error handling; `.gitignore`/`.env.example` review. No secrets in repo.

## Error handling & edge cases

- `app/not-found.tsx` (styled 404, noindex), `app/error.tsx` (client boundary, no stack/secrets, `reset` + home, `role="alert"`).
- Contact failures safe + input-preserving; missing Resend → 503; invalid API → 400/413/415; server errors → 502; no internals.
- Missing CV → disabled control; empty optional sections hidden; external links `rel="noopener noreferrer"` + `target="_blank"`; no dead buttons.

## Production build

```bash
npm ci
npm run lint && npm run typecheck && npm run build
npm run start   # http://localhost:3000
```

## Vercel deployment (prepared, not deployed)

**No real deployment is performed by this repo and no production domain/credentials are set.** Deploying requires explicit authorization. Zero-config Next.js on Vercel:

1. **Import** the Git repo in Vercel (Framework preset **Next.js**; root = repo root; `npm ci` + `npm run build` auto-detected). Ensure **Node.js >= 20.9.0** (project `engines`; pick Node 20 LTS or 22/24 in Project Settings).
2. **Set environment variables** (Production + Preview as needed), **server-only** for secrets:
   - `NEXT_PUBLIC_SITE_URL` = real production URL (e.g. `https://your-domain.com`, no trailing slash) → canonical/sitemap/OG.
   - `EMAILJS_SERVICE_ID`, `EMAILJS_TEMPLATE_ID`, `EMAILJS_PUBLIC_KEY`, `EMAILJS_PRIVATE_KEY` (see EmailJS configuration above). Secrets stay server-only.
   - **Rebuild after changing `NEXT_PUBLIC_*`.**
3. **CV:** commit `public/cv/tariqul-islam-cv.pdf` + set `profile.cvUrl`, or host externally + point `cvUrl` at it.
4. **Deploy**, then verify (below).

### Post-deployment verification checklist

- [ ] `npm run lint && npm run typecheck && npm run build` green locally; Vercel build green.
- [ ] `GET /` → 200; correct `<title>`/description/canonical; no hydration warnings in browser console; no console errors.
- [ ] `GET /robots.txt` → 200; `GET /sitemap.xml` → 200 + correct canonical; `GET /icon.svg` → 200.
- [ ] Unknown route → styled 404; not indexed.
- [ ] `NEXT_PUBLIC_SITE_URL` matches deployed origin; canonical + OG + sitemap + JSON-LD `url` correct.
- [ ] Light + dark; theme persists; no theme flash; contrast.
- [ ] Responsive 320→1440; no horizontal overflow; mobile menu; back-to-top; active nav; sticky header offset; reduced motion.
- [ ] Contact form: client + server validation; empty/invalid rejected; honeypot; loading; success **only** after real EmailJS `200`; error preserves input; no duplicate submit.
- [ ] Contact API: `POST /api/contact` → 200 only when EmailJS accepts; `400/413/415/502/503` safe; `EMAILJS_*` set server-side; no secrets in client bundle; verify a real email arrives + `Reply-To`.
- [ ] CV: `GET /cv/tariqul-islam-cv.pdf` → 200 + `application/pdf` if enabled; download filename; else control disabled.
- [ ] No external links broken; `noopener noreferrer`; alt text.
- [ ] No `.env*` secrets committed; `.gitignore` intact.

## Project structure

```
src/
  app/                 App Router, global CSS, metadata, robots/sitemap, not-found/error, /api/contact
  components/
    layout/            Header, mobile nav, footer, back-to-top, shell
    sections/          Hero, About, Expertise, Career Highlights, Experience, Projects, Certificates, Testimonials, Contact
    theme/             Theme provider + toggle
    ui/                Reveal, SectionHeading, Portrait
  data/                Content arrays + section copy (edit here; empty arrays hide sections)
  hooks/               use-active-section, use-scrolled, use-theme
  lib/                 contact schema, theme store, CV constants, format, utils
  types/               Content types
public/                static assets; public/cv/ for the real CV PDF
```

---

## Phase 9 — production launch preparation (prepared, **not deployed**)

No deployment, DNS change, domain purchase, or credential exposure. **No production domain is invented.**

### Security

- Contact API retains **zod** validation, **honeypot**, **16 KB** limit, **JSON-only**, safe errors, no internals, no sensitive logging, plain-text email, `Reply-To`, env-only `from`/`to`, server-only `RESEND_API_KEY`, `runtime="nodejs"`, **no false success** (`503`/`502`).
- **Distributed rate limiting** (`src/lib/rate-limit.ts`): **Upstash Redis** REST (`@upstash/redis`, server-only `UPSTASH_REDIS_REST_URL` + `UPSTASH_REDIS_REST_TOKEN`). Fixed-window `INCR`+`PEXPIRE`; **not in-memory**; serverless-safe.
  - **Per trusted IP** (`x-vercel-forwarded-for` → `x-real-ip` → `x-forwarded-for`, server-only; unknown→shared bucket). **Must run behind a trusted proxy/platform (Vercel)** that sanitizes these; a direct client cannot forge `x-real-ip`. IPs never logged/exposed.
  - Default **5 requests / 10 min per IP** on valid `POST /api/contact`. Tunable `CONTACT_RATE_LIMIT_MAX`, `CONTACT_RATE_LIMIT_WINDOW_SECONDS`.
  - **429** + `Retry-After` + `X-RateLimit-*` when exceeded. **Fails SAFE:** provider error OR unconfigured in production OR `RATE_LIMIT_REQUIRED=true` → **503**, never silent fail-open. Non-production + unconfigured → skipped for local dev. `npm audit` 0.
  - Runs **after** validation + honeypot; preserves all existing protections. **No in-memory fallback; no claim of full abuse protection beyond rate limiting + honeypot.**
- **No secrets** in client bundle; nothing `NEXT_PUBLIC_`-prefixed except `NEXT_PUBLIC_SITE_URL`. `.env*`, `.env.local`, `.env.production*`, `*.pem`, `*.tsbuildinfo` git-ignored; `.env.example` has **no real values**. **`.env.local` not committed.**

### Rate limiting tests

`npm run test` → Node built-in `node --test` (**no test-framework dependency**): `src/lib/rate-limit.test.ts`. Covers allowed/limited, `retryAfter`, window keys, TTL-once, window reset, independent IPs, trusted-IP precedence, safe int parsing, **unconfigured→allowed/unavailable**, **service-error→unavailable (fail safe)**, and `429`-relevant `Retry-After`. **`checkContactRateLimit` accepts injected `redis`/`configured`/`required`/`config` for tests.** Real Upstash `429` can only be verified with live credentials (not run here).

### SEO (Phase 9, `IS_DEMO=true`)

- **Keep visible Demo Portfolio notice.** `metadata.robots = { index:false, follow:false, noarchive, nosnippet, noimageindex }`. **robots.txt `Disallow: /`.** No sitemap link while demo. `/sitemap.xml` still generated + accurate; hidden on noindex. **not-found noindex.**
- `not-found` noindex. Metadata accurate; `metadataBase`, canonical, OG, Twitter(`summary`), `theme-color`, favicon; **`NEXT_PUBLIC_SITE_URL`**. **No fabricated structured data;** Person JSON-LD is verified-only AND **suppressed in demo** (`!IS_DEMO`).
- **Enable indexing after real content is approved:** replace demo copy, revert `about.isPlaceholder`, clear `expertiseIsSample`, hide/remove empty sections, supply verified assets; **set `IS_DEMO=false` in `src/data/demo.ts`** (restores `robots index/follow`, robots.txt `Allow` + sitemap, Person JSON-LD); set `NEXT_PUBLIC_SITE_URL`. Keep visible demo notice removed accordingly.

### Domain & environment (no invented values; nothing committed)

**Server-only secrets:** `RESEND_API_KEY`, `CONTACT_EMAIL`, `FROM_EMAIL`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`. **Public:** `NEXT_PUBLIC_SITE_URL`. Optional: `CONTACT_RATE_LIMIT_MAX`, `CONTACT_RATE_LIMIT_WINDOW_SECONDS`, `RATE_LIMIT_REQUIRED`. Set in **Vercel → Project → Settings → Environment Variables** (Production + Preview). `.env.example` lists names with empty values.

- **`NEXT_PUBLIC_SITE_URL`** = real production origin, e.g. `https://your-domain.com`, **no trailing slash**, **no localhost in production**. Drives canonical + sitemap + robots sitemap + OG + JSON-LD + `metadataBase`. Falls back to `http://localhost:3000` **for local development only**; **set it in production.** No domain purchased/invented.
- **Resend:** create account; **verify sender domain** (`FROM_EMAIL` must be verified); `RESEND_API_KEY`; `CONTACT_EMAIL` inbox. All three required else safe `503`. **No invented credentials/sender.** `https://api.resend.com/emails`, `Authorization: Bearer`, plain-text, `Reply-To`.
- **Upstash:** create Upstash Redis database; `UPSTASH_REDIS_REST_URL` + `UPSTASH_REDIS_REST_TOKEN` (REST). Required in production; fail-safe `503`. No invented values.
- `NEXT_PUBLIC_*` is inlined at build → **rebuild after changes.**

### Vercel (zero-config; not performed)

1. `npm ci`; Framework **Next.js**; root repo. **Node ≥ 20.9.0** (`engines`; pick **Node 20 LTS / 22 / 24**); `npm run build`. No `vercel.json` required; `reactStrictMode`. `runtime="nodejs"` API.
2. Set env vars above (secrets server-only). `NEXT_PUBLIC_SITE_URL` = production URL.
3. **CV:** commit `public/cv/tariqul-islam-cv.pdf` + set `profile.cvUrl`; else disabled.
4. Deploy (explicit authorization only). **Don't change DNS / purchase domain / expose credentials.**
5. Post-deploy: `GET /`+`robots.txt`+`sitemap.xml`+`icon` 200; canonical/OG/sitemap match domain; **noindex** while `IS_DEMO`; contact validation; honeypot; **429 + `Retry-After`**; rate-limiter-down→**503**; no Resend→**503**; no secrets in client; no localhost; no console errors; light/dark; responsive. (See README Phase-7 checklist.)

### Verification (Phase 9)

`npm run lint`, `npm run typecheck`, `npm run build`, `npm run test`, `npm audit`. Contact battery re-verified; **production `next start`**: home 200; `noindex,nofollow,noarchive,nosnippet,noimageindex`; `robots.txt Disallow:/`; invalid→400; honeypot→400; valid + no-Upstash(prod)→**503 fail-safe**; JSON-LD suppressed. **`npm audit` 0.** No live Upstash `429` or Resend delivery (no real credentials); not deployed.

## Phase 10 — verified client content migration & local-only demo assets

Client confirmed professional info (from `Profile.pdf`); approved public publication of professional info. **Current CV is a LOCAL-ONLY DEMO CV, NOT an official CV. Current photo is LOCAL DEVELOPMENT ONLY. Before Vercel, replace BOTH with the client's ORIGINAL CV + high-quality photograph. Never accidentally publish the demo CV or temporary photo.** Full notes: `docs/PHASE-10-CONTENT-MIGRATION.md`. **Demo Portfolio notice kept; `IS_DEMO=true`; noindex; no deployment config change; NOT deployed.**

**Content migrated (no invented claims):** Tariqul Islam · Business Development Manager · Dubai, United Arab Emirates · islamtariq.bd@gmail.com · +971 50 354 8843 · https://www.linkedin.com/in/tariqulislambdm/ · professional summary (verbatim `Profile.pdf`, grammar-only) · **5 confirmed employment records** (AssetsFX BDM Jul 2024–Feb 2026; SCG Corporations Sales Manager Dec 2023–Jun 2024; SCG Corporations Marketing Project Coordinator Jul 2022–Dec 2023; Center of Digital Marketing BDE Jun 2021–Apr 2022; Digicon Technologies Ltd CSR Aug 2020–May 2021) · **Education** (Uttara University Honours in English, English Language and Literature 2018–2022; Jatir Janak Bangabandhu Sheikh Mujibur Rahman Government College HSC, Science 2015–2017) · **Skills** (business development, B2B/B2C sales, lead generation, negotiation, CRM, client relations, sales team leadership, market analysis, proposal development, telecommunications, money management, motion graphics) · **Certifications** (3 verbatim from `Profile.pdf`: Motion Graphics & Visual FX, Google Ads for Beginners, Build a free website with WordPress; no issuer/number/date/link invented). **No fabricated achievements, revenue, metrics, projects, or awards.** Hidden: **Projects, Career Highlights, Testimonials.**

**Nothing was invented; `Profile.pdf` (`D:\Downloads\Profile.pdf`) was read directly.** Remaining launch (not Phase-10 content): production replacement assets (original CV + high-quality photo), `Profile.pdf` provenance confirmation, contact-form credentials, `NEXT_PUBLIC_SITE_URL`, `IS_DEMO` launch decision (kept `true` now).

### Local-only assets (gitignored, non-public, never deployed)

- Photo `local-assets/profile/Tariqul Islam pic.jpeg` (dev-only `/api/local-photo`; **404 prod**; not in `public/`/output; placeholder in prod; replace filename/file for original; `src/lib/local-assets.ts`).
- Demo CV `local-assets/cv-demo/tariqul-islam-demo-cv.pdf` (`npm run cv:demo`; `predev`; zero-dep `scripts/generate-demo-cv.mjs`; dev-only `/api/cv-demo`; watermark **“DEMO CV — NOT AN OFFICIAL OR APPROVED CV”** on every page; “SAMPLE DOCUMENT”; **not committed; not in `public/`; not in Vercel; `.gitignore`d; turbopack-ignored**; dev download `Tariqul-Islam-DEMO-CV.pdf`).

### Production safeguards

- **Demo CV disabled in production** (`profile.cvUrl=null` when `NODE_ENV=production`; `/api/cv-demo`→404; `no-store`; `X-Robots-Tag noindex`). 
- **Original CV slot:** `public/cv/tariqul-islam-cv.pdf` + `CV_PATH` + `profile.cvUrl`, `profile.cvDownloadName`. 
- **Temporary photo not in deployment** (non-public; not committed; prod→404 + placeholder). 
- **Demo asset path in `.gitignore`.** 

### Verification (Phase 10)

`npm run lint`, `npm run typecheck`, `npm run build`, `npm run test`, `npm audit`. Runtime-checked dev + production builds: all five records + dates; contact `mailto`/`tel`/LinkedIn; hidden sections; no fictional content; demo-CV dev 200/prod 404; photo dev 200/prod 404; no artifacts in `.next`; `noindex`; `Disallow: /`. **Dark/light + responsive unchanged.** Dark/light theme + responsive code untouched.
