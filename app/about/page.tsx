import type { Metadata } from "next";
import { ArrowIcon, PageFrame } from "@/components/SiteShell";
import { sitePath } from "@/data/site";

export const metadata: Metadata = { title: "À propos | Étienne Mary", description: "Ingénieur en robotique et doctorant, à l’interface entre systèmes physiques et intelligence artificielle." };

const toolbox = [
  ["Langages", "Python · C · C++ · SQL · JavaScript / TypeScript · PHP - Laravel"],
  ["IA & vision", "PyTorch · Transformers · LayoutLM · Détection d’objets · OpenCV"],
  ["Robotique", "ROS / ROS2 · Commande · Capteurs · Actionneurs · Automatisation"],
  ["Embarqué", "Microcontrôleurs · PCB · Communication série · Commande moteur"],
  ["Logiciel", "Docker · Git · PostgreSQL · Laravel · Linux"],
  ["Ingénierie", "SolidWorks · CATIA · Fusion 360"],
  ["Connaissances", "Protégé · OWL · Ontologies · Graphes de connaissances"],
];

const education = [
  { dates: "2024—2025", place: "Sorbonne Université · Paris", title: "Master Systèmes avancés et robotique", detail: "Deep learning, robotique mobile, simulation physique et robots manipulateurs." },
  { dates: "2022—2025", place: "Arts et Métiers · Châlons-en-Champagne & Paris", title: "Diplôme d’ingénieur", detail: "Mécanique, résistance des matériaux, électronique, robotique et cinétique." },
  { dates: "2020—2022", place: "Lycée Aux Lazaristes · Lyon", title: "CPGE TSI", detail: "23e au concours Centrale ; TIPE consacré à l’optimisation de l’angle de lancement d’un avion par catapulte." },
  { dates: "2018—2020", place: "Lycée Louis-Armand · Chambéry", title: "Bac STI2D SIN · Mention très bien", detail: "Projet de fin d’année : conception d’une voiture solaire de compétition." },
];

export default function AboutPage() {
  return <PageFrame><main>
    <section className="page-hero about-hero shell"><p className="eyebrow">À propos</p><h1>Un ingénieur entre le système physique et l’intelligence qui le pilote.</h1><p>Je conçois des systèmes d’ingénierie complets — des capteurs, de l’électronique et du logiciel embarqué à la vision par ordinateur, au machine learning et aux architectures numériques.</p></section>
    <section className="philosophy case-surface"><div className="shell"><p className="eyebrow">Philosophie d’ingénierie</p><h2>Je m’intéresse avant tout aux systèmes dans lesquels le logiciel doit comprendre le monde physique et interagir avec lui.</h2><div className="philosophy-flow">{["Mécanique", "Électronique", "Logiciel embarqué", "Données", "IA", "Décision"].map((item,i)=><div key={item}><span>0{i+1}</span><strong>{item}</strong>{i<5&&<i>→</i>}</div>)}</div></div></section>
    <section className="case-section shell timeline-section"><div><p className="eyebrow">Parcours</p><h2>Construit autour des systèmes multidisciplinaires.</h2></div><div className="timeline"><article><span>Aujourd’hui</span><div><small>Arts et Métiers — I2M</small><h3>Doctorant</h3><p>Numérisation des aéronefs, intelligence documentaire, ingénierie des connaissances et circularité.</p></div></article><article><span>Industrie</span><div><small>AXL Technologies · 2025</small><h3>Ingénieur R&D en robotique</h3><p>Développement et intégration du système robotique d’assistance Sisyfbots.</p></div></article><article><span>Indépendant</span><div><small>Depuis 2020</small><h3>Développeur freelance</h3><p>Conception et programmation de sites web et d’outils logiciels pour des clients.</p></div></article></div></section>
    <section className="case-section case-surface"><div className="shell"><div className="education-heading"><p className="eyebrow">Formation</p><h2>De l’ingénierie industrielle aux systèmes avancés.</h2></div><div className="education-grid">{education.map((item)=><article key={item.dates}><span>{item.dates}</span><small>{item.place}</small><h3>{item.title}</h3><p>{item.detail}</p></article>)}</div></div></section>
    <section className="case-section"><div className="shell toolbox-layout"><div><p className="eyebrow">Boîte à outils technique</p><h2>Des outils reliés à des projets concrets.</h2><p className="muted">Pas de scores arbitraires : cette sélection s’appuie sur mon parcours et sur des contributions démontrables dans les projets présentés.</p></div><div className="toolbox-list">{toolbox.map(([category, items])=><div key={category}><strong>{category}</strong><span>{items}</span></div>)}</div></div></section>
    <section className="about-cta shell"><h2>Besoin d’un ingénieur capable de franchir la frontière matériel–logiciel ?</h2><a href={sitePath("/contact")} className="button button-primary">Échangeons <ArrowIcon /></a></section>
  </main></PageFrame>;
}
