"use client";

import { useEffect, useState, type FormEvent } from "react";
import { AGENDA, BESOINS, reprendreDemande } from "@/components/demande";
import styles from "./atelier.module.css";

const VOLUMES = ["1 à 5", "6 à 20", "21 à 50", "50+"];

type Copie = "non" | "oui" | "refusee";

const DESTINATAIRE = "claire.vandesype@pmo-laboratory.com";

export default function DemoPanel() {
  const [volume, setVolume] = useState<string>("6 à 20");
  const [besoin, setBesoin] = useState<string | null>(null);
  const [nom, setNom] = useState("");
  const [societe, setSociete] = useState("");
  const [email, setEmail] = useState("");
  const [contexte, setContexte] = useState("");
  const [envoyee, setEnvoyee] = useState(false);
  const [copie, setCopie] = useState<Copie>("non");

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
    `Email : ${email || "—"}`,
    "",
    "Contexte :",
    contexte || "—",
  ].join("\n");

  const mailto = `mailto:${DESTINATAIRE}?subject=${encodeURIComponent(
    "Demande de démo outil PPM"
  )}&body=${encodeURIComponent(corps)}`;

  function envoyer(e: FormEvent) {
    e.preventDefault();
    window.location.href = mailto;
    setCopie("non");
    setEnvoyee(true);
  }

  async function copier() {
    try {
      await navigator.clipboard.writeText(corps);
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
        <input
          type="text"
          aria-label="Prénom et nom"
          autoComplete="name"
          placeholder="Prénom, nom"
          className={styles.input}
          value={nom}
          onChange={(e) => setNom(e.target.value)}
        />
        <input
          type="text"
          aria-label="Société"
          autoComplete="organization"
          placeholder="Société"
          className={styles.input}
          value={societe}
          onChange={(e) => setSociete(e.target.value)}
        />
      </div>
      <input
        type="email"
        aria-label="Votre adresse e-mail professionnelle"
        autoComplete="email"
        required
        placeholder="votre@email.pro"
        className={styles.input}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <textarea
        rows={3}
        aria-label="Le contexte en trois lignes"
        placeholder="Le contexte en trois lignes"
        className={styles.textarea}
        value={contexte}
        onChange={(e) => setContexte(e.target.value)}
      />

      <button type="submit" className={styles.submit}>
        Préparer le message
      </button>

      <div role="status" aria-live="polite">
        {envoyee ? (
          <div className={styles.suite}>
            <p>
              <strong>Votre messagerie s&apos;ouvre avec la demande prête.</strong> Relisez-la, puis envoyez-la : c&apos;est
              ce dernier clic qui nous la transmet.
            </p>
            <p>
              Rien ne s&apos;est ouvert ? Copiez la demande et collez-la dans un message à{" "}
              <a href={`mailto:${DESTINATAIRE}`}>{DESTINATAIRE}</a>, ou <a href={AGENDA}>choisissez un créneau</a>.
            </p>
            <button type="button" className={styles.chip} onClick={copier}>
              {copie === "oui" ? "Demande copiée" : "Copier la demande"}
            </button>
            {copie === "refusee" ? (
              <textarea readOnly rows={8} aria-label="Votre demande, à copier" className={styles.textarea} value={corps} />
            ) : null}
          </div>
        ) : (
          <div className={styles.fine}>
            Rien n&apos;est envoyé au site : votre messagerie s&apos;ouvre, vous relisez et vous envoyez vous-même.
          </div>
        )}
      </div>
    </form>
  );
}
