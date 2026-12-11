// Généré par outils/convertir-maquette.mjs depuis la maquette « PMO Lab App v7 » — section « SCÉNARIOS ».
// Pour changer l'écran : modifier la maquette puis relancer la conversion (voir CLAUDE.md).

import { Fragment } from "react";
import { type Vals, clavier, liste, sx } from "../outils";

export default function EcranScenarios({ vm }: { vm: Vals }) {
  return (
    <>
      {vm.voirScenarios ? (
        <div style={{ padding: "24px 26px 40px", display: "flex", flexDirection: "column", gap: "22px", animation: "app-in .35s cubic-bezier(.4,0,.2,1) both" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px,1fr))", gap: "2px", background: "#1A1230" }}>
            {liste(vm.scenarios).map((sc, i_sc) => (
              <Fragment key={i_sc}>
                <div onClick={sc.choisir} role="button" tabIndex={sc.choisir ? 0 : -1} aria-disabled={sc.choisir ? undefined : true} onKeyDown={clavier} style={sx({ padding: "22px 20px", background: `${sc.fond ?? ""}`, borderTop: `2px solid ${sc.filet ?? ""}`, cursor: "pointer", display: "flex", flexDirection: "column", gap: "12px" })}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "10px" }}>
                    <span style={{ fontSize: "14px", fontWeight: "800" }}>{sc.nom}</span>
                    <span style={sx({ padding: "4px 9px", fontSize: "9.5px", fontWeight: "700", letterSpacing: "0.5px", textTransform: "uppercase", whiteSpace: "nowrap", color: `${sc.faisCouleur ?? ""}`, border: `1px solid ${sc.faisCouleur ?? ""}` })}>
                      {sc.faisabilite}
                    </span>
                  </div>
                  <div style={{ display: "flex", gap: "18px", flexWrap: "wrap" }}>
                    <div>
                      <div style={{ fontSize: "17px", fontWeight: "800", fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum','ss01'", letterSpacing: "-0.02em" }}>
                        {sc.budget}
                      </div>
                      <div style={{ fontSize: "9.5px", letterSpacing: "1.2px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)", marginTop: "3px" }}>
                        {vm.L.n221}
                      </div>
                    </div>
                    <div>
                      <div style={sx({ fontSize: "17px", fontWeight: "800", fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum','ss01'", letterSpacing: "-0.02em", color: `${sc.chargeCouleur ?? ""}` })}>
                        {sc.charge}
                      </div>
                      <div style={{ fontSize: "9.5px", letterSpacing: "1.2px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)", marginTop: "3px" }}>
                        {vm.L.n222}
                      </div>
                    </div>
                    <div>
                      <div style={{ fontSize: "17px", fontWeight: "800", fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum','ss01'", letterSpacing: "-0.02em", color: "#00D9FF" }}>
                        {sc.valeur}
                      </div>
                      <div style={{ fontSize: "9.5px", letterSpacing: "1.2px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)", marginTop: "3px" }}>
                        {vm.L.n223}
                      </div>
                    </div>
                  </div>
                  <div style={{ fontSize: "12px", lineHeight: "1.5", color: "rgba(255,255,255,0.7)" }}>{sc.resume}</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "7px", paddingTop: "10px", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <div style={{ display: "flex", gap: "3px" }}>
                        {liste(sc.crans).map((cr, i_cr) => (
                          <Fragment key={i_cr}>
                            <span style={sx({ display: "block", width: "14px", height: "5px", background: `${cr.fond ?? ""}` })} />
                          </Fragment>
                        ))}
                      </div>
                      <span style={{ fontSize: "9.5px", letterSpacing: "1.2px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)" }}>
                        {sc.effort}
                      </span>
                    </div>
                    <div style={{ fontSize: "11.5px", lineHeight: "1.5", color: "rgba(255,255,255,0.78)", textWrap: "pretty" }}>{sc.chemin}</div>
                  </div>
                  {vm.sources ? (
                    <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", lineHeight: "1.5", color: "rgba(0,217,255,0.75)" }}>
                      {"budget = somme des projets retenus · charge crête = ETP demandés ÷ "}{vm.capacite}{" ETP nets (18 déclarés × 80 %) · valeur = somme des notes"}
                    </div>
                  ) : null}
                </div>
              </Fragment>
            ))}
          </div>
          <div style={sx({ border: `1px solid ${vm.bordVerdict ?? ""}`, background: `${vm.fondVerdict ?? ""}`, padding: "20px", display: "flex", gap: "20px", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between" })}>
            <div style={{ minWidth: "0" }}>
              <div style={{ fontSize: "15px", fontWeight: "800", marginBottom: "6px" }}>{vm.titreVerdict}</div>
              <div style={{ fontSize: "13px", lineHeight: "1.6", color: "rgba(255,255,255,0.84)", maxWidth: "700px" }}>{vm.verdict}</div>
            </div>
            <span className="pl-h8" onClick={vm.SC?.soumettreScenario} role="button" tabIndex={vm.SC?.soumettreScenario ? 0 : -1} aria-disabled={vm.SC?.soumettreScenario ? undefined : true} onKeyDown={clavier} style={sx({ padding: "11px 18px", border: `1px solid ${vm.SC?.scenBoutonBord ?? ""}`, color: `${vm.SC?.scenBoutonCouleur ?? ""}`, fontSize: "11.5px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase", cursor: "pointer", whiteSpace: "nowrap" })}>
              {vm.SC?.scenBouton}
            </span>
          </div>
          {vm.SC?.scenSuiviVisible ? (
            <div style={sx({ border: "1px solid rgba(255,255,255,0.10)", borderLeft: `3px solid ${vm.SC?.scenSuiviCouleur ?? ""}`, background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)", padding: "18px 20px", display: "flex", flexDirection: "column", gap: "12px" })}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", flexWrap: "wrap", alignItems: "flex-start" }}>
                <div style={{ minWidth: "0", display: "flex", flexDirection: "column", gap: "6px" }}>
                  <span style={sx({ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: `${vm.SC?.scenSuiviCouleur ?? ""}` })}>
                    {vm.SC?.scenSuiviSur}
                  </span>
                  <span style={{ fontSize: "13px", lineHeight: "1.6", color: "rgba(255,255,255,0.84)", maxWidth: "720px", textWrap: "pretty" }}>
                    {vm.SC?.scenSuiviTexte}
                  </span>
                </div>
                <span onClick={vm.SC?.scenSuiviAller} role="button" tabIndex={vm.SC?.scenSuiviAller ? 0 : -1} aria-disabled={vm.SC?.scenSuiviAller ? undefined : true} onKeyDown={clavier} style={{ fontSize: "11px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase", color: "#00D9FF", cursor: "pointer", whiteSpace: "nowrap" }}>
                  {vm.SC?.scenSuiviLien}
                </span>
              </div>
              <div style={{ display: "flex", flexDirection: "column" }}>
                {liste(vm.SC?.scenSuiviLignes).map((sl, i_sl) => (
                  <Fragment key={i_sl}>
                    <div onClick={sl.ouvrir} role="button" tabIndex={sl.ouvrir ? 0 : -1} aria-disabled={sl.ouvrir ? undefined : true} onKeyDown={clavier} style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) auto", gap: "14px", alignItems: "center", padding: "10px 0", borderTop: "1px solid rgba(255,255,255,0.06)", cursor: "pointer" }}>
                      <div style={{ minWidth: "0" }}>
                        <div style={{ fontSize: "13px", fontWeight: "600" }}>{sl.nom}</div>
                        <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", color: "rgba(255,255,255,0.5)", marginTop: "2px" }}>
                          {sl.detail}
                        </div>
                      </div>
                      <span style={sx({ display: "inline-block", padding: "4px 9px", fontSize: "9.5px", fontWeight: "700", letterSpacing: "0.6px", textTransform: "uppercase", whiteSpace: "nowrap", color: `${sl.couleur ?? ""}`, border: `1px solid ${sl.couleur ?? ""}` })}>
                        {sl.etat}
                      </span>
                    </div>
                  </Fragment>
                ))}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px,1fr))", gap: "10px", marginTop: "6px" }}>
                {liste(vm.SC?.scenDecisionLignes).map((dl, i_dl) => (
                  <Fragment key={i_dl}>
                    <div style={{ display: "grid", gridTemplateColumns: "82px minmax(0,1fr)", gap: "12px", alignItems: "start", padding: "11px 13px", border: "1px solid rgba(255,255,255,0.08)", background: "rgba(255,255,255,0.02)" }}>
                      <span style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", fontWeight: "700", letterSpacing: "0.8px", textTransform: "uppercase", color: `${vm.SC?.scenSuiviCouleur ?? ""}` })}>
                        {dl.cle}
                      </span>
                      <span style={{ fontSize: "12px", lineHeight: "1.55", color: "rgba(255,255,255,0.84)", textWrap: "pretty" }}>{dl.texte}</span>
                    </div>
                  </Fragment>
                ))}
              </div>
            </div>
          ) : null}
          <div style={{ border: "1px solid rgba(255,255,255,0.10)", background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)", overflowX: "auto" }}>
            <div style={{ minWidth: "720px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 84px 76px 76px 104px", gap: "0 12px", padding: "12px 20px", borderBottom: "1px solid rgba(255,255,255,0.1)", background: "#0D0719", fontSize: "10px", fontWeight: "700", letterSpacing: "0.8px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)", whiteSpace: "nowrap", position: "sticky", top: "0", zIndex: "2" }}>
                <div>{vm.L.n62}</div>
                <div style={{ textAlign: "right" }}>{vm.L.n24}</div>
                <div style={{ textAlign: "right" }}>{vm.L.n225}</div>
                <div style={{ textAlign: "right" }}>{vm.L.n67}</div>
                <div style={{ textAlign: "right" }}>{vm.L.n226}</div>
              </div>
              {liste(vm.arbitrageScenario).map((x, i_x) => (
                <Fragment key={i_x}>
                  <div style={sx({ display: "grid", gridTemplateColumns: "minmax(0,1fr) 84px 76px 76px 104px", gap: "0 12px", padding: "12px 20px", borderBottom: "1px solid rgba(255,255,255,0.05)", alignItems: "center", opacity: `${x.opacite ?? ""}` })}>
                    <div style={{ fontSize: "13.5px", fontWeight: "600", lineHeight: "1.3", minWidth: "0" }}>{x.nom}</div>
                    <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "12px", textAlign: "right", color: "rgba(255,255,255,0.78)" }}>
                      {x.budget}
                    </div>
                    <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "12px", textAlign: "right", color: "rgba(255,255,255,0.78)" }}>
                      {x.etp}
                    </div>
                    <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "12px", textAlign: "right", color: "rgba(255,255,255,0.78)" }}>
                      {x.valeur}
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <span onClick={x.basculer} role="button" tabIndex={x.basculer ? 0 : -1} aria-disabled={x.basculer ? undefined : true} onKeyDown={clavier} style={sx({ display: "inline-block", padding: "5px 11px", fontSize: "10px", fontWeight: "700", letterSpacing: "0.5px", textTransform: "uppercase", whiteSpace: "nowrap", cursor: "pointer", color: `${x.couleur ?? ""}`, border: `1px solid ${x.couleur ?? ""}` })}>
                        {x.etat}
                      </span>
                    </div>
                  </div>
                </Fragment>
              ))}
            </div>
          </div>
          <div style={{ fontSize: "12.5px", lineHeight: "1.6", color: "rgba(255,255,255,0.62)", maxWidth: "760px" }}>
            {"Capacité nette : "}{vm.capacite}{" ETP (18 déclarés, 80 % disponibles). Un scénario n'est pas seulement une somme de budgets : s'il dépasse la capacité nette, il ne tient pas encore — la jauge indique l'effort pour y arriver, et la question posée au comité devient « lequel sort », pas « comment on tient »."}
          </div>
        </div>
      ) : null}
    </>
  );
}
