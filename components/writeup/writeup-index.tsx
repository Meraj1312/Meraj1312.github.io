import Link from "next/link";

import { Panel } from "@/components/site/panel";
import { WriteupList } from "./writeup-list";
import { DEV } from "@/lib/env";
import { SECTIONS, getWriteups, isIcs, type SectionKey, type WriteupMeta } from "@/lib/content";

/*
 * Index for /writeups and /writeups/<section>. Filters are a plain GET form,
 * so state lives in the URL and everything works without JavaScript.
 * Tags that only repeat the platform or section are not offered as filters.
 */

export type FilterParams = { ics?: string; difficulty?: string; os?: string; tag?: string };

const REDUNDANT_TAGS = new Set(["htb", "hackthebox", "thm", "tryhackme", "machine", "machines", "challenge", "challenges", "sherlock", "sherlocks"]);
const DIFFICULTY_ORDER = ["Very Easy", "Easy", "Medium", "Hard", "Insane"];

function one(v: string | string[] | undefined): string | undefined {
  const s = Array.isArray(v) ? v[0] : v;
  return s && s.trim() ? s.trim() : undefined;
}

export function readFilters(sp: Record<string, string | string[] | undefined>): FilterParams {
  return { ics: one(sp.ics), difficulty: one(sp.difficulty), os: one(sp.os), tag: one(sp.tag) };
}

function applyFilters(items: WriteupMeta[], f: FilterParams) {
  return items.filter(
    (w) =>
      (!f.ics || isIcs(w)) &&
      (!f.difficulty || w.difficulty === f.difficulty) &&
      (!f.os || w.os?.toLowerCase() === f.os.toLowerCase()) &&
      (!f.tag || w.tags.includes(f.tag)),
  );
}

function uniq(values: (string | undefined)[]) {
  return [...new Set(values.filter((v): v is string => Boolean(v)))];
}

export function WriteupIndex({ section, filters }: { section?: SectionKey; filters: FilterParams }) {
  const all = getWriteups();
  const scoped = section ? all.filter((w) => w.section === section) : all;
  const results = applyFilters(scoped, filters);
  const action = section ? `/writeups/${SECTIONS[section].dir}` : "/writeups";

  const difficulties = uniq(scoped.map((w) => w.difficulty)).sort(
    (a, b) => DIFFICULTY_ORDER.indexOf(a) - DIFFICULTY_ORDER.indexOf(b),
  );
  const oses = uniq(scoped.map((w) => w.os)).sort();
  const tags = uniq(scoped.flatMap((w) => w.tags))
    .filter((t) => !REDUNDANT_TAGS.has(t))
    .sort();
  const active = Boolean(filters.ics || filters.difficulty || filters.os || filters.tag);
  const title = section ? SECTIONS[section].label : "Write-ups";

  return (
    <div className="container console">
      <Panel id="index" title={title} weight="primary" level={1} aside={
          <>
            {results.length} of {scoped.length} · <Link href="/writeups/tags">All tags</Link>
          </>
        }>
        <nav aria-label="Sections" className="section-tabs">
          <ul>
            <li>
              <Link href="/writeups" aria-current={!section ? "page" : undefined}>
                All <span className="count">{all.length}</span>
              </Link>
            </li>
            {(Object.keys(SECTIONS) as SectionKey[]).map((k) => (
              <li key={k}>
                <Link href={`/writeups/${SECTIONS[k].dir}`} aria-current={section === k ? "page" : undefined}>
                  {SECTIONS[k].label} <span className="count">{all.filter((w) => w.section === k).length}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {scoped.length > 0 && (
        <form method="get" action={action} className="filters" aria-label="Filter write-ups">
          <label className="ics-toggle">
            <input type="checkbox" name="ics" value="1" defaultChecked={Boolean(filters.ics)} />
            <span>ICS/OT only</span>
          </label>
          {difficulties.length > 0 && (
          <label>
              <span>Difficulty</span>
              <select name="difficulty" defaultValue={filters.difficulty ?? ""}>
                <option value="">Any</option>
                {difficulties.map((d) => (
                  <option key={d}>{d}</option>
                ))}
              </select>
            </label>
          )}
          {oses.length > 0 && (
          <label>
              <span>OS</span>
              <select name="os" defaultValue={filters.os ?? ""}>
                <option value="">Any</option>
                {oses.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </label>
          )}
          {tags.length > 0 && (
          <label>
              <span>Tag</span>
              <select name="tag" defaultValue={filters.tag ?? ""}>
                <option value="">Any</option>
                {tags.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </label>
          )}
          <div className="filter-actions">
            <button type="submit">Apply</button>
            {active && <Link href={action}>Clear</Link>}
          </div>
        </form>
        )}

        {DEV && scoped.some((w) => !w.published) && (
          <p className="dev-only-note">dev only: posts marked unpublished are not built in production</p>
        )}

        {results.length > 0 ? (
          <WriteupList items={results} showSection={!section} />
        ) : (
          <p className="empty">
            {scoped.length === 0
              ? "No write-ups published here yet."
              : "Nothing matches these filters."}{" "}
            {active && <Link href={action}>Clear filters</Link>}
          </p>
        )}
      </Panel>
    </div>
  );
}
