/*
 * Single source of truth for projects. The home page and /projects read
 * from here; no project names are typed anywhere else.
 *
 * HOW TO EDIT
 * - draft: true  -> hidden in production; visible in `next dev` with a
 *   "draft" marker. Set `draft: false` (or remove it) to publish the entry
 *   on /projects, and also on the home page if `featured: true`.
 *   Fill in `description` (and `repo`) before flipping: empty fields render
 *   as nothing in production.
 * - featured: true -> shown on the home page, in array order.
 * - `null` means not supplied yet; it shows as a TODO in dev only.
 */

export type ProjectArea = "OT" | "IT";

export interface Project {
  name: string;
  repo: string | null; // "owner/name"
  description: string | null;
  area: ProjectArea;
  stack: string[];
  featured: boolean;
  draft?: boolean;
  /** Site page for the project, if it has one. The card title links here. */
  page?: string;
  note?: string; // internal note, not rendered
}

export const projects: Project[] = [
  {
    name: "AlertStack OT",
    repo: "Meraj1312/alertstack-ot",
    description: "OT/ICS security monitoring and detection platform.",
    area: "OT",
    stack: ["Python"],
    featured: true,
    page: "/projects/alertstack-ot",
  },
  {
    name: "LadderLogicLearningLab",
    repo: "Meraj1312/LadderLogicLearningLab",
    description:
      "A browser-based PLC ladder logic lab with a deterministic simulator, practical challenges and a water treatment tank simulation.",
    area: "OT",
    stack: ["JavaScript"],
    featured: true,
  },
  {
    name: "PayloadForge",
    repo: "Meraj1312/payloadforge",
    description:
      "Python CLI that generates SQLi, XSS and command-injection payload templates and simulates how WAF-style filters would flag them.",
    area: "IT",
    stack: ["Python"],
    featured: true,
  },
  {
    name: "Drupalgeddon2 lab (CVE-2018-7600)",
    repo: "Meraj1312/cve-2018-7600-drupalgeddon2-lab",
    description:
      "Docker-based vulnerable Drupal 7.56 environment for reproducing CVE-2018-7600 remote code execution.",
    area: "IT",
    stack: ["Python", "Docker"],
    featured: true,
    note: "Repo name taken from the July 2026 export in out/. Existence not re-checked.",
  },
  {
    name: "GRFICSv3",
    repo: null, // TODO: repo URL
    description: null, // TODO: one line
    area: "OT",
    stack: [],
    featured: false,
    draft: true,
  },
  {
    name: "AlertStack",
    repo: "Meraj1312/alertstack-siem",
    description: null, // TODO: GitHub description calls it "Finguard … for fintech". Confirm wording.
    area: "IT",
    stack: ["Python"],
    featured: false,
    draft: true,
  },
  {
    name: "Web pentesting lab",
    repo: null, // TODO: repo name
    description: null,
    area: "IT",
    stack: [],
    featured: false,
    draft: true,
  },
  {
    name: "CPTS cheatsheet",
    repo: "Meraj1312/CPTS-Cheatsheet",
    description: null, // TODO: your wording. GitHub says "A comprehensive cheatsheet for CPTS exam by HackTheBox".
    area: "IT",
    stack: [],
    featured: false,
    draft: true,
    note: "Framed as study notes, not a credential.",
  },
];
