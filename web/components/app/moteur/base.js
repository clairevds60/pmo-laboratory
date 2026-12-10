/*
 * Socle du moteur de l'outil : reprend le contrat de la maquette Claude Design
 * (props, state, setState, cycle de vie) pour que sa logique tourne telle quelle.
 *
 * Comme dans la maquette, setState met l'état à jour TOUT DE SUITE (la logique
 * relit this.state dans la foulée), puis demande un rendu ; le rappel éventuel
 * part une fois l'écran à jour. C'est OutilPmoLab qui porte ce moteur.
 */
export class LogiqueBase {
  constructor(props) {
    this.props = props || {};
    this.state = {};
    /** Composant React qui affiche le moteur (posé par OutilPmoLab). */
    this.__hote = null;
  }

  setState(maj, rappel) {
    const avant = this.state;
    const patch = typeof maj === "function" ? maj(avant) : maj;
    this.state = { ...avant, ...patch };
    if (this.__hote) this.__hote.redessiner(rappel);
  }

  forceUpdate() {
    if (this.__hote) this.__hote.redessiner();
  }

  componentDidMount() {}
  componentDidUpdate() {}
  componentWillUnmount() {}

  renderVals() {
    return {};
  }
}
