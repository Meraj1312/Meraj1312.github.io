import type { Metadata } from "next";

import { AlertStackArchitecture } from "@/components/site/alertstack-architecture";
import { Panel } from "@/components/site/panel";
import { ProjectPage } from "@/components/site/project-page";
import { alertstackArchitecture as A } from "@/content/artifacts";
import { projects } from "@/content/projects";

const project = projects.find((p) => p.page === "/projects/alertstack-ot")!;

export const metadata: Metadata = {
  title: project.name,
  description: project.description ?? A.subtitle,
  alternates: { canonical: "/projects/alertstack-ot" },
};

export default function AlertStackPage() {
  return (
    <ProjectPage project={project}>
      <Panel id="architecture" title="Architecture" aside="Redrawn from my diagram">
        <AlertStackArchitecture />
        <p className="caption">
          {A.subtitle}. Lab traffic → sensors → API → storage → dashboard.
        </p>
      </Panel>
    </ProjectPage>
  );
}
