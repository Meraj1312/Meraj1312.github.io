import { Panel } from "@/components/site/panel";
import { learning } from "@/content/projects";

/** Other people's projects I'm using to learn. Kept apart from my own projects. */
export function LearningStrip() {
  if (learning.length === 0) return null;
  return (
    <Panel id="learning" title="Currently learning">
      <ul className="learning-strip">
        {learning.map((l) => (
          <li key={l.name}>
            <p className="row-title">{l.name}</p>
            <p className="row-desc">{l.text}</p>
            <p className="row-meta">
              <a href={l.url} rel="noopener noreferrer">
                {l.urlLabel}
              </a>
            </p>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
