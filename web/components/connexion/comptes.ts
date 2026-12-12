// Comptes de connexion à l'outil — empreintes seulement, jamais de mot de passe (voir session.ts).
// Fichier tenu par outils/compte.mjs : ne pas modifier à la main.

export type Compte = { empreinte: string; sel: string; iterations: number; verif: string; version?: number };

export const COMPTES: Compte[] = [
  {"empreinte":"90b14d3f044050898aafd6489271f4be48f6655a70f87a0a6fab145187952712","sel":"WZOvtGoaJoR6Bg7XkGb1AQ==","iterations":210000,"verif":"6d2d769ce02f54b731d3ce037aeb8447e05c2838003dd4b423f5f2f5e1587491","version":2},
];
