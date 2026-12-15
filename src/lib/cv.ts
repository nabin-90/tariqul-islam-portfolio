/**
 * CV download configuration.
 *
 * Phase 10 — verified client content migration + local-only demo CV.
 *
 * Current phase: the site runs a LOCAL-ONLY DEMO CV. It is generated into a
 * non-public, gitignored directory (`local-assets/cv-demo/`) and served only
 * in development by /api/cv-demo. In production:
 *   - `profile.cvUrl` is `null` (download control is disabled), AND
 *   - /api/cv-demo responds 404, AND
 *   - the PDF is not committed, not in `public/`, and not in the deployment.
 * Nothing fabricated is ever presented as an official/approved CV.
 */

/** Public path for the ORIGINAL client CV at production launch (see public/cv/README.md). */
export const CV_PATH = "/cv/tariqul-islam-cv.pdf";

/** Descriptive filename used by the browser when downloading the real CV. */
export const CV_FILE_NAME = "Tariqul-Islam-CV.pdf";

// ---------------------------------------------------------------------------
// Phase 10 local-only DEMO CV
// ---------------------------------------------------------------------------

/** App URL that serves the local-only demo CV (development only). */
export const DEMO_CV_URL = "/api/cv-demo";

/** Download attribute for the demo CV — clearly NOT an official CV. */
export const DEMO_CV_FILE_NAME = "Tariqul-Islam-DEMO-CV.pdf";

/** Filename of the generated demo PDF inside DEMO_CV_DIR. */
export const DEMO_CV_PDF_NAME = "tariqul-islam-demo-cv.pdf";

/** Local-only, gitignored, NON-public directory holding the demo PDF. */
export const DEMO_CV_DIR = "local-assets/cv-demo";

/** Watermark printed on every page of the demo CV. */
export const DEMO_CV_WATERMARK = "DEMO CV — NOT AN OFFICIAL OR APPROVED CV";

/** Banner printed on the demo CV identifying it as a sample document. */
export const DEMO_CV_SAMPLE_LABEL = "SAMPLE DOCUMENT — NOT AN OFFICIAL OR APPROVED CV";

/** True when serving the demo CV is permitted (development only). */
export function isDemoCvEnabled(): boolean {
  return process.env.NODE_ENV !== "production";
}
