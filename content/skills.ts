/*
 * "What I work with". Every item must point at evidence: a write-up
 * (content/writeups/...) or a repo. Items without evidence are not listed.
 * DRAFT: Mohammad reviews this list before it goes live.
 */

export interface SkillGroup {
  heading: string;
  items: { name: string; evidence: string[] }[];
  todo?: string;
}

export const skills: SkillGroup[] = [
  {
    heading: "OT protocols",
    items: [
      {
        name: "Modbus (pymodbus)",
        evidence: [
          "challenges/factory",
          "challenges/intrusion",
          "challenges/sneak-peek",
          "challenges/state-of-emergency",
          "challenges/watch-tower",
        ],
      },
      { name: "S7comm (snap7)", evidence: ["challenges/flow-override"] },
      { name: "OPC UA", evidence: ["challenges/dressrosa-reactor"] },
      { name: "BACnet", evidence: ["challenges/steel-mountain"] },
      { name: "PLC ladder logic", evidence: ["repo:Meraj1312/LadderLogicLearningLab"] },
      {
        name: "ICS traffic analysis in Wireshark",
        evidence: ["challenges/intrusion", "challenges/watch-tower", "challenges/flow-override"],
      },
    ],
  },
  {
    heading: "AD & Windows",
    items: [
      { name: "NetExec, Impacket", evidence: ["machines/breach"] },
      { name: "Responder, NTLM coercion", evidence: ["machines/breach"] },
      { name: "BloodHound", evidence: ["machines/breach"] },
      { name: "Kerberoasting, silver tickets", evidence: ["machines/breach"] },
      { name: "MSSQL xp_cmdshell, GodPotato", evidence: ["machines/breach"] },
    ],
    // The ~43 HTB machine write-ups are not imported yet; this group grows from them.
  },
  {
    heading: "Detection",
    items: [],
    todo: "AlertStack OT stack: which data sources, rules and tooling it uses",
  },
];
