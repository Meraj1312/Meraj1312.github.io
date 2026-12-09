/*
 * Old URLs from the GitHub-backed site. Permanent redirects so existing links
 * and search results land somewhere useful. Old ICS paths looked like
 * /repos/ICS-Challenges/<Folder>/<File>.md, with spaces as %20.
 */
const ICS = [
  ["Breach", "machines/breach"],
  ["Dressrosa(?:%20| )Reactor", "challenges/dressrosa-reactor"],
  ["Factory", "challenges/factory"],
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
        destination: `/writeups/${to}`,
        permanent: true,
      })),
      { source: "/repos/ICS-Challenges", destination: "/writeups?ics=1", permanent: true },
      { source: "/repos/ICS-Challenges/:rest*", destination: "/writeups?ics=1", permanent: true },
      { source: "/repos/Write-Ups/:rest*", destination: "/writeups", permanent: true },
      { source: "/repos/:repo/:rest*", destination: "/projects", permanent: true },
      { source: "/repos", destination: "/projects", permanent: true },
      { source: "/app/repos/:rest*", destination: "/projects", permanent: true },
      { source: "/favicon.ico", destination: "/icon.svg", permanent: false },
    ];
  },
};

export default nextConfig;
