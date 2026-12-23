import type { Metadata } from "next";
import Image from "next/image";
import { PageFrame, ContactLink } from "@/components/SiteShell";
import { Publications } from "@/components/Publications";
import { siteBasePath } from "@/data/site";

export const metadata: Metadata = {
  title: "Recherche | Étienne Mary",
  description: "Ma thèse à Arts et Métiers sur le démantèlement des petits aéronefs, mon premier article de conférence et la synthèse de mon CSI.",
};

export default function ResearchPage() {
  return (
    <PageFrame active="/research">
      <section className="shell page-hero illustrated">
        <div>
          <p className="kicker mono">Doctorat · Arts et Métiers / I2M</p>
          <h1>Une seconde vie pour les pièces d’aéronefs<span>.</span></h1>
          <p className="lead">Lorsqu’un avion quitte le service, certaines pièces peuvent encore servir. Comment aider les équipes à les repérer et à les démonter sans les abîmer&nbsp;?</p>
        </div>
        <Image src={`${siteBasePath}/images/avion.webp`} width={1536} height={1024} alt="Dessin d’un avion léger dont le capot moteur est soulevé." unoptimized priority />
      </section>
      <Publications />
      <section className="shell block split">
        <h2>Du manuel à l’atelier</h2>
        <div className="prose">
          <p>Imaginez un mécanicien qui doit déposer une pièce. L’illustration est sur une page, les instructions sur la suivante, et une précaution importante apparaît quelques lignes plus haut. Comment s’assurer qu’il dispose de toutes les informations au bon moment&nbsp;?</p>
          <p>Ma thèse porte sur l’aide au démantèlement des petits aéronefs. J’étudie ce que l’intelligence artificielle peut apporter à la lecture des manuels de maintenance et comment la réalité mixte pourrait servir aux équipes dans l’atelier.</p>
          <p>Je mène ces travaux à l’Institut de mécanique et d’ingénierie de Bordeaux (I2M), à Arts et Métiers, sous la direction de Jérôme Pailhes et avec le co-encadrement de Dominique Scaravetti.</p>
        </div>
      </section>
      <ContactLink />
    </PageFrame>
  );
}
