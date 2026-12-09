import type { Metadata } from "next";
import Link from "next/link";

import { Panel } from "@/components/site/panel";
import { alertstackArchitecture as A } from "@/content/artifacts";
import { projects } from "@/content/projects";

const project = projects.find((p) => p.page === "/projects/alertstack-ot")!;

export const metadata: Metadata = {
  title: project.name,
  description: A.subtitle,
  alternates: { canonical: "/projects/alertstack-ot" },
};

type Node = (typeof A.stages)[number]["nodes"][number] & { tag?: string; domain?: "ot" | "it" };

function Box({ node }: { node: Node }) {
  const cls = ["arch-node", node.domain ? `domain-${node.domain}` : ""].join(" ");
  return (
    <div className={cls}>
      <p className="arch-name">
        {node.name}
        {node.domain && <span className="domain-chip">{node.domain.toUpperCase()}</span>}
      </p>
      <p className="arch-detail">{node.detail}</p>
      {node.tag && <p className="arch-tag">{node.tag}</p>}
    </div>
  );
}

const Down = () => (
  <div className="arch-arrow" aria-hidden="true">
    ↓
  </div>
);

export default function AlertStackPage() {
  const [traffic, detection, visibility] = A.stages;
  const d = detection.nodes as Node[];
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
        <div className="arch" role="group" aria-label="AlertStack OT architecture in three stages">
          {[traffic, detection, visibility].map((stage) => (
            <section key={stage.n} className="arch-stage" aria-labelledby={`stage-${stage.n}`}>
              <p className="arch-step">
                {stage.n} {stage.name}
              </p>
              <h3 id={`stage-${stage.n}`}>{stage.heading}</h3>
              <p className="arch-note">{stage.note}</p>
              {stage === detection ? (
                <div className="arch-flow">
                  <div className="arch-pair">
                    <div>
                      <Box node={d[0]} />
                      <Down />
                      <Box node={d[1]} />
                    </div>
                    <div>
                      <Box node={d[2]} />
                      <Down />
                      <Box node={d[3]} />
                    </div>
                  </div>
                  <Down />
                  <Box node={d[4]} />
                  <Down />
                  <Box node={d[5]} />
                  <Down />
                  <Box node={d[6]} />
                </div>
              ) : (
                <div className="arch-flow">
                  {(stage.nodes as Node[]).map((n, i) => (
                    <div key={n.name}>
                      {i > 0 && <Down />}
                      <Box node={n} />
                    </div>
                  ))}
                  {"footnote" in stage && stage.footnote && <p className="arch-foot">{stage.footnote}</p>}
                </div>
              )}
            </section>
          ))}
        </div>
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
