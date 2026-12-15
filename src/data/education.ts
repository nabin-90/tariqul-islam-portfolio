import type { EducationItem, SectionCopy } from "@/types/site";

export const educationCopy: SectionCopy = {
  eyebrow: "Education",
  title: "Education",
  intro: "Academic background.",
};

/**
 * Verified education records (client-approved; source: Profile.pdf).
 *
 * Phase 14: the client approved the wording and dates exactly as documented
 * in Profile.pdf. Do not simplify or alter these records (e.g. "Hons" and
 * "H.S.C." are intentional, and "General" is part of the first qualification).
 */
export const education: EducationItem[] = [
  {
    institution: "Uttara University",
    qualification: "Hons in English, English Language and Literature, General",
    startDate: "2018",
    endDate: "June 2022",
  },
  {
    institution:
      "Jatir Janak Bangabandhu Sheikh Mujibur Rahman Government College",
    qualification: "H.S.C., Science",
    startDate: "April 2015",
    endDate: "March 2017",
  },
];
