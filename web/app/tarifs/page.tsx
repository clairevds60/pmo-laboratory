import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { EDITEUR } from "@/components/editeur";
import section from "@/components/section.module.css";
import Formules from "./Formules";
import styles from "./tarifs.module.css";

export const metadata: Metadata = {
  title: "Tarifs : outil PPM à partir de 39 € HT / mois — PMO Laboratory",
  description:
    "Les tarifs de l'outil PPM PMO Lab : Solo à 39 € HT / mois, Équipe à 149 € HT / mois, Entreprise sur devis. Option formation 890 € HT. Sans engagement.",
};

const FAQ: { q: string; r: string }[] = [
  {
    q: "Où vont nos données\u00a0?",
    r: "La démonstration ne contient que des données fictives. Avant d'y mettre vos projets, vous recevez par écrit le nom de l'hébergeur, le pays et la liste des sous-traitants.",
  },
  {
    q: "On part de six fichiers Excel. Ça se reprend\u00a0?",
    r: "Oui, c'est le cas le plus fréquent. L'import lit vos colonnes existantes\u00a0; la reprise est faite avec vous pendant la démo ou la formation.",
  },
  {
    q: "Combien de temps avant le premier COMEX outillé\u00a0?",
    r: "Une demi-journée pour un portefeuille de vingt projets, formation comprise. La grille d'arbitrage est paramétrée dans la même séance.",
  },
  {
    q: "L'abonnement est-il engageant\u00a0?",
    r: "Non. Mensuel résiliable à tout moment\u00a0; l'annuel offre deux mois et reste remboursable au prorata la première année.",
  },
  {
    q: "La formation passe-t-elle en OPCO\u00a0?",
    r: "Oui pour l'option formation, qui fait l'objet d'un contrat, d'un programme et d'une attestation. L'abonnement logiciel, lui, n'est pas finançable.",
  },
  {
    q: "Que se passe-t-il si nous arrêtons\u00a0?",
    r: "Export complet de vos données en Excel et PDF, à tout moment et sans frais. Vos référentiels vous appartiennent.",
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
          <div className={section.eyebrowSurViolet}>Tarifs · abonnement SaaS</div>
          <h1 className={styles.heroTitle}>
            Le prix d&apos;un outil, pas d&apos;un projet d&apos;intégration
          </h1>
          <p className={styles.heroLead}>
            Pas de coût de mise en service, pas de licence à négocier six mois. Vous vous abonnez, vous
            importez vos fichiers, vous pilotez. Résiliation à tout moment.
          </p>
        </div>
      </div>

      <div className={styles.plansWrap}>
        <Formules />

        <div className={styles.option}>
          <div className={styles.optionCopy}>
            <div className={styles.optionEyebrow}>Option · formation</div>
            <h2 className={styles.optionTitle}>Prendre en main l&apos;outil PPM</h2>
            <div className={styles.optionText}>
              Une demi-journée pour piloter votre portefeuille dedans, pas à côté&nbsp;: import de vos
              fichiers, paramétrage de la grille d&apos;arbitrage, premier comité préparé avec vous.
            </div>
          </div>
          <div className={styles.optionSide}>
            <div className={styles.priceRow}>
              <span className={styles.optionPrice}>890&nbsp;€</span>
              <span className={styles.optionPriceUnit}>HT · jusqu&apos;à 6 personnes</span>
            </div>
            <div className={styles.optionNote}>Éligible au financement OPCO</div>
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
            <h2 className={styles.faqTitle}>Ce qu&apos;on nous demande avant de signer</h2>
            <p className={styles.faqLead}>
              Une question qui n&apos;est pas là&nbsp;? Écrivez — la réponse sera franche, y compris quand
              elle est «&nbsp;non&nbsp;».
            </p>
            <a
              href={`mailto:${EDITEUR.courriel}?subject=${encodeURIComponent("Question avant abonnement")}`}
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
          <h2 className={styles.ctaTitle}>Essayez sur vos vrais projets, 14 jours</h2>
          <p className={styles.ctaLead}>
            On importe votre fichier de portefeuille pendant la démo. Si l&apos;outil ne vous sert pas,
            vous le saurez le premier jour.
          </p>
          <a href="/atelier#demo" className={styles.ctaButton}>
            Demander une démo
          </a>
          <div className={styles.ctaFine}>
            Sans engagement · résiliation à tout moment
          </div>
        </div>
      </div>

      </main>
      <Footer />
    </div>
  );
}
