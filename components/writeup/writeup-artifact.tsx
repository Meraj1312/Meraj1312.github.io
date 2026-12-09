import { factoryCoils, sneakPeekFrame } from "@/content/artifacts";

/*
 * Summary figures shown at the top of specific write-ups. Values come from
 * content/artifacts.ts, which cites the exact source lines in the post.
 * The post body itself is not changed.
 */
export function WriteupArtifact({ sectionDir, slug }: { sectionDir: string; slug: string }) {
  const key = `${sectionDir}/${slug}`;
  if (key === `${factoryCoils.source.section}/${factoryCoils.source.slug}`) return <FactoryCoils />;
  if (key === `${sneakPeekFrame.source.section}/${sneakPeekFrame.source.slug}`) return <SneakPeekFrame />;
  return null;
}

function FactoryCoils() {
  return (
    <figure className="writeup-figure domain-ot" aria-labelledby="fig-points">
      <figcaption id="fig-points">
        <span className="fig-title">Point list</span> PLC-1 coil addresses, from the coil map in this write-up.
      </figcaption>
      <table className="data">
        <thead>
          <tr>
            <th className="num" scope="col">Addr</th>
            <th scope="col">Hex</th>
            <th scope="col">Coil</th>
          </tr>
        </thead>
        <tbody>
          {factoryCoils.rows.map((r) => (
            <tr key={r.addr}>
              <td className="num">{r.addr}</td>
              <td>{r.hex}</td>
              <td>{r.coil}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}

function SneakPeekFrame() {
  return (
    <figure className="writeup-figure domain-ot" aria-labelledby="fig-frame">
      <figcaption id="fig-frame">
        <span className="fig-title">{sneakPeekFrame.title}</span> The {sneakPeekFrame.aside} driven in this write-up.
      </figcaption>
      <div className="frame" role="img" aria-label={sneakPeekFrame.ariaLabel}>
        {sneakPeekFrame.fields.map((f) => (
          <div key={f.name} className={f.bytes === 0 ? "open" : undefined}>
            <b>{f.value || f.name}</b>
            <span>{[f.value && f.name, f.bytes ? `${f.bytes} byte` : "variable"].filter(Boolean).join(", ")}</span>
          </div>
        ))}
      </div>
      <table className="data" style={{ marginTop: "1rem" }}>
        <thead>
          <tr>
            <th scope="col">Code</th>
            <th scope="col">Sub-command</th>
          </tr>
        </thead>
        <tbody>
          {sneakPeekFrame.codes.map((c) => (
            <tr key={c.code}>
              <td>{c.code}</td>
              <td>{c.name}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="caption">
        Status <span className="mono">{sneakPeekFrame.status.code}</span>: {sneakPeekFrame.status.meaning}.
      </p>
    </figure>
  );
}
