import type { Project, SectionCopy } from "@/types/site";

export const projectsCopy: SectionCopy = {
  eyebrow: "Work",
  title: "Projects & Case Studies",
  intro: "",
};

/**
 * Phase 10 — hidden section.
 * No verified projects or case studies were supplied; nothing fictional is
 * shown. The section renders nothing while `projects` is empty and its
 * navigation link is removed.
 */
export const projects: Project[] = [];
