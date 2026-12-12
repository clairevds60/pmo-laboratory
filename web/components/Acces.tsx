"use client";

import { useState, type FormEvent } from "react";
import { JOURS_DEMO } from "@/components/connexion/demo";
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
        <h2 className={styles.title}>Trente minutes, notre écran, vos questions</h2>
        <p className={styles.lead}>
          On parcourt l’outil ensemble sur un portefeuille d’exemple, sans rien à préparer. Dites-nous d’abord ce
          qui vous manque le plus.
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
            Préparer ma demande
          </button>
        </form>
        <div className={styles.fine}>
          Aucun fichier à nous envoyer · après l’appel, accès à la démonstration pendant {JOURS_DEMO}&nbsp;jours
        </div>
      </div>
    </div>
  );
}
