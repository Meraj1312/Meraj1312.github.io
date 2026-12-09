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

export interface Screenshot {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
}

export interface Thumb {
  src: string;
  width: number;
  height: number;
  alt: string;
}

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
  /**
   * One still image for the home card. No motion. Either the src of one of
   * the project's screenshots, or, for a project without a page, its own
   * cropped image (the full image sits next to it in public/).
   */
  thumb?: string | Thumb;
  /**
   * Demo video, linked on /projects only (never on the home page).
   * length is read from the video page; leave it out if unknown.
   */
  demo?: { url: string; length?: string };
  /** Screenshots for the project page, in order. Files live in public/. */
  screenshots?: Screenshot[];
  /** Short factual points for the project page. */
  points?: string[];
  note?: string; // internal note, not rendered
}

export const projects: Project[] = [
  {
    name: "AlertStack OT",
    repo: "Meraj1312/alertstack-ot",
    description:
      "A self-hosted OT/ICS monitoring lab that collects Suricata and Zeek events for Modbus TCP write activity, normalizes them into one format, scores their risk and shows the results in Grafana. Tested against a simulated Conpot target.",
    area: "OT",
    stack: ["Python", "FastAPI", "Suricata", "Zeek", "SQLite", "Grafana"],
    featured: true,
    page: "/projects/alertstack-ot",
    thumb: "/projects/alertstack-ot/grafana-dashboard.png",
    // From the README and the résumé.
    points: [
      "Readers follow Suricata EVE JSON and Zeek Modbus logs and send supported write events to a FastAPI endpoint, POST /ot/ingest.",
      "Zeek requests and responses are paired by connection UID and transaction ID.",
      "Write function codes 5, 6, 15, 16 and 22 are normalized into one event schema.",
      "Correlation merges duplicate observations from both sensors and flags repeated writes.",
      "Risk scoring is an explainable heuristic, not a validated industrial risk model. A detected write attempt does not prove the process changed.",
      "Events are stored in SQLite with SHA-256 event IDs and charted in Grafana OSS.",
    ],
    screenshots: [
      {
        src: "/projects/alertstack-ot/grafana-dashboard.png",
        width: 1466,
        height: 645,
        alt: "Grafana dashboard with four panels: Total OT Events (4), Events by Sensor (zeek and suricata, 2 each), Modbus Write Activity Over Time, and OT Risk Severity Distribution (all low).",
        caption: "Grafana dashboard: events from both sensors, write activity over time and risk severity.",
      },
      {
        src: "/projects/alertstack-ot/alertstack-ot-docs.png",
        width: 1867,
        height: 923,
        alt: "FastAPI interactive docs for AlertStack OT 1.0.0, listing POST /ot/ingest (Ingest Ot Event) and GET /health (Health Check), with validation error schemas.",
        caption: "The API: one ingest endpoint and a health check.",
      },
      {
        src: "/projects/alertstack-ot/alertstack-ot-architecture.png",
        width: 1920,
        height: 1080,
        alt: "The original AlertStack OT architecture diagram, from Kali Linux and Conpot through Suricata, Zeek, FastAPI, SQLite and Grafana.",
        caption: "My original architecture diagram, which the version above redraws.",
      },
    ],
  },
  {
    name: "LadderLogicLearningLab",
    repo: "Meraj1312/LadderLogicLearningLab",
    description:
      "A browser-based PLC ladder logic lab with a deterministic simulator, practical challenges and a water treatment tank simulation.",
    area: "OT",
    stack: ["JavaScript"],
    featured: true,
    page: "/projects/ladderlogic",
    thumb: "/projects/ladderlogic/water-tank.png",
    // From the résumé.
    points: [
      "Offline-first app with four parts: Learn, Playground, Component Library and Challenges.",
      "Runs on a deterministic JavaScript scan-cycle simulator, with no eval and no network dependency.",
      "Models contacts, series and parallel logic, OTE/OTL/OTU, timers (TON, TOF, TP, RTO) and counters (CTU, CTD, RES).",
      "Verified with an automated Node.js test suite.",
      "Scoped as a teaching model, not a vendor PLC emulator. Scan order and vendor differences are documented.",
    ],
    screenshots: [
      {
        src: "/projects/ladderlogic/learn.png",
        width: 1862,
        height: 920,
        alt: "Learn module 01, Read the rung: a 12-lesson course list, an interactive example with a Start contact and Motor coil, and a quick-check question.",
        caption: "Learn: short lessons, each with a live example and a quick check.",
      },
      {
        src: "/projects/ladderlogic/playground.png",
        width: 1865,
        height: 918,
        alt: "Playground with a motor starter program: two rungs using a normally open Start contact, a CTU counter and a Motor output coil, beside a component palette and a live tag monitor.",
        caption: "Playground: build rungs, change tags and follow each scan.",
      },
      {
        src: "/projects/ladderlogic/water-tank.png",
        width: 1866,
        height: 923,
        alt: "Water treatment tank project: a tank at 30% live water level, pump and drain states, and ladder rungs comparing Level against Low and High setpoints.",
        caption: "Water treatment tank: a ladder-controlled fill sequence with a simulated drain.",
      },
    ],
  },
  {
    name: "PayloadForge",
    repo: "Meraj1312/payloadforge",
    description:
      "Python CLI that generates SQLi, XSS and command-injection payload templates and simulates how WAF-style filters would flag them.",
    area: "IT",
    stack: ["Python"],
    featured: true,
    demo: { url: "https://youtu.be/DB3WFiqcHP8", length: "3:58" },
    // Cropped from the original PayloadForge-help-clean.png (prompt line left out);
    // full image: /projects/payloadforge/payloadforge-help.png
    thumb: {
      src: "/projects/payloadforge/payloadforge-help-thumb.png",
      width: 1200,
      height: 594,
      alt: "PayloadForge help screen in a terminal: the PayloadForge ASCII logo, usage line and options for module (sqli, xss, cmdi), encoding, obfuscation, database, injection type, context and export format.",
    },
  },
  {
    name: "Drupalgeddon2 lab (CVE-2018-7600)",
    repo: "Meraj1312/cve-2018-7600-drupalgeddon2-lab",
    description:
      "Docker-based vulnerable Drupal 7.56 environment for reproducing CVE-2018-7600 remote code execution.",
    area: "IT",
    stack: ["Python", "Docker"],
    featured: true,
    note: "Repo confirmed by the owner, 2026-12-09.",
    // Cropped from the original drupal-dashboard.png to the Drupal page only;
    // full image: /projects/drupalgeddon2/drupal-lab.png
    thumb: {
      src: "/projects/drupalgeddon2/drupal-lab-thumb.png",
      width: 960,
      height: 416,
      alt: "The lab's Drupal 7 site running: the default blue theme with the heading \"Welcome to Drupalgeddon2 Lab\", a search box and an \"Add content\" navigation link.",
    },
  },
  {
    name: "AlertStack (SIEM)",
    repo: "Meraj1312/alertstack-siem",
    description:
      "A FastAPI SIEM backend that simulates fintech threat detection: events are normalized, risk-scored and correlated, then checked for account takeover, velocity fraud, geo anomalies and sequence attacks. Alerts carry MITRE mappings and are served through SOC-style APIs.",
    area: "IT",
    stack: ["Python", "FastAPI"],
    featured: false,
    demo: { url: "https://youtu.be/6HgafyO9dTg", length: "5:41" },
  },
  {
    name: "CPTS-Cheatsheet",
    repo: "Meraj1312/CPTS-Cheatsheet",
    description:
      "Study notes for the HackTheBox CPTS path: Active Directory, attacking common services, file transfer, password attacks and pivoting.",
    area: "IT",
    stack: [],
    featured: false,
    note: "Study notes, not a credential.",
  },
];

/*
 * "Currently learning": shown in its own strip, never in the Projects grid.
 * These are other people's projects used as learning environments.
 */
export interface LearningItem {
  name: string;
  url: string;
  urlLabel: string;
  text: string;
}

export const learning: LearningItem[] = [
  {
    name: "GRFICSv3",
    url: "https://github.com/mrideout/GRFICSv3",
    urlLabel: "upstream project",
    text: "An open-source virtual ICS testbed (a simulated chemical plant with PLC, HMI and attacker VMs) by mrideout. Not my project. I'm using it as a learning environment.",
  },
];
