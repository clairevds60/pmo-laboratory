// Généré par outils/convertir-maquette.mjs depuis la maquette « PMO Lab App v7 » — section « MATRICE ».
// Pour changer l'écran : modifier la maquette puis relancer la conversion (voir CLAUDE.md).

import { Fragment } from "react";
import { type Vals, clavier, liste, sx } from "../outils";

export default function EcranMatrice({ vm }: { vm: Vals }) {
  return (
    <>
      {vm.voirMatrice ? (
        <div style={{ padding: "24px 26px 40px", display: "flex", flexDirection: "column", gap: "22px", animation: "app-in .35s cubic-bezier(.4,0,.2,1) both" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px,1fr))", gap: "2px", background: "#1A1230" }}>
            {liste(vm.parQuadrant).map((qd, i_qd) => (
              <Fragment key={i_qd}>
                <div style={sx({ padding: "18px 16px", background: "#100A20", borderTop: `2px solid ${qd.couleur ?? ""}` })}>
                  <div style={sx({ fontSize: "24px", fontWeight: "800", fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum','ss01'", letterSpacing: "-0.02em", color: `${qd.couleur ?? ""}` })}>
                    {qd.nb}
                  </div>
                  <div style={{ fontSize: "10.5px", letterSpacing: "1.2px", textTransform: "uppercase", color: "rgba(255,255,255,0.66)", marginTop: "6px", lineHeight: "1.4" }}>
                    {qd.nom}
                  </div>
                </div>
              </Fragment>
            ))}
          </div>
          <div style={{ border: "1px solid rgba(255,255,255,0.10)", background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)", padding: "26px 26px 20px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: "20px", flexWrap: "wrap", marginBottom: "20px" }}>
              <div style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.62)" }}>
                {vm.L.n141}
              </div>
              <div style={{ display: "flex", gap: "18px", flexWrap: "wrap", fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px" }}>
                <span style={{ display: "flex", alignItems: "center", gap: "7px", color: "rgba(255,255,255,0.75)" }}>
                  <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#10B981", display: "block" }} />
                  {vm.L.n142}
                </span>
                <span style={{ display: "flex", alignItems: "center", gap: "7px", color: "rgba(255,255,255,0.75)" }}>
                  <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#F59E0B", display: "block" }} />
                  {vm.L.n143}
                </span>
                <span style={{ display: "flex", alignItems: "center", gap: "7px", color: "rgba(255,255,255,0.75)" }}>
                  <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#EF4444", display: "block" }} />
                  {vm.L.n144}
                </span>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "40px minmax(0,1fr)", gap: "12px" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.5)", transform: "rotate(-90deg)", whiteSpace: "nowrap" }}>
                  {vm.L.n145}
                </div>
              </div>
              <div style={{ position: "relative", height: "420px", borderLeft: "1px solid rgba(255,255,255,0.18)", borderBottom: "1px solid rgba(255,255,255,0.18)", background: "linear-gradient(90deg, transparent 74.9%, rgba(239,68,68,0.06) 75%), linear-gradient(180deg, rgba(0,217,255,0.04) 29.9%, transparent 30%)" }}>
                <div style={{ position: "absolute", left: "0", right: "0", top: "30%", height: "1px", background: "rgba(255,255,255,0.1)" }} />
                <div style={{ position: "absolute", top: "0", bottom: "0", left: "75%", width: "1px", background: "rgba(255,255,255,0.1)" }} />
                <div style={{ position: "absolute", left: "12px", top: "10px", zIndex: "3", pointerEvents: "none", textShadow: "0 0 6px #0C0618", maxWidth: "calc(50% - 18px)", lineHeight: "1.3", fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", letterSpacing: "1px", textTransform: "uppercase", color: "rgba(16,185,129,0.8)" }}>
                  {vm.L.n146}
                </div>
                <div style={{ position: "absolute", right: "12px", top: "10px", zIndex: "3", pointerEvents: "none", textShadow: "0 0 6px #0C0618", maxWidth: "calc(50% - 18px)", lineHeight: "1.3", fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", letterSpacing: "1px", textTransform: "uppercase", color: "rgba(245,158,11,0.85)", textAlign: "right" }}>
                  {vm.L.n147}
                </div>
                <div style={{ position: "absolute", left: "12px", bottom: "10px", zIndex: "3", pointerEvents: "none", textShadow: "0 0 6px #0C0618", maxWidth: "calc(50% - 18px)", lineHeight: "1.3", fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", letterSpacing: "1px", textTransform: "uppercase", color: "rgba(255,255,255,0.45)" }}>
                  {vm.L.n148}
                </div>
                <div style={{ position: "absolute", right: "12px", bottom: "10px", zIndex: "3", pointerEvents: "none", textShadow: "0 0 6px #0C0618", maxWidth: "calc(50% - 18px)", lineHeight: "1.3", fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", letterSpacing: "1px", textTransform: "uppercase", color: "rgba(239,68,68,0.85)", textAlign: "right" }}>
                  {vm.L.n149}
                </div>
                {liste(vm.matrice).map((mt, i_mt) => (
                  <Fragment key={i_mt}>
                    <div className="pl-hx" onClick={mt.ouvrir} title={mt.nom} role="button" tabIndex={mt.ouvrir ? 0 : -1} aria-disabled={mt.ouvrir ? undefined : true} onKeyDown={clavier} style={sx({ position: "absolute", left: `${mt.x ?? ""}`, top: `${mt.y ?? ""}`, width: `${mt.taille ?? ""}`, height: `${mt.taille ?? ""}`, marginLeft: `${mt.decalage ?? ""}`, marginTop: `${mt.decalage ?? ""}`, borderRadius: "50%", background: `${mt.couleur ?? ""}`, boxShadow: `0 0 18px ${mt.couleur ?? ""}`, opacity: "0.82", cursor: "pointer" })} />
                  </Fragment>
                ))}
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "40px minmax(0,1fr)", gap: "12px", marginTop: "8px" }}>
              <div />
              <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", color: "rgba(255,255,255,0.5)" }}>
                <span>0 %</span>
                <span>{vm.L.n150}</span>
                <span>120 %</span>
              </div>
            </div>
          </div>
          <div style={{ border: "1px solid rgba(255,255,255,0.10)", background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)", overflowX: "auto" }}>
            <div style={{ minWidth: "760px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 168px 200px", gap: "0 14px", padding: "12px 20px", borderBottom: "1px solid rgba(255,255,255,0.1)", background: "#0D0719", fontSize: "10px", fontWeight: "700", letterSpacing: "0.8px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)", whiteSpace: "nowrap", position: "sticky", top: "0", zIndex: "2" }}>
                <div>{vm.L.n62}</div>
                <div>{vm.L.n151}</div>
                <div>{vm.L.n152}</div>
              </div>
              {liste(vm.matrice).map((mt, i_mt) => (
                <Fragment key={i_mt}>
                  <div className="pl-hk" onClick={mt.ouvrir} role="button" tabIndex={mt.ouvrir ? 0 : -1} aria-disabled={mt.ouvrir ? undefined : true} onKeyDown={clavier} style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 168px 200px", gap: "0 14px", padding: "12px 20px", borderBottom: "1px solid rgba(255,255,255,0.05)", alignItems: "center", cursor: "pointer", transition: "background .14s linear, box-shadow .14s linear" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "11px", minWidth: "0" }}>
                      <span style={sx({ width: "10px", height: "10px", borderRadius: "50%", flex: "none", background: `${mt.couleur ?? ""}`, boxShadow: `0 0 8px ${mt.couleur ?? ""}` })} />
                      <span style={{ fontSize: "13.5px", fontWeight: "600", minWidth: "0" }}>{mt.nom}</span>
                    </div>
                    <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11.5px", color: "rgba(255,255,255,0.72)" }}>
                      {mt.etiquette}
                    </div>
                    <div style={{ fontSize: "12px", fontWeight: "600", color: "rgba(255,255,255,0.84)" }}>{mt.quadrant}</div>
                  </div>
                </Fragment>
              ))}
            </div>
          </div>
          {vm.explications ? (
            <div style={{ fontSize: "12.5px", lineHeight: "1.6", color: "rgba(255,255,255,0.62)", maxWidth: "780px" }}>{vm.L.n153}</div>
          ) : null}
        </div>
      ) : null}
    </>
  );
}
