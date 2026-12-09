import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { SECTIONS, getPublishedWriteups } from "@/lib/content";
import { visibleProjects } from "@/lib/projects";

// Published posts only, in every environment.
export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPublishedWriteups();
  const tags = [...new Set(posts.flatMap((w) => w.tags))];
  const sections = Object.values(SECTIONS).filter((s) => posts.some((w) => w.sectionDir === s.dir));
  const paths = [
    "/",
    "/writeups",
    "/projects",
    "/contact",
    "/writeups/tags",
    ...visibleProjects().flatMap((p) => (p.page ? [p.page] : [])),
    ...sections.map((s) => `/writeups/${s.dir}`),
    ...tags.map((t) => `/writeups/tags/${t}`),
  ];
  return [
    ...paths.map((p) => ({ url: `${SITE_URL}${p === "/" ? "" : p}` })),
    ...posts.map((w) => ({ url: `${SITE_URL}${w.href}`, ...(w.date ? { lastModified: w.date } : {}) })),
  ];
}
