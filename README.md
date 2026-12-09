# meraj1312.vercel.app

Portfolio of Mohammad Meraj: OT/ICS security, plus Hack The Box and TryHackMe write-ups.
Built with Next.js (App Router), React and Tailwind. Deployed on Vercel.

## Run it

```sh
npm install
npm run dev        # http://localhost:3000, shows drafts and unpublished posts, marked
npm run lint
npm run build
```

To preview exactly what production shows, while the normal dev server keeps running:

```sh
PREVIEW_PRODUCTION=1 NEXT_DIST_DIR=.next-preview npx next dev -p 3001
```

`NEXT_DIST_DIR` gives the second server its own build folder. Use it for a build next to a running dev server too.

## Where things live

| What | File |
|---|---|
| Name, title, contact, résumé link | `content/profile.ts` |
| Skills ("What I work with") | `content/skills.ts`, with evidence in `EVIDENCE-LINUX.md` and `EVIDENCE-AD-WINDOWS.md` |
| Projects, project pages, "Currently learning" | `content/projects.ts` |
| Diagrams and figures (AlertStack OT, Factory, Sneak peek, Modbus codes) | `content/artifacts.ts` |
| Write-ups | `content/writeups/<section>/<slug>/index.md` |
| Write-up images | `public/writeup-assets/<section>/<slug>/` |
| Redirects from the old site | `next.config.mjs` |

Each file has a short "how to edit" comment at the top.

## Write-ups

- Sections: `machines`, `challenges`, `sherlocks`, `tryhackme`.
- Production shows only posts with `published: true`. Development shows all of them and marks the rest "unpublished".
- A post is published only after its HTB retired status is confirmed in `writeups-metadata.csv`. Active content stays `published: false`.
- The markdown body is never edited by the site's tooling. At render time:
  - a duplicate leading `# Title` is hidden,
  - flag values (32 hex characters, labelled as a flag) show as `[flag redacted]`,
  - a body `**Date:**` line equal to the frontmatter `import_date` is hidden.

### Updating frontmatter from the CSV

```sh
node scripts/import-writeups.mjs --update            # dry run: lists what would change
node scripts/import-writeups.mjs --update --write    # sets published, os, difficulty
```

First import from a local clone of the Write-Ups repo (existing posts are never overwritten):

```sh
node scripts/import-writeups.mjs --src /path/to/Write-Ups [--write]
```

## Routes

`/`, `/writeups` (filters live in the URL, so they work without JavaScript), `/writeups/<section>`,
`/writeups/<section>/<slug>`, `/writeups/tags`, `/writeups/tags/<tag>`, `/projects`,
`/projects/alertstack-ot`, `/projects/ladderlogic`, `/contact`.

`/knowledge/*` is kept but not linked and not indexed. It fetches from GitHub only when someone visits it, never during the build.

## GitHub Pages

`meraj1312.github.io` only redirects here. `.github/workflows/pages-redirect.yml` publishes `github-pages/`,
whose `index.html` and `404.html` forward to the same path on the Vercel site.
