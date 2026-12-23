import type { Metadata } from "next";
import { siteUrl } from "@/data/site";
import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "./globals.css";

const title = "Étienne Mary — Ingénieur en robotique & IA";
const description = "Ingénieur en robotique et doctorant à Arts et Métiers, à Bordeaux. Mes projets en robotique, vision et aéronautique, et mes travaux de recherche.";
const cover = `${siteUrl}/partage.png`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
    title, description, type: "website", locale: "fr_FR",
    images: [{ url: cover, width: 1200, height: 630, alt: "Étienne Mary — Robotique et recherche à Bordeaux" }],
  },
  twitter: { card: "summary_large_image", title, description, images: [cover] },
  icons: { icon: `${siteUrl}/favicon.svg` },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="fr"><body>{children}</body></html>;
}
