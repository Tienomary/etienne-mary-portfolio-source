import { ProjectCard } from "@/components/ProjectCard";
import { ArrowIcon, Metric, PageFrame, SectionHeading } from "@/components/SiteShell";
import { projects } from "@/data/projects";
import { sitePath } from "@/data/site";

const expertise = [
  { n: "01", title: "Robotique & mécatronique", text: "Architectures robotiques, actionneurs, capteurs, intégration mécanique, automatisation et prototypage de systèmes.", refs: "Sisyfbots · Inspection laser" },
  { n: "02", title: "IA & vision par ordinateur", text: "Détection d’objets, compréhension documentaire, transformers, vision industrielle et traitement géométrique d’images.", refs: "IA aéronautique · Inspection laser" },
  { n: "03", title: "Embarqué & électronique", text: "C embarqué, développement de PCB, communications série, commande moteur et intégration matériel–logiciel.", refs: "Sisyfbots" },
  { n: "04", title: "Logiciel & données", text: "Applications Python, SQL, PostgreSQL, Docker, API et chaînes reproductibles de traitement de données.", refs: "Plateforme aéronautique · Outils R&D" },
  { n: "05", title: "Ingénierie des connaissances", text: "Ontologies, graphes de connaissances, modélisation sémantique, savoir industriel structuré et jumeaux numériques.", refs: "Désassemblage numérique d’aéronefs" },
];

export default function Home() {
  return (
    <PageFrame>
      <main>
        <section className="hero">
          <div className="hero-graph" aria-hidden="true">
            {Array.from({ length: 18 }).map((_, i) => <i key={i} style={{ "--n": i } as React.CSSProperties} />)}
            <svg viewBox="0 0 800 520"><path d="M42 392 171 271 282 326 401 168 512 223 648 91 759 141M171 271 162 104M282 326 375 425M401 168 325 59M512 223 612 364M648 91 696 257" /></svg>
          </div>
          <div className="shell hero-inner">
            <p className="hero-kicker"><span /> Ingénieur en robotique & doctorant</p>
            <h1>Je conçois des systèmes intelligents qui relient <em>robotique, IA</em> et monde physique.</h1>
            <p className="hero-subtitle">Des capteurs et de la commande embarquée à la vision par ordinateur, au machine learning et aux architectures numériques industrielles.</p>
            <div className="hero-actions">
              <a href={sitePath("/projects")} className="button button-primary">Voir les projets <ArrowIcon /></a>
              <a href={sitePath("/about")} className="button button-secondary">À propos de moi</a>
            </div>
            <div className="hero-footer">
              <p>Systèmes physiques <span>→</span> Données <span>→</span> Intelligence <span>→</span> Action</p>
              <div><a href="https://www.linkedin.com/in/etienne-mary-b93572171/" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://www.malt.fr/profile/etiennemary1" target="_blank" rel="noreferrer">Malt ↗</a></div>
            </div>
          </div>
        </section>

        <section className="section projects-section">
          <div className="shell">
            <SectionHeading eyebrow="Projets sélectionnés / 2025—2026" title="Problèmes complexes. Systèmes complets." intro="Trois projets illustrent une même logique d’ingénierie à différentes échelles : comprendre le problème physique, structurer les données, construire l’intelligence, puis refermer la boucle." />
            <div className="featured-projects">
              {projects.filter((project) => project.featured).map((project) => <ProjectCard key={project.slug} project={project} />)}
            </div>
            <a href={sitePath("/projects")} className="button button-secondary all-projects">Voir tous les projets <ArrowIcon /></a>
          </div>
        </section>

        <section className="metrics-band">
          <div className="shell metrics-grid">
            <Metric value="1 390" label="Pages d’AMM" detail="Manuel aéronautique historique" />
            <Metric value="350" label="Pages d’entraînement" detail="Compréhension documentaire sur 3 AMMs" />
            <Metric value="15" label="Classes documentaires" detail="Régions sémantiques de page" />
            <Metric value="0,922" label="Score F1 général" detail="Sur jeu de test composé de 3 AMMs avec " />
          </div>
        </section>

        <section className="section expertise-section">
          <div className="shell expertise-layout">
            <div className="expertise-sticky">
              <p className="eyebrow">Ce que je construis</p>
              <h2>Une ingénierie qui traverse les frontières du système.</h2>
              <p>La valeur ne vient pas de la maîtrise d’outils isolés, mais de la capacité à faire fonctionner mécanique, électronique, logiciel et intelligence comme un seul système.</p>
            </div>
            <div className="expertise-list">
              {expertise.map((item) => (
                <article key={item.n}><span>{item.n}</span><div><h3>{item.title}</h3><p>{item.text}</p><small>{item.refs}</small></div></article>
              ))}
            </div>
          </div>
        </section>

        <section className="current-section">
          <div className="shell current-grid">
            <div><p className="eyebrow">En ce moment</p><span className="status-line"><i /> Recherche en cours</span></div>
            <div><h2>Architectures numériques pour la fin de vie et la circularité des aéronefs.</h2><p>Doctorant à Arts et Métiers / I2M, je conçois une architecture pilotée par l’IA qui transforme les connaissances historiques de maintenance en une aide traçable au désassemblage sélectif.</p><a href={sitePath("/research")} className="text-link">Découvrir la recherche <ArrowIcon /></a></div>
          </div>
        </section>
      </main>
    </PageFrame>
  );
}
