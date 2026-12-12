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
    "L’outil PPM pour piloter un portefeuille de projets : portefeuille, charge, arbitrage, risques, budget. Démonstration en ligne, abonnement à venir (tarifs prévus à partir de 39 € HT / mois).",
  // "./" : chaque page donne sa propre adresse
  alternates: { canonical: "./" },
  // titre et description du partage : ceux de chaque page ; image : opengraph-image.jpg
  openGraph: { type: "website", locale: "fr_FR", siteName: "PMO Laboratory", url: "./" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0c0618" };

/**
 * Politique de sécurité du contenu « de périmètre » : la page ne charge et n'envoie rien ailleurs que sur ce site,
 * sauf les logos lus sur clairevandesype.com. Elle n'arrête pas un script injecté dans la page ('unsafe-inline'
 * reste nécessaire : Next écrit des scripts dans chaque page). Les exports de l'outil (lien « blob: » avec
 * « download ») et le stockage du navigateur ne dépendent pas de cette politique.
 * En développement, Next a besoin de plus : pas de balise.
 */
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https://clairevandesype.com",
  "font-src 'self'",
  "connect-src 'self'",
  "frame-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${montserrat.variable} ${plexMono.variable}`}>
      <head>{process.env.NODE_ENV === "production" ? <meta httpEquiv="Content-Security-Policy" content={CSP} /> : null}</head>
      <body>{children}</body>
    </html>
  );
}
