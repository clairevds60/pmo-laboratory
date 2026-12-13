// Généré par outils/convertir-maquette.mjs depuis la maquette « PMO Lab App v7 » — section « VUE COMEX ».
// Pour changer l'écran : modifier la maquette puis relancer la conversion (voir CLAUDE.md).

import { Fragment } from "react";
import { type Vals, clavier, liste, sx } from "../outils";

export default function EcranComex({ vm }: { vm: Vals }) {
  return (
    <>
      {vm.voirComex ? (
        <div style={{ padding: "0", animation: "app-in .35s cubic-bezier(.4,0,.2,1) both" }}>
          <div style={{ position: "relative", overflow: "hidden", background: "radial-gradient(130% 160% at 26% 0%, #6B46C1 0%, #341C72 44%, #120A26 82%, #0C0618 100%)", padding: "36px 32px 40px" }}>
            <div style={{ position: "absolute", left: "26%", top: "0", width: "900px", height: "900px", transform: "translate(-50%,-50%)", background: "radial-gradient(closest-side, rgba(0,217,255,0.24), transparent 66%)" }} />
            <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: "26px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: "20px", flexWrap: "wrap", alignItems: "flex-end" }}>
                <div>
                  <div style={{ fontSize: "11px", fontWeight: "700", letterSpacing: "3px", textTransform: "uppercase", color: "#00D9FF", marginBottom: "8px" }}>
                    {vm.L.n82}
                  </div>
                  <h1 style={{ margin: "0", fontSize: "clamp(24px,3.4vw,36px)", lineHeight: "1.1", fontWeight: "800", letterSpacing: "-0.3px" }}>
                    {vm.ye2ComexTitre}
                  </h1>
                </div>
                <span className="pl-h8" onClick={vm.ouvrirExport} role="button" tabIndex={vm.ouvrirExport ? 0 : -1} aria-disabled={vm.ouvrirExport ? undefined : true} onKeyDown={clavier} style={{ padding: "10px 18px", border: "1px solid rgba(0,217,255,0.5)", fontSize: "11.5px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase", cursor: "pointer", whiteSpace: "nowrap" }}>
                  {vm.L.n84}
                </span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px,1fr))", gap: "2px", background: "#1A1230" }}>
                {liste(vm.comexKpis).map((c, i_c) => (
                  <Fragment key={i_c}>
                    <div className="pl-hr" onClick={c.aller} role="button" tabIndex={c.aller ? 0 : -1} aria-disabled={c.aller ? undefined : true} onKeyDown={clavier} style={{ padding: "22px 20px", background: "rgba(16,10,32,0.72)", cursor: "pointer" }}>
                      <div style={sx({ fontSize: "30px", fontWeight: "800", fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum','ss01'", letterSpacing: "-0.02em", color: `${c.couleur ?? ""}`, textShadow: `${c.ombre ?? ""}` })}>
                        {c.valeur}
                      </div>
                      <div style={{ fontSize: "10.5px", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.66)", marginTop: "6px" }}>
                        {c.libelle}
                      </div>
                      {vm.sources ? (
                        <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", lineHeight: "1.4", color: "rgba(0,217,255,0.75)", marginTop: "7px" }}>
                          {c.source}
                        </div>
                      ) : null}
                    </div>
                  </Fragment>
                ))}
              </div>
              <div style={{ border: "1px solid rgba(0,217,255,0.24)", background: "rgba(16,10,32,0.72)", padding: "22px" }}>
                <div style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.62)", marginBottom: "16px" }}>
                  {vm.L.n85}
                </div>
                <svg viewBox="0 0 1000 300" role="img" aria-label={vm.comexLegende} style={{ display: "block", width: "100%", height: "auto" }}>
                  <line x1="52" y1="20" x2="960" y2="20" stroke="rgba(255,255,255,0.08)" />
                  <line x1="52" y1="86" x2="960" y2="86" stroke="rgba(255,255,255,0.08)" />
                  <line x1="52" y1="152" x2="960" y2="152" stroke="rgba(255,255,255,0.08)" />
                  <line x1="52" y1="218" x2="960" y2="218" stroke="rgba(255,255,255,0.08)" />
                  <line x1="52" y1="272" x2="960" y2="272" stroke="rgba(255,255,255,0.16)" />
                  <text x="40" y="24" textAnchor="end" fill="rgba(255,255,255,0.5)" fontSize="19" style={{ fontFamily: "var(--font-plex-mono), monospace" }}>
                    100
                  </text>
                  <text x="40" y="156" textAnchor="end" fill="rgba(255,255,255,0.5)" fontSize="19" style={{ fontFamily: "var(--font-plex-mono), monospace" }}>
                    50
                  </text>
                  <text x="40" y="276" textAnchor="end" fill="rgba(255,255,255,0.5)" fontSize="19" style={{ fontFamily: "var(--font-plex-mono), monospace" }}>
                    0
                  </text>
                  <polyline points={vm.comexPrevu} fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="2" strokeDasharray="7 6" />
                  <line x1={vm.comexX} y1="20" x2={vm.comexX} y2="272" stroke="rgba(0,217,255,0.35)" strokeDasharray="4 5" />
                  <line x1={vm.comexX} y1={vm.comexYPlan} x2={vm.comexX} y2={vm.comexYReel} stroke="#F59E0B" strokeWidth="2" />
                  <polyline points={vm.comexReel} fill="none" stroke="#00D9FF" strokeWidth="3.5" strokeLinejoin="round" style={{ filter: "drop-shadow(0 0 6px #00D9FF) drop-shadow(0 0 20px rgba(0,217,255,0.7))" }} />
                  <circle cx={vm.comexX} cy={vm.comexYReel} r="7" fill="#00D9FF" style={{ filter: "drop-shadow(0 0 10px #00D9FF)" }} />
                  <text x={vm.comexXTexte} y={vm.comexYTexte} fill="#F59E0B" fontSize="26" fontWeight="600" style={{ fontFamily: "var(--font-plex-mono), monospace" }}>
                    {vm.comexEcart}
                  </text>
                  <text x="70" y="294" fill="rgba(255,255,255,0.5)" fontSize="19" style={{ fontFamily: "var(--font-plex-mono), monospace" }}>
                    {vm.L.n87}
                  </text>
                  <text x={vm.comexX} y="294" fill="rgba(255,255,255,0.5)" fontSize="19" style={{ fontFamily: "var(--font-plex-mono), monospace" }}>
                    {vm.comexMois}
                  </text>
                  <text x="905" y="294" fill="rgba(255,255,255,0.5)" fontSize="19" style={{ fontFamily: "var(--font-plex-mono), monospace" }}>
                    {vm.L.n89}
                  </text>
                </svg>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px,1fr))", gap: "2px", background: "#1A1230" }}>
                {liste(vm.comexDossiers).map((cd, i_cd) => (
                  <Fragment key={i_cd}>
                    <div className="pl-hr" onClick={cd.ouvrir} role="button" tabIndex={cd.ouvrir ? 0 : -1} aria-disabled={cd.ouvrir ? undefined : true} onKeyDown={clavier} style={{ padding: "20px", background: "rgba(16,10,32,0.72)", display: "flex", flexDirection: "column", gap: "8px", cursor: "pointer" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "12px" }}>
                        <span style={{ fontSize: "11px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "#F59E0B" }}>
                          {cd.num}
                        </span>
                        <span style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", letterSpacing: "1px", textTransform: "uppercase", color: `${cd.etatCouleur ?? ""}`, whiteSpace: "nowrap" })}>
                          {cd.etat}
                        </span>
                      </div>
                      <div style={{ fontSize: "14px", lineHeight: "1.5", color: "rgba(255,255,255,0.9)", textWrap: "pretty" }}>{cd.titre}</div>
                      <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", lineHeight: "1.5", color: "rgba(255,255,255,0.55)" }}>
                        {cd.sous}
                      </div>
                    </div>
                  </Fragment>
                ))}
              </div>
              {vm.comexPlusVoir ? (
                <div onClick={vm.comexPlusAller} role="button" tabIndex={vm.comexPlusAller ? 0 : -1} aria-disabled={vm.comexPlusAller ? undefined : true} onKeyDown={clavier} style={{ padding: "14px 20px", background: "rgba(16,10,32,0.72)", fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", letterSpacing: "1px", textTransform: "uppercase", color: "#00D9FF", cursor: "pointer" }}>
                  {vm.comexPlus}{" →"}
                </div>
              ) : null}
              {vm.comexAucun ? (
                <div style={{ padding: "20px", background: "rgba(16,10,32,0.72)", fontSize: "13px", lineHeight: "1.5", color: "rgba(255,255,255,0.7)" }}>
                  {vm.L.xse2}
                </div>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
