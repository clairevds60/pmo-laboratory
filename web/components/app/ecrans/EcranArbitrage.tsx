// Généré par outils/convertir-maquette.mjs depuis la maquette « PMO Lab App v7 » — section « ARBITRAGE ».
// Pour changer l'écran : modifier la maquette puis relancer la conversion (voir CLAUDE.md).

import { Fragment } from "react";
import { type Vals, clavier, liste, sx } from "../outils";

export default function EcranArbitrage({ vm }: { vm: Vals }) {
  return (
    <>
      {vm.voirArbitrage ? (
        <div style={{ padding: "24px 26px 40px", display: "flex", flexDirection: "column", gap: "20px", animation: "app-in .35s cubic-bezier(.4,0,.2,1) both" }}>
          {vm.referentielOn ? (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px,1fr))", gap: "2px", background: "#1A1230" }}>
              {liste(vm.comitesMetho).map((cg, i_cg) => (
                <Fragment key={i_cg}>
                  <div style={{ background: "#100A20", padding: "16px 18px", display: "flex", flexDirection: "column", gap: "5px", borderTop: "2px solid rgba(0,217,255,0.5)" }}>
                    <span style={{ fontSize: "12.5px", fontWeight: "800" }}>{cg.nom}</span>
                    <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", color: "#00D9FF" }}>{cg.rythme}</span>
                    <span style={{ fontSize: "11.5px", color: "rgba(255,255,255,0.62)" }}>{cg.tranche}{" · quorum "}{cg.quorum}</span>
                  </div>
                </Fragment>
              ))}
            </div>
          ) : null}
          <div style={{ display: "flex", gap: "0", flexWrap: "wrap", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
            {liste(vm.etapesComite).map((et, i_et) => (
              <Fragment key={i_et}>
                <div onClick={et.aller} role="button" tabIndex={et.aller ? 0 : -1} aria-disabled={et.aller ? undefined : true} onKeyDown={clavier} style={sx({ padding: "12px 24px 14px", borderBottom: `2px solid ${et.filet ?? ""}`, cursor: "pointer", display: "flex", alignItems: "baseline", gap: "11px" })}>
                  <span style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", color: `${et.numCouleur ?? ""}` })}>{et.num}</span>
                  <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                    <span style={sx({ fontSize: "12.5px", fontWeight: "700", color: `${et.couleur ?? ""}` })}>{et.nom}</span>
                    <span style={{ fontSize: "10.5px", color: "rgba(255,255,255,0.45)" }}>{et.detail}</span>
                  </span>
                </div>
              </Fragment>
            ))}
          </div>
          <div style={{ display: "flex", gap: "20px", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", gap: "16px", alignItems: "center", flexWrap: "wrap" }}>
              <div style={{ fontSize: "13px", color: "rgba(255,255,255,0.72)" }}>{vm.ydeEnteteSeance}</div>
              <span onClick={vm.allerComex} role="button" tabIndex={vm.allerComex ? 0 : -1} aria-disabled={vm.allerComex ? undefined : true} onKeyDown={clavier} style={{ fontSize: "11px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase", color: "#00D9FF", cursor: "pointer", whiteSpace: "nowrap" }}>
                {vm.L.n66}
              </span>
            </div>
            {vm.boutonComite ? (
              <span onClick={vm.actionSeance} role="button" tabIndex={vm.actionSeance ? 0 : -1} aria-disabled={vm.actionSeance ? undefined : true} onKeyDown={clavier} style={sx({ padding: "10px 18px", background: `${vm.fondCloture ?? ""}`, border: "1px solid #00D9FF", color: `${vm.texteCloture ?? ""}`, fontSize: "11.5px", fontWeight: "800", letterSpacing: "1px", textTransform: "uppercase", cursor: "pointer", whiteSpace: "nowrap" })}>
                {vm.libelleCloture}
              </span>
            ) : null}
          </div>
          {vm.comitePrep ? (
            <>
              {vm.SC?.scenComiteVisible ? (
                <div style={sx({ border: `1px solid ${vm.SC?.scenComiteBord ?? ""}`, background: `${vm.SC?.scenComiteFond ?? ""}`, padding: "20px 22px", display: "flex", flexDirection: "column", gap: "14px" })}>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", flexWrap: "wrap", alignItems: "flex-start" }}>
                    <div style={{ minWidth: "0", display: "flex", flexDirection: "column", gap: "6px" }}>
                      <span style={sx({ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: `${vm.SC?.scenComiteCouleur ?? ""}` })}>
                        {vm.SC?.scenComiteSur}
                      </span>
                      <span style={{ fontSize: "16px", fontWeight: "800", textWrap: "balance" }}>{vm.SC?.scenComiteTitre}</span>
                      <span style={{ fontSize: "12.5px", lineHeight: "1.6", color: "rgba(255,255,255,0.8)", maxWidth: "680px", textWrap: "pretty" }}>
                        {vm.SC?.scenComiteTexte}
                      </span>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px", alignItems: "flex-end" }}>
                      {vm.SC?.scenComiteBouton ? (
                        <span onClick={vm.SC?.arreterScenario} role="button" tabIndex={vm.SC?.arreterScenario ? 0 : -1} aria-disabled={vm.SC?.arreterScenario ? undefined : true} onKeyDown={clavier} style={{ padding: "10px 18px", background: "#00D9FF", color: "#0C0618", fontSize: "11.5px", fontWeight: "800", letterSpacing: "1px", textTransform: "uppercase", cursor: "pointer", whiteSpace: "nowrap" }}>
                          {vm.SC?.scenComiteBoutonNom}
                        </span>
                      ) : null}
                      <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", color: "rgba(255,255,255,0.5)", textAlign: "right", textWrap: "pretty", maxWidth: "100%" }}>
                        {vm.SC?.scenComiteNote}
                      </span>
                    </div>
                  </div>
                  {vm.SC?.ye2ActionsVisible ? (
                    <div style={{ display: "flex", flexDirection: "column", gap: "10px", paddingTop: "12px", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
                      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", alignItems: "center" }}>
                        <span onClick={vm.SC?.ye2Retirer} title={vm.SC?.ye2RetraitRaison} role="button" tabIndex={vm.SC?.ye2Retirer ? 0 : -1} aria-disabled={vm.SC?.ye2Retirer ? undefined : true} onKeyDown={clavier} style={sx({ padding: "9px 16px", border: "1px solid rgba(255,255,255,0.3)", color: "#FFFFFF", fontSize: "11px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase", whiteSpace: "nowrap", cursor: `${vm.SC?.ye2RetraitCurseur ?? ""}`, opacity: `${vm.SC?.ye2RetraitOpacite ?? ""}` })}>
                          {vm.SC?.ye2RetraitNom}
                        </span>
                        {vm.SC?.ye2RenvoiVisible ? (
                          <span onClick={vm.SC?.ye2Renvoyer} title={vm.SC?.ye2RenvoiRaison} role="button" tabIndex={vm.SC?.ye2Renvoyer ? 0 : -1} aria-disabled={vm.SC?.ye2Renvoyer ? undefined : true} onKeyDown={clavier} style={sx({ padding: "9px 16px", border: "1px solid rgba(245,158,11,0.6)", color: "#F59E0B", fontSize: "11px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase", whiteSpace: "nowrap", cursor: `${vm.SC?.ye2RenvoiCurseur ?? ""}`, opacity: `${vm.SC?.ye2RenvoiOpacite ?? ""}` })}>
                            {vm.SC?.ye2RenvoiNom}
                          </span>
                        ) : null}
                        <span style={{ flex: "1", minWidth: "220px", fontSize: "12px", lineHeight: "1.5", color: "rgba(255,255,255,0.62)", textWrap: "pretty" }}>
                          {vm.SC?.ye2ActionsNote}
                        </span>
                      </div>
                      {vm.SC?.ye2MotifVisible ? (
                        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                          <span style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "#F59E0B" }}>
                            {vm.SC?.ye2MotifSur}
                          </span>
                          <textarea rows={2} value={vm.SC?.ye2RenvoiMotif ?? ""} onChange={vm.SC?.ye2SaisirMotif} placeholder={vm.SC?.ye2MotifAide} aria-label={vm.SC?.ye2MotifAide} style={{ width: "100%", boxSizing: "border-box", padding: "10px 12px", background: "#0A0416", border: "1px solid rgba(255,255,255,0.18)", color: "#FFFFFF", fontFamily: "inherit", fontSize: "13px", lineHeight: "1.5", resize: "vertical" }} />
                          <div style={{ display: "flex", gap: "12px", alignItems: "center", flexWrap: "wrap" }}>
                            <span onClick={vm.SC?.ye2ConfirmerRenvoi} role="button" tabIndex={vm.SC?.ye2ConfirmerRenvoi ? 0 : -1} aria-disabled={vm.SC?.ye2ConfirmerRenvoi ? undefined : true} onKeyDown={clavier} style={{ padding: "9px 16px", background: "#F59E0B", color: "#0C0618", fontSize: "11px", fontWeight: "800", letterSpacing: "1px", textTransform: "uppercase", whiteSpace: "nowrap", cursor: "pointer" }}>
                              {vm.SC?.ye2ConfirmerNom}
                            </span>
                            <span onClick={vm.SC?.ye2AnnulerRenvoi} role="button" tabIndex={vm.SC?.ye2AnnulerRenvoi ? 0 : -1} aria-disabled={vm.SC?.ye2AnnulerRenvoi ? undefined : true} onKeyDown={clavier} style={{ fontSize: "11px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase", color: "rgba(255,255,255,0.7)", whiteSpace: "nowrap", cursor: "pointer" }}>
                              {vm.SC?.ye2AnnulerNom}
                            </span>
                            <span style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", color: `${vm.SC?.ye2CompteCouleur ?? ""}` })}>
                              {vm.SC?.ye2Compte}
                            </span>
                          </div>
                        </div>
                      ) : null}
                    </div>
                  ) : null}
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px,1fr))", gap: "2px", background: "#1A1230" }}>
                    {liste(vm.SC?.scenComiteSorties).map((so, i_so) => (
                      <Fragment key={i_so}>
                        <div onClick={so.ouvrir} role="button" tabIndex={so.ouvrir ? 0 : -1} aria-disabled={so.ouvrir ? undefined : true} onKeyDown={clavier} style={{ background: "#100A20", padding: "14px 16px", display: "flex", flexDirection: "column", gap: "4px", cursor: "pointer" }}>
                          <span style={{ fontSize: "13px", fontWeight: "700" }}>{so.nom}</span>
                          <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", color: "rgba(255,255,255,0.55)" }}>
                            {so.detail}
                          </span>
                          <span style={sx({ fontSize: "10px", fontWeight: "700", letterSpacing: "0.6px", textTransform: "uppercase", color: `${so.couleur ?? ""}`, marginTop: "4px" })}>
                            {so.etat}
                          </span>
                        </div>
                      </Fragment>
                    ))}
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)" }}>
                      {vm.SC?.scenDecisionSur}
                    </span>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px,1fr))", gap: "10px" }}>
                      {liste(vm.SC?.scenDecisionLignes).map((dl, i_dl) => (
                        <Fragment key={i_dl}>
                          <div style={{ display: "grid", gridTemplateColumns: "82px minmax(0,1fr)", gap: "12px", alignItems: "start", padding: "11px 13px", border: "1px solid rgba(255,255,255,0.08)", background: "rgba(255,255,255,0.02)" }}>
                            <span style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", fontWeight: "700", letterSpacing: "0.8px", textTransform: "uppercase", color: `${vm.SC?.scenComiteCouleur ?? ""}` })}>
                              {dl.cle}
                            </span>
                            <span style={{ fontSize: "12px", lineHeight: "1.55", color: "rgba(255,255,255,0.84)", textWrap: "pretty" }}>{dl.texte}</span>
                          </div>
                        </Fragment>
                      ))}
                    </div>
                  </div>
                </div>
              ) : null}
              <div style={sx({ borderLeft: `3px solid ${vm.flotCouleur ?? ""}`, background: "rgba(255,255,255,0.03)", padding: "14px 18px", display: "flex", gap: "16px", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap" })}>
                <div style={{ fontSize: "12.5px", lineHeight: "1.55", color: "rgba(255,255,255,0.84)", minWidth: "0" }}>{vm.flottaisonTexte}</div>
                <div style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11.5px", color: `${vm.flotCouleur ?? ""}`, whiteSpace: "nowrap" })}>
                  {vm.flottaisonChiffre}
                </div>
              </div>
              <div style={{ border: "1px solid rgba(0,217,255,0.24)", background: "rgba(0,217,255,0.04)", padding: "20px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px,1fr))", gap: "22px" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "9px", minWidth: "0" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "10px" }}>
                    <span style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.7)" }}>
                      {vm.L.n67}
                    </span>
                    <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "12px", fontWeight: "600", color: "#00D9FF" }}>
                      {vm.pctValeur}
                    </span>
                  </div>
                  <input type="range" min="0" max="100" step="5" value={vm.pValeur ?? ""} onChange={vm.setValeur} disabled={vm.ydePoidsBloque} style={sx({ width: "100%", cursor: `${vm.ydePoidsCurseur ?? ""}`, opacity: `${vm.ydePoidsOpacite ?? ""}` })} />
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "9px", minWidth: "0" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "10px" }}>
                    <span style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.7)" }}>
                      {vm.L.n68}
                    </span>
                    <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "12px", fontWeight: "600", color: "#00D9FF" }}>
                      {vm.pctRisque}
                    </span>
                  </div>
                  <input type="range" min="0" max="100" step="5" value={vm.pRisque ?? ""} onChange={vm.setRisque} disabled={vm.ydePoidsBloque} style={sx({ width: "100%", cursor: `${vm.ydePoidsCurseur ?? ""}`, opacity: `${vm.ydePoidsOpacite ?? ""}` })} />
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "9px", minWidth: "0" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "10px" }}>
                    <span style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.7)" }}>
                      {vm.L.n69}
                    </span>
                    <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "12px", fontWeight: "600", color: "#00D9FF" }}>
                      {vm.pctCout}
                    </span>
                  </div>
                  <input type="range" min="0" max="100" step="5" value={vm.pCout ?? ""} onChange={vm.setCout} disabled={vm.ydePoidsBloque} style={sx({ width: "100%", cursor: `${vm.ydePoidsCurseur ?? ""}`, opacity: `${vm.ydePoidsOpacite ?? ""}` })} />
                </div>
              </div>
              {vm.ydePoidsBloque ? (
                <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", lineHeight: "1.5", color: "#F59E0B" }}>
                  {vm.L.ydePoidsNote}
                </div>
              ) : null}
              <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", lineHeight: "1.5", color: "rgba(255,255,255,0.6)", marginTop: "-12px" }}>
                {vm.pDerniere}
              </div>
              <div style={{ border: "1px solid rgba(255,255,255,0.10)", background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)", overflowX: "auto" }}>
                <div style={{ minWidth: "900px" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "28px minmax(0,1fr) 44px 44px 60px 58px 78px minmax(312px,max-content)", gap: "0 12px", padding: "12px 20px", borderBottom: "1px solid rgba(255,255,255,0.1)", background: "#0D0719", fontSize: "10px", fontWeight: "700", letterSpacing: "0.8px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)", whiteSpace: "nowrap", position: "sticky", top: "0", zIndex: "2" }}>
                    <div />
                    <div>{vm.L.n62}</div>
                    <div style={{ textAlign: "right" }}>{vm.L.n70}</div>
                    <div style={{ textAlign: "right" }}>{vm.L.n71}</div>
                    <div style={{ textAlign: "right" }}>{vm.L.n72}</div>
                    <div style={{ textAlign: "right" }}>{vm.L.n73}</div>
                    <div style={{ textAlign: "right" }}>{vm.L.n74}</div>
                    <div style={{ textAlign: "right" }}>{vm.L.n75}</div>
                  </div>
                  {liste(vm.arbitrage).map((a, i_a) => (
                    <Fragment key={i_a}>
                      <div style={sx({ display: "grid", gridTemplateColumns: "28px minmax(0,1fr) 44px 44px 60px 58px 78px minmax(312px,max-content)", gap: "0 12px", padding: "12px 20px", borderBottom: "1px solid rgba(255,255,255,0.05)", alignItems: "center", borderLeft: `3px solid ${a.filetFlot ?? ""}`, background: `${a.fondFlot ?? ""}`, opacity: `${a.opacite ?? ""}` })}>
                        <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", color: "rgba(255,255,255,0.5)" }}>{a.rang}</div>
                        <div style={{ fontSize: "13.5px", fontWeight: "600", lineHeight: "1.3", minWidth: "0" }}>{a.nom}</div>
                        <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "12px", textAlign: "right", color: "rgba(255,255,255,0.7)" }}>
                          {a.valeur}
                        </div>
                        <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "12px", textAlign: "right", color: "rgba(255,255,255,0.7)" }}>
                          {a.risque}
                        </div>
                        <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "12px", textAlign: "right", color: "rgba(255,255,255,0.7)" }}>
                          {a.cout}
                        </div>
                        <div style={sx({ fontSize: "14px", fontWeight: "800", textAlign: "right", fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum','ss01'", letterSpacing: "-0.02em", color: `${a.scoreCouleur ?? ""}`, textShadow: `${a.scoreOmbre ?? ""}` })}>
                          {a.score}
                        </div>
                        <div style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11.5px", textAlign: "right", color: `${a.cumulCouleur ?? ""}` })}>
                          {a.cumul}
                        </div>
                        {vm.comiteEtape2 ? (
                          <div style={{ display: "flex", gap: "7px", justifyContent: "flex-end" }}>
                            {a.sorti ? (
                              <span style={sx({ display: "inline-block", padding: "6px 11px", fontSize: "10.5px", fontWeight: "700", letterSpacing: "0.5px", textTransform: "uppercase", whiteSpace: "nowrap", color: `${a.etatCouleur ?? ""}`, border: `1px solid ${a.etatBord ?? ""}` })}>
                                {a.etatDecision}
                              </span>
                            ) : null}
                            {a.nonSorti ? (
                              <>
                                <span onClick={a.financer} role="button" tabIndex={a.financer ? 0 : -1} aria-disabled={a.financer ? undefined : true} onKeyDown={clavier} style={sx({ padding: "6px 11px", border: `1px solid ${a.bordFinance ?? ""}`, background: `${a.fondFinance ?? ""}`, fontSize: "10.5px", fontWeight: "700", letterSpacing: "0.5px", textTransform: "uppercase", color: "#FFFFFF", cursor: "pointer", whiteSpace: "nowrap" })}>
                                  {vm.L.n76}
                                </span>
                                <span onClick={a.conditionner} role="button" tabIndex={a.conditionner ? 0 : -1} aria-disabled={a.conditionner ? undefined : true} onKeyDown={clavier} style={sx({ padding: "6px 11px", border: `1px solid ${a.bordCond ?? ""}`, background: `${a.fondCond ?? ""}`, fontSize: "10.5px", fontWeight: "700", letterSpacing: "0.5px", textTransform: "uppercase", color: "#FFFFFF", cursor: "pointer", whiteSpace: "nowrap" })}>
                                  {vm.L.n77}
                                </span>
                                <span onClick={a.reporter} role="button" tabIndex={a.reporter ? 0 : -1} aria-disabled={a.reporter ? undefined : true} onKeyDown={clavier} style={sx({ padding: "6px 11px", border: `1px solid ${a.bordRep ?? ""}`, background: `${a.fondRep ?? ""}`, fontSize: "10.5px", fontWeight: "700", letterSpacing: "0.5px", textTransform: "uppercase", color: "#FFFFFF", cursor: "pointer", whiteSpace: "nowrap" })}>
                                  {vm.L.n78}
                                </span>
                              </>
                            ) : null}
                          </div>
                        ) : null}
                        {vm.comiteEtape1 ? (
                          <div style={{ textAlign: "right" }}>
                            <span style={sx({ display: "inline-block", padding: "5px 11px", fontSize: "10.5px", fontWeight: "700", letterSpacing: "0.5px", textTransform: "uppercase", whiteSpace: "nowrap", color: `${a.etatCouleur ?? ""}`, border: `1px solid ${a.etatBord ?? ""}` })}>
                              {a.etatDecision}
                            </span>
                          </div>
                        ) : null}
                      </div>
                    </Fragment>
                  ))}
                </div>
              </div>
            </>
          ) : null}
          {vm.comiteCR ? (
            <div style={{ border: "1px solid #10B981", background: "rgba(16,185,129,0.06)", padding: "26px", display: "flex", flexDirection: "column", gap: "20px" }}>
              <div style={{ display: "flex", gap: "22px", flexWrap: "wrap", alignItems: "flex-start", justifyContent: "space-between" }}>
                <div style={{ minWidth: "0" }}>
                  <div style={{ fontSize: "17px", fontWeight: "800", marginBottom: "6px" }}>{vm.L.n79}</div>
                  <div style={{ fontSize: "13px", lineHeight: "1.6", color: "rgba(255,255,255,0.82)" }}>{vm.crResume}</div>
                </div>
                <span className="pl-hp" onClick={vm.ouvrirExport} role="button" tabIndex={vm.ouvrirExport ? 0 : -1} aria-disabled={vm.ouvrirExport ? undefined : true} onKeyDown={clavier} style={{ padding: "11px 18px", border: "1px solid #10B981", fontSize: "11.5px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase", cursor: "pointer", whiteSpace: "nowrap" }}>
                  {vm.L.n80}
                </span>
              </div>
              {vm.SC?.scenArreteVisible ? (
                <div style={{ borderLeft: "3px solid #10B981", background: "rgba(16,185,129,0.08)", padding: "14px 18px", display: "flex", flexDirection: "column", gap: "4px" }}>
                  <span style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "#10B981" }}>
                    {vm.SC?.scenArreteSur}
                  </span>
                  <span style={{ fontSize: "13px", lineHeight: "1.6", color: "rgba(255,255,255,0.88)", textWrap: "pretty" }}>
                    {vm.SC?.scenArreteTexte}
                  </span>
                </div>
              ) : null}
              {vm.crScenNonTraite ? (
                <div style={{ borderLeft: "3px solid #F59E0B", background: "rgba(245,158,11,0.08)", padding: "14px 18px", display: "flex", flexDirection: "column", gap: "4px" }}>
                  <span style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "#F59E0B" }}>
                    {vm.crScenSur}
                  </span>
                  <span style={{ fontSize: "13px", lineHeight: "1.6", color: "rgba(255,255,255,0.88)", textWrap: "pretty" }}>{vm.crScenTexte}</span>
                </div>
              ) : null}
              <div style={{ background: "#100A20", border: "1px solid rgba(255,255,255,0.08)" }}>
                {liste(vm.minutes).map((mi, i_mi) => (
                  <Fragment key={i_mi}>
                    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "8px 14px", alignItems: "center", padding: "13px 20px", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                      <div style={{ fontSize: "13.5px", fontWeight: "600", minWidth: "0", flex: "1 1 220px" }}>{mi.nom}</div>
                      <div style={{ textAlign: "right", flex: "0 1 auto", maxWidth: "100%" }}>
                        <span style={sx({ display: "inline-block", padding: "5px 11px", fontSize: "10.5px", fontWeight: "700", letterSpacing: "0.5px", textTransform: "uppercase", color: `${mi.couleur ?? ""}`, border: `1px solid ${mi.couleur ?? ""}` })}>
                          {mi.decision}
                        </span>
                      </div>
                    </div>
                  </Fragment>
                ))}
              </div>
              {vm.contesteVisible ? (
                <div style={{ border: "1px solid #F59E0B", borderLeft: "3px solid #F59E0B", background: "rgba(245,158,11,0.09)", padding: "22px", display: "flex", flexDirection: "column", gap: "16px" }}>
                  <div style={{ display: "flex", gap: "18px", flexWrap: "wrap", alignItems: "baseline", justifyContent: "space-between" }}>
                    <div style={{ minWidth: "0" }}>
                      <div style={{ fontSize: "14.5px", fontWeight: "800", marginBottom: "6px" }}>{vm.contesteQui}{" "}{vm.L.xar1}</div>
                      <div style={{ fontSize: "13px", lineHeight: "1.6", color: "rgba(255,255,255,0.84)", maxWidth: "640px" }}>{vm.contesteQuoi}</div>
                    </div>
                    <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", letterSpacing: "1.5px", textTransform: "uppercase", color: "#F59E0B", whiteSpace: "nowrap" }}>
                      {vm.L.xar2}{" "}{vm.contesteQuand}
                    </div>
                  </div>
                  {vm.contestOuvert ? (
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px,1fr))", gap: "12px" }}>
                      {liste(vm.reponses).map((rp, i_rp) => (
                        <Fragment key={i_rp}>
                          <div className="pl-hq" onClick={rp.choisir} role="button" tabIndex={rp.choisir ? 0 : -1} aria-disabled={rp.choisir ? undefined : true} onKeyDown={clavier} style={{ padding: "16px 18px", background: "#100A20", border: "1px solid rgba(255,255,255,0.14)", cursor: "pointer", display: "flex", flexDirection: "column", gap: "7px" }}>
                            <div style={{ fontSize: "12.5px", fontWeight: "700", letterSpacing: "0.6px", textTransform: "uppercase", color: "#FFFFFF" }}>
                              {rp.nom}
                            </div>
                            <div style={{ fontSize: "11.5px", lineHeight: "1.5", color: "rgba(255,255,255,0.62)" }}>{rp.detail}</div>
                          </div>
                        </Fragment>
                      ))}
                    </div>
                  ) : null}
                  {vm.contestTraite ? (
                    <div style={{ borderLeft: "3px solid #10B981", background: "rgba(16,185,129,0.08)", padding: "16px 18px", fontSize: "13px", lineHeight: "1.6", color: "rgba(255,255,255,0.88)" }}>
                      {vm.contestSuite}
                    </div>
                  ) : null}
                  {vm.explications ? (
                    <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", lineHeight: "1.6", color: "rgba(255,255,255,0.55)" }}>
                      {vm.L.n81}
                    </div>
                  ) : null}
                </div>
              ) : null}
              <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", lineHeight: "1.6", color: "rgba(255,255,255,0.6)" }}>
                {vm.crPied}
              </div>
            </div>
          ) : null}
        </div>
      ) : null}
    </>
  );
}
