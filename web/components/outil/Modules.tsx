import type { ReactNode } from "react";
import section from "@/components/section.module.css";
import styles from "./Modules.module.css";

const CYAN = "#00D9FF";
const AMBER = "#F59E0B";
const RED = "#EF4444";
const GREEN = "#10B981";
const PURPLE = "#6B46C1";

type Chip = { label: string; color: string };

/* Une puce de module. aVenir : fonction annoncée que la démonstration en ligne n'a pas encore ;
   la ligne reste, suivie de l'étiquette « à venir » (décision de Claire du 12/12/2026). */
type Puce = { texte: string; aVenir?: boolean };

function ModuleRow({
  num,
  label,
  title,
  text,
  bullets,
  last,
  children,
}: {
  num: string;
  label: string;
  title: string;
  text: string;
  bullets: Puce[];
  last?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={`${styles.module} ${last ? styles.moduleLast : ""}`}>
      <div className={styles.copy}>
        <div className={styles.kicker}>
          <span className={styles.kickerNum}>{num}</span>
          <span className={styles.kickerLabel}>{label}</span>
        </div>
        <h2 className={styles.title}>{title}</h2>
        <div className={styles.rule} />
        <p className={styles.text}>{text}</p>
        <ul role="list" className={styles.bullets}>
          {bullets.map((b) => (
            <li key={b.texte} className={styles.bullet}>
              <span className={styles.bulletDot} />
              <span>
                {b.texte}
                {b.aVenir && (
                  <>
                    {" "}
                    <span className={section.aVenir}>à venir</span>
                  </>
                )}
              </span>
            </li>
          ))}
        </ul>
      </div>
      {/* les panneaux dessinent l'outil avec des chiffres d'exemple, pas ceux de la démonstration */}
      <figure className={styles.illustration}>
        {children}
        <figcaption className={styles.legende}>Illustration · chiffres d’exemple</figcaption>
      </figure>
    </div>
  );
}

/* ---------------- 01 portefeuille ---------------- */

const PORTEFEUILLE: { nom: string; chips: Chip[] }[] = [
  {
    nom: "Bascule SAP S/4HANA",
    chips: [
      { label: "Cutover", color: CYAN },
      { label: "Dérive", color: RED },
    ],
  },
  {
    nom: "Refonte SIRH — paie",
    chips: [
      { label: "Recette", color: CYAN },
      { label: "Surveiller", color: AMBER },
    ],
  },
  {
    nom: "Portail fournisseurs",
    chips: [
      { label: "Build", color: CYAN },
      { label: "Tenu", color: GREEN },
    ],
  },
  {
    nom: "Migration data centre",
    chips: [
      { label: "Cadrage", color: CYAN },
      { label: "Tenu", color: GREEN },
    ],
  },
];

/* ---------------- 02 charge ---------------- */

const CHARGE: { profil: string; barre: string; couleur: string; pct: string; texte: string }[] = [
  { profil: "Chef de projet A", barre: "100%", couleur: RED, pct: "112\u00a0%", texte: RED },
  { profil: "Business analyst", barre: "96%", couleur: AMBER, pct: "96\u00a0%", texte: AMBER },
  { profil: "Architecte SI", barre: "74%", couleur: CYAN, pct: "74\u00a0%", texte: "rgba(255,255,255,0.82)" },
  { profil: "PMO", barre: "61%", couleur: CYAN, pct: "61\u00a0%", texte: "rgba(255,255,255,0.82)" },
  { profil: "Recette métier", barre: "38%", couleur: CYAN, pct: "38\u00a0%", texte: "rgba(255,255,255,0.82)" },
];

/* ---------------- 03 arbitrage ---------------- */

/* cout : note de coût maîtrisé, comme dans l'outil (11 moins la note de coût) ; score = 40 % valeur + 35 % risque + 25 % coût maîtrisé */
const ARBITRAGE: {
  nom: string;
  valeur: string;
  risque: string;
  cout: string;
  score: string;
  haut: boolean;
}[] = [
  { nom: "Bascule SAP", valeur: "9", risque: "8", cout: "4", score: "7,4", haut: true },
  { nom: "Data centre", valeur: "8", risque: "6", cout: "3", score: "6,0", haut: true },
  { nom: "Refonte SIRH", valeur: "7", risque: "5", cout: "5", score: "5,8", haut: true },
  { nom: "Portail fourn.", valeur: "5", risque: "3", cout: "8", score: "5,0", haut: false },
];

/* ---------------- 04 risques ---------------- */

const RISQUES: { nom: string; niveau: Chip; meta: string }[] = [
  { nom: "Reprise de données incomplète", niveau: { label: "Critique", color: RED }, meta: "M. Leroy · 24/09" },
  { nom: "Recette métier non staffée", niveau: { label: "Élevé", color: AMBER }, meta: "A. Diallo · 30/09" },
  { nom: "Interface paie non gelée", niveau: { label: "Élevé", color: AMBER }, meta: "C. Meyer · 02/10" },
  { nom: "Fenêtre de bascule week-end", niveau: { label: "Maîtrisé", color: GREEN }, meta: "Clos le 05/09" },
];

/* ---------------- 05 budget ---------------- */

const BUDGET_STATS: { valeur: string; label: string; color?: string; shadow?: string }[] = [
  { valeur: "18,4\u00a0M€", label: "engagé" },
  { valeur: "11,2\u00a0M€", label: "consommé", color: CYAN, shadow: "0 0 18px rgba(0,217,255,0.7)" },
  { valeur: "7,2\u00a0M€", label: "reste à faire" },
  { valeur: "+4\u00a0%", label: "écart budget", color: AMBER },
];

const BUDGET_BARS: { label: string; barre: string; couleur: string; shadow: string; valeur: string }[] = [
  { label: "CAPEX", barre: "64%", couleur: CYAN, shadow: "0 0 12px #00D9FF", valeur: "11,8\u00a0M€" },
  { label: "OPEX", barre: "36%", couleur: PURPLE, shadow: "none", valeur: "6,6\u00a0M€" },
];

export default function Modules() {
  return (
    <div className={styles.wrap}>
      {/* 01 PORTEFEUILLE */}
      <ModuleRow
        num="01"
        label="Module portefeuille"
        title="Le portefeuille d’un coup d’œil"
        text="Un projet, une ligne, un propriétaire, un état. Un seul portefeuille au lieu de plusieurs fichiers qui se contredisent&nbsp;: chaque écran lit les mêmes données."
        bullets={[
          { texte: "Un état de santé par projet\u00a0: tenu, à surveiller, en dérive" },
          { texte: "Phase en cours et jalons clés de chaque projet" },
          { texte: "Import de vos fichiers Excel existants", aVenir: true },
        ]}
      >
        <div className={styles.panel}>
          <div className={styles.panelHead}>Portefeuille · état du jour</div>
          <div className={styles.pfBody}>
            {PORTEFEUILLE.map((p, i) => (
              <div
                key={p.nom}
                className={`${styles.pfRow} ${i === PORTEFEUILLE.length - 1 ? styles.pfRowLast : ""}`}
              >
                <div className={styles.pfName}>{p.nom}</div>
                <div className={styles.pfChips}>
                  {p.chips.map((c) => (
                    <span key={c.label} className={styles.chip} style={{ color: c.color }}>
                      {c.label}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </ModuleRow>

      {/* 02 CHARGE */}
      <ModuleRow
        num="02"
        label="Module charge"
        title="La charge avant la date"
        text="La surcharge se voit dans le plan de charge avant que vous ne promettiez un jalon — pas le jour où il saute. Par profil, par projet, par semaine."
        bullets={[
          { texte: "Charge par profil et par semaine, saisie projet par projet" },
          { texte: "Alerte au-delà du seuil que vous réglez (100\u00a0% au départ)" },
          { texte: "Profils en surcharge remontés sur «\u00a0Ma journée\u00a0»" },
        ]}
      >
        <div className={styles.panel}>
          <div className={styles.panelHead}>Charge par profil · semaine 38</div>
          <div className={styles.chBody}>
            {CHARGE.map((c) => (
              <div key={c.profil} className={styles.chRow}>
                <div className={styles.chProfil}>{c.profil}</div>
                <div className={styles.chBarWrap}>
                  <div className={styles.chTrack}>
                    <div
                      className={styles.barFill}
                      style={{ width: c.barre, background: c.couleur, boxShadow: `0 0 10px ${c.couleur}` }}
                    />
                  </div>
                  <div className={styles.chPct} style={{ color: c.texte }}>
                    {c.pct}
                  </div>
                </div>
              </div>
            ))}
            <div className={`${styles.note} ${styles.chNote}`}>
              Un profil au-delà du seuil, un autre à la limite&nbsp;: à regarder avant de promettre le jalon du 30/09.
            </div>
          </div>
        </div>
      </ModuleRow>

      {/* 03 ARBITRAGE */}
      <ModuleRow
        num="03"
        label="Module arbitrage"
        title="La grille, pas le couloir"
        text="Des critères pondérés, un score, une décision par projet, notée au journal. Une grille tirée de celle installée en mission depuis douze ans."
        bullets={[
          { texte: "Valeur, risque, coût\u00a0: des pondérations réglables" },
          { texte: "Décision et décideur notés au journal" },
          { texte: "Compte rendu de comité à l’écran, décisions exportables en CSV" },
        ]}
      >
        <div className={styles.panel}>
          <div className={styles.panelHead}>Grille d’arbitrage · comité du 18 sept.</div>
          <div className={styles.arBody}>
            <div role="table" aria-label="Grille d’arbitrage">
              <div className={styles.arHead} role="row">
                <div role="columnheader">Projet</div>
                <div className={styles.arHeadRight} role="columnheader">Valeur</div>
                <div className={styles.arHeadRight} role="columnheader">Risque</div>
                <div className={styles.arHeadRight} role="columnheader">Coût maît.</div>
                <div className={styles.arHeadRight} role="columnheader">Score</div>
              </div>
              {ARBITRAGE.map((a) => (
                <div key={a.nom} className={styles.arRow} role="row">
                  <div className={styles.arName} role="cell">{a.nom}</div>
                  <div className={styles.arNum} role="cell">{a.valeur}</div>
                  <div className={styles.arNum} role="cell">{a.risque}</div>
                  <div className={styles.arNum} role="cell">{a.cout}</div>
                  <div
                    role="cell"
                    className={styles.arScore}
                    style={
                      a.haut
                        ? { color: CYAN, textShadow: "0 0 14px rgba(0,217,255,0.8)" }
                        : { color: "rgba(255,255,255,0.7)" }
                    }
                  >
                    {a.score}
                  </div>
                </div>
              ))}
            </div>
            <div className={`${styles.note} ${styles.arNote}`}>
              Pondération&nbsp;: valeur 40&nbsp;% · risque à ne pas faire 35&nbsp;% · coût maîtrisé 25&nbsp;%
            </div>
          </div>
        </div>
      </ModuleRow>

      {/* 04 RISQUES */}
      <ModuleRow
        num="04"
        label="Module risques"
        title="Un registre court, des propriétaires nommés"
        text="Un registre qui tient sur un écran&nbsp;: au-delà de quinze risques, personne ne les traite. Chaque ligne a un propriétaire et une date de revue."
        bullets={[
          { texte: "Criticité, propriétaire, mitigation datée" },
          { texte: "Revues en retard signalées d’office, avec un seuil réglable" },
          { texte: "Un risque clos reste visible et se rouvre d’un clic" },
        ]}
      >
        <div className={styles.panel}>
          <div className={styles.panelHead}>Registre des risques · propriétaires et revues</div>
          <div className={styles.rqBody}>
            {RISQUES.map((r, i) => (
              <div key={r.nom} className={`${styles.rqRow} ${i === RISQUES.length - 1 ? styles.rqRowLast : ""}`}>
                <div className={styles.rqName}>{r.nom}</div>
                <div className={styles.rqMeta}>
                  <span className={styles.chip} style={{ color: r.niveau.color }}>
                    {r.niveau.label}
                  </span>
                  <span className={styles.rqOwner}>{r.meta}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </ModuleRow>

      {/* 05 BUDGET */}
      <ModuleRow
        num="05"
        label="Module budget"
        title="La trajectoire coûts"
        text="Engagé, consommé, reste à faire — et l’engagé séparé en CAPEX et OPEX, chacun face à son enveloppe votée. La trajectoire budgétaire au même rythme que la trajectoire délais."
        bullets={[
          { texte: "CAPEX / OPEX distingués, de la demande au suivi" },
          { texte: "Écart budget calculé en continu" },
          { texte: "Vue COMEX en une page, prête à projeter" },
        ]}
        last
      >
        <div className={styles.panel}>
          <div className={styles.panelHead}>Suivi budgétaire · portefeuille 2026</div>
          <div className={styles.bdBody}>
            <div className={styles.bdStats}>
              {BUDGET_STATS.map((s) => (
                <div key={s.label}>
                  <div className={styles.bdStatNum} style={{ color: s.color, textShadow: s.shadow }}>
                    {s.valeur}
                  </div>
                  <div className={styles.bdStatLabel}>{s.label}</div>
                </div>
              ))}
            </div>
            <div className={styles.bdBars}>
              {BUDGET_BARS.map((b) => (
                <div key={b.label} className={styles.bdBarRow}>
                  <div className={styles.bdBarLabel}>{b.label}</div>
                  <div className={styles.bdTrack}>
                    <div
                      className={styles.barFill}
                      style={{ width: b.barre, background: b.couleur, boxShadow: b.shadow }}
                    />
                  </div>
                  <div className={styles.bdBarValue}>{b.valeur}</div>
                </div>
              ))}
            </div>
            <div className={`${styles.note} ${styles.bdNote}`}>
              Trajectoire mise à jour à chaque feuille de temps validée et à chaque reste à faire réestimé.
            </div>
          </div>
        </div>
      </ModuleRow>
    </div>
  );
}
