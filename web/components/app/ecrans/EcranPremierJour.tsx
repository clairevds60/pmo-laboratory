// Généré par outils/convertir-maquette.mjs depuis la maquette « PMO Lab App v7 » — section « PREMIER JOUR ».
// Pour changer l'écran : modifier la maquette puis relancer la conversion (voir CLAUDE.md).

import { Fragment } from "react";
import { type Vals, clavier, liste, sx } from "../outils";

export default function EcranPremierJour({ vm }: { vm: Vals }) {
  return (
    <>
      {vm.voirAmorcage ? (
        <div style={{ padding: "28px 26px 40px", display: "flex", flexDirection: "column", gap: "26px", animation: "app-in .35s cubic-bezier(.4,0,.2,1) both" }}>
          <div className="pl-a19" style={{ position: "relative", border: "1px solid rgba(0,217,255,0.22)", background: "linear-gradient(150deg, rgba(0,217,255,0.07), rgba(16,10,32,0.2))", padding: "40px 30px", display: "flex", flexDirection: "column", gap: "16px", alignItems: "flex-start" }}>
            <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", letterSpacing: "2px", textTransform: "uppercase", color: "#00D9FF" }}>
              {vm.L.n257}
            </div>
            <h1 style={{ margin: "0", fontSize: "clamp(24px,3.2vw,34px)", lineHeight: "1.14", fontWeight: "800", letterSpacing: "-0.4px", maxWidth: "740px", textWrap: "balance" }}>
              {vm.L.n258}
            </h1>
            {vm.explications ? (
              <div style={{ fontSize: "14px", lineHeight: "1.65", color: "rgba(255,255,255,0.76)", maxWidth: "640px" }}>{vm.L.n259}</div>
            ) : null}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(268px,1fr))", gap: "16px" }}>
            {liste(vm.gestes).map((ge, i_ge) => (
              <Fragment key={i_ge}>
                <div className="pl-h17" onClick={ge.aller} role="button" tabIndex={ge.aller ? 0 : -1} aria-disabled={ge.aller ? undefined : true} onKeyDown={clavier} style={sx({ position: "relative", padding: "24px 22px", background: "#100A20", border: "1px solid rgba(255,255,255,0.10)", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)", cursor: `${ge.curseur ?? ""}`, opacity: `${ge.opacite ?? ""}`, display: "flex", flexDirection: "column", gap: "12px" })}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "12px" }}>
                    <div style={{ fontSize: "15px", fontWeight: "800", letterSpacing: "-0.2px" }}>{ge.titre}</div>
                    <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", color: "#00D9FF", whiteSpace: "nowrap" }}>
                      {ge.duree}
                    </div>
                  </div>
                  <div style={{ fontSize: "13px", lineHeight: "1.6", color: "rgba(255,255,255,0.72)" }}>{ge.texte}</div>
                  <div style={{ marginTop: "auto", fontSize: "11.5px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase", color: "#00D9FF" }}>
                    {ge.cta}{" →"}
                  </div>
                </div>
              </Fragment>
            ))}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "16px", flexWrap: "wrap" }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: "11px" }}>
                <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", color: "rgba(0,217,255,0.8)" }}>01</span>
                <span style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)" }}>
                  {vm.L.n260}
                </span>
              </div>
              <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11.5px", color: "#00D9FF" }}>{vm.compteurAmorce}</div>
            </div>
            <div style={{ border: "1px solid rgba(255,255,255,0.10)", background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)" }}>
              {liste(vm.jalonsAmorce).map((ja, i_ja) => (
                <Fragment key={i_ja}>
                  <div className="pl-h18" onClick={ja.aller} role="button" tabIndex={ja.aller ? 0 : -1} aria-disabled={ja.aller ? undefined : true} onKeyDown={clavier} style={sx({ display: "grid", gridTemplateColumns: "26px minmax(0,1fr) 90px", gap: "16px", alignItems: "center", padding: "15px 20px", borderBottom: "1px solid rgba(255,255,255,0.05)", cursor: `${ja.curseur ?? ""}`, opacity: `${ja.opacite ?? ""}` })}>
                    <span style={sx({ width: "20px", height: "20px", border: `1px solid ${ja.couleur ?? ""}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px", fontWeight: "800", color: `${ja.couleur ?? ""}` })}>
                      {ja.marque}
                    </span>
                    <div style={{ minWidth: "0" }}>
                      <div style={sx({ fontSize: "13.5px", fontWeight: "600", color: `${ja.texte ?? ""}` })}>{ja.nom}</div>
                      <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.5)", marginTop: "3px" }}>{ja.detail}</div>
                      {ja.droitVisible ? (
                        <div data-droit-jalon="1" style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", letterSpacing: "0.6px", textTransform: "uppercase", color: "#F59E0B", marginTop: "5px" }}>
                          {ja.droitTexte}
                        </div>
                      ) : null}
                    </div>
                    <div style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", letterSpacing: "1px", textTransform: "uppercase", textAlign: "right", color: `${ja.couleur ?? ""}` })}>
                      {ja.etat}
                    </div>
                  </div>
                </Fragment>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
