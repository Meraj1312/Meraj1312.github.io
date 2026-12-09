import type { Metadata } from "next";

import { ProjectPage } from "@/components/site/project-page";
import { projects } from "@/content/projects";

const project = projects.find((p) => p.page === "/projects/ladderlogic")!;

export const metadata: Metadata = {
  title: project.name,
  description: project.description ?? undefined,
  alternates: { canonical: "/projects/ladderlogic" },
};

export default function LadderLogicPage() {
  return <ProjectPage project={project} />;
}
