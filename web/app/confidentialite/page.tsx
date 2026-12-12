import { Fragment } from "react";
import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { EDITEUR } from "@/components/editeur";
import styles from "@/components/legal.module.css";
import { JOURS_DEMO } from "@/components/connexion/demo";

export const metadata: Metadata = {
  title: "Confidentialité — PMO Laboratory",
  description:
    "Vos données sur pmo-laboratory.com : pas de cookie, pas de mesure d’audience. Ce qui est traité, pourquoi, combien de temps, et comment exercer vos droits.",
};

type Traitement = { titre: string; lignes: { nom: string; texte: string }[] };

const TRAITEMENTS: Traitement[] = [
  {
    titre: "Vous visitez le site",
    lignes: [
      {
        nom: "Données",
        texte:
          "Votre adresse IP, que notre hébergeur GitHub enregistre pour la sécurité. Nous n’avons pas accès à ces journaux.",
      },
      {
        nom: "Autre site appelé",
        texte:
          "Sur l’accueil et sur la page L’atelier, les logos viennent de clairevandesype.com, notre autre site, hébergé lui aussi par GitHub. Votre adresse IP lui parvient.",
      },
      { nom: "Base légale", texte: "Notre intérêt légitime\u00a0: afficher le site et le protéger des attaques." },
      { nom: "Durée", texte: "Fixée par GitHub." },
    ],
  },
  {
    titre: "Vous demandez une démo ou vous nous écrivez",
    lignes: [
      {
        nom: "Données",
        texte:
          "Ce que vous choisissez de nous dire\u00a0: nom, société, adresse e-mail, nombre de projets, besoin, contexte. La démo se fait sur un portefeuille d’exemple\u00a0: aucun fichier à nous envoyer.",
      },
      {
        nom: "Comment",
        texte:
          "Le formulaire n’envoie rien au site. Il prépare un message dans votre propre messagerie\u00a0: vous le relisez, puis vous l’envoyez. Il arrive dans notre boîte, hébergée par Google.",
      },
      {
        nom: "But",
        texte:
          "Vous répondre, préparer la démo, vous ouvrir un accès à la démonstration et vous faire une proposition, si vous les souhaitez.",
      },
      {
        nom: "Base légale",
        texte: "Les démarches que vous demandez avant un éventuel contrat\u00a0; à défaut, notre intérêt légitime à vous répondre.",
      },
      { nom: "Durée", texte: "Trois ans après notre dernier échange, si vous ne devenez pas client." },
    ],
  },
  {
    titre: "Vous réservez un rendez-vous",
    lignes: [
      {
        nom: "Données",
        texte:
          "Les liens «\u00a0Réserver 30 minutes\u00a0» et «\u00a0choisissez un créneau\u00a0» ouvrent le site de Calendly. C’est là que vous indiquez votre nom, votre adresse e-mail et un créneau. Rien n’est transmis à Calendly si vous ne cliquez pas.",
      },
      { nom: "But", texte: "Fixer le rendez-vous que vous demandez et le tenir avec vous." },
      { nom: "Base légale", texte: "Les démarches que vous demandez avant un éventuel contrat." },
      { nom: "Durée", texte: "Un an après le rendez-vous." },
    ],
  },
  {
    titre: "Vous vous connectez à l’outil",
    lignes: [
      {
        nom: "Données",
        texte:
          "Votre identifiant et une clé technique calculée à partir de votre mot de passe, gardés dans votre navigateur seulement. Une empreinte de votre compte (des suites de caractères calculées à partir de votre identifiant et de votre mot de passe) figure aussi dans le code public du site, comme celle de chaque compte, avec la date de fin s’il s’agit d’un accès de démonstration. Votre mot de passe est vérifié sur votre appareil\u00a0: il n’est ni envoyé ni conservé.",
      },
      {
        nom: "Ce que vous saisissez",
        texte:
          "Ce que vous changez dans l’outil est enregistré dans votre navigateur seulement, à part pour chaque compte, pour le retrouver à votre prochaine visite\u00a0: rien ne nous est transmis. L’outil en ligne reste une démonstration\u00a0: n’y saisissez pas de données confidentielles.",
      },
      { nom: "Base légale", texte: "L’exécution du service que vous demandez\u00a0: rester connecté." },
      {
        nom: "Durée",
        texte:
          `Votre session\u00a0: jusqu’à la fermeture de l’onglet\u00a0; trente jours si vous cochez «\u00a0Rester connecté\u00a0» (passé ce délai, la trace s’efface à votre prochaine visite de la page de connexion ou de l’outil). «\u00a0Se déconnecter\u00a0» l’efface tout de suite. Ce que vous saisissez dans l’outil\u00a0: jusqu’à ce que vous choisissiez «\u00a0Repartir de la démonstration\u00a0», en bas du menu de l’outil, ou que vous effaciez les données du site dans votre navigateur. Un accès de démonstration dure ${JOURS_DEMO}\u00a0jours à partir du jour où il est ouvert, quel que soit le navigateur\u00a0; sa date de fin est rappelée en bas du menu de l’outil. Passé cette date, ce que vous avez saisi n’est pas effacé\u00a0: tant que cet accès n’a pas été retiré du site, la page de connexion vous propose de l’effacer, y compris si vous vous y reconnectez avec cet accès\u00a0; ensuite, effacez les données du site dans votre navigateur.`,
      },
    ],
  },
  {
    titre: "Vous devenez client",
    lignes: [
      { nom: "Données", texte: "Vos coordonnées professionnelles, le contrat, les factures et nos échanges." },
      { nom: "But", texte: "Exécuter le contrat, vous facturer, tenir notre comptabilité." },
      { nom: "Base légale", texte: "Le contrat, et nos obligations comptables." },
      {
        nom: "Durée",
        texte:
          "La durée du contrat, puis cinq ans pour le contrat et nos échanges, et dix ans pour les factures.",
      },
    ],
  },
];

const DROITS = [
  "obtenir une copie de vos données\u00a0;",
  "les faire corriger ou effacer\u00a0;",
  "vous opposer à leur utilisation, ou la faire limiter\u00a0;",
  "récupérer celles que vous nous avez fournies, pour les confier à quelqu’un d’autre\u00a0;",
  "dire ce qu’elles doivent devenir après votre décès.",
];

export default function Confidentialite() {
  return (
    <div>
      <Nav />
      <main id="contenu" className={styles.page}>
        <div className={styles.inner}>
          <div className={styles.eyebrow}>Vos données</div>
          <h1 className={styles.title}>Confidentialité</h1>
          <p className={styles.lead}>
            Pas de cookie, pas de mesure d’audience, pas de publicité. Vous pouvez lire ce site sans nous dire qui
            vous êtes.
          </p>
          <p className={styles.date}>Dernière mise à jour&nbsp;: 12 décembre 2026</p>

          <section className={styles.section}>
            <h2 className={styles.h2}>Qui est responsable</h2>
            <p>
              {EDITEUR.nom}, sous le nom {EDITEUR.marque}. Pour toute question sur vos données&nbsp;:{" "}
              <a href={`mailto:${EDITEUR.courriel}`}>{EDITEUR.courriel}</a>. Les autres coordonnées sont dans les{" "}
              <a href="/mentions-legales">mentions légales</a>.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.h2}>Ce qui est traité, et pourquoi</h2>
            <p>Aucune de ces informations n’est obligatoire pour consulter le site.</p>
            {TRAITEMENTS.map((t) => (
              <div key={t.titre} className={styles.carte}>
                <h3 className={styles.h3}>{t.titre}</h3>
                <dl className={styles.fiche}>
                  {t.lignes.map((l) => (
                    <Fragment key={l.nom}>
                      <dt>{l.nom}</dt>
                      <dd>{l.texte}</dd>
                    </Fragment>
                  ))}
                </dl>
              </div>
            ))}
          </section>

          <section className={styles.section}>
            <h2 className={styles.h2}>Cookies et stockage dans votre navigateur</h2>
            <p>
              Le site ne dépose aucun cookie et n’utilise aucun outil de statistiques. Les polices de caractères sont
              servies par le site lui-même.
            </p>
            <p>Trois choses seulement peuvent être gardées dans votre navigateur, sans nous être transmises&nbsp;:</p>
            <ul>
              <li>votre session, si vous vous connectez à l’outil, pour vous garder connecté&nbsp;;</li>
              <li>ce que vous changez dans l’outil, pour le retrouver à votre prochaine visite&nbsp;;</li>
              <li>
                l’adresse et le besoin saisis sur l’accueil, le temps de les reprendre dans le formulaire de démo.
              </li>
            </ul>
            <p>
              Toutes trois sont indispensables à ce que vous demandez. C’est pourquoi aucun bandeau de consentement
              ne s’affiche.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.h2}>Qui d’autre y a accès</h2>
            <p>Vos données ne sont ni vendues ni louées. Trois prestataires peuvent en traiter une partie&nbsp;:</p>
            <ul>
              <li>GitHub, qui héberge le site&nbsp;;</li>
              <li>Google, qui héberge notre messagerie&nbsp;;</li>
              <li>Calendly, si vous réservez un rendez-vous en ligne.</li>
            </ul>
            <p>
              Ces sociétés sont américaines et peuvent traiter des données aux États-Unis. Elles déclarent adhérer au cadre
              de protection des données entre l’Union européenne et les États-Unis (<em>Data Privacy Framework</em>),
              que la Commission européenne a reconnu en 2023.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.h2}>Vos droits</h2>
            <p>Vous pouvez à tout moment&nbsp;:</p>
            <ul>
              {DROITS.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
            <p>
              Écrivez à{" "}
              <a href={`mailto:${EDITEUR.courriel}?subject=${encodeURIComponent("Mes données personnelles")}`}>
                {EDITEUR.courriel}
              </a>
              . Nous répondons dans le mois. Aucune décision n’est prise à votre sujet de façon automatique.
            </p>
            <p>
              Si notre réponse ne vous convient pas, vous pouvez saisir la CNIL&nbsp;:{" "}
              <a href="https://www.cnil.fr/fr/plaintes">cnil.fr/fr/plaintes</a>, ou 3 place de Fontenoy, TSA 80715, 75334
              Paris Cedex 07.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
