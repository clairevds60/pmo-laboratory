// Généré par outils/convertir-maquette.mjs depuis la maquette « PMO Lab App v7 » — section « DOSSIER DE DÉCISION ».
// Pour changer l'écran : modifier la maquette puis relancer la conversion (voir CLAUDE.md).

import { Fragment } from "react";
import { type Vals, clavier, liste, sx } from "../outils";

export default function EcranDossierDecision({ vm }: { vm: Vals }) {
  return (
    <>
      {vm.P?.voirDossier ? (
        <div style={{ padding: "22px 26px 40px", display: "flex", flexDirection: "column", gap: "18px", animation: "app-in .35s cubic-bezier(.4,0,.2,1) both" }}>
          <div onClick={vm.P?.retour} role="button" tabIndex={vm.P?.retour ? 0 : -1} aria-disabled={vm.P?.retour ? undefined : true} onKeyDown={clavier} style={{ alignSelf: "flex-start", fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", letterSpacing: "1.2px", textTransform: "uppercase", color: "rgba(255,255,255,0.55)", cursor: "pointer" }}>
            ← Registre des décisions
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", gap: "22px", flexWrap: "wrap", alignItems: "flex-start", paddingBottom: "18px", borderBottom: "1px solid rgba(255,255,255,0.10)" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "9px", minWidth: "0", flex: "1 1 420px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
                <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", color: "rgba(255,255,255,0.45)" }}>{vm.P?.d?.ref}</span>
                <span style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", letterSpacing: "1.1px", textTransform: "uppercase", padding: "4px 10px", background: `${vm.P?.d?.etatFond ?? ""}`, color: `${vm.P?.d?.etatCouleur ?? ""}` })}>
                  {vm.P?.d?.etatNom}
                </span>
                <span style={{ fontSize: "11.5px", color: "rgba(255,255,255,0.45)" }}>{vm.P?.d?.projet}</span>
              </div>
              <div style={{ fontSize: "23px", fontWeight: "800", letterSpacing: "-0.025em", lineHeight: "1.2", textWrap: "pretty" }}>
                {vm.P?.d?.titre}
              </div>
              <div style={{ fontSize: "13px", lineHeight: "1.6", color: "rgba(255,255,255,0.66)", maxWidth: "660px", textWrap: "pretty" }}>
                {vm.P?.d?.resume}
              </div>
            </div>
            <div style={{ display: "flex", gap: "24px", flex: "none" }}>
              <div style={sx({ borderTop: `2px solid ${vm.P?.d?.montantFilet ?? ""}`, paddingTop: "9px" })}>
                <div style={sx({ fontSize: "23px", fontWeight: "800", fontVariantNumeric: "tabular-nums", letterSpacing: "-0.02em", color: `${vm.P?.d?.montantCouleur ?? ""}` })}>
                  {vm.P?.d?.montant}
                </div>
                <div style={{ fontSize: "10px", letterSpacing: "1.4px", textTransform: "uppercase", color: "rgba(255,255,255,0.55)", marginTop: "3px" }}>
                  en jeu
                </div>
              </div>
              <div style={{ borderTop: "2px solid rgba(255,255,255,0.2)", paddingTop: "9px", maxWidth: "150px" }}>
                <div style={{ fontSize: "13.5px", fontWeight: "700", lineHeight: "1.35" }}>{vm.P?.d?.porteur}</div>
                <div style={{ fontSize: "10px", letterSpacing: "1.4px", textTransform: "uppercase", color: "rgba(255,255,255,0.55)", marginTop: "5px" }}>
                  porteur du dossier
                </div>
              </div>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(135px,1fr))", gap: "1px", background: "rgba(255,255,255,0.10)", border: "1px solid rgba(255,255,255,0.10)" }}>
            {liste(vm.P?.d?.chaine).map((ch, i_ch) => (
              <Fragment key={i_ch}>
                <div style={sx({ background: `${ch.fond ?? ""}`, padding: "13px 15px", display: "flex", flexDirection: "column", gap: "6px", borderTop: `2px solid ${ch.filet ?? ""}`, minWidth: "0" })}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
                    <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", color: "rgba(255,255,255,0.4)" }}>{ch.num}</span>
                    <span style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9px", letterSpacing: "0.8px", textTransform: "uppercase", color: `${ch.filet ?? ""}` })}>
                      {ch.etat}
                    </span>
                  </div>
                  <div style={sx({ fontSize: "12.5px", fontWeight: `${ch.poids ?? ""}`, color: `${ch.couleur ?? ""}` })}>{ch.nom}</div>
                </div>
              </Fragment>
            ))}
          </div>
          <div style={{ border: "1px solid rgba(255,255,255,0.10)", background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)" }}>
            <div style={{ padding: "16px 20px", borderBottom: "1px solid rgba(255,255,255,0.08)", display: "flex", alignItems: "baseline", gap: "13px", flexWrap: "wrap" }}>
              <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", fontWeight: "600", color: "#00D9FF" }}>01</span>
              <span style={{ fontSize: "15.5px", fontWeight: "800", letterSpacing: "-0.01em" }}>Déclencheur</span>
              <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.5)" }}>pourquoi ce dossier existe</span>
            </div>
            <div style={{ padding: "19px 20px", display: "flex", flexDirection: "column", gap: "15px" }}>
              <div style={{ display: "flex", gap: "11px", alignItems: "baseline", flexWrap: "wrap" }}>
                <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", letterSpacing: "1.1px", textTransform: "uppercase", padding: "4px 9px", background: "rgba(0,217,255,0.14)", color: "#00D9FF" }}>
                  {vm.P?.d?.declQuand}
                </span>
                <span style={{ fontSize: "12.5px", color: "rgba(255,255,255,0.68)" }}>{vm.P?.d?.declRegle}</span>
              </div>
              <div style={{ fontSize: "13.5px", lineHeight: "1.65", color: "rgba(255,255,255,0.84)", maxWidth: "760px", textWrap: "pretty" }}>
                {vm.P?.d?.declTexte}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(175px,1fr))", gap: "12px" }}>
                {liste(vm.P?.d?.preuves).map((pv, i_pv) => (
                  <Fragment key={i_pv}>
                    <div style={sx({ borderLeft: `2px solid ${pv.couleur ?? ""}`, padding: "2px 0 2px 12px", display: "flex", flexDirection: "column", gap: "4px" })}>
                      <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9px", letterSpacing: "1.1px", textTransform: "uppercase", color: "rgba(255,255,255,0.45)" }}>
                        {pv.nom}
                      </span>
                      <span style={sx({ fontSize: "17px", fontWeight: "800", fontVariantNumeric: "tabular-nums", letterSpacing: "-0.02em", color: `${pv.couleur ?? ""}` })}>
                        {pv.valeur}
                      </span>
                      <span style={{ fontSize: "11px", lineHeight: "1.45", color: "rgba(255,255,255,0.55)", textWrap: "pretty" }}>{pv.note}</span>
                    </div>
                  </Fragment>
                ))}
              </div>
              {vm.P?.src ? (
                <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", lineHeight: "1.5", color: "rgba(0,217,255,0.7)" }}>
                  {vm.P?.d?.declSource}
                </div>
              ) : null}
            </div>
          </div>
          <div style={{ border: "1px solid rgba(255,255,255,0.10)", background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)" }}>
            <div style={{ padding: "16px 20px", borderBottom: "1px solid rgba(255,255,255,0.08)", display: "flex", alignItems: "baseline", gap: "13px", flexWrap: "wrap" }}>
              <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", fontWeight: "600", color: "#00D9FF" }}>02</span>
              <span style={{ fontSize: "15.5px", fontWeight: "800", letterSpacing: "-0.01em" }}>Options instruites</span>
              <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.5)" }}>comparées sur les mêmes axes</span>
            </div>
            <div style={{ padding: "19px 20px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(235px,1fr))", gap: "13px" }}>
              {liste(vm.P?.d?.options).map((op, i_op) => (
                <Fragment key={i_op}>
                  <div style={sx({ border: `1px solid ${op.bord ?? ""}`, background: `${op.fond ?? ""}`, padding: "16px", display: "flex", flexDirection: "column", gap: "11px", minWidth: "0" })}>
                    <div style={{ display: "flex", justifyContent: "space-between", gap: "9px", alignItems: "flex-start" }}>
                      <span style={sx({ fontSize: "13px", fontWeight: "700", lineHeight: "1.4", minWidth: "0", textWrap: "pretty", color: `${op.nomCouleur ?? ""}` })}>
                        {op.nom}
                      </span>
                      <span style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9px", letterSpacing: "0.8px", textTransform: "uppercase", color: `${op.marqueCouleur ?? ""}`, flex: "none", whiteSpace: "nowrap" })}>
                        {op.marque}
                      </span>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                      {liste(op.axes).map((ax, i_ax) => (
                        <Fragment key={i_ax}>
                          <div style={{ display: "grid", gridTemplateColumns: "78px minmax(0,1fr)", gap: "9px", alignItems: "baseline" }}>
                            <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", letterSpacing: "0.8px", textTransform: "uppercase", color: "rgba(255,255,255,0.45)" }}>
                              {ax.nom}
                            </span>
                            <span style={sx({ fontSize: "12px", fontWeight: "600", fontVariantNumeric: "tabular-nums", color: `${ax.couleur ?? ""}` })}>
                              {ax.valeur}
                            </span>
                          </div>
                        </Fragment>
                      ))}
                    </div>
                    <div style={{ fontSize: "11.5px", lineHeight: "1.5", color: "rgba(255,255,255,0.62)", textWrap: "pretty" }}>{op.note}</div>
                  </div>
                </Fragment>
              ))}
            </div>
          </div>
          <div style={sx({ border: `1px solid ${vm.P?.d?.decBord ?? ""}`, background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)" })}>
            <div style={{ padding: "16px 20px", borderBottom: "1px solid rgba(255,255,255,0.08)", display: "flex", alignItems: "baseline", gap: "13px", flexWrap: "wrap" }}>
              <span style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", fontWeight: "600", color: `${vm.P?.d?.decAccent ?? ""}` })}>
                03
              </span>
              <span style={{ fontSize: "15.5px", fontWeight: "800", letterSpacing: "-0.01em" }}>Décision</span>
              <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.5)" }}>{vm.P?.d?.decSousTitre}</span>
            </div>
            {vm.P?.d?.decPrise ? (
              <div style={{ padding: "19px 20px", display: "flex", flexDirection: "column", gap: "17px" }}>
                <div style={{ display: "flex", gap: "13px", alignItems: "baseline", flexWrap: "wrap" }}>
                  <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", letterSpacing: "1.1px", textTransform: "uppercase", padding: "4px 9px", background: "rgba(167,139,250,0.16)", color: "#A78BFA" }}>
                    {vm.P?.d?.decQuand}
                  </span>
                  <span style={{ fontSize: "12.5px", color: "rgba(255,255,255,0.68)" }}>{vm.P?.d?.decInstance}</span>
                </div>
                <div style={{ borderLeft: "3px solid #A78BFA", padding: "3px 0 3px 15px", display: "flex", flexDirection: "column", gap: "7px" }}>
                  <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9px", letterSpacing: "1.2px", textTransform: "uppercase", color: "rgba(255,255,255,0.45)" }}>
                    Option retenue
                  </span>
                  <span style={{ fontSize: "15.5px", fontWeight: "800", letterSpacing: "-0.01em", color: "#FFFFFF", textWrap: "pretty" }}>
                    {vm.P?.d?.decRetenue}
                  </span>
                  <span style={{ fontSize: "12.5px", lineHeight: "1.6", color: "rgba(255,255,255,0.76)", maxWidth: "660px", fontStyle: "italic", textWrap: "pretty", overflowWrap: "anywhere", minWidth: "0" }}>
                    {vm.P?.d?.decMotif}
                  </span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "9px" }}>
                  <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9px", letterSpacing: "1.2px", textTransform: "uppercase", color: "rgba(255,255,255,0.45)" }}>
                    Explicitement écarté — et pourquoi
                  </span>
                  {liste(vm.P?.d?.ecartees).map((ec, i_ec) => (
                    <Fragment key={i_ec}>
                      <div style={{ display: "grid", gridTemplateColumns: "minmax(0,235px) minmax(0,1fr)", gap: "16px", padding: "9px 0", borderTop: "1px solid rgba(255,255,255,0.06)", alignItems: "baseline" }}>
                        <span style={{ fontSize: "12.5px", fontWeight: "600", color: "rgba(255,255,255,0.6)", textDecoration: "line-through", textWrap: "pretty" }}>
                          {ec.nom}
                        </span>
                        <span style={{ fontSize: "12.5px", lineHeight: "1.55", color: "rgba(255,255,255,0.74)", textWrap: "pretty" }}>
                          {ec.pourquoi}
                        </span>
                      </div>
                    </Fragment>
                  ))}
                </div>
                <div style={{ display: "flex", gap: "7px", flexWrap: "wrap", paddingTop: "3px" }}>
                  {liste(vm.P?.d?.voix).map((vo, i_vo) => (
                    <Fragment key={i_vo}>
                      <span style={sx({ display: "flex", alignItems: "center", gap: "7px", padding: "6px 11px", border: `1px solid ${vo.bord ?? ""}`, background: "rgba(255,255,255,0.03)" })}>
                        <span style={sx({ width: "19px", height: "19px", flex: "none", display: "flex", alignItems: "center", justifyContent: "center", background: `${vo.pastille ?? ""}`, color: "#0C0618", fontSize: "8.5px", fontWeight: "800" })}>
                          {vo.init}
                        </span>
                        <span style={{ fontSize: "11px", color: "rgba(255,255,255,0.72)" }}>{vo.nom}</span>
                        <span style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", letterSpacing: "0.7px", textTransform: "uppercase", color: `${vo.couleur ?? ""}` })}>
                          {vo.position}
                        </span>
                      </span>
                    </Fragment>
                  ))}
                </div>
              </div>
            ) : null}
            {vm.P?.d?.decAttente ? (
              <div style={{ padding: "22px 20px", display: "flex", flexDirection: "column", gap: "11px", alignItems: "flex-start" }}>
                <div style={sx({ fontSize: "14px", fontWeight: "700", color: `${vm.P?.d?.decAccent ?? ""}` })}>{vm.P?.d?.decAttenteTitre}</div>
                <div style={{ fontSize: "12.5px", lineHeight: "1.6", color: "rgba(255,255,255,0.7)", maxWidth: "620px", textWrap: "pretty" }}>
                  {vm.P?.d?.decAttenteTexte}
                </div>
              </div>
            ) : null}
          </div>
          <div style={{ border: "1px solid rgba(255,255,255,0.10)", background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)" }}>
            <div style={{ padding: "16px 20px", borderBottom: "1px solid rgba(255,255,255,0.08)", display: "flex", alignItems: "baseline", gap: "13px", flexWrap: "wrap" }}>
              <span style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", fontWeight: "600", color: `${vm.P?.d?.promAccent ?? ""}` })}>
                04
              </span>
              <span style={{ fontSize: "15.5px", fontWeight: "800", letterSpacing: "-0.01em" }}>Promesse</span>
              <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.5)" }}>ce que la décision engage, daté et porté</span>
            </div>
            {vm.P?.d?.promPrise ? (
              <div style={{ padding: "19px 20px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(185px,1fr))", gap: "18px" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                  <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9px", letterSpacing: "1.2px", textTransform: "uppercase", color: "rgba(255,255,255,0.45)" }}>
                    Indicateur
                  </span>
                  <span style={{ fontSize: "13.5px", fontWeight: "600", lineHeight: "1.45", textWrap: "pretty" }}>{vm.P?.d?.promIndic}</span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                  <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9px", letterSpacing: "1.2px", textTransform: "uppercase", color: "rgba(255,255,255,0.45)" }}>
                    Montant engagé
                  </span>
                  <span style={{ fontSize: "21px", fontWeight: "800", fontVariantNumeric: "tabular-nums", letterSpacing: "-0.02em", color: "#00D9FF" }}>
                    {vm.P?.d?.promMontant}
                  </span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                  <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9px", letterSpacing: "1.2px", textTransform: "uppercase", color: "rgba(255,255,255,0.45)" }}>
                    Mesuré le
                  </span>
                  <span style={{ fontSize: "13.5px", fontWeight: "700", fontVariantNumeric: "tabular-nums" }}>{vm.P?.d?.promDate}</span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                  <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9px", letterSpacing: "1.2px", textTransform: "uppercase", color: "rgba(255,255,255,0.45)" }}>
                    Qui porte la promesse
                  </span>
                  <span style={{ fontSize: "13px", fontWeight: "600" }}>{vm.P?.d?.promPorteur}</span>
                </div>
                <div style={{ gridColumn: "1/-1", borderLeft: "2px solid rgba(0,217,255,0.4)", paddingLeft: "13px", display: "flex", flexDirection: "column", gap: "4px" }}>
                  <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9px", letterSpacing: "1.2px", textTransform: "uppercase", color: "rgba(255,255,255,0.45)" }}>
                    {"À quoi on saura que c'est tenu"}
                  </span>
                  <span style={{ fontSize: "12.5px", lineHeight: "1.6", color: "rgba(255,255,255,0.8)", maxWidth: "680px", textWrap: "pretty" }}>
                    {vm.P?.d?.promCritere}
                  </span>
                </div>
              </div>
            ) : null}
            {vm.P?.d?.promVide ? (
              <div style={{ padding: "22px 20px", fontSize: "12.5px", lineHeight: "1.6", color: "rgba(255,255,255,0.6)", maxWidth: "620px", textWrap: "pretty" }}>
                {vm.P?.d?.promVideTexte}
              </div>
            ) : null}
          </div>
          <div style={sx({ border: `1px solid ${vm.P?.d?.preuveBord ?? ""}`, background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)" })}>
            <div style={{ padding: "16px 20px", borderBottom: "1px solid rgba(255,255,255,0.08)", display: "flex", alignItems: "baseline", gap: "13px", flexWrap: "wrap" }}>
              <span style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", fontWeight: "600", color: `${vm.P?.d?.preuveAccent ?? ""}` })}>
                05
              </span>
              <span style={{ fontSize: "15.5px", fontWeight: "800", letterSpacing: "-0.01em" }}>Preuve</span>
              <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.5)" }}>la promesse a-t-elle été tenue</span>
            </div>
            {vm.P?.d?.preuveFaite ? (
              <div style={{ padding: "19px 20px", display: "flex", flexDirection: "column", gap: "15px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", flexWrap: "wrap", alignItems: "center" }}>
                  <div style={{ display: "flex", alignItems: "baseline", gap: "14px", flexWrap: "wrap" }}>
                    <span style={sx({ fontSize: "27px", fontWeight: "800", fontVariantNumeric: "tabular-nums", letterSpacing: "-0.025em", color: `${vm.P?.d?.preuveAccent ?? ""}` })}>
                      {vm.P?.d?.preuveChiffre}
                    </span>
                    <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.6)" }}>{vm.P?.d?.preuveContre}</span>
                  </div>
                  <span style={sx({ padding: "6px 13px", fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", fontWeight: "600", letterSpacing: "1.2px", textTransform: "uppercase", background: `${vm.P?.d?.preuveFond ?? ""}`, color: `${vm.P?.d?.preuveAccent ?? ""}` })}>
                    {vm.P?.d?.preuveVerdict}
                  </span>
                </div>
                <div style={{ height: "7px", background: "rgba(255,255,255,0.08)", maxWidth: "520px" }}>
                  <div style={sx({ height: "7px", width: `${vm.P?.d?.preuveBarre ?? ""}`, background: `${vm.P?.d?.preuveAccent ?? ""}` })} />
                </div>
                <div style={{ fontSize: "13px", lineHeight: "1.65", color: "rgba(255,255,255,0.8)", maxWidth: "720px", textWrap: "pretty" }}>
                  {vm.P?.d?.preuveTexte}
                </div>
                {vm.P?.d?.relance ? (
                  <div style={{ borderLeft: "3px solid #F59E0B", background: "rgba(245,158,11,0.07)", padding: "14px 17px", display: "flex", flexDirection: "column", gap: "6px" }}>
                    <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", letterSpacing: "1.2px", textTransform: "uppercase", color: "#F59E0B" }}>
                      La chaîne repart
                    </span>
                    <span style={{ fontSize: "12.5px", lineHeight: "1.6", color: "rgba(255,255,255,0.8)", maxWidth: "680px", textWrap: "pretty" }}>
                      {vm.P?.d?.relanceTexte}
                    </span>
                  </div>
                ) : null}
              </div>
            ) : null}
            {vm.P?.d?.preuveAttente ? (
              <div style={{ padding: "22px 20px", fontSize: "12.5px", lineHeight: "1.6", color: "rgba(255,255,255,0.6)", maxWidth: "660px", textWrap: "pretty" }}>
                {vm.P?.d?.preuveAttenteTexte}
              </div>
            ) : null}
          </div>
          <div style={{ display: "flex", gap: "9px", flexWrap: "wrap" }}>
            {vm.P?.aFiche ? (
              <span onClick={vm.P?.ouvrirFiche} role="button" tabIndex={vm.P?.ouvrirFiche ? 0 : -1} aria-disabled={vm.P?.ouvrirFiche ? undefined : true} onKeyDown={clavier} style={{ padding: "11px 17px", border: "1px solid rgba(0,217,255,0.45)", background: "rgba(0,217,255,0.10)", fontSize: "12.5px", fontWeight: "700", color: "#FFFFFF", cursor: "pointer" }}>
                {vm.P?.ficheNom}
              </span>
            ) : null}
            {liste(vm.P?.nav).map((nv, i_nv) => (
              <Fragment key={i_nv}>
                <span onClick={nv.aller} role="button" tabIndex={nv.aller ? 0 : -1} aria-disabled={nv.aller ? undefined : true} onKeyDown={clavier} style={{ padding: "11px 17px", border: "1px solid rgba(255,255,255,0.16)", background: "rgba(255,255,255,0.03)", fontSize: "12.5px", fontWeight: "600", color: "rgba(255,255,255,0.78)", cursor: "pointer" }}>
                  {nv.nom}
                </span>
              </Fragment>
            ))}
          </div>
        </div>
      ) : null}
    </>
  );
}
