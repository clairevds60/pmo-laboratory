// Généré par outils/convertir-maquette.mjs depuis la maquette « PMO Lab App v7 » — section « CHOIX DE CHAPITRE ».
// Pour changer l'écran : modifier la maquette puis relancer la conversion (voir CLAUDE.md).

import { Fragment } from "react";
import { type Vals, clavier, liste, sx } from "../outils";

export default function ChoixChapitre({ vm }: { vm: Vals }) {
  return (
    <>
      {vm.visChoix ? (
        <>
          <div onClick={vm.fermerChoix} style={{ position: "fixed", inset: "0", background: "rgba(6,3,14,0.72)", zIndex: "118" }} />
          <div onClick={vm.stopClic} style={sx({ position: "fixed", bottom: `${vm.choixBas ?? ""}`, left: "50%", transform: "translateX(-50%)", width: "min(720px, 94vw)", maxHeight: `${vm.choixHauteur ?? ""}`, overflowY: "auto", background: "#100A20", border: "1px solid rgba(0,217,255,0.42)", boxShadow: "0 40px 120px rgba(0,0,0,0.7)", zIndex: "119", display: "flex", flexDirection: "column" })}>
            <div style={{ padding: "18px 22px", borderBottom: "1px solid rgba(255,255,255,0.1)", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "14px" }}>
              <span style={{ fontSize: "14px", fontWeight: "800" }}>{vm.L.n284}</span>
              <span onClick={vm.fermerChoix} role="button" tabIndex={vm.fermerChoix ? 0 : -1} aria-disabled={vm.fermerChoix ? undefined : true} onKeyDown={clavier} style={{ fontSize: "20px", color: "rgba(255,255,255,0.5)", cursor: "pointer", lineHeight: "1" }}>
                ×
              </span>
            </div>
            {liste(vm.chapitres).map((cp, i_cp) => (
              <Fragment key={i_cp}>
                <div className="pl-hb" onClick={cp.choisir} role="button" tabIndex={cp.choisir ? 0 : -1} aria-disabled={cp.choisir ? undefined : true} onKeyDown={clavier} style={sx({ display: "grid", gridTemplateColumns: "34px minmax(0,1fr) 82px", gap: "14px", alignItems: "center", padding: "15px 22px", borderBottom: "1px solid rgba(255,255,255,0.05)", borderLeft: `3px solid ${cp.bord ?? ""}`, background: `${cp.fond ?? ""}`, cursor: "pointer" })}>
                  <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11.5px", color: "#00D9FF" }}>{cp.num}</span>
                  <div style={{ minWidth: "0" }}>
                    <div style={sx({ fontSize: "13.5px", fontWeight: "700", color: `${cp.couleur ?? ""}` })}>{cp.titre}</div>
                    <div style={{ fontSize: "11.5px", color: "rgba(255,255,255,0.55)", marginTop: "3px" }}>{cp.sous}</div>
                  </div>
                  <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", textAlign: "right", color: "rgba(255,255,255,0.5)" }}>
                    {cp.nb}
                  </div>
                </div>
              </Fragment>
            ))}
          </div>
        </>
      ) : null}
    </>
  );
}
