import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { JOURS_DEMO } from "@/components/connexion/demo";
import { EDITEUR } from "@/components/editeur";
import FormulaireConnexion from "./FormulaireConnexion";
import styles from "./connexion.module.css";

export const metadata: Metadata = {
  title: "Connexion — PMO Laboratory",
  description:
    "Connectez-vous à la démonstration de l’outil PPM PMO Lab : portefeuille, charge, arbitrages, risques et budget.",
  robots: { index: false, follow: false },
};

export default function ConnexionPage() {
  return (
    <div>
      <Nav />
      <main id="contenu" className={styles.section}>
        <div className={styles.grid} />
        <div className={styles.pulse} />
        <div className={styles.content}>
          <div className={styles.eyebrow}>Accès à la démonstration</div>
          <h1 className={styles.title}>Connexion à l’outil</h1>
          <p className={styles.lead}>
            Un portefeuille d’exemple, ses arbitrages et ses comités, au même endroit. Vos changements restent
            dans ce navigateur.
          </p>
          <FormulaireConnexion />
          <div className={styles.aide}>
            <span>
              Pas encore d’accès&nbsp;? <a href="/atelier#demo">Demander une démo</a>&nbsp;: l’accès est ouvert après
              l’appel, pour {JOURS_DEMO}&nbsp;jours.
            </span>
            <span>
              Identifiant ou mot de passe perdu&nbsp;?{" "}
              <a href={`mailto:${EDITEUR.courriel}?subject=${encodeURIComponent("Accès à l'outil PMO Lab")}`}>
                Écrivez-nous
              </a>
            </span>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
