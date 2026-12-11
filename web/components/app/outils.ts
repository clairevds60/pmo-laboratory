import type { CSSProperties, KeyboardEvent } from "react";

/**
 * Valeurs d'affichage calculées par le moteur (Moteur.renderVals) : chaque écran
 * les lit telles quelles. Leur forme suit la maquette, d'où un type ouvert.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type Vals = Record<string, any>;

/** Liste d'une boucle : comme la maquette, rien n'est répété si la valeur n'est pas un tableau. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function liste(x: unknown): any[] {
  return Array.isArray(x) ? x : [];
}

/** Style dont certaines valeurs sont calculées (couleur d'état, largeur de jauge…). */
export function sx(style: Record<string, string>): CSSProperties {
  return style as CSSProperties;
}

/** Style entièrement calculé, écrit en CSS : même lecture que le moteur de la maquette. */
export function cssDe(css: string): CSSProperties {
  const o: Record<string, string> = {};
  for (const decl of css.split(";")) {
    const i = decl.indexOf(":");
    if (i < 0) continue;
    const prop = decl.slice(0, i).trim();
    o[prop.startsWith("--") ? prop : prop.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase())] = decl.slice(i + 1).trim();
  }
  return o as CSSProperties;
}

/**
 * Clavier d'un élément qui se comporte comme un bouton (role="button" et tabIndex posés par la conversion) :
 * Entrée ou Espace font le même clic que la souris. Les touches venues d'un élément placé dedans sont laissées
 * à celui-ci. stopPropagation : sinon l'Espace mettrait aussi en pause la visite guidée (raccourci du moteur).
 */
export function clavier(e: KeyboardEvent<HTMLElement>) {
  if (e.target !== e.currentTarget || (e.key !== "Enter" && e.key !== " ")) return;
  e.preventDefault();
  e.stopPropagation();
  if (!e.repeat) e.currentTarget.click(); // une touche maintenue enfoncée ne clique qu'une fois
}
