import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { EDITEUR } from "@/components/editeur";
import SectionDivider from "@/components/SectionDivider";
import section from "@/components/section.module.css";
import styles from "./ressources.module.css";

export const metadata: Metadata = {
  title: "Ressources — PMO Laboratory",
  description:
    "Les modèles du pilotage : grille d’arbitrage, tableau de bord, registre des risques, scénarios. Plus le relevé du marché et la formation à l’outil PPM.",
};

type KitItem = {
  kicker: string;
  title: string;
  text: string;
};

// Les PDF ne sont plus téléchargeables en ligne : chaque carte prépare une demande par e-mail.
// L'objet du courriel garde l'apostrophe droite : le titre affiché a l'apostrophe courbe (U+2019).
function demande(titre: string) {
  return `mailto:${EDITEUR.courriel}?subject=${encodeURIComponent(`Demande du modèle : ${titre.replace(/\u2019/g, "'")}`)}`;
}

// « Demander une date » de la formation prépare aussi un e-mail (apostrophe droite dans l'objet).
const DEMANDE_FORMATION = `mailto:${EDITEUR.courriel}?subject=${encodeURIComponent("Formation à l'outil PPM")}`;

const KIT: KitItem[] = [
  {
    kicker: "Portefeuille",
    title: "La grille d’arbitrage",
    text: "Le modèle installé en mission — colonnes, règles de pondération, décisions.",
  },
  {
    kicker: "Portefeuille",
    title: "Le tableau de bord",
    text: "Prévu, réalisé, reste à faire — et la décision attendue du comité.",
  },
  {
    kicker: "Programme",
    title: "Le registre des risques",
    text: "Propriétaires nommés, mitigations datées, quinze lignes maximum.",
  },
  {
    kicker: "Programme",
    title: "Reprendre un programme en dérive",
    text: "Les dix premiers gestes, dans l’ordre. La méthode complète.",
  },
  {
    kicker: "Schéma directeur",
    title: "La grille de scénarios",
    text: "Six critères pondérés pour comparer des scénarios SDSI ou SIRH, et en arbitrer deux.",
  },
];

type Stat = {
  value: string;
  label: string;
  note: string;
};

const STATS: Stat[] = [
  { value: "3\u00a0821", label: "missions en ligne", note: "sur 23 plateformes suivies" },
  { value: "559\u00a0€", label: "TJM médian affiché", note: "sur 1\u00a0386 annonces qui le publient" },
  { value: "37\u00a0%", label: "disparaissent en 7\u00a0jours", note: "durée de vie réelle des annonces" },
  { value: "7\u00a0%", label: "de full remote", note: "sur celles qui le précisent" },
  { value: "700\u00a0€", label: "le rôle le mieux payé", note: "directeur de projet · 110 annonces" },
];

export default function Ressources() {
  return (
    <div>
      <Nav />
      <main id="contenu">

      <div className={styles.hero}>
        <div className={styles.heroPulse} />
        <div className={styles.heroContent}>
          <div className={styles.eyebrowRow}>
            <span className={styles.eyebrowDash} />
            <span className={section.eyebrowSurViolet}>Ressources</span>
          </div>
          <h1 className={styles.heroTitle}>
            La méthode d’abord, l’outil ensuite.
          </h1>
          <p className={styles.heroLead}>
            Les modèles que nous installons en mission se demandent par e-mail. Vous voyez ainsi à quoi
            ressemble un pilotage tenu avant de vous équiper de l’outil.
          </p>
        </div>
      </div>

      <div className={styles.plain}>
        <SectionDivider />
        <div className={styles.wrap}>
          <div className={`${styles.kitHead} reveal`}>
            <h2 className={styles.h2}>La boîte à outils du pilotage</h2>
            <div className={styles.kitNote}>PDF · sur demande par e-mail à {EDITEUR.courriel}</div>
          </div>
          <div className={`${styles.kitGrid} reveal`}>
            {KIT.map((k) => (
              <a key={k.title} href={demande(k.title)} className={styles.kitCard}>
                <div className={styles.kitKicker}>{k.kicker}</div>
                <h3 className={styles.kitTitle}>{k.title}</h3>
                <div className={styles.kitText}>{k.text}</div>
                <div className={styles.kitDownload}>Demander le PDF →</div>
              </a>
            ))}
            <div className={styles.kitNext}>
              <div className={styles.kitKicker}>Et ensuite</div>
              <h3 className={styles.kitTitle}>Les mêmes modèles, dans l’outil</h3>
              <div className={styles.kitNextText}>
                Ces PDF sont la méthode. L’outil PPM en reprend la grille d’arbitrage, le tableau de bord
                et le registre des risques, calcule les écarts et affiche la vue COMEX. À voir pendant la
                démo, sur un portefeuille d’exemple.
              </div>
              <a href="/atelier#demo" className={styles.kitNextLink}>
                Demander une démo →
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.releve}>
        <div className={styles.releveInner}>
          <div className={`${styles.headBlock} reveal`}>
            <div className={section.eyebrow}>Le relevé du marché</div>
            <h2 className={styles.h2Balance}>Un labo mesure. Voici ce que nous mesurons.</h2>
            <p className={styles.headLead}>
              Chaque jour, les annonces de missions de pilotage sont collectées et suivies jusqu’à
              leur disparition. Les chiffres ci-dessous sont ceux d’un relevé daté&nbsp;; les chiffres à jour,
              recalculés à chaque relevé, sont publiés avec leurs limites sur clairevandesype.com.
            </p>
          </div>
          <div className={`${styles.statGrid} reveal`}>
            {STATS.map((s) => (
              <div key={s.label} className={styles.stat}>
                <div className={styles.statValue}>{s.value}</div>
                <div className={styles.statLabel}>{s.label}</div>
                <div className={styles.statNote}>{s.note}</div>
              </div>
            ))}
          </div>
          <div className={styles.releveFoot}>
            <div className={styles.releveFootNote}>
              Mesuré le 28 octobre 2026 · 16&nbsp;618 annonces suivies depuis leur parution.
            </div>
            <a href="https://clairevandesype.com/#releve" className={section.link}>
              Voir les planches du dernier relevé →
            </a>
          </div>
        </div>
      </div>

      <div className={styles.plain}>
        <SectionDivider />
        <div className={styles.wrapTall}>
          <div className={`${styles.headBlock} reveal`}>
            <div className={section.eyebrow}>Apprendre</div>
            <h2 className={styles.h2Balance}>Les guides et la formation</h2>
            <p className={styles.headLead}>
              Un guide tient dans une soirée et se pratique le lendemain. La formation, elle, se fait dans
              l’outil, sur un portefeuille d’exemple.
            </p>
          </div>

          <div className={`${styles.guideGrid} reveal`}>
            <div className={styles.guideCard}>
              <div className={styles.guideTop}>
                <div className={styles.guideKicker}>Guide · disponible</div>
                <div className={styles.guidePrice}>12&nbsp;€&nbsp;<span className={styles.guideUnit}>TTC</span></div>
              </div>
              <h3 className={styles.guideTitle}>Le marché du pilotage</h3>
              <div className={styles.guideText}>
                Ce que des milliers d’annonces disent des TJM, du remote et de la durée de vie des
                missions. 27 pages, les fourchettes par rôle, la carte des bassins, et comment défendre
                un chiffre.
              </div>
              <a href="https://clairevandesype.com/#guides" className={styles.guideLink}>
                Acheter le guide →
              </a>
            </div>

            <div id="formation" className={styles.guideCardFeatured}>
              <div className={styles.guideTop}>
                <div className={styles.guideKicker}>Formation à l’outil</div>
                <div className={styles.guidePriceGlow}>890&nbsp;€&nbsp;<span className={styles.guideUnit}>HT</span></div>
              </div>
              <h3 className={styles.guideTitle}>Prendre en main l’outil PPM</h3>
              <div className={styles.guideTextBright}>
                Une demi-journée, jusqu’à six personnes, sur un portefeuille d’exemple&nbsp;: grille
                d’arbitrage, préparation d’un comité, suivi du portefeuille.
              </div>
              <a href={DEMANDE_FORMATION} className={styles.guideLink}>
                Demander une date →
              </a>
            </div>

            <div className={styles.guideCardMuted}>
              <div className={styles.guideTop}>
                <div className={styles.guideKickerMuted}>Parcours métier</div>
                <div className={styles.guidePrice}>1&nbsp;290&nbsp;€&nbsp;<span className={styles.guideUnit}>TTC</span></div>
              </div>
              <h3 className={styles.guideTitle}>Piloter par la valeur</h3>
              <div className={styles.guideText}>
                Apprendre le métier&nbsp;: quatre modules vidéo, les cahiers d’exercices et leurs
                corrigés, les modèles de la boîte à outils. 20&nbsp;h, à votre rythme. Offre accompagnée à
                1&nbsp;680&nbsp;€&nbsp;TTC. Premiers modules en cours d’enregistrement&nbsp;: pré-inscription
                ouverte.
              </div>
              <a href="https://clairevandesype.com/#kit" className={styles.guideLink}>
                Le programme →
              </a>
            </div>
          </div>

          <div className={styles.guideNotes}>
            <div className={styles.guideNote}>
              <strong>En préparation —</strong> Prendre un pilotage en main · Le cahier d’exercices
              PMO · Lire un portefeuille.
            </div>
          </div>
        </div>
      </div>

      <div className={styles.cta}>
        <div className={styles.ctaGrid} />
        <div className={styles.ctaInner}>
          <h2 className={styles.ctaTitle}>
            Les modèles vous ont servi&nbsp;? Voyez-les à l’œuvre dans l’outil.
          </h2>
          <div className={styles.ctaActions}>
            <a href="/atelier#demo" className={styles.btnPrimary}>
              Demander une démo
            </a>
            <a href="/outil" className={styles.btnSecondary}>
              Voir les modules
            </a>
          </div>
        </div>
      </div>

      </main>
      <Footer />
    </div>
  );
}
