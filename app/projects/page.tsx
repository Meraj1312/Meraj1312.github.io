import type { Metadata } from "next";
import Link from "next/link";

import { LearningStrip } from "@/components/site/learning-strip";
import { Panel } from "@/components/site/panel";
import { ExternalLink } from "@/components/site/external-link";
import { Todo } from "@/components/site/todo";
import { type ProjectArea } from "@/content/projects";
import { visibleProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "OT/ICS monitoring and training tools, and IT security labs.",
  alternates: { canonical: "/projects" },
};

const AREAS: { key: ProjectArea; title: string }[] = [
  { key: "OT", title: "OT / ICS" },
  { key: "IT", title: "IT security" },
];


export default function ProjectsPage() {
  return (
    <div className="container console">
      <Panel id="projects" title="Projects" weight="primary" level={1}>
        <div className="project-areas">
          {AREAS.map(({ key, title }) => {
            const items = visibleProjects().filter((p) => p.area === key);
            if (items.length === 0) return null;
            return (
              <section key={key} aria-labelledby={`area-${key}`} className={key === "OT" ? "domain-ot" : "domain-it"}>
                <h2 id={`area-${key}`} className="area-head">
                  {title}
                </h2>
                <ul className="rows">
                  {items.map((p) => (
                    <li key={p.name} className={`project-row ${p.area === "OT" ? "domain-ot" : "domain-it"}`}>
                      <p className="row-title">
                        {p.draft && (
                          <>
                            <span className="draft-flag">draft</span>{" "}
                          </>
                        )}
                        {p.page ? (
                          <Link href={p.page}>{p.name}</Link>
                        ) : p.repo ? (
                          <a href={`https://github.com/${p.repo}`} rel="noopener noreferrer">
                            {p.name}
                          </a>
                        ) : (
                          p.name
                        )}
                      </p>
                      <p className="row-meta">
                        <span className="domain-chip">{p.area}</span> {p.stack.join(" · ")}
                      </p>
                      <p className="row-desc">{p.description ?? <Todo>one-line description</Todo>}</p>
                      {p.repo ? (
                        <p className="row-meta">
                          <a href={`https://github.com/${p.repo}`} rel="noopener noreferrer">
                            github.com/{p.repo}
                          </a>
                          {p.demo && (
                            <>
                              {" · "}
                              <ExternalLink href={p.demo.url}>Demo video (YouTube)</ExternalLink>
                              {p.demo.length && ` (${p.demo.length})`}
                            </>
                          )}
                        </p>
                      ) : (
                        <p className="row-meta">
                          <Todo>repo link</Todo>
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </Panel>
      <LearningStrip />
    </div>
  );
}
