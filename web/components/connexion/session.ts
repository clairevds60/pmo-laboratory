import { COMPTES as PUBLIES, type Compte as CompteBrut } from "./comptes";

/*
 * Connexion à l'outil, entièrement dans le navigateur : le site est un export
 * statique (GitHub Pages), sans serveur pour vérifier un mot de passe.
 *
 * Le dépôt est public : on n'y garde que des empreintes. Le mot de passe est dérivé
 * (PBKDF2-SHA-256, sel propre à chaque compte), comme la bibliothèque chiffrée de
 * clairevandesype.com. Les comptes se gèrent avec outils/compte.mjs (voir CLAUDE.md).
 *
 * Deux formats de compte cohabitent dans comptes.ts :
 *  - « version 2 » (comptes créés ou renouvelés par le script actuel) : la session garde
 *    une PREUVE tirée du mot de passe, et comptes.ts ne publie que l'empreinte de cette
 *    preuve. Impossible de fabriquer une session sans le mot de passe. L'identifiant est
 *    lui aussi haché par PBKDF2 (lent à deviner) ;
 *  - ancien format (sans « version ») : la session garde « verif », qui est PUBLIÉ dans
 *    comptes.ts. Quiconque lit ce fichier peut donc fabriquer une session valide : ce format
 *    n'est toléré que le temps de donner un nouveau mot de passe à chaque ancien compte
 *    (node outils/compte.mjs <identifiant>), ce qui le passe en version 2.
 * Un compte d'une autre version (inconnue ici) est refusé.
 *
 * Accès de démonstration (champ « demo » du compte, écrit par « node outils/compte.mjs --demo ») : le compte
 * porte une date butoir publiée, « limite ». Passé ce jour, il ne s'ouvre plus, dans aucun navigateur.
 * Une seule date pour tous les navigateurs, fixée à la création de l'accès : sans serveur, un navigateur ne
 * peut pas savoir quand la personne s'est connectée ailleurs, et un décompte « à partir de la première
 * connexion » recommencerait dans chaque navigateur. Un compte sans « demo » est permanent.
 * La date est lue à l'horloge de l'appareil : comme le reste de cette porte, elle écarte, elle ne protège pas.
 *
 * ⚠ Cette porte écarte les visiteurs ; elle ne protège pas des données : le code de
 * l'outil reste téléchargeable. Avant d'y mettre de vraies données client, passer
 * à une authentification côté serveur.
 */

const CLE = "pmolab.session";
const DUREE_SOUVENIR = 30 * 24 * 3600 * 1000; // « Rester connecté » : 30 jours
const ITERATIONS = 210000;

/** Accès de démonstration : le compte ne s'ouvre plus après « limite » (AAAA-MM-JJ, ce jour compris). */
export type Demo = { limite: string };
/** Un compte de comptes.ts ; « version » manque aux comptes de l'ancien format, « demo » aux comptes permanents. */
export type Compte = CompteBrut & { version?: number; demo?: Demo };
const COMPTES: Compte[] = PUBLIES;

const estAncien = (c: Compte) => c.version === undefined;
const estV2 = (c: Compte) => c.version === 2;

/**
 * La session retient le compte qui l'a ouverte : retiré ou mot de passe changé, elle tombe.
 * « preuve » (comptes version 2) ou « verif » (ancien format), jamais les deux.
 */
export type Session = { identifiant: string; empreinte: string; expire: number | null; preuve?: string; verif?: string };

/** Un compte reconnu, avec la preuve tirée du mot de passe (comptes version 2). */
export type Acces = { compte: Compte; preuve?: string };

const octets = (b64: string) => Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
const hex = (buf: ArrayBuffer) => Array.from(new Uint8Array(buf), (x) => x.toString(16).padStart(2, "0")).join("");
const base64 = (buf: ArrayBuffer) => btoa(String.fromCharCode(...new Uint8Array(buf)));

export const normaliser = (identifiant: string) => identifiant.trim().toLowerCase();

/** Faux si le navigateur ne sait pas vérifier (page servie hors HTTPS, navigateur ancien). */
export const verificationPossible = () => typeof crypto !== "undefined" && !!crypto.subtle;

const sha256 = async (texte: string) => hex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(texte)));

/** Ce que comptes.ts publie (version 2) : l'empreinte de la preuve, jamais la preuve elle-même. */
const sceller = (preuve: string) => sha256("pmo-lab:verif:" + preuve);

/** Ancien format : SHA-256 de l'identifiant, rapide à essayer. */
const empreinteRapide = (identifiant: string) => sha256("pmo-lab:id:" + normaliser(identifiant));

/** Version 2 : PBKDF2 de l'identifiant, de l'ordre de 10^5 fois plus lent à deviner. Même calcul que outils/compte.mjs. */
async function empreinteLente(identifiant: string) {
  const cle = await crypto.subtle.importKey("raw", new TextEncoder().encode(normaliser(identifiant)), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt: new TextEncoder().encode("pmo-lab:id"), iterations: ITERATIONS, hash: "SHA-256" },
    cle,
    256,
  );
  return hex(bits);
}

/** Le compte de cet identifiant : ancien format d'abord (calcul rapide), puis version 2 s'il en existe. */
async function trouverCompte(identifiant: string): Promise<Compte | undefined> {
  const rapide = await empreinteRapide(identifiant);
  const ancien = COMPTES.find((c) => estAncien(c) && c.empreinte === rapide);
  if (ancien || !COMPTES.some(estV2)) return ancien;
  const lente = await empreinteLente(identifiant);
  return COMPTES.find((c) => estV2(c) && c.empreinte === lente);
}

async function deriver(motDePasse: string, sel: string, iterations: number) {
  const cle = await crypto.subtle.importKey("raw", new TextEncoder().encode(motDePasse), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt: octets(sel), iterations, hash: "SHA-256" }, cle, 256);
  return base64(bits);
}

/** Le compte (et la preuve) si l'identifiant et le mot de passe correspondent, sinon null. */
export async function verifier(identifiant: string, motDePasse: string): Promise<Acces | null> {
  if (!identifiant.trim() || !motDePasse) return null;
  const compte = await trouverCompte(identifiant);
  // on dérive même sans compte : la réponse prend le même temps dans les deux cas
  const derive = await deriver(motDePasse, compte?.sel ?? "AAAAAAAAAAAAAAAAAAAAAA==", compte?.iterations ?? ITERATIONS);
  if (!compte) return null;
  if (estV2(compte)) return (await sceller(derive)) === compte.verif ? { compte, preuve: derive } : null;
  return estAncien(compte) && derive === compte.verif ? { compte } : null;
}

/** Dernier instant du jour « AAAA-MM-JJ », à l'heure de l'appareil ; NaN si la date est mal écrite ou n'existe pas. */
function finDuJour(date: unknown): number {
  const m = typeof date === "string" ? /^(\d{4})-(\d{2})-(\d{2})$/.exec(date) : null;
  if (!m) return NaN;
  const [annee, mois, jour] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const d = new Date(annee, mois - 1, jour);
  if (!(d.getFullYear() === annee && d.getMonth() === mois - 1 && d.getDate() === jour)) return NaN;
  // le début du lendemain, moins une milliseconde : reste juste là où l'heure change autour de minuit
  return new Date(annee, mois - 1, jour + 1).getTime() - 1;
}

/**
 * Dernier instant où un accès de démonstration s'ouvre encore (horodatage) ; null pour un compte permanent.
 * Une date butoir mal écrite ferme l'accès (0), plutôt que de le rendre permanent par erreur.
 */
export function finDemo(compte: Compte): number | null {
  if (compte.demo === undefined) return null;
  const fin = finDuJour(compte.demo?.limite);
  return Number.isFinite(fin) ? fin : 0;
}

/** Vrai si le compte est un accès de démonstration dont la date butoir est passée. */
export function demoTerminee(compte: Compte, maintenant = Date.now()): boolean {
  const fin = finDemo(compte);
  return fin !== null && maintenant > fin;
}

function stockages(): Storage[] {
  try {
    return [sessionStorage, localStorage];
  } catch {
    return []; // stockage bloqué par le navigateur : pas de session possible
  }
}

/** Ouvre la session. Un accès de démonstration terminé n'ouvre rien : l'appelant le sait par demoTerminee(). */
export function ouvrirSession(identifiant: string, acces: Acces, resterConnecte: boolean): boolean {
  const { compte, preuve } = acces;
  if (demoTerminee(compte)) return false;
  const session: Session = {
    identifiant: normaliser(identifiant),
    empreinte: compte.empreinte,
    expire: resterConnecte ? Date.now() + DUREE_SOUVENIR : null,
    // version 2 : la preuve, que seul le mot de passe permet de calculer ; ancien format : la valeur publiée
    ...(estV2(compte) ? { preuve } : { verif: compte.verif }),
  };
  fermerSession();
  try {
    (resterConnecte ? localStorage : sessionStorage).setItem(CLE, JSON.stringify(session));
    return true;
  } catch {
    return false;
  }
}

/**
 * Ce que vaut la session stockée :
 *  - « valable » : elle correspond encore à un compte de comptes.ts et n'a pas expiré ;
 *  - « terminee » : tout est bon, mais l'accès de démonstration du compte a passé sa date butoir ;
 *  - « refusee » : périmée, fabriquée, ou d'un compte retiré.
 */
async function juger(s: Partial<Session>): Promise<{ verdict: "valable" | "terminee" | "refusee"; compte?: Compte }> {
  const refusee = { verdict: "refusee" } as const;
  if (s.expire !== null && !(typeof s.expire === "number" && s.expire > Date.now())) return refusee;
  const compte = COMPTES.find((c) => c.empreinte === s.empreinte);
  if (!compte) return refusee;
  if (estV2(compte)) {
    // le format de la session est imposé par le compte : une session « à l'ancienne » ne passe pas
    if (!(typeof s.preuve === "string" && verificationPossible() && (await sceller(s.preuve)) === compte.verif)) return refusee;
  } else if (!(estAncien(compte) && typeof s.verif === "string" && s.verif === compte.verif)) {
    return refusee;
  }
  return { verdict: demoTerminee(compte) ? "terminee" : "valable", compte };
}

/**
 * La session en cours si elle est encore valable ; une session périmée ou fabriquée est effacée.
 * Celle d'un accès de démonstration terminé n'ouvre plus rien mais reste en place (jusqu'à la fermeture de
 * l'onglet, ou trente jours avec « Rester connecté ») : la page de connexion s'en sert pour l'expliquer
 * (accesTermine), et elle reprend d'elle-même si l'accès est rouvert.
 */
export async function lireSession(): Promise<Session | null> {
  for (const stock of stockages()) {
    try {
      const s = JSON.parse(stock.getItem(CLE) || "null") as Partial<Session> | null;
      if (!s) continue;
      const { verdict } = await juger(s);
      if (verdict === "valable") return s as Session;
      if (verdict === "refusee") stock.removeItem(CLE);
    } catch {
      try {
        stock.removeItem(CLE);
      } catch {
        // stockage indisponible : on ignore
      }
    }
  }
  return null;
}

/** Un accès de démonstration terminé : quand, et pour quel compte (la page de connexion propose d'effacer ses saisies). */
export type FinAcces = { fin: number; identifiant: string };

/** L'accès de démonstration terminé dont la session est restée dans ce navigateur, s'il y en a un. */
export async function accesTermine(): Promise<FinAcces | null> {
  for (const stock of stockages()) {
    try {
      const s = JSON.parse(stock.getItem(CLE) || "null") as Partial<Session> | null;
      if (!s || typeof s.identifiant !== "string" || !s.identifiant) continue;
      const { verdict, compte } = await juger(s);
      const fin = verdict === "terminee" && compte ? finDemo(compte) : null;
      if (fin !== null) return { fin, identifiant: s.identifiant };
    } catch {
      // session illisible : lireSession() s'en charge
    }
  }
  return null;
}

/** Fin de l'accès de démonstration de cette session (horodatage), ou null pour un compte permanent. */
export function finAcces(s: Session): number | null {
  const compte = COMPTES.find((c) => c.empreinte === s.empreinte);
  return compte ? finDemo(compte) : null;
}

export function fermerSession() {
  for (const stock of stockages()) {
    try {
      stock.removeItem(CLE);
    } catch {
      // stockage indisponible : rien à effacer
    }
  }
}

/** Retire la session de ce compte, et elle seule : celle d'un autre compte ouverte dans le même navigateur reste. */
export function oublierSession(identifiant: string) {
  for (const stock of stockages()) {
    try {
      const s = JSON.parse(stock.getItem(CLE) || "null") as Partial<Session> | null;
      if (s && s.identifiant === identifiant) stock.removeItem(CLE);
    } catch {
      // session illisible ou stockage indisponible : lireSession() s'en charge
    }
  }
}

/** Écran de l'outil demandé avant la connexion (#portefeuille, #fiche/sap…), rendu après. */
export function suiteValide(suite: string | null): string {
  return suite && /^#[a-z0-9./?=:%_-]{1,120}$/i.test(suite) ? suite : "";
}
