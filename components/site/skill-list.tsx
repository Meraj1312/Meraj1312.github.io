import type { Skill } from "@/content/skills";
import { skillLabel } from "@/lib/skills";

/** Done: plain name. Learning: hollow gold ring + "(learning)". */
export function SkillList({ items }: { items: Skill[] }) {
  return (
    <ul className="skill-list">
      {items.map((s) => (
        <li key={s.name} className={s.status === "learning" ? "learning" : undefined}>
          {skillLabel(s)}
        </li>
      ))}
    </ul>
  );
}

/** A group's items; when items carry a `sub` label, each sub-group gets its own small labelled list. */
export function SkillGroupBody({ items }: { items: Skill[] }) {
  if (!items.some((s) => s.sub)) return <SkillList items={items} />;
  const subs: { label: string; items: Skill[] }[] = [];
  for (const s of items) {
    const label = s.sub ?? "Other";
    const last = subs[subs.length - 1];
    if (last && last.label === label) last.items.push(s);
    else subs.push({ label, items: [s] });
  }
  return (
    <div className="skill-subs">
      {subs.map((g) => (
        <div key={g.label}>
          <p className="skill-sub-label">{g.label}</p>
          <SkillList items={g.items} />
        </div>
      ))}
    </div>
  );
}
