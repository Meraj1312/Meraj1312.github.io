# Design direction — Phase 1

One direction: **a quiet engineering notebook.** Content first, set like a good technical blog. The write-up page is the product. Everything else (home, indexes) exists to get a reader to a write-up, or to show a hiring manager in under a minute who you are and what you've done.

Taken from your references (feel, not colour):

- **lazyhackers:** a serif prose column next to sans headings; a metadata block per article; a numbered, sticky right-hand TOC; code blocks with a filename/language header and a copy button; dense tables.
- **dollarboysushil:** a plain title plus one-line description, a "Posted" date, reading time, and tags that are real links that list matching posts.
- **What I'm not taking:** the neon green, the uppercase "TERMINAL" chrome, the big cover banners, the sidebar avatar card, and the "Join / Buy me a momo" boxes.

---

## 1. Content architecture (decided)

### Source of truth: local `content/`, no runtime GitHub calls
**Recommendation: local content, not a build-time fetch.**

| | Local `content/` (recommended) | Build-time fetch with `GITHUB_TOKEN` |
|---|---|---|
| Frontmatter lives… | here, next to the presentation that reads it | in the `Write-Ups` repo; every metadata fix is a commit there |
| Build depends on GitHub | no | yes. A token expiry or API outage fails the deploy |
| Local dev / CI offline | works | needs a token everywhere |
| Write-up images | sit next to the post | split across two repos |
| Duplication | the `Write-Ups` repo becomes a mirror (or you archive it) | none |

The duplication cost is real but small. Write-ups are finished documents and rarely change after publication.

**How the import happens.** A one-off script, `scripts/import-writeups.mjs` (Node built-ins only, no dependency), copies the `.md` files and their images from a local clone of `Write-Ups` into `content/writeups/<section>/<slug>/index.md`. It adds frontmatter **only from your filled-in CSV** and never touches the body.
- My sandbox can't reach GitHub, so you'd run `! git clone https://github.com/Meraj1312/Write-Ups /tmp/Write-Ups` once. Everything after that I can do.

**Projects** become a small curated file, `content/projects.ts`. It holds name, one-line description (yours), stack, repo URL and an IT/OT label. No API, no stars, no "updated 3 days ago".

**Result:** the whole site is statically generated. Nothing runs per request on Vercel. `app/api/search`, `app/api/revalidate`, `lib/github*.ts` and `lib/search.ts` all go away. The Knowledge code is kept, unlinked and `noindex` (your answer #4). It is the only thing that still fetches from GitHub, and only if someone visits it directly.

### Frontmatter schema
```yaml
---
title: OpenAdmin            # proper casing; required
section: machine            # machine | challenge | sherlock | thm ; required
platform: Hack The Box      # Hack The Box | TryHackMe
os: Linux                   # optional — omitted = not shown
difficulty: Easy            # Very Easy | Easy | Medium | Hard | Insane — optional
date: 2026-04-12            # completion date — optional, omitted = no date shown
summary: One line, shown on the index and as the meta description.
tags: [ics, modbus, web]    # lowercase-kebab; `ics` drives the ICS/OT filter
---
```
- No fallbacks anywhere. A missing field is simply not displayed.
- ICS posts already have frontmatter. Their existing values carry over unchanged where they fit the schema: `difficulty: "very_easy"` displays as "Very Easy", and `category` becomes a tag. `status: Documents` is dropped from display but kept in the file.
- The duplicate `# Title` at the top of a body is hidden at render time, not deleted from the file, so the page has one H1.

**CSV:** `writeups-metadata.csv` (65 rows), in the repo root. The columns you fill are `section`, `platform`, `os`, `difficulty`, `date`, `summary`, `tags`. The `existing_site_values` column shows what the site claimed before, for reference only. Section is pre-filled only for the ICS posts, per your answer #5.

### Routes
| Route | What |
|---|---|
| `/` | Home |
| `/writeups` | All write-ups, one dense list, with filters |
| `/writeups/machines` · `/challenges` · `/sherlocks` · `/tryhackme` | Each section's listing, same filters |
| `/writeups/<section>/<slug>` | A write-up, e.g. `/writeups/machines/openadmin`, `/writeups/challenges/flow-override` |
| `/writeups/tags/<tag>` | Static tag page, e.g. `/writeups/tags/ics`. Clicking any tag goes here (your "tags that line up documents" note). |
| `/projects` | All projects, IT and OT |
| `/knowledge/*` | Kept, not linked, `noindex` |

- **Filters** (difficulty, OS, tag, and an **ICS/OT toggle placed first**) are written to the URL: `/writeups/machines?difficulty=hard&ics=1`. So a filtered view can be shared, and without JS the full list still renders.
- **Redirects** (`next.config.mjs`, permanent):
  - `/repos/Write-Ups` → `/writeups`
  - `/repos/Write-Ups/<file>.md` → its new URL
  - `/repos/ICS-Challenges` → `/writeups/tags/ics`
  - `/repos/ICS-Challenges/<path>` → its new URL
  - `/repos/<project>` → `/projects`
  - `/app/repos` → `/projects`

### Retired-box gate
Every write-up gets `published: false` until you've confirmed its status in the CSV's `retired_status` column. Unpublished posts don't build in production but do show locally.
- **Can't confirm (21):** Abducted, Forlic, Orion, Ten, DarkZero, VulnCicada, Breach; all 11 ICS-tagged challenges; the Knock Knock? Sherlock; plus the 3 orphan images (Bedside, DarkZeroReturns, Paperwork) with no write-up.
- **I believe the other 37 HTB machines are retired** (Legacy, Blackfield, Support, …), but my knowledge has a cutoff and I can't check online, so please verify those too.
- Nothing is deleted.

---

## 2. Typography

All three families are on Google Fonts, served through `next/font`, which self-hosts them at build. That means no runtime font requests and no new dependency.

| Role | Font | Why |
|---|---|---|
| UI, headings, nav, metadata, index lists | **IBM Plex Sans** (400, 500, 600) | Technical without being "hacker". Clear figures for dates and difficulty, and less generic than Inter or Geist. |
| Write-up prose | **Source Serif 4** (400, 400 italic, 600; optical sizes) | A serif body is what gives lazyhackers its calm, long-read feel. Source Serif 4's optical sizing keeps it crisp at 18px on dark backgrounds. Used only inside `<article>` prose. |
| Code, terminal output, inline code, filenames | **IBM Plex Mono** (400, 500) | Same superfamily as the sans, so code sits in the text naturally. Distinguishes `0/O` and `1/l/I`, which matters for hashes and credentials. |

**Scale** (1.2 ratio, rem, 16px root): 0.833 · 0.889 (meta) · **1** (UI) · **1.125** (prose, 18px) · 1.35 (h3) · 1.62 (h2) · 2.1 (page h1) · 2.5 (home name only).
- No `font-black` anywhere. Headings are 600, with letter-spacing at −0.01em at most.
- **Line height:** prose 1.65, UI 1.5, headings 1.2, code 1.55.
- **Measure:** prose column `max-width: 68ch`, about 700px at 18px.

If serif prose turns out to feel wrong once it's on screen, the fallback is Plex Sans for prose. It's a one-line change.

## 3. Colour

**Two themes, light and dark,** defaulting to the system setting, with a toggle in the header (your "with themes" note).
- A tiny inline script sets the theme before paint, so there's no flash. No `next-themes` dependency.
- Neither theme uses pure black or pure white.

| Token | Dark | Light | Use |
|---|---|---|---|
| `--bg` | `#131517` | `#fbfaf7` | page |
| `--surface` | `#1a1d21` | `#f2f0eb` | code blocks, table headers, hover rows |
| `--border` | `#2b2f35` | `#dedad2` | hairlines (decorative, not text) |
| `--text` | `#e4e2dd` (14.1:1) | `#1c1d1f` (16.2:1) | body |
| `--muted` | `#9c9a94` (6.5:1) | `#5c5b57` (6.5:1) | metadata, captions |
| `--faint` | `#8a8882` (≈5:1) | `#75736e` (4.5:1) | tertiary labels only; re-verified in Phase 2 |
| `--accent` | `#e2a54a` (8.5:1) | `#94600f` (5.1:1) | links, focus ring, active filter, current TOC item |

Contrast ratios are measured against `--bg` with the WCAG formula. All text tokens pass AA, and text/muted pass AAA.

**One accent: amber.** The reasoning:
1. **It's yours.** Amber is the colour of OT: HMI alarms, PLC status LEDs, safety signage. It ties the site to the IT/OT angle without needing a gimmick, where green or cyan would read as "hacker theme".
2. **It works.** It sits apart from the near-neutral greys, so links are obvious without underlines shouting. It also stays clear of the red and green syntax colours inside code.
3. **It's restrained.** It's used only for things you can interact with, plus the "you are here" state. Never for decoration, backgrounds or headings.

- **Difficulty is shown as text** ("Hard"), not as HTB's green/orange/red badges, to keep to one accent.
- **Code highlighting** uses a low-saturation theme derived from the palette: about four muted hues, each at least 4.5:1 on `--surface`. Comments use `--muted`.

## 4. Spacing and layout

- **4px base unit.** Allowed steps: 4, 8, 12, 16, 24, 32, 48, 64, 96. Section gaps are 64 on desktop and 48 on mobile. No 24-unit hero padding.
- **Site container:** `max-width: 72rem`, with 24px side padding (16px under 400px).
- **Radius:** 6px on code blocks and inputs, 0 on list rows. No pills except tags, which get a 4px radius.
- **Elevation:** none. No shadows, glow, `backdrop-filter`, gradients or background images. Separation comes from hairline borders and `--surface`.
- **Lists over cards.** Indexes are dense rows. Cards are used only for home projects, as plain bordered boxes with no hover lift.
- **Header:** a 56px static bar (not sticky on mobile).
  - Left: the name, as a link home.
  - Right: Write-ups · Projects · Contact · theme toggle.
  - Three links fit on a 390px screen, so **no hamburger menu** and no JS.
  - GitHub moves to the contact section and footer.
- **Motion:** colour transitions of 120ms on hover/focus, and the "Copied" state on the copy button. That's all.
  - `prefers-reduced-motion` turns transitions off and disables `scroll-behavior: smooth`.
  - No videos, entrance animations, glitch or parallax.
- **Focus:** a 2px `--accent` outline with a 2px offset on every interactive element. Never removed.

## 5. The write-up page (core)

```
Home › Write-ups › Machines › OpenAdmin                       (breadcrumb, --muted)

OpenAdmin                                                     (h1, Plex Sans 600, 2.1rem)
One-line summary from frontmatter.                            (--muted, 1.125rem)

Hack The Box · Machine · Linux · Easy · 12 Apr 2026 · 14 min  (meta row; absent fields skipped)
#web  #rce  #mysql                                            (tags → /writeups/tags/…)
────────────────────────────────────────────────────────────
[prose column, 68ch, Source Serif 4 18px]        │ On this page (≥1200px: sticky right rail)
                                                 │ 1 Enumeration
                                                 │   1.1 Nmap
                                                 │ 2 Foothold   ← current, --accent
────────────────────────────────────────────────────────────
← Previous: Nineveh             Next: Pit →                   (same section, by date, then A–Z)
```
- **TOC:** H2 and H3, numbered, highlighting the current section via an IntersectionObserver, which is the one small client component here. Below 1200px it becomes a collapsed `<details>` "On this page" above the body. It's shown only when a post has at least 4 headings.
  - Anchor IDs come from the same slugger as the headings, which fixes B4 in the audit.
- **Code blocks:**
  - A header bar shows a filename if the fence has one (```` ```bash title="exploit.py" ````), otherwise the language ("bash", "python"). Unlabelled fences show "text".
  - Copy button: the one client island per block. It has an `aria-label` and a live "Copied" status.
  - No line numbers by default (they get copied along and add noise). Horizontal scroll, never wrapping, so commands stay intact.
  - `text`/`console` blocks (command output) render in `--muted`, so commands stand out from output.
  - **Highlighting moves to build time** (see §7). It costs zero client JS.
- **Inline code:** Plex Mono at 0.9em, `--surface` background, 3px radius. No gradient, border or glow.
- **Tables:** wrapped in a horizontally scrollable container with a visible scroll shadow on narrow screens. Hairline row borders, `--surface` header, left-aligned text, monospace for ports and numbers.
- **Images:** limited to the prose width, `loading="lazy"`, with intrinsic width/height (no layout shift). Clicking opens the full-size file. Alt text is your markdown alt, unchanged.
- **Callouts:** Obsidian `> [!note] Title` renders as a bordered aside with a small label. That's a ~30-line remark plugin with no dependency. Text unchanged.
- **Links:** internal and `#anchor` links open in the same tab. External links open in a new tab with a visually hidden "(opens in new tab)" hint.
- **Strong:** weight 600 in `--text`. Not coloured, so bold no longer looks like a link.
- **Semantics:** one `<main>`, `<article>` with a `<header>`, the TOC in `<nav aria-label="On this page">`, breadcrumbs in `<nav aria-label="Breadcrumb">` with an ordered list.

## 6. Index and home

### `/writeups` (and each section)
```
Write-ups                                            62 published
[All] [Machines 43] [Challenges 10] [Sherlocks 1] [TryHackMe 7]     ← section links (routes)
[■ ICS/OT only]  Difficulty: Any ▾  OS: Any ▾  Tag: Any ▾  [filter by name…]

12 Apr 2026  OpenAdmin            Machine · Linux · Easy      web rce
—            Flow Override   ICS  Challenge · Medium          s7comm plc
```
- **Desktop:** one row per write-up, with date, title, meta and up to 3 tags.
- **Mobile:** the same row splits into two lines.
- Sorted newest first. Undated posts go last, A–Z.
- A small HTB box icon (36px, WebP, about 3 KB) shows only where a real box avatar exists. The AI-generated ICS covers aren't used.

### Positioning (revised 2026-12-09)
The site should read as **"OT security person who can also attack IT"**, not as a general pentester. OT comes first everywhere: in the intro, in project order, in the "work with" list, and in the ICS/OT filter's first position.

**Title (chosen 2026-12-09):** **"OT/ICS security · defensive focus, offensive insight"**. Earlier options, kept for the record:
- **A.** "OT/ICS security, with an offensive IT background"
- **B.** "Securing OT systems · testing the IT around them"

Subline in all cases: "Security+ · TryHackMe top 2% · HTB since April 2026".

### Home (top to bottom, roughly two screens on desktop)
1. **Intro.**
   - "Mohammad Meraj" (h1).
   - The title, then the subline.
   - Two or three plain sentences, OT first. They use only your facts; anything else gets a `TODO`.
2. ~~Experience~~: removed (decision 2026-12-09).
3. **Selected projects**, in this order:
   1. AlertStack OT (`Meraj1312/alertstack-ot`, confirmed via the cached API response)
   2. LadderLogicLearningLab (`Meraj1312/LadderLogicLearningLab`, confirmed the same way)
   3. PayloadForge. **Repo name: `TODO`, please tell me.** I only found the name in the old terminal text.
   4. Drupalgeddon2 lab, CVE-2018-7600 (`Meraj1312/cve-2018-7600-drupalgeddon2-lab`). This name comes from the July export in `out/`. I can't confirm it still exists, so please check.

   `/projects` also covers AlertStack (SIEM), the CPTS cheatsheet (framed as "study notes") and CPTS-Cheatsheet. GRFICSv3 sits in a separate "Currently learning" strip.
4. **Recent write-ups.** The 4 newest published posts.
5. **What I work with**, grouped in this order: **OT protocols**, then **AD & Windows**, then **Detection**. Each item must be backed by a write-up or repo. You'll see the evidence list before it goes live.
6. **Certifications.** CompTIA Security+ (date `TODO`). TryHackMe top 2% (profile link `TODO`).
7. **Contact.** "I'm looking for entry-level OT/ICS security roles, and IT penetration testing roles where OT is part of the work." Then email, LinkedIn, GitHub, and résumé (`TODO`: link or PDF).

**Footer:** name, email, GitHub, LinkedIn, © year. No tagline.

### Meta
- Per-page `<title>`: "OpenAdmin, HTB machine write-up · Mohammad Meraj".
- Description from `summary`.
- Canonical URLs on `https://meraj1312.vercel.app`.
- OG images generated at build with `next/og` (built into Next): title, meta row and name on `--bg`, in Plex Sans.
- `app/sitemap.ts` and `app/robots.ts`.
- A new plain SVG favicon: an "M" in `--text` on `--bg`. That replaces the v0 default in `public/icon.svg`.

## 7. Dependencies (asking before I add anything)

| Change | Why |
|---|---|
| **Add `gray-matter`** | Parses frontmatter reliably. A YAML subset parser by hand would be fragile with lists and quotes. |
| **Add `shiki` + `rehype-pretty-code`** | Syntax highlighting at build time: accurate grammars, zero client JS, theme driven by CSS variables (so it follows light/dark), filename titles from fences. Replaces `react-syntax-highlighter`, which is client-side and large. |
| **Remove** | `react-syntax-highlighter` (+types), `rehype-highlight`, `highlight.js`, `@tsparticles/*` ×3, `framer-motion`, `@iconify/react`, `@base-ui/react`, `tw-animate-css`, `class-variance-authority`, `@vercel/analytics`* |
| **Add `eslint` + `eslint-config-next`** (dev) | `npm run lint` currently can't run (audit B34). |

\* Analytics: keep or drop? It's harmless and Vercel-native, so it's your call.

Net change: about 12 dependencies out, 3 runtime + 2 dev in.

## 8. Removed

- **Hero:**
  - fake terminal
  - availability pill
  - glitch and gradient name
  - skill-tag cloud
  - three CTAs
  - stat tiles
  - "synced with GitHub" copy everywhere
- **Backgrounds:**
  - all background videos (57 MB)
  - animated grid
  - scanlines
  - pulsing blur glow
  - body radial gradients
- **Effects:**
  - glassmorphism
  - glow shadows
  - hover shine/lift/scale
  - eyebrow pills
  - emoji
  - cyberpunk Prism CSS
- **Components:**
  - the generic GitHub repo browser (`/repos/*`, `RepoExplorer`, `FileIcon`)
  - global header search: replaced by the name filter on `/writeups`, since the corpus is about 60 posts
  - the dead components listed in the audit (B28)
- **AI-generated ICS cover art** stops being used. The files stay until the Phase 4 cleanup, where I'll ask.
- **Copy:** "Khan" everywhere; "Researcher"; "CPTS" as a skill; "Exploit Development".

## 9. GitHub Pages redirect (scheduled for Phase 4)

`deploy.yml` gets replaced by `pages-redirect.yml`. It publishes only a `github-pages/` folder containing an `index.html` and a `404.html`.
- `index.html`: `<meta http-equiv="refresh">`, a canonical link and a JS `location.replace`, pointing at `https://meraj1312.vercel.app` **plus the same path**.
- `404.html`: the same redirect, so old deep links still land.

`out/` gets deleted, and `github-pages/` is added to `.vercelignore`.

---

## Decisions I need from you

1. **Local `content/` vs build-time fetch.** I recommend local. If you agree, run the `git clone` above when we start Phase 2.
2. **Dependencies (§7).** OK to add `gray-matter`, `shiki`, `rehype-pretty-code` and `eslint`? Keep or drop `@vercel/analytics`?
3. **Fourth home project:** PayloadForge or Conpot? (Decided: PayloadForge.) And for Conpot: what's the repo, and what did you build?
4. **Serif prose:** OK to try Source Serif 4 for write-up bodies, with Plex Sans as the fallback?
5. **Amber accent:** OK?
6. **Fill in `writeups-metadata.csv`**, including the `retired_status` column. Until a row is confirmed, that post stays `published: false`.
