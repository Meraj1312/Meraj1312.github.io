# Redesign changelog

Running log of what changed and why. Newest first.

## 2026-12-09 — Phase 2, part 1 (shell, write-up page, home, import script)

### On `main`
- `9b56384` Move shadcn to devDependencies, bump to 4.24.1. This was your pending change, committed on its own as asked. Not pushed.

### On `redesign` (uncommitted, awaiting your review)

**Dependencies.** Context7 was unreachable (`fetch failed`), so compatibility was checked against npm registry metadata instead.
| Package | Version | Compatibility evidence |
|---|---|---|
| gray-matter | 4.0.3 | Plain Node library, no peer deps; runs only at build. |
| shiki | 4.6.1 | No peer deps; `engines.node >= 20` (local Node 24; Vercel default 22+). |
| rehype-pretty-code | 0.14.6 | Peer `shiki ^1‖^2‖^3‖^4`; uses unified 11, the same major as react-markdown 10. It runs through react-markdown's `MarkdownAsync` in Server Components. |
| eslint (dev) | 9.39.5 | **Not 10.x**: eslint-plugin-react, -import and -jsx-a11y (pulled in by eslint-config-next) only declare support up to ESLint 9. |
| eslint-config-next (dev) | 16.2.6 | Pinned to match `next` 16.2.6. Peer `eslint >=9`, `typescript >=4.8.4 <6.1`. |
| @vercel/analytics | 1.6.1 (kept) | Peer `react ^18‖^19`, `next >=13`. |

npm reported a blocked install script for `sharp` (an optional Next image dependency). The site doesn't use Next's image optimizer, so this is harmless.

**Content moved to the new layout.**
- The 12 ICS posts went from `content/ics-challenges/<Name>/<Name>.md` to `content/writeups/<section>/<slug>/index.md` via `git mv`, so history follows them.
- Three frontmatter lines were added to each: `title` (from its own H1), `section` (per your decision) and `published: false`. Bodies verified byte-identical.
- Placement:
  - Breach → `machines/breach`
  - Knock Knock? → `sherlocks/knock-knock`
  - the other 10 → `challenges/<slug>`

**New files**
- `lib/content.ts`: frontmatter loader.
  - No fallbacks: a blank field stays blank.
  - Unpublished posts appear only in `next dev`.
  - The old `date_started`/`date_completed` fields are ignored; only a `date` field is shown.
  - Throws if a post's frontmatter section disagrees with its folder.
- `lib/markdown-plugins.ts`: hand-written unified plugins (no dependencies):
  - Obsidian callouts become asides.
  - Code blocks get a filename/language label.
  - h2/h3 are collected for the TOC, using the same IDs `rehype-slug` assigns. This fixes audit B4.
  - The body's duplicate `# Title` is dropped at render time. This fixes B15; the file is untouched.
- `components/writeup/prose.tsx`: renders on the server through react-markdown's `MarkdownAsync`, with Shiki highlighting at build time.
  - Tables get a horizontal scroll wrapper.
  - Images are lazy-loaded.
  - Only external links open a new tab (B7).
  - Relative image paths are mapped to `/writeup-assets/...`.
- `components/writeup/copy-button.tsx`: the only client component per code block.
- `components/writeup/toc.tsx`: numbered TOC with a sticky right rail at ≥1200px and a collapsible block above the text below that; it highlights the current section.
- `app/writeups/[section]/[slug]/page.tsx`: the write-up page.
  - Breadcrumb, metadata row (only fields that exist), linked tags.
  - Previous/next within the section.
  - Per-page title, description and canonical URL.
  - Unpublished posts get `noindex`.
- `components/site/*`:
  - header: three text links and a theme toggle, so no hamburger menu is needed (B1)
  - footer
  - theme toggle: an inline pre-paint script, so the page doesn't flash the wrong theme
  - `Todo` marker: visible in dev only, never shipped
- `content/profile.ts`, `content/projects.ts`, `content/skills.ts`: hold only facts you supplied. Unknowns are `null`, which renders as TODO. Every skill points at evidence.
- `scripts/import-writeups.mjs`: one-off importer from the Write-Ups clone. Tested on fake data:
  - bodies byte-identical
  - no overwrites
  - frontmatter only from CSV cells
  - `published: true` only for rows marked "confirmed"
- `eslint.config.mjs`: flat config (core-web-vitals + typescript), so `npm run lint` can run (B34).
- `lib/site.ts`: the `SITE_URL` constant.

**Rewritten**
- `app/globals.css`, replaced entirely:
  - tokens for light and dark, contrast documented
  - type, layout shell and prose styles
  - code, table, callout and TOC styles
  - `prefers-reduced-motion` support
  - no gradients for decoration, glow, blur or animation
- `app/layout.tsx`:
  - IBM Plex Sans, IBM Plex Mono and Source Serif 4 via `next/font`
  - one `<main>`, a skip link, and real `metadataBase`, title and description
  - removed: the background grid, scanlines and `CyberNav`
- `app/page.tsx`, new home page: intro, experience, selected projects, recent write-ups, what I work with, certifications, contact. No terminal, availability pill, stats, tag cloud or video.

**Docs**
- `DIRECTION.md`: OT-first positioning, two alternative titles, the project order you set, the new contact line.
- `writeups-metadata.csv`: ICS paths updated to the new locations. New column `summary_DRAFT` with 12 draft summaries, clearly marked as drafts; your `summary` column is untouched.

**Not done yet (after the checkpoint):** the `/writeups` indexes and filters, tag pages, `/projects`, redirects, sitemap/robots/OG/favicon, removal of the old routes and components, and Phase 3/4.

## Phase 2, part 2: console direction (2026-12-09)

Decision: Prototype A (operator console) for home and index pages; C's single column for write-up pages, in A's palette; B dropped, its 0x64 frame kept as a panel.

- Removed the Experience section and its entry everywhere (profile.ts, home, prototypes, docs).
- New tokens: ISA-101 style grey console. Light and dark text colours, plus syntax colours, checked at >= 4.5:1 on canvas, panel and well. Dark is a dark HMI: panels lighter than the canvas, wells darker.
- Header: title bar plus tabs that link to real routes (/, /writeups, /projects, /contact). They're plain links, so they work without JS. The "Open to roles" badge was removed; Contact now has a plain sentence with a small round lamp.
- Home: two weights only. Operator note and Process view are filled and framed; the other panels are a rule and a label.
- Home links only to published write-ups. Panels and entries whose source write-up is unpublished render in `next dev` only, marked "dev only", and are omitted from production.
- `content/artifacts.ts`: Factory architecture, Factory coil map and the Sneak peek 0x64 frame, each with source line numbers.
- `lib/env.ts`: `DEV` flag; `PREVIEW_PRODUCTION=1 npm run dev` previews what production hides.
- Added the /contact route. The write-up article sits on a panel-coloured sheet.
- Prototypes kept in /prototypes with `noindex`, not linked.

## Phase 2, part 3: production-preview fixes and index pages (2026-12-09)

- Title is now "OT/ICS security · defensive focus, offensive insight" (profile.ts, DIRECTION.md, metadata, OG image).
- Operator note: when the Process view is hidden it spans the row, with the text kept at 62ch and an "at a glance" column (Focus, Protocols, Practice) on the right. When the Process view is shown, the glance column is dropped.
- Featured projects with no description are hidden in production (PayloadForge for now). The same rule applies on /projects.
- "What I work with": groups with no items are not rendered (Detection). Rows use the same rule-and-padding rhythm as the other lists, and the panel spans the full row when the write-ups list is absent.
- Removed the contact lamp. The footer is now just the name and year.
- Removed the site-wide canonical in layout.tsx, which made every page canonical to "/"; each page now sets its own.
- New routes: /writeups, /writeups/<section> (GET-form filters: ICS/OT, difficulty, OS, tag, all kept in the URL, no JS needed; empty selects are hidden; tags that repeat the platform or section are not offered), /writeups/tags/<tag>, /projects.
- next.config.mjs: permanent redirects from the old /repos/* and /app/repos URLs. The 12 ICS paths map to their new posts; /favicon.ico points to /icon.svg.
- sitemap.ts (published posts only), robots.ts, opengraph-image and twitter-image (next/og, built at build time), app/icon.svg.
- Panel takes `level={1}` when it is the page's main heading.

## Phase 2, part 4: data files and palette candidates (2026-12-09)

- `content/skills.ts` and `content/projects.ts` are the only places skill and project names live. Helpers are in `lib/skills.ts` and `lib/projects.ts`. Readers: app/page.tsx, app/projects/page.tsx, app/layout.tsx (meta description), app/opengraph-image.tsx, app/twitter-image.tsx.
- DNP3 added as `learning` (GRFICSv3 lab); it renders as "DNP3 (learning)" everywhere. Empty skill groups (Linux, Detection) are hidden.
- Projects gain `draft`. GRFICSv3, AlertStack, the web pentesting lab and the CPTS cheatsheet are drafts until their descriptions exist. PayloadForge has its description and repo.
- Operator note side block: Protocols and Tools (both from skills.ts) plus Practice; the redundant Focus line is gone.
- LINUX-EVIDENCE.md: keyword evidence for a future Linux group, from the Write-Ups clone. For review; not live.
- TEMPORARY: three palette candidates in globals.css, previewed with `?palette=a|b|c` (switch in the theme script). Remove the losers once one is picked.

## Phase 2, part 5: colour round 2 (2026-12-09)

- Removed palette candidates A/B/C and the `?palette` switch.
- New tokens. A neutral grey base; colour is used only for meaning:
  - OT = teal (LadderLogic primary button, AlertStack Zeek box, Grafana risk pie)
  - IT = violet (AlertStack Kali client, Grafana bars)
  - learning = gold (Conpot/Grafana, LadderLogic feedback banner)
  - alarm = coral (AlertStack Suricata box)
  - neutral links = steel blue (Grafana stat panel)
- Light (white panels on a cool grey page) and mid-tone graphite dark (page #2d3136, panels #363b41). All text >= 4.5:1 on page, panel, well and its tint.
- `.domain-ot` / `.domain-it` scope `--link` to the domain hue. Used on project tags and rows, write-up rows and the write-up sheet, skill groups, and the ICS/OT filter toggle.
- Status markers: done = filled dot in the group hue; learning = hollow gold ring plus "(learning)". There's a key under "What I work with".
- Process view: PLC-1 is drawn in the alarm colour with "Status: Halt" (Factory write-up, line 73). The serial link is a double rule instead of dashed.
- Removed uppercase tracked micro-labels (headings are now sentence case), dashed outlines (dev markers are now a solid gold edge) and amber.
- `FIXTURE_PUBLISHED=1` (dev only) renders every post as published, for review screenshots. It's ignored in production.

## Part 6: light default, neutral links, artifacts moved, AlertStack OT page

- Light is the default theme. Graphite dark is the second theme, built from the same hues.
- Domain signals are now just the left bar and the OT/IT badge. Links use one neutral underlined colour.
- "What I work with" has no per-skill dots. Group labels carry the domain colour. Learning items get a gold ring plus "(learning)", and the key uses the same markers.
- Point list moved to the Factory write-up and the 0x64 frame to Sneak peek, rendered as figures above the body. The markdown is unchanged. Process view stays on home.
- Captions and labels are at least 13px (0.8125rem).
- Contact line rewritten. "entry-level" removed from copy.
- New /projects/alertstack-ot page: the architecture rebuilt in HTML/CSS in the site palette, plus the Grafana screenshot.
- Favicon, OG/Twitter images and themeColor updated to the light palette.
- Write-up titles cleaned of "Writeup" and "HTB:" noise in frontmatter. The H1 is dropped only when it equals the title once that noise is removed.
- Evidence lists EVIDENCE-LINUX.md and EVIDENCE-AD-WINDOWS.md are for approval only.
- `NEXT_DIST_DIR` lets a production-preview dev server and a build run next to the dev server.

## Part 7: publishing, evidence, cleanup (2026-12-09)

- The owner confirmed retired status for every post except Factory, which is still active. 61 of 62 published. Factory is dev only.
- CSV filled with OS and difficulty from the write-ups' headers or the old site values. Anubis, APT and Brainfuck are Insane. `import --update` re-applies the CSV. Bodies are verified byte-identical.
- The 2026-09-08 import date moved to `import_date` and is hidden on the page.
- Flag values are masked at render time (4 masked). Hashes and credentials are left as written.
- Evidence lists approved after a manual line check. The Linux group is visible. Dropped hits are listed with reasons.
- Home: AlertStack OT diagram and a Modbus function-code panel replace Process view. OT sentence (version 1) is in. OT write-ups are listed first.
- Project pages for AlertStack OT and LadderLogicLearningLab, with all screenshots. GRFICSv3 moved to a "Currently learning" strip. Web pentesting lab removed.
- Old GitHub-backed code deleted. Knowledge is noindex and dynamic. The build makes 0 GitHub requests.
- Redirects for old Write-Ups URLs. GitHub Pages is now a redirect. `out/` is untracked.
- New: tags index, apple icon, sitemap project pages, factual meta fallbacks, README.
- Résumé PDF not committed or linked: it names the former employer that must stay off the site.
