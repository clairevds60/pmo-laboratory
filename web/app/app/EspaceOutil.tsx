"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { fermerSession, lireSession } from "@/components/connexion/session";

// l'outil ne se charge qu'une fois la session vérifiée, et seulement dans le navigateur
const OutilPmoLab = dynamic(() => import("@/components/app/OutilPmoLab"), { ssr: false });

/** Vers la connexion, en gardant l'écran demandé pour y revenir ensuite. */
function versConnexion() {
  const suite = window.location.hash;
  window.location.replace("/connexion" + (suite ? "?suite=" + encodeURIComponent(suite) : ""));
}

export default function EspaceOutil() {
  const [connecte, setConnecte] = useState(false);

  useEffect(() => {
    let actif = true; // la vérification est asynchrone : rien à faire si le composant a disparu entre-temps
    lireSession().then((s) => {
      if (!actif) return;
      if (s) setConnecte(true);
      else versConnexion();
    });
    // retour arrière après déconnexion : la page revient du cache, on revérifie
    const auRetour = (e: PageTransitionEvent) => {
      if (!e.persisted) return;
      lireSession().then((s) => {
        if (!s) versConnexion();
      });
    };
    window.addEventListener("pageshow", auRetour);
    return () => {
      actif = false;
      window.removeEventListener("pageshow", auRetour);
    };
  }, []);

  if (!connecte) return null;
  return (
    <OutilPmoLab
      onDeconnexion={() => {
        fermerSession();
        window.location.replace("/connexion");
      }}
    />
  );
}
