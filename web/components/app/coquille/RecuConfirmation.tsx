// Généré par outils/convertir-maquette.mjs depuis la maquette « PMO Lab App v7 » — section « REÇU DE CONFIRMATION ».
// Pour changer l'écran : modifier la maquette puis relancer la conversion (voir CLAUDE.md).

import { type Vals, clavier, sx } from "../outils";

export default function RecuConfirmation({ vm }: { vm: Vals }) {
  return (
    <>
      {vm.recuVisible ? (
        <div onClick={vm.fermerRecu} role="button" tabIndex={vm.fermerRecu ? 0 : -1} aria-disabled={vm.fermerRecu ? undefined : true} onKeyDown={clavier} style={sx({ position: "fixed", bottom: "126px", right: "24px", zIndex: "130", width: "min(330px, 88vw)", background: `${vm.ycoRecuFond ?? ""}`, border: `1px solid ${vm.ycoRecuCouleur ?? ""}`, borderLeft: `3px solid ${vm.ycoRecuCouleur ?? ""}`, boxShadow: `0 26px 70px rgba(0,0,0,0.6), 0 0 40px ${vm.ycoRecuOmbre ?? ""}`, padding: "18px 20px", display: "flex", flexDirection: "column", gap: "8px", cursor: "pointer", animation: "recu-in .28s cubic-bezier(.4,0,.2,1) both" })}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span style={sx({ width: "16px", height: "16px", background: `${vm.ycoRecuCouleur ?? ""}`, color: "#0C0618", fontSize: "11px", fontWeight: "800", display: "flex", alignItems: "center", justifyContent: "center", flex: "none" })}>
              {vm.ycoRecuMarque}
            </span>
            <span style={{ fontSize: "13px", fontWeight: "800", letterSpacing: "0.3px" }}>{vm.recuTitre}</span>
          </div>
          {vm.recuDetail ? (
            <div style={{ fontSize: "13px", lineHeight: "1.5", color: "#FFFFFF" }}>{vm.recuDetail}</div>
          ) : null}
          <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", lineHeight: "1.5", color: "rgba(255,255,255,0.62)" }}>
            {vm.recuPied}
          </div>
        </div>
      ) : null}
    </>
  );
}
