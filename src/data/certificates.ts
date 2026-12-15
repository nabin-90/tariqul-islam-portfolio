import type { Certificate, SectionCopy } from "@/types/site";

export const certificatesCopy: SectionCopy = {
  eyebrow: "Credentials",
  title: "Certifications",
  intro: "Professional certifications.",
};

/**
 * Phase 10 — verified client content migration (source: Profile.pdf).
 *
 * The THREE certifications listed in Profile.pdf, verbatim titles. Profile.pdf
 * does not state an issuing body, certificate number, issue/expiry date, or
 * verification link for these; NOTHING is invented. `issuer`/`issueDate`/
 * `credentialUrl` are left unset. No extra credentials added.
 */
export const certificates: Certificate[] = [
  { title: "Motion Graphics & Visual FX" },
  { title: "Google Ads for Beginners" },
  { title: "Build a free website with WordPress" },
];
