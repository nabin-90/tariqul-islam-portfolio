import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Phase 12 — belt-and-braces isolation of local-only development assets.
  // The dev-only asset readers also carry `turbopackIgnore` hints on their
  // dynamic path expressions; this config excludes the entire directory from
  // server output tracing for EVERY route, including prerendered pages, so
  // the temporary photograph and demo CV cannot enter a Vercel deployment.
  outputFileTracingExcludes: {
    "/*": ["./local-assets/**/*"],
  },
};

export default nextConfig;
