import maquette from "./moteur/reglages.json";

/*
 * Enregistrement des données de l'outil, compte par compte (écrit à la main : la conversion n'y touche pas).
 *
 * Le moteur (moteur/moteur.js, généré depuis la maquette) part des données de démonstration
 * (moteur/donnees.js) et garde dans son état (this.state) tout ce que l'utilisatrice change par-dessus :
 * demandes déposées, notations, décisions, temps saisis, réglages… On enregistre cet état, sauf ce qui ne
 * relève que de la navigation (écran ouvert, panneaux, filtres, visite guidée), et on le remet en place à
 * l'ouverture suivante.
 *
 * Où : pour l'instant dans le navigateur (localStorage), sous une clé propre au compte. Le site est
 * statique (GitHub Pages) : il n'a pas de serveur où ranger des données. Le jour où l'outil aura le sien,
 * un autre magasin, au même contrat (lire, ecrire, effacer, ecarter), les y rangera : les données suivront
 * alors la personne d'un poste à l'autre et pourront être partagées avec ses collègues.
 *
 * Limites voulues à ce stade :
 *  - seuls les changements sont enregistrés : le portefeuille de base reste celui de la démonstration ;
 *  - propre à ce navigateur : rien n'est partagé entre postes ni entre collègues ;
 *  - deux onglets ouverts sur le même compte : le dernier qui enregistre l'emporte.
 */

/** Forme de l'enregistrement. À changer si son contenu change de sens : un format inconnu est mis de côté. */
export const FORMAT = 1;

/** Où l'outil range ses données, en texte. Asynchrone : le futur magasin du serveur passera par le réseau. */
export interface Magasin {
  /** Texte enregistré pour ce compte, ou null s'il n'y a rien. */
  lire(compte: string): Promise<string | null>;
  /** Remplace l'enregistrement du compte. Échoue si le stockage est plein ou interdit. */
  ecrire(compte: string, texte: string): Promise<void>;
  /** Efface l'enregistrement du compte ET sa copie mise de côté (« Repartir de la démonstration ») : plus rien ne reste. */
  effacer(compte: string): Promise<void>;
  /** Range à part un enregistrement que l'outil n'a pas pu reprendre : seul effacer() le supprime, après confirmation. */
  ecarter(compte: string, texte: string): Promise<void>;
}

const cle = (compte: string) => `pmolab.donnees.v${FORMAT}.${compte}`;
/** Copie mise de côté d'un enregistrement illisible ou d'un autre format. */
const cleEcartee = (compte: string) => cle(compte) + ".ecarte";

/** Le navigateur : localStorage, une clé par compte. Rien n'est envoyé sur le réseau. */
export const magasinNavigateur: Magasin = {
  async lire(compte) {
    try {
      return localStorage.getItem(cle(compte));
    } catch {
      return null; // stockage interdit : l'outil s'ouvre sur la démonstration
    }
  },
  async ecrire(compte, texte) {
    localStorage.setItem(cle(compte), texte);
  },
  async effacer(compte) {
    // l'un après l'autre : si l'un échoue, l'autre est quand même effacé
    for (const c of [cle(compte), cleEcartee(compte)]) {
      try {
        localStorage.removeItem(c);
      } catch {
        // stockage interdit : il n'y avait rien à effacer
      }
    }
  },
  async ecarter(compte, texte) {
    try {
      localStorage.setItem(cleEcartee(compte), texte);
    } catch {
      // stockage plein ou interdit : l'enregistrement d'origine reste en place, rien n'est perdu
    }
  },
};

/**
 * Ce qui relève de la navigation et n'est donc PAS enregistré : rouvrir l'outil remet sur l'écran
 * d'arrivée, panneaux fermés, sans filtre ni visite guidée en cours. Toute autre clé de l'état est
 * enregistrée, y compris celles qu'une future maquette ajoutera : mieux vaut garder un réglage
 * d'affichage de trop que perdre une saisie.
 */
const NAVIGATION = new Set([
  // écran et sélection en cours
  "ecran", "chargement", "refus", "fiche", "demande", "focus", "projetSurvol", "larg", "mobileFocus",
  // recherche, filtres et tris
  "q", "paletteQ", "etatFiltre", "tri", "sens", "critFiltre", "porte", "cyFiltre",
  // panneaux, fenêtres et confirmations ouverts
  "paletteOuverte", "journalOuvert", "notifsOuvert", "reglagesOuverts", "exportOuvert", "exportPret", "pemOuvert",
  "sources", "challOuvert", "craRenvoi", "recu", "conflit", "message", "cyOuvert", "cyDossier", "cyStation", "cyAutre",
  "porteEnCours", "porteIssue", "porteMotif", "engIssue", "engMotif",
  // visite guidée
  "visActive", "visChap", "visEtape", "visPause", "visChoix",
  // vues, périodes affichées et étapes d'assistants
  "semaine", "craMois", "craVue", "craSem", "craPersonne", "craConsultee", "etapeComite", "etapeImport",
  // sélection dans la palette, adresse non reconnue, raccourci affiché (déduit du poste à chaque ouverture)
  "paletteSel", "lienInconnu", "raccourciPalette",
  // cases en cours de frappe, pas encore validées, et messages d'erreur de saisie
  // (les brouillons, eux, sont gardés : messagesBrouillons, engagementBrouillons, depBrouillon… ; ficheSaisie aussi,
  // car la maquette y range le texte validé d'un champ de fiche projet et la réponse à un challenge)
  "ficheOuverte", "ficheErreur", "planSaisie", "rafSaisie", "saisieErreur", "saisieAuteur",
  "seuilsSaisie", "seuilsErreur", "scenMotifYe2",
]);

/** Les fonctions et éléments d'affichage React n'ont pas leur place dans un enregistrement. */
function remplacant(_cle: string, valeur: unknown) {
  if (typeof valeur === "function") return undefined;
  if (valeur && typeof valeur === "object" && "$$typeof" in valeur) return undefined;
  return valeur;
}

/** L'état à enregistrer, en JSON : ce qui ne relève pas de la navigation. */
export function etatAEnregistrer(etat: Record<string, unknown>): string {
  const garde: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(etat)) {
    if (!NAVIGATION.has(k) && !k.startsWith("_")) garde[k] = v;
  }
  return JSON.stringify(garde, remplacant);
}

/** Le texte rangé dans le magasin : l'état (déjà en JSON), daté, avec la maquette qui l'a produit. */
export function envelopper(etatJson: string): string {
  return (
    `{"format":${FORMAT},"maquette":${JSON.stringify(maquette.maquette)},` +
    `"enregistreLe":${JSON.stringify(new Date().toISOString())},"etat":${etatJson}}`
  );
}

/** Relit un enregistrement. « illisible » : il y avait quelque chose, mais pas un enregistrement de ce format. */
export function relire(texte: string | null): { etat: Record<string, unknown> | null; illisible: boolean } {
  if (texte === null) return { etat: null, illisible: false };
  try {
    const e = JSON.parse(texte);
    if (e && e.format === FORMAT && e.etat && typeof e.etat === "object" && !Array.isArray(e.etat)) {
      return { etat: e.etat as Record<string, unknown>, illisible: false };
    }
  } catch {
    // texte abîmé : traité comme illisible ci-dessous
  }
  return { etat: null, illisible: true };
}

/**
 * Une valeur enregistrée a-t-elle encore la forme que le moteur attend (celle de l'état de départ) ?
 * Une liste reste une liste, un objet un objet, un nombre un nombre… Sans valeur de départ, rien à comparer.
 */
function memeForme(depart: unknown, valeur: unknown): boolean {
  if (depart === undefined || depart === null) return true;
  if (Array.isArray(depart)) return Array.isArray(valeur);
  if (typeof depart === "object") return valeur !== null && typeof valeur === "object" && !Array.isArray(valeur);
  return valeur === null || typeof valeur === typeof depart;
}

/** Le moteur tel que l'enregistrement le voit. */
type MoteurRestaurable = { state: Record<string, unknown>; renderVals(): unknown };

/**
 * Remet en place un état enregistré dans un moteur neuf, avant son premier affichage.
 *  - « complet » : tout est repris ;
 *  - « partiel » : des valeurs n'avaient plus la forme attendue (maquette qui a changé, enregistrement
 *    abîmé) et ont été laissées de côté, le reste est repris ;
 *  - « refuse » : l'écran ne se calculait plus avec ces données ; le moteur repart de la démonstration.
 * Dans les deux derniers cas, l'appelant met l'enregistrement d'origine de côté (Magasin.ecarter).
 * `arrivee` donne ce que la navigation, qui n'est pas enregistrée, doit valoir une fois les données reprises
 * (l'écran d'accueil du rôle repris…) : calculée sur l'état repris, elle est vérifiée avec lui.
 */
export function restaurer(
  moteur: MoteurRestaurable,
  etat: Record<string, unknown>,
  arrivee?: () => Record<string, unknown>,
): "complet" | "partiel" | "refuse" {
  const depart = moteur.state;
  const repris: Record<string, unknown> = {};
  let laisses = 0;
  for (const [k, v] of Object.entries(etat)) {
    if (NAVIGATION.has(k) || k.startsWith("_")) continue;
    if (memeForme(depart[k], v)) repris[k] = v;
    else laisses += 1;
  }
  moteur.state = { ...depart, ...repris };
  try {
    if (arrivee) moteur.state = { ...moteur.state, ...arrivee() };
    moteur.renderVals();
  } catch (erreur) {
    console.error("PMO Lab : les données enregistrées ne permettent plus d'afficher l'outil ; retour à la démonstration", erreur);
    moteur.state = depart;
    return "refuse";
  }
  return laisses ? "partiel" : "complet";
}
