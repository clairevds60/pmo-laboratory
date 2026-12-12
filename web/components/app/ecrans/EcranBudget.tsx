// Généré par outils/convertir-maquette.mjs depuis la maquette « PMO Lab App v7 » — section « BUDGET · CAPEX / OPEX ».
// Pour changer l'écran : modifier la maquette puis relancer la conversion (voir CLAUDE.md).

import { Fragment } from "react";
import { type Vals, clavier, liste, sx } from "../outils";

export default function EcranBudget({ vm }: { vm: Vals }) {
  return (
    <>
      {vm.voirBudget ? (
        <div id="section-budget" style={{ padding: "28px 26px 40px", display: "flex", flexDirection: "column", gap: "24px", animation: "app-in .35s cubic-bezier(.4,0,.2,1) both" }}>
          {vm.sepEconomie ? (
            <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
              <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", letterSpacing: "2px", textTransform: "uppercase", color: "rgba(255,255,255,0.45)", flex: "none" }}>
                {vm.sepBudget}
              </span>
              <span style={{ flex: "1", height: "1px", background: "rgba(255,255,255,0.10)" }} />
            </div>
          ) : null}
          <div style={{ display: "flex", flexDirection: "column", gap: "12px", maxWidth: "800px" }}>
            <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", letterSpacing: "2px", textTransform: "uppercase", color: "#00D9FF" }}>
              {vm.L.n236}
            </div>
            <h1 style={{ margin: "0", fontSize: "clamp(22px,2.9vw,31px)", lineHeight: "1.16", fontWeight: "800", letterSpacing: "-0.3px", textWrap: "balance" }}>
              {vm.L.n237}
            </h1>
            {vm.explications ? (
              <div style={{ fontSize: "13.5px", lineHeight: "1.65", color: "rgba(255,255,255,0.74)" }}>{vm.L.n238}</div>
            ) : null}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(232px,1fr))", gap: "2px", background: "#1A1230" }}>
            {liste(vm.budgetKpis).map((bk, i_bk) => (
              <Fragment key={i_bk}>
                <div style={{ padding: "22px 20px", background: "#100A20", display: "flex", flexDirection: "column", gap: "10px" }}>
                  <div style={{ display: "flex", alignItems: "baseline", gap: "10px", flexWrap: "wrap" }}>
                    <span style={{ fontSize: "27px", fontWeight: "800", lineHeight: "1", fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum','ss01'", letterSpacing: "-0.02em", color: "#FFFFFF" }}>
                      {bk.valeur}
                    </span>
                    <span style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "12px", fontWeight: "600", color: `${bk.couleur ?? ""}` })}>
                      {bk.ecart}
                    </span>
                  </div>
                  <div style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.4px", textTransform: "uppercase", color: "rgba(255,255,255,0.66)" }}>
                    {bk.libelle}
                  </div>
                  <div style={{ height: "4px", background: "rgba(255,255,255,0.09)" }}>
                    <div style={sx({ height: "4px", width: `${bk.barre ?? ""}`, background: `${bk.couleur ?? ""}`, boxShadow: `0 0 10px ${bk.couleur ?? ""}` })} />
                  </div>
                  <div style={{ fontSize: "11px", lineHeight: "1.45", color: "rgba(255,255,255,0.55)" }}>{bk.cible}</div>
                  {vm.sources ? (
                    <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", lineHeight: "1.45", color: "rgba(0,217,255,0.75)" }}>
                      {bk.source}
                    </div>
                  ) : null}
                </div>
              </Fragment>
            ))}
          </div>
          <div style={sx({ border: `1px solid ${vm.bordBudget ?? ""}`, background: `${vm.fondBudget ?? ""}`, padding: "24px", display: "flex", flexDirection: "column", gap: "10px", maxWidth: "900px" })}>
            <div style={{ fontSize: "16px", fontWeight: "800" }}>{vm.titreBudget}</div>
            <div style={{ fontSize: "13.5px", lineHeight: "1.7", color: "rgba(255,255,255,0.86)" }}>{vm.verdictBudget}</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", color: "rgba(0,217,255,0.8)" }}>01</span>
              <span style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)", whiteSpace: "nowrap" }}>
                {vm.L.n239}
              </span>
              <span style={{ position: "relative", flex: "1", height: "2px", background: "linear-gradient(90deg, rgba(0,217,255,0.55), rgba(0,217,255,0.06) 62%, transparent)", boxShadow: "0 0 6px rgba(0,217,255,0.35)" }}>
                <span style={{ position: "absolute", left: "8%", top: "0", width: "16px", height: "1px", background: "#FFFFFF" }} />
              </span>
            </div>
            <div style={{ border: "1px solid rgba(255,255,255,0.10)", background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)", overflowX: "auto" }}>
              <div style={{ minWidth: "1080px" }}>
                <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 88px 88px 106px 88px 80px 96px 84px", gap: "0 12px", padding: "12px 20px", borderBottom: "1px solid rgba(255,255,255,0.1)", background: "#0D0719", fontSize: "10px", fontWeight: "700", letterSpacing: "0.8px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)", whiteSpace: "nowrap", position: "sticky", top: "0", zIndex: "2" }}>
                  <div>{vm.L.n62}</div>
                  <div style={{ textAlign: "right" }}>{vm.L.n240}</div>
                  <div style={{ textAlign: "right" }}>{vm.L.n241}</div>
                  <div style={{ textAlign: "center" }}>{vm.L.n242}</div>
                  <div style={{ textAlign: "right" }}>{vm.L.n243}</div>
                  <div style={{ textAlign: "right" }}>{vm.L.n244}</div>
                  <div style={{ textAlign: "right" }}>{vm.L.n245}</div>
                  <div style={{ textAlign: "right" }}>{vm.L.n246}</div>
                </div>
                {liste(vm.budgetLignes).map((bl, i_bl) => (
                  <Fragment key={i_bl}>
                    <div className="pl-h18" onClick={bl.ouvrir} role="button" tabIndex={bl.ouvrir ? 0 : -1} aria-disabled={bl.ouvrir ? undefined : true} onKeyDown={clavier} style={sx({ display: "grid", gridTemplateColumns: "minmax(0,1fr) 88px 88px 106px 88px 80px 96px 84px", gap: "0 12px", padding: "13px 20px", borderBottom: "1px solid rgba(255,255,255,0.05)", alignItems: "center", cursor: "pointer", opacity: `${bl.opacite ?? ""}`, transition: "background .14s linear, box-shadow .14s linear" })}>
                      <div style={{ minWidth: "0" }}>
                        <div style={{ fontSize: "13px", fontWeight: "600", lineHeight: "1.3" }}>{bl.nom}</div>
                        <div style={{ fontSize: "10.5px", color: "rgba(255,255,255,0.48)", marginTop: "3px" }}>{bl.nature}</div>
                      </div>
                      <div style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "12px", textAlign: "right", color: `${bl.capexCouleur ?? ""}` })}>
                        {bl.capex}
                      </div>
                      <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "12px", textAlign: "right", color: "rgba(255,255,255,0.82)" }}>
                        {bl.opex}
                      </div>
                      <div style={{ display: "flex", height: "8px", gap: "1px" }}>
                        <div style={sx({ width: `${bl.partCapex ?? ""}`, background: "#00D9FF" })} />
                        <div style={sx({ width: `${bl.partOpex ?? ""}`, background: "#6B46C1" })} />
                      </div>
                      <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "12px", textAlign: "right", color: "rgba(255,255,255,0.7)" }}>
                        {bl.conso}
                      </div>
                      <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "12px", textAlign: "right", color: "rgba(255,255,255,0.6)" }}>
                        {bl.raf}
                      </div>
                      <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "12px", textAlign: "right", color: "#FFFFFF" }}>
                        {bl.atterrissage}
                      </div>
                      <div style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "12px", textAlign: "right", color: `${bl.deriveCouleur ?? ""}` })}>
                        {bl.derive}
                      </div>
                    </div>
                  </Fragment>
                ))}
              </div>
            </div>
            <div style={{ display: "flex", gap: "20px", flexWrap: "wrap", fontSize: "11px", color: "rgba(255,255,255,0.6)" }}>
              <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{ width: "14px", height: "8px", background: "#00D9FF" }} />
                {vm.L.n247}
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{ width: "14px", height: "8px", background: "#6B46C1" }} />
                {vm.L.n248}
              </span>
              <span>{vm.L.n249}</span>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "16px", flexWrap: "wrap" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", color: "rgba(0,217,255,0.8)" }}>02</span>
                <span style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)" }}>
                  {vm.L.d1}
                </span>
              </div>
              <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11.5px", color: "#00D9FF" }}>
                {vm.L.d2}{" "}{vm.totalCapexL}{" · "}{vm.L.d3}{" "}{vm.amortiAnnuel}
              </div>
            </div>
            <div style={{ border: "1px solid rgba(0,217,255,0.28)", background: "#100A20", overflowX: "auto" }}>
              <div style={{ minWidth: "900px" }}>
                <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 86px 54px 78px 82px", gap: "0 14px", padding: "12px 20px", borderBottom: "1px solid rgba(0,217,255,0.28)", background: "#0D0719", fontSize: "10px", fontWeight: "700", letterSpacing: "0.8px", textTransform: "uppercase", color: "#00D9FF", whiteSpace: "nowrap" }}>
                  <div>{vm.L.d4}</div>
                  <div style={{ textAlign: "right" }}>{vm.L.d5}</div>
                  <div style={{ textAlign: "right" }}>{vm.L.d6}</div>
                  <div style={{ textAlign: "right" }}>{vm.L.d7}</div>
                  <div style={{ textAlign: "right" }}>{vm.L.d8}</div>
                </div>
                {liste(vm.detailCapex).map((dc, i_dc) => (
                  <Fragment key={i_dc}>
                    <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 86px 54px 78px 82px", gap: "0 14px", padding: "13px 20px", borderBottom: "1px solid rgba(255,255,255,0.05)", alignItems: "center" }}>
                      <div style={{ minWidth: "0" }}>
                        <div style={{ fontSize: "13px", fontWeight: "600" }}>{dc.nom}</div>
                        <div style={{ fontSize: "10.5px", color: "rgba(255,255,255,0.5)", marginTop: "3px" }}>{dc.projets}{" — "}{dc.regle}</div>
                      </div>
                      <div style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "12.5px", textAlign: "right", color: `${dc.couleurMontant ?? ""}` })}>
                        {dc.montant}
                      </div>
                      <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11.5px", textAlign: "right", color: "rgba(255,255,255,0.5)" }}>
                        {dc.part}
                      </div>
                      <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11.5px", textAlign: "right", color: "rgba(255,255,255,0.7)" }}>
                        {dc.duree}
                      </div>
                      <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "12px", textAlign: "right", color: "#00D9FF" }}>
                        {dc.amorti}
                      </div>
                    </div>
                  </Fragment>
                ))}
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "16px", flexWrap: "wrap", marginTop: "10px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", color: "#9F7AEA" }}>03</span>
                <span style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)" }}>
                  {vm.L.d9}
                </span>
              </div>
              <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11.5px", color: "#9F7AEA" }}>
                {vm.L.d10}{" "}{vm.totalOpexL}{" · "}{vm.L.d11}{" "}{vm.recurrent2027}
              </div>
            </div>
            <div style={{ border: "1px solid rgba(107,70,193,0.45)", background: "#100A20", overflowX: "auto" }}>
              <div style={{ minWidth: "900px" }}>
                <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 86px 54px 116px", gap: "0 14px", padding: "12px 20px", borderBottom: "1px solid rgba(107,70,193,0.45)", background: "#0D0719", fontSize: "10px", fontWeight: "700", letterSpacing: "0.8px", textTransform: "uppercase", color: "#9F7AEA", whiteSpace: "nowrap" }}>
                  <div>{vm.L.d4}</div>
                  <div style={{ textAlign: "right" }}>{vm.L.d5}</div>
                  <div style={{ textAlign: "right" }}>{vm.L.d6}</div>
                  <div style={{ textAlign: "right" }}>{vm.L.d12}</div>
                </div>
                {liste(vm.detailOpex).map((do_, i_do_) => (
                  <Fragment key={i_do_}>
                    <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 86px 54px 116px", gap: "0 14px", padding: "13px 20px", borderBottom: "1px solid rgba(255,255,255,0.05)", alignItems: "center" }}>
                      <div style={{ minWidth: "0" }}>
                        <div style={{ fontSize: "13px", fontWeight: "600" }}>{do_.nom}</div>
                        <div style={{ fontSize: "10.5px", color: "rgba(255,255,255,0.5)", marginTop: "3px" }}>{do_.projets}{" — "}{do_.regle}</div>
                      </div>
                      <div style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "12.5px", textAlign: "right", color: `${do_.couleurMontant ?? ""}` })}>
                        {do_.montant}
                      </div>
                      <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11.5px", textAlign: "right", color: "rgba(255,255,255,0.5)" }}>
                        {do_.part}
                      </div>
                      <div style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", fontWeight: "700", letterSpacing: "0.5px", textTransform: "uppercase", textAlign: "right", color: `${do_.couleur ?? ""}` })}>
                        {do_.recurrence}
                      </div>
                    </div>
                  </Fragment>
                ))}
              </div>
            </div>
            <div style={{ borderLeft: "3px solid #F59E0B", background: "rgba(245,158,11,0.07)", padding: "16px 18px", display: "flex", gap: "18px", flexWrap: "wrap", alignItems: "baseline", justifyContent: "space-between" }}>
              <div style={{ fontSize: "12.5px", lineHeight: "1.6", color: "rgba(255,255,255,0.84)", maxWidth: "700px" }}>{vm.alerteRecurrent}</div>
              <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "12px", color: "#F59E0B", whiteSpace: "nowrap" }}>
                {vm.recurrent2027}{" · "}{vm.partRecurrent}
              </div>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "16px", flexWrap: "wrap" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", color: "rgba(0,217,255,0.8)" }}>04</span>
                <span style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)" }}>
                  {vm.L.n250}
                </span>
              </div>
              <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11.5px", color: "#00D9FF" }}>{vm.compteurBLeviers}</div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px,1fr))", gap: "12px" }}>
              {liste(vm.leviersBudget).map((lb, i_lb) => (
                <Fragment key={i_lb}>
                  <div className="pl-hs" onClick={lb.basculer} title={lb.titreGeste} role="button" tabIndex={lb.basculer ? 0 : -1} aria-disabled={lb.basculer ? undefined : true} onKeyDown={clavier} style={sx({ padding: "18px 20px", background: `${lb.fond ?? ""}`, border: `1px solid ${lb.bord ?? ""}`, cursor: `${lb.curseur ?? ""}`, opacity: `${lb.opacite ?? ""}`, display: "flex", flexDirection: "column", gap: "11px" })}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "14px" }}>
                      <div style={{ fontSize: "13.5px", fontWeight: "700", lineHeight: "1.4", minWidth: "0" }}>{lb.nom}</div>
                      <span style={sx({ fontSize: "10px", fontWeight: "700", letterSpacing: "0.8px", textTransform: "uppercase", color: `${lb.etatCouleur ?? ""}`, whiteSpace: "nowrap" })}>
                        {lb.etat}
                      </span>
                    </div>
                    <div style={{ display: "flex", gap: "22px" }}>
                      <div style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                        <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", letterSpacing: "1.4px", textTransform: "uppercase", color: "rgba(255,255,255,0.45)" }}>
                          {vm.L.n32}
                        </span>
                        <span style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "13px", fontWeight: "600", color: `${lb.capexCouleur ?? ""}` })}>
                          {lb.capex}
                        </span>
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                        <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", letterSpacing: "1.4px", textTransform: "uppercase", color: "rgba(255,255,255,0.45)" }}>
                          {vm.L.n33}
                        </span>
                        <span style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "13px", fontWeight: "600", color: `${lb.opexCouleur ?? ""}` })}>
                          {lb.opex}
                        </span>
                      </div>
                    </div>
                    <div style={{ fontSize: "12px", lineHeight: "1.55", color: "rgba(255,255,255,0.66)" }}>{lb.note}</div>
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
