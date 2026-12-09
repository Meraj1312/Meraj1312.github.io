import { Fragment } from "react";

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

/** Static connectors: a drawn line with an arrowhead. Down = vertical; Across = between stages. */
const Down = () => <div className="arch-arrow" aria-hidden="true" />;
const Across = () => <div className="arch-link" aria-hidden="true" />;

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
          <Down />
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
      ),
    },
    {
      stage: visibility,
      body: (
        <div className="arch-flow">
          <Box node={v[0]} />
          <Down />
          <Box node={v[1]} />
        </div>
      ),
    },
  ];
  return (
    <div className="arch" role="group" aria-label="AlertStack OT architecture in three stages">
      {stages.map(({ stage, body }, i) => (
        <Fragment key={stage.n}>
          {i > 0 && <Across />}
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
    </div>
  );
}
