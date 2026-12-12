"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { EDITEUR } from "@/components/editeur";
import {
  accesTermine,
  demoTerminee,
  finDemo,
  lireSession,
  normaliser,
  oublierSession,
  ouvrirSession,
  suiteValide,
  verificationPossible,
  verifier,
  type FinAcces,
} from "@/components/connexion/session";
import styles from "./connexion.module.css";

type Etat = "saisie" | "verification" | "refus" | "impossible" | "termine";

const MESSAGES: Record<Etat, string> = {
  saisie: "",
  verification: "",
  refus: "Identifiant ou mot de passe incorrect.",
  impossible: "Connexion impossible depuis ce navigateur. Utilisez un navigateur à jour, avec le stockage du site autorisé.",
  // dit aussi sous le bouton : l'encadré qui l'explique s'insère au-dessus du formulaire
  termine: "Votre accès à la démonstration a pris fin\u00a0: voir l’encadré au-dessus du formulaire.",
};

/** Où en est l'effacement des saisies, proposé quand un accès de démonstration est terminé. */
type Effacement = "propose" | "fait" | "echec";

const SUITE = `mailto:${EDITEUR.courriel}?subject=${encodeURIComponent("Suite de mon accès à la démonstration PMO Lab")}`;

/** « 25 décembre 2026 » ; le premier du mois s'écrit « 1er ». */
const jourEnClair = (instant: number) =>
  new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric" }).format(instant).replace(/^1(?=\s)/, "1er");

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
  /** Le titre de l'encadré : c'est lui qui reçoit le focus, pas la zone role="status" elle-même. */
  const encadre = useRef<HTMLParagraphElement>(null);
  /** Vrai entre l'envoi du formulaire et l'affichage de l'encadré qui en résulte. */
  const aMontrer = useRef(false);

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

  // après un envoi, l'encadré s'insère au-dessus du formulaire, parfois hors de l'écran : on y porte le focus
  // pour qu'il vienne sous les yeux et soit lu (pas à l'arrivée sur la page, où il est déjà visible)
  useEffect(() => {
    if (!aMontrer.current || !encadre.current) return;
    aMontrer.current = false;
    encadre.current.focus();
  }, [fin]);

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
        aMontrer.current = true;
        setFin({ fin: finDemo(acces.compte) ?? 0, identifiant: normaliser(identifiant) });
        setEffacement("propose");
        setMotDePasse("");
        setEtat("termine");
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

  /** Efface de ce navigateur ce que la personne avait saisi dans l'outil, et la session de cet accès restée en place. */
  async function effacerSaisies() {
    if (!fin) return;
    if (!window.confirm("Effacer tout ce que vous avez saisi dans l’outil sur ce navigateur\u00a0? Cette action est définitive.")) return;
    try {
      // le code de l'enregistrement n'est chargé qu'à ce moment : la page de connexion reste légère
      const { magasinNavigateur } = await import("@/components/app/enregistrement");
      await magasinNavigateur.effacer(fin.identifiant);
      // la session de cet accès seulement : celle d'un autre compte, ouverte entre-temps dans un autre onglet, reste
      oublierSession(fin.identifiant);
      setEffacement("fait");
    } catch {
      setEffacement("echec");
    }
  }

  return (
    <>
      {fin ? (
        <div className={styles.fin} role="status">
          <p ref={encadre} className={styles.finTitre} tabIndex={-1}>
            {fin.fin > 0
              ? `Votre accès à la démonstration a pris fin le ${jourEnClair(fin.fin)}.`
              : "Votre accès à la démonstration a pris fin."}
          </p>
          <p>
            Pour parler de la suite, <a href={SUITE}>écrivez-nous</a>.
          </p>
          {effacement === "fait" ? (
            <p>
              Ce que vous aviez saisi dans l’outil est effacé de ce navigateur. Dans un autre navigateur où vous avez
              utilisé l’outil, saisissez votre accès sur cette page pour retrouver ce bouton&nbsp;; si votre accès n’y
              est plus reconnu, effacez les données du site dans les réglages de ce navigateur.
            </p>
          ) : (
            <>
              <p>
                Ce que vous avez saisi dans l’outil n’a été envoyé nulle part&nbsp;: cela reste dans chaque navigateur
                où vous l’avez utilisé. Le bouton ci-dessous l’efface de ce navigateur-ci.
              </p>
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
