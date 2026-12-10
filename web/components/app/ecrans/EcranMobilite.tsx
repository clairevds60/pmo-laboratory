// Généré par outils/convertir-maquette.mjs depuis la maquette « PMO Lab App v7 » — section « EN MOBILITÉ ».
// Pour changer l'écran : modifier la maquette puis relancer la conversion (voir CLAUDE.md).

import { Fragment } from "react";
import { type Vals, liste, sx } from "../outils";

export default function EcranMobilite({ vm }: { vm: Vals }) {
  return (
    <>
      {vm.voirMobile ? (
        <div style={{ padding: "28px 26px 40px", display: "flex", flexDirection: "column", gap: "26px", animation: "app-in .35s cubic-bezier(.4,0,.2,1) both" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px", maxWidth: "760px" }}>
            <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", letterSpacing: "2px", textTransform: "uppercase", color: "#00D9FF" }}>
              {vm.L.n261}
            </div>
            <h1 style={{ margin: "0", fontSize: "clamp(22px,2.8vw,30px)", lineHeight: "1.16", fontWeight: "800", letterSpacing: "-0.3px", textWrap: "balance" }}>
              {vm.L.n262}
            </h1>
            {vm.explications ? (
              <div style={{ fontSize: "13.5px", lineHeight: "1.65", color: "rgba(255,255,255,0.74)" }}>{vm.L.n263}</div>
            ) : null}
          </div>
          <div style={{ display: "flex", gap: "26px", flexWrap: "wrap" }}>
            {liste(vm.telephones).map((tp, i_tp) => (
              <Fragment key={i_tp}>
                <div onClick={tp.choisir} style={{ display: "flex", flexDirection: "column", gap: "14px", width: "302px", cursor: "pointer" }}>
                  <div style={sx({ border: `1px solid ${tp.bord ?? ""}`, borderRadius: "32px", background: "#0A0416", boxShadow: `${tp.ombre ?? ""}`, padding: "12px 10px", display: "flex", flexDirection: "column" })}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "4px 14px 12px" }}>
                      <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", fontWeight: "600", color: "rgba(255,255,255,0.8)" }}>
                        14:20
                      </span>
                      <span style={{ display: "flex", gap: "4px", alignItems: "center" }}>
                        <span style={{ width: "16px", height: "7px", border: "1px solid rgba(255,255,255,0.5)" }} />
                        <span style={{ width: "3px", height: "7px", background: "rgba(255,255,255,0.5)" }} />
                      </span>
                    </div>
                    <div style={{ padding: "0 12px 12px", display: "flex", flexDirection: "column", gap: "14px" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "10px", paddingBottom: "12px", borderBottom: "1px solid rgba(255,255,255,0.09)" }}>
                        <span style={{ fontSize: "12.5px", fontWeight: "700", letterSpacing: "0.4px" }}>{tp.entete}</span>
                        <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", color: "rgba(255,255,255,0.45)" }}>
                          {vm.L.n264}
                        </span>
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                        <div style={{ fontSize: "40px", fontWeight: "800", lineHeight: "1", fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum','ss01'", letterSpacing: "-0.02em", color: "#00D9FF", textShadow: "0 0 28px rgba(0,217,255,0.55)" }}>
                          {tp.valeur}
                        </div>
                        <div style={{ fontSize: "11px", letterSpacing: "1px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)" }}>
                          {tp.legende}
                        </div>
                      </div>
                      <div style={{ display: "flex", flexDirection: "column" }}>
                        {liste(tp.lignes).map((ln, i_ln) => (
                          <Fragment key={i_ln}>
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", padding: "14px 0", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                              <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.82)", minWidth: "0" }}>{ln.nom}</span>
                              <span style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "12.5px", fontWeight: "600", color: `${ln.c ?? ""}`, whiteSpace: "nowrap" })}>
                                {ln.v}
                              </span>
                            </div>
                          </Fragment>
                        ))}
                      </div>
                      <div style={sx({ padding: "15px 18px", background: `${tp.ctaFond ?? ""}`, border: "1px solid rgba(0,217,255,0.5)", color: `${tp.ctaTexte ?? ""}`, textAlign: "center", fontSize: "12.5px", fontWeight: "800", letterSpacing: "1px", textTransform: "uppercase" })}>
                        {tp.cta}
                      </div>
                      <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", lineHeight: "1.5", textAlign: "center", color: "rgba(255,255,255,0.45)" }}>
                        {tp.pied}
                      </div>
                    </div>
                    <div style={{ margin: "8px auto 4px", width: "104px", height: "4px", background: "rgba(255,255,255,0.22)" }} />
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                    <div style={{ fontSize: "13px", fontWeight: "700" }}>{tp.titre}</div>
                    <div style={{ fontSize: "12px", lineHeight: "1.55", color: "rgba(255,255,255,0.62)" }}>{tp.sous}</div>
                  </div>
                </div>
              </Fragment>
            ))}
          </div>
        </div>
      ) : null}
      <div style={{ marginTop: "auto", borderTop: "1px solid rgba(0,217,255,0.18)", background: "linear-gradient(100deg, rgba(0,217,255,0.07), rgba(10,4,22,0.6))", padding: "20px 26px", display: "flex", gap: "20px", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "5px", minWidth: "0" }}>
          <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.55)" }}>
            {vm.L.n265}
          </div>
          <div style={{ fontSize: "13.5px", lineHeight: "1.55", color: "rgba(255,255,255,0.86)", maxWidth: "720px" }}>{vm.suiteTexte}</div>
        </div>
        <span className="pl-h19" onClick={vm.suiteAller} style={{ padding: "13px 22px", border: "1px solid rgba(0,217,255,0.5)", fontSize: "11.5px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase", color: "#FFFFFF", cursor: "pointer", whiteSpace: "nowrap" }}>
          {vm.suiteCta}{" →"}
        </span>
      </div>
      {vm.visActive ? (
        <div style={{ height: "104px", flex: "none" }} />
      ) : null}
    </>
  );
}
