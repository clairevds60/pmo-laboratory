"use client";

import { Component, createRef } from "react";
import Coquille from "./Coquille";
import { Moteur } from "./moteur/moteur";
import maquette from "./moteur/reglages.json";
import { liste, type Vals } from "./outils";
import "./maquette.css";
import "./outil.css";

/** Ce que l'écran attend du moteur (moteur/moteur.js, issu de la maquette). */
type MoteurOutil = {
  props: Record<string, unknown>;
  state: { ecran?: string; visActive?: boolean; paletteOuverte?: boolean };
  __hote: { redessiner(rappel?: () => void): void } | null;
  renderVals(): Vals;
  componentDidMount(): void;
  componentWillUnmount(): void;
  // écouteurs et minuteries posés par le moteur, retirés en partant
  _clavier?: (e: KeyboardEvent) => void;
  _clicPrecoce?: () => void;
  _tv?: ReturnType<typeof setTimeout>;
};

type Props = {
  /** Appelé depuis l'entrée « Se déconnecter » du menu de l'outil. */
  onDeconnexion: () => void;
};

/**
 * L'outil PMO Lab : fait tourner le moteur de la maquette et affiche ses écrans.
 * Chaque appel à setState du moteur redessine l'outil (contrat de moteur/base.js).
 */
export default class OutilPmoLab extends Component<Props, { version: number }> {
  state = { version: 0 };
  private moteur: MoteurOutil;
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

  constructor(props: Props) {
    super(props);
    this.moteur = new Moteur({ ...maquette.reglages }) as unknown as MoteurOutil;
    this.moteur.__hote = this;
  }

  redessiner(rappel?: () => void) {
    this.setState((s) => ({ version: s.version + 1 }), rappel);
  }

  componentDidMount() {
    this.moteur.__hote = this;
    this.moteur.componentDidMount();
    this.dernierEcran = this.moteur.state.ecran;
    window.addEventListener("keydown", this.toucheAvantVisite, { once: true });
  }

  /**
   * Une touche du clavier avant le départ de la visite guidée l'annule, comme un clic (le moteur n'écoute
   * que la souris). Une fois la visite partie, ses propres raccourcis prennent le relais : on n'y touche pas.
   */
  private toucheAvantVisite = () => {
    if (!this.moteur.state.visActive) this.moteur._clicPrecoce?.();
  };

  componentDidUpdate() {
    const ecran = this.moteur.state.ecran;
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
    // <main> : la zone principale de la page pour les lecteurs d'écran ; lang : la langue choisie dans l'outil
    return (
      <main ref={this.racine} className="pl-outil" lang={vm.estEn ? "en" : "fr"} style={{ display: "contents" }}>
        <Coquille vm={avecDeconnexion(vm, this.props.onDeconnexion)} />
      </main>
    );
  }
}

/**
 * Ajoute « Se déconnecter » en bas du menu latéral, au style des autres entrées.
 * L'entrée est un bouton comme les autres : rôle, focus, Entrée et Espace sont posés par la conversion.
 */
function avecDeconnexion(vm: Vals, deconnecter: () => void): Vals {
  const sortie = {
    nom: vm.estEn ? "Sign out" : "Se déconnecter",
    aller: deconnecter,
    actif: "false",
    poids: 500,
    couleur: "rgba(255,255,255,0.62)",
    fond: "transparent",
    filet: "transparent",
    ombre: "none",
  };
  return { ...vm, menuBas: [...liste(vm.menuBas), sortie], reglagesVisibles: true };
}
