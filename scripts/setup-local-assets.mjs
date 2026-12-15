#!/usr/bin/env node
/**
 * Phase 10 — copy LOCAL-ONLY development assets into the project.
 *
 * Copies the supplied temporary profile photograph for LOCAL DEVELOPMENT
 * TESTING ONLY into local-assets/profile/ (gitignored, NOT committed, NOT in
 * public/, NOT deployed; served in dev only).
 *
 * Source resolution (first match wins):
 *   - $LOCAL_PHOTO_SOURCE                       (explicit override)
 *   - C:\Users\Oasis Gadget\Downloads\Tariqul Islam pic.jpeg   (task-specified)
 *   - /mnt/data/Tariqul Islam pic.webp          (task-specified original path)
 *   - C:\mnt\data\... / /mnt/data\... variants
 *   - project-root fallbacks
 *   Target filename is preserved (.jpeg / .webp / .jpg / .png).
 *
 * NOT for production. Before Vercel deployment, replace with the client's
 * original high-quality photograph. No-op if no source is found (never
 * fabricates an image). Safe to re-run.
 *
 * Wired as `predev`. Run manually: node scripts/setup-local-assets.mjs
 */

import { copyFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");

const IMAGE_EXTS = [".jpeg", ".jpg", ".webp", ".png"];
const BASE_NAMES = ["Tariqul Islam pic"];

const targetDir = path.join(projectRoot, "local-assets", "profile");
await mkdir(targetDir, { recursive: true });

/** Find a source photo: explicit env, then known locations + extensions. */
function findSource() {
  const explicit = process.env.LOCAL_PHOTO_SOURCE?.trim();
  if (explicit && existsSync(explicit)) return explicit;

  const dirs = [
    "C:\\Users\\Oasis Gadget\\Downloads",
    path.join("D:\\Downloads"),
    "/mnt/data",
    path.join("C:\\mnt\\data"),
    "\\mnt\\data",
    projectRoot,
  ];

  for (const dir of dirs) {
    for (const base of BASE_NAMES) {
      for (const ext of IMAGE_EXTS) {
        const candidate = path.join(dir, base + ext);
        if (existsSync(candidate)) return candidate;
      }
    }
  }
  return null;
}

const source = findSource();

if (!source) {
  console.log(
    "[setup-local-assets] No source photo found. Nothing copied; neutral placeholder will render. " +
      `Set LOCAL_PHOTO_SOURCE or drop an image at ${path.join(targetDir, "Tariqul Islam pic.jpeg")}.`,
  );
  process.exit(0);
}

const targetPath = path.join(targetDir, path.basename(source));
await copyFile(source, targetPath);
console.log(`[setup-local-assets] Copied local-only dev photo:\n  ${source}\n  -> ${targetPath}`);
console.log("LOCAL DEVELOPMENT ONLY — not committed, not deployed, not for production.");
