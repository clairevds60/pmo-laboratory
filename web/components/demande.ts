/*
 * Demande de démo : le formulaire de l'accueil dépose ce qui a été saisi, celui de
 * /atelier le reprend. Tout reste dans l'onglet du visiteur (sessionStorage) : rien
 * ne passe dans l'adresse de la page, rien n'est envoyé au site.
 */

export const AGENDA = "https://calendly.com/claire-vandesype";

/** `court` : libellé du formulaire complet ; `long` : libellé de l'accueil. */
export const BESOINS = [
  { court: "Arbitrage", long: "Arbitrage de portefeuille" },
  { court: "Tableau de bord", long: "Tableau de bord COMEX" },
  { court: "Charge", long: "Charge & capacité" },
  { court: "Risques", long: "Registre des risques" },
  { court: "Budget", long: "Suivi budgétaire" },
];

const CLE = "pmolab.demande";

export type Demande = { email: string; besoin: string | null };

export function deposerDemande(demande: Demande) {
  try {
    sessionStorage.setItem(CLE, JSON.stringify(demande));
  } catch {
    // stockage bloqué : le visiteur ressaisira son adresse, rien de plus
  }
}

/** Rend la demande déposée, une seule fois. */
export function reprendreDemande(): Demande | null {
  try {
    const brut = sessionStorage.getItem(CLE);
    sessionStorage.removeItem(CLE);
    const d = JSON.parse(brut || "null") as Partial<Demande> | null;
    if (!d) return null;
    return {
      email: typeof d.email === "string" ? d.email : "",
      besoin: BESOINS.some((b) => b.court === d.besoin) ? (d.besoin as string) : null,
    };
  } catch {
    return null;
  }
}
