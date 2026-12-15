import type { ExperienceItem, SectionCopy } from "@/types/site";

export const experienceCopy: SectionCopy = {
  eyebrow: "Career",
  title: "Experience",
  intro: "A reverse-chronological record of professional experience.",
};

/**
 * Phase 10 — verified client content migration (source: Profile.pdf).
 *
 * All five CONFIRMED employment records. Company, position, dates, location,
 * and responsibilities are preserved accurately from Profile.pdf; only grammar
 * is improved (e.g. parallel tense, capitalization, punctuation). No invented
 * achievements, revenue figures, performance metrics, projects, or awards.
 * `achievements` stays empty: none are supplied.
 *
 * NOTE on requirement wording: the task names company + title + dates; it
 * lists responsibilities as "supplied in Profile.pdf". Profile.pdf is now
 * available and its per-role responsibilities are reproduced below. `achievements`
 * is empty — nothing invented. See docs/PHASE-10-CONTENT-MIGRATION.md.
 */
export const experience: ExperienceItem[] = [
  {
    company: "AssetsFX",
    position: "Business Development Manager",
    startDate: "2024-07",
    endDate: "2026-02",
    location: "Dubai, United Arab Emirates",
    responsibilities: [
      "Develop and implement plans to drive company growth and identify new business opportunities.",
      "Build and maintain key client relationships, ensuring satisfaction and identifying upselling opportunities.",
      "Analyze industry trends and competitors to identify new markets and customer segments.",
      "Negotiate and establish strategic partnerships to enhance product offerings and market reach.",
      "Lead sales efforts, develop proposals, and meet revenue targets.",
      "Ensure business activities comply with regulatory standards and manage associated risks.",
      "Lead cross-functional teams and mentor junior staff.",
      "Monitor KPIs and adjust strategies as needed for success.",
    ],
    achievements: [],
  },
  {
    company: "SCG Corporations",
    position: "Sales Manager",
    startDate: "2023-12",
    endDate: "2024-06",
    location: "House 01, Road 01, Nikunja 02, Dhaka, 1229 Dhaka (Bangladesh)",
    responsibilities: [
      "Developed and implemented sales strategies to meet targets.",
      "Secured new clients and maintained relationships with existing ones.",
      "Managed the entire sales funnel, from lead generation to deal closure.",
      "Hired, trained, and mentored a high-performing sales team.",
      "Monitored industry trends and adjusted sales strategies accordingly.",
      "Worked with marketing and operations to align services with client needs.",
      "Used HubSpot CRM to manage interactions and ensure client satisfaction.",
      "Expanded service offerings and identified new sales opportunities.",
    ],
    achievements: [],
  },
  {
    company: "SCG Corporations",
    position: "Marketing Project Coordinator",
    startDate: "2022-07",
    endDate: "2023-12",
    location: "House 01, Road 01, Nikunja 02, Dhaka, 1229 Dhaka (Bangladesh)",
    responsibilities: [
      "Assisted in planning and executing digital marketing projects from inception to completion.",
      "Collaborated with cross-functional teams to ensure alignment on project goals and timelines.",
      "Monitored project progress and updated clients on key milestones and deliverables.",
      "Coordinated project schedules, resources, and budgets to meet client expectations.",
      "Conducted regular meetings to discuss project status and address any challenges.",
      "Maintained project documentation, including timelines, briefs, and reports.",
      "Facilitated communication between team members and clients to ensure transparency.",
      "Supported quality assurance processes to ensure high standards are met.",
      "Identified and mitigated risks to keep projects on track.",
      "Analyzed project performance and provided insights for future improvements.",
    ],
    achievements: [],
  },
  {
    company: "Center of Digital Marketing",
    position: "Business Development Executive",
    startDate: "2021-06",
    endDate: "2022-04",
    location: "Sector 10, Uttara, Dhaka-1230",
    responsibilities: [
      "Acted as primary client contact, ensuring effective communication and updates.",
      "Built strong client relationships to enhance satisfaction and retention.",
      "Coordinated projects with internal teams for timely, quality delivery.",
      "Facilitated onboarding for new clients with essential resources.",
      "Contacted clients and told them about the services or packages according to their demands through social media, text, or phone calls.",
      "Gathered and analyzed client feedback to improve services and strategies.",
      "Resolved client issues promptly to enhance satisfaction.",
      "Identified upselling and cross-selling opportunities for additional services.",
    ],
    achievements: [],
  },
  {
    company: "Digicon Technologies Ltd",
    position: "Customer Service Representative",
    startDate: "2020-08",
    endDate: "2021-05",
    location: "Khilkhet, Dhaka, Bangladesh",
    responsibilities: [
      "Received calls and identified customers' problems.",
      "Solved all SIM-related problems for customers within a short time.",
      "Informed customers about new offers and services.",
      "Behaved gently and politely with customers.",
    ],
    achievements: [],
  },
];
