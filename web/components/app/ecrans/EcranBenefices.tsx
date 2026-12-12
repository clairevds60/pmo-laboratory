// Généré par outils/convertir-maquette.mjs depuis la maquette « PMO Lab App v7 » — section « BÉNÉFICES ».
// Pour changer l'écran : modifier la maquette puis relancer la conversion (voir CLAUDE.md).

import { Fragment } from "react";
import { type Vals, liste, sx } from "../outils";

export default function EcranBenefices({ vm }: { vm: Vals }) {
  return (
    <>
      {vm.voirBenefices ? (
        <div id="section-benefices" style={{ padding: "24px 26px 40px", display: "flex", flexDirection: "column", gap: "22px", animation: "app-in .35s cubic-bezier(.4,0,.2,1) both" }}>
          {vm.sepEconomie ? (
            <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
              <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", letterSpacing: "2px", textTransform: "uppercase", color: "rgba(255,255,255,0.45)", flex: "none" }}>
                {vm.sepBenefices}
              </span>
              <span style={{ flex: "1", height: "1px", background: "rgba(255,255,255,0.10)" }} />
            </div>
          ) : null}
          <div style={{ display: "flex", gap: "26px", flexWrap: "wrap" }}>
            {liste(vm.beneficesKpis).map((bk, i_bk) => (
              <Fragment key={i_bk}>
                <div style={sx({ borderTop: `2px solid ${bk.filet ?? ""}`, paddingTop: "12px", minWidth: "130px" })}>
                  <div style={sx({ fontSize: "22px", fontWeight: "800", fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum','ss01'", letterSpacing: "-0.02em", color: `${bk.couleur ?? ""}` })}>
                    {bk.valeur}
                  </div>
                  <div style={{ fontSize: "10.5px", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)", marginTop: "4px" }}>
                    {bk.libelle}
                  </div>
                  {vm.sources ? (
                    <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", lineHeight: "1.4", color: "rgba(0,217,255,0.75)", marginTop: "7px", maxWidth: "180px" }}>
                      {bk.source}
                    </div>
                  ) : null}
                </div>
              </Fragment>
            ))}
          </div>
          <div style={{ border: "1px solid rgba(245,158,11,0.5)", background: "rgba(245,158,11,0.08)", padding: "20px 22px", display: "flex", flexDirection: "column", gap: "8px" }}>
            <div style={{ fontSize: "14px", fontWeight: "800" }}>{vm.L.n154}</div>
            {vm.explications ? (
              <div style={{ fontSize: "13px", lineHeight: "1.6", color: "rgba(255,255,255,0.84)", maxWidth: "780px" }}>{vm.L.n155}</div>
            ) : null}
          </div>
          <div style={{ border: "1px solid rgba(255,255,255,0.10)", background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)", overflowX: "auto" }}>
            <div style={{ minWidth: "1180px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 196px 96px 96px 76px 120px 96px", gap: "0 12px", padding: "12px 20px", borderBottom: "1px solid rgba(255,255,255,0.1)", background: "#0D0719", fontSize: "10px", fontWeight: "700", letterSpacing: "0.8px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)", whiteSpace: "nowrap", position: "sticky", top: "0", zIndex: "2" }}>
                <div>{vm.L.n62}</div>
                <div>{vm.L.n156}</div>
                <div style={{ textAlign: "right" }}>{vm.L.n157}</div>
                <div style={{ textAlign: "right" }}>{vm.L.n158}</div>
                <div style={{ textAlign: "right" }}>{vm.L.n159}</div>
                <div>{vm.L.n160}</div>
                <div style={{ textAlign: "right" }}>{vm.L.n23}</div>
              </div>
              {liste(vm.benefices).map((bf, i_bf) => (
                <Fragment key={i_bf}>
                  <div style={sx({ display: "grid", gridTemplateColumns: "minmax(0,1fr) 196px 96px 96px 76px 120px 96px", gap: "0 12px", padding: "12px 20px", borderBottom: "1px solid rgba(255,255,255,0.05)", alignItems: "center", opacity: `${bf.opacite ?? ""}` })}>
                    <div style={{ minWidth: "0" }}>
                      <div style={{ fontSize: "13.5px", fontWeight: "600", lineHeight: "1.3" }}>{bf.nom}</div>
                      {bf.sorti ? (
                        <div style={{ fontSize: "10.5px", color: "rgba(255,255,255,0.6)", marginTop: "3px" }}>{vm.L.xec2}</div>
                      ) : null}
                      <div style={{ height: "5px", background: "rgba(255,255,255,0.09)", marginTop: "7px", position: "relative", overflow: "hidden" }}>
                        <div style={sx({ position: "absolute", left: "0", top: "0", bottom: "0", width: `${bf.barre ?? ""}`, background: `${bf.barreCouleur ?? ""}`, boxShadow: `0 0 8px ${bf.barreCouleur ?? ""}` })} />
                      </div>
                    </div>
                    <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.72)", minWidth: "0" }}>{bf.indicateur}</div>
                    <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "12px", textAlign: "right", color: "rgba(255,255,255,0.78)" }}>
                      {bf.attendu}
                    </div>
                    <div style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "12px", textAlign: "right", color: `${bf.constateCouleur ?? ""}` })}>
                      {bf.constate}
                    </div>
                    <div style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "12px", textAlign: "right", fontWeight: "600", color: `${bf.ecartCouleur ?? ""}` })}>
                      {bf.ecart}
                    </div>
                    <div style={{ fontSize: "11.5px", color: "rgba(255,255,255,0.66)" }}>{bf.echeance}{" · "}{bf.owner}</div>
                    <div style={{ textAlign: "right" }}>
                      <span style={sx({ display: "inline-block", padding: "4px 9px", fontSize: "10px", fontWeight: "700", letterSpacing: "0.5px", textTransform: "uppercase", whiteSpace: "nowrap", color: `${bf.etatCouleur ?? ""}`, border: `1px solid ${bf.etatCouleur ?? ""}` })}>
                        {bf.etat}
                      </span>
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
