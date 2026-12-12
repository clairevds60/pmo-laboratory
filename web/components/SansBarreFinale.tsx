"use client";

import { useEffect } from "react";

/**
 * GitHub Pages sert « /outil » mais répond 404 à « /outil/ » (barre finale).
 * Posé sur la page 404 : renvoie vers la même adresse sans la barre. Aucune boucle possible :
 * l'adresse renvoyée ne finit plus par une barre.
 */
export default function SansBarreFinale() {
  useEffect(() => {
    const { pathname, search, hash, origin } = window.location;
    const sansBarre = pathname.replace(/\/+$/, "");
    // l'adresse complète (origine comprise) empêche « //autre-site.fr/ » de sortir du site
    if (sansBarre && sansBarre !== pathname) window.location.replace(origin + sansBarre + search + hash);
  }, []);
  return null;
}
