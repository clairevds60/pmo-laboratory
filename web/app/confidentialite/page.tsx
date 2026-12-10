import { Fragment } from "react";
import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { EDITEUR } from "@/components/editeur";
import styles from "@/components/legal.module.css";

export const metadata: Metadata = {
  title: "Confidentialité — PMO Laboratory",
  description:
    "Vos données sur pmo-laboratory.com : pas de cookie, pas de mesure d'audience. Ce qui est traité, pourquoi, combien de temps, et comment exercer vos droits.",
};

type Traitement = { titre: string; lignes: { nom: string; texte: string }[] };

const TRAITEMENTS: Traitement[] = [
  {
    titre: "Vous visitez le site",
    lignes: [
      {
        nom: "Données",
        texte:
          "Votre adresse IP, que notre hébergeur GitHub enregistre pour la sécurité. Nous n'avons pas accès à ces journaux.",
      },
      {
        nom: "Autre site appelé",
        texte:
          "Sur l'accueil et sur la page L'atelier, les logos viennent de clairevandesype.com, notre autre site, hébergé lui aussi par GitHub. Votre adresse IP lui parvient.",
      },
      { nom: "Base légale", texte: "Notre intérêt légitime : afficher le site et le protéger des attaques." },
      { nom: "Durée", texte: "Fixée par GitHub." },
    ],
  },
  {
    titre: "Vous demandez une démo ou vous nous écrivez",
    lignes: [
      {
        nom: "Données",
        texte:
          "Ce que vous choisissez de nous dire : nom, société, adresse électronique, nombre de projets, besoin, contexte.",
      },
      {
        nom: "Comment",
        texte:
          "Le formulaire n'envoie rien au site. Il prépare un message dans votre propre messagerie : vous le relisez, puis vous l'envoyez. Il arrive dans notre boîte, hébergée par Google.",
      },
      { nom: "But", texte: "Vous répondre, préparer la démo, vous faire une proposition si vous la souhaitez." },
      {
        nom: "Base légale",
        texte: "Les démarches que vous demandez avant un éventuel contrat ; à défaut, notre intérêt légitime à vous répondre.",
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
          "Le lien « Réserver 30 minutes » ouvre le site de Calendly. C'est là que vous indiquez votre nom, votre adresse électronique et un créneau. Rien n'est transmis à Calendly si vous ne cliquez pas.",
      },
      { nom: "Base légale", texte: "Les démarches que vous demandez avant un éventuel contrat." },
      { nom: "Durée", texte: "Un an après le rendez-vous." },
    ],
  },
  {
    titre: "Vous vous connectez à l'outil",
    lignes: [
      {
        nom: "Données",
        texte:
          "Votre identifiant et une empreinte technique de votre compte, gardés dans votre navigateur seulement. Votre mot de passe est vérifié sur votre appareil : il n'est ni envoyé ni conservé.",
      },
      {
        nom: "Ce que vous saisissez",
        texte:
          "L'outil en ligne est une démonstration : ce que vous y tapez reste dans votre navigateur et disparaît quand vous fermez ou rechargez la page.",
      },
      { nom: "Base légale", texte: "L'exécution du service que vous demandez : rester connecté." },
      {
        nom: "Durée",
        texte:
          "Jusqu'à la fermeture de l'onglet ; trente jours si vous cochez « Rester connecté ». « Se déconnecter » efface tout de suite.",
      },
    ],
  },
  {
    titre: "Vous devenez client",
    lignes: [
      { nom: "Données", texte: "Vos coordonnées professionnelles, le contrat, les factures et nos échanges." },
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
  "obtenir une copie de vos données ;",
  "les faire corriger ou effacer ;",
  "vous opposer à leur utilisation, ou la faire limiter ;",
  "récupérer celles que vous nous avez fournies, pour les confier à quelqu'un d'autre ;",
  "dire ce qu'elles doivent devenir après votre décès.",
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
            Pas de cookie, pas de mesure d&apos;audience, pas de publicité. Vous pouvez lire ce site sans nous dire qui
            vous êtes.
          </p>
          <p className={styles.date}>Dernière mise à jour : 10 décembre 2026</p>

          <section className={styles.section}>
            <h2 className={styles.h2}>Qui est responsable</h2>
            <p>
              {EDITEUR.nom}, sous le nom {EDITEUR.marque}. Pour toute question sur vos données :{" "}
              <a href={`mailto:${EDITEUR.courriel}`}>{EDITEUR.courriel}</a>. Les autres coordonnées sont dans les{" "}
              <a href="/mentions-legales">mentions légales</a>.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.h2}>Ce qui est traité, et pourquoi</h2>
            <p>Aucune de ces informations n&apos;est obligatoire pour consulter le site.</p>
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
              Le site ne dépose aucun cookie et n&apos;utilise aucun outil de statistiques. Les polices de caractères sont
              servies par le site lui-même.
            </p>
            <p>Deux choses seulement peuvent être gardées dans votre navigateur, sans nous être transmises :</p>
            <ul>
              <li>votre session, si vous vous connectez à l&apos;outil, pour vous garder connecté ;</li>
              <li>
                l&apos;adresse et le besoin saisis sur l&apos;accueil, le temps de les reprendre dans le formulaire de démo.
              </li>
            </ul>
            <p>
              L&apos;une et l&apos;autre sont indispensables à ce que vous demandez. C&apos;est pourquoi aucun bandeau de
              consentement ne s&apos;affiche.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.h2}>Qui d&apos;autre y a accès</h2>
            <p>Vos données ne sont ni vendues ni louées. Trois prestataires peuvent en traiter une partie :</p>
            <ul>
              <li>GitHub, qui héberge le site ;</li>
              <li>Google, qui héberge notre messagerie ;</li>
              <li>Calendly, si vous réservez un rendez-vous en ligne.</li>
            </ul>
            <p>
              Ces sociétés sont américaines et peuvent traiter des données aux États-Unis. Elles déclarent adhérer au cadre
              de protection des données entre l&apos;Union européenne et les États-Unis (<em>Data Privacy Framework</em>),
              que la Commission européenne a reconnu en 2023.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.h2}>Vos droits</h2>
            <p>Vous pouvez à tout moment :</p>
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
              . Nous répondons dans le mois. Aucune décision n&apos;est prise à votre sujet de façon automatique.
            </p>
            <p>
              Si notre réponse ne vous convient pas, vous pouvez saisir la CNIL :{" "}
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
