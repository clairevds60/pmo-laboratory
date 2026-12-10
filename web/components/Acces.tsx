"use client";

import { useState, type FormEvent } from "react";
import { BESOINS, deposerDemande } from "./demande";
import styles from "./Acces.module.css";

export default function Acces() {
  const [besoin, setBesoin] = useState<string | null>(null);
  const [email, setEmail] = useState("");

  function demander(e: FormEvent) {
    e.preventDefault();
    deposerDemande({ email: email.trim(), besoin });
    window.location.href = "/atelier#demo";
  }

  return (
    <div id="acces" className={styles.section}>
      <div className={styles.grid} />
      <div className={styles.pulse} />
      <div className={styles.content}>
        <div className={styles.eyebrow}>Démo</div>
        <h2 className={styles.title}>Trente minutes, votre fichier, notre écran</h2>
        <p className={styles.lead}>
          On importe votre portefeuille pendant l&apos;appel et vous repartez avec sa vue COMEX — que vous
          souscriviez ou non. Dites-nous d&apos;abord ce qui vous manque le plus.
        </p>

        <div className={styles.chips} role="group" aria-label="Ce qui vous manque le plus">
          {BESOINS.map((b) => (
            <button
              key={b.court}
              type="button"
              aria-pressed={besoin === b.court}
              onClick={() => setBesoin(besoin === b.court ? null : b.court)}
              className={`${styles.chip} ${besoin === b.court ? styles.chipActive : ""}`}
            >
              {b.long}
            </button>
          ))}
        </div>

        <form className={styles.form} onSubmit={demander}>
          <label htmlFor="acces-email" className="visuellement-cache">
            Votre adresse e-mail professionnelle
          </label>
          <input
            id="acces-email"
            type="email"
            autoComplete="email"
            placeholder="votre@email.pro"
            className={styles.input}
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button type="submit" className={styles.submit}>
            Demander une démo
          </button>
        </form>
        <div className={styles.fine}>Essai de 14 jours · sans engagement · export de vos données à tout moment</div>
      </div>
    </div>
  );
}
