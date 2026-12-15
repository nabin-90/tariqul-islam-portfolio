# Local-only DEMO CV (development only)

`npm run cv:demo` generates `tariqul-islam-demo-cv.pdf` here.

- SAMPLE DOCUMENT — **not an official or approved CV**.
- Every page watermarked: **DEMO CV — NOT AN OFFICIAL OR APPROVED CV**.
- Confirmed professional information only; nothing fabricated.
- LOCAL DEVELOPMENT TESTING ONLY. Never commit. Never deploy. Not in
  `public/`. Served in development only via `/api/cv-demo`. Production -> 404
  and the download control is disabled.
- The generated `*.pdf` is gitignored. Regenerate with `npm run cv:demo`.
- **Replace with original CV later:** put the client's original CV at
  `public/cv/tariqul-islam-cv.pdf` and use `CV_PATH`. The demo PDF is never
  an acceptable production artifact.

PDFs in this directory are gitignored.
