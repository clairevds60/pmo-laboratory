import styles from "./OutilHero.module.css";

export default function OutilHero() {
  return (
    <div className={styles.hero}>
      <div className={styles.pulse} />
      <div className={styles.content}>
        <div className={styles.eyebrow}>
          <span className={styles.eyebrowDash} />
          <span className={styles.eyebrowText}>L’outil PPM · démonstration en ligne · abonnement à venir</span>
        </div>
        <h1 className={styles.title}>
          Cinq modules, un seul portefeuille. Ce que vous faisiez dans six fichiers.
        </h1>
        <p className={styles.lead}>
          Chaque module reprend un livrable installé en mission — et le rend utilisable en autonomie, depuis
          un navigateur. À voir aujourd’hui dans la démonstration, sur un portefeuille d’exemple.
        </p>
      </div>
    </div>
  );
}
