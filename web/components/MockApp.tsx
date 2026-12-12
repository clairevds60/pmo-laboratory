"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import styles from "./MockApp.module.css";

const AMBER = "#F59E0B";
const RED = "#EF4444";
const GREEN = "#10B981";
const CYAN = "#00D9FF";

type Vue = "portefeuille" | "charge" | "arbitrage";

const PROJETS = [
  {
    nom: "Bascule SAP S/4HANA — vague 1",
    owner: "Direction industrielle",
    phase: "Cutover",
    charge: "112\u00a0%",
    chargePct: "100%",
    chargeColor: RED,
    ecart: "+14\u00a0j",
    ecartColor: RED,
    etat: "Dérive",
    chipColor: RED,
  },
  {
    nom: "Refonte SIRH — paie & temps",
    owner: "DRH",
    phase: "Recette",
    charge: "94\u00a0%",
    chargePct: "94%",
    chargeColor: AMBER,
    ecart: "+3\u00a0j",
    ecartColor: AMBER,
    etat: "Surveiller",
    chipColor: AMBER,
  },
  {
    nom: "Portail fournisseurs",
    owner: "Achats",
    phase: "Build",
    charge: "68\u00a0%",
    chargePct: "68%",
    chargeColor: CYAN,
    ecart: "0\u00a0j",
    ecartColor: GREEN,
    etat: "Tenu",
    chipColor: GREEN,
  },
  {
    nom: "Migration data centre",
    owner: "DSI Infrastructure",
    phase: "Cadrage",
    charge: "41\u00a0%",
    chargePct: "41%",
    chargeColor: CYAN,
    ecart: "−2\u00a0j",
    ecartColor: GREEN,
    etat: "Tenu",
    chipColor: GREEN,
  },
  {
    nom: "Schéma directeur SI 2027-2030",
    owner: "COMEX",
    phase: "Scénarios",
    charge: "77\u00a0%",
    chargePct: "77%",
    chargeColor: CYAN,
    ecart: "+6\u00a0j",
    ecartColor: AMBER,
    etat: "Surveiller",
    chipColor: AMBER,
  },
];

const ARBITRAGE_BASE = [
  { nom: "Bascule SAP S/4HANA", valeur: 9, risque: 8, cout: 7 },
  { nom: "Refonte SIRH — paie", valeur: 7, risque: 5, cout: 6 },
  { nom: "Migration data centre", valeur: 8, risque: 6, cout: 8 },
  { nom: "Schéma directeur SI", valeur: 6, risque: 7, cout: 5 },
  { nom: "Portail fournisseurs", valeur: 5, risque: 3, cout: 3 },
];

const CHARGE = [
  { profil: "Chef de projet A", pct: "112\u00a0%", barre: "100%", couleur: RED, texte: RED },
  { profil: "Business analyst", pct: "96\u00a0%", barre: "96%", couleur: AMBER, texte: AMBER },
  { profil: "Architecte SI", pct: "74\u00a0%", barre: "74%", couleur: CYAN, texte: "rgba(255,255,255,0.86)" },
  { profil: "PMO", pct: "61\u00a0%", barre: "61%", couleur: CYAN, texte: "rgba(255,255,255,0.86)" },
  { profil: "Recette métier", pct: "38\u00a0%", barre: "38%", couleur: CYAN, texte: "rgba(255,255,255,0.86)" },
];

const NOTES: Record<Vue, string> = {
  portefeuille: "Charge des équipes sur la semaine 38 — un projet au-delà de 100\u00a0%.",
  charge: "Un profil au-delà du seuil, un autre à la limite\u00a0: à regarder avant de promettre le jalon du 30/09.",
  arbitrage: "Déplacez les pondérations\u00a0: le classement se recalcule en direct. Plus le coût est maîtrisé, mieux le projet se classe.",
};

/**
 * Nombre de projets de l’illustration : les 8 de PROJETS (app/moteur/donnees.js). L’outil en affiche un de plus, né
 * d’une demande : les chiffres de ce faux écran sont des exemples (« Illustration · chiffres d’exemple » sous l’écran).
 */
const NB_PROJETS = 8;

const TABS: { id: Vue; label: string }[] = [
  { id: "portefeuille", label: "Portefeuille" },
  { id: "charge", label: "Charge" },
  { id: "arbitrage", label: "Arbitrage" },
];

export default function MockApp() {
  const [vue, setVue] = useState<Vue>("portefeuille");
  const [pValeur, setPValeur] = useState(40);
  const [pRisque, setPRisque] = useState(35);
  const [pCout, setPCout] = useState(25);
  const onglets = useRef<Partial<Record<Vue, HTMLButtonElement | null>>>({});

  // flèches gauche et droite : on passe d'un onglet au suivant et on y place le focus
  function auClavier(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    const pas = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!pas) return;
    e.preventDefault();
    const cible = TABS[(i + pas + TABS.length) % TABS.length].id;
    setVue(cible);
    onglets.current[cible]?.focus();
  }

  const somme = Math.max(1, pValeur + pRisque + pCout);
  const pct = (w: number) => Math.round((w / somme) * 100) + "\u00a0%";

  const arbitrage = ARBITRAGE_BASE.map((p) => ({
    ...p,
    // même calcul que dans l'outil : plus le coût est haut, moins il rapporte de points
    n: (p.valeur * pValeur + p.risque * pRisque + (11 - p.cout) * pCout) / somme,
  }))
    .sort((a, b) => b.n - a.n)
    .map((p, i) => ({
      ...p,
      rang: "0" + (i + 1),
      score: p.n.toFixed(1).replace(".", ","),
      scoreColor: i === 0 ? CYAN : "rgba(255,255,255,0.86)",
      scoreOmbre: i === 0 ? "0 0 16px rgba(0,217,255,0.85)" : "none",
      decision: i < 2 ? "Financé" : i < 4 ? "Conditionné" : "Reporté",
      chipColor: i < 2 ? GREEN : i < 4 ? AMBER : "rgba(255,255,255,0.6)",
    }));

  return (
    <div className={styles.panel} role="group" aria-label="Illustration de l’outil, chiffres d’exemple">
      <div className={styles.titlebar} aria-hidden="true">
        <div className={styles.dots}>
          <span className={styles.dot} />
          <span className={styles.dot} />
          <span className={styles.dot} />
        </div>
        <div className={styles.urlbar}>pmo-laboratory.com/app</div>
      </div>

      <div className={styles.body}>
        <div className={styles.sidebar} aria-hidden="true">
          <div className={styles.sidebarLogo}>
            <span className={styles.pmo}>PMO</span>
            <span className={styles.lab}>LAB</span>
          </div>
          <div className={`${styles.sidebarItem} ${styles.sidebarItemActive}`}>Portefeuille</div>
          <div className={styles.sidebarItem}>Charge &amp; capacité</div>
          <div className={styles.sidebarItem}>Arbitrages</div>
          <div className={styles.sidebarItem}>Risques</div>
          <div className={styles.sidebarItem}>Budget</div>
          <div className={styles.sidebarFooter}>
            RELEVÉ 08.09.2026
            <br />
            portefeuille d’exemple · {NB_PROJETS} projets
          </div>
        </div>

        <div className={styles.main}>
          <div className={styles.headerRow}>
            <div>
              <div className={styles.headerLabel}>Vue COMEX</div>
              <div className={styles.headerTitle}>Portefeuille 2026</div>
            </div>
            <div className={styles.stats}>
              <div>
                <div className={styles.statNum}>{NB_PROJETS}</div>
                <div className={styles.statLabel}>projets</div>
              </div>
              <div>
                <div className={styles.statNum} style={{ color: AMBER }}>2</div>
                <div className={styles.statLabel}>en dérive</div>
              </div>
              <div>
                <div className={styles.statNum}>18,4&nbsp;M€</div>
                <div className={styles.statLabel}>engagés</div>
              </div>
              <div>
                <div className={styles.statNum} style={{ color: CYAN }}>5</div>
                <div className={styles.statLabel}>à arbitrer</div>
              </div>
            </div>
          </div>

          <div className={styles.tabs} role="tablist" aria-label="Vues de l’illustration">
            {TABS.map((t, i) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                id={`demo-onglet-${t.id}`}
                aria-selected={vue === t.id}
                aria-controls="demo-vue"
                tabIndex={vue === t.id ? 0 : -1}
                ref={(el) => {
                  onglets.current[t.id] = el;
                }}
                onClick={() => setVue(t.id)}
                onKeyDown={(e) => auClavier(e, i)}
                className={`${styles.tab} ${vue === t.id ? styles.tabActive : ""}`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div id="demo-vue" role="tabpanel" aria-labelledby={`demo-onglet-${vue}`}>
            {vue === "arbitrage" && (
              <>
                <div className={styles.sliders}>
                  <SliderCol label="Valeur" value={pValeur} display={pct(pValeur)} onChange={setPValeur} />
                  <SliderCol label="Risque à ne pas faire" value={pRisque} display={pct(pRisque)} onChange={setPRisque} />
                  <SliderCol label="Coût maîtrisé" value={pCout} display={pct(pCout)} onChange={setPCout} />
                </div>
                <div role="table" aria-label="Grille d’arbitrage">
                  <div className={styles.arbHeadRow} role="row">
                    <div role="columnheader">
                      <span className="visuellement-cache">Rang</span>
                    </div>
                    <div role="columnheader">Projet</div>
                    <div className={styles.right} role="columnheader">Val.</div>
                    <div className={styles.right} role="columnheader">Risq.</div>
                    <div className={styles.right} role="columnheader">Coût maît.</div>
                    <div className={styles.right} role="columnheader">Score</div>
                    {/* le rang propose, une personne tranche : dans l'outil, chaque projet part « À trancher » */}
                    <div className={styles.right} role="columnheader">Proposition</div>
                  </div>
                  {arbitrage.map((a) => (
                    <div key={a.nom} className={styles.arbRow} role="row">
                      <div className={styles.rank} role="cell">{a.rang}</div>
                      <div className={styles.projName} role="cell">{a.nom}</div>
                      <div className={styles.numCell} role="cell">{a.valeur}</div>
                      <div className={styles.numCell} role="cell">{a.risque}</div>
                      <div className={styles.numCell} role="cell">{11 - a.cout}</div>
                      <div className={styles.scoreCell} role="cell" style={{ color: a.scoreColor, textShadow: a.scoreOmbre }}>
                        {a.score}
                      </div>
                      <div className={styles.right} role="cell">
                        <span className={styles.chip} style={{ color: a.chipColor }}>
                          {a.decision}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {vue === "charge" && (
              <div className={styles.chargeList}>
                {CHARGE.map((c) => (
                  <div key={c.profil} className={styles.chargeRow}>
                    <div className={styles.chargeProfil}>{c.profil}</div>
                    <div className={styles.barTrack}>
                      <div
                        className={styles.barFill}
                        style={{ width: c.barre, background: c.couleur, boxShadow: `0 0 10px ${c.couleur}` }}
                      />
                    </div>
                    <div className={styles.chargePct} style={{ color: c.texte }}>
                      {c.pct}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {vue === "portefeuille" && (
              <div role="table" aria-label="Portefeuille, cinq projets">
                <div className={styles.pfHeadRow} role="row">
                  <div role="columnheader">Projet</div>
                  <div role="columnheader">Phase</div>
                  <div role="columnheader">Charge équipe</div>
                  <div className={styles.right} role="columnheader">Écart</div>
                  {/* l'état du projet, avec les mots de l'outil (Tenu, Surveiller, Dérive) : la décision se prend dans la grille d'arbitrage */}
                  <div className={styles.right} role="columnheader">État</div>
                </div>
                {PROJETS.map((p) => (
                  <div key={p.nom} className={styles.pfRow} role="row">
                    <div role="cell">
                      <div className={styles.pfName}>{p.nom}</div>
                      <div className={styles.pfOwner}>{p.owner}</div>
                    </div>
                    <div className={styles.pfPhase} role="cell">{p.phase}</div>
                    <div className={styles.pfChargeWrap} role="cell">
                      <div className={styles.pfChargeTrack}>
                        <div
                          className={styles.barFill}
                          style={{ width: p.chargePct, background: p.chargeColor, boxShadow: `0 0 10px ${p.chargeColor}` }}
                        />
                      </div>
                      <div className={styles.pfChargeNum}>{p.charge}</div>
                    </div>
                    <div className={styles.pfEcart} role="cell" style={{ color: p.ecartColor }}>
                      {p.ecart}
                    </div>
                    <div className={styles.right} role="cell">
                      <span className={styles.chip} style={{ color: p.chipColor }}>
                        {p.etat}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className={styles.footerRow}>
            <div className={styles.footerNote}>{NOTES[vue]}</div>
            {vue !== "arbitrage" && (
              <button
                type="button"
                className={styles.footerLink}
                onClick={() => {
                  setVue("arbitrage");
                  onglets.current.arbitrage?.focus();
                }}
              >
                Ouvrir la grille d’arbitrage →
              </button>
            )}
          </div>
        </div>
      </div>

      <div className={styles.sweepWrap}>
        <div className={styles.sweep} />
      </div>
    </div>
  );
}

function SliderCol({
  label,
  value,
  display,
  onChange,
}: {
  label: string;
  value: number;
  display: string;
  onChange: (v: number) => void;
}) {
  return (
    <div className={styles.sliderCol}>
      <div className={styles.sliderHead}>
        <span className={styles.sliderLabel}>{label}</span>
        <span className={styles.sliderVal}>{display}</span>
      </div>
      <input
        type="range"
        aria-label={`Poids du critère ${label}`}
        aria-valuetext={display}
        min={0}
        max={100}
        step={5}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className={styles.sliderInput}
      />
    </div>
  );
}
