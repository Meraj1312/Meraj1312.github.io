#!/usr/bin/env node
/*
 * One-off import of write-ups from a local clone of Meraj1312/Write-Ups into
 * content/writeups/<section>/<slug>/index.md.
 *
 *   node scripts/import-writeups.mjs --src /tmp/Write-Ups [--csv writeups-metadata.csv] [--write]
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
const ROOT = process.cwd();

if (!SRC || !existsSync(SRC)) {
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

/* ---------- frontmatter helpers ---------- */
function splitFrontmatter(text) {
  if (!text.startsWith("---\n") && !text.startsWith("---\r\n")) return { fm: "", body: text };
  const end = text.indexOf("\n---", 3);
  if (end < 0) return { fm: "", body: text };
  const after = text.indexOf("\n", end + 4);
  return { fm: text.slice(text.indexOf("\n") + 1, end), body: after < 0 ? "" : text.slice(after + 1) };
}

const yamlStr = (s) => JSON.stringify(String(s)); // JSON strings are valid YAML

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

const report = { imported: [], unsorted: [], skippedExisting: [], missingImages: [] };

for (const post of findPosts()) {
  const raw = readFileSync(post.file, "utf8");
  const { fm, body } = splitFrontmatter(raw);
  const row = byKey.get(post.key) ?? {};
  const section = (row.section || "").toLowerCase();
  const sectionDir = SECTION_DIRS[section] ?? "_unsorted";
  const slug = slugify(post.key);
  const h1 = /^#\s+(.+?)\s*#*\s*$/m.exec(body)?.[1];

  const meta = {
    title: h1 ?? post.key,
    section: SECTION_DIRS[section] ? section : undefined,
    published: /^confirmed/i.test(row.retired_status ?? "") ? true : false,
    platform: row.platform || undefined,
    os: row.os || undefined,
    difficulty: row.difficulty || undefined,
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
  for (const m of body.matchAll(/!\[[^\]]*\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)|<img[^>]+src=["']([^"']+)["']/g)) {
    const ref = decodeURI(m[1] ?? m[2]);
    if (/^(https?:|data:|\/)/i.test(ref)) continue;
    assets.add(ref);
  }

  if (WRITE) {
    mkdirSync(destDir, { recursive: true });
    writeFileSync(dest, buildFrontmatter(meta, fm) + body);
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
if (!WRITE) console.log("\nRe-run with --write to apply.");
