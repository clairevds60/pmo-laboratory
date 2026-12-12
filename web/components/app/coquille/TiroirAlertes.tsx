// Généré par outils/convertir-maquette.mjs depuis la maquette « PMO Lab App v7 » — section « TIROIR ALERTES ».
// Pour changer l'écran : modifier la maquette puis relancer la conversion (voir CLAUDE.md).

import { Fragment } from "react";
import { type Vals, clavier, liste, sx } from "../outils";

export default function TiroirAlertes({ vm }: { vm: Vals }) {
  return (
    <>
      {vm.notifsOuvert ? (
        <>
          <div onClick={vm.fermerNotifs} style={{ position: "fixed", inset: "0", background: "rgba(6,3,14,0.6)", zIndex: "110" }} />
          <div style={{ position: "fixed", top: "0", right: "0", bottom: "0", width: "min(430px, 94vw)", background: "#0A0416", borderLeft: "1px solid rgba(245,158,11,0.4)", boxShadow: "-30px 0 90px rgba(0,0,0,0.7)", zIndex: "111", display: "flex", flexDirection: "column", animation: "tiroir-in .26s cubic-bezier(.4,0,.2,1) both" }}>
            <div style={{ padding: "22px 22px 18px", borderBottom: "1px solid rgba(255,255,255,0.09)", display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "14px" }}>
              <div>
                <div style={{ fontSize: "16px", fontWeight: "800" }}>{vm.L.n279}</div>
                <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", color: "rgba(255,255,255,0.55)", marginTop: "5px" }}>
                  {vm.L.n280}
                </div>
              </div>
              <span onClick={vm.fermerNotifs} role="button" tabIndex={vm.fermerNotifs ? 0 : -1} aria-disabled={vm.fermerNotifs ? undefined : true} onKeyDown={clavier} style={{ fontSize: "20px", color: "rgba(255,255,255,0.5)", cursor: "pointer", lineHeight: "1" }}>
                ×
              </span>
            </div>
            <div style={{ overflowY: "auto", display: "flex", flexDirection: "column" }}>
              {liste(vm.notifs).map((no, i_no) => (
                <Fragment key={i_no}>
                  <div style={sx({ padding: "18px 22px", borderBottom: "1px solid rgba(255,255,255,0.05)", borderLeft: `3px solid ${no.couleur ?? ""}`, display: "flex", flexDirection: "column", gap: "9px", opacity: `${no.opacite ?? ""}` })}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "12px" }}>
                      <span style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", letterSpacing: "1.5px", textTransform: "uppercase", color: `${no.couleur ?? ""}` })}>
                        {no.type}
                      </span>
                      <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", color: "rgba(255,255,255,0.45)", whiteSpace: "nowrap" }}>
                        {no.quand}
                      </span>
                    </div>
                    <div style={{ fontSize: "13.5px", lineHeight: "1.55", color: "#FFFFFF" }}>{no.quoi}</div>
                    <div style={{ fontSize: "11.5px", color: "rgba(255,255,255,0.6)" }}>{no.qui}</div>
                    <span className="pl-hc" onClick={no.agir} role="button" tabIndex={no.agir ? 0 : -1} aria-disabled={no.agir ? undefined : true} onKeyDown={clavier} style={sx({ alignSelf: "flex-start", marginTop: "2px", padding: "9px 14px", border: `1px solid ${no.actionBord ?? ""}`, fontSize: "11px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase", color: `${no.actionCouleur ?? ""}`, cursor: "pointer" })}>
                      {no.action}
                    </span>
                  </div>
                </Fragment>
              ))}
              {vm.aucuneAlerte ? (
                <div style={{ padding: "34px 22px", textAlign: "center", fontSize: "13px", lineHeight: "1.6", color: "rgba(255,255,255,0.6)" }}>
                  {vm.L.xjo1}
                </div>
              ) : null}
            </div>
            {vm.explications ? (
              <div style={{ marginTop: "auto", padding: "16px 22px", borderTop: "1px solid rgba(255,255,255,0.08)", fontSize: "12px", lineHeight: "1.6", color: "rgba(255,255,255,0.6)" }}>
                {vm.L.n281}
              </div>
            ) : null}
          </div>
        </>
      ) : null}
    </>
  );
}
