import Image from "next/image";
import type { Project } from "@/data/projects";
import { siteBasePath, sitePath } from "@/data/site";
import { Arrow } from "./SiteShell";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <a href={sitePath(`/projects/${project.slug}`)}>
        <div className="project-cover">
          <Image src={`${siteBasePath}/images/${project.image}.webp`} alt="" width={900} height={600} unoptimized />
        </div>
        <p className="mono">{project.label}</p>
        <div className="card-title"><h3>{project.shortTitle}</h3><Arrow /></div>
        <p>{project.summary}</p>
      </a>
    </article>
  );
}
