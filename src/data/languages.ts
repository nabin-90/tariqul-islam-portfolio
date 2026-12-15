import type { LanguageItem, SectionCopy } from "@/types/site";

export const languagesCopy: SectionCopy = {
  eyebrow: "Languages",
  title: "Languages",
  intro: "Bengali mother tongue, with English, Hindi and Urdu proficiency.",
};

/**
 * Phase 17.3 — from the client's official CV (Language Skills).
 * Only the skill/level lines actually listed in the CV are shown;
 * nothing is filled in for unspecified skills (e.g. English listening).
 */
export const languages: LanguageItem[] = [
  { name: "Bengali", skills: ["Mother tongue"] },
  {
    name: "English",
    skills: [
      "Reading — C1",
      "Writing — C1",
      "Spoken production — C1",
      "Spoken interaction — C1",
    ],
  },
  { name: "Hindi", skills: ["Spoken interaction — C1"] },
  {
    name: "Urdu",
    skills: ["Listening — C1", "Spoken production — B1", "Spoken interaction — C1"],
  },
];
