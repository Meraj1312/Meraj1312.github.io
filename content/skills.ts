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
 * - Each group shows its 12 to 15 strongest items, strongest first. The full
 *   evidence-checked lists (EVIDENCE-LINUX.md, EVIDENCE-AD-WINDOWS.md) are kept outside the repo, in ~/portfolio-notes/.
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
  /** Optional sub-group label inside a group (e.g. "Enumeration"). Items keep array order. */
  sub?: string;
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
  { group: "OT protocols", name: "DNP3", kind: "protocol", status: "learning" },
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

  // AD & Windows: strongest first, in sub-groups. Evidence: ~/portfolio-notes/EVIDENCE-AD-WINDOWS.md.
  { group: "AD & Windows", sub: "Enumeration", name: "NetExec", kind: "tool", status: "done", evidence: ["machines/breach", "machines/escape", "machines/intelligence", "machines/support", "machines/vulncicada"] },
  { group: "AD & Windows", sub: "Enumeration", name: "BloodHound", kind: "tool", status: "done", evidence: ["machines/blackfield", "machines/breach", "machines/intelligence", "machines/object"] },
  { group: "AD & Windows", sub: "Enumeration", name: "Kerbrute", kind: "tool", status: "done", evidence: ["machines/apt", "machines/blackfield", "machines/vulncicada"] },
  { group: "AD & Windows", sub: "Credential attacks", name: "Impacket secretsdump / DCSync", kind: "technique", status: "done", evidence: ["machines/apt", "machines/blackfield", "machines/escape", "machines/support", "machines/vulncicada"] },
  { group: "AD & Windows", sub: "Credential attacks", name: "Responder", kind: "tool", status: "done", evidence: ["machines/anubis", "machines/apt", "machines/breach", "machines/intelligence"] },
  { group: "AD & Windows", sub: "Credential attacks", name: "Pass-the-hash", kind: "technique", status: "done", evidence: ["machines/apt", "machines/blackfield", "machines/escape", "machines/vulncicada"] },
  { group: "AD & Windows", sub: "Credential attacks", name: "NTLM coercion", kind: "technique", status: "done", evidence: ["machines/breach", "machines/vulncicada"] },
  { group: "AD & Windows", sub: "Credential attacks", name: "Kerberoasting", kind: "technique", status: "done", evidence: ["machines/breach"] },
  { group: "AD & Windows", sub: "Credential attacks", name: "AS-REP roasting", kind: "technique", status: "done", evidence: ["machines/blackfield"] },
  { group: "AD & Windows", sub: "Kerberos and AD CS", name: "AD CS abuse (Certify, Certipy)", kind: "technique", status: "done", evidence: ["machines/darkzero", "machines/escape", "machines/vulncicada"] },
  { group: "AD & Windows", sub: "Kerberos and AD CS", name: "Silver tickets", kind: "technique", status: "done", evidence: ["machines/breach"] },
  { group: "AD & Windows", sub: "Kerberos and AD CS", name: "RBCD", kind: "technique", status: "done", evidence: ["machines/support"] },
  { group: "AD & Windows", sub: "Access and privilege escalation", name: "SeImpersonate / Potato", kind: "technique", status: "done", evidence: ["machines/bounty", "machines/breach", "machines/conceal", "machines/darkzero", "machines/silo"] },
  { group: "AD & Windows", sub: "Access and privilege escalation", name: "Evil-WinRM", kind: "tool", status: "done", evidence: ["machines/apt", "machines/blackfield", "machines/escape", "machines/object"] },
  { group: "AD & Windows", sub: "Access and privilege escalation", name: "MSSQL xp_cmdshell", kind: "technique", status: "done", evidence: ["machines/breach", "machines/darkzero"] },

  // Linux: strongest first. Evidence: ~/portfolio-notes/EVIDENCE-LINUX.md.
  { group: "Linux", name: "SUID binaries", kind: "technique", status: "done", evidence: ["machines/bank", "machines/forlic", "machines/jarvis", "machines/magic", "machines/mango", "machines/monitored"] },
  { group: "Linux", name: "sudo -l abuse", kind: "technique", status: "done", evidence: ["machines/armageddon", "machines/blocky", "machines/jarvis", "machines/monitored", "machines/openadmin", "machines/ophiuchi"] },
  { group: "Linux", name: "ffuf", kind: "tool", status: "done", evidence: ["machines/bank", "machines/delivery", "machines/doctor", "machines/jarvis", "machines/sea", "machines/ten"] },
  { group: "Linux", name: "GTFOBins", kind: "technique", status: "done", evidence: ["machines/armageddon", "machines/jarvis", "machines/mango", "machines/openadmin"] },
  { group: "Linux", name: "Command injection", kind: "technique", status: "done", evidence: ["machines/abducted", "machines/jarvis", "machines/openadmin", "machines/sea"] },
  { group: "Linux", name: "feroxbuster", kind: "tool", status: "done", evidence: ["machines/forlic", "machines/magic", "machines/monitored", "machines/pit"] },
  { group: "Linux", name: "John the Ripper", kind: "tool", status: "done", evidence: ["machines/armageddon", "machines/brainfuck", "machines/openadmin", "machines/orion"] },
  { group: "Linux", name: "SQL injection", kind: "technique", status: "done", evidence: ["machines/jarvis", "machines/magic", "machines/monitored"] },
  { group: "Linux", name: "LFI / path traversal", kind: "technique", status: "done", evidence: ["machines/beep", "machines/friendzone", "machines/nineveh"] },
  { group: "Linux", name: "File upload bypass", kind: "technique", status: "done", evidence: ["machines/bank", "machines/magic", "machines/pit"] },
  { group: "Linux", name: "Hashcat", kind: "tool", status: "done", evidence: ["machines/delivery", "machines/jarvis", "machines/sea"] },
  { group: "Linux", name: "Deserialization", kind: "technique", status: "done", evidence: ["machines/horizontall", "machines/ophiuchi"] },
  { group: "Linux", name: "Cron jobs", kind: "technique", status: "done", evidence: ["machines/friendzone", "machines/nineveh"] },
  { group: "Linux", name: "SSH port forwarding", kind: "technique", status: "done", evidence: ["machines/openadmin", "machines/sea"] },
  { group: "Linux", name: "Chisel", kind: "tool", status: "done", evidence: ["machines/horizontall", "machines/magic"] },

  // Detection: empty until AlertStack OT details are supplied.
];
