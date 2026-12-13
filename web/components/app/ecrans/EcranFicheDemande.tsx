// Généré par outils/convertir-maquette.mjs depuis la maquette « PMO Lab App v7 » — section « FICHE DE DEMANDE ».
// Pour changer l'écran : modifier la maquette puis relancer la conversion (voir CLAUDE.md).

import { Fragment } from "react";
import { type Vals, clavier, liste, sx } from "../outils";

export default function EcranFicheDemande({ vm }: { vm: Vals }) {
  return (
    <>
      {vm.voirDemandeFiche ? (
        <div style={{ padding: "22px 26px 40px", display: "flex", flexDirection: "column", gap: "22px", animation: "app-in .35s cubic-bezier(.4,0,.2,1) both" }}>
          <div className="pl-h13" onClick={vm.fd?.retour} role="button" tabIndex={vm.fd?.retour ? 0 : -1} aria-disabled={vm.fd?.retour ? undefined : true} onKeyDown={clavier} style={{ alignSelf: "flex-start", fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", letterSpacing: "1.2px", textTransform: "uppercase", color: "rgba(255,255,255,0.55)", cursor: "pointer" }}>
            {vm.fd?.retourNom}
          </div>
          {vm.fd?.etatVisible ? (
            <div style={sx({ display: "flex", gap: "16px", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", padding: "16px 20px", border: `1px solid ${vm.fd?.etatCouleur ?? ""}`, background: `${vm.fd?.etatFond ?? ""}` })}>
              <div style={{ display: "flex", flexDirection: "column", gap: "5px", minWidth: "0", maxWidth: "720px" }}>
                <span style={sx({ fontSize: "14px", fontWeight: "800", color: `${vm.fd?.etatCouleur ?? ""}` })}>{vm.fd?.etatTitre}</span>
                <span style={{ fontSize: "13px", lineHeight: "1.55", color: "rgba(255,255,255,0.86)" }}>{vm.fd?.etatMotif}</span>
              </div>
              {vm.fd?.completerVisible ? (
                <span onClick={vm.fd?.completer} role="button" tabIndex={vm.fd?.completer ? 0 : -1} aria-disabled={vm.fd?.completer ? undefined : true} onKeyDown={clavier} style={{ padding: "12px 20px", border: "1px solid #F59E0B", background: "rgba(245,158,11,0.16)", fontSize: "11.5px", fontWeight: "800", letterSpacing: "1px", textTransform: "uppercase", color: "#FFFFFF", cursor: "pointer", whiteSpace: "nowrap" }}>
                  {vm.L.gq1}
                </span>
              ) : null}
              {vm.fd?.leverVisibleYe3 ? (
                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "8px", maxWidth: "380px" }}>
                  <span onClick={vm.fd?.leverYe3} title={vm.fd?.leverTitreYe3} data-geste="lever-refus" role="button" tabIndex={vm.fd?.leverYe3 ? 0 : -1} aria-disabled={vm.fd?.leverYe3 ? undefined : true} onKeyDown={clavier} style={sx({ padding: "12px 20px", border: `1px solid ${vm.fd?.leverBordYe3 ?? ""}`, background: `${vm.fd?.leverFondYe3 ?? ""}`, fontSize: "11.5px", fontWeight: "800", letterSpacing: "1px", textTransform: "uppercase", color: "#FFFFFF", cursor: `${vm.fd?.leverCurseurYe3 ?? ""}`, opacity: `${vm.fd?.leverOpaciteYe3 ?? ""}`, whiteSpace: "nowrap" })}>
                    {vm.L.ye31}
                  </span>
                  {vm.fd?.leverRaisonVisibleYe3 ? (
                    <div data-raison="lever-refus" style={{ fontSize: "12px", lineHeight: "1.5", color: "rgba(255,255,255,0.72)" }}>
                      {vm.fd?.leverRaisonYe3}
                    </div>
                  ) : null}
                </div>
              ) : null}
              {vm.fd?.leverMotifVisibleYe3 ? (
                <div style={{ flex: "1 1 100%", display: "flex", flexDirection: "column", gap: "10px", padding: "16px 18px", border: "1px solid #EF4444", background: "rgba(255,255,255,0.02)" }}>
                  <div style={{ fontSize: "12.5px", lineHeight: "1.5", color: "#FFFFFF", fontWeight: "700" }}>{vm.L.ye32}</div>
                  <textarea rows={3} value={vm.fd?.leverMotifYe3 ?? ""} onChange={vm.fd?.saisirLeverYe3} aria-label={vm.L.ye32} style={{ width: "100%", boxSizing: "border-box", padding: "11px 13px", background: "#0A0416", border: "1px solid rgba(255,255,255,0.18)", color: "#FFFFFF", fontFamily: "inherit", fontSize: "13px", lineHeight: "1.55", resize: "vertical" }} />
                  <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", alignItems: "center" }}>
                    <span onClick={vm.fd?.confirmerLeverYe3} role="button" tabIndex={vm.fd?.confirmerLeverYe3 ? 0 : -1} aria-disabled={vm.fd?.confirmerLeverYe3 ? undefined : true} onKeyDown={clavier} style={sx({ padding: "12px 20px", background: `${vm.fd?.leverFondOkYe3 ?? ""}`, border: "1px solid #00D9FF", color: `${vm.fd?.leverTexteOkYe3 ?? ""}`, fontSize: "12px", fontWeight: "800", letterSpacing: "1px", textTransform: "uppercase", cursor: "pointer" })}>
                      {vm.L.ye33}
                    </span>
                    <span onClick={vm.fd?.annulerLeverYe3} role="button" tabIndex={vm.fd?.annulerLeverYe3 ? 0 : -1} aria-disabled={vm.fd?.annulerLeverYe3 ? undefined : true} onKeyDown={clavier} style={{ padding: "12px 20px", border: "1px solid rgba(255,255,255,0.24)", fontSize: "12px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase", cursor: "pointer" }}>
                      {vm.L.n202}
                    </span>
                    <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.6)" }}>{vm.fd?.leverAideYe3}</span>
                  </div>
                </div>
              ) : null}
            </div>
          ) : null}
          {vm.fd?.projetCreeVisible ? (
            <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", padding: "16px 20px", border: "1px solid #10B981", background: "rgba(16,185,129,0.08)" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "5px", minWidth: "0" }}>
                <span style={{ fontSize: "14px", fontWeight: "800", color: "#10B981" }}>{vm.L.gq35}</span>
                <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11.5px", color: "rgba(255,255,255,0.78)" }}>
                  {vm.fd?.projetCreeDetail}
                </span>
              </div>
              <span onClick={vm.fd?.allerPortefeuille} role="button" tabIndex={vm.fd?.allerPortefeuille ? 0 : -1} aria-disabled={vm.fd?.allerPortefeuille ? undefined : true} onKeyDown={clavier} style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", letterSpacing: "1px", textTransform: "uppercase", color: "#10B981", cursor: "pointer", borderBottom: "1px dotted rgba(16,185,129,0.6)", whiteSpace: "nowrap" }}>
                {vm.L.gq36}
              </span>
            </div>
          ) : null}
          <div style={{ display: "flex", justifyContent: "space-between", gap: "24px", flexWrap: "wrap", alignItems: "flex-start", paddingBottom: "20px", borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px", minWidth: "0", maxWidth: "640px" }}>
              <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", letterSpacing: "2px", textTransform: "uppercase", color: "#00D9FF" }}>
                {vm.L.fd2}
              </div>
              <div style={{ fontSize: "24px", fontWeight: "800", letterSpacing: "-0.3px", lineHeight: "1.2", textWrap: "balance", overflowWrap: "anywhere" }}>
                {vm.fd?.nom}
              </div>
              <div style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11.5px", color: `${vm.fd?.gateCouleur ?? ""}` })}>
                {vm.fd?.gate}{" · "}{vm.fd?.gateNom}
              </div>
            </div>
            <div style={{ display: "flex", gap: "26px", flexWrap: "wrap", flex: "none" }}>
              <div>
                <div style={{ fontSize: "20px", fontWeight: "800", fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum','ss01'", color: "#FFFFFF" }}>
                  {vm.fd?.valeur}
                </div>
                <div style={{ fontSize: "10px", letterSpacing: "1.4px", textTransform: "uppercase", color: "rgba(255,255,255,0.55)", marginTop: "4px" }}>
                  {vm.L.n67}
                </div>
              </div>
              <div>
                <div style={{ fontSize: "20px", fontWeight: "800", fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum','ss01'", color: "#FFFFFF" }}>
                  {vm.fd?.cout}
                </div>
                <div style={{ fontSize: "10px", letterSpacing: "1.4px", textTransform: "uppercase", color: "rgba(255,255,255,0.55)", marginTop: "4px" }}>
                  {vm.L.n135}
                </div>
              </div>
              <div>
                <div style={sx({ fontSize: "20px", fontWeight: "800", fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum','ss01'", color: `${vm.fd?.scoreCouleur ?? ""}` })}>
                  {vm.fd?.score}
                </div>
                <div style={{ fontSize: "10px", letterSpacing: "1.4px", textTransform: "uppercase", color: "rgba(255,255,255,0.55)", marginTop: "4px" }}>
                  {vm.L.n73}
                </div>
              </div>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px,1fr))", gap: "2px", background: "#1A1230" }}>
            <div style={{ padding: "16px 18px", background: "#100A20", display: "flex", flexDirection: "column", gap: "5px" }}>
              <div style={{ fontSize: "10px", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.5)" }}>{vm.L.fd3}</div>
              <div style={{ fontSize: "13px", fontWeight: "700" }}>{vm.fd?.demandeur}</div>
            </div>
            <div style={{ padding: "16px 18px", background: "#100A20", display: "flex", flexDirection: "column", gap: "5px" }}>
              <div style={{ fontSize: "10px", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.5)" }}>{vm.L.fd4}</div>
              <div style={{ fontSize: "13px", fontWeight: "700" }}>{vm.fd?.sponsor}</div>
            </div>
            <div style={{ padding: "16px 18px", background: "#100A20", display: "flex", flexDirection: "column", gap: "5px" }}>
              <div style={{ fontSize: "10px", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.5)" }}>{vm.L.fd5}</div>
              <div style={{ fontSize: "13px", fontWeight: "700" }}>{vm.fd?.canal}</div>
              <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", color: "rgba(255,255,255,0.5)" }}>{vm.fd?.date}</div>
            </div>
            <div style={{ padding: "16px 18px", background: "#100A20", display: "flex", flexDirection: "column", gap: "5px" }}>
              <div style={{ fontSize: "10px", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.5)" }}>{vm.L.fd6}</div>
              <div style={{ fontSize: "13px", fontWeight: "700" }}>{vm.fd?.instance}</div>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "#00D9FF" }}>
                {vm.L.gq10}
              </div>
              {vm.fd?.completerVisible ? (
                <span onClick={vm.fd?.completer} role="button" tabIndex={vm.fd?.completer ? 0 : -1} aria-disabled={vm.fd?.completer ? undefined : true} onKeyDown={clavier} style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", letterSpacing: "1px", textTransform: "uppercase", color: "#00D9FF", cursor: "pointer", borderBottom: "1px dotted rgba(0,217,255,0.5)" }}>
                  {vm.L.gq1}{" →"}
                </span>
              ) : null}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px,1fr))", gap: "2px", background: "#1A1230" }}>
              <div style={{ padding: "16px 18px", background: "#100A20", display: "flex", flexDirection: "column", gap: "5px" }}>
                <div style={{ fontSize: "10px", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.5)" }}>{vm.L.gq11}</div>
                <div style={{ fontSize: "13px", fontWeight: "700" }}>{vm.fd?.sOrdre}</div>
              </div>
              <div style={{ padding: "16px 18px", background: "#100A20", display: "flex", flexDirection: "column", gap: "5px" }}>
                <div style={{ fontSize: "10px", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.5)" }}>{vm.L.gq12}</div>
                <div style={{ fontSize: "13px", fontWeight: "700", fontVariantNumeric: "tabular-nums" }}>{vm.fd?.sUtilisateurs}</div>
              </div>
              <div style={{ padding: "16px 18px", background: "#100A20", display: "flex", flexDirection: "column", gap: "5px" }}>
                <div style={{ fontSize: "10px", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.5)" }}>{vm.L.gq13}</div>
                <div style={{ fontSize: "13px", fontWeight: "700" }}>{vm.fd?.sImpacts}</div>
              </div>
              <div style={{ padding: "16px 18px", background: "#100A20", display: "flex", flexDirection: "column", gap: "5px" }}>
                <div style={{ fontSize: "10px", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.5)" }}>{vm.L.gq14}</div>
                <div style={{ fontSize: "13px", fontWeight: "700" }}>{vm.fd?.sCharge}</div>
              </div>
            </div>
            {vm.fd?.piecesVisibles ? (
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", alignItems: "center" }}>
                <span style={{ fontSize: "10px", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.5)" }}>{vm.L.gq5}</span>
                {liste(vm.fd?.pieces).map((pj, i_pj) => (
                  <Fragment key={i_pj}>
                    <span style={{ display: "inline-flex", gap: "8px", alignItems: "baseline", padding: "7px 12px", border: "1px solid rgba(255,255,255,0.16)", background: "#100A20", fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", color: "#FFFFFF" }}>
                      {pj.nom}
                      <span style={{ color: "rgba(255,255,255,0.5)" }}>{pj.taille}</span>
                    </span>
                  </Fragment>
                ))}
              </div>
            ) : null}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px,1fr))", gap: "16px" }}>
            <div style={{ border: "1px solid rgba(255,255,255,0.1)", background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)", padding: "20px 22px", display: "flex", flexDirection: "column", gap: "9px" }}>
              <div style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "#00D9FF" }}>
                {vm.L.fd7}
              </div>
              <div style={{ fontSize: "13.5px", lineHeight: "1.6", color: "rgba(255,255,255,0.86)", textWrap: "pretty" }}>{vm.fd?.probleme}</div>
            </div>
            <div style={{ borderLeft: "3px solid #F59E0B", background: "rgba(245,158,11,0.07)", padding: "20px 22px", display: "flex", flexDirection: "column", gap: "9px" }}>
              <div style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "#F59E0B" }}>
                {vm.L.fd8}
              </div>
              <div style={{ fontSize: "13.5px", lineHeight: "1.6", color: "rgba(255,255,255,0.86)", textWrap: "pretty" }}>{vm.fd?.sansRien}</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", alignItems: "center", padding: "14px 18px", border: "1px solid rgba(0,217,255,0.24)", background: "rgba(0,217,255,0.04)" }}>
            <span style={{ fontSize: "10px", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.55)" }}>{vm.L.fd9}</span>
            <span style={{ fontSize: "13px", fontWeight: "700", color: "#FFFFFF" }}>{vm.fd?.enjeu}</span>
          </div>
          {vm.fd?.nonNoteeVisible ? (
            <div style={{ borderLeft: "3px solid #00D9FF", background: "rgba(0,217,255,0.06)", padding: "20px 22px", display: "flex", flexDirection: "column", gap: "10px" }}>
              <div style={{ fontSize: "14px", fontWeight: "800" }}>{vm.L.fd29}</div>
              <div style={{ fontSize: "13px", lineHeight: "1.6", color: "rgba(255,255,255,0.82)", maxWidth: "760px" }}>{vm.L.fd30}</div>
              {vm.fd?.manquantsVisibles ? (
                <div style={{ display: "flex", flexDirection: "column", gap: "6px", marginTop: "4px" }}>
                  <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.5)" }}>
                    {vm.L.fd31}
                  </div>
                  {liste(vm.fd?.manquants).map((mq, i_mq) => (
                    <Fragment key={i_mq}>
                      <div style={{ display: "grid", gridTemplateColumns: "14px minmax(0,1fr)", gap: "10px", alignItems: "baseline" }}>
                        <span style={{ fontSize: "11px", color: "rgba(255,255,255,0.4)" }}>□</span>
                        <span style={{ fontSize: "12.5px", lineHeight: "1.5", color: "rgba(255,255,255,0.8)" }}>{mq.texte}</span>
                      </div>
                    </Fragment>
                  ))}
                </div>
              ) : null}
              {vm.fd?.completerVisible ? (
                <span className="pl-h7" onClick={vm.fd?.completer} role="button" tabIndex={vm.fd?.completer ? 0 : -1} aria-disabled={vm.fd?.completer ? undefined : true} onKeyDown={clavier} style={{ alignSelf: "flex-start", marginTop: "6px", padding: "11px 18px", border: "1px solid rgba(0,217,255,0.5)", background: "rgba(0,217,255,0.1)", fontSize: "11px", fontWeight: "800", letterSpacing: "1px", textTransform: "uppercase", color: "#FFFFFF", cursor: "pointer" }}>
                  {vm.L.gq1}
                </span>
              ) : null}
            </div>
          ) : null}
          {vm.fd?.noterVisible ? (
            <div style={{ border: "1px solid rgba(0,217,255,0.45)", background: "rgba(0,217,255,0.05)", padding: "22px 24px", display: "flex", flexDirection: "column", gap: "16px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <div style={{ fontSize: "15px", fontWeight: "800" }}>{vm.L.gq15}</div>
                {vm.explications ? (
                  <div style={{ fontSize: "13px", lineHeight: "1.6", color: "rgba(255,255,255,0.78)", maxWidth: "760px" }}>{vm.L.gq16}</div>
                ) : null}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <div style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "#00D9FF" }}>
                  {vm.L.fd10}
                </div>
                <div style={{ border: "1px solid rgba(255,255,255,0.1)", background: "#100A20", overflowX: "auto" }}>
                  <div style={{ minWidth: "820px" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1.1fr) 56px 72px minmax(0,1.4fr) minmax(0,1fr)", gap: "0 14px", padding: "10px 18px", borderBottom: "1px solid rgba(255,255,255,0.1)", background: "#0D0719", fontSize: "10px", fontWeight: "700", letterSpacing: "0.8px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)" }}>
                      <div>{vm.L.fd11}</div>
                      <div style={{ textAlign: "right" }}>{vm.L.fd12}</div>
                      <div style={{ textAlign: "right" }}>{vm.L.fd13}</div>
                      <div>{vm.L.gq18}</div>
                      <div>{vm.L.gq19}</div>
                    </div>
                    {liste(vm.fd?.notesV).map((nv, i_nv) => (
                      <Fragment key={i_nv}>
                        <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1.1fr) 56px 72px minmax(0,1.4fr) minmax(0,1fr)", gap: "0 14px", padding: "10px 18px", borderBottom: "1px solid rgba(255,255,255,0.05)", alignItems: "center" }}>
                          <div style={{ fontSize: "12.5px", fontWeight: "600", lineHeight: "1.4" }}>{nv.nom}</div>
                          <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11.5px", textAlign: "right", color: "rgba(255,255,255,0.55)" }}>
                            {nv.poids}
                          </div>
                          <div style={{ display: "flex", flexDirection: "column", gap: "4px", minWidth: "0" }}>
                            <input type="text" inputMode="decimal" data-note={nv.cle} aria-invalid={nv.invalide} value={nv.note ?? ""} onChange={nv.saisirNote} onBlur={nv.quitterNote} onKeyDown={nv.clavierNote} placeholder="1–10" style={sx({ width: "100%", boxSizing: "border-box", padding: "8px 10px", background: "#0A0416", border: `1px solid ${nv.bord ?? ""}`, color: "#FFFFFF", fontFamily: "var(--font-plex-mono), monospace", fontSize: "13px", textAlign: "right" })} />
                            {nv.erreurVisible ? (
                              <span style={{ fontSize: "10.5px", lineHeight: "1.3", color: "#EF4444" }}>{nv.erreur}</span>
                            ) : null}
                          </div>
                          <input type="text" value={nv.preuve ?? ""} onChange={nv.saisirPreuve} placeholder={vm.L.gq51} style={{ width: "100%", boxSizing: "border-box", padding: "8px 10px", background: "#0A0416", border: "1px solid rgba(255,255,255,0.18)", color: "#FFFFFF", fontFamily: "inherit", fontSize: "12.5px" }} />
                          <input type="text" value={nv.source ?? ""} onChange={nv.saisirSource} placeholder={vm.L.gq52} style={{ width: "100%", boxSizing: "border-box", padding: "8px 10px", background: "#0A0416", border: "1px solid rgba(255,255,255,0.18)", color: "#FFFFFF", fontFamily: "var(--font-plex-mono), monospace", fontSize: "11.5px" }} />
                        </div>
                      </Fragment>
                    ))}
                  </div>
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <div style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "#00D9FF" }}>
                  {vm.L.fd18}
                </div>
                <div style={{ border: "1px solid rgba(255,255,255,0.1)", background: "#100A20", overflowX: "auto" }}>
                  <div style={{ minWidth: "820px" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1.1fr) 56px 72px minmax(0,1.4fr) minmax(0,1fr)", gap: "0 14px", padding: "10px 18px", borderBottom: "1px solid rgba(255,255,255,0.1)", background: "#0D0719", fontSize: "10px", fontWeight: "700", letterSpacing: "0.8px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)" }}>
                      <div>{vm.L.fd11}</div>
                      <div style={{ textAlign: "right" }}>{vm.L.fd12}</div>
                      <div style={{ textAlign: "right" }}>{vm.L.fd13}</div>
                      <div>{vm.L.gq18}</div>
                      <div>{vm.L.gq19}</div>
                    </div>
                    {liste(vm.fd?.notesC).map((nc, i_nc) => (
                      <Fragment key={i_nc}>
                        <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1.1fr) 56px 72px minmax(0,1.4fr) minmax(0,1fr)", gap: "0 14px", padding: "10px 18px", borderBottom: "1px solid rgba(255,255,255,0.05)", alignItems: "center" }}>
                          <div style={{ fontSize: "12.5px", fontWeight: "600", lineHeight: "1.4" }}>{nc.nom}</div>
                          <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11.5px", textAlign: "right", color: "rgba(255,255,255,0.55)" }}>
                            {nc.poids}
                          </div>
                          <div style={{ display: "flex", flexDirection: "column", gap: "4px", minWidth: "0" }}>
                            <input type="text" inputMode="decimal" data-note={nc.cle} aria-invalid={nc.invalide} value={nc.note ?? ""} onChange={nc.saisirNote} onBlur={nc.quitterNote} onKeyDown={nc.clavierNote} placeholder="1–10" style={sx({ width: "100%", boxSizing: "border-box", padding: "8px 10px", background: "#0A0416", border: `1px solid ${nc.bord ?? ""}`, color: "#FFFFFF", fontFamily: "var(--font-plex-mono), monospace", fontSize: "13px", textAlign: "right" })} />
                            {nc.erreurVisible ? (
                              <span style={{ fontSize: "10.5px", lineHeight: "1.3", color: "#EF4444" }}>{nc.erreur}</span>
                            ) : null}
                          </div>
                          <input type="text" value={nc.preuve ?? ""} onChange={nc.saisirPreuve} placeholder={vm.L.gq51} style={{ width: "100%", boxSizing: "border-box", padding: "8px 10px", background: "#0A0416", border: "1px solid rgba(255,255,255,0.18)", color: "#FFFFFF", fontFamily: "inherit", fontSize: "12.5px" }} />
                          <input type="text" value={nc.source ?? ""} onChange={nc.saisirSource} placeholder={vm.L.gq52} style={{ width: "100%", boxSizing: "border-box", padding: "8px 10px", background: "#0A0416", border: "1px solid rgba(255,255,255,0.18)", color: "#FFFFFF", fontFamily: "var(--font-plex-mono), monospace", fontSize: "11.5px" }} />
                        </div>
                      </Fragment>
                    ))}
                  </div>
                </div>
              </div>
              <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", alignItems: "center" }}>
                <span onClick={vm.fd?.enregistrerNotation} role="button" tabIndex={vm.fd?.enregistrerNotation ? 0 : -1} aria-disabled={vm.fd?.enregistrerNotation ? undefined : true} onKeyDown={clavier} style={sx({ padding: "13px 22px", background: `${vm.fd?.fondNoter ?? ""}`, border: "1px solid #00D9FF", color: `${vm.fd?.texteNoter ?? ""}`, fontSize: "12px", fontWeight: "800", letterSpacing: "1px", textTransform: "uppercase", cursor: `${vm.fd?.curseurNoter ?? ""}` })}>
                  {vm.L.gq17}
                </span>
                <span style={sx({ fontSize: "12.5px", lineHeight: "1.5", color: `${vm.fd?.aideNoterCouleur ?? ""}`, maxWidth: "560px" })}>
                  {vm.fd?.aideNoter}
                </span>
              </div>
            </div>
          ) : null}
          {vm.fd?.noteeVisible ? (
            <>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", alignItems: "baseline", justifyContent: "space-between" }}>
                  <div style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "#00D9FF" }}>
                    {vm.L.fd10}
                  </div>
                  <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", color: "rgba(255,255,255,0.5)" }}>
                    {vm.fd?.formule}
                  </div>
                </div>
                <div style={{ border: "1px solid rgba(255,255,255,0.1)", background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)", overflowX: "auto" }}>
                  <div style={{ minWidth: "880px" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1.1fr) 62px 62px 62px minmax(0,1.5fr)", gap: "0 14px", padding: "11px 20px", borderBottom: "1px solid rgba(255,255,255,0.1)", background: "#0D0719", fontSize: "10px", fontWeight: "700", letterSpacing: "0.8px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)" }}>
                      <div>{vm.L.fd11}</div>
                      <div style={{ textAlign: "right" }}>{vm.L.fd12}</div>
                      <div style={{ textAlign: "right" }}>{vm.L.fd13}</div>
                      <div style={{ textAlign: "right" }}>{vm.L.fd14}</div>
                      <div>{vm.L.fd15}</div>
                    </div>
                    {liste(vm.fd?.lignesV).map((lv, i_lv) => (
                      <Fragment key={i_lv}>
                        <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1.1fr) 62px 62px 62px minmax(0,1.5fr)", gap: "0 14px", padding: "13px 20px", borderBottom: "1px solid rgba(255,255,255,0.05)", alignItems: "start" }}>
                          <div style={{ fontSize: "12.5px", fontWeight: "600", lineHeight: "1.4" }}>{lv.nom}</div>
                          <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11.5px", textAlign: "right", color: "rgba(255,255,255,0.55)" }}>
                            {lv.poids}
                          </div>
                          <div style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "12px", fontWeight: "700", textAlign: "right", color: `${lv.couleur ?? ""}` })}>
                            {lv.note}
                          </div>
                          <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11.5px", textAlign: "right", color: "rgba(255,255,255,0.7)" }}>
                            {lv.pesee}
                          </div>
                          <div style={{ display: "flex", flexDirection: "column", gap: "4px", minWidth: "0" }}>
                            <div style={{ fontSize: "12px", lineHeight: "1.5", color: "rgba(255,255,255,0.8)", textWrap: "pretty" }}>{lv.preuve}</div>
                            <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", color: "rgba(0,217,255,0.7)" }}>
                              {lv.source}
                            </div>
                          </div>
                        </div>
                      </Fragment>
                    ))}
                    <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1.1fr) 62px 62px 62px minmax(0,1.5fr)", gap: "0 14px", padding: "12px 20px", background: "#0D0719", alignItems: "baseline" }}>
                      <div style={{ fontSize: "11px", fontWeight: "800", letterSpacing: "1px", textTransform: "uppercase", color: "rgba(255,255,255,0.7)" }}>
                        {vm.L.fd16}
                      </div>
                      <div />
                      <div />
                      <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "13px", fontWeight: "800", textAlign: "right", color: "#FFFFFF" }}>
                        {vm.fd?.totalV}
                      </div>
                      <div style={{ fontSize: "11.5px", color: "rgba(255,255,255,0.6)" }}>{vm.L.fd17}</div>
                    </div>
                  </div>
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", alignItems: "baseline", justifyContent: "space-between" }}>
                  <div style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "#00D9FF" }}>
                    {vm.L.fd18}
                  </div>
                  <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", color: "rgba(255,255,255,0.5)" }}>
                    {vm.L.fd19}{" "}{vm.fd?.budget}{" · "}{vm.L.fd20}{" "}{vm.fd?.run}
                  </div>
                </div>
                <div style={{ border: "1px solid rgba(255,255,255,0.1)", background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)", overflowX: "auto" }}>
                  <div style={{ minWidth: "880px" }}>
                    {liste(vm.fd?.lignesC).map((lc, i_lc) => (
                      <Fragment key={i_lc}>
                        <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1.1fr) 62px 62px 62px minmax(0,1.5fr)", gap: "0 14px", padding: "13px 20px", borderBottom: "1px solid rgba(255,255,255,0.05)", alignItems: "start" }}>
                          <div style={{ fontSize: "12.5px", fontWeight: "600", lineHeight: "1.4" }}>{lc.nom}</div>
                          <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11.5px", textAlign: "right", color: "rgba(255,255,255,0.55)" }}>
                            {lc.poids}
                          </div>
                          <div style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "12px", fontWeight: "700", textAlign: "right", color: `${lc.couleur ?? ""}` })}>
                            {lc.note}
                          </div>
                          <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11.5px", textAlign: "right", color: "rgba(255,255,255,0.7)" }}>
                            {lc.pesee}
                          </div>
                          <div style={{ display: "flex", flexDirection: "column", gap: "4px", minWidth: "0" }}>
                            <div style={{ fontSize: "12px", lineHeight: "1.5", color: "rgba(255,255,255,0.8)", textWrap: "pretty" }}>{lc.preuve}</div>
                            <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", color: "rgba(0,217,255,0.7)" }}>
                              {lc.source}
                            </div>
                          </div>
                        </div>
                      </Fragment>
                    ))}
                    <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1.1fr) 62px 62px 62px minmax(0,1.5fr)", gap: "0 14px", padding: "12px 20px", background: "#0D0719", alignItems: "baseline" }}>
                      <div style={{ fontSize: "11px", fontWeight: "800", letterSpacing: "1px", textTransform: "uppercase", color: "rgba(255,255,255,0.7)" }}>
                        {vm.L.fd16}
                      </div>
                      <div />
                      <div />
                      <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "13px", fontWeight: "800", textAlign: "right", color: "#FFFFFF" }}>
                        {vm.fd?.totalC}
                      </div>
                      <div style={{ fontSize: "11.5px", color: "rgba(255,255,255,0.6)" }}>{vm.L.fd21}</div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : null}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px,1fr))", gap: "16px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <div style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "#00D9FF" }}>
                {vm.L.fd22}
              </div>
              <div style={{ border: "1px solid rgba(255,255,255,0.1)", background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)" }}>
                {liste(vm.fd?.etapes).map((et, i_et) => (
                  <Fragment key={i_et}>
                    <div style={sx({ display: "grid", gridTemplateColumns: "52px 16px minmax(0,1fr)", gap: "12px", alignItems: "baseline", padding: "12px 18px", borderBottom: "1px solid rgba(255,255,255,0.05)", opacity: `${et.opacite ?? ""}` })}>
                      <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", color: "rgba(255,255,255,0.55)" }}>{et.date}</span>
                      <span style={sx({ fontSize: "11px", color: `${et.couleur ?? ""}` })}>{et.marque}</span>
                      <span style={{ fontSize: "12.5px", lineHeight: "1.5", color: "rgba(255,255,255,0.84)" }}>{et.texte}</span>
                    </div>
                  </Fragment>
                ))}
              </div>
            </div>
            {vm.fd?.critVisibles ? (
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "#F59E0B" }}>
                  {vm.L.fd23}
                </div>
                <div style={{ border: "1px solid rgba(245,158,11,0.35)", background: "rgba(245,158,11,0.05)", padding: "18px 20px", display: "flex", flexDirection: "column", gap: "11px" }}>
                  <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", color: "#F59E0B" }}>{vm.fd?.porteSuivante}</div>
                  {liste(vm.fd?.critSuiv).map((cs, i_cs) => (
                    <Fragment key={i_cs}>
                      <div style={{ display: "grid", gridTemplateColumns: "14px minmax(0,1fr)", gap: "11px", alignItems: "baseline" }}>
                        <span style={{ fontSize: "11px", color: "rgba(255,255,255,0.4)" }}>□</span>
                        <div style={{ display: "flex", flexDirection: "column", gap: "3px", minWidth: "0" }}>
                          <span style={{ fontSize: "12.5px", lineHeight: "1.5", color: "rgba(255,255,255,0.84)" }}>{cs.texte}</span>
                          {cs.detailVisible ? (
                            <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", lineHeight: "1.5", color: "#F59E0B" }}>
                              {cs.detail}
                            </span>
                          ) : null}
                        </div>
                      </div>
                    </Fragment>
                  ))}
                  {vm.fd?.critRien ? (
                    <div style={{ fontSize: "12.5px", lineHeight: "1.5", color: "#10B981" }}>{vm.L.xin1}</div>
                  ) : null}
                  {vm.fd?.critRefusVisibleYe3 ? (
                    <div data-raison="demande-refusee" style={{ fontSize: "12.5px", lineHeight: "1.5", color: "#EF4444" }}>{vm.fd?.critRefusYe3}</div>
                  ) : null}
                  {vm.fd?.promouvoirVisible ? (
                    <span className="pl-h7" onClick={vm.fd?.promouvoir} role="button" tabIndex={vm.fd?.promouvoir ? 0 : -1} aria-disabled={vm.fd?.promouvoir ? undefined : true} onKeyDown={clavier} style={{ alignSelf: "flex-start", marginTop: "4px", padding: "11px 18px", border: "1px solid rgba(0,217,255,0.5)", background: "rgba(0,217,255,0.1)", fontSize: "11px", fontWeight: "800", letterSpacing: "1px", textTransform: "uppercase", color: "#FFFFFF", cursor: "pointer" }}>
                      {vm.L.fd24}
                    </span>
                  ) : null}
                </div>
              </div>
            ) : null}
          </div>
          {vm.fd?.engagerVisible ? (
            <div style={{ border: "1px solid rgba(245,158,11,0.55)", background: "rgba(245,158,11,0.06)", padding: "22px 24px", display: "flex", flexDirection: "column", gap: "14px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <div style={{ fontSize: "15px", fontWeight: "800" }}>{vm.L.gq55}</div>
                {vm.explications ? (
                  <>
                    {vm.fd?.engExplicVisibleYe3 ? (
                      <div style={{ fontSize: "13px", lineHeight: "1.6", color: "rgba(255,255,255,0.78)", maxWidth: "760px" }}>{vm.L.gq56}</div>
                    ) : null}
                  </>
                ) : null}
                <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", lineHeight: "1.6", color: "rgba(255,255,255,0.7)" }}>
                  {vm.fd?.engagerResume}
                </div>
                {vm.fd?.engDejaVisible ? (
                  <div style={{ fontSize: "12.5px", lineHeight: "1.5", color: "#F59E0B" }}>{vm.fd?.engDeja}</div>
                ) : null}
              </div>
              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                {liste(vm.fd?.engIssues).map((ei, i_ei) => (
                  <Fragment key={i_ei}>
                    <span onClick={ei.choisir} role="button" tabIndex={ei.choisir ? 0 : -1} aria-disabled={ei.choisir ? undefined : true} onKeyDown={clavier} style={sx({ padding: "11px 16px", border: `1px solid ${ei.bord ?? ""}`, background: `${ei.fond ?? ""}`, fontSize: "12.5px", fontWeight: `${ei.poids ?? ""}`, color: "#FFFFFF", cursor: "pointer" })}>
                      {ei.nom}
                    </span>
                  </Fragment>
                ))}
              </div>
              {vm.fd?.engFautesVisibleYe3 ? (
                <div data-raison="financement" style={{ fontSize: "12.5px", lineHeight: "1.55", color: "#F59E0B", maxWidth: "760px" }}>
                  {vm.fd?.engFautesYe3}
                </div>
              ) : null}
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.7)" }}>{vm.fd?.engMotifTitre}</div>
                <textarea rows={2} value={vm.fd?.engMotif ?? ""} onChange={vm.fd?.saisirEngMotif} style={{ width: "100%", boxSizing: "border-box", padding: "10px 12px", background: "#0A0416", border: "1px solid rgba(255,255,255,0.18)", color: "#FFFFFF", fontFamily: "inherit", fontSize: "13px", lineHeight: "1.5", resize: "vertical" }} />
              </div>
              <span onClick={vm.fd?.confirmerEngagement} role="button" tabIndex={vm.fd?.confirmerEngagement ? 0 : -1} aria-disabled={vm.fd?.confirmerEngagement ? undefined : true} onKeyDown={clavier} style={sx({ alignSelf: "flex-start", padding: "13px 22px", background: `${vm.fd?.engFond ?? ""}`, border: "1px solid #00D9FF", color: `${vm.fd?.engTexte ?? ""}`, fontSize: "12px", fontWeight: "800", letterSpacing: "1px", textTransform: "uppercase", cursor: "pointer" })}>
                {vm.L.gq57}
              </span>
            </div>
          ) : null}
          {vm.fd?.engagerRefusVisible ? (
            <div style={{ border: "1px solid rgba(255,255,255,0.16)", background: "rgba(255,255,255,0.03)", padding: "18px 22px", display: "flex", flexDirection: "column", gap: "6px" }}>
              <div style={{ fontSize: "13.5px", fontWeight: "700", lineHeight: "1.55", maxWidth: "760px" }}>{vm.fd?.engagerRefus}</div>
            </div>
          ) : null}
          {vm.fd?.representerVisible ? (
            <div style={{ border: "1px solid rgba(245,158,11,0.45)", background: "rgba(245,158,11,0.05)", padding: "20px 22px", display: "flex", flexDirection: "column", gap: "12px" }}>
              <div style={{ fontSize: "14.5px", fontWeight: "800" }}>{vm.L.xin2}</div>
              <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", lineHeight: "1.6", color: "rgba(255,255,255,0.72)" }}>
                {vm.fd?.representerTexte}
              </div>
              {vm.explications ? (
                <div style={{ fontSize: "12.5px", lineHeight: "1.6", color: "rgba(255,255,255,0.66)", maxWidth: "720px" }}>{vm.L.xin4}</div>
              ) : null}
              {vm.fd?.representerBouton ? (
                <span onClick={vm.fd?.representer} role="button" tabIndex={vm.fd?.representer ? 0 : -1} aria-disabled={vm.fd?.representer ? undefined : true} onKeyDown={clavier} style={{ alignSelf: "flex-start", padding: "12px 20px", border: "1px solid #F59E0B", background: "rgba(245,158,11,0.14)", color: "#FFFFFF", fontSize: "11.5px", fontWeight: "800", letterSpacing: "1px", textTransform: "uppercase", cursor: "pointer" }}>
                  {vm.L.xin3}
                </span>
              ) : null}
            </div>
          ) : null}
          {vm.fd?.bcVisible ? (
            <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
              <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", alignItems: "baseline", justifyContent: "space-between" }}>
                <div style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "#00D9FF" }}>
                  {vm.L.gq44}
                </div>
                {vm.fd?.bcLecture ? (
                  <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", color: "rgba(255,255,255,0.5)" }}>
                    {vm.L.gq48}
                  </div>
                ) : null}
              </div>
              {liste(vm.fd?.bcGroupes).map((bg, i_bg) => (
                <Fragment key={i_bg}>
                  <div style={sx({ display: "flex", flexDirection: "column", gap: "12px", borderLeft: `3px solid ${bg.filet ?? ""}`, paddingLeft: "18px" })}>
                    <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", alignItems: "baseline", justifyContent: "space-between" }}>
                      <div style={{ display: "flex", flexDirection: "column", gap: "5px", minWidth: "0" }}>
                        <span style={{ fontSize: "14.5px", fontWeight: "800", letterSpacing: "-0.1px" }}>{bg.titre}</span>
                        {vm.explications ? (
                          <span style={{ fontSize: "12.5px", lineHeight: "1.5", color: "rgba(255,255,255,0.66)", maxWidth: "640px" }}>{bg.sous}</span>
                        ) : null}
                      </div>
                      <span style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "12px", fontWeight: "700", color: `${bg.filet ?? ""}`, whiteSpace: "nowrap" })}>
                        {bg.compteur}
                      </span>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px,1fr))", gap: "12px" }}>
                      {liste(bg.champs).map((bc, i_bc) => (
                        <Fragment key={i_bc}>
                          <div style={sx({ display: "flex", flexDirection: "column", gap: "7px", padding: "14px 16px", border: `1px solid ${bc.bord ?? ""}`, background: "rgba(255,255,255,0.02)" })}>
                            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", alignItems: "baseline", justifyContent: "space-between" }}>
                              <span style={{ fontSize: "12.5px", fontWeight: "700", color: "#FFFFFF" }}>{bc.nom}</span>
                              <span style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", letterSpacing: "1.2px", textTransform: "uppercase", color: `${bc.etatCouleur ?? ""}`, whiteSpace: "nowrap" })}>
                                {bc.etat}
                              </span>
                            </div>
                            {bc.lectureVisible ? (
                              <div style={{ fontSize: "13px", lineHeight: "1.5", color: "rgba(255,255,255,0.86)" }}>{bc.lecture}</div>
                            ) : null}
                            {bc.verrou ? (
                              <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", lineHeight: "1.5", color: "#F59E0B" }}>
                                {bc.verrouTexte}
                              </div>
                            ) : null}
                            {bc.editable ? (
                              <>
                                {bc.estTexte ? (
                                  <>
                                    <input type="text" value={bc.valeur ?? ""} onChange={bc.saisir} onBlur={bc.quitter} style={sx({ width: "100%", boxSizing: "border-box", padding: "10px 12px", background: "#0A0416", border: `1px solid ${bc.bordSaisie ?? ""}`, color: "#FFFFFF", fontFamily: "inherit", fontSize: "13px" })} />
                                    {bc.erreurVisible ? (
                                      <div style={{ fontSize: "12px", lineHeight: "1.5", color: "#F59E0B" }}>{bc.erreurTexteYe3}</div>
                                    ) : null}
                                  </>
                                ) : null}
                                {bc.estNombre ? (
                                  <>
                                    <input type="text" inputMode="decimal" value={bc.valeur ?? ""} onChange={bc.saisir} onBlur={bc.quitter} style={sx({ width: "140px", boxSizing: "border-box", padding: "10px 12px", background: "#0A0416", border: `1px solid ${bc.bordSaisie ?? ""}`, color: "#FFFFFF", fontFamily: "var(--font-plex-mono), monospace", fontSize: "13px" })} />
                                    {bc.erreurVisible ? (
                                      <div style={{ fontSize: "12px", lineHeight: "1.5", color: "#F59E0B" }}>{bc.erreur}</div>
                                    ) : null}
                                  </>
                                ) : null}
                                {bc.estChoix ? (
                                  <select value={bc.valeur ?? ""} onChange={bc.saisir} style={{ width: "100%", boxSizing: "border-box", padding: "10px 12px", background: "#0A0416", border: "1px solid rgba(255,255,255,0.18)", color: "#FFFFFF", fontFamily: "inherit", fontSize: "13px" }}>
                                    {liste(bc.options).map((op, i_op) => (
                                      <Fragment key={i_op}>
                                        <option value={op.valeur ?? ""}>{op.nom}</option>
                                      </Fragment>
                                    ))}
                                  </select>
                                ) : null}
                                {bc.exempleVisible ? (
                                  <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", color: "rgba(0,217,255,0.7)" }}>
                                    {bc.exemple}
                                  </div>
                                ) : null}
                              </>
                            ) : null}
                          </div>
                        </Fragment>
                      ))}
                    </div>
                  </div>
                </Fragment>
              ))}
            </div>
          ) : null}
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "#00D9FF" }}>{vm.L.gq20}</div>
            <div style={{ border: "1px solid rgba(255,255,255,0.1)", background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)", display: "flex", flexDirection: "column" }}>
              {vm.fd?.filVide ? (
                <div style={{ padding: "18px 20px", fontSize: "12.5px", lineHeight: "1.6", color: "rgba(255,255,255,0.62)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                  {vm.L.gq22}
                </div>
              ) : null}
              {liste(vm.fd?.fil).map((msg, i_msg) => (
                <Fragment key={i_msg}>
                  <div style={sx({ display: "grid", gridTemplateColumns: "160px minmax(0,1fr)", gap: "16px", padding: "14px 20px", borderBottom: "1px solid rgba(255,255,255,0.06)", borderLeft: `3px solid ${msg.bord ?? ""}` })}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "3px", minWidth: "0" }}>
                      <span style={{ fontSize: "12.5px", fontWeight: "700", color: "#FFFFFF" }}>{msg.qui}</span>
                      <span style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", letterSpacing: "1px", textTransform: "uppercase", color: `${msg.bord ?? ""}` })}>
                        {msg.role}
                      </span>
                      <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", color: "rgba(255,255,255,0.45)" }}>
                        {msg.quand}
                      </span>
                    </div>
                    <div style={{ fontSize: "13px", lineHeight: "1.6", color: "rgba(255,255,255,0.86)", textWrap: "pretty" }}>{msg.texte}</div>
                  </div>
                </Fragment>
              ))}
              <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) auto", gap: "12px", alignItems: "end", padding: "14px 20px" }}>
                <textarea rows={2} value={vm.fd?.message ?? ""} onChange={vm.fd?.saisirMessage} placeholder={vm.L.gq23} style={{ width: "100%", boxSizing: "border-box", padding: "10px 12px", background: "#0A0416", border: "1px solid rgba(255,255,255,0.18)", color: "#FFFFFF", fontFamily: "inherit", fontSize: "13px", lineHeight: "1.5", resize: "vertical" }} />
                <span onClick={vm.fd?.envoyer} role="button" tabIndex={vm.fd?.envoyer ? 0 : -1} aria-disabled={vm.fd?.envoyer ? undefined : true} onKeyDown={clavier} style={sx({ padding: "12px 20px", border: `1px solid ${vm.fd?.envoyerBord ?? ""}`, background: `${vm.fd?.envoyerFond ?? ""}`, color: `${vm.fd?.envoyerTexte ?? ""}`, fontSize: "11.5px", fontWeight: "800", letterSpacing: "1px", textTransform: "uppercase", cursor: "pointer", whiteSpace: "nowrap" })}>
                  {vm.L.gq21}
                </span>
              </div>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "#00D9FF" }}>{vm.L.fd25}</div>
            {vm.explications ? (
              <div style={{ fontSize: "13px", lineHeight: "1.6", color: "rgba(255,255,255,0.72)", maxWidth: "780px" }}>{vm.L.fd26}</div>
            ) : null}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px,1fr))", gap: "16px" }}>
              <div style={{ border: "1px solid rgba(16,185,129,0.35)", background: "rgba(16,185,129,0.05)", padding: "18px 20px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ fontSize: "11px", fontWeight: "800", letterSpacing: "1px", textTransform: "uppercase", color: "#10B981" }}>{vm.L.fd27}</div>
                {liste(vm.fd?.repris).map((rp, i_rp) => (
                  <Fragment key={i_rp}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                      <span style={{ fontSize: "12.5px", fontWeight: "700", color: "#FFFFFF" }}>{rp.nom}</span>
                      <span style={{ fontSize: "11.5px", lineHeight: "1.5", color: "rgba(255,255,255,0.68)" }}>{rp.detail}</span>
                    </div>
                  </Fragment>
                ))}
              </div>
              <div style={{ border: "1px solid rgba(255,255,255,0.14)", background: "#100A20", padding: "18px 20px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ fontSize: "11px", fontWeight: "800", letterSpacing: "1px", textTransform: "uppercase", color: "rgba(255,255,255,0.7)" }}>
                  {vm.L.fd28}
                </div>
                {liste(vm.fd?.aCompleter).map((ac2, i_ac2) => (
                  <Fragment key={i_ac2}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                      <span style={{ fontSize: "12.5px", fontWeight: "700", color: "#FFFFFF" }}>{ac2.nom}</span>
                      <span style={{ fontSize: "11.5px", lineHeight: "1.5", color: "rgba(255,255,255,0.68)" }}>{ac2.detail}</span>
                    </div>
                  </Fragment>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
