"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { magasinNavigateur } from "@/components/app/enregistrement";
import { fermerSession, finAcces, lireSession } from "@/components/connexion/session";

/** Affiché pendant que le code de l'outil arrive : sur une connexion lente, on sait que la page travaille. */
function Attente() {
  return (
    <p
      role="status"
      style={{ margin: 0, padding: "40vh 24px 0", textAlign: "center", color: "rgba(255, 255, 255, 0.7)" }}
    >
      Chargement de l’outil…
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

/**
 * Le compte connecté, ce qui était enregistré pour lui (voir components/app/enregistrement.ts), et la fin
 * de son accès s'il s'agit d'un accès de démonstration (voir components/connexion/session.ts).
 */
type Ouverture = { compte: string; enregistrement: string | null; finAcces: number | null };

/** Un onglet resté ouvert ne dépasse pas la fin de l'accès de plus d'une heure, même sans y toucher. */
const REVERIFICATION = 60 * 60 * 1000;

export default function EspaceOutil() {
  const [ouverture, setOuverture] = useState<Ouverture | null>(null);

  useEffect(() => {
    let actif = true; // la vérification est asynchrone : rien à faire si le composant a disparu entre-temps
    let ouvert: string | null = null; // le compte pour lequel l'outil est ouvert dans cet onglet
    lireSession().then(async (s) => {
      if (!actif) return;
      if (!s) {
        versConnexion();
        return;
      }
      ouvert = s.identifiant;
      const enregistrement = await magasinNavigateur.lire(s.identifiant);
      if (actif) setOuverture({ compte: s.identifiant, enregistrement, finAcces: finAcces(s) });
    });
    // la session peut tomber pendant que l'outil est ouvert (accès de démonstration arrivé à sa date,
    // « Rester connecté » expiré) : en partant, l'outil enregistre ce qui attendait (pagehide).
    // Si la session relue est celle d'un autre compte (ouverte dans un autre onglet avec « Rester connecté »),
    // cet onglet ne reste pas ouvert non plus sur le premier compte : la connexion le mène à l'outil du second.
    const reverifier = () => {
      lireSession().then((s) => {
        if (actif && (!s || (ouvert !== null && s.identifiant !== ouvert))) versConnexion();
      });
    };
    // retour arrière après déconnexion : la page revient du cache, on revérifie
    const auRetour = (e: PageTransitionEvent) => {
      if (e.persisted) reverifier();
    };
    // l'onglet revient au premier plan (ordinateur sorti de veille, autre onglet quitté)
    const auReveil = () => {
      if (document.visibilityState === "visible") reverifier();
    };
    window.addEventListener("pageshow", auRetour);
    document.addEventListener("visibilitychange", auReveil);
    const horloge = setInterval(reverifier, REVERIFICATION);
    return () => {
      actif = false;
      window.removeEventListener("pageshow", auRetour);
      document.removeEventListener("visibilitychange", auReveil);
      clearInterval(horloge);
    };
  }, []);

  if (!ouverture) return null;
  return (
    <OutilPmoLab
      compte={ouverture.compte}
      magasin={magasinNavigateur}
      enregistrement={ouverture.enregistrement}
      finAcces={ouverture.finAcces}
      onDeconnexion={() => {
        fermerSession();
        window.location.replace("/connexion");
      }}
    />
  );
}
