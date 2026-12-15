# CV placement

## Production: ORIGINAL client CV (launch requirement)

Place Tariqul Islam's real, client-provided **original** CV PDF in this
directory with this exact name:

```
public/cv/tariqul-islam-cv.pdf
```

It will then be available at `/cv/tariqul-islam-cv.pdf`. Point
`profile.cvUrl` in `src/data/site.ts` at `CV_PATH` (`src/lib/cv.ts`):

```ts
cvUrl: CV_PATH, // "/cv/tariqul-islam-cv.pdf"
```

No placeholder or fabricated CV is included in this repository. Do not publish
a fake document.

## Current phase (Phase 10): LOCAL-ONLY DEMO CV

The current CV is a **local-only DEMO CV**, NOT an official or approved CV:

- generated into `local-assets/cv-demo/tariqul-islam-demo-cv.pdf`
  (`npm run cv:demo`);
- **not** in `public/`, **not** committed, **not** deployed;
- served in **development only** at `/api/cv-demo`;
- **disabled in production** (`profile.cvUrl = null`; route returns 404);
- every page watermarked "DEMO CV — NOT AN OFFICIAL OR APPROVED CV".

**Before Vercel deployment, replace the demo CV with the client's original
CV** placed at `public/cv/tariqul-islam-cv.pdf` above. The local-only demo
asset must never be committed or deployed. See `local-assets/README.md`.
