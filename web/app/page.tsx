import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import PourQui from "@/components/PourQui";
import Courbe from "@/components/Courbe";
import Outil from "@/components/Outil";
import Methode from "@/components/Methode";
import Acces from "@/components/Acces";
import Footer from "@/components/Footer";
import { SITE } from "@/components/site";
import { EDITEUR } from "@/components/editeur";

/** Données structurées de l'accueil : le nom du site, tel qu'il est déjà publié (aucune information nouvelle). */
const DONNEES_STRUCTUREES = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE}/#organisation`,
      name: EDITEUR.marque,
      url: `${SITE}/`,
      logo: `${SITE}/apple-icon.png`,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE}/#site`,
      name: EDITEUR.marque,
      alternateName: "PMO Lab",
      url: `${SITE}/`,
      inLanguage: "fr-FR",
      publisher: { "@id": `${SITE}/#organisation` },
    },
  ],
};

export default function Home() {
  return (
    <div>
      <script
        type="application/ld+json"
        // « < » remplacé par \u003c : le texte ne peut pas fermer la balise (une apostrophe ou un chevron dans une donnée ne casse pas la page)
        dangerouslySetInnerHTML={{ __html: JSON.stringify(DONNEES_STRUCTUREES).replace(/</g, "\\u003c") }}
      />
      <Nav />
      <main id="contenu">
      <Hero />
      <PourQui />
      <Courbe />
      <Outil />
      <Methode />
      <Acces />
      </main>
      <Footer />
    </div>
  );
}
