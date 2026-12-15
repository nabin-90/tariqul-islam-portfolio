import { certificates } from "@/data/certificates";
import { contactDetails } from "@/data/contact";
import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { expertise, expertiseIsSample } from "@/data/expertise";
import { careerHighlights } from "@/data/highlights";
import { projects } from "@/data/projects";
import { testimonials } from "@/data/testimonials";
import { DEMO_CV_URL } from "@/lib/cv";
import type { AboutContent, NavItem, Profile } from "@/types/site";

export {
  certificates,
  careerHighlights,
  education,
  experience,
  expertise,
  expertiseIsSample,
  projects,
  testimonials,
};

export const siteConfig = {
  name: "Tariqul Islam",
  title: "Tariqul Islam — Business Development Manager",
  // Phase 14: approved, visitor-facing professional description. The demo
  // notice and noindex protection remain active until the explicit launch step.
  description:
    "Tariqul Islam is a Business Development Manager with 5+ years of experience in business development, sales, and building strong client relationships, based in Dubai, United Arab Emirates.",
  // `??` alone wouldn't catch an empty string (e.g. `NEXT_PUBLIC_SITE_URL=`
  // from a copied .env.example); fall back and strip trailing slashes.
  url: (process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000").replace(
    /\/+$/,
    "",
  ),
};

/**
 * Professional summary.
 *
 * Phase 10 requirement: use the actual professional summary from Profile.pdf;
 * improve grammar/readability without adding claims. Reproduced from
 * Profile.pdf "Summary" with only grammar fixes (spacing, "&amp;" -> "&",
 * punctuation); NO new claims, achievements, metrics, or qualifications.
 * (PDF source had a missing space before "My key strengths".)
 */
const professionalSummary =
  "Business Development Manager with 5+ years of experience in business development, sales, client relationship management, strategic partnerships, and digital marketing. I specialize in identifying growth opportunities, acquiring and retaining clients, developing sales strategies, building strategic partnerships, and driving revenue growth. My key strengths include B2B & B2C Sales, Lead Generation, Business Negotiation, CRM, Client Relations, Sales Team Leadership, Market Analysis, and Proposal Development. I'm passionate about building strong business relationships, creating value, and turning opportunities into sustainable growth. Open to connecting with professionals, businesses, and potential partners for new opportunities and collaborations.";

export const profile: Profile = {
  // Phase 10: confirmed client identity.
  name: "Tariqul Islam",
  role: "Business Development Manager",
  label: "Business Development",
  // Full approved summary — kept in About only (see `about.biography`).
  introduction: professionalSummary,
  // Phase 14: short approved introduction for the Hero; deliberately shorter
  // than `introduction` so the two sections no longer duplicate the same text.
  heroIntroduction:
    "Business Development Manager with 5+ years of experience in business development, sales, and building strong client relationships.",
  location: contactDetails.location,
  // Phase 10 local-only profile photo. Served in development ONLY from
  // `local-assets/profile/` via /api/local-photo; never in production and
  // never inside public/. null renders the neutral portrait placeholder.
  // See src/components/sections/hero-section.tsx + local-assets/README.md.
  image: null,
  // Phase 10: LOCAL-ONLY DEMO CV. Enabled in development only; ALWAYS
  // disabled in production. Served from local-assets/cv-demo (not public/)
  // by /api/cv-demo; the PDF is not committed. Replace with the original
  // CV + CV_PATH in production after launch checks. See src/lib/cv.ts.
  cvUrl: process.env.NODE_ENV === "production" ? null : DEMO_CV_URL,
  // Confirmed download filename (demo is clearly named DEMO, not official).
  cvDownloadName: "Tariqul-Islam-DEMO-CV.pdf",
  // Confirmed public professional contact channels.
  socials: [
    {
      label: contactDetails.linkedinLabel,
      href: contactDetails.linkedin,
      icon: "linkedin",
    },
  ],
};

const allNavItems: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#expertise" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

// Links to hidden sections are removed so navigation never points nowhere.
// Hidden sections (Phase 10): Projects, Career Highlights, Testimonials.
export const navItems: NavItem[] = allNavItems.filter((item) => {
  if (item.href === "#experience") return experience.length > 0;
  if (item.href === "#education") return education.length > 0;
  return true;
});

/**
 * Phase 10 — verified client content migration.
 * Only confirmed professional information; no fictional biography. Fields
 * without a confirmed source stay empty rather than invented.
 */
export const about: AboutContent = {
  // Full approved professional summary from Profile.pdf (verbatim apart from
  // grammar/spacing fixes). This is the only place the full summary is shown.
  biography: professionalSummary,
  // Phase 14: approved visitor-facing overview; no internal source references.
  careerOverview:
    "Career experience across AssetsFX, SCG Corporations, Center of Digital Marketing, and Digicon Technologies Ltd. See the Experience section for full dates.",
  // No confirmed professional-philosophy statement was supplied.
  philosophy: "",
  isPlaceholder: false,
};
