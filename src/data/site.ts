import { certificates } from "@/data/certificates";
import { contactDetails } from "@/data/contact";
import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { expertise, expertiseIsSample } from "@/data/expertise";
import { careerHighlights } from "@/data/highlights";
import { projects } from "@/data/projects";
import { testimonials } from "@/data/testimonials";
import { CV_PATH } from "@/lib/cv";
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
 * Phase 17.3: reproduced from the "About Me" section of the client's
 * official CV (primary source). No new claims, achievements, metrics,
 * or qualifications added.
 */
const professionalSummary =
  "I have built my career in Customer Service, Telesales, Business Development, and Sales Management with Creative Marketing. I am passionate about growing businesses and use my sales expertise and creative marketing skills to drive success. I enjoy helping companies reach their goals and am always eager to take on new challenges.";

export const profile: Profile = {
  // Confirmed client identity.
  name: "Tariqul Islam",
  role: "Business Development Manager",
  label: "Business Development",
  // Full CV summary — kept in About only (see `about.biography`).
  introduction: professionalSummary,
  // Phase 17.3: short introduction for the Hero, drawn only from the CV
  // summary above so the two sections no longer duplicate the same text.
  heroIntroduction:
    "Business Development Manager with experience across customer service, sales management and creative marketing.",
  location: contactDetails.location,
  // Phase 17.3: original client portrait (public/profile/tariqul-islam.jpg).
  // In production this is the source; in development the local-only photo
  // (if present) takes priority via resolveLocalPhotoSrc(). See
  // hero-section.tsx + local-assets/README.md.
  image: "/profile/tariqul-islam.jpg",
  // Phase 17.5: official client CV at public/cv/tariqul-islam-cv.pdf,
  // byte-identical to the client-supplied original (client-approved for
  // public download). The separate local-only demo CV remains dev-only
  // via /api/cv-demo and is never committed or deployed. See src/lib/cv.ts.
  cvUrl: CV_PATH,
  // Confirmed download filename for the official CV.
  cvDownloadName: "Tariqul-Islam-CV.pdf",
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
 * Phase 10 — verified client content migration; Phase 17.3 — updated to
 * the client's official CV (primary source).
 * Only confirmed professional information; no fictional biography. Fields
 * without a confirmed source stay empty rather than invented.
 */
export const about: AboutContent = {
  // Full "About Me" summary from the client's official CV (Phase 17.3).
  // This is the only place the full summary is shown.
  biography: professionalSummary,
  // Phase 17.3: all six CV employers.
  careerOverview:
    "Career experience across AssetsFX, SCG Corporations, RMC Digital, Cottage Home Care Services, Center of Digital Marketing, and Digicon. See the Experience section for full dates.",
  // Phase 17.3: interests from the CV's Hobbies and Interests section,
  // rendered in the About section.
  philosophy:
    "Communication, hosting and public speaking — and learning about people's personalities, philosophies and journeys.",
  isPlaceholder: false,
};
