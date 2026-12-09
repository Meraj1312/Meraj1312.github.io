# Site audit — Phase 0

Date: 2026-12-08. No source files were edited. Screenshots are in `./audit/` (already gitignored).

## How this was checked, and its limits

- **Stack, verified:** Next.js 16.2.6 (App Router), React 19, TypeScript, Tailwind v4 via `@tailwindcss/postcss`, and shadcn (`base-nova` style, with one unused component). Framer Motion handles animation. Markdown goes through `react-markdown`, `remark-gfm`, `rehype-slug` and `react-syntax-highlighter` (Prism).
  - The `.gitignore` header ("v0 sandbox internal files") shows the project was scaffolded with v0. That explains a lot of the look.
- **There's no `content/` folder of HTB write-ups.** Only the 12 ICS posts live in `content/ics-challenges/`. The ~45 HTB write-ups, the "Knowledge" notes and the project pages are all fetched at runtime from the GitHub API (`lib/github.ts`).
- **The sandbox blocks outbound network.** GitHub-backed routes could only render from Next's local fetch cache, which held the homepage repos and the Write-Ups listing. I could not reach the live site, `/knowledge/{Linux,Active-Directory,Web-Application}`, or the HTB write-up bodies. Findings that depend on those are marked *unverified*.
- **Browser:** the Playwright and Chrome-DevTools MCP servers have no Chrome installed. I used `/usr/bin/chromium --headless` directly, so the screenshots are fixed-height viewports (1440×2600, 390×3400), not true full-page captures.
- **Lighthouse could not be run** (no network to install it, no DevTools browser). Performance notes below come from asset sizes and code.
- `home-static-*.png` shows the **committed `out/` export** (July 2026). It's a different, older design that GitHub Pages is still serving (see §D).

---

## A. Templated, AI-generic or childish

| # | What | Where |
|---|------|-------|
| A1 | Fake animated terminal: typed commands, blinking █ cursor, traffic-light dots, `meraj@kali` prompt. It also prints made-up facts (see C1). | `components/terminal.tsx` (whole file), used in `components/hero.tsx:139` |
| A2 | "AVAILABLE FOR SECURITY WORK" pill with a pulsing green dot | `components/hero.tsx:52-55` |
| A3 | Glitch effect on the name, which fires randomly every 5–10s, plus a violet→cyan gradient fill and a white glow text-shadow | `components/glitch-text.tsx`, `hero.tsx:57-70`, `app/globals.css:246-414` |
| A4 | Skill-tag pill cloud (7 pills) | `components/hero.tsx:85-101` |
| A5 | Three hero CTAs, all equal weight (green button plus two ghost buttons) | `components/hero.tsx:105-132` |
| A6 | Stat tiles: "N Open Source Projects", "N GitHub Stars" (live value 1), "24/7 Learning & Research" | `components/hero.tsx:146-175` |
| A7 | Full-screen background videos: 33 MB on home, 4.4 MB on repo pages, two crossfading ICS videos at 20 MB total. They sit under a violet gradient overlay with `backdrop-blur`. | `app/page.tsx:19-53`, `app/repos/[repo]/page.tsx:35-63`, `components/projects/ICSVideoBackground.tsx` |
| A8 | Stacked decorative layers on every page: an infinitely scrolling green SVG grid, CRT scanlines with `mix-blend-mode`, a pulsing blurred radial glow, and two radial gradients on `body` | `app/layout.tsx:49-51`, `components/background-grid.tsx`, `app/globals.css:96-241` |
| A9 | Glassmorphism everywhere: `backdrop-blur-xl/2xl` on cards, nav, TOC, code blocks and the search box | repo-card, ICS/WriteUp galleries, cyber-nav, MarkdownToc, CodeBlock, SearchBar |
| A10 | Glow box-shadows on hover, on active filter pills, even on the inline-code background and the language badge | e.g. `repo-card.tsx:44`, `WriteUpGallery.tsx:70`, `markdown.tsx:134`, `CodeBlock.tsx:43,88,113` |
| A11 | Repo card has a hover "shine" sweep, two blurred glow blobs, a gradient wash, a lift and a scale, all on one card | `components/repo-card.tsx:47-104`, `components/animated-card.tsx` |
| A12 | "Eyebrow" pills above every H1 ("Projects", "Project", "Repository", "Documentation", "MD File", "ICS / OT Security"). A pill sits on every page header. | all route `page.tsx` files |
| A13 | Oversized display type: `text-6xl/8xl font-black` name, `text-5xl font-black` on every page H1, including a single doc page | `hero.tsx:57`, all route files |
| A14 | Two competing accents, violet `#8b5cf6` and green `#22c55e`, plus cyan, fuchsia and blue in gradients. The theme is literally named "Violet + Green Cyber Theme". | `app/globals.css:56-72` |
| A15 | Markdown styling: H2s in neon green, `<strong>` turned green (so bold reads as a link), blockquotes as green glowing boxes, images with `shadow-2xl` | `components/markdown.tsx:25-73` |
| A16 | Filler card copy, identical on every card: "Explore the challenge, investigation process, technical findings and lessons learned." / "Click to read the full penetration testing write-up." / "Read Challenge →" | `ICSChallengeGallery.tsx:226-234`, `WriteUpGallery.tsx:167-175` |
| A17 | AI-style cover art (glowing circular "badge" illustrations) on all ICS cards | `public/images/ics/*.png` |
| A18 | Copy about the site's own plumbing: "Every project is synchronized directly from GitHub and updates automatically whenever new commits are pushed", "Every note comes directly from GitHub…", fallback "Security project synchronized from GitHub." | `app/page.tsx:75-80`, `app/knowledge/page.tsx:38-42`, `app/app/repos/page.tsx:24-28`, `repo-card.tsx:120` |
| A19 | Emoji in UI (📁) | `app/knowledge/[repo]/page.tsx:40` |
| A20 | Cyberpunk Prism theme with glowing green tokens and a pulsing `cyberGlow` animation on code text. It's mostly dead CSS, but it's still shipped. | `app/globals.css:547-728`, `lib/prism/cyberpunk.ts` |
| A21 | "M" logo tile with a gradient letter and a glow ring | `components/cyber-nav.tsx:32-36` |

## B. Broken or inconsistent

### Navigation and links
- **B1. The mobile nav doesn't exist.** The hamburger button has no `onClick`, no menu and no `aria-label`. Below `lg` the nav links are hidden, and below `md` the search and GitHub links are hidden too. On a phone you can't navigate anywhere. (`components/cyber-nav.tsx:51, 82, 100-102`)
- **B2. The IA is muddled.** "Write-ups" → `/repos/Write-Ups` and "ICS Challenges" → `/repos/ICS-Challenges`. They're distinct URLs, but both live under the "repos" namespace, and the breadcrumbs label them "Projects › Write-Ups" (`Breadcrumbs.tsx`). Write-ups aren't projects. Also:
  - No nav item reaches `/repos` (the project list).
  - "Home" sits in the nav next to a logo that already links home.
- **B3. Folder links are broken.** Directory links go to `/repos/<repo>?path=<dir>`, but `app/repos/[repo]/page.tsx` never reads `searchParams`, so every folder link reloads the repo root. This hits `components/projects/RepoExplorer.tsx:43`, `RepoBreadcrumbs.tsx:57` (unused) and the search results (`lib/search.ts:42`).
  - Consequence: the 7 TryHackMe write-up folders in the Write-Ups repo (`0day`, `Bolt`, `Bugged`, `CyberHeroes`, `Dogcat`, `HealthGPT`, `Kenobi`) can't be reached at all. The gallery only lists top-level `.md` files (`WriteUpGallery.tsx:26-30`).
- **B4. TOC anchors are broken.** `MarkdownToc` uses its own `slugify`, which collapses `--`, while headings get IDs from `rehype-slug` (github-slugger). Verified on Breach: the heading ID is `step-1--ntlm-theft-via-the-writable-share` but the TOC links to `#step-1-ntlm-theft-via-the-writable-share`. Every heading with an em-dash, or a duplicate heading, fails. (`components/projects/MarkdownToc.tsx:24-34`)
- **B5. Stray duplicate route** `app/app/repos/page.tsx` is served at `/app/repos`.
- **B6. The revalidate webhook targets paths that don't exist** (`/projects`, `/write-ups`) and misses `/repos/*`. (`app/api/revalidate/route.ts:16-17`)
- **B7. Every markdown link opens a new tab**, including in-page `#anchors` and internal links. (`components/markdown.tsx:149-158`)
- **B8. Search covers projects and knowledge only.** No write-ups or ICS posts. The first query recursively crawls every repo through the unauthenticated GitHub API, which is slow and risks the 60 req/h rate limit. Results use plain `<a>` (full reloads) and have no keyboard navigation. (`lib/search.ts`, `components/search/SearchBar.tsx`)
- **B9.** The Knowledge breadcrumb repeats the repo, and the knowledge index page has a pill that links to itself (`app/knowledge/[repo]/page.tsx:36-41`).

### Typos and naming
- **B10.** "Offensice Security Researcher" in the nav subtitle (`components/cyber-nav.tsx:44`). It's visible on every page, not alt text.
- **B11.** Your name is inconsistent: "Mohammad Meraj" (nav, title, hero) vs "Mohammad Meraj Khan" (footer, `app/page.tsx:90`). **Which do you want?**
- **B12.** Write-up titles come from slugs, title-cased by regex: "Openadmin", "Vulncicada", "Darkzero", "Secnotes", "Friendzone", "Horizontall", "Ophiuchi" (`WriteUpGallery.tsx:164`). The real names are OpenAdmin, VulnCicada, DarkZero, SecNotes, FriendZone.
- **B13.** `package.json` name is `"my-project"`.

### Accessibility
- **B14.** Nested `<main>` elements on home, repo and doc pages: `layout.tsx:55` wraps pages that render their own `<main>`.
- **B15.** Two `<h1>`s on every write-up page: the page title plus the markdown's own `# Breach`. Heading levels skip, too (`h3` card titles directly under `h2`, card `h2`s in repo cards).
- **B16.** No `prefers-reduced-motion` handling in CSS. The grid scroll, pulseGlow, glitch, card border-run, cyberGlow and all background videos play regardless. Framer components do check `useReducedMotion`, but CSS and video don't.
- **B17.** Content is hidden until JS runs. Write-up cards are SSR'd at `opacity:0; translateY(16px)`, and so are the hero stat tiles (`whileInView`). In my headless capture with JS, the **write-ups page showed zero cards** even though 43 were in the DOM (`audit/writeups-1440.png`), and the home stats left a blank gap. This hurts LCP and no-JS/crawler rendering. (`WriteUpGallery.tsx:108`, `hero.tsx:146`)
- **B18.** Low contrast: nav subtitle `text-xs text-zinc-500` on near-black (~4.1:1, fails AA at that size); TOC levels 4–6 in `zinc-500/600`; the footer tagline is `zinc-500`.
- **B19.** Missing labels: the search `<input>` has only a placeholder; filter buttons have no `aria-pressed`; breadcrumbs have no `aria-label`, and their ">" separators are read aloud.
- **B20.** Alt text: write-up covers use the lowercase slug (`alt="openadmin"`); ICS covers duplicate the visible heading. These are decorative and should be `alt=""`. Videos have no fallback.
- **B21.** Global `outline-ring/50` is overridden by `outline-none` on the search box. Most links and buttons have no visible focus style.

### Mobile
- **B22.** On a 390px phone you get no nav (B1). On home, the hero, pills, three stacked CTAs and terminal take about two and a half screens before any project appears (`audit/home-dev-390.png`). The terminal's long `id` output wraps awkwardly.

### Performance (estimated, Lighthouse not run)
- **B23.** Background videos are `preload="auto"`: 33 MB on home, 20 MB on the ICS index, 4.4 MB on repo pages.
- **B24.** The ICS cover PNGs are 1254×1254 and ~2.7 MB each (32 MB total), displayed in a 224px-tall box. Write-up PNGs total 4.8 MB. `next.config.mjs` sets `images.unoptimized: true`, and the pages use raw `<img>` without `width`/`height` (CLS) or `loading="lazy"`.
- **B25.** `console.log` runs on every render and every 500ms cursor blink (`components/terminal.tsx:99,102,170`). `components/markdown.tsx:93` logs every code block. The `lib/github.ts` failure logs are fine server-side.
- **B26.** `backdrop-filter` on dozens of elements, plus a `filter: blur(150px)` element scaled to 150% viewport and animated forever (`globals.css:202-229`), is costly on low-end GPUs.
- **B27.** Unused or duplicate dependencies:
  - `@tsparticles/*` (only used by an unused component)
  - `highlight.js`, `rehype-highlight` (never imported)
  - `@base-ui/react` (only used by the unused `ui/button`)
  - `@iconify/react`, which loads icons from a CDN at runtime for the file explorer
- **B28. Dead components and libs:**
  - components: `aurora-background.tsx` (empty file), `magic-card`, `matrix-background`, `network-background`, `particles-background`, `language-bar`, `RepoBreadcrumbs`, `cyberdocs/*`, `ui/button`
  - pages/libs: `app/knowledge/[repo]/KnowledgeClient.tsx`, `lib/github-files.ts`, `lib/prism/cyberpunk.ts`
  - helpers: `getLanguages`, `getRecentCommits`, `getReadme`, `getWriteups`

### SEO and meta
- **B29.** `metadataBase: new URL("https://your-domain.com")`, a placeholder (`app/layout.tsx:29`).
- **B30.** No page sets `metadata` or `generateMetadata`, so every page's `<title>` is just "Mohammad Meraj". There's no per-page description.
- **B31.** No Open Graph or Twitter tags, no OG image, no `sitemap.xml` (404), no `robots.txt` (404).
- **B32.** Favicons: `public/icon*.png` and `icon.svg` exist but nothing references them (no `app/icon.*` and no `metadata.icons`). Whether Next picks them up from `public/` was not verified. Placeholder assets ship in public: `placeholder-logo.*`, `placeholder-user.jpg`, `placeholder.jpg/svg`.
- **B33.** The site description overclaims (see C1).

### Build and tooling
- **B34.** `npm run lint` runs `eslint .`, but eslint isn't installed and there's no config, so lint can't run.
- **B35.** The GitHub Pages workflow (`.github/workflows/deploy.yml`) runs `next build` and uploads `./out`. `next.config.mjs` has no `output: "export"`, so the build never produces `out/`.
  - The workflow "succeeds" only because it uploads the **stale `out/` committed in July**: a different, older design ("Breaking systems, documenting the how."). Anyone who finds `meraj1312.github.io` sees that old site.
  - The app also uses API routes and ISR, so it can't static-export as-is.
  - **Decision needed:** keep Vercel only (and remove or replace the Pages workflow), or move to a static export.

## C. Content problems

### C1. Overclaiming or unsupported statements. Each needs removing or your confirmation.
| Claim | Where | Issue |
|---|---|---|
| "Offensive Security Researcher" (title) | `hero.tsx:73`, `cyber-nav.tsx:44` | Nothing on the site is original research (no CVEs, no published findings). You asked not to use "Researcher". |
| "CPTS" skill pill | `hero.tsx:93` | You don't hold CPTS. |
| `groups=htb,cpts,security`, `pwd ~/HackTheBox/CPTS` | `terminal.tsx:15,33` | Implies CPTS. |
| `uptime: up 2 years, 3 months…` | `terminal.tsx:27` | Implies 2+ years. HTB practice started April 2026. |
| "Exploit Development" skill pill | `hero.tsx:92` | Not supported by any project or write-up. |
| `ls projects → CyberDocs, CVE-Labs` | `terminal.tsx:39-43` | Neither is among your listed projects. A `cve-2018-7600-drupalgeddon2-lab` repo appears in the old export, but it isn't featured now. |
| `ls knowledge → Cloud, Detection-Engineering` | `terminal.tsx:47-55` | No such content exists. |
| "Become a world-class Penetration Tester" | `terminal.tsx:73` | Cringe-adjacent and unnecessary. |
| Meta description "Security research, … exploit development, detection engineering, …" | `layout.tsx:26-27` | Same problem. |
| "Offensive security tools, research projects, exploit labs…" | `app/page.tsx:75`, `app/repos/page.tsx:22` | Generic and inflated. |
| "Building offensive security tools, …researching vulnerabilities…" | `hero.tsx:76-81` | Vague. Better to name the actual tools. |
| "HackTheBox, Proving Grounds, …research write-ups" | `WriteUpGallery.tsx:54-56` | I saw no Proving Grounds content. The repo description says TryHackMe. |
| "AVAILABLE FOR SECURITY WORK" | `hero.tsx:54` | Fine if true, but better as a plain sentence in a contact section. **Confirm.** |

### C2. What the site leaves out that you listed as real
CompTIA Security+, TryHackMe Top 2%, PayloadForge, the web pentesting lab, contact details and a resume link. None of these appear anywhere. The featured projects are `alertstack-ot`, `alertstack-siem`, `LadderLogicLearningLab` and `CPTS-Cheatsheet` (`lib/github.ts:8-13`).

### C3. The Knowledge section is mostly empty
- `Meraj1312/Windows` contains only `LICENSE` and a `README.md` whose whole content is **"Test file"** (verified from cache).
- Linux, Active-Directory and Web-Application are *unverified* (no network). If they're similar, the second nav item leads to four placeholder pages, and the category blurbs ("Kerberos, BloodHound, ADCS, ACL Abuse and more") promise content that isn't there.
- **Recommendation: drop Knowledge from the nav until it has content.**

### C4. Write-up metadata is hand-kept, incomplete, and partly made up
- OS and difficulty live in a hard-coded list (`lib/writeups.ts`), not in the posts.
- `getWriteupMeta()` **falls back to "Linux / Easy" for any unknown slug**, so a wrong label is shown as fact. That's already happening:
  - `escape.md` exists in the repo but has no entry, so it's labelled Linux/Easy. I believe HTB Escape is a Windows box, but **please confirm**; I won't infer it.
- Orphan cover images with no matching write-up: `bedside.png`, `darkzeroreturns.png`, `paperwork.png`.
- There are no dates, platform, category or tags per write-up, and no summary line. Every card has the same filler text.
- Platform is unknown for some boxes. "Abducted", "Forlic", "Orion" and "VulnCicada" aren't on my list of retired HTB machines. They could be HTB Labs/Season or VulnLab boxes. **You'll need to tell me.**
- I couldn't read the HTB write-up bodies (no network), so I can't tell whether they have frontmatter. That check will be done in Phase 2, and I'll report the gaps rather than fill them.

### C5. ICS posts: the frontmatter exists, but the site doesn't use it
- The YAML frontmatter is **rendered as body text**: a run-on paragraph of `type: challenge platform: … tags:` followed by an 11-item tag list (`audit/ics-breach-1440.png`). Nothing parses frontmatter.
- The gallery ignores it and keeps a separate hard-coded category map (`ICSChallengeGallery.tsx:28-41`) plus a separate list of paths (`app/repos/[repo]/page.tsx:20-33`). That's three sources of truth.
- Obsidian callouts (`> [!note] Challenge Scenario`) render with the literal `[!note]` text. There are 2–3 per post, 31 in total.
- **Frontmatter gaps and questions. I will not change these without your answer:**
  - **8 of 12 posts** have `date_started` = `date_completed` = **2026-09-08**: Breach, Intrusion, Knock Knock?, Slippy, Sneak peek, State of Emergency, Watch Tower, Watersnake. That looks like a bulk-import date, not the real completion date. Real dates?
  - `status: Documents` appears in all 12 and means nothing to a reader. Drop it from display?
  - **Breach** is a Windows/AD *machine* (`category: machines`), not an ICS challenge. **Knock Knock?** is a forensics *Sherlock*. Slippy and Watersnake are web challenges, ICS-themed per their tags. Should the collection be "HTB challenges" with ICS as a tag, and Breach move to Write-ups?
  - `difficulty: very_easy` (Watch Tower) needs display mapping to "Very Easy".
  - Tags are inconsistent in form: `opc_ua`, `nuclear_reactor`, `htb_business`, `dirty_money`. They're fine as data but need a display format.
  - No one-line summary field for index cards (the posts do have a "Challenge Scenario" callout I could display unchanged).
- Each post's `# Title` duplicates the page H1 (B15).

### C6. Projects
- Repo descriptions are pulled live from GitHub and vary in quality:
  - `alertstack-siem` is described as "Finguard is a lightweight SIEM…", which is a different product name from the repo.
  - `CPTS-Cheatsheet` reads "A comprehensive cheatsheet for CPTS exam by HackTheBox". OK factually, but if the CPTS name is going to be visible, its framing matters.
  - **Should I write your own short descriptions in the site instead of using GitHub's?**
- `CPTS-Cheatsheet` is a fine project to show, but it should be framed as study notes, not a credential.

## D. Repo hygiene

| Item | Size | Notes |
|---|---|---|
| `out/` (96 tracked files) | 1.7 MB | Stale July static export of an older design. GitHub Pages still serves it (B35). |
| `home.png`, `home2.png`, `detail.png` | 0.85 MB | Old screenshots in the repo root |
| `directory` | 65 B | Partial Windows `dir` output |
| `directory.txt` | 2.2 MB | Full Windows `dir /s` listing that includes `C:\Users\hello\Downloads\cyberpunk-tech-website`. It leaks a local path and username. |
| `tsconfig.tsbuildinfo` | 125 KB | Build artifact |
| `next-env.d.ts` | — | Normally gitignored in Next 15+ (regenerated) |
| `.vscode/settings.json` | — | Windows-style path. Harmless, but personal. |
| `public/placeholder*` (5 files) | — | v0 template leftovers |
| `public/videos/*` | 57 MB | If videos are removed, these go too |
| `.git` | 92 MB | Inflated by the videos and images. Shrinking it means rewriting history. I won't do that, just flagging it. |

- **`.gitignore` bugs:**
  - Line 15 is `.DS_Store.mcp.json`, two entries merged by a missing newline. As a result neither `.DS_Store` nor `.mcp.json` is ignored (`.mcp.json` currently shows as untracked).
  - Missing: `out/`, `*.tsbuildinfo`, `next-env.d.ts`, `.env*` (only `.env*.local` is listed).
- **No README** in the repo.
- **Uncommitted changes on `main`:** `package.json` and `package-lock.json` (`shadcn` moved to devDependencies, bumped to 4.24.1). Those are yours, so I'll leave them alone. Tell me whether they should go into `main` before I branch `redesign`.
- `components.json` and the `shadcn` dev dependency stay only if we keep using shadcn primitives.

---

## Questions for you before Phase 1

1. **Title.** My suggestion: **"Penetration testing, entry level"**, with the subtitle "Security+ · TryHackMe top 2% · HTB since April 2026". Or simply put the name first and use "Aspiring penetration tester". Which reads right to you? (Neither says "Researcher" or "CPTS".)
2. **Name:** "Mohammad Meraj" or "Mohammad Meraj Khan"?
3. **Deployment:** Vercel only, so I remove the Pages workflow and `out/`? Or should `meraj1312.github.io` keep working, which needs a static export and means dropping the API routes and ISR?
4. **Knowledge section:** hide it until there's real content?
5. **ICS collection:** rename it to "HTB challenges & Sherlocks" (ICS as a tag) and move Breach to the write-ups? Or keep it as is?
6. **Write-up metadata:** where should it live? Options: frontmatter in the `Write-Ups` repo (you'd add it), or a curated data file in this repo that I fill only with values you give me. Either way I need the platform, OS, difficulty and date for each box, plus Escape and the TryHackMe folders.
7. **Should the 7 TryHackMe write-ups be shown?**
8. Is the "available for work" message true right now, and what contact method do you want shown (email, LinkedIn)?
