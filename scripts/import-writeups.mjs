#!/usr/bin/env node
/*
 * One-off import of write-ups from a local clone of Meraj1312/Write-Ups into
 * content/writeups/<section>/<slug>/index.md.
 *
 *   node scripts/import-writeups.mjs --src /tmp/Write-Ups [--csv writeups-metadata.csv] [--write]
 *   node scripts/import-writeups.mjs --update [--write]
 *
 * --update re-applies the CSV to posts already in content/writeups: it sets
 * published, os and difficulty in the frontmatter and leaves the body
 * byte-for-byte as it is. Rows are matched by source_file (Write-Ups/<name>
 * or a content/writeups/... path). See applyCsvToExisting() below.
 *
 * Without --write it only prints what it would do (dry run).
 *
 * Rules:
 *   - The markdown BODY is copied byte-for-byte. Only frontmatter is added.
 *   - Frontmatter values come only from the CSV (columns the owner filled in).
 *     Blank CSV cells are left out: nothing is guessed.
 *   - `title` is the file's first "# " heading if present, else the file name.
 *   - `published` is true only when the CSV `retired_status` cell starts with
 *     "confirmed". Everything else is imported as published: false.
 *   - Rows with no `section` are imported into content/writeups/_unsorted/,
 *     which the site ignores, and listed at the end.
 *   - Images referenced with relative paths are copied to
 *     public/writeup-assets/<section>/<slug>/ keeping the same relative path,
 *     so the body does not change. The renderer rewrites the URL.
 *   - Existing destination files are never overwritten.
 *
 * Defaults used only where the CSV cell is blank (each one is printed, and
 * marked with a YAML comment in the file so it can be checked):
 *   - section/platform from the repo layout: a top-level .md is a Hack The
 *     Box machine, a folder is a TryHackMe room.
 *   - os/difficulty from the write-up's own header lines (e.g. "**OS:** Linux"
 *     in the first 30 lines). Nmap "Service Info: OS:" lines are never used.
 *   - title: the first H1 with a "HTB:" / "TryHackMe -" style prefix removed.
 */

import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync, copyFileSync } from "node:fs";
import { basename, dirname, extname, join, normalize, relative, resolve } from "node:path";

const args = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : fallback;
};
const SRC = opt("--src");
const CSV = opt("--csv", "writeups-metadata.csv");
const WRITE = args.includes("--write");
const UPDATE = args.includes("--update");
const ROOT = process.cwd();

if (!UPDATE && (!SRC || !existsSync(SRC))) {
  console.error("Usage: node scripts/import-writeups.mjs --src <path to Write-Ups clone> [--csv file] [--write]");
  process.exit(1);
}

const SECTION_DIRS = { machine: "machines", challenge: "challenges", sherlock: "sherlocks", thm: "tryhackme" };

/* ---------- minimal RFC 4180 CSV parser ---------- */
function parseCsv(text) {
  const rows = [];
  let row = [], field = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field); rows.push(row); row = []; field = "";
    } else field += c;
  }
  if (field || row.length) { row.push(field); rows.push(row); }
  const [header, ...body] = rows.filter((r) => r.some((x) => x.trim()));
  return body.map((r) => Object.fromEntries(header.map((h, i) => [h.split(" ")[0], (r[i] ?? "").trim()])));
}

const rows = existsSync(CSV) ? parseCsv(readFileSync(CSV, "utf8")) : [];
const byKey = new Map();
for (const r of rows) {
  const m = /^Write-Ups\/([^/]+?)(?:\.md|\/.*)?$/.exec(r.source_file ?? "");
  if (m) byKey.set(m[1].toLowerCase(), r);
}

const yamlStr = (s) => JSON.stringify(String(s)); // JSON strings are valid YAML

/* ---------- --update: re-apply the CSV to existing posts ---------- */
// Dates that were the import date, not when the post was written. They are
// moved to `import_date`, which the site never shows (it also hides a body
// "**Date:** <same value>" line at render time; the file is not changed).
const IMPORT_DATES = new Set(["2026-09-08"]);

function rowPath(r) {
  const src = r.source_file ?? "";
  const m = /^Write-Ups\/([^/]+?)(\.md|\/.*)$/.exec(src);
  if (m) return join(ROOT, "content", "writeups", m[2] === ".md" ? "machines" : "tryhackme", m[1].toLowerCase(), "index.md");
  if (src.startsWith("content/writeups/")) return join(ROOT, src);
  return null; // image-only rows
}

function setKey(fmLines, key, value) {
  const line = `${key}: ${typeof value === "boolean" ? value : yamlStr(value)}`;
  const i = fmLines.findIndex((l) => l.startsWith(`${key}:`));
  if (i >= 0) fmLines[i] = line;
  else fmLines.splice(Math.max(1, fmLines.findIndex((l) => l.startsWith("published:")) + 1), 0, line);
}

function applyCsvToExisting() {
  let published = 0;
  let total = 0;
  for (const r of rows) {
    const file = rowPath(r);
    if (!file) continue;
    if (!existsSync(file)) {
      console.warn(`! ${r.source_file}: ${relative(ROOT, file)} not found`);
      continue;
    }
    const raw = readFileSync(file, "utf8");
    const end = raw.indexOf("\n---", 3);
    const after = raw.indexOf("\n", end + 4) + 1;
    const head = raw.slice(raw.indexOf("\n") + 1, end);
    const body = raw.slice(after); // untouched
    const fmLines = head.split("\n");
    const isPub = /^confirmed/i.test(r.retired_status ?? "");
    setKey(fmLines, "published", isPub);
    if (r.os) setKey(fmLines, "os", r.os);
    if (r.difficulty) setKey(fmLines, "difficulty", r.difficulty);
    // date_started/date_completed equal to an import date -> import_date
    for (const k of ["date_started", "date_completed", "date"]) {
      const i = fmLines.findIndex((l) => l.startsWith(`${k}:`));
      const v = i >= 0 ? fmLines[i].slice(k.length + 1).trim().replace(/^"|"$/g, "") : "";
      if (IMPORT_DATES.has(v)) {
        fmLines.splice(i, 1);
        setKey(fmLines, "import_date", v);
      }
    }
    // The YAML note lists values that were not from the CSV; drop the ones the CSV now has.
    const ni = fmLines.findIndex((l) => l.startsWith("# Not from the CSV, check: "));
    if (ni >= 0) {
      const left = fmLines[ni]
        .slice("# Not from the CSV, check: ".length)
        .split("; ")
        .filter((n) => !(r.os && n.startsWith("os=")) && !(r.difficulty && n.startsWith("difficulty=")));
      if (left.length) fmLines[ni] = `# Not from the CSV, check: ${left.join("; ")}`;
      else fmLines.splice(ni, 1);
    }
    const next = `---\n${fmLines.join("\n")}\n---\n` + body;
    total++;
    if (isPub) published++;
    if (next !== raw) {
      console.log(`${relative(ROOT, file)}${isPub ? "" : "  (published: false)"}`);
      if (WRITE) writeFileSync(file, next);
    }
  }
  console.log(`\n${published} of ${total} CSV posts published${WRITE ? "" : " (dry run: nothing written)"}.`);
}

if (UPDATE) {
  applyCsvToExisting();
  process.exit(0);
}

/* ---------- frontmatter helpers ---------- */
function splitFrontmatter(text) {
  if (!text.startsWith("---\n") && !text.startsWith("---\r\n")) return { fm: "", body: text };
  const end = text.indexOf("\n---", 3);
  if (end < 0) return { fm: "", body: text };
  const after = text.indexOf("\n", end + 4);
  return { fm: text.slice(text.indexOf("\n") + 1, end), body: after < 0 ? "" : text.slice(after + 1) };
}


function buildFrontmatter(meta, existingFm) {
  const lines = [];
  for (const [k, v] of Object.entries(meta)) {
    if (v === undefined || v === "" || (Array.isArray(v) && !v.length)) continue;
    if (Array.isArray(v)) lines.push(`${k}: [${v.map(yamlStr).join(", ")}]`);
    else if (typeof v === "boolean") lines.push(`${k}: ${v}`);
    else lines.push(`${k}: ${yamlStr(v)}`);
  }
  // Keep any frontmatter the file already had, below ours, unchanged.
  // Keys we set take precedence; duplicated keys from the old block are dropped.
  const ours = new Set(Object.keys(meta).filter((k) => meta[k] !== undefined && meta[k] !== ""));
  const kept = existingFm
    .split("\n")
    .filter((l, i, all) => {
      const key = /^([A-Za-z_][\w-]*):/.exec(l)?.[1];
      if (key) return !ours.has(key);
      // continuation line (list item / indented): keep if its parent key was kept
      for (let j = i - 1; j >= 0; j--) {
        const pk = /^([A-Za-z_][\w-]*):/.exec(all[j])?.[1];
        if (pk) return !ours.has(pk);
      }
      return true;
    });
  return `---\n${[...lines, ...kept].join("\n").trim()}\n---\n`;
}

/* ---------- find sources ---------- */
function findPosts() {
  const posts = [];
  for (const name of readdirSync(SRC)) {
    if (name.startsWith(".")) continue;
    const p = join(SRC, name);
    const st = statSync(p);
    if (st.isFile() && extname(name).toLowerCase() === ".md" && !/^readme\.md$/i.test(name)) {
      posts.push({ key: basename(name, extname(name)).toLowerCase(), file: p, baseDir: SRC });
    } else if (st.isDirectory()) {
      const mds = readdirSync(p).filter((f) => extname(f).toLowerCase() === ".md");
      const main =
        mds.find((f) => basename(f, ".md").toLowerCase() === name.toLowerCase()) ??
        mds.find((f) => /^readme\.md$/i.test(f)) ??
        (mds.length === 1 ? mds[0] : undefined);
      if (main) posts.push({ key: name.toLowerCase(), file: join(p, main), baseDir: p });
      else console.warn(`! ${name}/: could not pick a main .md (found: ${mds.join(", ") || "none"}). Skipped.`);
    }
  }
  return posts;
}

const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const report = { imported: [], unsorted: [], skippedExisting: [], missingImages: [], derived: [] };

function normOs(raw) {
  const s = raw.toLowerCase();
  if (s.includes("windows")) return "Windows";
  if (/linux|ubuntu|debian|centos/.test(s)) return "Linux";
  if (s.includes("freebsd")) return "FreeBSD";
  return raw.trim();
}
const DIFFS = ["very easy", "easy", "medium", "hard", "insane"];

/** Header facts the author wrote at the top of the post. Returns {os, difficulty} with line numbers (1-based, body). */
function headerFacts(body) {
  const lines = body.split("\n").slice(0, 30);
  const out = {};
  lines.forEach((l, i) => {
    if (/service info/i.test(l)) return;
    const os = /(?:^|[\s*|-])(?:\*\*)?(?:OS|Operating System)(?:\*\*)?\s*:\s*(?:\*\*)?\s*([A-Za-z][^*|\n]*)/.exec(l);
    if (os && !out.os) out.os = { value: normOs(os[1]), raw: os[1].trim(), line: i + 1 };
    const d = /(?:\*\*)?Difficulty(?:\*\*)?\s*:\s*(?:\*\*)?\s*([A-Za-z][A-Za-z ]*)/i.exec(l);
    if (d && !out.difficulty) {
      const v = d[1].trim().toLowerCase();
      const hit = DIFFS.find((x) => v.startsWith(x));
      if (hit) out.difficulty = { value: hit.replace(/\b\w/g, (c) => c.toUpperCase()), line: i + 1 };
    }
  });
  return out;
}
const stripPrefix = (t) =>
  t
    .replace(/^(HackTheBox|Hack The Box|HTB|THM|TryHackMe)( Write-?up)?\s*[:—–|-]\s*/i, "")
    .replace(/\s*[—–-]\s*(TryHackMe\b.*|Full Kill Chain Write-?Up|Write-?up)\s*$/i, "")
    .trim();

for (const post of findPosts()) {
  const raw = readFileSync(post.file, "utf8");
  const { fm, body } = splitFrontmatter(raw);
  const row = byKey.get(post.key) ?? {};
  const fromLayout = post.baseDir === SRC ? { section: "machine", platform: "Hack The Box" } : { section: "thm", platform: "TryHackMe" };
  const section = (row.section || fromLayout.section).toLowerCase();
  const facts = headerFacts(body);
  const notes = [];
  if (!row.section) notes.push(`section=${fromLayout.section} (repo layout)`);
  if (!row.platform) notes.push(`platform=${fromLayout.platform} (repo layout)`);
  if (!row.os && facts.os) notes.push(`os=${facts.os.value} (header line ${facts.os.line}: "${facts.os.raw}")`);
  if (!row.difficulty && facts.difficulty) notes.push(`difficulty=${facts.difficulty.value} (header line ${facts.difficulty.line})`);
  const sectionDir = SECTION_DIRS[section] ?? "_unsorted";
  const slug = slugify(post.key);
  const h1 = /^#\s+(.+?)\s*#*\s*$/m.exec(body)?.[1];

  const meta = {
    title: h1 ? stripPrefix(h1) : post.key,
    section: SECTION_DIRS[section] ? section : undefined,
    published: /^confirmed/i.test(row.retired_status ?? "") ? true : false,
    platform: row.platform || fromLayout.platform,
    os: row.os || facts.os?.value,
    difficulty: row.difficulty || facts.difficulty?.value,
    date: row.date || undefined,
    summary: row.summary || undefined,
    tags: row.tags ? row.tags.split(/[;,]/).map((t) => t.trim()).filter(Boolean) : undefined,
  };

  const destDir = join(ROOT, "content", "writeups", sectionDir, slug);
  const dest = join(destDir, "index.md");
  if (existsSync(dest)) {
    report.skippedExisting.push(relative(ROOT, dest));
    continue;
  }

  // Relative images in markdown or HTML.
  const assets = new Set();
  for (const m of body.matchAll(/!\[[^\]]*\]\(\s*<?((?:[^()\s>]|\([^()\s]*\))+)>?(?:\s+"[^"]*")?\s*\)|<img[^>]+src=["']([^"']+)["']/g)) {
    const ref = decodeURI(m[1] ?? m[2]);
    if (/^(https?:|data:|\/)/i.test(ref)) continue;
    assets.add(ref);
  }

  if (WRITE) {
    mkdirSync(destDir, { recursive: true });
    const fmText = buildFrontmatter(meta, fm).replace(/\n---\n$/, notes.length ? `\n# Not from the CSV, check: ${notes.join("; ")}\n---\n` : "\n---\n");
    writeFileSync(dest, fmText + body);
  }
  for (const ref of assets) {
    const from = resolve(post.baseDir, ref);
    if (!from.startsWith(resolve(SRC)) || !existsSync(from)) {
      report.missingImages.push(`${relative(SRC, post.file)} -> ${ref}`);
      continue;
    }
    const to = join(ROOT, "public", "writeup-assets", sectionDir, slug, normalize(ref));
    if (WRITE) {
      mkdirSync(dirname(to), { recursive: true });
      if (!existsSync(to)) copyFileSync(from, to);
    }
  }
  if (notes.length) report.derived.push(`${relative(SRC, post.file)}: ${notes.join("; ")}`);
  (sectionDir === "_unsorted" ? report.unsorted : report.imported).push(
    `${relative(SRC, post.file)} -> ${relative(ROOT, dest)}${meta.published ? "" : "  (published: false)"}${assets.size ? `  [${assets.size} image(s)]` : ""}`,
  );
}

console.log(`${WRITE ? "IMPORTED" : "DRY RUN: would import"} ${report.imported.length} post(s):`);
report.imported.forEach((l) => console.log("  " + l));
if (report.unsorted.length) {
  console.log(`\n${report.unsorted.length} post(s) have no section in the CSV, so they go to content/writeups/_unsorted/ (not shown on the site):`);
  report.unsorted.forEach((l) => console.log("  " + l));
}
if (report.skippedExisting.length) {
  console.log(`\nSkipped ${report.skippedExisting.length} (destination exists, not overwritten):`);
  report.skippedExisting.forEach((l) => console.log("  " + l));
}
if (report.missingImages.length) {
  console.log(`\nImages referenced but not found in the clone (${report.missingImages.length}):`);
  report.missingImages.forEach((l) => console.log("  " + l));
}
if (report.derived.length) {
  console.log(`\nValues not from the CSV (${report.derived.length} post(s)); please check:`);
  report.derived.forEach((l) => console.log("  " + l));
}
if (!WRITE) console.log("\nRe-run with --write to apply.");
