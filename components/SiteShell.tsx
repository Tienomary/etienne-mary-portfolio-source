import { sitePath } from "@/data/site";

const navigation = [
  ["Projets", "/projects"],
  ["Recherche", "/research"],
  ["À propos", "/about"],
  ["Contact", "/contact"],
] as const;

export function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4 10h11M10.5 4.5 16 10l-5.5 5.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="shell nav-inner">
        <a href={sitePath("/")} className="wordmark" aria-label="Étienne Mary — Accueil">
          <span className="wordmark-dot" />
          <span>ÉTIENNE MARY</span>
        </a>
        <nav className="nav-links" aria-label="Navigation principale">
          {navigation.map(([label, href]) => (
            <a key={href} href={sitePath(href)}>{label}</a>
          ))}
        </nav>
        <a href={sitePath("/contact")} className="nav-cta">Démarrer un projet <ArrowIcon /></a>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <p className="footer-name">Étienne Mary</p>
          <p>Robotique · IA · Vision par ordinateur · Systèmes avancés</p>
        </div>
        <div>
          <p>Bordeaux, France</p>
          <p className="footer-note">Systèmes physiques → Données → Intelligence → Action</p>
        </div>
        <div className="footer-links">
          <a href="mailto:etienne.mary@outlook.fr">Email</a>
          <a href="https://www.linkedin.com/in/etienne-mary-b93572171/" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="https://www.malt.fr/profile/etiennemary1" target="_blank" rel="noreferrer">Malt</a>
          <a href={sitePath("/contact")}>Contact</a>
        </div>
      </div>
    </footer>
  );
}

export function PageFrame({ children }: { children: React.ReactNode }) {
  return <><SiteHeader />{children}<SiteFooter /></>;
}

export function SectionHeading({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {intro && <p className="section-intro">{intro}</p>}
    </div>
  );
}

export function TechList({ items }: { items: string[] }) {
  return <ul className="tech-list">{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}

export function Metric({ value, label, detail }: { value: string; label: string; detail?: string }) {
  return <div className="metric"><strong>{value}</strong><span>{label}</span>{detail && <small>{detail}</small>}</div>;
}

export function ProjectVisual({ type }: { type: "aircraft" | "robot" | "laser" | "3d" | "catapult" }) {
  if (type === "aircraft") return (
    <div className="project-visual aircraft-visual" aria-label="Illustration d’une architecture d’extraction de connaissances aéronautiques">
      <div className="doc-page"><i /><i /><i /><i /><span>AMM</span></div>
      <div className="signal-lines"><i /><i /><i /></div>
      <div className="network-nodes"><i /><i /><i /><i /><i /><i /><i /></div>
      <p>DOCUMENT → CONNAISSANCE</p>
    </div>
  );
  if (type === "robot") return (
    <div className="project-visual robot-visual" aria-label="Illustration d’une architecture de système robotique">
      <div className="robot-rail"><i /><i /></div><div className="robot-arm"><i /><b /></div>
      <div className="robot-grid" /><p>SYSTÈME MÉCATRONIQUE</p>
    </div>
  );
  if (type === "laser") return (
    <div className="project-visual laser-visual" aria-label="Illustration de métrologie laser">
      <div className="laser-wall" /><div className="laser-beam" /><div className="laser-scan"><i /><i /><i /><i /><i /></div>
      <p>LUMIÈRE STRUCTURÉE</p>
    </div>
  );
  if (type === "catapult") return (
    <div className="project-visual catapult-visual" aria-label="Illustration d’une catapulte instrumentée lançant un planeur">
      <div className="catapult-ground" />
      <div className="catapult-rail"><i /><i /><i /></div>
      <div className="catapult-spring" />
      <div className="catapult-glider"><i /><b /></div>
      <div className="catapult-trajectory"><i /><i /><i /><i /><i /><i /></div>
      <span>45°</span>
      <p>MODÈLE ↔ EXPÉRIENCE</p>
    </div>
  );
  return (
    <div className="project-visual cloud-visual" aria-label="Illustration d’un nuage de points 3D">
      {Array.from({ length: 28 }).map((_, i) => <i key={i} style={{ "--i": i } as React.CSSProperties} />)}
      <p>CHAMP GAUSSIEN 3D</p>
    </div>
  );
}
