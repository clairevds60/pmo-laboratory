// Généré par outils/convertir-maquette.mjs depuis la maquette « PMO Lab App v7 » — section « TIROIR JOURNAL ».
// Pour changer l'écran : modifier la maquette puis relancer la conversion (voir CLAUDE.md).

import { Fragment } from "react";
import { type Vals, clavier, liste, sx } from "../outils";

export default function TiroirJournal({ vm }: { vm: Vals }) {
  return (
    <>
      {vm.journalOuvert ? (
        <>
          <div onClick={vm.fermerJournal} style={{ position: "fixed", inset: "0", background: "rgba(6,3,14,0.6)", zIndex: "110" }} />
          <div style={{ position: "fixed", top: "0", right: "0", bottom: "0", width: "min(470px, 94vw)", background: "#0A0416", borderLeft: "1px solid rgba(0,217,255,0.4)", boxShadow: "-30px 0 90px rgba(0,0,0,0.7)", zIndex: "111", display: "flex", flexDirection: "column", animation: "tiroir-in .26s cubic-bezier(.4,0,.2,1) both" }}>
            <div style={{ padding: "22px 22px 18px", borderBottom: "1px solid rgba(255,255,255,0.09)", display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "14px" }}>
              <div>
                <div style={{ fontSize: "16px", fontWeight: "800" }}>{vm.L.n282}</div>
                <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", color: "rgba(255,255,255,0.55)", marginTop: "5px" }}>
                  {vm.compteurJournal}
                </div>
                <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", lineHeight: "1.5", color: "rgba(255,255,255,0.45)", marginTop: "4px" }}>
                  {vm.L.xjo2}
                </div>
              </div>
              <span onClick={vm.fermerJournal} role="button" tabIndex={vm.fermerJournal ? 0 : -1} aria-disabled={vm.fermerJournal ? undefined : true} onKeyDown={clavier} style={{ fontSize: "20px", color: "rgba(255,255,255,0.5)", cursor: "pointer", lineHeight: "1" }}>
                ×
              </span>
            </div>
            <div style={{ overflowY: "auto", display: "flex", flexDirection: "column" }}>
              {liste(vm.journalVues).map((jl, i_jl) => (
                <Fragment key={i_jl}>
                  <div style={sx({ padding: "15px 22px", borderBottom: "1px solid rgba(255,255,255,0.05)", borderLeft: `3px solid ${jl.filet ?? ""}`, background: `${jl.fond ?? ""}`, display: "flex", flexDirection: "column", gap: "6px" })}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "12px" }}>
                      <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", color: "rgba(255,255,255,0.62)" }}>{jl.quand}</span>
                      <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", letterSpacing: "1px", textTransform: "uppercase", color: "#00D9FF" }}>
                        {jl.marque}
                      </span>
                    </div>
                    <div style={{ fontSize: "13px", lineHeight: "1.55", color: "rgba(255,255,255,0.9)" }}>{jl.quoi}</div>
                    <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.5)" }}>{jl.qui}</div>
                  </div>
                </Fragment>
              ))}
              {vm.journalVide ? (
                <div style={{ padding: "34px 22px", textAlign: "center", fontSize: "13px", lineHeight: "1.6", color: "rgba(255,255,255,0.6)" }}>
                  {vm.L.xjo3}
                </div>
              ) : null}
            </div>
            {vm.explications ? (
              <div style={{ marginTop: "auto", padding: "16px 22px", borderTop: "1px solid rgba(255,255,255,0.08)", fontSize: "12px", lineHeight: "1.6", color: "rgba(255,255,255,0.6)" }}>
                {vm.L.n283}
              </div>
            ) : null}
          </div>
        </>
      ) : null}
    </>
  );
}
