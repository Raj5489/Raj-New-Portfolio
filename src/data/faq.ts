/**
 * faq.ts — structured knowledge base for the "Ask Raj" assistant.
 * Entries are generated from portfolio.ts so answers stay in sync.
 * Phase 5 wires a Fuse.js local fuzzy matcher over this list.
 */

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
  keywords: string[];
}

import {
  achievements,
  certifications,
  education,
  identity,
  projects,
  skillGroups,
  summary,
} from "./portfolio";

const tools = skillGroups.find((g) => g.category === "Tools")?.items ?? [];
const dev =
  skillGroups.find((g) => g.category === "Development Knowledge")?.items ?? [];
const saas =
  skillGroups.find((g) => g.category === "SaaS Areas Tested")?.items ?? [];

export const faqEntries: FaqEntry[] = [
  {
    id: "who",
    question: "Who is Raj Vankar? What does he do?",
    answer: `${identity.fullName} is a ${identity.role} based in ${identity.location}. ${summary}`,
    keywords: ["who", "about", "role", "tester", "qa", "raj"],
  },
  {
    id: "location",
    question: "Where are you based / located?",
    answer: `I’m based in ${identity.location}. I speak ${identity.languages.join(", ")} and work remotely on QA engagements.`,
    keywords: ["where", "location", "based", "city", "remote", "timezone"],
  },
  {
    id: "contact",
    question: "How can I contact or hire you?",
    answer: `Best way is email: ${identity.email} (or phone ${identity.phone}). You can also use the contact form below, or reach me on LinkedIn: ${identity.linkedin}. I’m open to QA roles and freelance QA work.`,
    keywords: [
      "contact",
      "hire",
      "email",
      "phone",
      "reach",
      "job",
      "hire",
      "freelance",
    ],
  },
  {
    id: "flexi",
    question: "What did you test at FlexiFunnels?",
    answer: `At FlexiFunnels (a SaaS platform for funnels, checkout, courses and affiliates) I test 26 modules before every release — functional, regression, smoke and integration. That covers ${saas.join(", ")}. I log bugs in Google Sheets with clear repro steps and retest fixes daily.`,
    keywords: [
      "flexifunnels",
      "funnels",
      "saas",
      "modules",
      "checkout",
      "payments",
      "current",
    ],
  },
  {
    id: "jashma",
    question: "Tell me about your QA internship at Jashma Info Soft.",
    answer: `At Jashma Info Soft I ran the full STLC: wrote and executed 100+ manual test cases on web + mobile apps across 5+ device/OS combos, logged 30+ defects, did functional/regression/smoke/UAT, API testing in Postman, and maintained test plans and sign-off docs.`,
    keywords: [
      "jashma",
      "intern",
      "stlc",
      "test cases",
      "defects",
      "mobile",
      "postman",
    ],
  },
  {
    id: "tools",
    question: "Which QA tools do you use?",
    answer: `I use ${tools.join(", ")}, plus ${dev.join(", ")} for deeper bug reports. I also use ChatGPT to draft test cases and documentation faster.`,
    keywords: [
      "tools",
      "software",
      "spreadsheets",
      "postman",
      "git",
      "github",
      "ai",
    ],
  },
  {
    id: "testing-types",
    question: "What types of testing do you do?",
    answer: `Manual, functional, regression, smoke, sanity, integration, UAT and cross-browser testing — with a strong focus on SDLC/STLC, test case design, defect lifecycle and documentation.`,
    keywords: [
      "types",
      "testing",
      "manual",
      "regression",
      "smoke",
      "uat",
      "functional",
    ],
  },
  {
    id: "projects",
    question: "What projects have you built?",
    answer: `I’ve built and QA-tested 3 full-stack projects: ${projects.map((p) => p.title).join("; ")}. Each one I tested end-to-end myself (functional, API, cross-browser, data integrity).`,
    keywords: ["projects", "build", "portfolio", "apps", "fullstack"],
  },
  {
    id: "education",
    question: "What is your education?",
    answer: education
      .map(
        (e) =>
          `${e.degree} — ${e.school} (${e.period})${e.detail ? ", " + e.detail : ""}`,
      )
      .join(". "),
    keywords: [
      "education",
      "degree",
      "university",
      "btech",
      "diploma",
      "college",
    ],
  },
  {
    id: "certifications",
    question: "What certifications do you have?",
    answer: certifications.map((c) => `${c.title} (${c.detail})`).join("; "),
    keywords: ["certifications", "courses", "python", "iot", "certificate"],
  },
  {
    id: "achievements",
    question: "What are your achievements?",
    answer: achievements.join(" "),
    keywords: ["achievements", "recognition", "awards", "highlight"],
  },
  {
    id: "coding",
    question: "Does Raj know how to code?",
    answer: `Yes — working knowledge of ${dev.join(", ")}, which helps me write bug reports developers can act on and even verify fixes myself.`,
    keywords: [
      "code",
      "coding",
      "programming",
      "develop",
      "html",
      "javascript",
      "python",
      "sql",
    ],
  },
  {
    id: "interests",
    question: "What are your interests?",
    answer: `Outside QA I enjoy ${identity.interests.join(", ")}.`,
    keywords: ["interests", "hobbies", "photography", "travel", "blogs"],
  },
  {
    id: "socials",
    question: "Where can I find Raj online?",
    answer: `GitHub: ${identity.github} · LinkedIn: ${identity.linkedin} · Email: ${identity.email}`,
    keywords: ["linkedin", "github", "social", "online", "profile"],
  },
];
