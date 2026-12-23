import { ProjectCard } from "@/components/ProjectCard";
import { Publications } from "@/components/Publications";
import { Arrow, PageFrame } from "@/components/SiteShell";
import { Sketchbook } from "@/components/Sketchbook";
import { SectionLink } from "@/components/SectionLink";
import { projects } from "@/data/projects";
import { sitePath } from "@/data/site";

export default function Home() {
  return (
    <PageFrame active="/">
      <section className="hero shell">
        <div className="intro">
          <p className="location mono">
            <svg width="16" height="18" viewBox="0 0 20 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M18 10c0 5-8 12-8 12S2 15 2 10a8 8 0 1 1 16 0Z" /><circle cx="10" cy="10" r="2.7" />
            </svg>
            Bordeaux, France
          </p>
          <h1>Étienne Mary<span>.</span></h1>
          <p className="role">Ingénieur en robotique &amp; doctorant</p>
          <p className="lead">Je conçois des robots et des systèmes de vision. À Arts et Métiers, j’étudie comment l’IA peut aider à récupérer les pièces d’aéronefs en fin de vie.</p>
          <div className="actions">
            <SectionLink id="projets" className="button primary">Voir mes projets <Arrow direction="down" /></SectionLink>
            <a href={sitePath("/research")} className="button">Ma recherche <Arrow /></a>
          </div>
        </div>
        <Sketchbook />
      </section>
      <section className="shell block" id="projets" tabIndex={-1}>
        <div className="section-title">
          <h2>Projets sélectionnés</h2>
          <a href={sitePath("/projects")} className="text-link">Tous les projets <Arrow direction="right" /></a>
        </div>
        <div className="projects-grid">
          {projects.filter((project) => project.featured).map((project) => <ProjectCard key={project.slug} project={project} />)}
        </div>
      </section>
      <Publications home />
      <section className="shell block split">
        <h2>Mon parcours</h2>
        <div className="prose">
          <p>Au lycée, j’ai travaillé sur une voiture solaire. En prépa, c’était une catapulte pour planeur. Depuis, je garde le même goût pour le moment où l’on quitte l’écran pour essayer le prototype.</p>
          <a href={sitePath("/about")} className="text-link">À propos de moi <Arrow /></a>
        </div>
      </section>
    </PageFrame>
  );
}
