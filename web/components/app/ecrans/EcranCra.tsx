// Généré par outils/convertir-maquette.mjs depuis la maquette « PMO Lab App v7 » — section « CRA ».
// Pour changer l'écran : modifier la maquette puis relancer la conversion (voir CLAUDE.md).

import { Fragment } from "react";
import { type Vals, clavier, liste, sx } from "../outils";

export default function EcranCra({ vm }: { vm: Vals }) {
  return (
    <>
      {vm.voirCra ? (
        <div style={{ padding: "24px 26px 40px", display: "flex", flexDirection: "column", gap: "20px", animation: "app-in .35s cubic-bezier(.4,0,.2,1) both" }}>
          <div style={{ border: "1px solid rgba(0,217,255,0.28)", background: "linear-gradient(100deg, rgba(0,217,255,0.10), rgba(16,10,32,0.4))", padding: "22px 24px", display: "flex", flexDirection: "column", gap: "16px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: "20px", flexWrap: "wrap", alignItems: "flex-start" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "5px", minWidth: "0" }}>
                <div style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)" }}>
                  {vm.L.n163}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  {vm.aPrecedent ? (
                    <span className="pl-hy" onClick={vm.moisPrecedent} title="Mois précédent" role="button" tabIndex={vm.moisPrecedent ? 0 : -1} aria-disabled={vm.moisPrecedent ? undefined : true} onKeyDown={clavier} style={{ width: "26px", height: "26px", flex: "none", display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid rgba(255,255,255,0.2)", fontSize: "13px", cursor: "pointer" }}>
                      ‹
                    </span>
                  ) : null}
                  <div style={{ fontSize: "21px", fontWeight: "800", letterSpacing: "-0.2px" }}>{vm.libelleMoisCra}</div>
                  {vm.aSuivant ? (
                    <span className="pl-hy" onClick={vm.moisSuivant} title="Mois suivant" role="button" tabIndex={vm.moisSuivant ? 0 : -1} aria-disabled={vm.moisSuivant ? undefined : true} onKeyDown={clavier} style={{ width: "26px", height: "26px", flex: "none", display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid rgba(255,255,255,0.2)", fontSize: "13px", cursor: "pointer" }}>
                      ›
                    </span>
                  ) : null}
                </div>
                <div style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", color: `${vm.echeanceCouleur ?? ""}` })}>
                  {vm.echeanceCra}
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "7px", alignItems: "flex-end" }}>
                <span style={sx({ padding: "6px 12px", fontSize: "11px", fontWeight: "800", letterSpacing: "0.8px", textTransform: "uppercase", whiteSpace: "nowrap", color: `${vm.etatCraCouleur ?? ""}`, border: `1px solid ${vm.etatCraCouleur ?? ""}` })}>
                  {vm.etatCra}
                </span>
                <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", color: "rgba(255,255,255,0.5)" }}>{vm.versionCra}</span>
              </div>
            </div>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              {liste(vm.moisCraListe).map((mc, i_mc) => (
                <Fragment key={i_mc}>
                  <span onClick={mc.choisir} role="button" tabIndex={mc.choisir ? 0 : -1} aria-disabled={mc.choisir ? undefined : true} onKeyDown={clavier} style={sx({ padding: "8px 14px", border: `1px solid ${mc.bord ?? ""}`, background: `${mc.fond ?? ""}`, fontFamily: "var(--font-plex-mono), monospace", fontSize: "12px", fontWeight: "600", color: "#FFFFFF", cursor: "pointer", display: "flex", alignItems: "center", gap: "7px" })}>
                    {mc.nom}
                    <span style={sx({ color: `${mc.marqueCouleur ?? ""}`, fontWeight: "800" })}>{mc.marque}</span>
                  </span>
                </Fragment>
              ))}
              <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", color: "rgba(255,255,255,0.42)", alignSelf: "center", marginLeft: "4px" }}>
                {vm.historiqueMois}
              </span>
            </div>
            <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", alignItems: "center", borderTop: "1px solid rgba(255,255,255,0.09)", paddingTop: "15px" }}>
              <div style={{ display: "flex", gap: "0" }}>
                {liste(vm.vuesCra).map((vc, i_vc) => (
                  <Fragment key={i_vc}>
                    <span onClick={vc.choisir} role="button" tabIndex={vc.choisir ? 0 : -1} aria-disabled={vc.choisir ? undefined : true} onKeyDown={clavier} style={sx({ padding: "8px 16px", border: `1px solid ${vc.bord ?? ""}`, background: `${vc.fond ?? ""}`, fontSize: "11px", fontWeight: `${vc.poids ?? ""}`, letterSpacing: "1px", textTransform: "uppercase", cursor: "pointer" })}>
                      {vc.nom}
                    </span>
                  </Fragment>
                ))}
              </div>
              {liste(vm.semStrip).map((sw, i_sw) => (
                <Fragment key={i_sw}>
                  <span className="pl-h5" onClick={sw.choisir} role="button" tabIndex={sw.choisir ? 0 : -1} aria-disabled={sw.choisir ? undefined : true} onKeyDown={clavier} style={sx({ display: "flex", flexDirection: "column", gap: "2px", padding: "7px 13px", border: `1px solid ${sw.bord ?? ""}`, background: `${sw.fond ?? ""}`, cursor: "pointer", minWidth: "86px" })}>
                    <span style={{ display: "flex", alignItems: "baseline", gap: "6px" }}>
                      <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11.5px", fontWeight: "700" }}>{sw.titre}</span>
                      <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", color: "rgba(255,255,255,0.45)" }}>
                        {sw.plage}
                      </span>
                      <span style={sx({ fontSize: "11px", fontWeight: "800", color: `${sw.marqueCouleur ?? ""}` })}>{sw.marque}</span>
                    </span>
                    <span style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", color: `${sw.totalCouleur ?? ""}` })}>
                      {sw.total}
                    </span>
                  </span>
                </Fragment>
              ))}
            </div>
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", alignItems: "center" }}>
              {vm.craSoumettable ? (
                <span onClick={vm.soumettreCra} role="button" tabIndex={vm.soumettreCra ? 0 : -1} aria-disabled={vm.soumettreCra ? undefined : true} onKeyDown={clavier} style={sx({ padding: "13px 20px", background: `${vm.fondSoumettre ?? ""}`, color: `${vm.texteSoumettre ?? ""}`, border: `1px solid ${vm.bordSoumettre ?? ""}`, fontSize: "11.5px", fontWeight: "800", letterSpacing: "1px", textTransform: "uppercase", cursor: `${vm.curseurSoumettre ?? ""}`, whiteSpace: "nowrap" })}>
                  {vm.L.n164}
                </span>
              ) : null}
              {vm.craValidable ? (
                <>
                  <span onClick={vm.validerCra} role="button" tabIndex={vm.validerCra ? 0 : -1} aria-disabled={vm.validerCra ? undefined : true} onKeyDown={clavier} style={{ padding: "13px 20px", background: "#10B981", color: "#0C0618", fontSize: "11.5px", fontWeight: "800", letterSpacing: "1px", textTransform: "uppercase", cursor: "pointer", whiteSpace: "nowrap" }}>
                    {vm.L.n165}
                  </span>
                  <span className="pl-hz" onClick={vm.ouvrirRenvoi} role="button" tabIndex={vm.ouvrirRenvoi ? 0 : -1} aria-disabled={vm.ouvrirRenvoi ? undefined : true} onKeyDown={clavier} style={{ padding: "13px 20px", border: "1px solid rgba(239,68,68,0.55)", color: "#EF4444", fontSize: "11.5px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase", cursor: "pointer", whiteSpace: "nowrap" }}>
                    {vm.L.n166}
                  </span>
                </>
              ) : null}
              {vm.craVerrouille ? (
                <>
                  <span style={{ display: "flex", alignItems: "center", gap: "9px", fontSize: "12px", lineHeight: "1.5", color: "rgba(255,255,255,0.6)", maxWidth: "560px" }}>
                    <span style={{ color: "#10B981", fontSize: "13px" }}>■</span>
                    {vm.L.cra18}
                  </span>
                  {vm.demandePossible ? (
                    <span className="pl-hy" onClick={vm.demanderReouverture} role="button" tabIndex={vm.demanderReouverture ? 0 : -1} aria-disabled={vm.demanderReouverture ? undefined : true} onKeyDown={clavier} style={{ padding: "11px 17px", border: "1px solid rgba(255,255,255,0.22)", fontSize: "11px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase", cursor: "pointer", whiteSpace: "nowrap" }}>
                      {vm.L.cra19}
                    </span>
                  ) : null}
                  {vm.demandeEnvoyee ? (
                    <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", lineHeight: "1.5", color: "#00D9FF" }}>
                      {vm.texteDemande}
                    </span>
                  ) : null}
                </>
              ) : null}
              {vm.craRouvrable ? (
                <span onClick={vm.rouvrirCra} role="button" tabIndex={vm.rouvrirCra ? 0 : -1} aria-disabled={vm.rouvrirCra ? undefined : true} onKeyDown={clavier} style={{ padding: "13px 20px", border: "1px solid rgba(255,255,255,0.24)", fontSize: "11.5px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase", cursor: "pointer", whiteSpace: "nowrap" }}>
                  {vm.L.n167}
                </span>
              ) : null}
              {vm.craBloque ? (
                <span style={{ fontSize: "12px", lineHeight: "1.5", color: "#F59E0B", maxWidth: "560px" }}>{vm.blocageCra}</span>
              ) : null}
            </div>
            {vm.renvoiOuvert ? (
              <div style={{ border: "1px solid rgba(239,68,68,0.45)", background: "rgba(239,68,68,0.07)", padding: "16px 18px", display: "flex", flexDirection: "column", gap: "9px" }}>
                <div style={{ fontSize: "11px", fontWeight: "800", letterSpacing: "1px", textTransform: "uppercase", color: "#EF4444" }}>
                  {vm.L.cra4}
                </div>
                {liste(vm.motifsRenvoi).map((mo, i_mo) => (
                  <Fragment key={i_mo}>
                    <span className="pl-h10" onClick={mo.choisir} role="button" tabIndex={mo.choisir ? 0 : -1} aria-disabled={mo.choisir ? undefined : true} onKeyDown={clavier} style={{ fontSize: "12.5px", lineHeight: "1.5", padding: "10px 13px", border: "1px solid rgba(255,255,255,0.16)", cursor: "pointer", background: "rgba(255,255,255,0.02)" }}>
                      {mo.texte}
                    </span>
                  </Fragment>
                ))}
              </div>
            ) : null}
            {vm.craCorrige ? (
              <div style={{ borderLeft: "3px solid #EF4444", background: "rgba(239,68,68,0.08)", padding: "13px 16px", display: "flex", flexDirection: "column", gap: "4px" }}>
                <span style={{ fontSize: "10.5px", fontWeight: "800", letterSpacing: "1px", textTransform: "uppercase", color: "#EF4444" }}>
                  {vm.L.cra5}
                </span>
                <span style={{ fontSize: "12.5px", lineHeight: "1.55", color: "rgba(255,255,255,0.86)" }}>{vm.correctionDemandee}</span>
              </div>
            ) : null}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px,1fr))", gap: "2px", background: "#1A1230" }}>
            {liste(vm.craKpis).map((kp, i_kp) => (
              <Fragment key={i_kp}>
                <div style={{ background: "#100A20", padding: "17px 19px", display: "flex", flexDirection: "column", gap: "5px" }}>
                  <span style={sx({ fontSize: "23px", fontWeight: "800", fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum','ss01'", letterSpacing: "-0.02em", color: `${kp.couleur ?? ""}` })}>
                    {kp.val}
                  </span>
                  <span style={{ fontSize: "11px", lineHeight: "1.4", color: "rgba(255,255,255,0.6)" }}>{kp.lib}</span>
                </div>
              </Fragment>
            ))}
          </div>
          <div style={{ display: "flex", gap: "18px", flexWrap: "wrap", alignItems: "center", fontSize: "11.5px", color: "rgba(255,255,255,0.6)" }}>
            <span style={{ display: "flex", alignItems: "center", gap: "7px" }}>
              <span style={{ width: "12px", height: "12px", background: "rgba(0,217,255,0.16)", border: "1px solid rgba(0,217,255,0.45)" }} />
              Projet
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: "7px" }}>
              <span style={{ width: "12px", height: "12px", background: "rgba(159,122,234,0.20)", border: "1px solid rgba(159,122,234,0.5)" }} />
              Run
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: "7px" }}>
              <span style={{ width: "12px", height: "12px", background: "rgba(245,158,11,0.16)", border: "1px solid rgba(245,158,11,0.45)" }} />
              Hors production
            </span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "14px", flexWrap: "wrap" }}>
            <span style={{ fontSize: "12.5px", fontWeight: "700", color: "rgba(255,255,255,0.8)" }}>{vm.titrePeriodeGrille}</span>
            <span style={{ fontSize: "11.5px", color: "rgba(255,255,255,0.5)" }}>{vm.L.cra10}</span>
          </div>
          <div style={{ border: "1px solid rgba(255,255,255,0.10)", background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)", overflowX: "auto" }}>
            <div style={sx({ minWidth: `${vm.largeurCra ?? ""}` })}>
              <div style={sx({ display: "grid", gridTemplateColumns: `${vm.grilleCra ?? ""}`, gap: "0 3px", padding: "11px 18px", borderBottom: "1px solid rgba(255,255,255,0.1)", background: "#0D0719", fontSize: "9.5px", fontWeight: "700", letterSpacing: "0.6px", textTransform: "uppercase", color: "rgba(255,255,255,0.55)", whiteSpace: "nowrap" })}>
                <div>{vm.L.cra1}</div>
                {liste(vm.enteteJours).map((ej, i_ej) => (
                  <Fragment key={i_ej}>
                    <div title={ej.titre} style={sx({ textAlign: "center", lineHeight: "1.25", color: `${ej.couleur ?? ""}` })}>
                      {ej.lettre}
                      <br />
                      {ej.num}
                    </div>
                  </Fragment>
                ))}
                <div style={{ textAlign: "right" }}>{vm.L.n168}</div>
                <div style={{ textAlign: "right" }}>{vm.L.n169}</div>
              </div>
              {liste(vm.craGroupes).map((gr, i_gr) => (
                <Fragment key={i_gr}>
                  <div style={sx({ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "12px", padding: "9px 18px", background: "rgba(255,255,255,0.025)", borderBottom: "1px solid rgba(255,255,255,0.06)", borderLeft: `3px solid ${gr.couleur ?? ""}` })}>
                    <span style={sx({ fontSize: "10.5px", fontWeight: "800", letterSpacing: "1.2px", textTransform: "uppercase", color: `${gr.couleur ?? ""}` })}>
                      {gr.nom}
                    </span>
                    <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11.5px", color: "rgba(255,255,255,0.7)" }}>{gr.total}</span>
                  </div>
                  {liste(gr.lignes).map((cl, i_cl) => (
                    <Fragment key={i_cl}>
                      <div style={sx({ display: "grid", gridTemplateColumns: `${vm.grilleCra ?? ""}`, gap: "0 3px", padding: "7px 18px", borderBottom: "1px solid rgba(255,255,255,0.05)", alignItems: "center" })}>
                        <div style={{ minWidth: "0", paddingRight: "10px" }}>
                          <div style={{ fontSize: "12px", fontWeight: "600", lineHeight: "1.25", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                            {cl.nom}
                          </div>
                          <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9px", letterSpacing: "0.8px", textTransform: "uppercase", color: "rgba(255,255,255,0.35)", marginTop: "2px" }}>
                            {cl.imput}
                          </div>
                        </div>
                        {liste(cl.cells).map((ce, i_ce) => (
                          <Fragment key={i_ce}>
                            <div onClick={ce.cliquer} title={ce.titre} role="button" tabIndex={ce.cliquer ? 0 : -1} aria-disabled={ce.cliquer ? undefined : true} onKeyDown={clavier} style={sx({ height: "28px", display: "flex", alignItems: "center", justifyContent: "center", background: `${ce.fond ?? ""}`, border: `1px solid ${ce.bord ?? ""}`, color: `${ce.texte ?? ""}`, cursor: `${ce.curseur ?? ""}`, fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", fontWeight: "600" })}>
                              {ce.val}
                            </div>
                          </Fragment>
                        ))}
                        <div style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "12px", fontWeight: "700", textAlign: "right", color: `${cl.totalCouleur ?? ""}` })}>
                          {cl.total}
                        </div>
                        <div style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", textAlign: "right", color: `${cl.coutCouleur ?? ""}` })}>
                          {cl.cout}
                        </div>
                      </div>
                    </Fragment>
                  ))}
                </Fragment>
              ))}
              <div style={sx({ display: "grid", gridTemplateColumns: `${vm.grilleCra ?? ""}`, gap: "0 3px", padding: "11px 18px", background: "rgba(0,217,255,0.05)", alignItems: "center" })}>
                <div style={{ fontSize: "10px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase", color: "rgba(255,255,255,0.7)" }}>
                  {vm.L.n170}
                </div>
                {liste(vm.totauxJour).map((tj, i_tj) => (
                  <Fragment key={i_tj}>
                    <div style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", fontWeight: "700", textAlign: "center", color: `${tj.couleur ?? ""}` })}>
                      {tj.val}
                    </div>
                  </Fragment>
                ))}
                <div />
                <div />
              </div>
            </div>
          </div>
          <div style={{ border: "1px solid rgba(255,255,255,0.10)", background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)", padding: "22px", display: "flex", flexDirection: "column", gap: "14px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "14px", flexWrap: "wrap" }}>
              <span style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)" }}>
                {vm.L.cra12}
              </span>
              <span style={{ fontSize: "11.5px", color: "rgba(255,255,255,0.5)", maxWidth: "520px", textAlign: "right" }}>{vm.L.cra13}</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 78px 88px 84px 112px", gap: "14px", paddingBottom: "4px", fontSize: "9.5px", fontWeight: "700", letterSpacing: "0.7px", textTransform: "uppercase", color: "rgba(255,255,255,0.45)" }}>
              <div>{vm.L.n62}</div>
              <div style={{ textAlign: "right" }}>{vm.L.cra15}</div>
              <div style={{ textAlign: "right" }}>{vm.L.cra14}</div>
              <div style={{ textAlign: "right" }}>{vm.L.n171}</div>
              <div style={{ textAlign: "right" }}>{vm.L.cra16}</div>
            </div>
            {liste(vm.rafLignes).map((rf, i_rf) => (
              <Fragment key={i_rf}>
                <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 78px 88px 84px 112px", gap: "14px", alignItems: "center", padding: "12px 0", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                  <div style={{ minWidth: "0", display: "flex", flexDirection: "column", gap: "6px" }}>
                    <span style={{ fontSize: "12.5px", fontWeight: "600", lineHeight: "1.3" }}>{rf.nom}</span>
                    <div style={{ height: "3px", background: "rgba(255,255,255,0.08)" }}>
                      <div style={sx({ height: "3px", width: `${rf.barre ?? ""}`, background: `${rf.barreCouleur ?? ""}` })} />
                    </div>
                    <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", color: "rgba(0,217,255,0.65)" }}>{rf.deduit}</span>
                    {rf.aErreur ? (
                      <span style={{ fontSize: "11px", lineHeight: "1.45", color: "#F59E0B" }}>{rf.erreur}</span>
                    ) : null}
                  </div>
                  <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "12px", textAlign: "right", color: "rgba(255,255,255,0.6)" }}>
                    {rf.init}
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "2px", alignItems: "flex-end" }}>
                    <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "12px", color: "rgba(255,255,255,0.85)" }}>{rf.conso}</span>
                    <span style={{ fontSize: "9px", color: "rgba(255,255,255,0.38)", textAlign: "right", lineHeight: "1.3" }}>{rf.consoDetail}</span>
                  </div>
                  <div>
                    <input className="pl-fo" type="text" inputMode="decimal" maxLength={8} value={rf.raf ?? ""} onChange={rf.taper} onBlur={rf.valider} onKeyDown={rf.touche} readOnly={rf.lecture} title={rf.titre} style={{ width: "100%", boxSizing: "border-box", padding: "6px 4px", textAlign: "center", background: "#0D0719", border: "1px solid rgba(0,217,255,0.3)", color: "#00D9FF", fontFamily: "var(--font-plex-mono), monospace", fontSize: "12px", outline: "none" }} />
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "2px", alignItems: "flex-end" }}>
                    <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "12.5px", fontWeight: "700" }}>{rf.att}</span>
                    <span style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", color: `${rf.ecartCouleur ?? ""}` })}>
                      {rf.ecart}{" · "}{rf.cout}
                    </span>
                  </div>
                </div>
              </Fragment>
            ))}
            {vm.explications ? (
              <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", lineHeight: "1.6", color: "rgba(0,217,255,0.7)" }}>
                {vm.L.n175}
              </div>
            ) : null}
          </div>
          {vm.explications ? (
            <div style={{ fontSize: "11.5px", lineHeight: "1.6", color: "rgba(255,255,255,0.55)", maxWidth: "820px" }}>{vm.L.cra11}</div>
          ) : null}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(268px,1fr))", gap: "2px", background: "#1A1230" }}>
            <div style={{ padding: "22px", background: "#100A20", display: "flex", flexDirection: "column", gap: "12px" }}>
              <div style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)" }}>
                {vm.L.cra3}
              </div>
              {vm.histoVide ? (
                <div style={{ fontSize: "12.5px", lineHeight: "1.6", color: "rgba(255,255,255,0.5)" }}>{vm.texteHistoVide}</div>
              ) : null}
              {liste(vm.histoCra).map((hi, i_hi) => (
                <Fragment key={i_hi}>
                  <div style={{ display: "flex", gap: "11px", alignItems: "flex-start", padding: "9px 0", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                    <span style={sx({ width: "7px", height: "7px", marginTop: "5px", flex: "none", background: `${hi.couleur ?? ""}` })} />
                    <div style={{ minWidth: "0", display: "flex", flexDirection: "column", gap: "3px" }}>
                      <span style={{ fontSize: "12.5px", lineHeight: "1.5", color: "rgba(255,255,255,0.86)" }}>{hi.quoi}</span>
                      <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", color: "rgba(255,255,255,0.45)" }}>
                        {hi.quand}{" · "}{hi.qui}
                      </span>
                    </div>
                  </div>
                </Fragment>
              ))}
            </div>
            {vm.equipeVisible ? (
              <div style={{ padding: "22px", background: "#100A20", display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)" }}>
                  {vm.titreEquipeCra}
                </div>
                <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", color: "#F59E0B" }}>{vm.resumeEquipeCra}</div>
                {liste(vm.equipeCra).map((eq, i_eq) => (
                  <Fragment key={i_eq}>
                    <div style={sx({ display: "grid", gridTemplateColumns: "minmax(0,1fr) 54px 92px", gap: "11px", alignItems: "center", padding: "9px 0 9px 10px", borderBottom: "1px solid rgba(255,255,255,0.05)", borderLeft: `2px solid ${eq.bord ?? ""}` })}>
                      <div style={{ minWidth: "0" }}>
                        <div style={{ fontSize: "12.5px", fontWeight: "600" }}>{eq.nom}</div>
                        <div style={{ fontSize: "10.5px", color: "rgba(255,255,255,0.5)", marginTop: "2px" }}>{eq.role}</div>
                        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginTop: "6px" }}>
                          {eq.ouvrable ? (
                            <span className="pl-hy" onClick={eq.ouvrir} role="button" tabIndex={eq.ouvrir ? 0 : -1} aria-disabled={eq.ouvrir ? undefined : true} onKeyDown={clavier} style={{ display: "inline-block", padding: "4px 9px", border: "1px solid rgba(255,255,255,0.24)", fontSize: "9.5px", fontWeight: "700", letterSpacing: "0.8px", textTransform: "uppercase", color: "#FFFFFF", cursor: "pointer" }}>
                              {vm.L.gq53}
                            </span>
                          ) : null}
                          {eq.actif ? (
                            <span style={{ display: "inline-block", padding: "4px 9px", fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", letterSpacing: "0.8px", textTransform: "uppercase", color: "#00D9FF" }}>
                              {vm.L.gq54}
                            </span>
                          ) : null}
                          {eq.relancable ? (
                            <span className="pl-h11" onClick={eq.relancer} role="button" tabIndex={eq.relancer ? 0 : -1} aria-disabled={eq.relancer ? undefined : true} onKeyDown={clavier} style={{ display: "inline-block", padding: "4px 9px", border: "1px solid rgba(0,217,255,0.45)", fontSize: "9.5px", fontWeight: "700", letterSpacing: "0.8px", textTransform: "uppercase", color: "#00D9FF", cursor: "pointer" }}>
                              {vm.L.cra9}
                            </span>
                          ) : null}
                        </div>
                      </div>
                      <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11.5px", textAlign: "right", color: "rgba(255,255,255,0.75)" }}>
                        {eq.jours}
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <span style={sx({ display: "inline-block", padding: "4px 9px", fontSize: "9px", fontWeight: "700", letterSpacing: "0.5px", textTransform: "uppercase", whiteSpace: "nowrap", color: `${eq.couleur ?? ""}`, border: `1px solid ${eq.couleur ?? ""}` })}>
                          {eq.etat}
                        </span>
                      </div>
                    </div>
                  </Fragment>
                ))}
              </div>
            ) : null}
            <div style={{ padding: "22px", background: "#100A20", display: "flex", flexDirection: "column", gap: "14px" }}>
              <div style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)" }}>
                {vm.L.n172}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                <span style={{ fontSize: "26px", fontWeight: "800", fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum','ss01'", letterSpacing: "-0.02em", color: "#00D9FF", textShadow: "0 0 26px rgba(0,217,255,0.5)" }}>
                  {vm.consommePeriode}
                </span>
                <span style={{ fontSize: "10.5px", letterSpacing: "1.2px", textTransform: "uppercase", color: "rgba(255,255,255,0.55)" }}>
                  {vm.L.cra6}
                </span>
              </div>
              <div style={{ display: "flex", gap: "22px", flexWrap: "wrap" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                  <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "14px", fontWeight: "700", color: "#F59E0B" }}>
                    {vm.attenteValidation}
                  </span>
                  <span style={{ fontSize: "10px", letterSpacing: "1.1px", textTransform: "uppercase", color: "rgba(255,255,255,0.5)" }}>{vm.L.cra7}</span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                  <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "14px", fontWeight: "700", color: "#9F7AEA" }}>
                    {vm.runPeriode}
                  </span>
                  <span style={{ fontSize: "10px", letterSpacing: "1.1px", textTransform: "uppercase", color: "rgba(255,255,255,0.5)" }}>{vm.L.cra8}</span>
                </div>
              </div>
              {vm.explications ? (
                <div style={{ fontSize: "12.5px", lineHeight: "1.65", color: "rgba(255,255,255,0.76)" }}>{vm.L.n174}</div>
              ) : null}
              {vm.sources ? (
                <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", lineHeight: "1.5", color: "rgba(0,217,255,0.75)" }}>
                  {vm.L.n173}
                </div>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
