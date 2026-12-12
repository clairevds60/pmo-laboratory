// Généré par outils/convertir-maquette.mjs depuis la maquette « PMO Lab App v7 » — section « MA JOURNÉE ».
// Pour changer l'écran : modifier la maquette puis relancer la conversion (voir CLAUDE.md).

import { Fragment } from "react";
import { type Vals, clavier, liste, sx } from "../outils";

export default function EcranJournee({ vm }: { vm: Vals }) {
  return (
    <>
      {vm.voirJournee ? (
        <div style={{ padding: "28px 26px 40px", display: "flex", flexDirection: "column", gap: "26px", animation: "app-in .35s cubic-bezier(.4,0,.2,1) both" }}>
          {vm.sepPilotage ? (
            <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
              <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", letterSpacing: "2px", textTransform: "uppercase", color: "rgba(255,255,255,0.45)", flex: "none" }}>
                {vm.sepJournee}
              </span>
              <span style={{ flex: "1", height: "1px", background: "rgba(255,255,255,0.10)" }} />
            </div>
          ) : null}
          <div style={{ display: "flex", flexDirection: "column", gap: "12px", maxWidth: "760px" }}>
            <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11.5px", letterSpacing: "1.5px", textTransform: "uppercase", color: "#00D9FF" }}>
              {vm.L.n13}
            </div>
            <h1 style={{ margin: "0", fontSize: "clamp(24px,3.2vw,34px)", lineHeight: "1.12", fontWeight: "800", letterSpacing: "-0.4px", textWrap: "balance" }}>
              {vm.resumeJournee}
            </h1>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px,1fr))", gap: "16px" }}>
            {liste(vm.actions).map((ac, i_ac) => (
              <Fragment key={i_ac}>
                <div className="pl-hf pl-ag" onClick={ac.aller} role="button" tabIndex={ac.aller ? 0 : -1} aria-disabled={ac.aller ? undefined : true} onKeyDown={clavier} style={sx({ position: "relative", padding: "26px 24px", background: "#100A20", border: "1px solid rgba(255,255,255,0.10)", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)", borderLeft: `3px solid ${ac.couleur ?? ""}`, cursor: "pointer", display: "flex", flexDirection: "column", gap: "12px", opacity: `${ac.opacite ?? ""}` })}>
                  {ac.prioritaire ? (
                    <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9px", letterSpacing: "1.8px", textTransform: "uppercase", color: "#00D9FF" }}>
                      {ac.marqueStation}
                    </div>
                  ) : null}
                  <div style={{ display: "flex", alignItems: "baseline", gap: "12px" }}>
                    <span style={sx({ fontSize: "34px", fontWeight: "800", lineHeight: "1", fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum','ss01'", letterSpacing: "-0.02em", color: `${ac.couleur ?? ""}` })}>
                      {ac.nb}
                    </span>
                    <span style={{ fontSize: "12.5px", fontWeight: "700", letterSpacing: "1.2px", textTransform: "uppercase", color: "#FFFFFF" }}>
                      {ac.libelle}
                    </span>
                  </div>
                  <div style={{ fontSize: "13.5px", lineHeight: "1.6", color: "rgba(255,255,255,0.76)" }}>{ac.texte}</div>
                  {vm.sources ? (
                    <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", lineHeight: "1.45", color: "rgba(0,217,255,0.75)" }}>
                      {ac.source}
                    </div>
                  ) : null}
                  {ac.empecheVisible ? (
                    <div style={{ marginTop: "auto", borderLeft: "3px solid #F59E0B", background: "rgba(245,158,11,0.08)", padding: "9px 12px", fontSize: "12px", lineHeight: "1.5", color: "rgba(255,255,255,0.84)" }}>
                      {ac.empeche}
                    </div>
                  ) : null}
                  {ac.gestesVisibles ? (
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "auto", paddingTop: "4px" }}>
                      {liste(ac.gestes).map((ge, i_ge) => (
                        <Fragment key={i_ge}>
                          <span className="pl-he" onClick={ge.faire} role="button" tabIndex={ge.faire ? 0 : -1} aria-disabled={ge.faire ? undefined : true} onKeyDown={clavier} style={sx({ padding: "9px 14px", border: `1px solid ${ge.bord ?? ""}`, background: `${ge.fond ?? ""}`, fontSize: "11px", fontWeight: "700", letterSpacing: "0.8px", textTransform: "uppercase", color: "#FFFFFF", cursor: "pointer" })}>
                            {ge.nom}
                          </span>
                        </Fragment>
                      ))}
                    </div>
                  ) : null}
                  {ac.traceVisible ? (
                    <div style={{ marginTop: "auto", fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", letterSpacing: "1px", textTransform: "uppercase", color: "#10B981" }}>
                      {ac.traceFaite}
                    </div>
                  ) : null}
                  <div style={{ fontSize: "11.5px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase", color: "rgba(0,217,255,0.72)" }}>
                    {ac.cta}{" →"}
                  </div>
                </div>
              </Fragment>
            ))}
          </div>
          {vm.aucuneAction ? (
            <div style={{ border: "1px solid #10B981", background: "rgba(16,185,129,0.08)", padding: "32px 26px", display: "flex", flexDirection: "column", gap: "12px", alignItems: "flex-start" }}>
              <div style={{ fontSize: "17px", fontWeight: "800" }}>{vm.L.n14}</div>
              {vm.explications ? (
                <div style={{ fontSize: "13.5px", lineHeight: "1.6", color: "rgba(255,255,255,0.82)", maxWidth: "520px" }}>{vm.L.n15}</div>
              ) : null}
            </div>
          ) : null}
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", color: "rgba(0,217,255,0.8)" }}>01</span>
              <span style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)", whiteSpace: "nowrap" }}>
                {vm.L.n16}
              </span>
              <span style={{ position: "relative", flex: "1", height: "2px", background: "linear-gradient(90deg, rgba(0,217,255,0.55), rgba(0,217,255,0.06) 62%, transparent)", boxShadow: "0 0 6px rgba(0,217,255,0.35)" }}>
                <span style={{ position: "absolute", left: "8%", top: "0", width: "16px", height: "1px", background: "#FFFFFF" }} />
              </span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(168px,1fr))", gap: "12px" }}>
              {liste(vm.changements).map((ch, i_ch) => (
                <Fragment key={i_ch}>
                  <div style={{ padding: "18px 16px", background: "#100A20", border: "1px solid rgba(255,255,255,0.10)", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)", display: "flex", flexDirection: "column", gap: "7px" }}>
                    <div style={{ display: "flex", alignItems: "baseline", gap: "8px" }}>
                      <span style={sx({ fontSize: "20px", fontWeight: "800", fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum','ss01'", letterSpacing: "-0.02em", color: `${ch.couleur ?? ""}` })}>
                        {ch.valeur}
                      </span>
                      <span style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "12px", color: `${ch.couleur ?? ""}` })}>
                        {ch.signe}
                      </span>
                    </div>
                    <div style={{ fontSize: "11px", lineHeight: "1.45", color: "rgba(255,255,255,0.66)" }}>{ch.quoi}</div>
                    <div style={{ display: "flex", alignItems: "flex-end", gap: "3px", height: "16px", marginTop: "2px" }}>
                      {liste(ch.barres).map((ba, i_ba) => (
                        <Fragment key={i_ba}>
                          <span style={sx({ flex: "1", height: `${ba.h ?? ""}`, background: `${ba.c ?? ""}` })} />
                        </Fragment>
                      ))}
                    </div>
                  </div>
                </Fragment>
              ))}
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", color: "rgba(0,217,255,0.8)" }}>02</span>
              <span style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)", whiteSpace: "nowrap" }}>
                {vm.L.n17}
              </span>
              <span style={{ position: "relative", flex: "1", height: "2px", background: "linear-gradient(90deg, rgba(0,217,255,0.55), rgba(0,217,255,0.06) 62%, transparent)", boxShadow: "0 0 6px rgba(0,217,255,0.35)" }}>
                <span style={{ position: "absolute", left: "8%", top: "0", width: "16px", height: "1px", background: "#FFFFFF" }} />
              </span>
            </div>
            <div style={{ border: "1px solid rgba(255,255,255,0.10)", background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)" }}>
              {liste(vm.echeances).map((ec, i_ec) => (
                <Fragment key={i_ec}>
                  <div style={{ display: "grid", gridTemplateColumns: "64px 3px minmax(0,1fr)", gap: "16px", alignItems: "center", padding: "14px 20px", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                    <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "12.5px", fontWeight: "600", color: "rgba(255,255,255,0.8)" }}>
                      {ec.date}
                    </div>
                    <div style={sx({ height: "22px", background: `${ec.couleur ?? ""}`, boxShadow: `0 0 8px ${ec.couleur ?? ""}` })} />
                    <div style={{ fontSize: "13.5px", color: "rgba(255,255,255,0.84)", minWidth: "0" }}>{ec.nom}</div>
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
