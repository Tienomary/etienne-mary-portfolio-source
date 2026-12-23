import type { Metadata } from "next";
import { ProjectList } from "@/components/ProjectList";
import { ContactLink, PageFrame } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Projets | Étienne Mary",
  description: "Mes travaux de recherche, prototypes et expériences en robotique, mécanique, vision par ordinateur et rendu 3D.",
};

export default function ProjectsPage() {
  return (
    <PageFrame active="/projects">
      <section className="shell page-hero">
        <p className="kicker mono">Prototypes et études</p>
        <h1>Mes projets<span>.</span></h1>
        <p className="lead">De mes premiers essais de catapulte en prépa à mes travaux sur les aéronefs, voici les questions que j’ai explorées et les prototypes que j’ai construits.</p>
      </section>
      <ProjectList />
      <ContactLink />
    </PageFrame>
  );
}
