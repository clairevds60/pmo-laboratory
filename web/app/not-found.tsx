import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import SansBarreFinale from "@/components/SansBarreFinale";
import styles from "./connexion/connexion.module.css";

export const metadata: Metadata = {
  title: "Page introuvable — PMO Laboratory",
  description: "Cette page n’existe pas ou n’existe plus.",
  // une page d'erreur n'a pas d'adresse officielle (sinon elle hérite de « /_not-found »)
  alternates: { canonical: null },
  // ni d'adresse de partage : sans « url », la balise og:url n'est pas écrite
  openGraph: { type: "website", locale: "fr_FR", siteName: "PMO Laboratory" },
};

/** Page 404 : GitHub Pages l'affiche pour toute adresse inconnue. */
export default function PageIntrouvable() {
  return (
    <div>
      <SansBarreFinale />
      <Nav />
      <main id="contenu" className={styles.section}>
        <div className={styles.grid} />
        <div className={styles.pulse} />
        <div className={styles.content}>
          <div className={styles.eyebrow}>Erreur 404</div>
          <h1 className={styles.title}>Cette page n’existe pas</h1>
          <p className={styles.lead}>
            L’adresse a changé, ou elle comporte une faute de frappe. Si vous cherchiez les modèles, ils se demandent
            depuis la page <a href="/ressources">Ressources</a>&nbsp;; les guides et le profil de Claire Van De Sype
            sont sur <a href="https://clairevandesype.com/">clairevandesype.com</a>.
          </p>
          <div className={styles.aide}>
            <span>
              <a href="/">Accueil</a> · <a href="/outil">L’outil</a> · <a href="/tarifs">Tarifs</a> ·{" "}
              <a href="/ressources">Ressources</a>
            </span>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
