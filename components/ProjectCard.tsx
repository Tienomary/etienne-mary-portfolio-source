import type { Project } from "@/data/projects";
import { sitePath } from "@/data/site";
import { ArrowIcon, ProjectVisual, TechList } from "./SiteShell";

export function ProjectCard({ project, compact = false }: { project: Project; compact?: boolean }) {
  const type = project.slug === "aircraft-digital-disassembly" ? "aircraft" : project.slug === "sisyfbots" ? "robot" : project.slug === "robotic-laser-inspection" ? "laser" : project.slug === "optimisation-catapultage-aeronef" ? "catapult" : "3d";
  return (
    <article className={`project-card accent-${project.accent} ${compact ? "compact" : ""}`}>
      <div className="project-card-copy">
        <div className="project-card-top"><span>{project.index}</span><span>{project.status}</span></div>
        <p className="project-eyebrow">{project.eyebrow}</p>
        <h3>{project.shortTitle}</h3>
        <p className="project-summary">{project.summary}</p>
        <TechList items={project.stack.slice(0, compact ? 4 : 7)} />
        <a href={sitePath(`/projects/${project.slug}`)} className="text-link">Découvrir l’étude de cas <ArrowIcon /></a>
      </div>
      <ProjectVisual type={type} />
    </article>
  );
}
