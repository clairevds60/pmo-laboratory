/*
 * Informations légales de l'éditeur du site : LE SEUL FICHIER À REMPLIR.
 *
 * Remplacer chaque null par la valeur entre guillemets. Tant qu'il reste null, la page
 * /mentions-legales affiche « à compléter » à cet endroit.
 *
 * ⚠ Le dépôt est public, et ces informations le seront aussi en ligne : c'est la loi qui
 * demande de les publier (loi du 21 juin 2004, article 1-1). Pour ne pas publier une adresse
 * personnelle, indiquer l'adresse de domiciliation de l'activité.
 */

export type Editeur = {
  nom: string;
  marque: string;
  site: string;
  courriel: string;
  /** Statut juridique. Entreprise individuelle : la mention « EI » est obligatoire, ex. "Entrepreneur individuel (EI)". */
  statut: string | null;
  /** Les 9 chiffres, ex. "123 456 789". */
  siren: string | null;
  /** Registre, ex. "Registre national des entreprises (RNE)" ou "RCS Paris 123 456 789". */
  registre: string | null;
  /** Adresse de l'activité, sur une ligne. */
  adresse: string | null;
  telephone: string | null;
  /** Numéro "FR…", ou "TVA non applicable, article 293 B du CGI" en franchise de TVA. */
  tva: string | null;
};

export const EDITEUR: Editeur = {
  nom: "Claire Van De Sype",
  marque: "PMO Laboratory",
  site: "pmo-laboratory.com",
  courriel: "claire.vandesype@pmo-laboratory.com",
  statut: null,
  siren: null,
  registre: null,
  adresse: null,
  telephone: null,
  tva: null,
};
