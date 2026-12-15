import type { SectionCopy } from "@/types/site";

export const creativeWorksCopy: SectionCopy = {
  eyebrow: "Creative Works",
  title: "Creative Works",
  intro: "Graphics and motion design since August 2019.",
};

/**
 * Phase 17.3 — from the client's official CV (Creative Works section),
 * reproduced without added claims. Link is the CV's original portfolio URL.
 */
export const creativeWorks = {
  heading: "Graphics & Motion Design",
  period: "August 2019 — Present",
  items: [
    "2D design",
    "Basic 3D with Cinema 4D",
    "Video editing with After Effects and Premiere Pro",
    "Website and app design",
  ],
  link: "https://sites.google.com/view/bddesign247/home",
  linkLabel: "View creative portfolio",
} as const;
