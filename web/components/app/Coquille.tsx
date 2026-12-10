// Généré par outils/convertir-maquette.mjs depuis la maquette « PMO Lab App v7 » — page entière.
// Pour changer l'écran : modifier la maquette puis relancer la conversion (voir CLAUDE.md).

import { type Vals, sx } from "./outils";
import ChoixChapitre from "./coquille/ChoixChapitre";
import Contenu from "./coquille/Contenu";
import Rail from "./coquille/Rail";
import RecuConfirmation from "./coquille/RecuConfirmation";
import TiroirAlertes from "./coquille/TiroirAlertes";
import TiroirJournal from "./coquille/TiroirJournal";
import VisiteGuidee from "./coquille/VisiteGuidee";

export default function Coquille({ vm }: { vm: Vals }) {
  return (
    <div onClick={vm.pauseSiVisite} style={sx({ fontFamily: "var(--font-montserrat), sans-serif", background: "#0C0618", color: "#FFFFFF", display: "grid", gridTemplateColumns: `${vm.colonnes ?? ""}`, minHeight: "100vh", alignItems: "stretch", filter: `${vm.filtreClair ?? ""}` })}>
      <Rail vm={vm} />
      <Contenu vm={vm} />
      <RecuConfirmation vm={vm} />
      <TiroirAlertes vm={vm} />
      <TiroirJournal vm={vm} />
      <ChoixChapitre vm={vm} />
      <VisiteGuidee vm={vm} />
    </div>
  );
}
