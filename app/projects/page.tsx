"use client";

import { useState } from "react";
import { PageFrame } from "@/components/SiteShell";
import { ProjectCard } from "@/components/ProjectCard";
import { categories, projects } from "@/data/projects";

export default function ProjectsPage() {
  const [filter, setFilter] = useState("Tous");
  const visible = filter === "Tous" ? projects : projects.filter((project) => project.tags.includes(filter));
  return (
    <PageFrame>
      <main>
        <section className="page-hero shell">
          <p className="eyebrow">Sélection de projets d’ingénierie</p>
          <h1>Des projets construits autour de contraintes réelles.</h1>
          <p>Des études de cas en robotique, IA industrielle, vision par ordinateur, systèmes embarqués et ingénierie des connaissances. Les contributions et les limites sont présentées explicitement.</p>
        </section>
        <section className="shell projects-index">
          <div className="filter-row" role="group" aria-label="Filtrer les projets">
            {categories.map((category) => <button key={category} className={filter === category ? "active" : ""} onClick={() => setFilter(category)}>{category}</button>)}
          </div>
          <div className="projects-grid">
            {visible.map((project) => <ProjectCard key={project.slug} project={project} compact />)}
          </div>
          {visible.length === 0 && <p className="empty-state">Aucune étude de cas publiée dans cette catégorie pour le moment.</p>}
        </section>
      </main>
    </PageFrame>
  );
}
