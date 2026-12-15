import { readFile } from "node:fs/promises";
import { NextResponse } from "next/server";
import { isLocalPhotoEnabled, resolveLocalPhotoFile } from "@/lib/local-assets";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Phase 10 — LOCAL-ONLY profile photograph (development only).
 *
 * Serves the temporary photo from `local-assets/profile/` (NOT `public/`, NOT
 * committed, NOT deployed) when present. PRODUCTION SAFEGUARD:
 * `NODE_ENV === "production"` -> 404 always; `profile.image` is null in
 * production and the neutral portrait placeholder renders instead. The
 * temporary photo is never included in a production deployment.
 */
export async function GET() {
  if (!isLocalPhotoEnabled()) {
    return new NextResponse(null, { status: 404 });
  }

  const photo = resolveLocalPhotoFile();
  if (!photo) {
    return new NextResponse(null, { status: 404 });
  }

  let image: Buffer;
  try {
    image = await readFile(photo.fsPath);
  } catch {
    return new NextResponse(null, { status: 404 });
  }

  return new NextResponse(new Uint8Array(image), {
    status: 200,
    headers: {
      "Content-Type": photo.contentType,
      "Content-Length": String(image.length),
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow, noarchive, noimageindex",
    },
  });
}
