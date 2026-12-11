import type { Metadata, Viewport } from "next";
import { Montserrat, IBM_Plex_Mono } from "next/font/google";
import { SITE } from "@/components/site";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-mono",
  display: "swap",
  // pas de préchargement : la plupart des pages n'affichent aucun texte dans cette police
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: "PMO Laboratory — Vos projets, leur charge, vos arbitrages.",
  description:
    "L’outil PPM en ligne pour piloter un portefeuille de projets : portefeuille, charge, arbitrage, risques, budget. Abonnement SaaS, à partir de 39 € HT / mois.",
  // "./" : chaque page donne sa propre adresse
  alternates: { canonical: "./" },
  // titre et description du partage : ceux de chaque page ; image : opengraph-image.jpg
  openGraph: { type: "website", locale: "fr_FR", siteName: "PMO Laboratory", url: "./" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0c0618" };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${montserrat.variable} ${plexMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
