import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Arrow, PageFrame } from "@/components/SiteShell";
import { projects } from "@/data/projects";
import { siteBasePath, sitePath, siteUrl } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};
  const title = `${project.shortTitle} | Étienne Mary`;
  const description = project.summary;
  const images = [`${siteUrl}/images/${project.image}.webp`];
  return {
    title, description,
    openGraph: { title, description, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((project) => project.slug === slug);
  if (index < 0) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const tipe = slug === "optimisation-catapultage-aeronef";
  return (
    <PageFrame active="/projects">
      <article className="shell">
        <a className="back-link text-link" href={sitePath("/projects")}><Arrow direction="left" /> Tous les projets</a>
        <header className="case-header">
          <div>
            <p className="kicker mono">{project.label}</p>
            <h1>{project.title}</h1>
            <p className="lead">{project.summary}</p>
            <ul className="tools">{project.tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
          </div>
          <figure>
            <Image src={`${siteBasePath}/images/${project.image}.webp`} alt={tipe ? "Maquette de la catapulte avec son rail incliné et son électronique de mesure." : ""} width={1100} height={740} priority unoptimized />
            <figcaption className="mono">{tipe ? "Photo du prototype · TIPE" : "Illustration du sujet"}</figcaption>
          </figure>
        </header>
        {project.sections.map(({ title, paragraphs }) => (
          <section className="block split" key={title}>
            <h2>{title}</h2>
            <div className="prose">{paragraphs.map((text) => <p key={text}>{text}</p>)}</div>
          </section>
        ))}
        {slug === "aircraft-digital-disassembly" && (
          <section className="block split">
            <h2>Pour aller plus loin</h2>
            <div><a className="button primary" href={sitePath("/research") + "#travaux"}>Article et synthèse du CSI <Arrow /></a></div>
          </section>
        )}
        {tipe && <LaunchResults />}
      </article>
      <a className="shell next-project" href={sitePath(`/projects/${next.slug}`)}>
        <span className="mono">Projet suivant</span><strong>{next.shortTitle}</strong><Arrow direction="right" />
      </a>
    </PageFrame>
  );
}

function LaunchResults() {
  return (
    <section className="block split">
      <h2>La meilleure portée à 45°</h2>
      <div className="prose">
        <p>Pour les trois angles testés, j’ai utilisé la vitesse mesurée au départ pour calculer la portée et la hauteur maximale. À 45°, le planeur parcourt environ 3 m sur les images, contre 2,87 m dans la simulation.</p>
        <table aria-label="Résultats des trois lancements">
          <thead><tr><th>Angle</th><th>Vitesse</th><th>Portée</th><th>Hauteur</th></tr></thead>
          <tbody>
            <tr><th>30°</th><td>5,4 m/s</td><td>2,37 m</td><td>0,39 m</td></tr>
            <tr><th>45°</th><td>5,2 m/s</td><td>2,87 m</td><td>0,92 m</td></tr>
            <tr><th>65°</th><td>4,6 m/s</td><td>1,57 m</td><td>0,99 m</td></tr>
          </tbody>
        </table>
        <a className="text-link" href={`${siteBasePath}/tipe-catapultage-aeronef.pdf`} download>
          Télécharger le TIPE (PDF, 23 pages) <Arrow direction="down" />
        </a>
      </div>
    </section>
  );
}
