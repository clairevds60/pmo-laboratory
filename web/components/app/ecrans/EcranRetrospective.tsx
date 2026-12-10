// Généré par outils/convertir-maquette.mjs depuis la maquette « PMO Lab App v7 » — section « RÉTROSPECTIVE ».
// Pour changer l'écran : modifier la maquette puis relancer la conversion (voir CLAUDE.md).

import { Fragment } from "react";
import { type Vals, liste, sx } from "../outils";

export default function EcranRetrospective({ vm }: { vm: Vals }) {
  return (
    <>
      {vm.voirRetro ? (
        <div style={{ padding: "28px 26px 40px", display: "flex", flexDirection: "column", gap: "24px", animation: "app-in .35s cubic-bezier(.4,0,.2,1) both" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px", maxWidth: "780px" }}>
            <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", letterSpacing: "2px", textTransform: "uppercase", color: "#00D9FF" }}>
              {vm.L.n251}
            </div>
            <h1 style={{ margin: "0", fontSize: "clamp(22px,2.9vw,31px)", lineHeight: "1.16", fontWeight: "800", letterSpacing: "-0.3px", textWrap: "balance" }}>
              {vm.L.n252}
            </h1>
            {vm.explications ? (
              <div style={{ fontSize: "13.5px", lineHeight: "1.65", color: "rgba(255,255,255,0.74)" }}>{vm.L.n253}</div>
            ) : null}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(178px,1fr))", gap: "2px", background: "#1A1230" }}>
            {liste(vm.retroKpis).map((rk, i_rk) => (
              <Fragment key={i_rk}>
                <div style={sx({ padding: "22px 20px", background: "#100A20", borderTop: `2px solid ${rk.filet ?? ""}`, display: "flex", flexDirection: "column", gap: "7px" })}>
                  <div style={sx({ fontSize: "28px", fontWeight: "800", lineHeight: "1", fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum','ss01'", letterSpacing: "-0.02em", color: `${rk.couleur ?? ""}` })}>
                    {rk.valeur}
                  </div>
                  <div style={{ fontSize: "10.5px", letterSpacing: "1.4px", textTransform: "uppercase", color: "rgba(255,255,255,0.62)" }}>
                    {rk.libelle}
                  </div>
                  {vm.sources ? (
                    <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", lineHeight: "1.45", color: "rgba(0,217,255,0.75)" }}>
                      {rk.source}
                    </div>
                  ) : null}
                </div>
              </Fragment>
            ))}
          </div>
          <div style={{ border: "1px solid rgba(255,255,255,0.10)", background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)" }}>
            {liste(vm.retro).map((re, i_re) => (
              <Fragment key={i_re}>
                <div style={{ padding: "20px 22px", borderBottom: "1px solid rgba(255,255,255,0.05)", display: "grid", gridTemplateColumns: "52px minmax(0,1fr) 132px", gap: "18px", alignItems: "start" }}>
                  <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "12px", fontWeight: "600", color: "rgba(255,255,255,0.6)", paddingTop: "2px" }}>
                    {re.date}
                  </div>
                  <div style={{ minWidth: "0", display: "flex", flexDirection: "column", gap: "9px" }}>
                    <div style={{ fontSize: "14px", fontWeight: "700", letterSpacing: "-0.1px" }}>{re.sujet}</div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px,1fr))", gap: "10px" }}>
                      <div style={{ display: "flex", flexDirection: "column", gap: "4px", borderLeft: "2px solid rgba(255,255,255,0.14)", paddingLeft: "12px" }}>
                        <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", letterSpacing: "1.4px", textTransform: "uppercase", color: "rgba(255,255,255,0.45)" }}>
                          {vm.L.n254}
                        </span>
                        <span style={{ fontSize: "12.5px", lineHeight: "1.5", color: "rgba(255,255,255,0.74)" }}>{re.promesse}</span>
                      </div>
                      <div style={sx({ display: "flex", flexDirection: "column", gap: "4px", borderLeft: `2px solid ${re.couleur ?? ""}`, paddingLeft: "12px" })}>
                        <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", letterSpacing: "1.4px", textTransform: "uppercase", color: "rgba(255,255,255,0.45)" }}>
                          {vm.L.n120}
                        </span>
                        <span style={{ fontSize: "12.5px", lineHeight: "1.5", color: "#FFFFFF" }}>{re.reel}</span>
                      </div>
                    </div>
                    <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", color: "rgba(255,255,255,0.45)" }}>{re.qui}</div>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px", alignItems: "flex-end" }}>
                    <span style={sx({ padding: "5px 11px", fontSize: "10px", fontWeight: "700", letterSpacing: "0.6px", textTransform: "uppercase", whiteSpace: "nowrap", color: `${re.couleur ?? ""}`, border: `1px solid ${re.couleur ?? ""}` })}>
                      {re.verdict}
                    </span>
                    <span style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "13px", fontWeight: "600", color: `${re.ecartCouleur ?? ""}` })}>
                      {re.ecart}
                    </span>
                  </div>
                </div>
              </Fragment>
            ))}
          </div>
          <div style={{ border: "1px solid rgba(0,217,255,0.28)", background: "rgba(0,217,255,0.05)", padding: "24px", display: "flex", flexDirection: "column", gap: "11px", maxWidth: "860px" }}>
            <div style={{ fontSize: "15px", fontWeight: "800" }}>{vm.L.n255}</div>
            <div style={{ fontSize: "13.5px", lineHeight: "1.7", color: "rgba(255,255,255,0.84)" }}>{vm.L.n256}</div>
          </div>
        </div>
      ) : null}
    </>
  );
}
