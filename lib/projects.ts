import { projects, type Project } from "@/content/projects";
import { DEV } from "./env";

/** Drafts are visible in `next dev` only. */
export function visibleProjects(): Project[] {
  return projects.filter((p) => !p.draft || DEV);
}

export function featuredProjects(): Project[] {
  return visibleProjects().filter((p) => p.featured);
}
