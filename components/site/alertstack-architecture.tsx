import { Fragment } from "react";

import { ArchRun } from "@/components/site/arch-run";
import { alertstackArchitecture as A } from "@/content/artifacts";

type Node = (typeof A.stages)[number]["nodes"][number] & { tag?: string; domain?: "ot" | "it" };

function Box({ node }: { node: Node }) {
  return (
    <div className={node.domain ? `arch-node domain-${node.domain}` : "arch-node"}>
      <p className="arch-name">
        {node.name}
        {node.domain && <span className="domain-chip">{node.domain.toUpperCase()}</span>}
      </p>
      <p className="arch-detail">{node.detail}</p>
      {node.tag && <p className="arch-tag">{node.tag}</p>}
    </div>
  );
}

/*
 * A connector between two boxes. `step` sets when its dot travels, so the dots
 * run in data-flow order: Kali → Conpot → Suricata and Zeek → readers →
 * FastAPI → normalize → correlate → SQLite → Grafana. Static by default.
 */
function Down({ step }: { step: number }) {
  return (
    <div className="arch-arrow" aria-hidden="true" style={{ "--step": step } as React.CSSProperties}>
      <span className="arch-dot" />
    </div>
  );
}

function Across({ step }: { step: number }) {
  return (
    <div className="arch-link" aria-hidden="true" style={{ "--step": step } as React.CSSProperties}>
      <span className="arch-dot" />
    </div>
  );
}

/** AlertStack OT architecture, redrawn in the site palette from the owner's diagram. */
export function AlertStackArchitecture() {
  const [traffic, detection, visibility] = A.stages;
  const d = detection.nodes as Node[];
  const t = traffic.nodes as Node[];
  const v = visibility.nodes as Node[];
  const stages = [
    {
      stage: traffic,
      body: (
        <div className="arch-flow">
          <Box node={t[0]} />
          <Down step={0} />
          <Box node={t[1]} />
          {"footnote" in traffic && traffic.footnote && <p className="arch-foot">{traffic.footnote}</p>}
        </div>
      ),
    },
    {
      stage: detection,
      body: (
        <div className="arch-flow">
          <div className="arch-pair">
            <div>
              <Box node={d[0]} />
              <Down step={2} />
              <Box node={d[1]} />
            </div>
            <div>
              <Box node={d[2]} />
              <Down step={2} />
              <Box node={d[3]} />
            </div>
          </div>
          <Down step={3} />
          <Box node={d[4]} />
          <Down step={4} />
          <Box node={d[5]} />
          <Down step={5} />
          <Box node={d[6]} />
        </div>
      ),
    },
    {
      stage: visibility,
      body: (
        <div className="arch-flow">
          <Box node={v[0]} />
          <Down step={7} />
          <Box node={v[1]} />
        </div>
      ),
    },
  ];
  return (
    <ArchRun label="AlertStack OT architecture in three stages">
      {stages.map(({ stage, body }, i) => (
        <Fragment key={stage.n}>
          {i > 0 && <Across step={i === 1 ? 1 : 6} />}
          <section className="arch-stage" aria-labelledby={`stage-${stage.n}`}>
            <p className="arch-step">
              {stage.n} {stage.name}
            </p>
            <h3 id={`stage-${stage.n}`}>{stage.heading}</h3>
            <p className="arch-note">{stage.note}</p>
            {body}
          </section>
        </Fragment>
      ))}
    </ArchRun>
  );
}
