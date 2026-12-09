import type { Metadata } from "next";
import Link from "next/link";

import { Panel, SourceLink } from "@/components/site/panel";
import { ContactBlock } from "@/components/site/contact-block";
import { Todo } from "@/components/site/todo";
import { factoryArchitecture, factoryCoils, sneakPeekFrame, type ArtifactSource } from "@/content/artifacts";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { skills } from "@/content/skills";
import { DEV } from "@/lib/env";
import {
  SECTIONS,
  getPublishedWriteups,
  getUnpublishedWriteups,
  isPublished,
  type WriteupMeta,
} from "@/lib/content";

const JOURNAL_SIZE = 5;

export const metadata: Metadata = { alternates: { canonical: "/" } };

/**
 * Home links only to published write-ups. A panel whose content comes from an
 * unpublished write-up is rendered in development only, marked "dev only",
 * and omitted from production builds.
 */
function gate(source: ArtifactSource): { show: boolean; reason?: string } {
  if (isPublished(source.section, source.slug)) return { show: true };
  return DEV ? { show: true, reason: `${source.title} is unpublished` } : { show: false };
}

function journalEntries(): { w: WriteupMeta; devOnly: boolean }[] {
  const published = getPublishedWriteups().map((w) => ({ w, devOnly: false }));
  if (!DEV || published.length >= JOURNAL_SIZE) return published.slice(0, JOURNAL_SIZE);
  const fill = getUnpublishedWriteups().map((w) => ({ w, devOnly: true }));
  return [...published, ...fill].slice(0, JOURNAL_SIZE);
}

export default function HomePage() {
  // A project without a description is hidden in production rather than shown as an empty card.
  const featured = projects.filter((p) => p.featured && (p.description || DEV));
  // Groups with no evidence-backed items (Detection, for now) are not shown at all.
  const skillGroups = skills.filter((g) => g.items.length > 0);
  const journal = journalEntries();
  const arch = gate(factoryArchitecture.source);
  const coils = gate(factoryCoils.source);
  const frame = gate(sneakPeekFrame.source);

  return (
    <div className="container console">
      <h1 className="sr-only">
        {profile.name}, {profile.title}
      </h1>

      <div className="console-row">
        <Panel id="note" title="Operator note" weight="primary">
          <div className={arch.show ? "note" : "note note-wide"}>
          <div className="intro">
            <p>
              I work on industrial control system security. I build monitoring and training tools
              for OT networks and work through ICS challenges on Modbus, S7comm, OPC UA and BACnet.
            </p>
            <p>
              On the IT side I attack Active Directory, Windows, Linux and web targets on Hack The
              Box and TryHackMe, and write them up.
            </p>
            <p>
              <Todo>your OT sentence, cleaned up (shown to you before it goes in)</Todo>
            </p>
          </div>
          {!arch.show && (
            <dl className="glance" aria-label="At a glance">
              <dt>Focus</dt>
              <dd>{profile.title}</dd>
              <dt>Protocols</dt>
              <dd>Modbus · S7comm · OPC UA · BACnet</dd>
              <dt>Practice</dt>
              <dd>Hack The Box · TryHackMe</dd>
            </dl>
          )}
          </div>
          <p className="note-links">
            <Link href="/contact">Contact</Link> · <Link href="/writeups">Write-ups</Link> ·{" "}
            <Link href="/projects">Projects</Link>
          </p>
        </Panel>

        {arch.show && (
          <Panel
            id="process"
            title="Process view"
            weight="primary"
            aside={`from: ${factoryArchitecture.source.title}`}
            devOnlyReason={arch.reason}
          >
            <div className="flow" role="img" aria-label="Laptop-1 sends Modbus over TCP to Laptop-2, a gateway that adds CRC and forwards Modbus RTU over serial to PLC-1, slave 82.">
              {factoryArchitecture.nodes.map((n, i) => (
                <FlowStep key={n.name} node={n} link={factoryArchitecture.links[i]} last={i === factoryArchitecture.nodes.length - 1} />
              ))}
            </div>
            <p className="flow-notes">
              {factoryArchitecture.notes.map((t) => (
                <span key={t} style={{ display: "block" }}>
                  {t}
                </span>
              ))}
            </p>
            <p className="caption">
              Architecture of the HTB challenge <SourceLink source={factoryArchitecture.source} />,
              redrawn from my write-up.
            </p>
          </Panel>
        )}
      </div>

      <Panel id="units" title="Projects" aside={<Link href="/projects">all projects</Link>}>
        <ul className="units">
          {featured.map((p) => (
            <li key={p.name}>
              <p className="row-title">
                {p.repo ? (
                  <a href={`https://github.com/${p.repo}`} rel="noopener noreferrer">
                    {p.name}
                  </a>
                ) : (
                  p.name
                )}
              </p>
              <p className="row-meta">{[p.area, ...p.stack].join(" · ")}</p>
              <p className="row-desc">{p.description ?? <Todo>one-line description</Todo>}</p>
            </li>
          ))}
        </ul>
      </Panel>

      <div className={journal.length > 0 ? "console-row wide-narrow" : "console-row single"}>
        {journal.length > 0 && (
          <Panel
            id="journal"
            title="Write-ups"
            aside={<Link href="/writeups">all write-ups</Link>}
            devOnlyReason={journal.some((j) => j.devOnly) ? "items marked unpublished are hidden in production" : undefined}
          >
            <ul className="rows">
              {journal.map(({ w, devOnly }) => (
                <li key={w.href}>
                  <Link href={w.href} className="row-title">
                    {w.title}
                  </Link>
                  {devOnly && <> <span className="draft-flag">unpublished</span></>}
                  <p className="row-meta">
                    {[w.platform, SECTIONS[w.section].singular, w.os, w.difficulty]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                  {w.summary && <p className="row-desc">{w.summary}</p>}
                </li>
              ))}
            </ul>
          </Panel>
        )}

        <Panel id="capabilities" title="What I work with">
          <dl className="cap">
            {skillGroups.map((g) => (
              <div key={g.heading}>
                <dt>{g.heading}</dt>
                <dd>{g.items.map((i) => i.name).join(", ")}</dd>
              </div>
            ))}
          </dl>
        </Panel>
      </div>

      {(coils.show || frame.show) && (
        <div className="console-row">
          {coils.show && (
            <Panel id="points" title="Point list" aside="PLC-1 coils" devOnlyReason={coils.reason}>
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
              <p className="caption">
                PLC-1 coil addresses, from my <SourceLink source={factoryCoils.source} /> write-up.
              </p>
            </Panel>
          )}

          {frame.show && (
            <Panel id="frame" title="Function code 0x64" aside="custom Modbus PDU" devOnlyReason={frame.reason}>
              <div className="frame" role="img" aria-label="Request PDU: function code 0x64, one byte session, one byte code, then data.">
                {sneakPeekFrame.fields.map((f) => (
                  <div key={f.name} className={f.bytes === 0 ? "open" : undefined}>
                    <b>{f.value || f.name}</b>
                    <span>
                      {[f.value && f.name, f.bytes ? `${f.bytes} byte` : "variable"].filter(Boolean).join(", ")}
                    </span>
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
                Status <span className="mono">{sneakPeekFrame.status.code}</span>: {sneakPeekFrame.status.meaning}. From
                my <SourceLink source={sneakPeekFrame.source} /> write-up.
              </p>
            </Panel>
          )}
        </div>
      )}

      <Panel id="contact" title="Contact">
        <ContactBlock />
      </Panel>
    </div>
  );
}

function FlowStep({
  node,
  link,
  last,
}: {
  node: { name: string; note: string };
  link?: string;
  last: boolean;
}) {
  return (
    <>
      <div className={last ? "flow-node target" : "flow-node"}>
        <b>{node.name}</b>
        <span>{node.note}</span>
      </div>
      {!last && link && <div className={link === "TCP" ? "flow-link" : "flow-link serial"}>{link}</div>}
    </>
  );
}
