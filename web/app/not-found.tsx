import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import styles from "./connexion/connexion.module.css";

export const metadata: Metadata = {
  title: "Page introuvable — PMO Laboratory",
  description: "Cette page n'existe pas ou n'existe plus.",
};

/** Page 404 : GitHub Pages l'affiche pour toute adresse inconnue. */
export default function PageIntrouvable() {
  return (
    <div>
      <Nav />
      <main id="contenu" className={styles.section}>
        <div className={styles.grid} />
        <div className={styles.pulse} />
        <div className={styles.content}>
          <div className={styles.eyebrow}>Erreur 404</div>
          <h1 className={styles.title}>Cette page n&apos;existe pas</h1>
          <p className={styles.lead}>
            L&apos;adresse a changé, ou elle comporte une faute de frappe. Si vous cherchiez les modèles gratuits ou le
            profil de Claire Van De Sype, ils sont sur <a href="https://clairevandesype.com/">clairevandesype.com</a>.
          </p>
          <div className={styles.aide}>
            <span>
              <a href="/">Accueil</a> · <a href="/outil">L&apos;outil</a> · <a href="/tarifs">Tarifs</a> ·{" "}
              <a href="/ressources">Ressources</a>
            </span>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
