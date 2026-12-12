/**
 * Durée d'un accès de démonstration, en jours, le jour de sa création compris (créé le 12, ouvert jusqu'au 25 au soir).
 * Seule source de ce chiffre : les pages du site l'affichent, et outils/compte.mjs le lit ici
 * pour fixer la date butoir de chaque accès (garder la ligne « export const JOURS_DEMO = <nombre>; »).
 * Le changer ne touche pas les accès déjà créés : chacun garde sa date dans comptes.ts.
 */
export const JOURS_DEMO = 14;
