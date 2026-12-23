import type { Metadata } from "next";
import { Arrow, PageFrame } from "@/components/SiteShell";
import { email, profiles } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact | Étienne Mary",
  description: "Me joindre à Bordeaux pour une collaboration en robotique, un projet de développement ou une question sur ma recherche.",
};

export default function ContactPage() {
  return (
    <PageFrame active="/contact">
      <section className="shell page-hero contact">
        <div>
          <p className="kicker mono">Contact · Bordeaux, France</p>
          <h1>Écrivons-nous<span>.</span></h1>
          <p className="lead">Un prototype à tester, une idée de collaboration ou une question sur mes travaux&nbsp;? Le plus simple est de m’écrire directement.</p>
          <a className="email" href={`mailto:${email}`}>{email} <Arrow /></a>
        </div>
        <div className="profile-links">
          {profiles.map(([label, link]) => <a key={link} href={link} target="_blank" rel="noreferrer">{label}<Arrow /></a>)}
        </div>
      </section>
      <section className="shell block split">
        <h2>Travailler ensemble</h2>
        <div className="prose">
          <p>J’interviens en indépendant sur des projets de robotique, de vision par ordinateur et de développement logiciel. J’aime notamment concevoir des prototypes qui permettent de tester une idée en conditions réelles.</p>
          <p>Vous pouvez m’envoyer une photo du montage, un exemple de données ou simplement quelques lignes sur ce que vous cherchez à faire.</p>
        </div>
      </section>
    </PageFrame>
  );
}
