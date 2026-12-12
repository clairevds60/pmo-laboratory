import styles from "./Outil.module.css";
import section from "./section.module.css";

const FEATURES = [
  {
    num: "01",
    title: "Un seul portefeuille",
    text: "Un état et un propriétaire par ligne — au lieu de plusieurs fichiers qui ne disent pas la même chose.",
  },
  {
    num: "02",
    title: "La charge et la capacité",
    text: "Qui est engagé sur quoi, semaine par semaine. La surcharge se voit avant la date, pas au moment où le jalon saute.",
  },
  {
    num: "03",
    title: "La grille d’arbitrage",
    text: "Des critères dont vous réglez les poids, une décision par projet, notée au journal. Une grille tirée de celle installée en mission depuis douze ans.",
  },
  {
    num: "04",
    title: "La vue COMEX",
    text: "Prévu, réalisé, engagé — et les décisions dues. Une page qu’un comité lit en deux minutes avant de trancher.",
  },
];

export default function Outil() {
  return (
    <div id="outil" className={styles.section}>
      <div className={styles.glow} />
      <div className={section.container} style={{ position: "relative" }}>
        <div className={`${section.headRow} reveal`}>
          <div className={section.headNum}>03</div>
          <div className={section.headBody}>
            <div className={section.eyebrow}>Ce que fait l’outil</div>
            <h2 className={section.heading}>Quatre gestes de pilotage, outillés</h2>
            <a href="/outil" className={section.link}>
              Les cinq modules en détail →
            </a>
          </div>
        </div>

        <div className={`${styles.grid} reveal`}>
          {FEATURES.map((f) => (
            <div key={f.num} className={styles.card}>
              <div className={styles.num}>{f.num}</div>
              <h3 className={styles.cardTitle}>{f.title}</h3>
              <div className={styles.cardText}>{f.text}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
