import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { AsyncLifecycle } from "@/components/visuals/AsyncLifecycle";
import { TraceMini } from "@/components/visuals/TraceMini";
import { ErrorTrackerMini } from "@/components/visuals/ErrorTrackerMini";
import { ProtocolLabel, TechnicalSurface } from "@/components/TechnicalPrimitives";
import { ProjectRouteLink } from "@/components/case-study/CaseStudyComponents";

function ProjectVisual({ slug }: { slug: Project["slug"] }) {
  if (slug === "asyncsim") return <AsyncLifecycle />;
  if (slug === "traceflow") return <TraceMini />;
  return <ErrorTrackerMini />;
}

export function ProjectFeature({ project }: { project: Project }) {
  const flagship = project.slug === "asyncsim";
  return (
    <article className={`project-feature project-feature--${project.slug} ${flagship ? "project-feature--flagship" : ""}`}>
      <div className="project-feature__copy">
        <div className="technical-label section-label">{project.index} / {project.category}</div>
        <h3>{project.title}</h3>
        <p className="project-subtitle">{project.subtitle}</p>
        <p>{project.description}</p>
        <div className="project-tech" aria-label={`${project.title} technologies`}>
          {project.technologies.slice(0, flagship ? 6 : 5).map((tech) => <ProtocolLabel key={tech}>{tech}</ProtocolLabel>)}
        </div>
        <div className="project-actions">
          <ProjectRouteLink className="text-link text-link--strong" to={project.route}>View Case Study</ProjectRouteLink>
          <a className="text-link" href={project.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} /></a>
        </div>
      </div>
      <TechnicalSurface className="project-feature__visual"><ProjectVisual slug={project.slug} /></TechnicalSurface>
    </article>
  );
}
