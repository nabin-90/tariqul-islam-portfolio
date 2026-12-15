import { existsSync } from "node:fs";
import path from "node:path";

/**
 * Phase 10 — local-only assets (development only).
 *
 * Local-only photos and the local-only demo CV live OUTSIDE `public/`, are
 * gitignored, are never committed, and are never included in a production
 * deployment. Everything here is gated on non-production + file presence.
 */

/** Project-root-relative, local-only profile photo directory. */
export const LOCAL_PHOTO_DIR = "local-assets/profile";

/**
 * Base filename of the supplied local development photograph (no extension;
 * `.jpeg`/`.jpg`/`.webp`/`.png` are all accepted). Source: temporary profile
 * photo supplied for LOCAL DEVELOPMENT ONLY. Before Vercel deployment, replace
 * with the client's original high-quality photograph (see local-assets/README.md).
 */
export const LOCAL_PHOTO_BASENAME = "Tariqul Islam pic";

/** Preferred filename (used by docs/setup; `.jpeg` source). */
export const LOCAL_PHOTO_FILENAME = "Tariqul Islam pic.jpeg";

/** Image extensions accepted for the local-only photograph. */
export const LOCAL_PHOTO_EXTS = [".jpeg", ".jpg", ".webp", ".png"] as const;

/** Content type by extension. */
const CONTENT_TYPES: Record<string, string> = {
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".png": "image/png",
};

/** Public app URL for the dev-only photo route. */
export const LOCAL_PHOTO_URL = "/api/local-photo";

export interface ResolvedLocalPhoto {
  fsPath: string;
  contentType: string;
}

/** Locate the local-only photo on disk (any supported extension), or null. */
export function resolveLocalPhotoFile(): ResolvedLocalPhoto | null {
  const dir = path.join(process.cwd(), LOCAL_PHOTO_DIR);
  for (const ext of LOCAL_PHOTO_EXTS) {
    // Resolved at runtime in development only. The turbopackIgnore hint keeps
    // this dynamic path out of output tracing; outputFileTracingExcludes in
    // next.config.ts excludes the whole directory as a second safeguard.
    const fsPath = path.join(/*turbopackIgnore: true*/ dir, LOCAL_PHOTO_BASENAME + ext);
    if (existsSync(fsPath)) {
      return { fsPath, contentType: CONTENT_TYPES[ext] ?? "application/octet-stream" };
    }
  }
  return null;
}

/** True when the photo route may serve content (non-production + file present). */
export function isLocalPhotoEnabled(): boolean {
  return process.env.NODE_ENV !== "production" && resolveLocalPhotoFile() !== null;
}

/** Resolve the dev-only photo URL, or null (neutral placeholder / production). */
export function resolveLocalPhotoSrc(): string | null {
  return isLocalPhotoEnabled() ? LOCAL_PHOTO_URL : null;
}
