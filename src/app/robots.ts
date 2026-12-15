import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";
import { IS_DEMO } from "@/data/demo";

export default function robots(): MetadataRoute.Robots {
  // Phase 9: while fictional DEMO content is live, block crawling entirely and
  // do NOT advertise a sitemap. Combined with `robots: noindex,nofollow` meta
  // (see app/layout.tsx). Must NOT accidentally re-allow indexing.
  if (IS_DEMO) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  // Real, client-approved content (IS_DEMO=false): allow crawling + sitemap.
  const rules: MetadataRoute.Robots = {
    rules: { userAgent: "*", allow: "/" },
  };

  if (process.env.NEXT_PUBLIC_SITE_URL?.trim()) {
    rules.sitemap = `${siteConfig.url}/sitemap.xml`;
  }

  return rules;
}
