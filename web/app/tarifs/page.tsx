import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { JOURS_DEMO } from "@/components/connexion/demo";
import { EDITEUR } from "@/components/editeur";
import section from "@/components/section.module.css";
import Formules from "./Formules";
import styles from "./tarifs.module.css";

export const metadata: Metadata = {
  title: "Tarifs prévus : outil PPM à partir de 39 € HT / mois — PMO Laboratory",
  description:
    "Les tarifs prévus de l’outil PPM PMO Lab : Solo à 39 € HT / mois, Équipe à 149 € HT / mois, Entreprise sur devis. Option formation 890 € HT. Démonstration en ligne, abonnement à venir.",
};

const FAQ: { q: string; r: string }[] = [
  {
    q: "Où vont nos données\u00a0?",
    r: "Aujourd’hui, nulle part\u00a0: l’outil en ligne est une démonstration, sur un portefeuille d’exemple, et ce que vous y changez reste dans votre navigateur. N’y saisissez pas de données confidentielles. Avant d’ouvrir l’outil à vos vrais projets, vous recevrez par écrit le nom de l’hébergeur, le pays et la liste des sous-traitants.",
  },
  {
    q: "Peut-on manipuler l’outil soi-même\u00a0?",
    r: `Oui, après la démo\u00a0: nous vous ouvrons un accès à la démonstration pendant ${JOURS_DEMO}\u00a0jours. Vous y travaillez sur un portefeuille d’exemple, à votre rythme\u00a0; ce que vous y changez reste dans votre navigateur.`,
  },
  {
    q: "On part de six fichiers Excel. Ça se reprend\u00a0?",
    r: "Pas encore\u00a0: l’import de fichiers Excel est à venir. La démonstration propose déjà un modèle de portefeuille à télécharger (CSV), avec les colonnes qu’utilise l’outil.",
  },
  {
    q: "L’abonnement est-il engageant\u00a0?",
    r: "L’abonnement n’est pas encore ouvert\u00a0: les prix ci-dessus sont des tarifs prévus. Sa durée et ses conditions d’arrêt seront écrites dans un contrat, remis avant toute souscription.",
  },
  {
    q: "La formation passe-t-elle en OPCO\u00a0?",
    r: "Pas pour le moment. La formation fait l’objet d’un contrat, d’un programme et d’une attestation, mais elle n’est pas finançable par un OPCO aujourd’hui. L’abonnement logiciel ne l’est pas non plus.",
  },
  {
    q: "Que se passe-t-il si nous arrêtons\u00a0?",
    r: "Ce que deviennent vos données à l’arrêt sera écrit dans le contrat d’abonnement, avant toute souscription. Dans la démonstration, les principaux tableaux s’exportent déjà en CSV, à ouvrir dans Excel.",
  },
];

export default function TarifsPage() {
  return (
    <div>
      <Nav />
      <main id="contenu">

      <div className={styles.hero}>
        <div className={styles.heroPulse} />
        <div className={styles.heroContent}>
          <div className={section.eyebrowSurViolet}>Tarifs · démonstration en ligne · abonnement à venir</div>
          <h1 className={styles.heroTitle}>
            Le prix d’un outil, pas d’un projet d’intégration
          </h1>
          <p className={styles.heroLead}>
            Pas de licence à négocier six mois. L’outil se découvre aujourd’hui en démonstration
            en ligne&nbsp;; l’abonnement est à venir, aux tarifs prévus ci-dessous.
          </p>
        </div>
      </div>

      <div className={styles.plansWrap}>
        <Formules />

        <div className={styles.option}>
          <div className={styles.optionCopy}>
            <div className={styles.optionEyebrow}>Option · formation</div>
            <h2 className={styles.optionTitle}>Prendre en main l’outil PPM</h2>
            <div className={styles.optionText}>
              Une demi-journée sur un portefeuille d’exemple&nbsp;: grille d’arbitrage, préparation d’un
              comité, suivi du portefeuille.
            </div>
          </div>
          <div className={styles.optionSide}>
            <div className={styles.priceRow}>
              <span className={styles.optionPrice}>890&nbsp;€</span>
              <span className={styles.optionPriceUnit}>HT · jusqu’à 6 personnes</span>
            </div>
            <a href="/ressources#formation" className={section.link}>
              Voir la formation →
            </a>
          </div>
        </div>
      </div>

      <div className={styles.faq}>
        <div className={styles.faqInner}>
          <div className={styles.faqCopy}>
            <div className={section.eyebrow}>Questions</div>
            <h2 className={styles.faqTitle}>Ce qu’on nous demande souvent</h2>
            <p className={styles.faqLead}>
              Une question qui n’est pas là&nbsp;? Écrivez à {EDITEUR.courriel} — la réponse sera franche, y compris quand
              elle est «&nbsp;non&nbsp;».
            </p>
            <a
              href={`mailto:${EDITEUR.courriel}?subject=${encodeURIComponent("Question sur l'outil PMO Lab")}`}
              className={section.link}
            >
              Poser la question →
            </a>
          </div>
          <div className={styles.faqList}>
            {FAQ.map((item) => (
              <div key={item.q} className={styles.faqItem}>
                <h3 className={styles.faqQ}>{item.q}</h3>
                <div className={styles.faqA}>{item.r}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.cta}>
        <div className={styles.ctaGrid} />
        <div className={styles.ctaContent}>
          <h2 className={styles.ctaTitle}>Voyez l’outil en trente minutes</h2>
          <p className={styles.ctaLead}>
            Une démo à notre écran, sur un portefeuille d’exemple&nbsp;: aucun fichier à nous envoyer,
            aucune préparation. Si l’outil n’est pas fait pour vous, on vous le dira pendant l’appel.
          </p>
          <a href="/atelier#demo" className={styles.ctaButton}>
            Demander une démo
          </a>
          <div className={styles.ctaFine}>
            Après l’appel, accès à la démonstration pendant {JOURS_DEMO}&nbsp;jours
          </div>
        </div>
      </div>

      </main>
      <Footer />
    </div>
  );
}
