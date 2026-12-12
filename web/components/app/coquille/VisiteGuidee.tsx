// Généré par outils/convertir-maquette.mjs depuis la maquette « PMO Lab App v7 » — section « VISITE GUIDÉE ».
// Pour changer l'écran : modifier la maquette puis relancer la conversion (voir CLAUDE.md).

import { Fragment } from "react";
import { type Vals, clavier, liste, sx } from "../outils";

export default function VisiteGuidee({ vm }: { vm: Vals }) {
  return (
    <>
      {vm.visActive ? (
        <div onClick={vm.stopClic} style={sx({ position: "fixed", left: "0", right: "0", bottom: "0", zIndex: "120", background: "rgba(8,4,18,0.95)", borderTop: "1px solid rgba(0,217,255,0.45)", boxShadow: "0 -26px 70px rgba(0,0,0,0.55)", maxHeight: `${vm.visHauteurMax ?? ""}`, overflowY: `${vm.visDefile ?? ""}`, display: "flex", flexDirection: "column", animation: "barre-in .3s cubic-bezier(.4,0,.2,1) both" })}>
          <div style={{ height: "3px", background: "rgba(255,255,255,0.08)" }}>{vm.jauge}</div>
          <div style={sx({ padding: `${vm.visMarge ?? ""}`, display: "grid", gridTemplateColumns: `${vm.visGrille ?? ""}`, gap: `${vm.visEcart ?? ""}`, alignItems: "center" })}>
            <div style={{ display: "flex", flexDirection: "column", gap: "5px", minWidth: "0" }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: "9px" }}>
                <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", color: "#00D9FF" }}>{vm.visNum}</span>
                <span style={{ fontSize: "12.5px", fontWeight: "700", letterSpacing: "0.2px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {vm.visChapTitre}
                </span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                {liste(vm.pastilles).map((pa, i_pa) => (
                  <Fragment key={i_pa}>
                    <span style={sx({ height: "3px", width: `${pa.larg ?? ""}`, background: `${pa.fond ?? ""}` })} />
                  </Fragment>
                ))}
              </div>
              <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", letterSpacing: "1px", textTransform: "uppercase", color: "rgba(255,255,255,0.45)" }}>
                {vm.L.etape}{" "}{vm.visCompte}
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "7px", maxWidth: "720px", minWidth: "0" }}>
              <div style={{ fontSize: "15.5px", lineHeight: "1.5", fontWeight: "500", color: "#FFFFFF", textWrap: "pretty" }}>{vm.visTexte}</div>
              <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", lineHeight: "1.55", color: "rgba(0,217,255,0.85)", textWrap: "pretty" }}>
                {vm.visLecon}
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap", justifyContent: "flex-end" }}>
              <span className="pl-hd" onClick={vm.etapePrecedente} role="button" tabIndex={vm.etapePrecedente ? 0 : -1} aria-disabled={vm.etapePrecedente ? undefined : true} onKeyDown={clavier} style={{ padding: "9px 12px", border: "1px solid rgba(255,255,255,0.18)", fontFamily: "var(--font-plex-mono), monospace", fontSize: "12px", color: "rgba(255,255,255,0.75)", cursor: "pointer" }}>
                ‹
              </span>
              <span className="pl-he" onClick={vm.basculerPause} role="button" tabIndex={vm.basculerPause ? 0 : -1} aria-disabled={vm.basculerPause ? undefined : true} onKeyDown={clavier} style={{ padding: "9px 15px", border: "1px solid rgba(0,217,255,0.5)", background: "rgba(0,217,255,0.12)", fontSize: "11px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase", color: "#FFFFFF", cursor: "pointer", whiteSpace: "nowrap" }}>
                {vm.libellePause}
              </span>
              <span className="pl-hd" onClick={vm.etapeSuivante} role="button" tabIndex={vm.etapeSuivante ? 0 : -1} aria-disabled={vm.etapeSuivante ? undefined : true} onKeyDown={clavier} style={{ padding: "9px 12px", border: "1px solid rgba(255,255,255,0.18)", fontFamily: "var(--font-plex-mono), monospace", fontSize: "12px", color: "rgba(255,255,255,0.75)", cursor: "pointer" }}>
                ›
              </span>
              <span className="pl-hd" onClick={vm.ouvrirChoix} role="button" tabIndex={vm.ouvrirChoix ? 0 : -1} aria-disabled={vm.ouvrirChoix ? undefined : true} onKeyDown={clavier} style={{ padding: "9px 14px", border: "1px solid rgba(255,255,255,0.18)", fontSize: "11px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase", color: "rgba(255,255,255,0.8)", cursor: "pointer", whiteSpace: "nowrap" }}>
                {vm.L.n285}
              </span>
              <span className="pl-h1" onClick={vm.quitterVisite} role="button" tabIndex={vm.quitterVisite ? 0 : -1} aria-disabled={vm.quitterVisite ? undefined : true} onKeyDown={clavier} style={{ padding: "9px 14px", fontSize: "11px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase", color: "rgba(255,255,255,0.5)", cursor: "pointer", whiteSpace: "nowrap" }}>
                {vm.L.n286}
              </span>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
