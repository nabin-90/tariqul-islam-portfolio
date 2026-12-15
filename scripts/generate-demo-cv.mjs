#!/usr/bin/env node
/**
 * Phase 10 — local-only DEMO CV generator.
 *
 * Builds a professionally formatted SAMPLE CV PDF using ONLY confirmed
 * professional information. No fabricated achievements, metrics, projects,
 * awards, certificate numbers, dates (beyond confirmed employment/education
 * dates), or verification links.
 *
 * Output: local-assets/cv-demo/tariqul-islam-demo-cv.pdf
 *   - NOT in public/  -> never statically served / never deployed
 *   - gitignored      -> never committed
 *   - served in dev only by /api/cv-demo; disabled in production
 *   - every page carries watermark: DEMO CV — NOT AN OFFICIAL OR APPROVED CV
 *   - clearly identified as a SAMPLE DOCUMENT
 *
 * Zero external dependencies. Deterministic output.
 *
 * Run: npm run cv:demo
 *
 * Replacement for production later: drop the client's ORIGINAL CV PDF at
 * public/cv/tariqul-islam-cv.pdf and use CV_PATH (see src/lib/cv.ts); this
 * demo artifact is local-only and must not be committed or deployed.
 */

import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

// ---------------------------------------------------------------------------
// Confirmed profile information ONLY (client-approved; source: Profile.pdf).
// ---------------------------------------------------------------------------

const NAME = "Tariqul Islam";
const ROLE = "Business Development Manager";
const LOCATION = "Dubai, United Arab Emirates";
const EMAIL = "islamtariq.bd@gmail.com";
const PHONE = "+971 50 354 8843";
const LINKEDIN = "https://www.linkedin.com/in/tariqulislambdm/";

const WATERMARK = "DEMO CV — NOT AN OFFICIAL OR APPROVED CV";
const SAMPLE_LABEL = "SAMPLE DOCUMENT — NOT AN OFFICIAL OR APPROVED CV";

const PROFESSIONAL_SUMMARY =
  "Business Development Manager with 5+ years of experience in business development, sales, client relationship management, strategic partnerships, and digital marketing. I specialize in identifying growth opportunities, acquiring and retaining clients, developing sales strategies, building strategic partnerships, and driving revenue growth. My key strengths include B2B & B2C Sales, Lead Generation, Business Negotiation, CRM, Client Relations, Sales Team Leadership, Market Analysis, and Proposal Development. I'm passionate about building strong business relationships, creating value, and turning opportunities into sustainable growth. Open to connecting with professionals, businesses, and potential partners for new opportunities and collaborations.";

/**
 * Confirmed employment records. Company, title, dates verbatim.
 * RESPONSIBILITIES: sourced from Profile.pdf in the task; Profile.pdf was not
 * available in this environment, so none are invented. Populate from the
 * client's original CV. No achievements/metrics added.
 */
const EXPERIENCE = [
  {
    company: "AssetsFX", position: "Business Development Manager", start: "July 2024", end: "February 2026", location: "Dubai, United Arab Emirates",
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
  },
  {
    company: "SCG Corporations", position: "Sales Manager", start: "December 2023", end: "June 2024", location: "Dhaka, Bangladesh",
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
  },
  {
    company: "SCG Corporations", position: "Marketing Project Coordinator", start: "July 2022", end: "December 2023", location: "Dhaka, Bangladesh",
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
  },
  {
    company: "Center of Digital Marketing", position: "Business Development Executive", start: "June 2021", end: "April 2022", location: "Dhaka, Bangladesh",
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
  },
  {
    company: "Digicon Technologies Ltd", position: "Customer Service Representative", start: "August 2020", end: "May 2021", location: "Dhaka, Bangladesh",
    responsibilities: [
      "Received calls and identified customers' problems.",
      "Solved all SIM-related problems for customers within a short time.",
      "Informed customers about new offers and services.",
      "Behaved gently and politely with customers.",
    ],
  },
];

const EDUCATION = [
  { institution: "Uttara University", qualification: "Honours in English, English Language and Literature", start: "2018", end: "2022" },
  { institution: "Jatir Janak Bangabandhu Sheikh Mujibur Rahman Government College", qualification: "HSC, Science", start: "2015", end: "2017" },
];

/** Confirmed skills supported by Profile.pdf (Phase 10 list). */
const SKILLS = [
  "Business Development",
  "B2B/B2C Sales",
  "Lead Generation",
  "Negotiation",
  "CRM",
  "Client Relations",
  "Sales Team Leadership",
  "Market Analysis",
  "Proposal Development",
  "Telecommunications",
  "Money Management",
  "Motion Graphics",
];

/** Confirmed certifications listed in Profile.pdf (verbatim; no issuer/number/date/link invented). */
const CERTIFICATIONS = [
  "Motion Graphics & Visual FX",
  "Google Ads for Beginners",
  "Build a free website with WordPress",
];

// ---------------------------------------------------------------------------
// Minimal, dependency-free PDF writer (PDF 1.4, standard-14 fonts, WinAnsi).
// ---------------------------------------------------------------------------

const PAGE_W = 595.28; // A4
const PAGE_H = 841.89;
const MARGIN = 50;
const CONTENT_W = PAGE_W - MARGIN * 2;

/** Map a JS string to a WinAnsi-escaped PDF literal-string body. */
function pdfString(text) {
  // Keep printable ASCII; map common typographic punctuation to WinAnsi.
  const map = new Map([
    ["—", "\\227"], // em dash
    ["–", "\\226"], // en dash
    ["‘", "\\221"],
    ["’", "\\222"],
    ["“", "\\223"],
    ["”", "\\224"],
    ["…", "\\205"],
    ["·", "\\267"],
    ["•", "\\225"], // bullet (WinAnsi 0x95)
  ]);
  let out = "";
  for (const ch of text) {
    if (ch === "(" || ch === ")" || ch === "\\") {
      out += "\\" + ch;
    } else if (map.has(ch)) {
      out += map.get(ch);
    } else if (ch.charCodeAt(0) >= 32 && ch.charCodeAt(0) <= 126) {
      out += ch;
    } else {
      out += " "; // never emit unencoded bytes
    }
  }
  return out;
}

/** Rough Helvetica width estimate for wrapping (conservative). */
function estimateWidth(text, size, bold) {
  return text.length * size * (bold ? 0.56 : 0.52);
}

function wrapText(text, maxWidth, size, bold) {
  const words = text.split(/\s+/).filter(Boolean);
  const lines = [];
  let line = "";
  for (const word of words) {
    const candidate = line ? line + " " + word : word;
    if (estimateWidth(candidate, size, bold) > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  }
  if (line) lines.push(line);
  return lines.length ? lines : [""];
}

// ---------------------------------------------------------------------------
// Layout: produce a list of drawing ops; paginate; render content streams.
// ---------------------------------------------------------------------------

function buildBlocks() {
  const blocks = [];
  const push = (text, opts = {}) => blocks.push({ text, ...opts });

  // Header
  push(NAME, { size: 24, bold: true, gapBefore: 0, gapAfter: 4 });
  push(ROLE, { size: 13, bold: true, gapAfter: 4 });
  push(LOCATION, { size: 10, gapAfter: 4 });
  push(`${EMAIL}  |  ${PHONE}`, { size: 10, gapAfter: 4 });
  push(LINKEDIN, { size: 10, gapAfter: 8 });
  push(SAMPLE_LABEL, { size: 10, bold: true, gapAfter: 12, ruleAfter: true });

  // Professional summary
  push("PROFESSIONAL SUMMARY", { size: 11, bold: true, gapBefore: 10, gapAfter: 5 });
  push(PROFESSIONAL_SUMMARY, { size: 10, gapAfter: 10 });

  // Work experience
  push("WORK EXPERIENCE", { size: 11, bold: true, gapBefore: 8, gapAfter: 5, ruleBefore: true });
  for (const role of EXPERIENCE) {
    push(`${role.position} — ${role.company}`, { size: 11, bold: true, gapBefore: 8, gapAfter: 2 });
    push(`${role.start} – ${role.end}`, { size: 9, gapAfter: role.location ? 1 : 3 });
    if (role.location) {
      push(role.location, { size: 9, gapAfter: 3 });
    }
    for (const resp of role.responsibilities) {
      push(`• ${resp}`, { size: 10, indent: 12, gapAfter: 2 });
    }
  }

  // Education
  push("EDUCATION", { size: 11, bold: true, gapBefore: 10, gapAfter: 5, ruleBefore: true });
  for (const edu of EDUCATION) {
    push(edu.qualification, { size: 11, bold: true, gapBefore: 8, gapAfter: 2 });
    push(`${edu.institution}  |  ${edu.start} – ${edu.end}`, { size: 10, gapAfter: 4 });
  }

  // Skills
  push("SKILLS", { size: 11, bold: true, gapBefore: 10, gapAfter: 5, ruleBefore: true });
  push(SKILLS.join("  •  "), { size: 10, gapAfter: 10 });

  // Certifications
  push("CERTIFICATIONS", { size: 11, bold: true, gapBefore: 10, gapAfter: 5, ruleBefore: true });
  for (const cert of CERTIFICATIONS) {
    push("• " + cert, { size: 10, indent: 12, gapAfter: 2 });
  }

  // Footer note on last content page
  push(
    `${SAMPLE_LABEL}. Generated for local development testing only; not an official or approved CV. Replace with the client's original CV before launch.`,
    { size: 8, gapBefore: 14, gapAfter: 0 },
  );

  return blocks;
}

/** Flatten blocks to positioned lines, split across pages. */
function paginate(blocks) {
  const pages = [[]];
  const lineHeight = (size) => size * 1.45;
  let y = MARGIN + 24; // top cursor (baseline); leave room for header watermark

  const ensureSpace = (height) => {
    if (y + height > PAGE_H - MARGIN) {
      pages.push([]);
      y = MARGIN + 24;
    }
  };

  for (const block of blocks) {
    const size = block.size ?? 10;
    const indent = block.indent ?? 0;
    const lines = wrapText(block.text, CONTENT_W - indent, size, !!block.bold);

    y += block.gapBefore ?? 0;

    if (block.ruleBefore) {
      ensureSpace(10);
      pages[pages.length - 1].push({ op: "rule", y });
      y += 8;
    }

    for (const line of lines) {
      const h = lineHeight(size);
      ensureSpace(h);
      pages[pages.length - 1].push({
        op: "text",
        text: line,
        x: MARGIN + indent,
        y,
        size,
        bold: !!block.bold,
      });
      y += h;
    }

    if (block.ruleAfter) {
      pages[pages.length - 1].push({ op: "rule", y: y + 2 });
      y += 8;
    }

    y += block.gapAfter ?? 4;
  }

  return pages;
}

function watermarkOps() {
  const size = 46;
  const rad = (45 * Math.PI) / 180;
  const cos = Math.cos(rad).toFixed(4);
  const sin = Math.sin(rad).toFixed(4);
  // center-ish; rotated 45°
  const x = PAGE_W * 0.18;
  const y = PAGE_H * 0.32;
  return [
    "q",
    "0.86 0.86 0.86 rg",
    `BT /F2 ${size} Tf ${cos} ${sin} -${sin} ${cos} ${x.toFixed(2)} ${y.toFixed(2)} Tm (${pdfString(WATERMARK)}) Tj ET`,
    "Q",
  ].join("\n");
}

function pageContent(ops) {
  const parts = [watermarkOps()];
  parts.push("0 0 0 rg"); // black text
  for (const op of ops) {
    if (op.op === "rule") {
      parts.push(`0.6 w ${MARGIN} ${(PAGE_H - op.y).toFixed(2)} m ${(PAGE_W - MARGIN).toFixed(2)} ${(PAGE_H - op.y).toFixed(2)} l S`);
    } else {
      const font = op.bold ? "F2" : "F1";
      // PDF origin is bottom-left; our cursor `y` is distance from top.
      const baseline = PAGE_H - op.y;
      parts.push(`BT /${font} ${op.size} Tf 1 0 0 1 ${op.x.toFixed(2)} ${baseline.toFixed(2)} Tm (${pdfString(op.text)}) Tj ET`);
    }
  }
  // Page footer note
  parts.push(`0.4 0.4 0.4 rg BT /F1 7 Tf 1 0 0 1 ${MARGIN} 28 Tm (${pdfString(SAMPLE_LABEL + "  |  " + WATERMARK)}) Tj ET 0 0 0 rg`);
  return parts.join("\n");
}

function buildPdf(pages) {
  const chunks = [];
  const offsets = [];
  let length = 0;

  const push = (str) => {
    const buf = Buffer.from(str, "latin1");
    chunks.push(buf);
    length += buf.length;
  };

  push("%PDF-1.4\n%\xFF\xFF\xFF\xFF\n");

  const pageCount = pages.length;
  // Object numbering: 1 catalog, 2 pages, 3 F1, 4 F2, then per page (page obj + content obj).
  const kids = pages.map((_, i) => `${5 + i * 2} 0 R`).join(" ");

  const addObj = (num, body) => {
    offsets[num] = length;
    push(`${num} 0 obj\n${body}\nendobj\n`);
  };

  addObj(1, "<< /Type /Catalog /Pages 2 0 R >>");
  addObj(2, `<< /Type /Pages /Kids [${kids}] /Count ${pageCount} >>`);
  addObj(3, "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>");
  addObj(4, "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>");

  pages.forEach((ops, i) => {
    const pageNum = 5 + i * 2;
    const contentNum = pageNum + 1;
    const stream = pageContent(ops);
    addObj(
      pageNum,
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentNum} 0 R >>`,
    );
    addObj(contentNum, `<< /Length ${Buffer.byteLength(stream, "latin1")} >>\nstream\n${stream}\nendstream`);
  });

  const xrefStart = length;
  const totalObjects = 4 + pageCount * 2;
  let xref = `xref\n0 ${totalObjects + 1}\n0000000000 65535 f \n`;
  for (let n = 1; n <= totalObjects; n++) {
    xref += `${String(offsets[n] ?? 0).padStart(10, "0")} 00000 n \n`;
  }
  push(xref);
  push(`trailer\n<< /Size ${totalObjects + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`);

  return Buffer.concat(chunks);
}

// ---------------------------------------------------------------------------
// Emit.
// ---------------------------------------------------------------------------

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");
const outDir = path.join(projectRoot, "local-assets", "cv-demo");
const outPath = path.join(outDir, "tariqul-islam-demo-cv.pdf");

const pages = paginate(buildBlocks());
const pdf = buildPdf(pages);

await mkdir(outDir, { recursive: true });
await writeFile(outPath, pdf);

console.log(`Wrote ${pages.length}-page DEMO CV (not committed, not deployed):`);
console.log(`  ${outPath}`);
console.log(`Watermark on every page: ${WATERMARK}`);
