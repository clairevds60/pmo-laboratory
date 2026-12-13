"use client";

import { Component, createRef } from "react";
import { EDITEUR } from "@/components/editeur";
import Coquille from "./Coquille";
import { etatAEnregistrer, envelopper, relire, restaurer, type Magasin } from "./enregistrement";
import { ACCUEIL_PERSONA, DROIT_ECRAN } from "./moteur/donnees";
import { Moteur } from "./moteur/moteur";
import maquette from "./moteur/reglages.json";
import { liste, type Vals } from "./outils";
import "./maquette.css";
import "./outil.css";

/** Ce que l'écran attend du moteur (moteur/moteur.js, issu de la maquette). */
type MoteurOutil = {
  props: Record<string, unknown>;
  state: { ecran?: string; visActive?: boolean; paletteOuverte?: boolean; langue?: string } & Record<string, unknown>;
  __hote: { redessiner(rappel?: () => void): void } | null;
  renderVals(): Vals;
  /** Le rôle donné (par défaut, celui de l'état) a-t-il le droit d'ouvrir cet écran ? */
  autorisePour(ecran: string, persona?: string): boolean;
  componentDidMount(): void;
  componentWillUnmount(): void;
  // écouteurs et minuteries posés par le moteur, retirés en partant
  _clavier?: (e: KeyboardEvent) => void;
  _clicPrecoce?: () => void;
  _tv?: ReturnType<typeof setTimeout>;
  /** Pendant la visite guidée, l'état réel mis de côté par le moteur (lancerVisite) et rendu à la sortie. */
  _avantVisite?: Record<string, unknown> | null;
};

/**
 * L'état qui appartient à la personne. Pendant la visite guidée, le moteur travaille sur une copie
 * de démonstration et garde l'état réel à part : c'est celui-là qu'on enregistre. Sinon, une page
 * fermée en pleine visite remplacerait les données de la personne par celles de la démonstration.
 */
function etatReel(moteur: MoteurOutil): Record<string, unknown> {
  return moteur.state.visActive && moteur._avantVisite ? moteur._avantVisite : moteur.state;
}

/**
 * La navigation à l'arrivée, une fois les données d'une personne reprises (elle n'est pas enregistrée :
 * voir NAVIGATION dans enregistrement.ts) :
 *  - l'écran : l'accueil du rôle repris. Le moteur neuf part de « Pilotage du mois », l'accueil du PMO, qu'un
 *    autre rôle n'a pas forcément le droit de voir. Même choix que le moteur pour une adresse refusée
 *    (lireURL) : l'accueil du rôle, sinon le premier écran permis, sinon l'écran de refus. Une adresse avec
 *    ancre garde la priorité : le moteur la relit au montage ;
 *  - l'assistant d'import : un import déjà fait se rouvre sur son résultat, pas sur le dépôt du fichier.
 */
function arrivee(moteur: MoteurOutil): Record<string, unknown> {
  const s = moteur.state;
  const persona = String(s.persona);
  const accueils: Record<string, string> = ACCUEIL_PERSONA;
  const accueil = accueils[persona] || "journee";
  let ecran = accueil;
  if (!moteur.autorisePour(ecran, persona)) {
    ecran = Object.keys(DROIT_ECRAN).find((k) => moteur.autorisePour(k, persona)) ?? "refus";
  }
  return {
    ecran,
    // l'écran de refus dit quel droit manque pour l'accueil du rôle
    ...(ecran === "refus" ? { refus: accueil } : {}),
    ...(s.importFait === true ? { etapeImport: 4 } : {}),
  };
}

type Props = {
  /** Appelé depuis l'entrée « Se déconnecter » du menu de l'outil. */
  onDeconnexion: () => void;
  /** Identifiant du compte connecté : ses données sont rangées à part de celles des autres comptes. */
  compte: string;
  /** Où ranger les données (le navigateur, tant que le site n'a pas de serveur). */
  magasin: Magasin;
  /** Ce qui était enregistré pour ce compte à l'ouverture (texte brut), ou null. */
  enregistrement: string | null;
  /**
   * Accès de démonstration : son dernier instant (horodatage), rappelé en bas du menu ; null ou absent pour un
   * compte permanent. Reste une prop : dans l'état du moteur, elle serait enregistrée avec les données.
   */
  finAcces?: number | null;
};

/** Délai entre la dernière modification et son enregistrement : une saisie au clavier n'écrit pas à chaque lettre. */
const DELAI_ENREGISTREMENT = 500;

/**
 * L'outil PMO Lab : fait tourner le moteur de la maquette et affiche ses écrans.
 * Chaque appel à setState du moteur redessine l'outil (contrat de moteur/base.js) et prévoit
 * l'enregistrement de l'état (enregistrement.ts).
 */
export default class OutilPmoLab extends Component<Props, { version: number }> {
  state = { version: 0 };
  private moteur: MoteurOutil;
  /** L'état tel qu'il est enregistré (JSON) : rien à écrire tant qu'il n'a pas changé. */
  private dernierEnregistre: string;
  private minuterieEnregistrement?: ReturnType<typeof setTimeout>;
  /** Vrai pendant « Repartir de la démonstration » : plus rien ne doit être réécrit avant le rechargement. */
  private enregistrementArrete = false;
  /** L'échec d'un enregistrement (stockage plein ou interdit) n'est signalé qu'une fois. */
  private echecSignale = false;
  /** Dernières valeurs d'affichage calculées sans erreur. */
  private dernierVm: Vals | null = null;
  /** Écran affiché au dernier dessin : quand il change, la page remonte en haut. */
  private dernierEcran: string | undefined;
  /** Dessins ratés d'affilée (comptés une fois par état : en développement, React dessine deux fois le même). */
  private echecs = 0;
  private versionEchec = -1;
  /** Zone de l'outil : sert à retrouver le champ de la palette de recherche (écrit par la conversion, sans ref). */
  private racine = createRef<HTMLElement>();
  /** La palette de recherche (⌘K ou Ctrl+K) était ouverte au dernier dessin : le focus se pose à l'ouverture seulement. */
  private paletteVue = false;
  /** Fenêtre « Accès à la démonstration » : c'est le navigateur qui tient son état (ouverte ou non), pas le moteur. */
  private rappelAcces = createRef<HTMLDialogElement>();

  constructor(props: Props) {
    super(props);
    const { etat, illisible } = relire(props.enregistrement);
    // quelqu'un qui revient (données enregistrées) connaît l'outil : la visite guidée ne démarre plus d'elle-même
    const reglages = etat ? { ...maquette.reglages, visiteAuto: false } : { ...maquette.reglages };
    this.moteur = new Moteur(reglages) as unknown as MoteurOutil;
    this.moteur.__hote = this;
    const reprise = etat ? restaurer(this.moteur, etat, () => arrivee(this.moteur)) : "complet";
    if (props.enregistrement !== null && (illisible || reprise !== "complet")) {
      // l'enregistrement n'a pas pu être repris en entier : on en garde une copie avant qu'il soit remplacé
      void props.magasin.ecarter(props.compte, props.enregistrement);
    }
    this.dernierEnregistre = etatAEnregistrer(etatReel(this.moteur));
  }

  redessiner(rappel?: () => void) {
    this.setState((s) => ({ version: s.version + 1 }), rappel);
    this.prevoirEnregistrement();
  }

  /** Enregistre un peu après la dernière modification (voir DELAI_ENREGISTREMENT). */
  private prevoirEnregistrement() {
    if (this.enregistrementArrete) return;
    clearTimeout(this.minuterieEnregistrement);
    this.minuterieEnregistrement = setTimeout(this.enregistrer, DELAI_ENREGISTREMENT);
  }

  /** Écrit l'état s'il a changé depuis le dernier enregistrement. Appelé aussi quand on quitte la page. */
  private enregistrer = () => {
    clearTimeout(this.minuterieEnregistrement);
    if (this.enregistrementArrete) return;
    let etat: string;
    try {
      etat = etatAEnregistrer(etatReel(this.moteur));
    } catch (erreur) {
      console.error("PMO Lab : état impossible à enregistrer", erreur);
      return;
    }
    if (etat === this.dernierEnregistre) return;
    // le magasin du navigateur écrit tout de suite (avant la fin de la page quand on la quitte) ;
    // en cas d'échec, l'état n'est pas noté comme enregistré : on réessaiera à la modification suivante
    this.props.magasin.ecrire(this.props.compte, envelopper(etat)).then(
      () => {
        this.dernierEnregistre = etat;
      },
      (erreur) => {
        if (this.echecSignale) return;
        this.echecSignale = true;
        console.warn("PMO Lab : enregistrement impossible dans ce navigateur (stockage plein ou interdit)", erreur);
      },
    );
  };

  /** Quand l'onglet passe en arrière-plan, ce qui attendait est enregistré tout de suite. */
  private auMasquage = () => {
    if (document.visibilityState === "hidden") this.enregistrer();
  };

  /** « Repartir de la démonstration » : efface l'enregistrement du compte et sa copie mise de côté, après confirmation, puis recharge. */
  private repartirDeLaDemo = () => {
    const en = this.moteur.state.langue === "en";
    const question = en
      ? "Erase everything you have entered in the tool on this browser and start again from the demo data? This cannot be undone."
      : "Effacer tout ce que vous avez saisi dans l’outil sur ce navigateur et repartir des données de démonstration\u00a0? Cette action est définitive.";
    if (!window.confirm(question)) return;
    this.enregistrementArrete = true;
    clearTimeout(this.minuterieEnregistrement);
    void this.props.magasin.effacer(this.props.compte).finally(() => window.location.reload());
  };

  /** Entrée « Accès jusqu'au … » du menu : ouvre la fenêtre, le focus sur « Fermer » (Échap la ferme aussi). */
  private ouvrirRappelAcces = () => {
    const fenetre = this.rappelAcces.current;
    if (!fenetre || fenetre.open) return;
    fenetre.showModal();
    fenetre.querySelector("button")?.focus();
  };

  componentDidMount() {
    this.moteur.__hote = this;
    // le thème enregistré se réapplique : tout le style clair passe par cet attribut, que le moteur ne pose qu'au clic
    document.body.setAttribute("data-clair", this.moteur.state.clair ? "1" : "0");
    window.addEventListener("pagehide", this.enregistrer);
    document.addEventListener("visibilitychange", this.auMasquage);
    this.moteur.componentDidMount();
    this.dernierEcran = this.ecranAffiche();
    window.addEventListener("keydown", this.toucheAvantVisite, { once: true });
  }

  /**
   * Ce qui est à l'écran : son nom, et pour une fiche projet, une fiche de demande ou une feuille de temps,
   * laquelle. Passer d'une fiche ou d'une feuille à une autre ouvre aussi un nouvel écran (« ouvrir la feuille »,
   * en bas du panneau de l'équipe, affiche la feuille en haut de la page). Le projet ou la demande choisis ne
   * comptent que sur leur fiche : ailleurs, choisir une ligne d'une liste ne doit pas faire remonter la page.
   */
  private ecranAffiche(): string {
    const s = this.moteur.state;
    if (s.ecran === "fiche") return "fiche|" + String(s.fiche);
    if (s.ecran === "demande") return "demande|" + String(s.demande);
    if (s.ecran === "cra") {
      const consultee = s.craConsultee as { qui?: unknown } | null | undefined;
      return "cra|" + String(s.craPersonne ?? "") + "|" + String(consultee?.qui ?? "");
    }
    return String(s.ecran);
  }

  /**
   * Une touche du clavier avant le départ de la visite guidée l'annule, comme un clic (le moteur n'écoute
   * que la souris). Une fois la visite partie, ses propres raccourcis prennent le relais : on n'y touche pas.
   */
  private toucheAvantVisite = () => {
    if (!this.moteur.state.visActive) this.moteur._clicPrecoce?.();
  };

  componentDidUpdate() {
    const ecran = this.ecranAffiche();
    if (ecran !== this.dernierEcran) {
      this.dernierEcran = ecran;
      window.scrollTo(0, 0); // un nouvel écran s'ouvre en haut, pas à la hauteur où l'on avait défilé sur le précédent
    }
    // À l'ouverture de la palette, le focus va dans son champ : sinon la frappe reste sur la page, et les lettres
    // déclenchent les raccourcis du moteur (« a » ouvre les alertes, « j » le journal…) au lieu d'être saisies.
    // Le champ est le seul « input » d'un panneau posé au-dessus de la page (z-index 101).
    const palette = !!this.moteur.state.paletteOuverte;
    if (palette && !this.paletteVue) {
      this.racine.current?.querySelector<HTMLInputElement>('[style*="z-index: 101"] > input[type="text"]')?.focus();
    }
    this.paletteVue = palette;
  }

  componentWillUnmount() {
    this.enregistrer(); // ce qui attendait son délai n'est pas perdu
    window.removeEventListener("pagehide", this.enregistrer);
    document.removeEventListener("visibilitychange", this.auMasquage);
    const m = this.moteur;
    m.componentWillUnmount();
    // la maquette ne retirait pas ces écouteurs : on nettoie en quittant l'outil
    if (m._clavier) window.removeEventListener("keydown", m._clavier);
    if (m._clicPrecoce) window.removeEventListener("pointerdown", m._clicPrecoce);
    window.removeEventListener("keydown", this.toucheAvantVisite);
    clearTimeout(m._tv);
    document.body.removeAttribute("data-clair");
    m.__hote = null;
  }

  render() {
    let vm: Vals;
    try {
      vm = { ...this.moteur.props, ...this.moteur.renderVals() };
      this.dernierVm = vm;
      this.echecs = 0;
    } catch (erreur) {
      // comme le moteur d'origine : une erreur de calcul ne vide pas l'écran, on garde le dernier affichage
      console.error("PMO Lab : calcul de l'écran impossible", erreur);
      if (this.versionEchec !== this.state.version) {
        this.versionEchec = this.state.version;
        this.echecs += 1;
      }
      // rien à montrer, ou la même panne à deux états de suite (l'outil resterait figé) : la page d'erreur
      // de /app prend le relais, et son « Réessayer » repart d'un outil neuf
      if (!this.dernierVm || this.echecs >= 2) throw erreur;
      vm = this.dernierVm;
    }
    const finAcces = this.props.finAcces ?? null;
    const en = !!vm.estEn;
    // <main> : la zone principale de la page pour les lecteurs d'écran ; lang : la langue choisie dans l'outil
    return (
      <main ref={this.racine} className="pl-outil" lang={en ? "en" : "fr"} style={{ display: "contents" }}>
        <Coquille
          vm={avecEntreesDuSite(
            vm,
            this.repartirDeLaDemo,
            this.props.onDeconnexion,
            finAcces === null ? null : { fin: finAcces, rappeler: this.ouvrirRappelAcces },
          )}
        />
        {finAcces === null ? null : (
          // les touches frappées dans la fenêtre ne remontent pas jusqu'aux raccourcis du moteur (« a », « j »…)
          <dialog ref={this.rappelAcces} className="pl-acces" aria-labelledby="pl-acces-titre" onKeyDown={(e) => e.stopPropagation()}>
            <h2 id="pl-acces-titre">{en ? "Demo access" : "Accès à la démonstration"}</h2>
            <p>{en ? `Open until ${jourDe(finAcces, en, true)} inclusive.` : `Ouvert jusqu’au ${jourDe(finAcces, en, true)} inclus.`}</p>
            <p>
              {en ? "To talk about what comes next, " : "Pour parler de la suite, "}
              <a href={suiteAcces(en)}>{en ? "write to us" : "écrivez-nous"}</a>.
            </p>
            <form method="dialog">
              <button type="submit">{en ? "Close" : "Fermer"}</button>
            </form>
          </dialog>
        )}
      </main>
    );
  }
}

/**
 * Le jour d'un horodatage, dans la langue de l'outil : « 25 décembre », avec l'année si on la demande.
 * En français, le premier du mois s'écrit « 1er ».
 */
function jourDe(instant: number, en: boolean, annee = false): string {
  const jour = new Intl.DateTimeFormat(en ? "en-GB" : "fr-FR", { day: "numeric", month: "long", ...(annee ? { year: "numeric" } : {}) }).format(instant);
  return en ? jour : jour.replace(/^1(?=\s)/, "1er");
}

/** Le courriel préparé pour demander la suite d'un accès de démonstration. */
function suiteAcces(en: boolean): string {
  const objet = en ? "Next steps after my PMO Lab demo access" : "Suite de mon accès à la démonstration PMO Lab";
  return `mailto:${EDITEUR.courriel}?subject=${encodeURIComponent(objet)}`;
}

/**
 * Ajoute en bas du menu latéral les entrées propres au site, au style des autres entrées : pour un accès de
 * démonstration, « Accès jusqu'au … » (ouvre la fenêtre qui donne la date entière et à qui écrire), puis
 * « Repartir de la démonstration » et « Se déconnecter ».
 * Ce sont des boutons comme les autres : rôle, focus, Entrée et Espace sont posés par la conversion.
 */
function avecEntreesDuSite(
  vm: Vals,
  repartir: () => void,
  deconnecter: () => void,
  acces: { fin: number; rappeler: () => void } | null,
): Vals {
  const entree = (nom: string, aller: () => void) => ({
    nom,
    aller,
    actif: "false",
    poids: 500,
    couleur: "rgba(255,255,255,0.62)",
    fond: "transparent",
    filet: "transparent",
    ombre: "none",
  });
  const en = !!vm.estEn;
  const entrees = [
    ...(acces ? [entree(en ? `Access until ${jourDe(acces.fin, en)}` : `Accès jusqu’au ${jourDe(acces.fin, en)}`, acces.rappeler)] : []),
    entree(vm.estEn ? "Reset to demo data" : "Repartir de la démonstration", repartir),
    entree(vm.estEn ? "Sign out" : "Se déconnecter", deconnecter),
  ];
  return { ...vm, menuBas: [...liste(vm.menuBas), ...entrees], reglagesVisibles: true };
}
