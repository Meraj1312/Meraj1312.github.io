import type { Skill } from "@/content/skills";
import { skillLabel } from "@/lib/skills";

/** Done: filled dot in the group hue. Learning: hollow gold ring + "(learning)". */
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
