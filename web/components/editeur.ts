/*
 * Informations légales de l'éditeur du site : LE SEUL FICHIER À REMPLIR.
 *
 * L'éditeur est la société PMO BI, présidée par Claire Van De Sype. Ces valeurs reprennent
 * l'article 1 des conditions de vente publiées sur clairevandesype.com (cgv.html), et le numéro
 * de téléphone affiché sur ce même site : si la société change (siège, capital, présidence,
 * téléphone), corriger les deux sites ensemble.
 *
 * Un champ laissé à null s'affiche « à compléter » sur /mentions-legales. Ne jamais inventer
 * une valeur : la demander à Claire.
 *
 * ⚠ Le dépôt est public, et ces informations le sont aussi en ligne : c'est la loi qui
 * demande de les publier (loi du 21 juin 2004, article 1-1).
 */

export type Editeur = {
  /** Dénomination sociale de la société qui édite le site. */
  nom: string;
  /** Nom sous lequel le site et l'outil sont présentés. */
  marque: string;
  courriel: string;
  /** Présidente de la société : elle la représente, dirige la publication et signe les contenus. */
  dirigeante: string;
  /** Forme juridique, en toutes lettres. */
  statut: string | null;
  /** Capital social, avec son unité. */
  capital: string | null;
  /** Les 9 chiffres, ex. "123 456 789". */
  siren: string | null;
  /** Registre d'immatriculation, avec sa ville. */
  registre: string | null;
  /** Siège social, sur une ligne. */
  adresse: string | null;
  /** Format international, ex. "+33 1 23 45 67 89" : le lien d'appel en est tiré. */
  telephone: string | null;
  /** Numéro de TVA intracommunautaire, "FR…". */
  tva: string | null;
};

export const EDITEUR: Editeur = {
  nom: "PMO BI",
  marque: "PMO Laboratory",
  courriel: "claire.vandesype@pmo-laboratory.com",
  dirigeante: "Claire Van De Sype",
  statut: "Société par actions simplifiée à associé unique (SASU)",
  capital: "1 000 €",
  siren: "952 912 418",
  registre: "Registre du commerce et des sociétés (RCS) de Compiègne",
  adresse: "107 rue de la République, 60880 Le Meux, France",
  telephone: "+33 6 43 65 35 06",
  tva: "FR 20 952 912 418",
};
