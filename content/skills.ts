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

  // AD & Windows: approved list, see EVIDENCE-AD-WINDOWS.md for file:line.
  { group: "AD & Windows", name: "nmap", kind: "tool", status: "done", evidence: ["machines/apt", "machines/blackfield", "machines/breach", "machines/support"] },
  { group: "AD & Windows", name: "NetExec", kind: "tool", status: "done", evidence: ["machines/breach", "machines/escape", "machines/intelligence", "machines/support", "machines/vulncicada"] },
  { group: "AD & Windows", name: "smbclient / smbmap", kind: "tool", status: "done", evidence: ["machines/apt", "machines/breach", "machines/escape", "machines/secnotes", "machines/support"] },
  { group: "AD & Windows", name: "ldapsearch", kind: "tool", status: "done", evidence: ["machines/support"] },
  { group: "AD & Windows", name: "Kerbrute", kind: "tool", status: "done", evidence: ["machines/apt", "machines/blackfield", "machines/vulncicada"] },
  { group: "AD & Windows", name: "BloodHound", kind: "tool", status: "done", evidence: ["machines/blackfield", "machines/breach", "machines/intelligence", "machines/object"] },
  { group: "AD & Windows", name: "PowerView", kind: "tool", status: "done", evidence: ["machines/object"] },
  { group: "AD & Windows", name: "Responder", kind: "tool", status: "done", evidence: ["machines/anubis", "machines/apt", "machines/breach", "machines/intelligence"] },
  { group: "AD & Windows", name: "Kerberoasting", kind: "technique", status: "done", evidence: ["machines/breach"] },
  { group: "AD & Windows", name: "AS-REP roasting", kind: "technique", status: "done", evidence: ["machines/blackfield"] },
  { group: "AD & Windows", name: "John the Ripper", kind: "tool", status: "done", evidence: ["machines/anubis", "machines/apt", "machines/blackfield", "machines/breach", "machines/escape", "machines/intelligence"] },
  { group: "AD & Windows", name: "Impacket secretsdump / DCSync", kind: "technique", status: "done", evidence: ["machines/apt", "machines/blackfield", "machines/escape", "machines/support", "machines/vulncicada"] },
  { group: "AD & Windows", name: "gMSA password read", kind: "technique", status: "done", evidence: ["machines/intelligence"] },
  { group: "AD & Windows", name: "Evil-WinRM", kind: "tool", status: "done", evidence: ["machines/apt", "machines/blackfield", "machines/escape", "machines/object"] },
  { group: "AD & Windows", name: "Impacket wmiexec", kind: "tool", status: "done", evidence: ["machines/intelligence", "machines/support", "machines/vulncicada"] },
  { group: "AD & Windows", name: "Pass-the-hash", kind: "technique", status: "done", evidence: ["machines/apt", "machines/blackfield", "machines/escape", "machines/vulncicada"] },
  { group: "AD & Windows", name: "NTLM coercion", kind: "technique", status: "done", evidence: ["machines/breach", "machines/vulncicada"] },
  { group: "AD & Windows", name: "AD CS abuse (Certify, Certipy)", kind: "technique", status: "done", evidence: ["machines/darkzero", "machines/escape", "machines/vulncicada"] },
  { group: "AD & Windows", name: "NTLM relay to AD CS (ESC8)", kind: "technique", status: "done", evidence: ["machines/vulncicada"] },
  { group: "AD & Windows", name: "Silver tickets", kind: "technique", status: "done", evidence: ["machines/breach"] },
  { group: "AD & Windows", name: "RBCD", kind: "technique", status: "done", evidence: ["machines/support"] },
  { group: "AD & Windows", name: "Rubeus", kind: "tool", status: "done", evidence: ["machines/darkzero"] },
  { group: "AD & Windows", name: "ADIDNS record injection (dnstool)", kind: "technique", status: "done", evidence: ["machines/intelligence"] },
  { group: "AD & Windows", name: "MSSQL xp_cmdshell", kind: "technique", status: "done", evidence: ["machines/breach", "machines/darkzero"] },
  { group: "AD & Windows", name: "SeImpersonate / Potato", kind: "technique", status: "done", evidence: ["machines/bounty", "machines/breach", "machines/conceal", "machines/darkzero", "machines/silo"] },
  { group: "AD & Windows", name: "PowerUp", kind: "tool", status: "done", evidence: ["machines/chatterbox"] },
  { group: "AD & Windows", name: "AlwaysInstallElevated", kind: "technique", status: "done", evidence: ["machines/love"] },
  { group: "AD & Windows", name: "MS17-010 / EternalBlue", kind: "technique", status: "done", evidence: ["machines/legacy"] },
  { group: "AD & Windows", name: "msfvenom", kind: "tool", status: "done", evidence: ["machines/chatterbox", "machines/conceal", "machines/jerry", "machines/love"] },

  // Linux: approved list, see EVIDENCE-LINUX.md for file:line.
  { group: "Linux", name: "nmap", kind: "tool", status: "done", evidence: ["machines/abducted", "machines/bank", "machines/delivery", "machines/ten", "machines/sea"] },
  { group: "Linux", name: "RustScan", kind: "tool", status: "done", evidence: ["machines/abducted", "machines/bank", "machines/jarvis", "machines/magic", "machines/mango"] },
  { group: "Linux", name: "ffuf", kind: "tool", status: "done", evidence: ["machines/bank", "machines/delivery", "machines/doctor", "machines/jarvis", "machines/sea", "machines/ten"] },
  { group: "Linux", name: "feroxbuster", kind: "tool", status: "done", evidence: ["machines/forlic", "machines/magic", "machines/monitored", "machines/pit"] },
  { group: "Linux", name: "Gobuster", kind: "tool", status: "done", evidence: ["machines/friendzone", "machines/ten"] },
  { group: "Linux", name: "smbclient / smbmap", kind: "tool", status: "done", evidence: ["machines/abducted", "machines/forlic", "machines/friendzone"] },
  { group: "Linux", name: "SNMP enumeration (snmpwalk)", kind: "technique", status: "done", evidence: ["machines/monitored", "machines/pit"] },
  { group: "Linux", name: "DNS zone transfer", kind: "technique", status: "done", evidence: ["machines/bank", "machines/friendzone"] },
  { group: "Linux", name: "SQL injection", kind: "technique", status: "done", evidence: ["machines/jarvis", "machines/magic", "machines/monitored"] },
  { group: "Linux", name: "sqlmap", kind: "tool", status: "done", evidence: ["machines/monitored"] },
  { group: "Linux", name: "NoSQL injection", kind: "technique", status: "done", evidence: ["machines/mango"] },
  { group: "Linux", name: "LFI / path traversal", kind: "technique", status: "done", evidence: ["machines/beep", "machines/friendzone", "machines/nineveh"] },
  { group: "Linux", name: "SSTI (Jinja2)", kind: "technique", status: "done", evidence: ["machines/doctor"] },
  { group: "Linux", name: "Command injection", kind: "technique", status: "done", evidence: ["machines/abducted", "machines/jarvis", "machines/openadmin", "machines/sea"] },
  { group: "Linux", name: "File upload bypass", kind: "technique", status: "done", evidence: ["machines/bank", "machines/magic", "machines/pit"] },
  { group: "Linux", name: "Deserialization", kind: "technique", status: "done", evidence: ["machines/horizontall", "machines/ophiuchi"] },
  { group: "Linux", name: "searchsploit / Exploit-DB", kind: "tool", status: "done", evidence: ["machines/armageddon", "machines/beep", "machines/nineveh", "machines/openadmin"] },
  { group: "Linux", name: "Metasploit", kind: "tool", status: "done", evidence: ["tryhackme/bolt"] },
  { group: "Linux", name: "Hydra", kind: "tool", status: "done", evidence: ["machines/nineveh"] },
  { group: "Linux", name: "John the Ripper", kind: "tool", status: "done", evidence: ["machines/armageddon", "machines/brainfuck", "machines/openadmin", "machines/orion"] },
  { group: "Linux", name: "Hashcat", kind: "tool", status: "done", evidence: ["machines/delivery", "machines/jarvis", "machines/sea"] },
  { group: "Linux", name: "SSH key cracking and reuse", kind: "technique", status: "done", evidence: ["machines/brainfuck", "machines/openadmin"] },
  { group: "Linux", name: "sudo -l abuse", kind: "technique", status: "done", evidence: ["machines/armageddon", "machines/blocky", "machines/jarvis", "machines/monitored", "machines/openadmin", "machines/ophiuchi"] },
  { group: "Linux", name: "SUID binaries", kind: "technique", status: "done", evidence: ["machines/bank", "machines/forlic", "machines/jarvis", "machines/magic", "machines/mango", "machines/monitored"] },
  { group: "Linux", name: "GTFOBins", kind: "technique", status: "done", evidence: ["machines/armageddon", "machines/jarvis", "machines/mango", "machines/openadmin"] },
  { group: "Linux", name: "PATH hijacking", kind: "technique", status: "done", evidence: ["machines/magic"] },
  { group: "Linux", name: "Cron jobs", kind: "technique", status: "done", evidence: ["machines/friendzone", "machines/nineveh"] },
  { group: "Linux", name: "pspy", kind: "tool", status: "done", evidence: ["machines/friendzone"] },
  { group: "Linux", name: "LinPEAS", kind: "tool", status: "done", evidence: ["machines/delivery"] },
  { group: "Linux", name: "SSH port forwarding", kind: "technique", status: "done", evidence: ["machines/openadmin", "machines/sea"] },
  { group: "Linux", name: "Chisel", kind: "tool", status: "done", evidence: ["machines/horizontall", "machines/magic"] },

  // Detection: empty until AlertStack OT details are supplied.
];
