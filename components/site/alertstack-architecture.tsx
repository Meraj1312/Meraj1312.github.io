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

const Down = () => (
  <div className="arch-arrow" aria-hidden="true">
    ↓
  </div>
);

/** AlertStack OT architecture, redrawn in the site palette from the owner's diagram. */
export function AlertStackArchitecture() {
  const [traffic, detection, visibility] = A.stages;
  const d = detection.nodes as Node[];
  return (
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
  );
}
