"use client";

import { useState } from "react";
import { categories, projects } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";

export function ProjectList() {
  const [filter, setFilter] = useState("Tous");
  const visible = projects.filter((project) => filter === "Tous" || project.tags.includes(filter));

  return (
    <section className="shell project-index" aria-label="Liste des projets">
      <div className="filters" role="group" aria-label="Filtrer les projets">
        {categories.map((category) => (
          <button key={category} aria-pressed={filter === category} onClick={() => setFilter(category)}>
            {category}
          </button>
        ))}
      </div>
      <div className="projects-grid" aria-live="polite">
        {visible.map((project) => <ProjectCard key={project.slug} project={project} />)}
      </div>
    </section>
  );
}
