import type { ExperienceItem, SectionCopy } from "@/types/site";

export const experienceCopy: SectionCopy = {
  eyebrow: "Career",
  title: "Experience",
  intro: "A reverse-chronological record of professional experience.",
};

/**
 * Phase 17.3 — updated from the client's official CV (primary source).
 *
 * Six employment records with company, position, dates, location, and
 * responsibilities as documented in the CV; only minor grammar/tense
 * normalisation. No achievements, metrics, or job details invented.
 *
 * RMC Digital is a single record whose relationship to SCG Corporations
 * ("Sister Concern of SCG Corporations") is preserved exactly as stated
 * in the CV. Its Jun–Dec 2023 dates overlap the SCG Sales Manager start
 * (Nov 2023) exactly as documented in the CV; no explanation is added.
 */
export const experience: ExperienceItem[] = [
  {
    company: "AssetsFX",
    position: "Business Development Manager",
    startDate: "2024-07",
    endDate: "2026-02",
    location: "Limassol, Cyprus",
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
    startDate: "2023-11",
    endDate: "2024-08",
    location: "Dhaka, Bangladesh",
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
    company: "RMC Digital, Sister Concern of SCG Corporations",
    position: "Project Coordinator",
    startDate: "2023-06",
    endDate: "2023-12",
    location: "Dhaka, Bangladesh",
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
    company: "Cottage Home Care Services",
    position: "Intake Coordinator",
    startDate: "2022-12",
    endDate: "2023-04",
    location: "New York, United States",
    responsibilities: [
      "Received incoming calls, took messages, and delivered correct information.",
      "Prepared documents with data in spreadsheets and maintained them regularly.",
      "Created fillable forms and carried out tasks assigned by the manager.",
      "Followed up with English, Hindi, and Urdu-speaking patients and aides for their documents.",
      "Called insurance companies to obtain authorizations and resolve related issues.",
      "Collaborated with the team to achieve the best result.",
      "Worked with EPace, Medicaid, and Medicare.",
      "Collected patients' medical histories.",
      "Followed up on NYIA, DOH, and M11Q forms.",
    ],
    achievements: [],
  },
  {
    company: "Center of Digital Marketing",
    position: "Customer Relationship Executive",
    startDate: "2021-06",
    endDate: "2022-04",
    location: "Dhaka, Bangladesh",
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
    company: "Digicon",
    position: "Customer Service Representative",
    startDate: "2020-08",
    endDate: "2021-05",
    location: "Dhaka, Bangladesh",
    responsibilities: [
      "Received calls and identified customers' problems.",
      "Solved all SIM-related problems for customers within a short time.",
      "Informed customers about new offers and services.",
      "Behaved gently and politely with customers.",
    ],
    achievements: [],
  },
];
