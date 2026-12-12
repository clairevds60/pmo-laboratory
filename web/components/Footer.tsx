import styles from "./Footer.module.css";

const COLONNES = [
  {
    titre: "L’outil",
    liens: [
      { href: "/outil", texte: "Les cinq modules" },
      { href: "/tarifs", texte: "Tarifs" },
      { href: "/ressources", texte: "Ressources" },
      { href: "/connexion", texte: "Connexion" },
    ],
  },
  {
    titre: "L’atelier",
    liens: [
      { href: "/atelier", texte: "Claire Van De Sype" },
      // la boîte à outils de l'autre site : modèles et guides sous licence, sur demande
      { href: "https://clairevandesype.com/#kit", texte: "Modèles et guides" },
      { href: "https://www.linkedin.com/in/claire-vandesype", texte: "LinkedIn" },
    ],
  },
  {
    titre: "Informations",
    liens: [
      { href: "/mentions-legales", texte: "Mentions légales" },
      { href: "/confidentialite", texte: "Confidentialité" },
    ],
  },
];

export default function Footer() {
  return (
    <footer id="pied" className={styles.footer}>
      <div className={styles.top}>
        <div className={styles.brand}>
          <div className={styles.logo}>
            <span className={styles.logoPmo}>PMO</span>
            <span className={styles.logoLab}>LAB</span>
          </div>
          <div className={styles.rule} />
          <div className={styles.tagline}>
            L’outil PPM pour piloter un portefeuille, dans votre navigateur. Démonstration en ligne, abonnement
            à venir.
          </div>
        </div>
        <nav className={styles.columns} aria-label="Pied de page">
          {COLONNES.map((c) => (
            <div key={c.titre} className={styles.column}>
              <div className={styles.columnTitle}>{c.titre}</div>
              {/* une vraie liste, annoncée comme telle (role="list" : Safari l'oublie sans puces) */}
              <ul role="list" className={`${styles.column} liste-liens`}>
                {c.liens.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className={styles.columnLink}>
                      {l.texte}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className={styles.bottom}>PMO Laboratory · pmo-laboratory.com</div>
    </footer>
  );
}
