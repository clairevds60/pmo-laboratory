// Comptes de connexion à l'outil — empreintes seulement, jamais de mot de passe (voir session.ts).
// Fichier tenu par outils/compte.mjs : ne pas modifier à la main.

export type Compte = { empreinte: string; sel: string; iterations: number; verif: string };

export const COMPTES: Compte[] = [
  {"empreinte":"47bd97ccb511521d4507fed974015e5be50a3fb23624de477346b3f910cfc764","sel":"EWM0ADLHkLIqPlgph+SnMw==","iterations":210000,"verif":"Pxl5b7u9rzH95tqEriBlM5yR0O5LUpRY9ywa9uiphmI="},
];
