import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import FormulaireConnexion from "./FormulaireConnexion";
import styles from "./connexion.module.css";

export const metadata: Metadata = {
  title: "Connexion — PMO Laboratory",
  description: "Connectez-vous à l'outil PPM PMO Lab : portefeuille, charge, arbitrages, risques et budget.",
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
          <div className={styles.eyebrow}>Espace client</div>
          <h1 className={styles.title}>Connexion à l&apos;outil</h1>
          <p className={styles.lead}>Votre portefeuille, vos arbitrages et vos comités, là où vous les avez laissés.</p>
          <FormulaireConnexion />
          <div className={styles.aide}>
            <span>
              Pas encore de compte ? <a href="/atelier#demo">Demander une démo</a>
            </span>
            <span>
              Identifiant ou mot de passe perdu ?{" "}
              <a href="mailto:claire.vandesype@pmo-laboratory.com?subject=Acc%C3%A8s%20%C3%A0%20l%27outil%20PMO%20Lab">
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
