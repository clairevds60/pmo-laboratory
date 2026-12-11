"use client";

import { useEffect, useState, type FormEvent } from "react";
import { AGENDA, BESOINS, reprendreDemande } from "@/components/demande";
import { EDITEUR } from "@/components/editeur";
import styles from "./atelier.module.css";

const VOLUMES = ["1 à 5", "6 à 20", "21 à 50", "Plus de 50"];

type Copie = "non" | "oui" | "refusee";

const DESTINATAIRE = EDITEUR.courriel;

// Au-delà de cette longueur, le lien mailto n'est plus transmis par certaines messageries
// (Outlook sous Windows surtout) : rien ne s'ouvre. On propose alors de copier la demande.
const LIEN_MAX = 1900;

export default function DemoPanel() {
  const [volume, setVolume] = useState<string>("6 à 20");
  const [besoin, setBesoin] = useState<string | null>(null);
  const [nom, setNom] = useState("");
  const [societe, setSociete] = useState("");
  const [email, setEmail] = useState("");
  const [contexte, setContexte] = useState("");
  const [envoyee, setEnvoyee] = useState(false);
  const [copie, setCopie] = useState<Copie>("non");
  // le texte tel qu'il était au moment de la copie : si le formulaire change ensuite, la copie est périmée
  const [texteCopie, setTexteCopie] = useState("");
  const [tropLong, setTropLong] = useState(false);

  // ce que le visiteur a déjà saisi sur l'accueil
  useEffect(() => {
    const d = reprendreDemande();
    if (!d) return;
    setEmail(d.email);
    setBesoin(d.besoin);
  }, []);

  const corps = [
    `Projets à piloter : ${volume}`,
    `Ce qui manque le plus : ${besoin ?? "non précisé"}`,
    `Nom : ${nom || "—"}`,
    `Société : ${societe || "—"}`,
    `E-mail : ${email || "—"}`,
    "",
    "Contexte :",
    contexte || "—",
  ].join("\n");

  // RFC 6068 : chaque retour à la ligne du corps s'écrit %0D%0A (le texte copié garde de simples \n)
  const mailto = `mailto:${DESTINATAIRE}?subject=${encodeURIComponent(
    "Demande de démo outil PPM"
  )}&body=${encodeURIComponent(corps.replace(/\n/g, "\r\n"))}`;

  const copieAJour = copie === "oui" && texteCopie === corps;

  function envoyer(e: FormEvent) {
    e.preventDefault();
    const trop = mailto.length > LIEN_MAX;
    setTropLong(trop);
    if (!trop) window.location.href = mailto;
    setCopie("non");
    setEnvoyee(true);
  }

  async function copier() {
    try {
      await navigator.clipboard.writeText(corps);
      setTexteCopie(corps);
      setCopie("oui");
    } catch {
      setCopie("refusee");
    }
  }

  return (
    <form className={styles.panel} onSubmit={envoyer}>
      <h3 className={styles.panelTitle}>Dites-nous où vous en êtes</h3>

      <div className={styles.field} role="group" aria-labelledby="demo-volume">
        <div id="demo-volume" className={styles.fieldLabel}>Combien de projets à piloter</div>
        <div className={styles.chipRow}>
          {VOLUMES.map((v) => (
            <button
              key={v}
              type="button"
              aria-pressed={volume === v}
              onClick={() => setVolume(v)}
              className={`${styles.chip} ${volume === v ? styles.chipActive : ""}`}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.field} role="group" aria-labelledby="demo-besoin">
        <div id="demo-besoin" className={styles.fieldLabel}>Ce qui vous manque le plus</div>
        <div className={styles.chipRow}>
          {BESOINS.map((b) => (
            <button
              key={b.court}
              type="button"
              aria-pressed={besoin === b.court}
              onClick={() => setBesoin(besoin === b.court ? null : b.court)}
              className={`${styles.chip} ${besoin === b.court ? styles.chipActive : ""}`}
            >
              {b.court}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.inputRow}>
        <div className={styles.field}>
          <label htmlFor="demo-nom" className={styles.fieldLabel}>
            Prénom, nom
          </label>
          <input
            id="demo-nom"
            type="text"
            autoComplete="name"
            className={styles.input}
            value={nom}
            onChange={(e) => setNom(e.target.value)}
          />
        </div>
        <div className={styles.field}>
          <label htmlFor="demo-societe" className={styles.fieldLabel}>
            Société
          </label>
          <input
            id="demo-societe"
            type="text"
            autoComplete="organization"
            className={styles.input}
            value={societe}
            onChange={(e) => setSociete(e.target.value)}
          />
        </div>
      </div>
      <div className={styles.field}>
        <label htmlFor="demo-email" className={styles.fieldLabel}>
          Adresse e-mail professionnelle (obligatoire)
        </label>
        <input
          id="demo-email"
          type="email"
          autoComplete="email"
          required
          placeholder="votre@email.pro"
          className={styles.input}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <div className={styles.field}>
        <label htmlFor="demo-contexte" className={styles.fieldLabel}>
          Le contexte en trois lignes
        </label>
        <textarea
          id="demo-contexte"
          rows={3}
          className={styles.textarea}
          value={contexte}
          onChange={(e) => setContexte(e.target.value)}
        />
      </div>

      <button type="submit" className={styles.submit}>
        Préparer le message
      </button>

      <div role="status" aria-live="polite">
        {envoyee ? (
          <div className={styles.suite}>
            {tropLong ? (
              <p>
                <strong>Votre demande est trop longue pour s&apos;ouvrir toute seule dans votre messagerie.</strong>{" "}
                Copiez-la, puis collez-la dans un message à <a href={`mailto:${DESTINATAIRE}`}>{DESTINATAIRE}</a>,
                ou <a href={AGENDA}>choisissez un créneau</a>.
              </p>
            ) : (
              <>
                <p>
                  <strong>Votre messagerie s&apos;ouvre avec la demande prête.</strong> Relisez-la, puis envoyez-la&nbsp;:
                  c&apos;est ce dernier clic qui nous la transmet.
                </p>
                <p>
                  Rien ne s&apos;est ouvert&nbsp;? Copiez la demande et collez-la dans un message à{" "}
                  <a href={`mailto:${DESTINATAIRE}`}>{DESTINATAIRE}</a>, ou <a href={AGENDA}>choisissez un créneau</a>.
                </p>
              </>
            )}
            <button type="button" className={styles.chip} onClick={copier}>
              {copieAJour ? "Demande copiée" : "Copier la demande"}
            </button>
            {copie === "refusee" ? (
              <textarea readOnly rows={8} aria-label="Votre demande, à copier" className={styles.textarea} value={corps} />
            ) : null}
          </div>
        ) : (
          <div className={styles.fine}>
            Rien n&apos;est envoyé au site&nbsp;: votre messagerie s&apos;ouvre, vous relisez et vous envoyez vous-même.
          </div>
        )}
      </div>
    </form>
  );
}
