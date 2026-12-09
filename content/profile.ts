/*
 * Facts about Mohammad, taken only from what he has supplied.
 * Anything not yet supplied is `null` and renders as a visible TODO marker
 * in development only. Do not fill these in by guessing.
 */

export const profile = {
  name: "Mohammad Meraj",
  // Chosen 2026-12-09.
  title: "OT/ICS security · defensive focus, offensive insight",
  credentials: ["Security+", "TryHackMe top 2%", "HTB since April 2026"],

  email: "meraj13studies@gmail.com",
  linkedin: "https://www.linkedin.com/in/mohammad-meraj-9b5952425",
  linkedinLabel: "linkedin.com/in/mohammad-meraj-9b5952425",
  github: "https://github.com/Meraj1312",
  githubLabel: "github.com/Meraj1312",
  // Shown on /contact only (not the home page's contact block).
  youtube: "https://www.youtube.com/@meraj_1312",
  youtubeLabel: "youtube.com/@meraj_1312",
  resumeUrl: "/Mohammad-Meraj-Resume.pdf" as string | null, // checked 2026-12-09: no phone, address, email or DOB
  tryhackmeUrl: null as string | null, // TODO: TryHackMe profile URL

  available: true,
  /** Last paragraph of the Operator note. The owner's own sentence, lightly edited (version 1, chosen 2026-12-09). */
  otSentence:
    "I'm intrigued by how legacy industrial equipment around the world stays protected and communicates securely inside its own network, even when it is exposed to the internet, directly or indirectly. That equipment also has to hold up against human error: USB drives, plugged-in media and social engineering.",
  lookingFor:
    "I'm looking for a first role in OT/ICS security, or in penetration testing where OT is part of the environment.",

  certifications: [
    { name: "CompTIA Security+", detail: null as string | null }, // TODO: year earned
    { name: "TryHackMe, top 2%", detail: null as string | null }, // TODO: profile link / rank date
  ],
};
