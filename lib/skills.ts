import { GROUPS, GROUP_DOMAIN, skills, type Skill, type SkillGroup } from "@/content/skills";

/** "DNP3 (learning)" for learning entries, the plain name otherwise. */
export function skillLabel(s: Skill): string {
  return s.status === "learning" ? `${s.name} (learning)` : s.name;
}

/** Groups that have at least one entry, in GROUPS order. Empty groups are omitted. */
export function skillGroups(): { group: SkillGroup; domain: "ot" | "it"; items: Skill[] }[] {
  return GROUPS.map((group) => ({
    group,
    domain: GROUP_DOMAIN[group],
    items: skills.filter((s) => s.group === group),
  })).filter(
    (g) => g.items.length > 0,
  );
}

export function otProtocols(opts: { includeLearning: boolean }): Skill[] {
  return skills.filter(
    (s) => s.group === "OT protocols" && s.kind === "protocol" && (opts.includeLearning || s.status === "done"),
  );
}

export function otTools(): Skill[] {
  return skills.filter((s) => s.group === "OT protocols" && s.kind === "tool");
}

/** "A, B, C and D" */
export function listJoin(items: string[]): string {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

/** Protocol line used in the Operator note side block and the OG image. */
export function protocolsLine(sep = " · "): string {
  return otProtocols({ includeLearning: true }).map(skillLabel).join(sep);
}

/** Site-wide meta description. Finished protocols only, learning ones labelled. */
export function siteDescription(): string {
  const done = otProtocols({ includeLearning: false }).map((s) => s.name);
  const learning = otProtocols({ includeLearning: true })
    .filter((s) => s.status === "learning")
    .map(skillLabel);
  const learningPart = learning.length ? `, with ${listJoin(learning)}` : "";
  return `OT/ICS security write-ups and projects on ${listJoin(done)}${learningPart}. Plus Hack The Box and TryHackMe write-ups.`;
}
