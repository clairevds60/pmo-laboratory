// Généré par outils/convertir-maquette.mjs depuis la maquette « PMO Lab App v7 » — section « STRATÉGIE DSI ».
// Pour changer l'écran : modifier la maquette puis relancer la conversion (voir CLAUDE.md).

import { Fragment } from "react";
import { type Vals, clavier, liste, sx } from "../outils";

export default function EcranStrategie({ vm }: { vm: Vals }) {
  return (
    <>
      {vm.voirStrategie ? (
        <div style={{ padding: "24px 26px 40px", display: "flex", flexDirection: "column", gap: "22px", animation: "app-in .35s cubic-bezier(.4,0,.2,1) both" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px", maxWidth: "820px" }}>
            <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", letterSpacing: "1.5px", textTransform: "uppercase", color: "#00D9FF" }}>
              {vm.L.n116}
            </div>
            <h1 style={{ margin: "0", fontSize: "clamp(22px,3vw,30px)", lineHeight: "1.15", fontWeight: "800", letterSpacing: "-0.3px" }}>
              {vm.L.n117}
            </h1>
            <p style={{ margin: "0", fontSize: "14.5px", lineHeight: "1.7", color: "rgba(255,255,255,0.78)" }}>{vm.L.n118}</p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "16px", flexWrap: "wrap" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", color: "rgba(0,217,255,0.8)" }}>00</span>
                <span style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)" }}>
                  {vm.L.p1}
                </span>
              </div>
              <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11.5px", color: "#00D9FF" }}>{vm.bpCompte}</div>
            </div>
            {vm.explications ? (
              <div style={{ fontSize: "13px", lineHeight: "1.65", color: "rgba(255,255,255,0.72)", maxWidth: "860px" }}>{vm.L.p2}</div>
            ) : null}
            <div style={{ border: "1px solid rgba(255,255,255,0.10)", background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)", overflowX: "auto" }}>
              <div style={sx({ minWidth: `${vm.ye1LargeurBp ?? ""}` })}>
                <div style={sx({ display: "grid", gridTemplateColumns: `${vm.ye1GrilleBp ?? ""}`, gap: "0 8px", padding: "12px 18px", borderBottom: "1px solid rgba(255,255,255,0.1)", background: "#0D0719", fontSize: "9.5px", fontWeight: "700", letterSpacing: "0.6px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)" })}>
                  <div>{vm.L.p5}</div>
                  {liste(vm.colsBp).map((cb, i_cb) => (
                    <Fragment key={i_cb}>
                      <div style={{ textAlign: "center", lineHeight: "1.3" }}>{cb.court}</div>
                    </Fragment>
                  ))}
                  <div style={{ textAlign: "right" }}>{vm.L.p6}</div>
                </div>
                {liste(vm.lignesBp).map((lb, i_lb) => (
                  <Fragment key={i_lb}>
                    <div style={sx({ display: "grid", gridTemplateColumns: `${vm.ye1GrilleBp ?? ""}`, gap: "0 8px", padding: "12px 18px", borderBottom: "1px solid rgba(255,255,255,0.05)", alignItems: "center" })}>
                      <div style={{ minWidth: "0" }}>
                        <div style={{ fontSize: "12.5px", fontWeight: "600", lineHeight: "1.3" }}>{lb.enjeu}</div>
                        <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", letterSpacing: "1px", textTransform: "uppercase", color: "rgba(255,255,255,0.4)", marginTop: "3px" }}>
                          {lb.dim}
                        </div>
                      </div>
                      {liste(lb.cases).map((cs, i_cs) => (
                        <Fragment key={i_cs}>
                          <div title={cs.titre} style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <span style={sx({ width: `${cs.taille ?? ""}`, height: `${cs.taille ?? ""}`, background: `${cs.fond ?? ""}`, border: `1px solid ${cs.bord ?? ""}` })} />
                          </div>
                        </Fragment>
                      ))}
                      <div style={{ textAlign: "right" }}>
                        <span style={sx({ display: "inline-block", padding: "3px 8px", fontSize: "9px", fontWeight: "700", letterSpacing: "0.5px", textTransform: "uppercase", whiteSpace: "nowrap", color: `${lb.couleur ?? ""}`, border: `1px solid ${lb.couleur ?? ""}` })}>
                          {lb.etat}
                        </span>
                      </div>
                    </div>
                  </Fragment>
                ))}
              </div>
            </div>
            <div style={{ display: "flex", gap: "20px", flexWrap: "wrap", fontSize: "11px", color: "rgba(255,255,255,0.6)" }}>
              <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{ width: "13px", height: "13px", background: "#00D9FF" }} />
                {vm.L.p7}
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{ width: "11px", height: "11px", border: "1px solid #F59E0B" }} />
                {vm.L.p8}
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{ width: "5px", height: "5px", border: "1px solid rgba(255,255,255,0.2)" }} />
                {vm.L.p9}
              </span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(430px,1fr))", gap: "2px", background: "#1A1230" }}>
              {liste(vm.blueprint).map((bp, i_bp) => (
                <Fragment key={i_bp}>
                  <div style={{ background: "#100A20", padding: "20px", display: "flex", flexDirection: "column", gap: "14px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "12px" }}>
                      <span style={{ fontSize: "13px", fontWeight: "800", letterSpacing: "0.3px" }}>{bp.nom}</span>
                      <span style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11.5px", color: `${bp.couleur ?? ""}` })}>
                        {bp.compte}
                      </span>
                    </div>
                    <div style={{ height: "3px", background: "rgba(255,255,255,0.09)" }}>
                      <div style={sx({ height: "3px", width: `${bp.barre ?? ""}`, background: `${bp.couleur ?? ""}` })} />
                    </div>
                    {liste(bp.lignes).map((en, i_en) => (
                      <Fragment key={i_en}>
                        <div className="pl-hw" onClick={en.aller} role="button" tabIndex={en.aller ? 0 : -1} aria-disabled={en.aller ? undefined : true} onKeyDown={clavier} style={{ display: "flex", flexDirection: "column", gap: "7px", padding: "13px 0 14px", borderTop: "1px solid rgba(255,255,255,0.06)", cursor: "pointer" }}>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "12px" }}>
                            <span style={{ fontSize: "13.5px", fontWeight: "700", lineHeight: "1.35", minWidth: "0" }}>{en.enjeu}</span>
                            <span style={sx({ fontSize: "9.5px", fontWeight: "700", letterSpacing: "0.6px", textTransform: "uppercase", whiteSpace: "nowrap", padding: "3px 8px", border: `1px solid ${en.couleur ?? ""}`, color: `${en.couleur ?? ""}` })}>
                              {en.etat}
                            </span>
                          </div>
                          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px,1fr))", gap: "9px" }}>
                            <div style={{ display: "flex", flexDirection: "column", gap: "3px", borderLeft: "2px solid rgba(255,255,255,0.14)", paddingLeft: "10px" }}>
                              <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9px", letterSpacing: "1.3px", textTransform: "uppercase", color: "rgba(255,255,255,0.42)" }}>
                                {vm.L.p3}
                              </span>
                              <span style={{ fontSize: "11.5px", lineHeight: "1.45", color: "rgba(255,255,255,0.66)" }}>{en.actuel}</span>
                            </div>
                            <div style={{ display: "flex", flexDirection: "column", gap: "3px", borderLeft: "2px solid #00D9FF", paddingLeft: "10px" }}>
                              <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9px", letterSpacing: "1.3px", textTransform: "uppercase", color: "rgba(0,217,255,0.8)" }}>
                                {vm.L.p4}
                              </span>
                              <span style={{ fontSize: "11.5px", lineHeight: "1.45", color: "#FFFFFF" }}>{en.cible}</span>
                            </div>
                          </div>
                          <div style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", lineHeight: "1.5", color: `${en.projetsCouleur ?? ""}` })}>
                            {en.projets}
                          </div>
                          <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", color: "rgba(255,255,255,0.42)" }}>
                            {en.echeance}{" · "}{en.owner}
                          </div>
                        </div>
                      </Fragment>
                    ))}
                  </div>
                </Fragment>
              ))}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px,1fr))", gap: "12px" }}>
              {vm.bpAlerte ? (
                <div style={{ borderLeft: "3px solid #EF4444", background: "rgba(239,68,68,0.07)", padding: "18px 20px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <div style={{ fontSize: "13.5px", fontWeight: "800" }}>{vm.bpTitre}</div>
                  <div style={{ fontSize: "12.5px", lineHeight: "1.6", color: "rgba(255,255,255,0.8)" }}>{vm.bpTexte}</div>
                </div>
              ) : null}
              {vm.bpHors ? (
                <div style={{ borderLeft: "3px solid #F59E0B", background: "rgba(245,158,11,0.07)", padding: "18px 20px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <div style={{ fontSize: "13.5px", fontWeight: "800" }}>{vm.bpHorsTitre}</div>
                  <div style={{ fontSize: "12.5px", lineHeight: "1.6", color: "rgba(255,255,255,0.8)" }}>{vm.bpHorsTexte}</div>
                  {liste(vm.horsBlueprint).map((hb, i_hb) => (
                    <Fragment key={i_hb}>
                      <div onClick={hb.ouvrir} role="button" tabIndex={hb.ouvrir ? 0 : -1} aria-disabled={hb.ouvrir ? undefined : true} onKeyDown={clavier} style={{ display: "flex", justifyContent: "space-between", gap: "12px", alignItems: "baseline", paddingTop: "8px", borderTop: "1px solid rgba(255,255,255,0.08)", cursor: "pointer" }}>
                        <span style={{ fontSize: "12.5px", fontWeight: "600" }}>{hb.nom}</span>
                        <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11.5px", color: "#F59E0B", whiteSpace: "nowrap" }}>
                          {hb.budget}
                        </span>
                      </div>
                    </Fragment>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px,1fr))", gap: "16px" }}>
            {liste(vm.axes).map((ax, i_ax) => (
              <Fragment key={i_ax}>
                <div style={sx({ padding: "24px 22px", background: "#100A20", border: "1px solid rgba(255,255,255,0.10)", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)", borderTop: `3px solid ${ax.couleur ?? ""}`, display: "flex", flexDirection: "column", gap: "14px" })}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "10px" }}>
                    <span style={{ fontSize: "17px", fontWeight: "800" }}>{ax.nom}</span>
                    <span style={sx({ padding: "4px 9px", fontSize: "9.5px", fontWeight: "700", letterSpacing: "0.5px", textTransform: "uppercase", whiteSpace: "nowrap", color: `${ax.couleur ?? ""}`, border: `1px solid ${ax.couleur ?? ""}` })}>
                      {ax.etat}
                    </span>
                  </div>
                  <div style={{ fontSize: "13px", lineHeight: "1.55", color: "rgba(255,255,255,0.76)" }}>{ax.objectif}</div>
                  <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
                    <div>
                      <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", color: "rgba(255,255,255,0.55)" }}>{vm.L.n119}</div>
                      <div style={{ fontSize: "19px", fontWeight: "800", fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum','ss01'", letterSpacing: "-0.02em", marginTop: "3px" }}>
                        {ax.cible}
                      </div>
                    </div>
                    <div>
                      <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", color: "rgba(255,255,255,0.55)" }}>{vm.L.n120}</div>
                      <div style={sx({ fontSize: "19px", fontWeight: "800", fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum','ss01'", letterSpacing: "-0.02em", marginTop: "3px", color: `${ax.couleur ?? ""}` })}>
                        {ax.reel}
                      </div>
                    </div>
                    <div>
                      <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", color: "rgba(255,255,255,0.55)" }}>{vm.L.n31}</div>
                      <div style={sx({ fontSize: "19px", fontWeight: "800", fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum','ss01'", letterSpacing: "-0.02em", marginTop: "3px", color: `${ax.couleur ?? ""}` })}>
                        {ax.ecart}
                      </div>
                    </div>
                  </div>
                  <div style={{ height: "6px", background: "rgba(255,255,255,0.09)", position: "relative", overflow: "hidden" }}>
                    <div style={sx({ position: "absolute", left: "0", top: "0", bottom: "0", width: `${ax.barre ?? ""}`, background: `${ax.couleur ?? ""}`, boxShadow: `0 0 10px ${ax.couleur ?? ""}` })} />
                  </div>
                  {liste(ax.natures).map((na, i_na) => (
                    <Fragment key={i_na}>
                      <div style={{ display: "flex", gap: "14px", alignItems: "center", padding: "9px 0 0", flexWrap: "wrap" }}>
                        <span style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", letterSpacing: "1.3px", textTransform: "uppercase", color: `${na.trait ?? ""}`, width: "44px", flex: "none" })}>
                          {na.nom}
                        </span>
                        <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "12.5px", fontWeight: "600", width: "70px", flex: "none" }}>
                          {na.valeur}
                        </span>
                        <span style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", color: `${na.couleur ?? ""}`, width: "64px", flex: "none" })}>
                          {na.ecart}
                        </span>
                        <span style={{ flex: "1", minWidth: "40px", height: "4px", background: "rgba(255,255,255,0.09)" }}>
                          <span style={sx({ display: "block", height: "4px", width: `${na.barre ?? ""}`, background: `${na.trait ?? ""}` })} />
                        </span>
                        <span style={{ fontSize: "10.5px", lineHeight: "1.45", color: "rgba(255,255,255,0.5)", flex: "1 1 100%", minWidth: "0" }}>
                          {na.cible}{" · "}{na.note}
                        </span>
                      </div>
                    </Fragment>
                  ))}
                  <div style={{ fontSize: "12px", lineHeight: "1.5", color: "rgba(255,255,255,0.6)" }}>{ax.detail}</div>
                  {vm.sources ? (
                    <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", lineHeight: "1.45", color: "rgba(0,217,255,0.75)" }}>
                      {ax.source}
                    </div>
                  ) : null}
                </div>
              </Fragment>
            ))}
          </div>
          <div style={sx({ border: `1px solid ${vm.bordVerdictStrat ?? ""}`, background: `${vm.fondVerdictStrat ?? ""}`, padding: "22px", display: "flex", gap: "22px", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between" })}>
            <div style={{ minWidth: "0" }}>
              <div style={{ fontSize: "16px", fontWeight: "800", marginBottom: "7px" }}>{vm.titreVerdictStratTexte}</div>
              <div style={{ fontSize: "13.5px", lineHeight: "1.65", color: "rgba(255,255,255,0.84)", maxWidth: "720px" }}>{vm.verdictStrat}</div>
            </div>
            <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11.5px", color: "rgba(255,255,255,0.7)", whiteSpace: "nowrap" }}>
              {vm.nbLeviersTexte}
            </div>
          </div>
          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "#00D9FF" }}>{vm.L.n121}</div>
            <div style={{ fontSize: "12.5px", color: "rgba(255,255,255,0.62)" }}>{vm.L.n122}</div>
          </div>
          <div style={{ border: "1px solid rgba(255,255,255,0.10)", background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)", overflowX: "auto" }}>
            <div style={{ minWidth: "1180px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 86px 84px 78px 78px 84px 84px 78px 96px", gap: "0 12px", padding: "12px 20px", borderBottom: "1px solid rgba(255,255,255,0.1)", background: "#0D0719", fontSize: "10px", fontWeight: "700", letterSpacing: "0.8px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)", whiteSpace: "nowrap", position: "sticky", top: "0", zIndex: "2" }}>
                <div>{vm.L.n123}</div>
                <div>{vm.L.n124}</div>
                <div style={{ textAlign: "right" }}>{vm.L.n24}</div>
                <div style={{ textAlign: "right" }}>{vm.L.n240}</div>
                <div style={{ textAlign: "right" }}>{vm.L.n241}</div>
                <div style={{ textAlign: "right" }}>{vm.L.n125}</div>
                <div style={{ textAlign: "right" }}>{vm.L.n126}</div>
                <div>{vm.L.n127}</div>
                <div style={{ textAlign: "right" }}>{vm.L.n128}</div>
              </div>
              {liste(vm.leviers).map((lv, i_lv) => (
                <Fragment key={i_lv}>
                  <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 86px 84px 78px 78px 84px 84px 78px 96px", gap: "0 12px", padding: "13px 20px", borderBottom: "1px solid rgba(255,255,255,0.05)", alignItems: "center" }}>
                    <div style={{ minWidth: "0" }}>
                      <div style={{ fontSize: "13.5px", fontWeight: "600", lineHeight: "1.3" }}>{lv.nom}</div>
                      <div style={{ fontSize: "11.5px", lineHeight: "1.45", color: "rgba(255,255,255,0.6)", marginTop: "4px" }}>{lv.note}</div>
                    </div>
                    <div>
                      <span style={sx({ display: "inline-block", padding: "4px 9px", fontSize: "9.5px", fontWeight: "700", letterSpacing: "0.5px", textTransform: "uppercase", whiteSpace: "nowrap", color: `${lv.typeCouleur ?? ""}`, border: `1px solid ${lv.typeCouleur ?? ""}` })}>
                        {lv.type}
                      </span>
                    </div>
                    <div style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "12px", fontWeight: "600", textAlign: "right", color: `${lv.budgetCouleur ?? ""}` })}>
                      {lv.budget}
                    </div>
                    <div style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11.5px", textAlign: "right", color: `${lv.capexCouleur ?? ""}` })}>
                      {lv.capex}
                    </div>
                    <div style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11.5px", textAlign: "right", color: `${lv.opexCouleur ?? ""}` })}>
                      {lv.opex}
                    </div>
                    <div style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "12px", fontWeight: "600", textAlign: "right", color: `${lv.qualiteCouleur ?? ""}` })}>
                      {lv.qualite}
                    </div>
                    <div style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "12px", fontWeight: "600", textAlign: "right", color: `${lv.ressourcesCouleur ?? ""}` })}>
                      {lv.ressources}
                    </div>
                    <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", color: "rgba(255,255,255,0.6)" }}>{lv.delai}</div>
                    <div style={{ textAlign: "right" }}>
                      <span onClick={lv.basculer} title={lv.titreGeste} role="button" tabIndex={lv.basculer ? 0 : -1} aria-disabled={lv.basculer ? undefined : true} onKeyDown={clavier} style={sx({ display: "inline-block", padding: "6px 12px", fontSize: "10.5px", fontWeight: "700", letterSpacing: "0.5px", textTransform: "uppercase", whiteSpace: "nowrap", cursor: `${lv.curseur ?? ""}`, opacity: `${lv.opacite ?? ""}`, color: `${lv.etatCouleur ?? ""}`, border: `1px solid ${lv.etatCouleur ?? ""}`, background: `${lv.etatFond ?? ""}` })}>
                        {lv.etat}
                      </span>
                    </div>
                  </div>
                </Fragment>
              ))}
            </div>
          </div>
          {vm.explications ? (
            <div style={{ fontSize: "12.5px", lineHeight: "1.6", color: "rgba(255,255,255,0.62)", maxWidth: "820px" }}>{vm.L.n129}</div>
          ) : null}
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <div style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "#00D9FF" }}>{vm.L.n130}</div>
            {vm.explications ? (
              <div style={{ fontSize: "13px", lineHeight: "1.65", color: "rgba(255,255,255,0.76)", maxWidth: "780px" }}>{vm.L.n131}</div>
            ) : null}
            <div style={{ border: "1px solid rgba(0,217,255,0.24)", background: "rgba(0,217,255,0.04)", padding: "22px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px,1fr))", gap: "24px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px", minWidth: "0" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "10px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.72)" }}>
                    {vm.L.n132}
                  </span>
                  <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "13px", fontWeight: "600", color: "#00D9FF" }}>
                    {vm.pctValeur}
                  </span>
                </div>
                <input type="range" min="0" max="100" step="5" value={vm.pValeur ?? ""} onChange={vm.setValeur} disabled={vm.ydePoidsBloque} style={sx({ width: "100%", cursor: `${vm.ydePoidsCurseur ?? ""}`, opacity: `${vm.ydePoidsOpacite ?? ""}` })} />
                <div style={{ fontSize: "11.5px", lineHeight: "1.5", color: "rgba(255,255,255,0.6)" }}>{vm.L.n133}</div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px", minWidth: "0" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "10px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.72)" }}>
                    {vm.L.n68}
                  </span>
                  <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "13px", fontWeight: "600", color: "#00D9FF" }}>
                    {vm.pctRisque}
                  </span>
                </div>
                <input type="range" min="0" max="100" step="5" value={vm.pRisque ?? ""} onChange={vm.setRisque} disabled={vm.ydePoidsBloque} style={sx({ width: "100%", cursor: `${vm.ydePoidsCurseur ?? ""}`, opacity: `${vm.ydePoidsOpacite ?? ""}` })} />
                <div style={{ fontSize: "11.5px", lineHeight: "1.5", color: "rgba(255,255,255,0.6)" }}>{vm.L.n134}</div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px", minWidth: "0" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "10px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.72)" }}>
                    {vm.L.n135}
                  </span>
                  <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "13px", fontWeight: "600", color: "#00D9FF" }}>
                    {vm.pctCout}
                  </span>
                </div>
                <input type="range" min="0" max="100" step="5" value={vm.pCout ?? ""} onChange={vm.setCout} disabled={vm.ydePoidsBloque} style={sx({ width: "100%", cursor: `${vm.ydePoidsCurseur ?? ""}`, opacity: `${vm.ydePoidsOpacite ?? ""}` })} />
                <div style={{ fontSize: "11.5px", lineHeight: "1.5", color: "rgba(255,255,255,0.6)" }}>{vm.L.n136}</div>
              </div>
            </div>
            {vm.ydePoidsBloque ? (
              <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", lineHeight: "1.5", color: "#F59E0B" }}>
                {vm.L.ydePoidsNote}
              </div>
            ) : null}
            <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between" }}>
              <div onClick={vm.allerArbitrage} role="button" tabIndex={vm.allerArbitrage ? 0 : -1} aria-disabled={vm.allerArbitrage ? undefined : true} onKeyDown={clavier} style={{ fontSize: "12px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase", color: "#00D9FF", cursor: "pointer" }}>
                {vm.L.n137}
              </div>
              <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", color: "rgba(255,255,255,0.6)" }}>{vm.pDerniere}</div>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <div style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "#00D9FF" }}>{vm.L.n139}</div>
            {vm.explications ? (
              <div style={{ fontSize: "13px", lineHeight: "1.65", color: "rgba(255,255,255,0.76)", maxWidth: "780px" }}>{vm.L.xec1}</div>
            ) : null}
            <div style={{ border: "1px solid rgba(255,255,255,0.10)", background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)" }}>
              {liste(vm.regles).map((rg, i_rg) => (
                <Fragment key={i_rg}>
                  <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 96px 148px 44px", gap: "16px", padding: "16px 20px", borderBottom: "1px solid rgba(255,255,255,0.05)", alignItems: "center" }}>
                    <div style={{ minWidth: "0" }}>
                      <div style={{ fontSize: "13.5px", fontWeight: "700" }}>{rg.nom}</div>
                      <div style={{ fontSize: "12px", lineHeight: "1.5", color: "rgba(255,255,255,0.66)", marginTop: "4px" }}>{rg.texte}</div>
                      {rg.erreur ? (
                        <div style={{ fontSize: "12px", lineHeight: "1.5", color: "#F59E0B", marginTop: "6px" }}>{rg.erreurTexte}</div>
                      ) : null}
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "7px" }}>
                      <input className="pl-fo" type="text" inputMode="decimal" maxLength={6} value={rg.seuil ?? ""} readOnly={rg.lecture} title={rg.titreGeste} onChange={rg.setSeuil} onBlur={rg.quitterSeuil} onKeyDown={rg.toucheSeuil} style={sx({ width: "100%", boxSizing: "border-box", padding: "8px 6px", textAlign: "center", background: "#0D0719", border: `1px solid ${rg.bordSeuil ?? ""}`, color: "#00D9FF", fontFamily: "var(--font-plex-mono), monospace", fontSize: "12.5px", outline: "none" })} />
                      <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", color: "rgba(255,255,255,0.55)" }}>{rg.unite}</span>
                    </div>
                    <div style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11.5px", fontWeight: "600", color: `${rg.nbCouleur ?? ""}` })}>
                      {rg.nb}
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <span onClick={rg.basculer} title={rg.titreGeste} role="button" tabIndex={rg.basculer ? 0 : -1} aria-disabled={rg.basculer ? undefined : true} onKeyDown={clavier} style={sx({ display: "inline-block", width: "34px", height: "18px", background: `${rg.fond ?? ""}`, border: `1px solid ${rg.bord ?? ""}`, position: "relative", cursor: `${rg.curseur ?? ""}`, opacity: `${rg.opacite ?? ""}` })}>
                        <span style={sx({ position: "absolute", top: "2px", left: `${rg.pos ?? ""}`, width: "12px", height: "12px", background: `${rg.pion ?? ""}` })} />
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
