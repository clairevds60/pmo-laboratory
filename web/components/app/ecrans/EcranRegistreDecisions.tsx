// Généré par outils/convertir-maquette.mjs depuis la maquette « PMO Lab App v7 » — section « REGISTRE DES DÉCISIONS ».
// Pour changer l'écran : modifier la maquette puis relancer la conversion (voir CLAUDE.md).

import { Fragment } from "react";
import { type Vals, clavier, liste, sx } from "../outils";

export default function EcranRegistreDecisions({ vm }: { vm: Vals }) {
  return (
    <>
      {vm.P?.voirRegistre ? (
        <div style={{ padding: "24px 26px 40px", display: "flex", flexDirection: "column", gap: "20px", animation: "app-in .35s cubic-bezier(.4,0,.2,1) both" }}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: "22px", flexWrap: "wrap", alignItems: "flex-end" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "7px", maxWidth: "700px" }}>
              <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", letterSpacing: "2px", textTransform: "uppercase", color: "#00D9FF" }}>
                Registre des décisions · portefeuille DSI 2026
              </div>
              <div style={{ fontSize: "22px", fontWeight: "800", letterSpacing: "-0.02em" }}>{"La décision est l'objet"}</div>
              {vm.explications ? (
                <div style={{ fontSize: "13px", lineHeight: "1.6", color: "rgba(255,255,255,0.68)", textWrap: "pretty" }}>
                  {"Chaque dossier porte sa vie entière — pourquoi il existe, ce qu'on a écarté, ce qu'on a promis, ce que ça a donné. La charge, le budget et l'EVM deviennent les preuves qu'on y attache."}
                </div>
              ) : null}
            </div>
            <div style={{ display: "flex", gap: "24px", flex: "none" }}>
              <div style={{ borderTop: "2px solid #F59E0B", paddingTop: "9px" }}>
                <div style={{ fontSize: "24px", fontWeight: "800", fontVariantNumeric: "tabular-nums", letterSpacing: "-0.02em", color: "#F59E0B" }}>
                  {vm.P?.enAttente}
                </div>
                <div style={{ fontSize: "10px", letterSpacing: "1.4px", textTransform: "uppercase", color: "rgba(255,255,255,0.55)", marginTop: "3px" }}>
                  en attente de décision
                </div>
              </div>
              <div style={{ borderTop: "2px solid #00D9FF", paddingTop: "9px" }}>
                <div style={{ fontSize: "24px", fontWeight: "800", fontVariantNumeric: "tabular-nums", letterSpacing: "-0.02em" }}>{vm.P?.enJeu}</div>
                <div style={{ fontSize: "10px", letterSpacing: "1.4px", textTransform: "uppercase", color: "rgba(255,255,255,0.55)", marginTop: "3px" }}>
                  en jeu, tous dossiers
                </div>
              </div>
              <div style={sx({ borderTop: `2px solid ${vm.P?.tenuCouleur ?? ""}`, paddingTop: "9px" })}>
                <div style={sx({ fontSize: "24px", fontWeight: "800", fontVariantNumeric: "tabular-nums", letterSpacing: "-0.02em", color: `${vm.P?.tenuCouleur ?? ""}` })}>
                  {vm.P?.tenuTexte}
                </div>
                <div style={{ fontSize: "10px", letterSpacing: "1.4px", textTransform: "uppercase", color: "rgba(255,255,255,0.55)", marginTop: "3px" }}>
                  promesses tenues
                </div>
              </div>
            </div>
          </div>
          <div style={{ display: "flex", gap: "0", border: "1px solid rgba(255,255,255,0.10)", overflow: "hidden" }}>
            {liste(vm.P?.jauge).map((jg, i_jg) => (
              <Fragment key={i_jg}>
                <div title={jg.titre} style={sx({ width: `${jg.largeur ?? ""}`, background: `${jg.couleur ?? ""}`, height: "8px" })} />
              </Fragment>
            ))}
          </div>
          {vm.P?.perimActif ? (
            <div style={{ borderLeft: "3px solid #00D9FF", background: "rgba(0,217,255,0.06)", padding: "12px 16px", fontSize: "12.5px", lineHeight: "1.55", color: "rgba(255,255,255,0.8)" }}>
              {vm.P?.perimTexte}
            </div>
          ) : null}
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            {liste(vm.P?.filtres).map((bf, i_bf) => (
              <Fragment key={i_bf}>
                <span onClick={bf.choisir} role="button" tabIndex={bf.choisir ? 0 : -1} aria-disabled={bf.choisir ? undefined : true} onKeyDown={clavier} style={sx({ display: "flex", alignItems: "center", gap: "9px", padding: "9px 14px", border: `1px solid ${bf.bord ?? ""}`, background: `${bf.fond ?? ""}`, cursor: "pointer" })}>
                  <span style={sx({ width: "7px", height: "7px", flex: "none", background: `${bf.pastille ?? ""}` })} />
                  <span style={sx({ fontSize: "12px", fontWeight: `${bf.poids ?? ""}`, color: "#FFFFFF" })}>{bf.nom}</span>
                  <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", color: "rgba(255,255,255,0.5)" }}>{bf.nb}</span>
                </span>
              </Fragment>
            ))}
          </div>
          <div style={{ border: "1px solid rgba(255,255,255,0.10)", background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)" }}>
            <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 124px 100px 126px 86px", gap: "0 16px", padding: "12px 20px", borderBottom: "1px solid rgba(255,255,255,0.08)", fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", letterSpacing: "1.2px", textTransform: "uppercase", color: "rgba(255,255,255,0.42)" }}>
              <div>Dossier de décision</div>
              <div>Déclencheur</div>
              <div style={{ textAlign: "right" }}>En jeu</div>
              <div>Porteur</div>
              <div style={{ textAlign: "right" }}>Chaîne</div>
            </div>
            {liste(vm.P?.liste).map((do_, i_do_) => (
              <Fragment key={i_do_}>
                <div onClick={do_.ouvrir} role="button" tabIndex={do_.ouvrir ? 0 : -1} aria-disabled={do_.ouvrir ? undefined : true} onKeyDown={clavier} style={sx({ display: "grid", gridTemplateColumns: "minmax(0,1fr) 124px 100px 126px 86px", gap: "0 16px", padding: "14px 20px", borderBottom: "1px solid rgba(255,255,255,0.05)", alignItems: "center", cursor: "pointer", borderLeft: `3px solid ${do_.etatCouleur ?? ""}` })}>
                  <div style={{ minWidth: "0", display: "flex", flexDirection: "column", gap: "4px" }}>
                    <div style={{ display: "flex", alignItems: "baseline", gap: "10px", minWidth: "0" }}>
                      <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", color: "rgba(255,255,255,0.4)", flex: "none" }}>
                        {do_.ref}
                      </span>
                      <span style={{ fontSize: "13.5px", fontWeight: "700", letterSpacing: "-0.01em", minWidth: "0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                        {do_.titre}
                      </span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "9px" }}>
                      <span style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", letterSpacing: "1px", textTransform: "uppercase", color: `${do_.etatCouleur ?? ""}` })}>
                        {do_.etatNom}
                      </span>
                      <span style={{ fontSize: "11px", color: "rgba(255,255,255,0.45)" }}>{do_.age}</span>
                    </div>
                  </div>
                  <div style={{ fontSize: "11.5px", color: "rgba(255,255,255,0.62)", minWidth: "0" }}>{do_.declType}</div>
                  <div style={sx({ textAlign: "right", fontSize: "13px", fontWeight: "700", fontVariantNumeric: "tabular-nums", color: `${do_.montantCouleur ?? ""}` })}>
                    {do_.montant}
                  </div>
                  <div style={{ fontSize: "11.5px", color: "rgba(255,255,255,0.7)", minWidth: "0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {do_.porteur}
                  </div>
                  <div style={{ display: "flex", gap: "3px", justifyContent: "flex-end" }}>
                    {liste(do_.chaine).map((ch, i_ch) => (
                      <Fragment key={i_ch}>
                        <span title={ch.nom} style={sx({ width: "12px", height: "12px", background: `${ch.fond ?? ""}`, border: `1px solid ${ch.bord ?? ""}` })} />
                      </Fragment>
                    ))}
                  </div>
                </div>
              </Fragment>
            ))}
          </div>
          <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", padding: "14px 18px", border: "1px solid rgba(255,255,255,0.08)", background: "rgba(255,255,255,0.02)" }}>
            <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", letterSpacing: "1.2px", textTransform: "uppercase", color: "rgba(255,255,255,0.45)", alignSelf: "center" }}>
              Chaîne
            </span>
            {liste(vm.P?.legende).map((lg, i_lg) => (
              <Fragment key={i_lg}>
                <span style={{ display: "flex", alignItems: "center", gap: "7px" }}>
                  <span style={sx({ width: "11px", height: "11px", background: `${lg.fond ?? ""}`, border: `1px solid ${lg.bord ?? ""}` })} />
                  <span style={{ fontSize: "11.5px", color: "rgba(255,255,255,0.65)" }}>{lg.nom}</span>
                </span>
              </Fragment>
            ))}
          </div>
        </div>
      ) : null}
    </>
  );
}
