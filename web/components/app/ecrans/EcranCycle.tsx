// Généré par outils/convertir-maquette.mjs depuis la maquette « PMO Lab App v7 » — section « CYCLE DU MOIS ».
// Pour changer l'écran : modifier la maquette puis relancer la conversion (voir CLAUDE.md).

import { Fragment } from "react";
import { type Vals, clavier, liste, sx } from "../outils";

export default function EcranCycle({ vm }: { vm: Vals }) {
  return (
    <>
      {vm.P?.voirCycle ? (
        <div style={{ padding: "24px 26px 40px", display: "flex", flexDirection: "column", gap: "22px", animation: "app-in .35s cubic-bezier(.4,0,.2,1) both" }}>
          {vm.sepPilotage ? (
            <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
              <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", letterSpacing: "2px", textTransform: "uppercase", color: "rgba(255,255,255,0.45)", flex: "none" }}>
                {vm.sepCycle}
              </span>
              <span style={{ flex: "1", height: "1px", background: "rgba(255,255,255,0.10)" }} />
            </div>
          ) : null}
          <div style={{ display: "flex", flexDirection: "column", gap: "7px", maxWidth: "740px" }}>
            <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", letterSpacing: "2px", textTransform: "uppercase", color: "#00D9FF" }}>
              {vm.P?.cycleTitre}
            </div>
            <div style={{ fontSize: "22px", fontWeight: "800", letterSpacing: "-0.02em" }}>Le mois est le parcours</div>
            {vm.explications ? (
              <div style={{ fontSize: "13px", lineHeight: "1.6", color: "rgba(255,255,255,0.68)", textWrap: "pretty" }}>
                {"Cinq stations, dans l'ordre. Chacune produit la matière de la suivante, et une porte empêche d'avancer tant que la station n'a pas livré ce qu'elle doit. Le cycle se referme : on mesure au J+30 ce qu'on a décidé le mois d'avant."}
              </div>
            ) : null}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px,1fr))", gap: "1px", background: "rgba(255,255,255,0.10)", border: "1px solid rgba(255,255,255,0.10)" }}>
            {liste(vm.P?.stations).map((st, i_st) => (
              <Fragment key={i_st}>
                <div onClick={st.aller} role="button" tabIndex={st.aller ? 0 : -1} aria-disabled={st.aller ? undefined : true} onKeyDown={clavier} style={sx({ background: `${st.fond ?? ""}`, padding: "15px 16px 14px", display: "flex", flexDirection: "column", gap: "8px", cursor: `${st.curseur ?? ""}`, opacity: `${st.opacite ?? ""}`, borderTop: `3px solid ${st.filet ?? ""}`, minWidth: "0" })}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px" }}>
                    <span style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", letterSpacing: "1.4px", color: `${st.couleurJour ?? ""}` })}>
                      {st.jour}
                    </span>
                    <span style={sx({ width: "8px", height: "8px", flex: "none", background: `${st.pastille ?? ""}`, boxShadow: `0 0 8px ${st.pastille ?? ""}` })} />
                  </div>
                  <div style={sx({ fontSize: "14.5px", fontWeight: `${st.poids ?? ""}`, color: `${st.couleurNom ?? ""}`, letterSpacing: "-0.01em" })}>
                    {st.nom}
                  </div>
                  <div style={{ fontSize: "11px", lineHeight: "1.45", color: "rgba(255,255,255,0.55)", minHeight: "32px", textWrap: "pretty" }}>
                    {st.sous}
                  </div>
                  <div style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", letterSpacing: "1px", textTransform: "uppercase", color: `${st.pastille ?? ""}` })}>
                    {st.etat}
                  </div>
                  {st.bloque ? (
                    <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", lineHeight: "1.45", color: "#F59E0B", overflowWrap: "anywhere" }}>
                      {st.raison}
                    </div>
                  ) : null}
                </div>
              </Fragment>
            ))}
          </div>
          {vm.P?.aPreparer ? (
            <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: "20px", flexWrap: "wrap", alignItems: "flex-end" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "6px", maxWidth: "660px" }}>
                  <div style={{ fontSize: "18px", fontWeight: "800", letterSpacing: "-0.02em" }}>Ce que le mois impose</div>
                  {vm.explications ? (
                    <div style={{ fontSize: "12.5px", lineHeight: "1.6", color: "rgba(255,255,255,0.66)", textWrap: "pretty" }}>
                      Les règles tournent sur la charge, les risques, le budget et les bénéfices. Vous décidez lesquels saisissent le comité — les autres restent tracés comme écartés, avec la date.
                    </div>
                  ) : null}
                </div>
                <div style={{ display: "flex", gap: "22px", flex: "none" }}>
                  <div style={{ borderTop: "2px solid #00D9FF", paddingTop: "9px" }}>
                    <div style={{ fontSize: "22px", fontWeight: "800", fontVariantNumeric: "tabular-nums", letterSpacing: "-0.02em" }}>
                      {vm.P?.nbSaisines}
                    </div>
                    <div style={{ fontSize: "10px", letterSpacing: "1.4px", textTransform: "uppercase", color: "rgba(255,255,255,0.55)", marginTop: "3px" }}>
                      saisines retenues
                    </div>
                  </div>
                  <div style={sx({ borderTop: `2px solid ${vm.P?.enjeuCouleur ?? ""}`, paddingTop: "9px" })}>
                    <div style={sx({ fontSize: "22px", fontWeight: "800", fontVariantNumeric: "tabular-nums", letterSpacing: "-0.02em", color: `${vm.P?.enjeuCouleur ?? ""}` })}>
                      {vm.P?.enjeuTotal}
                    </div>
                    <div style={{ fontSize: "10px", letterSpacing: "1.4px", textTransform: "uppercase", color: "rgba(255,255,255,0.55)", marginTop: "3px" }}>
                      en jeu ce mois
                    </div>
                  </div>
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "1px", background: "rgba(255,255,255,0.09)", border: "1px solid rgba(255,255,255,0.10)" }}>
                {liste(vm.P?.signaux).map((sg, i_sg) => (
                  <Fragment key={i_sg}>
                    <div style={sx({ background: `${sg.fond ?? ""}`, padding: "17px 20px", display: "grid", gridTemplateColumns: "26px minmax(0,1fr) auto", gap: "16px", alignItems: "flex-start" })}>
                      <span onClick={sg.basculer} role="button" tabIndex={sg.basculer ? 0 : -1} aria-disabled={sg.basculer ? undefined : true} onKeyDown={clavier} style={sx({ width: "20px", height: "20px", marginTop: "2px", border: `1.5px solid ${sg.caseBord ?? ""}`, background: `${sg.caseFond ?? ""}`, color: "#0C0618", fontSize: "12px", fontWeight: "800", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flex: "none" })}>
                        {sg.coche}
                      </span>
                      <div style={{ minWidth: "0", display: "flex", flexDirection: "column", gap: "8px" }}>
                        <div style={{ display: "flex", gap: "11px", alignItems: "baseline", flexWrap: "wrap" }}>
                          <span style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9px", fontWeight: "600", letterSpacing: "1.1px", textTransform: "uppercase", padding: "3px 7px", color: "#0C0618", background: `${sg.typeCouleur ?? ""}` })}>
                            {sg.type}
                          </span>
                          <span style={{ fontSize: "14px", fontWeight: "700", letterSpacing: "-0.01em", minWidth: "0" }}>{sg.titre}</span>
                        </div>
                        <div style={{ fontSize: "12.5px", lineHeight: "1.6", color: "rgba(255,255,255,0.72)", maxWidth: "720px", textWrap: "pretty" }}>
                          {sg.texte}
                        </div>
                        <div style={{ display: "flex", gap: "9px", flexWrap: "wrap" }}>
                          {liste(sg.preuves).map((pr, i_pr) => (
                            <Fragment key={i_pr}>
                              <span style={sx({ display: "flex", alignItems: "baseline", gap: "7px", padding: "5px 10px", background: "rgba(255,255,255,0.04)", borderLeft: `2px solid ${pr.couleur ?? ""}` })}>
                                <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", letterSpacing: "0.8px", textTransform: "uppercase", color: "rgba(255,255,255,0.5)" }}>
                                  {pr.nom}
                                </span>
                                <span style={sx({ fontSize: "12px", fontWeight: "700", fontVariantNumeric: "tabular-nums", color: `${pr.couleur ?? ""}` })}>
                                  {pr.valeur}
                                </span>
                              </span>
                            </Fragment>
                          ))}
                        </div>
                        {vm.P?.src ? (
                          <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", lineHeight: "1.5", color: "rgba(0,217,255,0.7)" }}>
                            {sg.source}
                          </div>
                        ) : null}
                        <span onClick={sg.ouvrirSource} role="button" tabIndex={sg.ouvrirSource ? 0 : -1} aria-disabled={sg.ouvrirSource ? undefined : true} onKeyDown={clavier} style={{ alignSelf: "flex-start", fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", letterSpacing: "1.1px", textTransform: "uppercase", color: "#00D9FF", cursor: "pointer", borderBottom: "1px solid rgba(0,217,255,0.45)", paddingBottom: "2px" }}>
                          {sg.srcNom}{" →"}
                        </span>
                      </div>
                      <div style={{ textAlign: "right", display: "flex", flexDirection: "column", gap: "5px", flex: "none" }}>
                        <div style={sx({ fontSize: "16px", fontWeight: "800", fontVariantNumeric: "tabular-nums", color: `${sg.montantCouleur ?? ""}` })}>
                          {sg.montant}
                        </div>
                        <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", letterSpacing: "0.8px", color: "rgba(255,255,255,0.42)" }}>
                          {sg.quand}
                        </div>
                      </div>
                    </div>
                  </Fragment>
                ))}
              </div>
            </div>
          ) : null}
          {vm.P?.aInstruire ? (
            <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px", maxWidth: "700px" }}>
                <div style={{ fontSize: "18px", fontWeight: "800", letterSpacing: "-0.02em" }}>Instruire avant de débattre</div>
                {vm.explications ? (
                  <div style={{ fontSize: "12.5px", lineHeight: "1.6", color: "rgba(255,255,255,0.66)", textWrap: "pretty" }}>
                    {"Chaque saisine arrive au comité avec des options chiffrées sur les mêmes axes et une recommandation motivée. Sans recommandation écrite, le dossier ne passe pas la porte — c'est ce qui empêche la séance de devenir un tour de table."}
                  </div>
                ) : null}
              </div>
              {vm.P?.aucuneSaisine ? (
                <div style={{ border: "1px solid rgba(245,158,11,0.5)", background: "rgba(245,158,11,0.07)", padding: "28px 24px", display: "flex", flexDirection: "column", gap: "10px", alignItems: "flex-start" }}>
                  <div style={{ fontSize: "15px", fontWeight: "800" }}>Aucune saisine retenue</div>
                  <div style={{ fontSize: "12.5px", lineHeight: "1.6", color: "rgba(255,255,255,0.72)", maxWidth: "560px" }}>
                    Revenez à la station Préparer et cochez au moins un signal. Un comité sans saisine est un comité sans objet — le parcours refuse de continuer.
                  </div>
                  <div onClick={vm.P?.allerPreparer} role="button" tabIndex={vm.P?.allerPreparer ? 0 : -1} aria-disabled={vm.P?.allerPreparer ? undefined : true} onKeyDown={clavier} style={{ marginTop: "4px", padding: "10px 16px", border: "1px solid #F59E0B", color: "#F59E0B", fontSize: "12.5px", fontWeight: "700", cursor: "pointer" }}>
                    Retour à Préparer
                  </div>
                </div>
              ) : null}
              {liste(vm.P?.dossiersInstr).map((di, i_di) => (
                <Fragment key={i_di}>
                  <div style={{ border: "1px solid rgba(255,255,255,0.10)", background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)" }}>
                    <div style={{ padding: "15px 20px", borderBottom: "1px solid rgba(255,255,255,0.08)", display: "flex", justifyContent: "space-between", gap: "16px", alignItems: "center", flexWrap: "wrap" }}>
                      <div style={{ display: "flex", alignItems: "baseline", gap: "12px", minWidth: "0" }}>
                        <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", fontWeight: "600", color: "#00D9FF" }}>
                          {di.num}
                        </span>
                        <span style={{ fontSize: "14.5px", fontWeight: "700", letterSpacing: "-0.01em" }}>{di.titre}</span>
                      </div>
                      <span style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", letterSpacing: "1.1px", textTransform: "uppercase", padding: "4px 9px", border: `1px solid ${di.etatBord ?? ""}`, color: `${di.etatCouleur ?? ""}`, whiteSpace: "nowrap" })}>
                        {di.etatTexte}
                      </span>
                    </div>
                    <div style={{ padding: "17px 20px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(235px,1fr))", gap: "12px" }}>
                      {liste(di.options).map((op, i_op) => (
                        <Fragment key={i_op}>
                          <div onClick={op.choisir} role="button" tabIndex={op.choisir ? 0 : -1} aria-disabled={op.choisir ? undefined : true} onKeyDown={clavier} style={sx({ border: `1px solid ${op.bord ?? ""}`, background: `${op.fond ?? ""}`, padding: "15px 15px 14px", display: "flex", flexDirection: "column", gap: "11px", cursor: "pointer", minWidth: "0" })}>
                            <div style={{ display: "flex", justifyContent: "space-between", gap: "9px", alignItems: "flex-start" }}>
                              <span style={{ fontSize: "13px", fontWeight: "700", lineHeight: "1.4", minWidth: "0", textWrap: "pretty" }}>{op.nom}</span>
                              <span style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9px", letterSpacing: "0.8px", textTransform: "uppercase", color: `${op.marqueCouleur ?? ""}`, flex: "none" })}>
                                {op.marque}
                              </span>
                            </div>
                            <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                              {liste(op.axes).map((ax, i_ax) => (
                                <Fragment key={i_ax}>
                                  <div style={{ display: "grid", gridTemplateColumns: "76px minmax(0,1fr)", gap: "9px", alignItems: "baseline" }}>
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
                            <div style={{ fontSize: "11.5px", lineHeight: "1.5", color: "rgba(255,255,255,0.6)", textWrap: "pretty" }}>{op.note}</div>
                          </div>
                        </Fragment>
                      ))}
                    </div>
                    <div style={{ padding: "0 20px 18px", display: "flex", flexDirection: "column", gap: "8px" }}>
                      <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", letterSpacing: "1.2px", textTransform: "uppercase", color: "rgba(255,255,255,0.5)" }}>
                        {di.motifTitre}
                      </div>
                      {di.verrouille ? (
                        <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", lineHeight: "1.5", color: "#F59E0B" }}>
                          {di.verrouTexte}
                        </div>
                      ) : null}
                      <textarea value={di.motif ?? ""} onChange={di.setMotif} placeholder={di.motifAide} style={sx({ width: "100%", boxSizing: "border-box", minHeight: "56px", resize: "vertical", padding: "11px 13px", background: "#0C0618", border: `1px solid ${di.motifBord ?? ""}`, color: "#FFFFFF", fontSize: "12.5px", lineHeight: "1.55", fontFamily: "var(--font-montserrat), sans-serif" })} />
                      <div style={{ display: "flex", gap: "7px", flexWrap: "wrap" }}>
                        {liste(di.motifsTypes).map((mt, i_mt) => (
                          <Fragment key={i_mt}>
                            <span onClick={mt.choisir} role="button" tabIndex={mt.choisir ? 0 : -1} aria-disabled={mt.choisir ? undefined : true} onKeyDown={clavier} style={{ padding: "6px 11px", border: "1px solid rgba(255,255,255,0.16)", background: "rgba(255,255,255,0.03)", fontSize: "11px", color: "rgba(255,255,255,0.7)", cursor: "pointer" }}>
                              {mt.nom}
                            </span>
                          </Fragment>
                        ))}
                      </div>
                    </div>
                  </div>
                </Fragment>
              ))}
            </div>
          ) : null}
          {vm.P?.aSeance ? (
            <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: "20px", flexWrap: "wrap", alignItems: "flex-end" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "6px", maxWidth: "660px" }}>
                  <div style={{ fontSize: "18px", fontWeight: "800", letterSpacing: "-0.02em" }}>{vm.P?.seanceTitre}</div>
                  {vm.explications ? (
                    <div style={{ fontSize: "12.5px", lineHeight: "1.6", color: "rgba(255,255,255,0.66)", textWrap: "pretty" }}>
                      Un dossier à la fois, un temps alloué, une décision par dossier. Rien ne sort de la séance sans un verbe, un porteur et une date.
                    </div>
                  ) : null}
                </div>
                <div style={{ display: "flex", gap: "22px", flex: "none" }}>
                  <div style={{ borderTop: "2px solid #00D9FF", paddingTop: "9px" }}>
                    <div style={{ fontSize: "22px", fontWeight: "800", fontVariantNumeric: "tabular-nums", letterSpacing: "-0.02em" }}>
                      {vm.P?.minutesTotal}
                    </div>
                    <div style={{ fontSize: "10px", letterSpacing: "1.4px", textTransform: "uppercase", color: "rgba(255,255,255,0.55)", marginTop: "3px" }}>
                      {"minutes d'ordre du jour"}
                    </div>
                  </div>
                  <div style={sx({ borderTop: `2px solid ${vm.P?.traiteCouleur ?? ""}`, paddingTop: "9px" })}>
                    <div style={sx({ fontSize: "22px", fontWeight: "800", fontVariantNumeric: "tabular-nums", letterSpacing: "-0.02em", color: `${vm.P?.traiteCouleur ?? ""}` })}>
                      {vm.P?.traiteTexte}
                    </div>
                    <div style={{ fontSize: "10px", letterSpacing: "1.4px", textTransform: "uppercase", color: "rgba(255,255,255,0.55)", marginTop: "3px" }}>
                      dossiers tranchés
                    </div>
                  </div>
                </div>
              </div>
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", padding: "13px 16px", border: "1px solid rgba(255,255,255,0.10)", background: "#100A20" }}>
                <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", letterSpacing: "1.2px", textTransform: "uppercase", color: "rgba(255,255,255,0.5)", alignSelf: "center", marginRight: "5px" }}>
                  Présents
                </span>
                {liste(vm.P?.membres).map((me, i_me) => (
                  <Fragment key={i_me}>
                    <span style={{ display: "flex", alignItems: "center", gap: "8px", padding: "6px 11px", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.10)" }}>
                      <span style={sx({ width: "22px", height: "22px", flex: "none", display: "flex", alignItems: "center", justifyContent: "center", background: `${me.couleur ?? ""}`, color: "#0C0618", fontSize: "9.5px", fontWeight: "800" })}>
                        {me.init}
                      </span>
                      <span style={{ fontSize: "11.5px", fontWeight: "600" }}>{me.nom}</span>
                      <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", color: "rgba(255,255,255,0.45)" }}>
                        {me.role}
                      </span>
                    </span>
                  </Fragment>
                ))}
              </div>
              {vm.P?.agendaVide ? (
                <div style={{ border: "1px solid rgba(245,158,11,0.5)", background: "rgba(245,158,11,0.07)", padding: "28px 24px", display: "flex", flexDirection: "column", gap: "10px", alignItems: "flex-start" }}>
                  <div style={{ fontSize: "15px", fontWeight: "800" }}>Ordre du jour vide</div>
                  <div style={{ fontSize: "12.5px", lineHeight: "1.6", color: "rgba(255,255,255,0.72)", maxWidth: "560px" }}>
                    {vm.P?.raisonAgendaVide}
                  </div>
                  <div onClick={vm.P?.allerInstruire} role="button" tabIndex={vm.P?.allerInstruire ? 0 : -1} aria-disabled={vm.P?.allerInstruire ? undefined : true} onKeyDown={clavier} style={{ marginTop: "4px", padding: "10px 16px", border: "1px solid #F59E0B", color: "#F59E0B", fontSize: "12.5px", fontWeight: "700", cursor: "pointer" }}>
                    Retour à Instruire
                  </div>
                </div>
              ) : null}
              {liste(vm.P?.agenda).map((ag, i_ag) => (
                <Fragment key={i_ag}>
                  <div style={sx({ border: `1px solid ${ag.bord ?? ""}`, background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)" })}>
                    <div onClick={ag.ouvrir} role="button" tabIndex={ag.ouvrir ? 0 : -1} aria-disabled={ag.ouvrir ? undefined : true} onKeyDown={clavier} style={{ padding: "15px 20px", display: "grid", gridTemplateColumns: "34px minmax(0,1fr) auto", gap: "16px", alignItems: "center", cursor: "pointer" }}>
                      <span style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "12px", fontWeight: "600", color: `${ag.numCouleur ?? ""}` })}>
                        {ag.num}
                      </span>
                      <div style={{ minWidth: "0", display: "flex", flexDirection: "column", gap: "4px" }}>
                        <span style={{ fontSize: "14px", fontWeight: "700", letterSpacing: "-0.01em" }}>{ag.titre}</span>
                        <span style={{ fontSize: "11.5px", color: "rgba(255,255,255,0.55)" }}>{ag.sous}</span>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: "14px", flex: "none" }}>
                        <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", color: "rgba(255,255,255,0.45)" }}>
                          {ag.duree}
                        </span>
                        <span style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", letterSpacing: "1.1px", textTransform: "uppercase", padding: "4px 10px", background: `${ag.badgeFond ?? ""}`, color: `${ag.badgeCouleur ?? ""}`, whiteSpace: "nowrap" })}>
                          {ag.badge}
                        </span>
                      </div>
                    </div>
                    {ag.ouvert ? (
                      <div style={{ padding: "0 20px 20px", display: "flex", flexDirection: "column", gap: "16px", borderTop: "1px solid rgba(255,255,255,0.07)" }}>
                        <div style={{ paddingTop: "16px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px,1fr))", gap: "14px", minWidth: "0" }}>
                          <div style={{ display: "flex", flexDirection: "column", gap: "6px", minWidth: "0" }}>
                            <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", letterSpacing: "1.2px", textTransform: "uppercase", color: "rgba(255,255,255,0.45)" }}>
                              Recommandation instruite
                            </div>
                            <div style={{ fontSize: "13.5px", fontWeight: "700", color: "#00D9FF", textWrap: "pretty" }}>{ag.reco}</div>
                          </div>
                          <div style={{ display: "flex", flexDirection: "column", gap: "6px", minWidth: "0" }}>
                            <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", letterSpacing: "1.2px", textTransform: "uppercase", color: "rgba(255,255,255,0.45)" }}>
                              Motif porté au dossier
                            </div>
                            <div style={{ fontSize: "12.5px", lineHeight: "1.55", color: "rgba(255,255,255,0.76)", fontStyle: "italic", textWrap: "pretty", overflowWrap: "anywhere", minWidth: "0" }}>
                              {ag.motif}
                            </div>
                          </div>
                        </div>
                        {vm.P?.seanceVerrou ? (
                          <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", lineHeight: "1.5", color: "#F59E0B" }}>
                            {vm.P?.seanceVerrouTexte}
                          </div>
                        ) : null}
                        <div style={{ display: "flex", gap: "9px", flexWrap: "wrap" }}>
                          {liste(ag.issues).map((is, i_is) => (
                            <Fragment key={i_is}>
                              <span onClick={is.choisir} title={is.raison} role="button" tabIndex={is.choisir ? 0 : -1} aria-disabled={is.choisir ? undefined : true} onKeyDown={clavier} style={sx({ padding: "10px 15px", border: `1px solid ${is.bord ?? ""}`, background: `${is.fond ?? ""}`, fontSize: "12.5px", fontWeight: `${is.poids ?? ""}`, color: `${is.couleur ?? ""}`, cursor: `${is.curseur ?? ""}`, opacity: `${is.opacite ?? ""}` })}>
                                {is.nom}
                              </span>
                            </Fragment>
                          ))}
                        </div>
                        {ag.autreOuvert ? (
                          <div style={{ display: "flex", flexDirection: "column", gap: "9px", padding: "13px 15px", border: "1px solid rgba(167,139,250,0.4)", background: "rgba(167,139,250,0.06)" }}>
                            <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", letterSpacing: "1.2px", textTransform: "uppercase", color: "rgba(255,255,255,0.55)" }}>
                              {vm.L.xse1}
                            </span>
                            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                              {liste(ag.autres).map((ao, i_ao) => (
                                <Fragment key={i_ao}>
                                  <span onClick={ao.choisir} role="button" tabIndex={ao.choisir ? 0 : -1} aria-disabled={ao.choisir ? undefined : true} onKeyDown={clavier} style={{ padding: "9px 13px", border: "1px solid #A78BFA", fontSize: "12px", fontWeight: "600", color: "#FFFFFF", cursor: "pointer", minWidth: "0", overflowWrap: "anywhere" }}>
                                    {ao.nom}
                                  </span>
                                </Fragment>
                              ))}
                            </div>
                          </div>
                        ) : null}
                        {ag.tranche ? (
                          <div style={sx({ borderLeft: `3px solid ${ag.decCouleur ?? ""}`, background: "rgba(255,255,255,0.035)", padding: "15px 18px", display: "flex", flexDirection: "column", gap: "12px" })}>
                            <div style={{ display: "flex", justifyContent: "space-between", gap: "14px", flexWrap: "wrap", alignItems: "baseline" }}>
                              <span style={sx({ fontSize: "14px", fontWeight: "800", color: `${ag.decCouleur ?? ""}` })}>{ag.decTitre}</span>
                              <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", color: "rgba(255,255,255,0.45)" }}>
                                {ag.decQuand}
                              </span>
                            </div>
                            <div style={{ fontSize: "12.5px", lineHeight: "1.6", color: "rgba(255,255,255,0.78)", maxWidth: "660px", textWrap: "pretty" }}>
                              {ag.decTexte}
                            </div>
                            <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9px", letterSpacing: "1.2px", textTransform: "uppercase", color: "rgba(255,255,255,0.45)" }}>
                              {ag.voixTitre}
                            </span>
                            <div style={{ display: "flex", gap: "7px", flexWrap: "wrap" }}>
                              {liste(ag.voix).map((vo, i_vo) => (
                                <Fragment key={i_vo}>
                                  <span style={sx({ display: "flex", flexDirection: "column", gap: "7px", padding: "7px 10px", border: `1px solid ${vo.bord ?? ""}`, background: "rgba(255,255,255,0.03)", minWidth: "0" })}>
                                    <span style={{ display: "flex", alignItems: "center", gap: "7px" }}>
                                      <span style={sx({ width: "18px", height: "18px", flex: "none", display: "flex", alignItems: "center", justifyContent: "center", background: `${vo.pastille ?? ""}`, color: "#0C0618", fontSize: "8.5px", fontWeight: "800" })}>
                                        {vo.init}
                                      </span>
                                      <span style={{ fontSize: "11px", color: "rgba(255,255,255,0.72)" }}>{vo.nom}</span>
                                      <span style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", letterSpacing: "0.7px", textTransform: "uppercase", color: `${vo.couleur ?? ""}` })}>
                                        {vo.position}
                                      </span>
                                    </span>
                                    <span style={{ display: "flex", gap: "4px", flexWrap: "wrap" }}>
                                      {liste(vo.choix).map((vc, i_vc) => (
                                        <Fragment key={i_vc}>
                                          <span onClick={vc.choisir} role="button" tabIndex={vc.choisir ? 0 : -1} aria-disabled={vc.choisir ? undefined : true} onKeyDown={clavier} style={sx({ padding: "3px 7px", border: `1px solid ${vc.bord ?? ""}`, background: `${vc.fond ?? ""}`, fontFamily: "var(--font-plex-mono), monospace", fontSize: "9px", letterSpacing: "0.6px", textTransform: "uppercase", color: `${vc.couleur ?? ""}`, cursor: `${vc.curseur ?? ""}` })}>
                                            {vc.nom}
                                          </span>
                                        </Fragment>
                                      ))}
                                    </span>
                                  </span>
                                </Fragment>
                              ))}
                            </div>
                          </div>
                        ) : null}
                      </div>
                    ) : null}
                  </div>
                </Fragment>
              ))}
            </div>
          ) : null}
          {vm.P?.aTracer ? (
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px", maxWidth: "700px" }}>
                <div style={{ fontSize: "18px", fontWeight: "800", letterSpacing: "-0.02em" }}>Ce que la séance a changé</div>
                {vm.explications ? (
                  <div style={{ fontSize: "12.5px", lineHeight: "1.6", color: "rgba(255,255,255,0.66)", textWrap: "pretty" }}>
                    {"La décision n'est pas le compte rendu : c'est le nouveau référentiel. Le budget, la charge et les promesses bougent ici, et les engagements partent avec un nom et une date."}
                  </div>
                ) : null}
              </div>
              {vm.P?.rienTrace ? (
                <div style={{ border: "1px solid rgba(245,158,11,0.5)", background: "rgba(245,158,11,0.07)", padding: "28px 24px", display: "flex", flexDirection: "column", gap: "10px", alignItems: "flex-start" }}>
                  <div style={{ fontSize: "15px", fontWeight: "800" }}>Aucune décision à tracer</div>
                  <div style={{ fontSize: "12.5px", lineHeight: "1.6", color: "rgba(255,255,255,0.72)", maxWidth: "560px" }}>
                    {"La séance n'a rien tranché. Retournez y prendre les décisions — un cycle sans décision se traduit par un mois sans effet."}
                  </div>
                  <div onClick={vm.P?.allerSeance} role="button" tabIndex={vm.P?.allerSeance ? 0 : -1} aria-disabled={vm.P?.allerSeance ? undefined : true} onKeyDown={clavier} style={{ marginTop: "4px", padding: "10px 16px", border: "1px solid #F59E0B", color: "#F59E0B", fontSize: "12.5px", fontWeight: "700", cursor: "pointer" }}>
                    Retour à la séance
                  </div>
                </div>
              ) : null}
              {vm.P?.quelqueChoseTrace ? (
                <>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(215px,1fr))", gap: "14px" }}>
                    {liste(vm.P?.bascules).map((ba, i_ba) => (
                      <Fragment key={i_ba}>
                        <div style={{ border: "1px solid rgba(255,255,255,0.10)", background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)", padding: "18px 18px 16px", display: "flex", flexDirection: "column", gap: "9px" }}>
                          <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", letterSpacing: "1.3px", textTransform: "uppercase", color: "rgba(255,255,255,0.5)" }}>
                            {ba.nom}
                          </div>
                          <div style={{ display: "flex", alignItems: "baseline", gap: "11px", flexWrap: "wrap" }}>
                            <span style={{ fontSize: "14px", fontWeight: "600", fontVariantNumeric: "tabular-nums", color: "rgba(255,255,255,0.42)", textDecoration: "line-through" }}>
                              {ba.avant}
                            </span>
                            <span style={sx({ fontSize: "21px", fontWeight: "800", fontVariantNumeric: "tabular-nums", letterSpacing: "-0.02em", color: `${ba.couleur ?? ""}` })}>
                              {ba.apres}
                            </span>
                          </div>
                          <div style={{ fontSize: "11.5px", lineHeight: "1.5", color: "rgba(255,255,255,0.6)", textWrap: "pretty" }}>{ba.note}</div>
                        </div>
                      </Fragment>
                    ))}
                  </div>
                  <div style={{ border: "1px solid rgba(255,255,255,0.10)", background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)" }}>
                    <div style={{ padding: "15px 20px", borderBottom: "1px solid rgba(255,255,255,0.08)", display: "flex", justifyContent: "space-between", gap: "14px", alignItems: "baseline", flexWrap: "wrap" }}>
                      <span style={{ fontSize: "14.5px", fontWeight: "700" }}>Engagements ouverts par la séance</span>
                      <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", color: "rgba(255,255,255,0.5)" }}>
                        {vm.P?.nbEngagements}
                      </span>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 180px 92px", gap: "0 16px", padding: "11px 20px", borderBottom: "1px solid rgba(255,255,255,0.06)", fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", letterSpacing: "1.2px", textTransform: "uppercase", color: "rgba(255,255,255,0.42)" }}>
                      <div>Engagement</div>
                      <div>Porteur</div>
                      <div style={{ textAlign: "right" }}>Échéance</div>
                    </div>
                    {liste(vm.P?.engagements).map((en, i_en) => (
                      <Fragment key={i_en}>
                        <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 180px 92px", gap: "0 16px", padding: "13px 20px", borderBottom: "1px solid rgba(255,255,255,0.05)", alignItems: "center" }}>
                          <div style={{ minWidth: "0", display: "flex", flexDirection: "column", gap: "3px" }}>
                            <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.86)", textWrap: "pretty" }}>{en.quoi}</span>
                            <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", color: "rgba(0,217,255,0.68)" }}>
                              {en.origine}
                            </span>
                          </div>
                          <div style={{ fontSize: "12.5px", color: "rgba(255,255,255,0.72)" }}>{en.qui}</div>
                          <div style={sx({ textAlign: "right", fontFamily: "var(--font-plex-mono), monospace", fontSize: "12px", fontWeight: "600", color: `${en.dateCouleur ?? ""}` })}>
                            {en.quand}
                          </div>
                        </div>
                      </Fragment>
                    ))}
                  </div>
                  <div style={{ borderLeft: "3px solid #00D9FF", background: "rgba(0,217,255,0.06)", padding: "16px 19px", display: "flex", flexDirection: "column", gap: "7px" }}>
                    <div style={{ fontSize: "13.5px", fontWeight: "700" }}>Procès-verbal daté, à signer</div>
                    <div style={{ fontSize: "12.5px", lineHeight: "1.6", color: "rgba(255,255,255,0.74)", maxWidth: "700px", textWrap: "pretty" }}>
                      {vm.P?.pvTexte}
                    </div>
                  </div>
                </>
              ) : null}
            </div>
          ) : null}
          {vm.P?.aMesurer ? (
            <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px", maxWidth: "720px" }}>
                <div style={{ fontSize: "18px", fontWeight: "800", letterSpacing: "-0.02em" }}>Le cycle se referme</div>
                {vm.explications ? (
                  <div style={{ fontSize: "12.5px", lineHeight: "1.6", color: "rgba(255,255,255,0.66)", textWrap: "pretty" }}>
                    {"On ne mesure pas les projets dans l'absolu : on mesure si les décisions prises le mois dernier ont produit l'effet annoncé. C'est la seule station qui juge le comité lui-même."}
                  </div>
                ) : null}
              </div>
              <div style={{ border: "1px solid rgba(255,255,255,0.10)", background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)" }}>
                <div style={{ padding: "15px 20px", borderBottom: "1px solid rgba(255,255,255,0.08)", fontSize: "14.5px", fontWeight: "700" }}>
                  {"Les décisions du cycle précédent, à l'épreuve"}
                </div>
                {liste(vm.P?.retours).map((re, i_re) => (
                  <Fragment key={i_re}>
                    <div style={{ padding: "17px 20px", borderBottom: "1px solid rgba(255,255,255,0.05)", display: "grid", gridTemplateColumns: "minmax(0,1fr) 112px", gap: "18px", alignItems: "flex-start" }}>
                      <div style={{ minWidth: "0", display: "flex", flexDirection: "column", gap: "9px" }}>
                        <div style={{ display: "flex", gap: "11px", alignItems: "baseline", flexWrap: "wrap" }}>
                          <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", color: "rgba(255,255,255,0.45)" }}>
                            {re.quand}
                          </span>
                          <span style={{ fontSize: "13.5px", fontWeight: "700", letterSpacing: "-0.01em", minWidth: "0" }}>{re.quoi}</span>
                        </div>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(225px,1fr))", gap: "12px" }}>
                          <div style={{ borderLeft: "2px solid rgba(255,255,255,0.18)", paddingLeft: "11px", display: "flex", flexDirection: "column", gap: "3px" }}>
                            <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9px", letterSpacing: "1.1px", textTransform: "uppercase", color: "rgba(255,255,255,0.42)" }}>
                              Promis en séance
                            </span>
                            <span style={{ fontSize: "12.5px", lineHeight: "1.5", color: "rgba(255,255,255,0.76)", textWrap: "pretty" }}>
                              {re.promis}
                            </span>
                          </div>
                          <div style={sx({ borderLeft: `2px solid ${re.couleur ?? ""}`, paddingLeft: "11px", display: "flex", flexDirection: "column", gap: "3px" })}>
                            <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9px", letterSpacing: "1.1px", textTransform: "uppercase", color: "rgba(255,255,255,0.42)" }}>
                              Constaté à J+30
                            </span>
                            <span style={{ fontSize: "12.5px", lineHeight: "1.5", color: "rgba(255,255,255,0.86)", textWrap: "pretty" }}>
                              {re.constate}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <span style={sx({ display: "inline-block", padding: "5px 11px", fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", fontWeight: "600", letterSpacing: "1px", textTransform: "uppercase", background: `${re.badgeFond ?? ""}`, color: `${re.couleur ?? ""}`, whiteSpace: "nowrap" })}>
                          {re.verdict}
                        </span>
                      </div>
                    </div>
                  </Fragment>
                ))}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(310px,1fr))", gap: "16px" }}>
                <div style={{ border: "1px solid rgba(255,255,255,0.10)", background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)" }}>
                  <div style={{ padding: "15px 19px", borderBottom: "1px solid rgba(255,255,255,0.08)", display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "12px" }}>
                    <span style={{ fontSize: "13.5px", fontWeight: "700" }}>Valeur acquise sur la nouvelle référence</span>
                    <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", letterSpacing: "1px", textTransform: "uppercase", color: "rgba(0,217,255,0.7)" }}>
                      SPI · CPI
                    </span>
                  </div>
                  {liste(vm.P?.evmLignes).map((ev, i_ev) => (
                    <Fragment key={i_ev}>
                      <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 58px 58px", gap: "12px", padding: "11px 19px", borderBottom: "1px solid rgba(255,255,255,0.05)", alignItems: "center" }}>
                        <span style={{ fontSize: "12.5px", color: "rgba(255,255,255,0.8)", minWidth: "0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                          {ev.nom}
                        </span>
                        <span style={sx({ textAlign: "right", fontSize: "13px", fontWeight: "700", fontVariantNumeric: "tabular-nums", color: `${ev.spiCouleur ?? ""}` })}>
                          {ev.spi}
                        </span>
                        <span style={sx({ textAlign: "right", fontSize: "13px", fontWeight: "700", fontVariantNumeric: "tabular-nums", color: `${ev.cpiCouleur ?? ""}` })}>
                          {ev.cpi}
                        </span>
                      </div>
                    </Fragment>
                  ))}
                </div>
                <div style={{ border: "1px solid rgba(255,255,255,0.10)", background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)" }}>
                  <div style={{ padding: "15px 19px", borderBottom: "1px solid rgba(255,255,255,0.08)", display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "12px" }}>
                    <span style={{ fontSize: "13.5px", fontWeight: "700" }}>Promesses arrivées à échéance</span>
                    <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", letterSpacing: "1px", textTransform: "uppercase", color: "rgba(0,217,255,0.7)" }}>
                      Attendu · constaté
                    </span>
                  </div>
                  {liste(vm.P?.promesses).map((pm, i_pm) => (
                    <Fragment key={i_pm}>
                      <div style={{ padding: "13px 19px", borderBottom: "1px solid rgba(255,255,255,0.05)", display: "flex", flexDirection: "column", gap: "8px" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", gap: "12px", alignItems: "baseline" }}>
                          <span style={{ fontSize: "12.5px", color: "rgba(255,255,255,0.82)", minWidth: "0", textWrap: "pretty" }}>{pm.nom}</span>
                          <span style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11.5px", fontWeight: "600", whiteSpace: "nowrap", color: `${pm.couleur ?? ""}` })}>
                            {pm.chiffres}
                          </span>
                        </div>
                        <div style={{ height: "5px", background: "rgba(255,255,255,0.08)" }}>
                          <div style={sx({ height: "5px", width: `${pm.barre ?? ""}`, background: `${pm.couleur ?? ""}` })} />
                        </div>
                        <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.55)" }}>{pm.porteur}</div>
                      </div>
                    </Fragment>
                  ))}
                </div>
              </div>
            </div>
          ) : null}
          <div style={sx({ position: "sticky", bottom: "0", background: "rgba(10,4,22,0.96)", border: `1px solid ${vm.P?.porteBord ?? ""}`, borderLeft: `3px solid ${vm.P?.porteCouleur ?? ""}`, padding: "14px 20px", display: "flex", justifyContent: "space-between", gap: "18px", alignItems: "center", flexWrap: "wrap" })}>
            <div style={{ display: "flex", flexDirection: "column", gap: "4px", minWidth: "0", flex: "1 1 320px" }}>
              <div style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", letterSpacing: "1.3px", textTransform: "uppercase", color: `${vm.P?.porteCouleur ?? ""}` })}>
                {vm.P?.porteEtiquette}
              </div>
              <div style={{ fontSize: "13px", lineHeight: "1.5", color: "rgba(255,255,255,0.8)", textWrap: "pretty" }}>{vm.P?.porteTexte}</div>
            </div>
            <div style={{ display: "flex", gap: "9px", flex: "none" }}>
              {vm.P?.peutReculer ? (
                <span onClick={vm.P?.reculer} role="button" tabIndex={vm.P?.reculer ? 0 : -1} aria-disabled={vm.P?.reculer ? undefined : true} onKeyDown={clavier} style={{ padding: "11px 17px", border: "1px solid rgba(255,255,255,0.18)", fontSize: "12.5px", fontWeight: "600", color: "rgba(255,255,255,0.7)", cursor: "pointer" }}>
                  Station précédente
                </span>
              ) : null}
              <span onClick={vm.P?.avancer} role="button" tabIndex={vm.P?.avancer ? 0 : -1} aria-disabled={vm.P?.avancer ? undefined : true} onKeyDown={clavier} style={sx({ padding: "11px 19px", border: `1px solid ${vm.P?.porteCouleur ?? ""}`, background: `${vm.P?.porteFond ?? ""}`, fontSize: "12.5px", fontWeight: "700", color: `${vm.P?.porteTexteCouleur ?? ""}`, cursor: `${vm.P?.porteCurseur ?? ""}` })}>
                {vm.P?.porteBouton}
              </span>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
