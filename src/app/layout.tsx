import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { SiteShell } from "@/components/layout/site-shell";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { profile, siteConfig } from "@/data/site";
import { IS_DEMO } from "@/data/demo";
import { themeInitScript } from "@/lib/theme";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    url: siteConfig.url,
  },
  twitter: {
    // No OG image asset is shipped and none is fabricated; use the small card.
    card: "summary",
    title: siteConfig.title,
    description: siteConfig.description,
  },
  // Phase 9: keep fictional demo content OUT of search indexes.
  // Flip IS_DEMO to false + restore { index: true, follow: true } after
  // real, client-approved content replaces demo copy (see README).
  robots: IS_DEMO
    ? { index: false, follow: false, noarchive: true, nosnippet: true, noimageindex: true }
    : { index: true, follow: true },
  alternates: { canonical: siteConfig.url },
};

// Structured data: only verified, non-placeholder facts. No invented fields.
const personJsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  jobTitle: profile.role,
  url: siteConfig.url,
}).replace(/</g, "\\u003c");

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F5F4F0" },
    { media: "(prefers-color-scheme: dark)", color: "#171819" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        {!IS_DEMO && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: personJsonLd }}
          />
        )}
      </head>
      <body>
        <ThemeProvider>
          <SiteShell>{children}</SiteShell>
        </ThemeProvider>
      </body>
    </html>
  );
}
