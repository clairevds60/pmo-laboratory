import { JOURS_DEMO } from "@/components/connexion/demo";
import styles from "./OutilCta.module.css";

export default function OutilCta() {
  return (
    <div className={styles.section}>
      <div className={styles.grid} />
      <div className={styles.content}>
        <h2 className={styles.title}>Voyez-le tourner sur un portefeuille d’exemple</h2>
        <p className={styles.lead}>
          Trente minutes, notre écran, vos questions. Aucun fichier à nous envoyer, aucune préparation — et, après
          l’appel, un accès à la démonstration pendant {JOURS_DEMO}&nbsp;jours.
        </p>
        <div className={styles.actions}>
          <a href="/atelier#demo" className={styles.btnPrimary}>
            Demander une démo
          </a>
          <a href="/tarifs" className={styles.btnSecondary}>
            Voir les tarifs
          </a>
        </div>
      </div>
    </div>
  );
}
