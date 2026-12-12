import styles from "./Hero.module.css";
import MockApp from "./MockApp";

const FEATURES = [
  {
    title: "Le portefeuille, pas le tableur",
    text: "Chaque projet a un état et un propriétaire. Le portefeuille se lit sur un écran, pas dans un tableur reconstruit la veille du COMEX.",
  },
  {
    title: "La charge avant la date",
    text: "La charge de chaque profil, semaine par semaine, et une alerte au-delà du seuil que vous fixez. La surcharge se voit avant de promettre le jalon.",
  },
  {
    title: "L’arbitrage, écrit",
    text: "Une grille, des critères pondérés, une trace. Les décisions ne se prennent plus dans les couloirs.",
  },
];

export default function Hero() {
  return (
    <div className={styles.hero}>
      <div className={styles.grid} />
      <div className={styles.rays} />
      <div className={styles.pulse} />

      <div className={styles.content}>
        <div className={styles.top}>
          <div className={styles.copy}>
            <div className={styles.eyebrowWrap}>
              <div className={styles.eyebrow}>
                <span className={styles.eyebrowDash} />
                <span className={styles.eyebrowText}>Outil PPM · démonstration en ligne · abonnement à venir</span>
              </div>
              <div className={styles.ruler} />
            </div>
            <h1 className={styles.title}>
              Vos projets, leur charge, vos arbitrages.
              <br />
              Sur un écran.
            </h1>
            <p className={styles.lead}>
              Le pilotage de portefeuille dans votre navigateur. Rien à installer, aucune licence à négocier, et un
              seul portefeuille — au lieu de plusieurs fichiers qui se contredisent.
            </p>

            <div className={styles.actions}>
              <div className={styles.actionsRow}>
                <a href="/atelier#demo" className={styles.btnPrimary}>
                  Demander une démo
                </a>
                <a href="/tarifs" className={styles.btnSecondary}>
                  Voir les tarifs
                </a>
              </div>
              <div className={styles.priceNote}>
                Tarifs prévus à partir de <strong>39&nbsp;€&nbsp;HT&nbsp;/&nbsp;mois</strong> · démo de 30&nbsp;minutes sur un
                portefeuille d’exemple
              </div>
            </div>
          </div>

          <div className={styles.features}>
            <div className={styles.featureList}>
              {FEATURES.map((f) => (
                <div key={f.title}>
                  <h2 className={styles.featureTitle}>{f.title}</h2>
                  <div className={styles.featureText}>{f.text}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <MockApp />
        <div className={styles.caption}>
          Illustration · chiffres d’exemple — cliquez les onglets, déplacez les pondérations.
        </div>
      </div>
    </div>
  );
}
