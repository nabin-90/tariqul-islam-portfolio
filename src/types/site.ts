export interface SocialLink {
  label: string;
  href: string;
  icon: string;
}

export interface Profile {
  name: string;
  role: string;
  label: string;
  /** Full approved professional summary (rendered in the About section). */
  introduction: string;
  /** Short approved introduction rendered in the Hero; shorter than `introduction`. */
  heroIntroduction: string;
  /** Confirmed location, e.g. "Dubai, United Arab Emirates". */
  location?: string;
  image: string | null;
  /**
   * CV download URL, or null to render a disabled control.
   * Phase 10: local-only DEMO CV in development; ALWAYS null in production.
   */
  cvUrl: string | null;
  /** Download filename for the CV. */
  cvDownloadName?: string;
  socials: SocialLink[];
}

export interface NavItem {
  label: string;
  href: string;
}

export interface AboutContent {
  biography: string;
  careerOverview: string;
  philosophy: string;
  isPlaceholder: boolean;
}

export interface SectionCopy {
  eyebrow: string;
  title: string;
  intro: string;
}

export type ExpertiseIconName =
  | "strategy"
  | "partnerships"
  | "research"
  | "relationships"
  | "growth"
  | "delivery";

export interface ExpertiseArea {
  title: string;
  description: string;
  icon: ExpertiseIconName;
}

export interface CareerHighlight {
  kind: "metric" | "milestone";
  label: string;
  value?: string;
  description?: string;
}

export interface ExperienceItem {
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  location?: string;
  description?: string;
  /** Verified responsibilities only; never invented. Empty when not supplied. */
  responsibilities: string[];
  /** Verified achievements only; never invented. Empty when not supplied. */
  achievements: string[];
}

/** Confirmed academic background. No grades/honors added beyond what is supplied. */
export interface EducationItem {
  institution: string;
  qualification: string;
  /** Approved source wording, e.g. "2018" or "April 2015"; empty if unknown. */
  startDate: string;
  /** Approved source wording, e.g. "June 2022" or "March 2017"; empty if unknown. */
  endDate: string;
  location?: string;
}

/** Language proficiency exactly as listed in the client's CV (Phase 17.3). */
export interface LanguageItem {
  name: string;
  /** CV-listed skill/level lines; unspecified skills are never filled in. */
  skills: string[];
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  role?: string;
  image?: string;
  imageAlt?: string;
  summary: string;
  challenge?: string;
  approach?: string;
  results?: string;
  link?: string;
}

export interface Certificate {
  title: string;
  /** Issuer — only if supplied; never invented. */
  issuer?: string;
  issueDate?: string;
  image?: string;
  imageAlt?: string;
  credentialUrl?: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  position?: string;
  company?: string;
  avatar?: string;
}
