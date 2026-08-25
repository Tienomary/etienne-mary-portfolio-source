import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Étienne Mary — Ingénieur en robotique & IA",
  description: "Ingénieur en robotique et doctorant, je conçois des systèmes complets en vision par ordinateur, IA, électronique embarquée et R&D industrielle.",
  openGraph: {
    title: "Étienne Mary — Ingénieur en robotique & IA",
    description: "Systèmes physiques → Données → Intelligence → Action",
    type: "website",
    images: [{ url: `${basePath}/og.png`, width: 1200, height: 630, alt: "Étienne Mary — Robotique, IA, vision par ordinateur et systèmes avancés" }],
  },
  twitter: { card: "summary_large_image", title: "Étienne Mary — Ingénieur en robotique & IA", description: "Systèmes physiques → Données → Intelligence → Action", images: [`${basePath}/og.png`] },
  icons: {
    icon: `${basePath}/favicon.svg`,
    shortcut: `${basePath}/favicon.svg`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
