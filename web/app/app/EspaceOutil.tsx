"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { fermerSession, lireSession } from "@/components/connexion/session";

/** Affiché pendant que le code de l'outil arrive : sur une connexion lente, on sait que la page travaille. */
function Attente() {
  return (
    <p
      role="status"
      style={{ margin: 0, padding: "40vh 24px 0", textAlign: "center", color: "rgba(255, 255, 255, 0.7)" }}
    >
      Chargement de l&apos;outil…
    </p>
  );
}

// l'outil ne se charge qu'une fois la session vérifiée, et seulement dans le navigateur
const OutilPmoLab = dynamic(() => import("@/components/app/OutilPmoLab"), { ssr: false, loading: Attente });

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
