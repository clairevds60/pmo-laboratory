// Généré par outils/convertir-maquette.mjs depuis la maquette « PMO Lab App v7 » — section « FEUILLE DE ROUTE ».
// Pour changer l'écran : modifier la maquette puis relancer la conversion (voir CLAUDE.md).

import { Fragment } from "react";
import { type Vals, clavier, liste, sx } from "../outils";

export default function EcranFeuilleDeRoute({ vm }: { vm: Vals }) {
  return (
    <>
      {vm.voirRoute ? (
        <div style={{ padding: "24px 26px 40px", display: "flex", flexDirection: "column", gap: "20px", animation: "app-in .35s cubic-bezier(.4,0,.2,1) both" }}>
          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", gap: "20px", flexWrap: "wrap", fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px" }}>
              <span style={{ display: "flex", alignItems: "center", gap: "8px", color: "#FFFFFF" }}>
                <span style={{ width: "18px", height: "10px", background: "#00D9FF", boxShadow: "0 0 8px #00D9FF", display: "block" }} />
                {vm.L.n205}
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: "8px", color: "rgba(255,255,255,0.7)" }}>
                <span style={{ width: "18px", height: "5px", background: "rgba(255,255,255,0.3)", display: "block" }} />
                {vm.L.n206}
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: "8px", color: "rgba(255,255,255,0.7)" }}>
                <span style={{ width: "9px", height: "9px", background: "#FFFFFF", transform: "rotate(45deg)", display: "block" }} />
                {vm.L.n207}
              </span>
            </div>
            <span onClick={vm.basculerDecalage} role="button" tabIndex={vm.basculerDecalage ? 0 : -1} aria-disabled={vm.basculerDecalage ? undefined : true} onKeyDown={clavier} style={sx({ padding: "10px 18px", border: `1px solid ${vm.bordDecalage ?? ""}`, background: `${vm.fondDecalage ?? ""}`, fontSize: "11.5px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase", color: "#FFFFFF", cursor: "pointer", whiteSpace: "nowrap" })}>
              {vm.libelleDecalage}
            </span>
          </div>
          {vm.decale ? (
            <div style={{ border: "1px solid #F59E0B", background: "rgba(245,158,11,0.08)", padding: "18px 20px", display: "flex", flexDirection: "column", gap: "10px" }}>
              <div style={{ fontSize: "14px", fontWeight: "800" }}>{vm.L.n208}</div>
              <div style={{ fontSize: "13px", lineHeight: "1.6", color: "rgba(255,255,255,0.84)" }}>{vm.texteDecalage}</div>
            </div>
          ) : null}
          <div style={{ border: "1px solid rgba(255,255,255,0.10)", background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)", overflowX: "auto" }}>
            <div style={{ minWidth: "900px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "200px minmax(0,1fr)", gap: "0 16px", padding: "12px 20px", borderBottom: "1px solid rgba(255,255,255,0.1)", background: "#0D0719" }}>
                <div style={{ fontSize: "10px", fontWeight: "700", letterSpacing: "0.8px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)", whiteSpace: "nowrap" }}>
                  {vm.L.n62}
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(12, 1fr)", fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", color: "rgba(255,255,255,0.5)" }}>
                  <div>{vm.L.n87}</div>
                  <div>{vm.L.n210}</div>
                  <div>{vm.L.n211}</div>
                  <div>{vm.L.n212}</div>
                  <div>{vm.L.n213}</div>
                  <div>{vm.L.n214}</div>
                  <div>{vm.L.n88}</div>
                  <div>{vm.L.n215}</div>
                  <div>{vm.L.n216}</div>
                  <div>{vm.L.n217}</div>
                  <div>{vm.L.n218}</div>
                  <div>{vm.L.n89}</div>
                </div>
              </div>
              {liste(vm.route).map((r, i_r) => (
                <Fragment key={i_r}>
                  <div className="pl-h12" onClick={r.ouvrir} title="Ouvrir la fiche projet" role="button" tabIndex={r.ouvrir ? 0 : -1} aria-disabled={r.ouvrir ? undefined : true} onKeyDown={clavier} style={sx({ display: "grid", gridTemplateColumns: "200px minmax(0,1fr)", gap: "0 16px", padding: "13px 20px", borderBottom: "1px solid rgba(255,255,255,0.05)", alignItems: "center", cursor: "pointer", opacity: `${r.opacite ?? ""}` })}>
                    <div style={{ minWidth: "0" }}>
                      <div style={{ fontSize: "13px", fontWeight: "600", lineHeight: "1.3", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                        {r.nom}
                      </div>
                      <div style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", color: `${r.derCouleur ?? ""}`, marginTop: "3px" })}>
                        {r.derive}
                      </div>
                      <div style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", color: `${r.cpCouleur ?? ""}`, marginTop: "2px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" })}>
                        {r.cp}
                      </div>
                    </div>
                    <div style={{ position: "relative", height: "30px", background: "repeating-linear-gradient(90deg, rgba(255,255,255,0.05) 0 1px, transparent 1px 8.333%)" }}>
                      <div style={sx({ position: "absolute", left: `${r.baseLeft ?? ""}`, width: `${r.baseWidth ?? ""}`, top: "19px", height: "5px", background: "rgba(255,255,255,0.3)" })} />
                      <div style={sx({ position: "absolute", left: `${r.left ?? ""}`, width: `${r.width ?? ""}`, top: "4px", height: "12px", background: `${r.couleur ?? ""}`, boxShadow: `0 0 10px ${r.couleur ?? ""}` })} />
                      {r.aJalon ? (
                        <div style={sx({ position: "absolute", left: `${r.jalon ?? ""}`, top: "5px", width: "10px", height: "10px", marginLeft: "-5px", background: "#FFFFFF", transform: "rotate(45deg)" })} />
                      ) : null}
                      <div style={{ position: "absolute", left: "69.5%", top: "-2px", bottom: "-2px", width: "1px", background: "rgba(0,217,255,0.6)", boxShadow: "0 0 8px #00D9FF" }} />
                    </div>
                  </div>
                </Fragment>
              ))}
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", color: "rgba(255,255,255,0.55)" }}>{vm.L.n219}</div>
            {vm.sources ? (
              <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", lineHeight: "1.45", color: "rgba(0,217,255,0.75)" }}>
                {vm.L.n220}
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </>
  );
}
