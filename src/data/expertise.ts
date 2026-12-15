import type { ExpertiseArea, SectionCopy } from "@/types/site";

export const expertiseCopy: SectionCopy = {
  eyebrow: "Skills",
  title: "Skills",
  intro: "Key professional skills.",
};

/**
 * Phase 10 — verified client content migration.
 *
 * Skills supported by Profile.pdf (client-confirmed). No proficiency levels,
 * years of experience, or performance claims are added. `description` is left
 * empty rather than inventing detail; only the skill names are confirmed.
 *
 * The minimum confirmed set required by Phase 10 includes: business
 * development, B2B/B2C sales, lead generation, negotiation, CRM, client
 * relations, sales team leadership, market analysis, proposal development,
 * telecommunications, money management, and motion graphics.
 */
export const expertiseIsSample = false;

export const expertise: ExpertiseArea[] = [
  { title: "Business Development", description: "", icon: "strategy" },
  { title: "B2B/B2C Sales", description: "", icon: "growth" },
  { title: "Lead Generation", description: "", icon: "growth" },
  { title: "Negotiation", description: "", icon: "partnerships" },
  { title: "CRM", description: "", icon: "relationships" },
  { title: "Client Relations", description: "", icon: "relationships" },
  { title: "Sales Team Leadership", description: "", icon: "partnerships" },
  { title: "Market Analysis", description: "", icon: "research" },
  { title: "Proposal Development", description: "", icon: "delivery" },
  { title: "Telecommunications", description: "", icon: "strategy" },
  { title: "Money Management", description: "", icon: "growth" },
  { title: "Motion Graphics", description: "", icon: "delivery" },
  // Phase 17.3: software/marketing skills added from the official CV.
  // The CV lists most without proficiency levels, so none are claimed.
  { title: "Adobe Photoshop", description: "", icon: "delivery" },
  { title: "Adobe Illustrator", description: "", icon: "delivery" },
  { title: "Adobe Premiere Pro", description: "", icon: "delivery" },
  { title: "Adobe After Effects", description: "", icon: "delivery" },
  { title: "Google Ads", description: "", icon: "growth" },
  { title: "Facebook Ads", description: "", icon: "growth" },
  { title: "Social Media", description: "", icon: "relationships" },
];
