import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";
import { DEV, FIXTURE_PUBLISHED } from "./env";

/*
 * Write-ups live in content/writeups/<section-dir>/<slug>/index.md.
 * Frontmatter is the only source of metadata. A missing field is left
 * undefined and is not displayed. There are deliberately no fallbacks.
 */

export const SECTIONS = {
  machine: { dir: "machines", label: "Machines", singular: "Machine" },
  challenge: { dir: "challenges", label: "Challenges", singular: "Challenge" },
  sherlock: { dir: "sherlocks", label: "Sherlocks", singular: "Sherlock" },
  thm: { dir: "tryhackme", label: "TryHackMe", singular: "TryHackMe room" },
} as const;

export type SectionKey = keyof typeof SECTIONS;
export type SectionDir = (typeof SECTIONS)[SectionKey]["dir"];

const DIFFICULTIES: Record<string, string> = {
  very_easy: "Very Easy",
  "very easy": "Very Easy",
  easy: "Easy",
  medium: "Medium",
  hard: "Hard",
  insane: "Insane",
};

export interface WriteupMeta {
  slug: string;
  section: SectionKey;
  sectionDir: SectionDir;
  href: string;
  title: string;
  platform?: string;
  os?: string;
  difficulty?: string;
  /** ISO date (YYYY-MM-DD) or undefined. */
  date?: string;
  /** Import date (frontmatter import_date). Never shown; used to hide a matching body date line. */
  importDate?: string;
  summary?: string;
  tags: string[];
  published: boolean;
  readingMinutes: number;
}

export interface Writeup extends WriteupMeta {
  body: string;
}

const ROOT = join(process.cwd(), "content", "writeups");

function str(v: unknown): string | undefined {
  if (v instanceof Date) return v.toISOString().slice(0, 10);
  if (typeof v !== "string" && typeof v !== "number") return undefined;
  const s = String(v).trim();
  return s.length ? s : undefined;
}

function sectionFromDir(dir: string): SectionKey | undefined {
  return (Object.keys(SECTIONS) as SectionKey[]).find(
    (k) => SECTIONS[k].dir === dir,
  );
}

/** Display form of a tag: lowercase, underscores and spaces become hyphens. */
export function normaliseTag(tag: string): string {
  return tag.trim().toLowerCase().replace(/[\s_]+/g, "-");
}

/** Tags that mark a post as ICS/OT. */
const ICS_TAGS = new Set(["ics", "ot", "scada", "ot-security"]);
export function domainOf(meta: Pick<WriteupMeta, "tags">): "ot" | "it" {
  return isIcs(meta) ? "ot" : "it";
}

export function isIcs(meta: Pick<WriteupMeta, "tags">): boolean {
  return meta.tags.some((t) => ICS_TAGS.has(t));
}

function readOne(sectionDir: string, slug: string): Writeup | null {
  const section = sectionFromDir(sectionDir);
  const file = join(ROOT, sectionDir, slug, "index.md");
  if (!section || !existsSync(file)) return null;

  const { data, content } = matter(readFileSync(file, "utf8"));

  // The frontmatter section must agree with the folder, so a misfiled post
  // shows up as an error instead of silently appearing in the wrong list.
  if (data.section && data.section !== section) {
    throw new Error(
      `${file}: frontmatter section "${data.section}" does not match folder "${sectionDir}"`,
    );
  }

  const rawDifficulty = str(data.difficulty)?.toLowerCase();
  const words = content.split(/\s+/).filter(Boolean).length;

  return {
    slug,
    section,
    sectionDir: SECTIONS[section].dir,
    href: `/writeups/${SECTIONS[section].dir}/${slug}`,
    title: str(data.title) ?? slug,
    platform: str(data.platform),
    os: str(data.os),
    difficulty: rawDifficulty ? (DIFFICULTIES[rawDifficulty] ?? str(data.difficulty)) : undefined,
    // Only an explicit `date` is shown. The older date_started/date_completed
    // fields are ignored: several look like bulk-import dates (see the audit notes, C5, in ~/portfolio-notes/).
    date: str(data.date),
    importDate: str(data.import_date),
    summary: str(data.summary),
    tags: Array.isArray(data.tags) ? data.tags.map((t) => normaliseTag(String(t))) : [],
    published: data.published === true || FIXTURE_PUBLISHED,
    readingMinutes: Math.max(1, Math.round(words / 220)),
    body: content,
  };
}

/** Unpublished posts are visible in `next dev` only. */
export const SHOW_UNPUBLISHED = DEV;

function visible(w: WriteupMeta) {
  return w.published || SHOW_UNPUBLISHED;
}

function byDateThenTitle(a: WriteupMeta, b: WriteupMeta) {
  if (a.date && b.date) return b.date.localeCompare(a.date) || a.title.localeCompare(b.title);
  if (a.date) return -1;
  if (b.date) return 1;
  return a.title.localeCompare(b.title);
}

let cache: Writeup[] | null = null;

function loadAll(): Writeup[] {
  if (cache && process.env.NODE_ENV === "production") return cache;
  const all: Writeup[] = [];
  if (!existsSync(ROOT)) return all;
  for (const dir of readdirSync(ROOT)) {
    if (!sectionFromDir(dir)) continue;
    for (const slug of readdirSync(join(ROOT, dir))) {
      const w = readOne(dir, slug);
      if (w) all.push(w);
    }
  }
  cache = all.sort(byDateThenTitle);
  return cache;
}

function stripBody({ body: _body, ...meta }: Writeup): WriteupMeta {
  return meta;
}

export function getWriteups(section?: SectionKey): WriteupMeta[] {
  return loadAll()
    .filter(visible)
    .filter((w) => !section || w.section === section)
    .map(stripBody);
}

export function getWriteup(sectionDir: string, slug: string): Writeup | null {
  const w = loadAll().find((x) => x.sectionDir === sectionDir && x.slug === slug);
  return w && visible(w) ? w : null;
}

export function getAdjacent(w: WriteupMeta): { prev?: WriteupMeta; next?: WriteupMeta } {
  const list = getWriteups(w.section);
  const i = list.findIndex((x) => x.slug === w.slug);
  // List is newest first: "previous" is the older post, "next" the newer one.
  return { prev: list[i + 1], next: list[i - 1] };
}

export function countPublished(): { published: number; total: number } {
  const all = loadAll();
  return { published: all.filter((w) => w.published).length, total: all.length };
}

export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** Published posts only, in every environment. Used by the home page. */
export function getPublishedWriteups(): WriteupMeta[] {
  return loadAll().filter((w) => w.published).map(stripBody);
}

/** Unpublished posts, for dev-only placeholders. */
export function getUnpublishedWriteups(): WriteupMeta[] {
  return loadAll().filter((w) => !w.published).map(stripBody);
}

export function isPublished(sectionDir: string, slug: string): boolean {
  return loadAll().some((w) => w.sectionDir === sectionDir && w.slug === slug && w.published);
}

export function sectionFromDirName(dir: string): SectionKey | undefined {
  return sectionFromDir(dir);
}

/** Tags with counts across visible posts, most used first. */
export function getTags(): { tag: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const w of getWriteups()) for (const t of w.tags) counts.set(t, (counts.get(t) ?? 0) + 1);
  return [...counts].map(([tag, count]) => ({ tag, count })).sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}
