import type { SectionCopy, Testimonial } from "@/types/site";

export const testimonialsCopy: SectionCopy = {
  eyebrow: "Recommendations",
  title: "Testimonials",
  intro: "",
};

/**
 * Phase 10 — hidden section.
 * No client-approved testimonials were supplied; nothing fictional is shown.
 * The section renders nothing while `testimonials` is empty.
 */
export const testimonials: Testimonial[] = [];
