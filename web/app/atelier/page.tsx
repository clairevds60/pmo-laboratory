import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { JOURS_DEMO } from "@/components/connexion/demo";
import SectionDivider from "@/components/SectionDivider";
import section from "@/components/section.module.css";
import { AGENDA } from "@/components/demande";
import { EDITEUR } from "@/components/editeur";
import { LOGOS, PRECISION_REFERENCES, STATS } from "@/components/reperes";
import styles from "./atelier.module.css";
import DemoPanel from "./DemoPanel";

export const metadata: Metadata = {
  title: "L’atelier de Claire Van De Sype — PMO Laboratory",
  description:
    "L’atelier de Claire Van De Sype : douze ans de pilotage, 150 M€ de budgets IT, 500+ projets. Le terrain qui a écrit la méthode, et la démo de l’outil PPM.",
};

const PRINCIPES = [
  {
    num: "01",
    title: "Construire pour partir",
    text: "Les rituels, les outils et les référentiels installés restent après le départ du consultant. Un PMO qui se rend indispensable a échoué — un outil qui vous rend captif aussi. Les principaux tableaux de l’outil s’exportent en CSV, à ouvrir dans Excel.",
  },
  {
    num: "02",
    title: "Mesurer, pas estimer",
    text: "Le marché du pilotage est mesuré chaque matin et publié avec ses limites, parce que personne ne le fait. L’outil applique la même règle\u00a0: ses principaux indicateurs disent d’où ils viennent.",
  },
  {
    num: "03",
    title: "Dire non assez tôt",
    text: "Tenir une date, ou annoncer la nouvelle suffisamment tôt pour qu’elle reste tenable. Le module charge sert à cela\u00a0: la charge de chaque profil, semaine par semaine, avec une alerte au-delà du seuil. L’argument arrive avant l’engagement, pas après.",
  },
];

const MISSION_STATS = [
  { num: "3", label: "phases séquencées", green: false },
  { num: "12", label: "applications orchestrées", green: false },
  { num: "0", label: "rupture d’appro.", green: true },
];

const QUOTES = [
  {
    text: "«\u00a0Elle construit des outils de pilotage qui permettent réellement d’arbitrer, de prioriser et de sécuriser l’exécution.\u00a0»",
    author: "Cyril Zenouda · Program Manager · mission SGD Pharma",
  },
  {
    text: "«\u00a0Claire a su reprendre au pied levé les activités de PMO dans le cadre d’un schéma directeur SI déjà lancé.\u00a0»",
    author: "Associée, mc2i · responsable directe de la mission",
  },
];

const BULLETS = [
  "Aucune préparation, aucun fichier à nous envoyer.",
  `Après l’appel, accès à la démonstration pendant ${JOURS_DEMO}\u00a0jours, si vous le souhaitez.`,
  "L’outil\u00a0: démonstration en ligne, abonnement à venir.",
];

export default function Atelier() {
  return (
    <div>
      <Nav />
      <main id="contenu">

      {/* ------------------------------------------------------------ hero */}
      <div className={styles.hero}>
        <div className={styles.heroPulse} />
        <div className={styles.heroInner}>
          <div className={`${styles.heroCopy} reveal`}>
            <div className={styles.eyebrowRow}>
              <span className={styles.eyebrowDash} />
              <span className={section.eyebrowSurViolet}>L’atelier</span>
            </div>
            <h1 className={styles.heroTitle}>Un outil écrit par quelqu’un qui a tenu les délais</h1>
            <p className={styles.heroLead}>
              PMO Laboratory est l’atelier d’outils de <strong>Claire Van De Sype</strong>, consultante
              indépendante en direction de projet, PMO et pilotage financier. Douze ans à faire aboutir des
              portefeuilles, des budgets et des gouvernances — luxe, pharma, banque, assurance, industrie, énergie.
            </p>
            <p className={styles.heroLeadSub}>
              L’outil PPM n’est pas né d’une étude de marché&nbsp;: il reprend les fichiers qu’elle
              reconstruisait à chaque mission. Le principe est le même que celui de ses
              interventions — installer ce qui reste quand elle repart.
            </p>
            <a href="https://clairevandesype.com/" className={section.link}>
              Le site de la consultante →
            </a>
          </div>
          <div className={styles.heroStats}>
            {STATS.map((s) => (
              <div key={s.label} className={styles.stat}>
                <div className={styles.statNum}>{s.num}</div>
                <div className={styles.statLabel}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* -------------------------------------------------- trois principes */}
      <div id="principes" className={styles.principes}>
        <SectionDivider />
        <div className={styles.principesInner}>
          <h2 className={styles.h2}>Trois principes, de la mission à l’outil</h2>
          <div className={`${styles.principeGrid} reveal`}>
            {PRINCIPES.map((p) => (
              <div key={p.num} className={styles.principe}>
                <div className={styles.principeNum}>{p.num}</div>
                <h3 className={styles.principeTitle}>{p.title}</h3>
                <div className={styles.principeText}>{p.text}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------- le terrain */}
      <div id="terrain" className={styles.terrain}>
        <div className={styles.terrainInner}>
          <div className={styles.terrainHead}>
            <div className={section.eyebrow}>Le terrain</div>
            <h2 className={styles.h2Balance}>Les programmes qui ont écrit la méthode</h2>
          </div>

          <div className={styles.references}>
            <div className={styles.logoRow}>
              {LOGOS.map((l) => (
                <div key={l.alt} className={styles.logoPlate}>
                  <img
                    src={l.src}
                    alt={l.alt}
                    width={l.l}
                    height={l.h}
                    className={styles.logoImg}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              ))}
            </div>
            <p className={styles.precision}>{PRECISION_REFERENCES}</p>
          </div>

          <div className={styles.missionGrid}>
            <div className={styles.mission}>
              <div className={styles.missionMeta}>GSK · industrie pharmaceutique · 2026</div>
              <h3 className={styles.missionTitle}>PMO &amp; Cutover Lead — bascule SAP S/4HANA</h3>
              <div className={styles.missionText}>
                Préparer la bascule ERP d’un site industriel BPF, l’un des trois de la première vague
                France d’un programme mondial.
              </div>
              <div className={styles.missionStats}>
                {MISSION_STATS.map((m) => (
                  <div key={m.label}>
                    <div
                      className={`${styles.missionStatNum} ${m.green ? styles.missionStatNumGreen : ""}`}
                    >
                      {m.num}
                    </div>
                    <div className={styles.missionStatLabel}>{m.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.quotes}>
              {QUOTES.map((q) => (
                <figure key={q.author} className={styles.quote}>
                  <blockquote className={styles.quoteText}>{q.text}</blockquote>
                  <figcaption className={styles.quoteAuthor}>{q.author}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------ démo */}
      <div id="demo" className={styles.demo}>
        <div className={styles.demoGrid} />
        <div className={styles.demoInner}>
          <div className={styles.demoCopy}>
            <div className={section.eyebrow}>Démo</div>
            <h2 className={styles.demoTitle}>Trente minutes, notre écran, vos questions</h2>
            <p className={styles.demoLead}>
              Décrivez le contexte en trois lignes. On parcourt l’outil ensemble sur un portefeuille
              d’exemple, de l’arbitrage à la vue COMEX. Et si l’outil n’est pas fait pour vous, on vous le
              dira pendant l’appel.
            </p>
            <ul role="list" className={styles.bullets}>
              {BULLETS.map((b) => (
                <li key={b} className={styles.bullet}>
                  <span className={styles.bulletDot} />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <div className={styles.demoLinks}>
              <a href={`mailto:${EDITEUR.courriel}`}>{EDITEUR.courriel}</a>
              <a href={AGENDA}>Réserver 30&nbsp;minutes</a>
              <a href="https://www.linkedin.com/in/claire-vandesype">LinkedIn</a>
            </div>
          </div>

          <DemoPanel />
        </div>
      </div>

      </main>
      <Footer />
    </div>
  );
}
