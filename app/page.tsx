import type { Metadata } from "next";
import Link from "next/link";

import { AlertStackArchitecture } from "@/components/site/alertstack-architecture";
import { LearningStrip } from "@/components/site/learning-strip";
import { Panel } from "@/components/site/panel";
import { ContactBlock } from "@/components/site/contact-block";
import { SkillGroupBody } from "@/components/site/skill-list";
import { Todo } from "@/components/site/todo";
import { modbusFunctionCodes } from "@/content/artifacts";
import { profile } from "@/content/profile";
import type { Project } from "@/content/projects";
import { featuredProjects } from "@/lib/projects";
import { listJoin, otProtocols, skillGroups } from "@/lib/skills";
import { DEV } from "@/lib/env";
import {
  SECTIONS,
  domainOf,
  getPublishedWriteups,
  getUnpublishedWriteups,
  type WriteupMeta,
} from "@/lib/content";

const JOURNAL_SIZE = 5;

export const metadata: Metadata = { alternates: { canonical: "/" } };

/** Home links only to published write-ups; dev fills the list with unpublished ones, marked. */
function journalEntries(): { w: WriteupMeta; devOnly: boolean }[] {
  // OT write-ups first (the site's focus), then the rest in the usual order.
  const otFirst = (list: WriteupMeta[]) =>
    [...list].sort((a, b) => Number(domainOf(b) === "ot") - Number(domainOf(a) === "ot"));
  const published = otFirst(getPublishedWriteups()).map((w) => ({ w, devOnly: false }));
  if (!DEV || published.length >= JOURNAL_SIZE) return published.slice(0, JOURNAL_SIZE);
  const fill = otFirst(getUnpublishedWriteups()).map((w) => ({ w, devOnly: true }));
  return [...published, ...fill].slice(0, JOURNAL_SIZE);
}

export default function HomePage() {
  // Drafts are hidden in production (content/projects.ts).
  const featured = featuredProjects();
  // Empty groups are omitted (lib/skills.ts).
  const groups = skillGroups();
  const doneProtocols = listJoin(otProtocols({ includeLearning: false }).map((s) => s.name));
  const journal = journalEntries();

  return (
    <div className="container console">
      <h1 className="sr-only">
        {profile.name}, {profile.title}
      </h1>

      <div className="console-row wide-narrow">
        <Panel id="note" title="Operator note" weight="primary" className="note-panel">
          <div className="intro">
            <p>
              I work on industrial control system security. I build monitoring and training tools
              for OT networks and work through ICS challenges on {doneProtocols}.
            </p>
            <p>
              On the IT side I attack Active Directory, Windows, Linux and web targets on Hack The
              Box and TryHackMe, and write them up.
            </p>
            <p>{profile.otSentence}</p>
          </div>
          <p className="note-links">
            <Link href="/contact">Contact</Link> · <Link href="/writeups">Write-ups</Link> ·{" "}
            <Link href="/projects">Projects</Link>
          </p>
        </Panel>

        <Panel id="function-codes" title="Modbus write function codes" className="domain-ot">
          <table className="data fc-table">
            <caption className="sr-only">Modbus function codes AlertStack OT watches</caption>
            <thead>
              <tr>
                <th className="num" scope="col">FC</th>
                <th scope="col">Operation</th>
              </tr>
            </thead>
            <tbody>
              {modbusFunctionCodes.write.map((c) => (
                <tr key={c.fc}>
                  <td className="num">{c.fc}</td>
                  <td>{c.name}</td>
                </tr>
              ))}
              <tr className="fc-split">
                <th scope="rowgroup" colSpan={2}>
                  Also flagged by my Suricata rules
                </th>
              </tr>
              {modbusFunctionCodes.rules.map((c) => (
                <tr key={c.fc}>
                  <td className="num">{c.fc}</td>
                  <td>{c.name}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="caption">
            The write codes <Link href="/projects/alertstack-ot">AlertStack OT</Link> normalizes from
            Suricata and Zeek.
          </p>
        </Panel>
      </div>

      <Panel
        id="architecture"
        title="AlertStack OT architecture"
        aside={<Link href="/projects/alertstack-ot">Project page</Link>}
        className="domain-ot"
      >
        <AlertStackArchitecture />
      </Panel>

      <Panel id="units" title="Projects" aside={<Link href="/projects">All projects</Link>}>
        <ul className="units">
          {featured.map((p) => (
            <li key={p.name} className={p.area === "OT" ? "domain-ot" : "domain-it"}>
              {p.thumb && <CardThumb project={p} />}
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
            </li>
          ))}
        </ul>
      </Panel>

      <LearningStrip />

      <div className={journal.length > 0 ? "console-row wide-narrow" : "console-row single"}>
        {journal.length > 0 && (
          <Panel
            id="journal"
            title="Write-ups"
            aside={<Link href="/writeups">All write-ups</Link>}
            devOnlyReason={journal.some((j) => j.devOnly) ? "items marked unpublished are hidden in production" : undefined}
          >
            <ul className="rows">
              {journal.map(({ w, devOnly }) => (
                <li key={w.href} className={`domain-${domainOf(w)}`}>
                  <Link href={w.href} className="row-title">
                    {w.title}
                  </Link>
                  {devOnly && <> <span className="draft-flag">unpublished</span></>}
                  <p className="row-meta">
                    <span className="domain-chip">{domainOf(w).toUpperCase()}</span>{" "}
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
            {groups.map((g) => (
              <div key={g.group} className={`domain-${g.domain}`}>
                <dt>{g.group}</dt>
                <dd>
                  <SkillGroupBody items={g.items} />
                </dd>
              </div>
            ))}
          </dl>
          {groups.some((g) => g.items.some((i) => i.status === "learning")) && (
            <div className="status-key">
              <span>Key:</span>
              <ul className="skill-list">
                <li className="key-done">Name = done</li>
                <li className="learning">Name (learning) = in progress</li>
              </ul>
            </div>
          )}
        </Panel>
      </div>

      <Panel id="contact" title="Contact">
        <ContactBlock showResume />
      </Panel>
    </div>
  );
}

/** Still thumbnail on a home project card. Decorative: the card text says what it is. */
function CardThumb({ project }: { project: Project }) {
  const t = project.thumb;
  const shot = typeof t === "string" ? project.screenshots?.find((s) => s.src === t) : t;
  if (!shot) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element -- static screenshot; images are unoptimized site-wide
    <img className="card-thumb" src={shot.src} width={shot.width} height={shot.height} alt={shot.alt} loading="lazy" />
  );
}
