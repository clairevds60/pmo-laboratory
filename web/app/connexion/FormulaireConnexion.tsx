"use client";

import { useEffect, useState, type FormEvent } from "react";
import { lireSession, ouvrirSession, suiteValide, verificationPossible, verifier } from "@/components/connexion/session";
import styles from "./connexion.module.css";

type Etat = "saisie" | "verification" | "refus" | "impossible";

const MESSAGES: Record<Etat, string> = {
  saisie: "",
  verification: "",
  refus: "Identifiant ou mot de passe incorrect.",
  impossible: "Connexion impossible depuis ce navigateur. Utilisez un navigateur à jour, avec le stockage du site autorisé.",
};

/** L'outil, sur l'écran demandé avant la connexion s'il y en avait un. */
const versOutil = () => window.location.replace("/app" + suiteValide(new URLSearchParams(window.location.search).get("suite")));

export default function FormulaireConnexion() {
  const [identifiant, setIdentifiant] = useState("");
  const [motDePasse, setMotDePasse] = useState("");
  const [rester, setRester] = useState(false);
  const [etat, setEtat] = useState<Etat>("saisie");

  // déjà connecté : on va droit à l'outil
  useEffect(() => {
    lireSession().then((s) => {
      if (s) versOutil();
    });
  }, []);

  async function envoyer(e: FormEvent) {
    e.preventDefault();
    if (etat === "verification") return;
    if (!verificationPossible()) {
      setEtat("impossible");
      return;
    }
    setEtat("verification");
    try {
      const acces = await verifier(identifiant, motDePasse);
      if (!acces) {
        setEtat("refus");
        return;
      }
      if (!ouvrirSession(identifiant, acces, rester)) {
        setEtat("impossible");
        return;
      }
      // replace : le retour arrière ne réaffiche pas le formulaire rempli
      versOutil();
    } catch {
      setEtat("impossible");
    }
  }

  return (
    <form className={styles.panel} onSubmit={envoyer}>
      <div className={styles.field}>
        <label className={styles.label} htmlFor="identifiant">
          Identifiant
        </label>
        <input
          id="identifiant"
          className={styles.input}
          type="text"
          autoComplete="username"
          autoCapitalize="none"
          spellCheck={false}
          required
          aria-invalid={etat === "refus"}
          aria-describedby="message-connexion"
          value={identifiant}
          onChange={(e) => setIdentifiant(e.target.value)}
        />
      </div>
      <div className={styles.field}>
        <label className={styles.label} htmlFor="mot-de-passe">
          Mot de passe
        </label>
        <input
          id="mot-de-passe"
          className={styles.input}
          type="password"
          autoComplete="current-password"
          required
          aria-invalid={etat === "refus"}
          aria-describedby="message-connexion"
          value={motDePasse}
          onChange={(e) => setMotDePasse(e.target.value)}
        />
      </div>
      <label className={styles.souvenir}>
        <input type="checkbox" checked={rester} onChange={(e) => setRester(e.target.checked)} />
        Rester connecté sur cet appareil
      </label>
      <button type="submit" className={styles.submit} aria-disabled={etat === "verification"}>
        {etat === "verification" ? "Vérification…" : "Se connecter"}
      </button>
      <p id="message-connexion" className={`${styles.message} ${MESSAGES[etat] ? styles.erreur : ""}`} role="status" aria-live="polite">
        {MESSAGES[etat]}
      </p>
    </form>
  );
}
