import { siteBasePath, sitePath } from "@/data/site";
import { Arrow } from "./SiteShell";

const documents = [
  {
    type: "Article de conférence",
    title: "Intégration du contexte inter-pages pour la classification sémantique multimodale de documents techniques industriels",
    info: "E. Mary, N. Perry, J. Pailhes et D. Scaravetti",
    summary: "Une procédure se poursuit souvent sur plusieurs pages. Nous étudions ce que ce découpage change pour un système qui doit reconnaître le rôle de chaque passage.",
    file: "article-conference",
    link: "Lire l’article",
    pages: "8 pages",
  },
  {
    type: "Comité de suivi individuel",
    title: "Synthèse du CSI de première année",
    info: "Étienne Mary · Janvier à juillet 2026",
    summary: "Je reviens sur mes premiers essais de lecture automatique des manuels de maintenance et sur les questions qui restent ouvertes pour les équipes de démantèlement.",
    file: "synthese-csi-2026",
    link: "Lire la synthèse",
    pages: "1 page",
  },
];

export function Publications({ home = false }: { home?: boolean }) {
  return (
    <section className="shell block" id="travaux">
      <div className="section-title">
        <h2>{home ? "Travaux de recherche" : "Article et rapport"}</h2>
        {home && <a className="text-link" href={sitePath("/research")}>Découvrir ma thèse <Arrow direction="right" /></a>}
      </div>
      {documents.map((doc) => (
        <article className="document" key={doc.file}>
          <div className="mono doc-type">{doc.type}<span>2026</span></div>
          <div>
            <h3>{doc.title}</h3>
            <p>{doc.info}</p>
            {!home && <p className="document-summary">{doc.summary}</p>}
          </div>
          <a className="document-link" target="_blank" rel="noreferrer" href={`${siteBasePath}/documents/${doc.file}.pdf`}>
            <span className="text-link">{doc.link} <Arrow /></span>
            <span className="mono">PDF · {doc.pages}</span>
          </a>
        </article>
      ))}
    </section>
  );
}
