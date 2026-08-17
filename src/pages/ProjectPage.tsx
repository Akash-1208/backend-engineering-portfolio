import type { Project } from "@/data/projects";
import { AsyncSimPage } from "@/pages/AsyncSimPage";
import { TraceFlowPage } from "@/pages/TraceFlowPage";
import { ErrorTrackerPage } from "@/pages/ErrorTrackerPage";

export function ProjectPage({ project }: { project: Project }) {
  if (project.slug === "asyncsim") return <AsyncSimPage project={project}/>;
  if (project.slug === "traceflow") return <TraceFlowPage project={project}/>;
  return <ErrorTrackerPage project={project}/>;
}
