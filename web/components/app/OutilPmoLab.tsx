"use client";

import { Component } from "react";
import Coquille from "./Coquille";
import { Moteur } from "./moteur/moteur";
import maquette from "./moteur/reglages.json";
import { liste, type Vals } from "./outils";
import "./maquette.css";
import "./outil.css";

/** Ce que l'écran attend du moteur (moteur/moteur.js, issu de la maquette). */
type MoteurOutil = {
  props: Record<string, unknown>;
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
  }

  componentWillUnmount() {
    const m = this.moteur;
    m.componentWillUnmount();
    // la maquette ne retirait pas ces deux écouteurs : on nettoie en quittant l'outil
    if (m._clavier) window.removeEventListener("keydown", m._clavier);
    if (m._clicPrecoce) window.removeEventListener("pointerdown", m._clicPrecoce);
    clearTimeout(m._tv);
    document.body.removeAttribute("data-clair");
    m.__hote = null;
  }

  render() {
    let vm: Vals;
    try {
      vm = { ...this.moteur.props, ...this.moteur.renderVals() };
      this.dernierVm = vm;
    } catch (erreur) {
      // comme le moteur d'origine : une erreur de calcul ne vide pas l'écran, on garde le dernier affichage
      console.error("PMO Lab : calcul de l'écran impossible", erreur);
      if (!this.dernierVm) throw erreur; // rien à montrer : la page d'erreur de /app prend le relais
      vm = this.dernierVm;
    }
    return (
      <div className="pl-outil" style={{ display: "contents" }}>
        <Coquille vm={avecDeconnexion(vm, this.props.onDeconnexion)} />
      </div>
    );
  }
}

/**
 * Ajoute « Se déconnecter » en bas du menu latéral, au style des autres entrées.
 * Le libellé est un vrai bouton : il prend le focus au clavier, et Entrée ou Espace
 * déclenchent un clic qui remonte jusqu'à l'entrée du menu (aller), comme à la souris.
 */
function avecDeconnexion(vm: Vals, deconnecter: () => void): Vals {
  const sortie = {
    nom: (
      <button type="button" className="pl-sortie">
        {vm.estEn ? "Sign out" : "Se déconnecter"}
      </button>
    ),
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
