"use client";

import { useState } from "react";
import styles from "./tarifs.module.css";

type Prix = { montant: string; unite?: string; detail?: string };

type Formule = {
  tier: string;
  tagline: string;
  mensuel: Prix;
  annuel: Prix;
  meta: string;
  features: string[];
  cta: string;
  featured: boolean;
};

// l'annuel offre deux mois : dix mois payés pour douze
const FORMULES: Formule[] = [
  {
    tier: "Solo",
    tagline: "Le PMO seul aux commandes",
    mensuel: { montant: "39 €", unite: "/ mois HT", detail: "Sans engagement" },
    annuel: { montant: "390 €", unite: "/ an HT", detail: "Soit 32,50 € par mois" },
    meta: "1 utilisateur · jusqu'à 20 projets",
    features: [
      "Portefeuille et vue COMEX",
      "Registre des risques",
      "Suivi budgétaire simple",
      "Import Excel",
      "Export PDF du reporting",
    ],
    cta: "Commencer",
    featured: false,
  },
  {
    tier: "Équipe",
    tagline: "Un PMO et son portefeuille",
    mensuel: { montant: "149 €", unite: "/ mois HT", detail: "Sans engagement" },
    annuel: { montant: "1 490 €", unite: "/ an HT", detail: "Soit 124,17 € par mois" },
    meta: "Jusqu'à 10 utilisateurs · projets illimités",
    features: [
      "Tout Solo, plus :",
      "Charge & capacité par profil",
      "Grille d'arbitrage pondérée",
      "Comptes rendus de comité",
      "CAPEX / OPEX et trajectoire",
      "Rôles et droits par utilisateur",
    ],
    cta: "Demander une démo",
    featured: true,
  },
  {
    tier: "Entreprise",
    tagline: "Plusieurs portefeuilles, une DSI",
    mensuel: { montant: "Sur devis" },
    annuel: { montant: "Sur devis" },
    meta: "Utilisateurs illimités · plusieurs entités",
    features: [
      "Tout Équipe, plus :",
      "SSO et annuaire d'entreprise",
      "Hébergement à convenir ensemble",
      "Consolidation multi-portefeuilles",
      "Reprise de vos référentiels",
      "Formation des équipes incluse",
    ],
    cta: "Parler du besoin",
    featured: false,
  },
];

const RYTHMES = [
  { id: "mensuel", label: "Mensuel" },
  { id: "annuel", label: "Annuel — 2 mois offerts" },
] as const;

type Rythme = (typeof RYTHMES)[number]["id"];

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
              {p.featured ? <div className={styles.ribbon}>Recommandé</div> : null}
              <div className={styles.cardHead}>
                <h2 className={p.featured ? `${styles.tier} ${styles.tierFeatured}` : styles.tier}>{p.tier}</h2>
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
              <div className={p.featured ? `${styles.meta} ${styles.metaFeatured}` : styles.meta}>{p.meta}</div>
              <div className={p.featured ? `${styles.rule} ${styles.ruleFeatured}` : styles.rule} />
              <div className={p.featured ? `${styles.features} ${styles.featuresFeatured}` : styles.features}>
                {p.features.map((f) => (
                  <div key={f}>{f}</div>
                ))}
              </div>
              <a href="/atelier#demo" className={p.featured ? styles.ctaSolid : styles.ctaGhost}>
                {p.cta}
              </a>
            </div>
          );
        })}
      </div>
    </>
  );
}
