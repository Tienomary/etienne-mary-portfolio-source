import Image from "next/image";
import { SectionLink } from "./SectionLink";
import { email, profiles, siteBasePath, sitePath } from "@/data/site";

const navigation = [
  ["Accueil", "/"],
  ["Projets", "/projects"],
  ["Recherche", "/research"],
  ["À propos", "/about"],
] as const;

export function Arrow({ direction = "up" }: { direction?: "up" | "down" | "right" | "left" }) {
  return (
    <svg className={`arrow ${direction}`} width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 12h17M13 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Monogram() {
  return (
    <a className="monogram" href={sitePath("/")} aria-label="Étienne Mary — Accueil">
      <Image src={`${siteBasePath}/favicon.svg`} alt="" width={60} height={38} unoptimized />
    </a>
  );
}

type Section = typeof navigation[number][1] | "/contact";

function SiteHeader({ active }: { active: Section }) {
  const links = navigation.map(([label, href]) => (
    <a key={href} href={sitePath(href)} aria-current={active === href ? "page" : undefined}>{label}</a>
  ));

  return (
    <header className="site-header">
      <SectionLink className="skip" id="contenu">Aller au contenu</SectionLink>
      <div className="shell nav-inner">
        <Monogram />
        <nav className="desktop-nav" aria-label="Navigation principale">{links}</nav>
        <a href={sitePath("/contact")} aria-current={active === "/contact" ? "page" : undefined} className="button header-contact">
          Me contacter <Arrow />
        </a>
        <details className="mobile-menu">
          <summary aria-label="Menu de navigation"><span /></summary>
          <nav aria-label="Navigation mobile">{links}</nav>
        </details>
      </div>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-row">
        <Monogram />
        <span>Étienne Mary · Bordeaux, France</span>
        <div className="footer-links">
          <a href={`mailto:${email}`}>E-mail <Arrow /></a>
          {profiles.map(([label, link]) => <a key={link} href={link} target="_blank" rel="noreferrer">{label} <Arrow /></a>)}
        </div>
      </div>
    </footer>
  );
}

export function PageFrame({ active, children }: { active: Section; children: React.ReactNode }) {
  return (
    <>
      <SiteHeader active={active} />
      <main id="contenu" tabIndex={-1}>{children}</main>
      <SiteFooter />
    </>
  );
}

export function ContactLink() {
  return (
    <section className="shell contact-strip">
      <h2>Un projet, une question<span> ?</span></h2>
      <a href={sitePath("/contact")} className="button primary">Me contacter <Arrow /></a>
    </section>
  );
}
