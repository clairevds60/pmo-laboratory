import { COMPTES, type Compte } from "./comptes";

/*
 * Connexion à l'outil, entièrement dans le navigateur : le site est un export
 * statique (GitHub Pages), sans serveur pour vérifier un mot de passe.
 *
 * Le dépôt est public : on n'y garde que des empreintes. L'identifiant est haché
 * (SHA-256) et le mot de passe dérivé (PBKDF2-SHA-256, sel propre à chaque compte),
 * comme la bibliothèque chiffrée de clairevandesype.com. Les comptes se gèrent avec
 * outils/compte.mjs (voir CLAUDE.md).
 *
 * ⚠ Cette porte écarte les visiteurs ; elle ne protège pas des données : le code de
 * l'outil reste téléchargeable. Avant d'y mettre de vraies données client, passer
 * à une authentification côté serveur.
 */

const CLE = "pmolab.session";
const DUREE_SOUVENIR = 30 * 24 * 3600 * 1000; // « Rester connecté » : 30 jours

/** La session retient le compte qui l'a ouverte : retiré ou mot de passe changé, elle tombe. */
export type Session = { identifiant: string; empreinte: string; verif: string; expire: number | null };

const octets = (b64: string) => Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
const hex = (buf: ArrayBuffer) => Array.from(new Uint8Array(buf), (x) => x.toString(16).padStart(2, "0")).join("");
const base64 = (buf: ArrayBuffer) => btoa(String.fromCharCode(...new Uint8Array(buf)));

export const normaliser = (identifiant: string) => identifiant.trim().toLowerCase();

/** Faux si le navigateur ne sait pas vérifier (page servie hors HTTPS, navigateur ancien). */
export const verificationPossible = () => typeof crypto !== "undefined" && !!crypto.subtle;

async function empreinte(identifiant: string) {
  const d = new TextEncoder().encode("pmo-lab:id:" + normaliser(identifiant));
  return hex(await crypto.subtle.digest("SHA-256", d));
}

async function deriver(motDePasse: string, sel: string, iterations: number) {
  const cle = await crypto.subtle.importKey("raw", new TextEncoder().encode(motDePasse), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt: octets(sel), iterations, hash: "SHA-256" }, cle, 256);
  return base64(bits);
}

/** Le compte si l'identifiant et le mot de passe correspondent, sinon null. */
export async function verifier(identifiant: string, motDePasse: string): Promise<Compte | null> {
  if (!identifiant.trim() || !motDePasse) return null;
  const e = await empreinte(identifiant);
  const compte = COMPTES.find((c) => c.empreinte === e);
  // on dérive même sans compte : la réponse prend le même temps dans les deux cas
  const attendu = await deriver(motDePasse, compte?.sel ?? "AAAAAAAAAAAAAAAAAAAAAA==", compte?.iterations ?? 210000);
  return compte && attendu === compte.verif ? compte : null;
}

function stockages(): Storage[] {
  try {
    return [sessionStorage, localStorage];
  } catch {
    return []; // stockage bloqué par le navigateur : pas de session possible
  }
}

export function ouvrirSession(identifiant: string, compte: Compte, resterConnecte: boolean): boolean {
  const session: Session = {
    identifiant: normaliser(identifiant),
    empreinte: compte.empreinte,
    verif: compte.verif,
    expire: resterConnecte ? Date.now() + DUREE_SOUVENIR : null,
  };
  fermerSession();
  try {
    (resterConnecte ? localStorage : sessionStorage).setItem(CLE, JSON.stringify(session));
    return true;
  } catch {
    return false;
  }
}

export function lireSession(): Session | null {
  for (const stock of stockages()) {
    try {
      const s = JSON.parse(stock.getItem(CLE) || "null") as Session | null;
      if (!s) continue;
      const valide =
        (s.expire === null || s.expire > Date.now()) &&
        COMPTES.some((c) => c.empreinte === s.empreinte && c.verif === s.verif);
      if (valide) return s;
      stock.removeItem(CLE);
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

export function fermerSession() {
  for (const stock of stockages()) {
    try {
      stock.removeItem(CLE);
    } catch {
      // stockage indisponible : rien à effacer
    }
  }
}

/** Écran de l'outil demandé avant la connexion (#portefeuille, #fiche/sap…), rendu après. */
export function suiteValide(suite: string | null): string {
  return suite && /^#[a-z0-9./?=:%_-]{1,120}$/i.test(suite) ? suite : "";
}
