/** Chiffres et logos de référence, partagés par l’accueil (La méthode) et la page L’atelier. */

export const STATS = [
  { num: "12\u00a0ans", label: "de pilotage" },
  { num: "150\u00a0M€", label: "de budgets IT gérés" },
  { num: "500+", label: "projets pilotés" },
  { num: "10+", label: "secteurs" },
];

/**
 * l, h : taille d’affichage en pixels (l’image de 72 px de haut est ramenée à 30 px de haut,
 * 112 px de large au plus), pour que la page ne bouge pas à l’arrivée des logos.
 * accueil : false = seulement sur la page L’atelier.
 */
export const LOGOS = [
  { src: "https://clairevandesype.com/marques/gsk.png", alt: "GSK", l: 93, h: 30, accueil: true },
  { src: "https://clairevandesype.com/marques/thales.png", alt: "Thales", l: 112, h: 13, accueil: true },
  { src: "https://clairevandesype.com/marques/chanel.png", alt: "Chanel", l: 41, h: 30, accueil: true },
  { src: "https://clairevandesype.com/marques/la-poste.png", alt: "La Poste Groupe", l: 39, h: 30, accueil: true },
  { src: "https://clairevandesype.com/marques/sgd-pharma.png", alt: "SGD Pharma", l: 30, h: 30, accueil: true },
  { src: "https://clairevandesype.com/marques/invivo.png", alt: "Groupe InVivo", l: 112, h: 23, accueil: false },
  { src: "https://clairevandesype.com/marques/bpifrance.png", alt: "Bpifrance", l: 104, h: 30, accueil: true },
  { src: "https://clairevandesype.com/marques/rexel.png", alt: "Rexel", l: 80, h: 30, accueil: true },
  { src: "https://clairevandesype.com/marques/coface.png", alt: "Coface", l: 90, h: 30, accueil: true },
  { src: "https://clairevandesype.com/marques/henner.png", alt: "Groupe Henner", l: 25, h: 30, accueil: false },
];
