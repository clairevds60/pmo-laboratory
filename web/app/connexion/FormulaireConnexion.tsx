"use client";

import { useEffect, useState, type FormEvent } from "react";
import { EDITEUR } from "@/components/editeur";
import {
  accesTermine,
  demoTerminee,
  fermerSession,
  finDemo,
  lireSession,
  normaliser,
  ouvrirSession,
  suiteValide,
  verificationPossible,
  verifier,
  type FinAcces,
} from "@/components/connexion/session";
import styles from "./connexion.module.css";

type Etat = "saisie" | "verification" | "refus" | "impossible";

const MESSAGES: Record<Etat, string> = {
  saisie: "",
  verification: "",
  refus: "Identifiant ou mot de passe incorrect.",
  impossible: "Connexion impossible depuis ce navigateur. Utilisez un navigateur à jour, avec le stockage du site autorisé.",
};

/** Où en est l'effacement des saisies, proposé quand un accès de démonstration est terminé. */
type Effacement = "propose" | "fait" | "echec";

const SUITE = `mailto:${EDITEUR.courriel}?subject=${encodeURIComponent("Suite de mon accès à la démonstration PMO Lab")}`;

const jourEnClair = (instant: number) =>
  new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric" }).format(instant);

/** L'outil, sur l'écran demandé avant la connexion s'il y en avait un. */
const versOutil = () => window.location.replace("/app" + suiteValide(new URLSearchParams(window.location.search).get("suite")));

export default function FormulaireConnexion() {
  const [identifiant, setIdentifiant] = useState("");
  const [motDePasse, setMotDePasse] = useState("");
  const [rester, setRester] = useState(false);
  const [etat, setEtat] = useState<Etat>("saisie");
  /** Un accès de démonstration terminé : celui de la session restée dans ce navigateur, ou celui qu'on vient de saisir. */
  const [fin, setFin] = useState<FinAcces | null>(null);
  const [effacement, setEffacement] = useState<Effacement>("propose");

  // déjà connecté : on va droit à l'outil ; accès de démonstration terminé : on l'explique
  useEffect(() => {
    let actif = true;
    lireSession().then(async (s) => {
      if (s) {
        versOutil();
        return;
      }
      const termine = await accesTermine();
      if (actif && termine) setFin(termine);
    });
    return () => {
      actif = false;
    };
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
      if (demoTerminee(acces.compte)) {
        // bon mot de passe, mais la date butoir de l'accès est passée : on le dit, sans ouvrir de session
        setFin({ fin: finDemo(acces.compte) ?? 0, identifiant: normaliser(identifiant) });
        setEffacement("propose");
        setMotDePasse("");
        setEtat("saisie");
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

  /** Efface de ce navigateur ce que la personne avait saisi dans l'outil, et sa session restée en place. */
  async function effacerSaisies() {
    if (!fin) return;
    if (!window.confirm("Effacer tout ce que vous avez saisi dans l’outil sur ce navigateur\u00a0? Cette action est définitive.")) return;
    try {
      // le code de l'enregistrement n'est chargé qu'à ce moment : la page de connexion reste légère
      const { magasinNavigateur } = await import("@/components/app/enregistrement");
      await magasinNavigateur.effacer(fin.identifiant);
      fermerSession();
      setEffacement("fait");
    } catch {
      setEffacement("echec");
    }
  }

  return (
    <>
      {fin ? (
        <div className={styles.fin} role="status">
          <p className={styles.finTitre}>
            {fin.fin > 0
              ? `Votre accès à la démonstration a pris fin le ${jourEnClair(fin.fin)}.`
              : "Votre accès à la démonstration a pris fin."}
          </p>
          <p>
            Pour le prolonger ou parler de la suite, <a href={SUITE}>écrivez-nous</a>.
          </p>
          {effacement === "fait" ? (
            <p>Ce que vous aviez saisi dans l’outil est effacé de ce navigateur.</p>
          ) : (
            <>
              <p>Ce que vous avez saisi dans l’outil est resté dans ce navigateur, et nulle part ailleurs.</p>
              <button type="button" className={styles.secondaire} onClick={effacerSaisies}>
                Effacer ce que j’ai saisi
              </button>
              {effacement === "echec" ? (
                <p className={styles.erreur}>
                  Effacement impossible depuis cette page. Effacez les données du site dans les réglages de votre
                  navigateur.
                </p>
              ) : null}
            </>
          )}
        </div>
      ) : null}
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
    </>
  );
}
