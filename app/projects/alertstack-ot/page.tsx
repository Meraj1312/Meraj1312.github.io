import type { Metadata } from "next";
import Link from "next/link";

import { AlertStackArchitecture } from "@/components/site/alertstack-architecture";
import { Panel } from "@/components/site/panel";
import { alertstackArchitecture as A } from "@/content/artifacts";
import { projects } from "@/content/projects";

const project = projects.find((p) => p.page === "/projects/alertstack-ot")!;

export const metadata: Metadata = {
  title: project.name,
  description: A.subtitle,
  alternates: { canonical: "/projects/alertstack-ot" },
};

export default function AlertStackPage() {
  return (
    <div className="container console">
      <p className="breadcrumb-line">
        <Link href="/projects">Projects</Link> / {project.name}
      </p>

      <Panel id="project" title={project.name} weight="primary" level={1} className="domain-ot">
        <p className="row-meta">
          <span className="domain-chip">{project.area}</span> {project.stack.join(" · ")}
        </p>
        <p className="intro-line">{project.description}</p>
        <p className="intro-line muted">{A.subtitle}.</p>
        {project.repo && (
          <p style={{ marginTop: "0.75rem" }}>
            <a href={`https://github.com/${project.repo}`} rel="noopener noreferrer">
              github.com/{project.repo}
            </a>
          </p>
        )}
      </Panel>

      <Panel id="architecture" title="Architecture" aside="Redrawn from my diagram">
        <AlertStackArchitecture />
        <p className="caption">Telemetry flows left to right: lab traffic → sensors → API → storage → dashboard. {A.stack.join(" · ")}.</p>
      </Panel>

      <Panel id="dashboard" title="Grafana dashboard" aside="Screenshot from the lab">
        <figure>
          {/* eslint-disable-next-line @next/next/no-img-element -- static screenshot, images are unoptimized site-wide */}
          <img
            className="shot"
            src={A.grafana.src}
            width={A.grafana.width}
            height={A.grafana.height}
            alt={A.grafana.alt}
            loading="lazy"
          />
          <figcaption className="caption">
            Events from the Suricata and Zeek readers, stored in SQLite and charted in Grafana OSS.
          </figcaption>
        </figure>
      </Panel>
    </div>
  );
}
