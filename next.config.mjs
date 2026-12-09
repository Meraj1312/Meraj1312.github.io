import { existsSync, readdirSync, readFileSync } from "node:fs";

/*
 * Old URLs from the GitHub-backed site. Permanent redirects so existing links
 * and search results land somewhere useful. Old ICS paths looked like
 * /repos/ICS-Challenges/<Folder>/<File>.md, with spaces as %20.
 */
const ICS = [
  ["Breach", "machines/breach"],
  ["Dressrosa(?:%20| )Reactor", "challenges/dressrosa-reactor"],
  // Factory is still active on HTB and unpublished: send it to the ICS list for now.
  ["Factory", null],
  ["Flow(?:%20| )Override", "challenges/flow-override"],
  ["Intrusion", "challenges/intrusion"],
  ["Knock(?:%20| )Knock(?:%3F|\\?)?", "sherlocks/knock-knock"],
  ["Slippy", "challenges/slippy"],
  ["Sneak(?:%20| )peek", "challenges/sneak-peek"],
  ["State(?:%20| )of(?:%20| )Emergency", "challenges/state-of-emergency"],
  ["Steel(?:%20| )Mountain", "challenges/steel-mountain"],
  ["Watch(?:%20| )Tower", "challenges/watch-tower"],
  ["Watersnake", "challenges/watersnake"],
];

/*
 * Old Write-Ups URLs: /repos/Write-Ups/<machine>.md and /repos/Write-Ups/<Room>/...
 * map to the imported post if it is published; otherwise to /writeups.
 */
const THM_FOLDERS = ["0day", "Bolt", "Bugged", "CyberHeroes", "Dogcat", "HealthGPT", "Kenobi"];
const isPublished = (dir) => {
  const f = `content/writeups/${dir}/index.md`;
  return existsSync(f) && /^published:\s*true\s*$/m.test(readFileSync(f, "utf8").split("\n---")[0]);
};
const machineSlugs = existsSync("content/writeups/machines")
  ? readdirSync("content/writeups/machines").filter((s) => s !== "breach" && isPublished(`machines/${s}`))
  : [];

/** @type {import('next').NextConfig} */
const nextConfig = {
  // A second dev server (production preview) needs its own build folder.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      ...ICS.map(([folder, to]) => ({
        source: `/repos/ICS-Challenges/:folder(${folder})/:rest*`,
        destination: to ? `/writeups/${to}` : "/writeups?ics=1",
        permanent: true,
      })),
      ...machineSlugs.map((slug) => ({
        source: `/repos/Write-Ups/${slug}.md`,
        destination: `/writeups/machines/${slug}`,
        permanent: true,
      })),
      ...THM_FOLDERS.filter((f) => isPublished(`tryhackme/${f.toLowerCase()}`)).flatMap((f) => [
        { source: `/repos/Write-Ups/${f}`, destination: `/writeups/tryhackme/${f.toLowerCase()}`, permanent: true },
        { source: `/repos/Write-Ups/${f}/:rest*`, destination: `/writeups/tryhackme/${f.toLowerCase()}`, permanent: true },
      ]),
      { source: "/repos/ICS-Challenges", destination: "/writeups?ics=1", permanent: true },
      { source: "/repos/ICS-Challenges/:rest*", destination: "/writeups?ics=1", permanent: true },
      { source: "/repos/Write-Ups/:rest*", destination: "/writeups", permanent: true },
      { source: "/repos/alertstack-ot/:rest*", destination: "/projects/alertstack-ot", permanent: true },
      { source: "/repos/LadderLogicLearningLab/:rest*", destination: "/projects/ladderlogic", permanent: true },
      { source: "/repos/:repo/:rest*", destination: "/projects", permanent: true },
      { source: "/repos", destination: "/projects", permanent: true },
      { source: "/app/repos/:rest*", destination: "/projects", permanent: true },
      { source: "/favicon.ico", destination: "/icon.svg", permanent: false },
    ];
  },
};

export default nextConfig;
