import styles from "./Methode.module.css";
import section from "./section.module.css";
import SectionDivider from "./SectionDivider";
import { LOGOS, PRECISION_REFERENCES, STATS } from "./reperes";

export default function Methode() {
  return (
    <div id="methode" className={styles.section}>
      <SectionDivider />
      <div className={section.container}>
        <div className={`${styles.grid} reveal`}>
          <div className={styles.copy}>
            <div className={styles.headRow}>
              <span className={section.headNum}>04</span>
              <span className={section.eyebrow}>La méthode</span>
            </div>
            <h2 className={section.heading}>Conçu en mission, pas en réunion produit</h2>
            <p className={styles.intro}>
              PMO Laboratory est l’atelier d’outils de <strong>Claire Van De Sype</strong>, consultante en
              direction de projet et pilotage financier. L’outil PPM reprend les modèles qu’elle installe
              chez ses clients — grille d’arbitrage, tableau de bord de portefeuille, registre des risques — pour
              qu’on puisse s’en servir sans elle.
            </p>
            <a href="/atelier" className={section.link}>
              L’atelier, le terrain et les preuves →
            </a>
          </div>
          <div className={styles.stats}>
            {STATS.map((s) => (
              <div key={s.label} className={styles.stat}>
                <div className={styles.statNum}>{s.num}</div>
                <div className={styles.statLabel}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.logos}>
          <div className={styles.logosLabel}>Les programmes sur lesquels la méthode a été construite</div>
          <div className={styles.logoRow}>
            {LOGOS.filter((l) => l.accueil).map((l) => (
              <div key={l.alt} className={styles.logoPlate}>
                <img
                  src={l.src}
                  alt={l.alt}
                  width={l.l}
                  height={l.h}
                  className={styles.logoImg}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            ))}
          </div>
          <p className={styles.logosPrecision}>{PRECISION_REFERENCES}</p>
        </div>
      </div>
    </div>
  );
}
