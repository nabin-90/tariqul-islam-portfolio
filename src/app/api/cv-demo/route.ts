import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import {
  DEMO_CV_DIR,
  DEMO_CV_PDF_NAME,
  isDemoCvEnabled,
} from "@/lib/cv";

export const runtime = "nodejs";
// Never statically rendered / cached: production must 404 and the file is
// local-only. In production this route is inert.
export const dynamic = "force-dynamic";

/**
 * Phase 10 — LOCAL-ONLY DEMO CV.
 *
 * Serves the generated, watermarked SAMPLE CV from `local-assets/cv-demo/`
 * (NOT `public/`, NOT committed, NOT deployed) in DEVELOPMENT ONLY.
 *
 * PRODUCTION SAFEGUARDS:
 *   - `NODE_ENV === "production"` -> 404 always; `profile.cvUrl` is null so
 *     the download control is disabled. The demo PDF is gitignored and not
 *     part of any Vercel deployment. This route cannot emit it in production.
 */
export async function GET() {
  if (!isDemoCvEnabled()) {
    return new NextResponse(null, { status: 404 });
  }

  // Local-only file read at runtime in development; production returns 404
  // above before touching the filesystem. turbopackIgnore keeps this dynamic
  // path out of output tracing; outputFileTracingExcludes in next.config.ts
  // excludes the whole directory as a second safeguard.
  const demoPdfPath = path.join(
    /*turbopackIgnore: true*/ process.cwd(),
    DEMO_CV_DIR,
    DEMO_CV_PDF_NAME,
  );

  let pdf: Buffer;
  try {
    pdf = await readFile(demoPdfPath);
  } catch {
    // Not generated yet (`npm run cv:demo`) or absent -> 404, never fabricate.
    return new NextResponse(null, { status: 404 });
  }

  return new NextResponse(new Uint8Array(pdf), {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Length": String(pdf.length),
      "Content-Disposition": `attachment; filename="Tariqul-Islam-DEMO-CV.pdf"`,
      // Local-only demo content; never cache for sharing.
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow, noarchive, noimageindex",
    },
  });
}
