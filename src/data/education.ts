import type { EducationItem, SectionCopy } from "@/types/site";

export const educationCopy: SectionCopy = {
  eyebrow: "Education",
  title: "Education",
  intro: "Academic background.",
};

/**
 * Education records from the client's official CV (primary source,
 * Phase 17.3). Dates are presented month-year only, as in the CV;
 * day-level dates are not published.
 */
export const education: EducationItem[] = [
  {
    institution: "Uttara University",
    qualification: "Bachelor of Arts in English",
    startDate: "June 2018",
    endDate: "June 2022",
  },
  {
    institution:
      "Jatir Janak Bangabandhu Sheikh Mujibur Rahman Govt. College",
    qualification: "Higher Secondary School Certificate",
    startDate: "January 2017",
    endDate: "January 2018",
  },
];
