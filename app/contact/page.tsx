import type { Metadata } from "next";
import { PageFrame } from "@/components/SiteShell";

export const metadata: Metadata = { title: "Contact | Étienne Mary", description: "Échangez avec Étienne Mary autour de projets d’ingénierie, d’IA, de vision par ordinateur et de R&D industrielle." };

const services = [
  ["Vision par ordinateur", "Détection, inspection industrielle, traitement d’images et prototypes géométriques."],
  ["Prototypage IA", "Chaînes de machine learning, intelligence documentaire et preuves de concept."],
  ["Automatisation industrielle", "Outils Python, pipelines de données et automatisation de processus."],
  ["Robotique", "Intégration de capteurs, commande embarquée et prototypes robotiques."],
  ["R&D technique", "Prototypage rapide, études d’architecture et travaux de faisabilité."],
];

export default function ContactPage() {
  return <PageFrame><main>
    <section className="contact-hero shell"><div><p className="eyebrow">Contact / Bordeaux, France</p><h1>Construisons quelque chose d’utile.</h1><p>Disponible pour une sélection de projets en ingénierie, IA, vision par ordinateur et R&D industrielle.</p></div><div className="contact-links"><a href="https://www.malt.fr/profile/etiennemary1" target="_blank" rel="noreferrer"><span>Malt</span><strong>Profil freelance ↗</strong></a><a href="https://www.linkedin.com/in/etienne-mary-b93572171/" target="_blank" rel="noreferrer"><span>LinkedIn</span><strong>Contact professionnel ↗</strong></a><a href="mailto:etienne.mary@outlook.fr"><span>Email</span><strong>etienne.mary@outlook.fr ↗</strong></a></div></section>
    <section className="contact-services case-surface"><div className="shell"><p className="eyebrow">Je peux vous aider sur</p><div className="service-list">{services.map(([title,text], i)=><article key={title}><span>0{i+1}</span><h2>{title}</h2><p>{text}</p></article>)}</div></div></section>
    <section className="contact-note shell"><p><strong>Pour un premier message efficace :</strong> décrivez le problème physique ou métier, les données disponibles, vos contraintes et ce qu’un prototype réussi devrait démontrer.</p></section>
  </main></PageFrame>;
}
