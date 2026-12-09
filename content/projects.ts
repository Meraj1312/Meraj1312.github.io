/*
 * Curated project list. Descriptions are copied from each repo's own GitHub
 * description (cached 2026-11/12) until Mohammad supplies his own wording.
 * `null` means unknown: shown as a TODO in development.
 */

export type ProjectArea = "OT" | "IT";

export interface Project {
  name: string;
  repo: string | null; // "owner/name"
  description: string | null;
  area: ProjectArea;
  stack: string[];
  featured: boolean; // shown on the home page, in array order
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
    repo: null, // TODO: repo name
    description: null, // TODO: one line
    area: "IT",
    stack: [],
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
    name: "AlertStack",
    repo: "Meraj1312/alertstack-siem",
    description: null, // TODO: GitHub description calls it "Finguard … for fintech". Confirm wording.
    area: "IT",
    stack: ["Python"],
    featured: false,
  },
  {
    name: "Web pentesting lab",
    repo: null, // TODO: repo name
    description: null,
    area: "IT",
    stack: [],
    featured: false,
  },
  {
    name: "CPTS cheatsheet",
    repo: "Meraj1312/CPTS-Cheatsheet",
    description: null, // TODO: your wording. GitHub says "A comprehensive cheatsheet for CPTS exam by HackTheBox".
    area: "IT",
    stack: [],
    featured: false,
    note: "Framed as study notes, not a credential.",
  },
];
