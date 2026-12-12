import styles from "./PourQui.module.css";
import section from "./section.module.css";
import SectionDivider from "./SectionDivider";

const CARDS = [
  {
    title: "PMO",
    text: "Vous tenez le portefeuille à jour à la main, et vous reconstruisez le reporting à chaque comité. L’outil réunit le portefeuille en un seul endroit et affiche la vue COMEX en une page, prête à projeter.",
  },
  {
    title: "Chefs de projet",
    text: "Vous défendez des jalons devant des gens qui ne voient pas la charge. L’outil vous donne l’argument\u00a0: la surcharge, profil par profil, se voit avant l’engagement.",
  },
  {
    title: "DSI",
    text: "Vous arbitrez sous contrainte budgétaire, souvent sans grille. L’outil classe les projets sur la valeur, le risque et le coût, montre la capacité qu’ils consomment et garde la trace de la décision.",
  },
];

export default function PourQui() {
  return (
    <div id="pourqui" className={styles.section}>
      <SectionDivider />
      <div className={section.container}>
        <div className={`${section.headRow} reveal`}>
          <div className={section.headNum}>01</div>
          <div className={section.headBody}>
            <div className={section.eyebrow}>Pour qui</div>
            <h2 className={section.heading}>Trois métiers, un même outil</h2>
          </div>
        </div>
        <div className={`${styles.cards} reveal`}>
          {CARDS.map((c) => (
            <div key={c.title} className={styles.card}>
              <div className={styles.dash} />
              <h3 className={styles.cardTitle}>{c.title}</h3>
              <div className={styles.cardText}>{c.text}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
