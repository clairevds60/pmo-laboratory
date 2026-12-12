// Généré par outils/convertir-maquette.mjs depuis la maquette « PMO Lab App v7 » — section « DÉPÔT D'UNE DEMANDE ».
// Pour changer l'écran : modifier la maquette puis relancer la conversion (voir CLAUDE.md).

import { Fragment } from "react";
import { type Vals, clavier, liste, sx } from "../outils";

export default function EcranDepot({ vm }: { vm: Vals }) {
  return (
    <>
      {vm.voirDepot ? (
        <div style={{ padding: "26px 26px 40px", display: "flex", flexDirection: "column", gap: "22px", animation: "app-in .35s cubic-bezier(.4,0,.2,1) both" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px", maxWidth: "820px" }}>
            <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", letterSpacing: "2px", textTransform: "uppercase", color: "#00D9FF" }}>
              {vm.L.dp1}
            </div>
            <h1 style={{ margin: "0", fontSize: "clamp(22px,2.9vw,31px)", lineHeight: "1.16", fontWeight: "800", letterSpacing: "-0.3px", textWrap: "balance", overflowWrap: "anywhere" }}>
              {vm.titreDepot}
            </h1>
            <div style={{ display: "flex", gap: "6px 14px", flexWrap: "wrap", alignItems: "baseline", fontSize: "12.5px", color: "rgba(255,255,255,0.62)" }}>
              <span>
                {vm.L.dp4}{" "}
                <span style={{ color: "#FFFFFF", fontWeight: "700" }}>{vm.moiDemandeur}</span>
              </span>
              <span>{vm.serviceDemandeur}</span>
              <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px" }}>{vm.contactDemandeur}</span>
            </div>
            {vm.modeEditVisible ? (
              <div style={{ fontSize: "12.5px", lineHeight: "1.55", color: "#F59E0B" }}>{vm.noteEdit}</div>
            ) : null}
            {vm.explications ? (
              <div style={{ fontSize: "13.5px", lineHeight: "1.65", color: "rgba(255,255,255,0.74)" }}>{vm.L.dp3}</div>
            ) : null}
          </div>
          <div style={sx({ display: "grid", gridTemplateColumns: `${vm.depotColonnes ?? ""}`, gap: "22px", alignItems: "start" })}>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", minWidth: "0" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <div style={{ display: "flex", gap: "3px" }}>
                  {liste(vm.progDepot).map((sg, i_sg) => (
                    <Fragment key={i_sg}>
                      <span onClick={sg.aller} title={sg.nom} role="button" tabIndex={sg.aller ? 0 : -1} aria-disabled={sg.aller ? undefined : true} onKeyDown={clavier} style={sx({ flex: "1", height: "4px", background: `${sg.fond ?? ""}`, cursor: "pointer" })} />
                    </Fragment>
                  ))}
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", gap: "12px", flexWrap: "wrap", fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", letterSpacing: "1px", textTransform: "uppercase" }}>
                  <span style={{ color: "rgba(255,255,255,0.55)" }}>{vm.libEtapeDepot}</span>
                  <span style={sx({ color: `${vm.badgeCouleurDep ?? ""}` })}>{vm.badgeDep}</span>
                </div>
              </div>
              {vm.champVisible ? (
                <div style={{ display: "flex", flexDirection: "column", gap: "18px", padding: "26px 28px", border: "1px solid rgba(0,217,255,0.28)", background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    <div style={{ fontSize: "21px", fontWeight: "800", letterSpacing: "-0.2px", lineHeight: "1.25", textWrap: "balance" }}>
                      {vm.champDep?.nom}
                    </div>
                    <div style={{ fontSize: "13px", lineHeight: "1.6", color: "rgba(255,255,255,0.7)", maxWidth: "640px", textWrap: "pretty" }}>
                      {vm.champDep?.aide}
                    </div>
                  </div>
                  {vm.champDep?.estTexte ? (
                    <input type="text" data-depot-premier="1" value={vm.champDep?.valeur ?? ""} onChange={vm.champDep?.saisir} onKeyDown={vm.champDep?.clavier} placeholder={vm.champDep?.placeholder} readOnly={vm.champDep?.lecture} maxLength={vm.champDep?.longueurMax} style={{ width: "100%", boxSizing: "border-box", padding: "14px 16px", background: "#0A0416", border: "1px solid rgba(0,217,255,0.4)", color: "#FFFFFF", fontFamily: "inherit", fontSize: "16px" }} />
                  ) : null}
                  {vm.champDep?.estLong ? (
                    <textarea rows={7} data-depot-premier="1" value={vm.champDep?.valeur ?? ""} onChange={vm.champDep?.saisir} placeholder={vm.champDep?.placeholder} style={{ width: "100%", boxSizing: "border-box", padding: "14px 16px", background: "#0A0416", border: "1px solid rgba(0,217,255,0.4)", color: "#FFFFFF", fontFamily: "inherit", fontSize: "14.5px", lineHeight: "1.6", resize: "vertical" }} />
                  ) : null}
                  {vm.champDep?.estNombre ? (
                    <input type="number" min="1" max="9999999" step="1" data-depot-premier="1" value={vm.champDep?.valeur ?? ""} onChange={vm.champDep?.saisir} onKeyDown={vm.champDep?.clavier} style={{ width: "200px", boxSizing: "border-box", padding: "14px 16px", background: "#0A0416", border: "1px solid rgba(0,217,255,0.4)", color: "#FFFFFF", fontFamily: "var(--font-plex-mono), monospace", fontSize: "16px" }} />
                  ) : null}
                  {vm.champDep?.estChoix ? (
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px,1fr))", gap: "8px" }}>
                      {liste(vm.champDep?.cartes).map((ca, i_ca) => (
                        <Fragment key={i_ca}>
                          <div className="pl-h5" onClick={ca.choisir} data-depot-premier={ca.premier} role="button" tabIndex={ca.choisir ? 0 : -1} aria-disabled={ca.choisir ? undefined : true} onKeyDown={clavier} style={sx({ display: "grid", gridTemplateColumns: "16px minmax(0,1fr)", gap: "12px", alignItems: "center", padding: "13px 16px", border: `1px solid ${ca.bord ?? ""}`, background: `${ca.fond ?? ""}`, cursor: "pointer" })}>
                            <span style={sx({ fontSize: "12px", color: `${ca.couleur ?? ""}` })}>{ca.marque}</span>
                            <span style={{ fontSize: "13.5px", lineHeight: "1.4", color: "#FFFFFF" }}>{ca.nom}</span>
                          </div>
                        </Fragment>
                      ))}
                    </div>
                  ) : null}
                  {vm.champDep?.estMulti ? (
                    <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                      {liste(vm.champDep?.puces).map((pu, i_pu) => (
                        <Fragment key={i_pu}>
                          <span onClick={pu.basculer} data-depot-premier={pu.premier} role="button" tabIndex={pu.basculer ? 0 : -1} aria-disabled={pu.basculer ? undefined : true} onKeyDown={clavier} style={sx({ padding: "11px 18px", border: `1px solid ${pu.bord ?? ""}`, background: `${pu.fond ?? ""}`, fontSize: "13px", color: "#FFFFFF", cursor: "pointer" })}>
                            {pu.nom}
                          </span>
                        </Fragment>
                      ))}
                    </div>
                  ) : null}
                  {vm.champDep?.rapidesVisibles ? (
                    <div style={{ display: "flex", gap: "8px 12px", flexWrap: "wrap", alignItems: "center" }}>
                      <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.5)" }}>
                        {vm.L.dq9}
                      </span>
                      {liste(vm.champDep?.rapides).map((rp, i_rp) => (
                        <Fragment key={i_rp}>
                          <span className="pl-h5" onClick={rp.choisir} role="button" tabIndex={rp.choisir ? 0 : -1} aria-disabled={rp.choisir ? undefined : true} onKeyDown={clavier} style={sx({ padding: "7px 13px", border: `1px solid ${rp.bord ?? ""}`, background: `${rp.fond ?? ""}`, fontFamily: "var(--font-plex-mono), monospace", fontSize: "12px", color: "#FFFFFF", cursor: "pointer" })}>
                            {rp.nom}
                          </span>
                        </Fragment>
                      ))}
                    </div>
                  ) : null}
                  {vm.champDep?.amorcesVisibles ? (
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                      <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.5)" }}>
                        {vm.L.dq7}
                      </span>
                      <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                        {liste(vm.champDep?.amorces).map((am, i_am) => (
                          <Fragment key={i_am}>
                            <span className="pl-h11" onClick={am.inserer} role="button" tabIndex={am.inserer ? 0 : -1} aria-disabled={am.inserer ? undefined : true} onKeyDown={clavier} style={{ padding: "7px 13px", border: "1px dashed rgba(0,217,255,0.45)", fontSize: "12.5px", color: "rgba(255,255,255,0.86)", cursor: "pointer" }}>
                              {am.texte}
                            </span>
                          </Fragment>
                        ))}
                      </div>
                    </div>
                  ) : null}
                  {vm.champDep?.exempleVisible ? (
                    <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", padding: "12px 16px", border: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.02)" }}>
                      <div style={{ display: "flex", flexDirection: "column", gap: "4px", minWidth: "0", flex: "1 1 320px" }}>
                        <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.5)" }}>
                          {vm.L.dq14}
                        </span>
                        <span style={{ fontSize: "12.5px", lineHeight: "1.5", color: "rgba(255,255,255,0.78)", fontStyle: "italic" }}>
                          {vm.champDep?.exemple}
                        </span>
                      </div>
                      <span onClick={vm.champDep?.partirExemple} role="button" tabIndex={vm.champDep?.partirExemple ? 0 : -1} aria-disabled={vm.champDep?.partirExemple ? undefined : true} onKeyDown={clavier} style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", letterSpacing: "1px", textTransform: "uppercase", color: "#00D9FF", cursor: "pointer", borderBottom: "1px dotted rgba(0,217,255,0.5)", whiteSpace: "nowrap" }}>
                        {vm.L.dq6}
                      </span>
                    </div>
                  ) : null}
                  {vm.champDep?.checksVisibles ? (
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px", paddingTop: "14px", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", gap: "12px", flexWrap: "wrap" }}>
                        <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.5)" }}>
                          {vm.L.dq8}
                        </span>
                        {vm.champDep?.compteurVisible ? (
                          <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.5)" }}>
                            {vm.champDep?.compteur}
                          </span>
                        ) : null}
                      </div>
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px,1fr))", gap: "6px 18px" }}>
                        {liste(vm.champDep?.checks).map((ck, i_ck) => (
                          <Fragment key={i_ck}>
                            <div style={{ display: "grid", gridTemplateColumns: "14px minmax(0,1fr)", gap: "9px", alignItems: "baseline" }}>
                              <span style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", color: `${ck.couleur ?? ""}` })}>
                                {ck.marque}
                              </span>
                              <span style={sx({ fontSize: "12.5px", lineHeight: "1.5", color: `${ck.texteCouleur ?? ""}` })}>{ck.texte}</span>
                            </div>
                          </Fragment>
                        ))}
                      </div>
                    </div>
                  ) : null}
                  {vm.champDep?.repereVisible ? (
                    <div style={{ fontSize: "12.5px", lineHeight: "1.55", color: "rgba(255,255,255,0.66)", paddingLeft: "12px", borderLeft: "2px solid rgba(0,217,255,0.4)", maxWidth: "680px", textWrap: "pretty" }}>
                      {vm.champDep?.repere}
                    </div>
                  ) : null}
                  {vm.doublonIci ? (
                    <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", padding: "14px 18px", border: "1px solid rgba(245,158,11,0.45)", background: "rgba(245,158,11,0.07)" }}>
                      <div style={{ display: "flex", flexDirection: "column", gap: "4px", minWidth: "0" }}>
                        <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", letterSpacing: "1.5px", textTransform: "uppercase", color: "#F59E0B" }}>
                          {vm.L.gq8}
                        </span>
                        <span style={{ fontSize: "13px", fontWeight: "700", color: "#FFFFFF", overflowWrap: "anywhere" }}>{vm.doublonNom}</span>
                        <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", color: "rgba(255,255,255,0.6)" }}>
                          {vm.doublonSous}
                        </span>
                      </div>
                      {vm.doublonLien ? (
                        <span onClick={vm.doublonOuvrir} role="button" tabIndex={vm.doublonOuvrir ? 0 : -1} aria-disabled={vm.doublonOuvrir ? undefined : true} onKeyDown={clavier} style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", letterSpacing: "1px", textTransform: "uppercase", color: "#F59E0B", cursor: "pointer", borderBottom: "1px dotted rgba(245,158,11,0.6)", whiteSpace: "nowrap" }}>
                          {vm.L.gq9}
                        </span>
                      ) : null}
                    </div>
                  ) : null}
                  {vm.champDep?.entreeVisible ? (
                    <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", letterSpacing: "1px", textTransform: "uppercase", color: "rgba(255,255,255,0.35)" }}>
                      {vm.L.dq12}
                    </div>
                  ) : null}
                </div>
              ) : null}
              {vm.estRelecture ? (
                <div style={{ display: "flex", flexDirection: "column", gap: "18px", padding: "26px 28px", border: "1px solid rgba(0,217,255,0.28)", background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    <div style={{ fontSize: "21px", fontWeight: "800", letterSpacing: "-0.2px" }}>{vm.L.dq1}</div>
                    <div style={{ fontSize: "13px", lineHeight: "1.6", color: "rgba(255,255,255,0.7)", maxWidth: "640px" }}>{vm.L.dq2}</div>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                    {liste(vm.relecture).map((rl, i_rl) => (
                      <Fragment key={i_rl}>
                        <div className="pl-hs" onClick={rl.aller} role="button" tabIndex={rl.aller ? 0 : -1} aria-disabled={rl.aller ? undefined : true} onKeyDown={clavier} style={{ display: "grid", gridTemplateColumns: "minmax(120px,190px) minmax(0,1fr) 90px", gap: "14px", padding: "12px 14px", border: "1px solid rgba(255,255,255,0.08)", background: "rgba(255,255,255,0.02)", cursor: "pointer", alignItems: "baseline" }}>
                          <span style={{ fontSize: "11.5px", lineHeight: "1.4", color: "rgba(255,255,255,0.6)" }}>{rl.nom}</span>
                          <span style={sx({ fontSize: "13px", lineHeight: "1.5", color: `${rl.couleur ?? ""}`, overflowWrap: "anywhere", whiteSpace: "pre-wrap" })}>
                            {rl.valeur}
                          </span>
                          <span style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", letterSpacing: "1px", textTransform: "uppercase", color: `${rl.etatCouleur ?? ""}`, textAlign: "right" })}>
                            {rl.etat}
                          </span>
                        </div>
                      </Fragment>
                    ))}
                  </div>
                  {vm.doublonIci ? (
                    <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", padding: "14px 18px", border: "1px solid rgba(245,158,11,0.45)", background: "rgba(245,158,11,0.07)" }}>
                      <div style={{ display: "flex", flexDirection: "column", gap: "4px", minWidth: "0" }}>
                        <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", letterSpacing: "1.5px", textTransform: "uppercase", color: "#F59E0B" }}>
                          {vm.L.gq8}
                        </span>
                        <span style={{ fontSize: "13px", fontWeight: "700", color: "#FFFFFF", overflowWrap: "anywhere" }}>{vm.doublonNom}</span>
                        <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", color: "rgba(255,255,255,0.6)" }}>
                          {vm.doublonSous}
                        </span>
                      </div>
                      {vm.doublonLien ? (
                        <span onClick={vm.doublonOuvrir} role="button" tabIndex={vm.doublonOuvrir ? 0 : -1} aria-disabled={vm.doublonOuvrir ? undefined : true} onKeyDown={clavier} style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", letterSpacing: "1px", textTransform: "uppercase", color: "#F59E0B", cursor: "pointer", borderBottom: "1px dotted rgba(245,158,11,0.6)", whiteSpace: "nowrap" }}>
                          {vm.L.gq9}
                        </span>
                      ) : null}
                    </div>
                  ) : null}
                  <div style={{ display: "flex", flexDirection: "column", gap: "12px", paddingTop: "14px", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
                    <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", alignItems: "baseline", justifyContent: "space-between" }}>
                      <div style={{ display: "flex", flexDirection: "column", gap: "5px", minWidth: "0" }}>
                        <span style={{ fontSize: "14px", fontWeight: "800", letterSpacing: "-0.1px" }}>{vm.L.gq5}</span>
                        <span style={{ fontSize: "12.5px", lineHeight: "1.5", color: "rgba(255,255,255,0.66)", maxWidth: "640px" }}>{vm.L.gq7}</span>
                      </div>
                      <label className="pl-h8" style={{ padding: "10px 16px", border: "1px solid rgba(0,217,255,0.5)", fontSize: "11px", fontWeight: "800", letterSpacing: "1px", textTransform: "uppercase", color: "#FFFFFF", cursor: "pointer", whiteSpace: "nowrap" }}>
                        <input type="file" multiple onChange={vm.joindre} style={{ display: "none" }} />
                        {vm.L.gq6}
                      </label>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                      {liste(vm.piecesDepot).map((pj, i_pj) => (
                        <Fragment key={i_pj}>
                          <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 80px 70px", gap: "14px", alignItems: "center", padding: "11px 16px", background: "#0D0719", border: "1px solid rgba(255,255,255,0.1)" }}>
                            <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "12px", color: "#FFFFFF", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                              {pj.nom}
                            </span>
                            <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", color: "rgba(255,255,255,0.55)", textAlign: "right" }}>
                              {pj.taille}
                            </span>
                            <span className="pl-h14" onClick={pj.retirer} role="button" tabIndex={pj.retirer ? 0 : -1} aria-disabled={pj.retirer ? undefined : true} onKeyDown={clavier} style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "0.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.55)", cursor: "pointer", textAlign: "right" }}>
                              {vm.L.gq49}
                            </span>
                          </div>
                        </Fragment>
                      ))}
                    </div>
                  </div>
                </div>
              ) : null}
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", alignItems: "center" }}>
                  {vm.precedentVisible ? (
                    <span className="pl-h15" onClick={vm.precedentDepot} role="button" tabIndex={vm.precedentDepot ? 0 : -1} aria-disabled={vm.precedentDepot ? undefined : true} onKeyDown={clavier} style={{ padding: "13px 20px", border: "1px solid rgba(255,255,255,0.24)", fontSize: "12px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase", color: "rgba(255,255,255,0.8)", cursor: "pointer" }}>
                      {"← "}{vm.L.dq3}
                    </span>
                  ) : null}
                  {vm.suivantVisible ? (
                    <span className="pl-hm" onClick={vm.suivantDepot} role="button" tabIndex={vm.suivantDepot ? 0 : -1} aria-disabled={vm.suivantDepot ? undefined : true} onKeyDown={clavier} style={sx({ padding: "13px 22px", border: `1px solid ${vm.suivantBord ?? ""}`, background: `${vm.suivantFond ?? ""}`, color: `${vm.suivantCouleur ?? ""}`, fontSize: "12px", fontWeight: "800", letterSpacing: "1px", textTransform: "uppercase", cursor: "pointer" })}>
                      {vm.suivantNom}
                    </span>
                  ) : null}
                  {vm.estRelecture ? (
                    <>
                      <span onClick={vm.deposerDemande} role="button" tabIndex={vm.deposerDemande ? 0 : -1} aria-disabled={vm.deposerDemande ? undefined : true} onKeyDown={clavier} style={sx({ padding: "14px 24px", border: `1px solid ${vm.bordDeposer ?? ""}`, background: `${vm.fondDeposer ?? ""}`, color: `${vm.texteDeposer ?? ""}`, fontSize: "12px", fontWeight: "800", letterSpacing: "1px", textTransform: "uppercase", cursor: `${vm.curseurDeposer ?? ""}` })}>
                        {vm.libelleDeposer}
                      </span>
                      {vm.blocageDepotVisible ? (
                        <span style={{ fontSize: "12.5px", lineHeight: "1.5", color: "#F59E0B", maxWidth: "520px" }}>{vm.blocageDepot}</span>
                      ) : null}
                    </>
                  ) : null}
                </div>
                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", alignItems: "center" }}>
                  {vm.brouillonVisible ? (
                    <span className="pl-h15" onClick={vm.enregistrerBrouillon} role="button" tabIndex={vm.enregistrerBrouillon ? 0 : -1} aria-disabled={vm.enregistrerBrouillon ? undefined : true} onKeyDown={clavier} style={{ padding: "12px 18px", border: "1px solid rgba(255,255,255,0.2)", fontSize: "11px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase", color: "rgba(255,255,255,0.75)", cursor: "pointer" }}>
                      {vm.L.gq2}
                    </span>
                  ) : null}
                  {vm.supprimerBrouillonVisible ? (
                    <span onClick={vm.supprimerBrouillon} role="button" tabIndex={vm.supprimerBrouillon ? 0 : -1} aria-disabled={vm.supprimerBrouillon ? undefined : true} onKeyDown={clavier} style={{ padding: "12px 18px", border: "1px solid rgba(239,68,68,0.4)", fontSize: "11px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase", color: "#EF4444", cursor: "pointer" }}>
                      {vm.L.gq50}
                    </span>
                  ) : null}
                  {vm.abandonVisible ? (
                    <span onClick={vm.abandonner} role="button" tabIndex={vm.abandonner ? 0 : -1} aria-disabled={vm.abandonner ? undefined : true} onKeyDown={clavier} style={{ padding: "12px 18px", border: "1px solid rgba(255,255,255,0.2)", fontSize: "11px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase", color: "rgba(255,255,255,0.75)", cursor: "pointer" }}>
                      {vm.L.gq4}
                    </span>
                  ) : null}
                </div>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", paddingBottom: "8px", border: "1px solid rgba(255,255,255,0.1)", background: "#0D0719" }}>
              {liste(vm.etapesDepot).map((et, i_et) => (
                <Fragment key={i_et}>
                  {et.estTitre ? (
                    <div style={sx({ display: "flex", justifyContent: "space-between", gap: "10px", padding: "14px 14px 7px", fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", letterSpacing: "1.5px", textTransform: "uppercase", color: `${et.couleur ?? ""}` })}>
                      <span>{et.nom}</span>
                      <span>{et.compteur}</span>
                    </div>
                  ) : null}
                  {et.estLigne ? (
                    <div className="pl-h16" onClick={et.aller} role="button" tabIndex={et.aller ? 0 : -1} aria-disabled={et.aller ? undefined : true} onKeyDown={clavier} style={sx({ display: "grid", gridTemplateColumns: "14px minmax(0,1fr)", gap: "10px", alignItems: "center", padding: "9px 14px 9px 12px", borderLeft: `2px solid ${et.filet ?? ""}`, background: `${et.fond ?? ""}`, cursor: "pointer" })}>
                      <span style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", color: `${et.marqueCouleur ?? ""}` })}>
                        {et.marque}
                      </span>
                      <div style={{ minWidth: "0" }}>
                        <div style={sx({ fontSize: "12px", lineHeight: "1.35", fontWeight: `${et.poids ?? ""}`, color: `${et.couleur ?? ""}`, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" })}>
                          {et.nom}
                        </div>
                        {et.apercuVisible ? (
                          <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.5)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                            {et.apercu}
                          </div>
                        ) : null}
                      </div>
                    </div>
                  ) : null}
                </Fragment>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
