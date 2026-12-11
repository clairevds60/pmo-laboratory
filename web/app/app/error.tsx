"use client";

import styles from "../connexion/connexion.module.css";

/** Filet de sécurité de /app : si l'outil plante, un message clair plutôt qu'une page blanche. */
export default function ErreurOutil({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main id="contenu" className={styles.section}>
      <div className={styles.content}>
        <div className={styles.eyebrow}>PMO Lab</div>
        <h1 className={styles.title}>L&apos;outil a rencontré un problème</h1>
        <p className={styles.lead}>
          Réessayez. Si le problème revient, rechargez la page&nbsp;: vous resterez connecté.
        </p>
        <button type="button" className={styles.submit} onClick={reset}>
          Réessayer
        </button>
        <div className={styles.aide}>
          <span>
            <a href="/app">Recharger la page</a> · <a href="/">Retour au site</a>
          </span>
        </div>
      </div>
    </main>
  );
}
