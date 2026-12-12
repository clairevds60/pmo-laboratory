import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { EDITEUR } from "@/components/editeur";
import styles from "@/components/legal.module.css";

export const metadata: Metadata = {
  title: "Mentions légales — PMO Laboratory",
  description:
    "Qui édite et qui héberge le site pmo-laboratory.com, à qui appartiennent ses contenus et comment nous joindre.",
};

/** Une information de components/editeur.ts, ou « à compléter » tant qu'elle manque. */
function Valeur({ texte }: { texte: string | null }) {
  return texte ? <>{texte}</> : <span className={styles.manque}>à compléter</span>;
}

export default function MentionsLegales() {
  return (
    <div>
      <Nav />
      <main id="contenu" className={styles.page}>
        <div className={styles.inner}>
          <div className={styles.eyebrow}>Informations légales</div>
          <h1 className={styles.title}>Mentions légales</h1>
          <p className={styles.lead}>Qui édite ce site, qui l’héberge, et comment nous joindre.</p>
          <p className={styles.date}>Dernière mise à jour&nbsp;: 12 décembre 2026</p>

          <section className={styles.section}>
            <h2 className={styles.h2}>Éditeur du site</h2>
            <p>
              Le site pmo-laboratory.com et l’outil PMO Lab sont édités par la société {EDITEUR.nom}, sous le nom{" "}
              {EDITEUR.marque}.
            </p>
            <dl className={styles.fiche}>
              <dt>Dénomination sociale</dt>
              <dd>{EDITEUR.nom}</dd>
              <dt>Forme juridique</dt>
              <dd>
                <Valeur texte={EDITEUR.statut} />
              </dd>
              <dt>Capital social</dt>
              <dd>
                <Valeur texte={EDITEUR.capital} />
              </dd>
              <dt>Siège social</dt>
              <dd>
                <Valeur texte={EDITEUR.adresse} />
              </dd>
              <dt>SIREN</dt>
              <dd>
                <Valeur texte={EDITEUR.siren} />
              </dd>
              <dt>Immatriculation</dt>
              <dd>
                <Valeur texte={EDITEUR.registre} />
              </dd>
              <dt>TVA intracommunautaire</dt>
              <dd>
                <Valeur texte={EDITEUR.tva} />
              </dd>
              <dt>Représentante légale</dt>
              <dd>{EDITEUR.dirigeante}, présidente</dd>
              <dt>Directrice de la publication</dt>
              <dd>{EDITEUR.dirigeante}</dd>
              <dt>Téléphone</dt>
              <dd>
                {EDITEUR.telephone ? (
                  <a href={`tel:${EDITEUR.telephone.replace(/[^\d+]/g, "")}`}>{EDITEUR.telephone}</a>
                ) : (
                  <Valeur texte={null} />
                )}
              </dd>
              <dt>E-mail</dt>
              <dd>
                <a href={`mailto:${EDITEUR.courriel}`}>{EDITEUR.courriel}</a>
              </dd>
            </dl>
          </section>

          <section className={styles.section}>
            <h2 className={styles.h2}>Hébergeur</h2>
            <p>Le site et l’outil de démonstration sont hébergés par le service GitHub Pages.</p>
            <dl className={styles.fiche}>
              <dt>Société</dt>
              <dd>GitHub, Inc.</dd>
              <dt>Adresse</dt>
              <dd>88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis</dd>
              <dt>Téléphone</dt>
              <dd>Non communiqué&nbsp;: GitHub n’assure pas d’assistance par téléphone.</dd>
              <dt>Contact</dt>
              <dd>
                <a href="https://support.github.com/">support.github.com</a>
              </dd>
            </dl>
          </section>

          <section className={styles.section}>
            <h2 className={styles.h2}>L’outil en ligne</h2>
            <p>
              La version de PMO Lab accessible depuis ce site est une démonstration. Les projets, les personnes et les
              montants qu’elle affiche sont fictifs, à l’exception du nom de {EDITEUR.dirigeante}, autrice de l’outil,
              qui y figure comme administratrice d’exemple. N’y saisissez pas d’information confidentielle.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.h2}>Propriété intellectuelle</h2>
            <p>
              Les textes, les modèles, les écrans et le code de ce site sont l’œuvre de {EDITEUR.dirigeante}, sauf mention
              contraire. Tous droits réservés&nbsp;: les copier, les rediffuser ou les revendre demande un accord écrit, à demander à{" "}
              <a href={`mailto:${EDITEUR.courriel}`}>{EDITEUR.courriel}</a>.
              L’accès au code sur GitHub ne vaut pas autorisation.
            </p>
            <p>
              Les noms et les logos d’entreprises cités appartiennent à leurs propriétaires. Ils illustrent le parcours
              de {EDITEUR.dirigeante}&nbsp;; ils n’indiquent ni partenariat, ni recommandation de l’outil.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.h2}>Liens vers d’autres sites</h2>
            <p>
              Certains liens mènent vers d’autres sites (clairevandesype.com, LinkedIn, Calendly). Chacun applique ses
              propres conditions.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.h2}>Données personnelles</h2>
            <p>
              Ce que le site fait de vos données, et vos droits&nbsp;: <a href="/confidentialite">page Confidentialité</a>.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.h2}>Signaler un problème</h2>
            <p>
              Une erreur, un contenu qui vous concerne, une question&nbsp;: écrivez à{" "}
              <a href={`mailto:${EDITEUR.courriel}`}>{EDITEUR.courriel}</a>. Le droit français s’applique à ce site.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
