import type { Metadata } from "next";
import Image from "next/image";
import { Arrow, PageFrame, ContactLink } from "@/components/SiteShell";
import { siteBasePath, sitePath } from "@/data/site";

export const metadata: Metadata = {
  title: "À propos | Étienne Mary",
  description: "Mon parcours d’ingénieur en robotique et de doctorant, de Chambéry à Bordeaux en passant par les Arts et Métiers et Sorbonne Université.",
};

const experience = [
  ["Depuis 2026", "Doctorant à Arts et Métiers", "Au laboratoire I2M de Bordeaux, je travaille sur le démantèlement des petits aéronefs et la récupération de leurs composants."],
  ["2026", "Enseignement", "J’ai donné 30 heures de cours de MATLAB à l’Université de Bordeaux et consacré 34 heures à l’encadrement d’un projet de conception et de dimensionnement d’éolienne à Arts et Métiers."],
  ["2025", "Ingénieur R&D en robotique", "Chez AXL Technologies, j’ai participé au développement de Sisyfbots, un robot d’assistance pour la construction."],
  ["Depuis 2020", "Développeur indépendant", "Je réalise des sites web et des outils logiciels pour mes clients."],
];

const education = [
  ["2024–2025", "Master Systèmes avancés et robotique", "Sorbonne Université, Paris. Robotique mobile, manipulation, simulation physique et apprentissage profond."],
  ["2022–2025", "Diplôme d’ingénieur", "Arts et Métiers, Châlons-en-Champagne et Paris. Mécanique, électronique et robotique."],
  ["2020–2022", "Classe préparatoire TSI", "Lycée Aux Lazaristes, Lyon. 23ᵉ au concours Centrale. TIPE sur le lancement d’un planeur par catapulte."],
  ["2018–2020", "Bac STI2D, spécialité SIN", "Lycée Louis-Armand, Chambéry. Mention très bien. Conception d’une voiture solaire de compétition."],
];

function Timeline({ title, entries }: { title: string; entries: string[][] }) {
  return (
    <section className="shell block split">
      <h2>{title}</h2>
      <div className="timeline">
        {entries.map(([dates, name, detail]) => (
          <article key={name}>
            <span className="mono">{dates}</span>
            <div><h3>{name}</h3><p>{detail}</p></div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <PageFrame active="/about">
      <section className="shell page-hero illustrated">
        <div>
          <p className="kicker mono">À propos</p>
          <h1>De Chambéry à Bordeaux<span>.</span></h1>
          <p className="lead">Je m’appelle Étienne. Ce qui me plaît dans la robotique, c’est de pouvoir passer de la conception d’une pièce à l’écriture du code qui va la mettre en mouvement. Aujourd’hui, je partage mon temps entre recherche, enseignement et développement.</p>
          <a className="text-link" href={sitePath("/projects")}>Voir mes projets <Arrow /></a>
        </div>
        <Image src={`${siteBasePath}/images/camera.webp`} alt="Dessin d’un objectif de caméra en vue éclatée." width={1536} height={1024} unoptimized priority />
      </section>
      <Timeline title="Expérience" entries={experience} />
      <Timeline title="Formation" entries={education} />
      <section className="shell block split">
        <h2>Mes outils</h2>
        <div className="prose">
          <p>Pour les prototypes, je dessine les pièces sous SolidWorks, CATIA ou Fusion 360. Je programme les microcontrôleurs en C et C++ et je travaille aussi avec ROS et ROS 2.</p>
          <p>Côté vision, j’utilise Python, OpenCV et PyTorch. Pour les outils web, je travaille notamment avec TypeScript, Laravel et PostgreSQL.</p>
        </div>
      </section>
      <ContactLink />
    </PageFrame>
  );
}
