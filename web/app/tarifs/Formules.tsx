"use client";

import { useState } from "react";
import section from "@/components/section.module.css";
import styles from "./tarifs.module.css";

type Prix = { montant: string; unite?: string; detail?: string };

/* Une ligne de formule. aVenir : fonction annoncée que la démonstration en ligne n'a pas encore ;
   la ligne reste, suivie de l'étiquette « à venir » (décision de Claire du 12/12/2026). */
type Ligne = { texte: string; aVenir?: boolean };

type Formule = {
  tier: string;
  tagline: string;
  mensuel: Prix;
  annuel: Prix;
  /* une ligne par élément, affichées l'une sous l'autre : les trois cartes gardent la même hauteur */
  meta: Ligne[];
  features: Ligne[];
  cta: string;
  featured: boolean;
};

// l'abonnement est à venir : ces prix sont les tarifs prévus. L'annuel offre deux mois : dix mois payés pour douze
const FORMULES: Formule[] = [
  {
    tier: "Solo",
    tagline: "Le PMO seul aux commandes",
    mensuel: { montant: "39\u00a0€", unite: "HT / mois", detail: "Tarif prévu" },
    annuel: { montant: "390\u00a0€", unite: "HT / an", detail: "Tarif prévu, soit 32,50\u00a0€\u00a0HT par mois" },
    meta: [{ texte: "1 utilisateur" }, { texte: "Jusqu’à 20 projets" }],
    features: [
      { texte: "Portefeuille et vue COMEX" },
      { texte: "Registre des risques" },
      { texte: "Suivi budgétaire simple" },
      { texte: "Export CSV des tableaux" },
      { texte: "Import Excel", aVenir: true },
      { texte: "Export PDF du reporting", aVenir: true },
    ],
    cta: "Demander une démo",
    featured: false,
  },
  {
    tier: "Équipe",
    tagline: "Un PMO et son portefeuille",
    mensuel: { montant: "149\u00a0€", unite: "HT / mois", detail: "Tarif prévu" },
    annuel: { montant: "1\u00a0490\u00a0€", unite: "HT / an", detail: "Tarif prévu, soit 124,17\u00a0€\u00a0HT par mois" },
    meta: [{ texte: "Jusqu’à 10 utilisateurs", aVenir: true }, { texte: "Projets illimités" }],
    features: [
      { texte: "Tout Solo, plus\u00a0:" },
      { texte: "Charge par profil et par semaine, avec alerte au seuil" },
      { texte: "Grille d’arbitrage pondérée" },
      { texte: "Compte rendu de comité à l’écran" },
      { texte: "CAPEX / OPEX et trajectoire" },
      { texte: "Rôles et droits par utilisateur", aVenir: true },
    ],
    cta: "Demander une démo",
    featured: true,
  },
  {
    tier: "Entreprise",
    tagline: "Plusieurs portefeuilles, une DSI",
    mensuel: { montant: "Sur devis", detail: "À étudier avec vous" },
    annuel: { montant: "Sur devis", detail: "À étudier avec vous" },
    meta: [
      { texte: "Utilisateurs illimités", aVenir: true },
      { texte: "Plusieurs entités", aVenir: true },
    ],
    features: [
      { texte: "Tout Équipe, plus\u00a0:" },
      { texte: "SSO et annuaire d’entreprise", aVenir: true },
      { texte: "Hébergement à convenir ensemble", aVenir: true },
      { texte: "Consolidation multi-portefeuilles", aVenir: true },
      { texte: "Reprise de vos référentiels", aVenir: true },
      { texte: "Formation des équipes incluse", aVenir: true },
    ],
    cta: "Parler du besoin",
    featured: false,
  },
];

const RYTHMES = [
  { id: "mensuel", label: "Mensuel" },
  { id: "annuel", label: "Annuel — 2\u00a0mois offerts" },
] as const;

type Rythme = (typeof RYTHMES)[number]["id"];

/** L'étiquette « à venir », précédée d'une espace : elle reste lue par les lecteurs d'écran. */
function EtiquetteAVenir() {
  return (
    <>
      {" "}
      <span className={section.aVenir}>à venir</span>
    </>
  );
}

export default function Formules() {
  const [rythme, setRythme] = useState<Rythme>("mensuel");

  return (
    <>
      <div className={styles.billing} role="group" aria-label="Rythme de facturation">
        {RYTHMES.map((r) => (
          <button
            key={r.id}
            type="button"
            aria-pressed={rythme === r.id}
            onClick={() => setRythme(r.id)}
            className={rythme === r.id ? styles.billingOn : styles.billingOff}
          >
            {r.label}
          </button>
        ))}
      </div>

      <div className={styles.plans}>
        {FORMULES.map((p) => {
          const prix = p[rythme];
          return (
            <div key={p.tier} className={p.featured ? `${styles.card} ${styles.cardFeatured}` : styles.card}>
              {p.featured ? (
                <div className={styles.ribbon} aria-hidden="true">
                  Recommandé
                </div>
              ) : null}
              <div className={styles.cardHead}>
                <h2 className={p.featured ? `${styles.tier} ${styles.tierFeatured}` : styles.tier}>
                  {p.tier}
                  {p.featured ? <span className="visuellement-cache"> — formule recommandée</span> : null}
                </h2>
                <div className={styles.tagline}>{p.tagline}</div>
              </div>
              <div>
                <div className={styles.priceRow}>
                  <span className={p.featured ? `${styles.price} ${styles.priceFeatured}` : styles.price}>
                    {prix.montant}
                  </span>
                  {prix.unite ? (
                    <span
                      className={p.featured ? `${styles.priceUnit} ${styles.priceUnitFeatured}` : styles.priceUnit}
                    >
                      {prix.unite}
                    </span>
                  ) : null}
                </div>
                {/* la ligne reste, même vide : les trois cartes gardent leur alignement */}
                <div className={styles.priceDetail}>{prix.detail ?? " "}</div>
              </div>
              <div className={p.featured ? `${styles.meta} ${styles.metaFeatured}` : styles.meta}>
                {/* clé par position : deux lignes de textes identiques ne se confondent pas */}
                {p.meta.map((m, i) => (
                  <div key={i}>
                    {m.texte}
                    {m.aVenir ? <EtiquetteAVenir /> : null}
                  </div>
                ))}
              </div>
              <div className={p.featured ? `${styles.rule} ${styles.ruleFeatured}` : styles.rule} />
              <ul role="list" className={p.featured ? `${styles.features} ${styles.featuresFeatured}` : styles.features}>
                {p.features.map((f, i) => (
                  <li key={i}>
                    {f.texte}
                    {f.aVenir ? <EtiquetteAVenir /> : null}
                  </li>
                ))}
              </ul>
              <a href="/atelier#demo" className={p.featured ? styles.ctaSolid : styles.ctaGhost}>
                {p.cta}
              </a>
            </div>
          );
        })}
      </div>

      <p className={styles.legende}>
        <span className={section.aVenir}>à venir</span>&nbsp;: pas encore dans la démonstration en ligne.
      </p>
    </>
  );
}
