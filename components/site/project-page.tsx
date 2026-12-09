import type { ReactNode } from "react";
import Link from "next/link";

import { Panel } from "@/components/site/panel";
import type { Project } from "@/content/projects";

/** Shared layout for a project page: summary, optional extra panels, key points, screenshots. */
export function ProjectPage({ project, children }: { project: Project; children?: ReactNode }) {
  const domain = project.area === "OT" ? "domain-ot" : "domain-it";
  return (
    <div className="container console">
      <p className="breadcrumb-line">
        <Link href="/projects">Projects</Link> / {project.name}
      </p>

      <Panel id="project" title={project.name} weight="primary" level={1} className={domain}>
        <p className="row-meta">
          <span className="domain-chip">{project.area}</span> {project.stack.join(" · ")}
        </p>
        <p className="intro-line">{project.description}</p>
        {project.repo && (
          <p style={{ marginTop: "0.75rem" }}>
            <a href={`https://github.com/${project.repo}`} rel="noopener noreferrer">
              github.com/{project.repo}
            </a>
          </p>
        )}
      </Panel>

      {children}

      {project.points && project.points.length > 0 && (
        <Panel id="points" title="How it works">
          <ul className="points">
            {project.points.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </Panel>
      )}

      {project.screenshots && project.screenshots.length > 0 && (
        <Panel id="screenshots" title="Screenshots">
          <div className="shots">
            {project.screenshots.map((s) => (
              <figure key={s.src}>
                <a href={s.src}>
                  {/* eslint-disable-next-line @next/next/no-img-element -- static screenshot; images are unoptimized site-wide */}
                  <img className="shot" src={s.src} width={s.width} height={s.height} alt={s.alt} loading="lazy" />
                </a>
                <figcaption className="caption">{s.caption}</figcaption>
              </figure>
            ))}
          </div>
        </Panel>
      )}
    </div>
  );
}
