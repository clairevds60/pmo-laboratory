// Généré par outils/convertir-maquette.mjs depuis la maquette « PMO Lab App v7 » — section « VALEUR ACQUISE ».
// Pour changer l'écran : modifier la maquette puis relancer la conversion (voir CLAUDE.md).

import { Fragment } from "react";
import { type Vals, liste, sx } from "../outils";

export default function EcranValeurAcquise({ vm }: { vm: Vals }) {
  return (
    <>
      {vm.voirEvm ? (
        <div style={{ padding: "24px 26px 40px", display: "flex", flexDirection: "column", gap: "20px", animation: "app-in .35s cubic-bezier(.4,0,.2,1) both" }}>
          {vm.sepEconomie ? (
            <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
              <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", letterSpacing: "2px", textTransform: "uppercase", color: "rgba(255,255,255,0.45)", flex: "none" }}>
                {vm.sepEvm}
              </span>
              <span style={{ flex: "1", height: "1px", background: "rgba(255,255,255,0.10)" }} />
            </div>
          ) : null}
          <div style={{ display: "flex", gap: "26px", flexWrap: "wrap" }}>
            {liste(vm.evmKpis).map((e, i_e) => (
              <Fragment key={i_e}>
                <div style={sx({ borderTop: `2px solid ${e.filet ?? ""}`, paddingTop: "12px", minWidth: "120px" })}>
                  <div style={sx({ fontSize: "22px", fontWeight: "800", fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum','ss01'", letterSpacing: "-0.02em", color: `${e.couleur ?? ""}` })}>
                    {e.valeur}
                  </div>
                  <div style={{ fontSize: "10.5px", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)", marginTop: "4px" }}>
                    {e.libelle}
                  </div>
                  {vm.sources ? (
                    <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", lineHeight: "1.4", color: "rgba(0,217,255,0.75)", marginTop: "7px", maxWidth: "190px" }}>
                      {e.source}
                    </div>
                  ) : null}
                </div>
              </Fragment>
            ))}
          </div>
          <div style={{ border: "1px solid rgba(255,255,255,0.10)", background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)", overflowX: "auto" }}>
            <div style={{ minWidth: "1120px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 64px 64px 64px 56px 56px 64px 68px 58px 148px", gap: "0 12px", padding: "12px 20px", borderBottom: "1px solid rgba(255,255,255,0.1)", background: "#0D0719", fontSize: "10px", fontWeight: "700", letterSpacing: "0.8px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)", whiteSpace: "nowrap", position: "sticky", top: "0", zIndex: "2" }}>
                <div>{vm.L.n62}</div>
                <div style={{ textAlign: "right" }}>{vm.L.n227}</div>
                <div style={{ textAlign: "right" }}>{vm.L.n228}</div>
                <div style={{ textAlign: "right" }}>{vm.L.n229}</div>
                <div style={{ textAlign: "right" }}>{vm.L.n230}</div>
                <div style={{ textAlign: "right" }}>{vm.L.n231}</div>
                <div style={{ textAlign: "right" }}>{vm.L.n232}</div>
                <div style={{ textAlign: "right" }}>{vm.L.n233}</div>
                <div style={{ textAlign: "right" }}>{vm.L.n234}</div>
                <div style={{ textAlign: "right" }}>{vm.L.n235}</div>
              </div>
              {liste(vm.evm).map((v, i_v) => (
                <Fragment key={i_v}>
                  <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 64px 64px 64px 56px 56px 64px 68px 58px 148px", gap: "0 12px", padding: "12px 20px", borderBottom: "1px solid rgba(255,255,255,0.05)", alignItems: "center" }}>
                    <div style={{ fontSize: "13.5px", fontWeight: "600", lineHeight: "1.3", minWidth: "0" }}>{v.nom}</div>
                    <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "12px", textAlign: "right", color: "rgba(255,255,255,0.72)" }}>
                      {v.pv}
                    </div>
                    <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "12px", textAlign: "right", color: "rgba(255,255,255,0.72)" }}>
                      {v.ev}
                    </div>
                    <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "12px", textAlign: "right", color: "rgba(255,255,255,0.72)" }}>
                      {v.ac}
                    </div>
                    <div style={sx({ fontSize: "13px", fontWeight: "800", textAlign: "right", fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum','ss01'", letterSpacing: "-0.02em", color: `${v.spiCouleur ?? ""}` })}>
                      {v.spi}
                    </div>
                    <div style={sx({ fontSize: "13px", fontWeight: "800", textAlign: "right", fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum','ss01'", letterSpacing: "-0.02em", color: `${v.cpiCouleur ?? ""}` })}>
                      {v.cpi}
                    </div>
                    <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "12px", textAlign: "right", color: "rgba(255,255,255,0.86)" }}>
                      {v.eac}
                    </div>
                    <div style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "12px", textAlign: "right", color: `${v.vacCouleur ?? ""}` })}>
                      {v.vac}
                    </div>
                    <div style={sx({ fontSize: "13px", fontWeight: "800", textAlign: "right", fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum','ss01'", letterSpacing: "-0.02em", color: `${v.tcpiCouleur ?? ""}` })}>
                      {v.tcpi}
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <span style={sx({ display: "inline-block", padding: "4px 9px", fontSize: "10px", fontWeight: "700", letterSpacing: "0.5px", textTransform: "uppercase", whiteSpace: "nowrap", color: `${v.decCouleur ?? ""}`, border: `1px solid ${v.decBord ?? ""}` })}>
                        {v.decision}
                      </span>
                    </div>
                  </div>
                </Fragment>
              ))}
            </div>
          </div>
          {vm.explications ? (
            <div style={{ fontSize: "12.5px", lineHeight: "1.6", color: "rgba(255,255,255,0.62)", maxWidth: "800px" }}>
              {"SPI = acquis ÷ prévu · CPI = acquis ÷ réel · EAC = budget ÷ CPI (coût final si rien ne change) · VAC = budget − EAC · TCPI = travail restant ÷ argent restant. Au-delà de 1,10, le TCPI dit que l'objectif n'est plus atteignable : la décision n'est plus « faire un effort » mais « re-baseliner ». Attention au SPI en fin de projet : il remonte mécaniquement vers 1,00 même sur un projet en retard — c'est la date de jalon qui tranche, pas l'indice."}
            </div>
          ) : null}
        </div>
      ) : null}
    </>
  );
}
