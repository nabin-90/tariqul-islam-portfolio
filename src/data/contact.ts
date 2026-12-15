import type { SectionCopy } from "@/types/site";

export const contactCopy: SectionCopy = {
  eyebrow: "Contact",
  title: "Let's connect",
  intro: "Get in touch using the details below, or send a message with the form.",
};

/**
 * Phase 10 — verified client content migration.
 * Confirmed contact information (client-approved; source: Profile.pdf).
 * These are professional contact channels the client has approved for public
 * publication.
 */
export const contactDetails = {
  location: "Dubai, United Arab Emirates",
  email: "islamtariq.bd@gmail.com",
  emailHref: "mailto:islamtariq.bd@gmail.com",
  phone: "+971 50 354 8843",
  // E.164 for tel: links; display form keeps spaces.
  phoneHref: "tel:+971503548843",
  linkedin: "https://www.linkedin.com/in/tariqulislambdm/",
  linkedinLabel: "LinkedIn",
} as const;
