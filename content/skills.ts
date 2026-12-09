/*
 * Single source of truth for every protocol, tool and technique the site
 * names. The home page, "What I work with", page meta descriptions and the
 * OG image all read from here (via lib/skills.ts). Do not type skill names
 * anywhere else.
 *
 * HOW TO EDIT
 * - Learning -> done: change `status: "learning"` to `status: "done"` and,
 *   ideally, add `evidence` (a write-up "section/slug" or a repo URL).
 *   "learning" entries always render as "Name (learning)".
 * - A group with no entries is hidden everywhere, label included.
 * - Display order is the order below, and GROUPS sets the group order.
 */

export const GROUPS = ["OT protocols", "AD & Windows", "Linux", "Detection"] as const;
export type SkillGroup = (typeof GROUPS)[number];

/** Which colour family a group belongs to (OT teal / IT violet). */
export const GROUP_DOMAIN: Record<SkillGroup, "ot" | "it"> = {
  "OT protocols": "ot",
  "AD & Windows": "it",
  Linux: "it",
  Detection: "ot",
};

export interface Skill {
  group: SkillGroup;
  name: string;
  status: "done" | "learning";
  kind: "protocol" | "tool" | "technique";
  /** Write-up as "section/slug" (e.g. "challenges/factory") or a repo URL. */
  evidence?: string[];
  note?: string;
}

const MODBUS_POSTS = [
  "challenges/factory",
  "challenges/intrusion",
  "challenges/sneak-peek",
  "challenges/state-of-emergency",
  "challenges/watch-tower",
];

export const skills: Skill[] = [
  // OT protocols
  { group: "OT protocols", name: "Modbus", kind: "protocol", status: "done", evidence: MODBUS_POSTS },
  { group: "OT protocols", name: "S7comm", kind: "protocol", status: "done", evidence: ["challenges/flow-override"] },
  { group: "OT protocols", name: "OPC UA", kind: "protocol", status: "done", evidence: ["challenges/dressrosa-reactor"] },
  { group: "OT protocols", name: "BACnet", kind: "protocol", status: "done", evidence: ["challenges/steel-mountain"] },
  { group: "OT protocols", name: "DNP3", kind: "protocol", status: "learning", note: "GRFICSv3 lab" },
  { group: "OT protocols", name: "pymodbus", kind: "tool", status: "done", evidence: MODBUS_POSTS },
  { group: "OT protocols", name: "python-snap7", kind: "tool", status: "done", evidence: ["challenges/flow-override"] },
  {
    group: "OT protocols",
    name: "Wireshark (ICS traffic)",
    kind: "tool",
    status: "done",
    evidence: ["challenges/intrusion", "challenges/watch-tower", "challenges/flow-override"],
  },
  {
    group: "OT protocols",
    name: "PLC ladder logic",
    kind: "technique",
    status: "done",
    evidence: ["https://github.com/Meraj1312/LadderLogicLearningLab"],
  },

  // AD & Windows (all from the Breach write-up so far)
  { group: "AD & Windows", name: "NetExec", kind: "tool", status: "done", evidence: ["machines/breach"] },
  { group: "AD & Windows", name: "Impacket", kind: "tool", status: "done", evidence: ["machines/breach"] },
  { group: "AD & Windows", name: "Responder", kind: "tool", status: "done", evidence: ["machines/breach"] },
  { group: "AD & Windows", name: "BloodHound", kind: "tool", status: "done", evidence: ["machines/breach"] },
  { group: "AD & Windows", name: "NTLM coercion", kind: "technique", status: "done", evidence: ["machines/breach"] },
  { group: "AD & Windows", name: "Kerberoasting", kind: "technique", status: "done", evidence: ["machines/breach"] },
  { group: "AD & Windows", name: "Silver tickets", kind: "technique", status: "done", evidence: ["machines/breach"] },
  { group: "AD & Windows", name: "MSSQL xp_cmdshell", kind: "technique", status: "done", evidence: ["machines/breach"] },
  { group: "AD & Windows", name: "GodPotato", kind: "tool", status: "done", evidence: ["machines/breach"] },

  // Linux: filled only from imported Linux write-ups, after the evidence list is approved.

  // Detection: empty until AlertStack OT details are supplied.
];
