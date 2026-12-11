import type { Metadata } from "next";
import EspaceOutil from "./EspaceOutil";

export const metadata: Metadata = {
  title: "PMO Lab — l'outil",
  robots: { index: false, follow: false },
};

export default function AppPage() {
  return (
    <>
      <EspaceOutil />
      {/* sans JavaScript, l'outil ne peut ni vérifier la session ni s'afficher : on le dit plutôt qu'une page vide */}
      <noscript>
        <p style={{ margin: 0, padding: 24 }}>PMO Lab a besoin de JavaScript pour s&apos;afficher.</p>
      </noscript>
    </>
  );
}
