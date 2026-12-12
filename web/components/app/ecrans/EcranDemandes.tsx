// Généré par outils/convertir-maquette.mjs depuis la maquette « PMO Lab App v7 » — section « DEMANDES · STAGE-GATE ».
// Pour changer l'écran : modifier la maquette puis relancer la conversion (voir CLAUDE.md).

import { Fragment } from "react";
import { type Vals, clavier, liste, sx } from "../outils";

export default function EcranDemandes({ vm }: { vm: Vals }) {
  return (
    <>
      {vm.voirDemandes ? (
        <div style={{ padding: "24px 26px 40px", display: "flex", flexDirection: "column", gap: "20px", animation: "app-in .35s cubic-bezier(.4,0,.2,1) both" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(104px,1fr))", gap: "2px", background: "#1A1230" }}>
            {liste(vm.portes).map((g, i_g) => (
              <Fragment key={i_g}>
                <div onClick={g.choisir} role="button" tabIndex={g.choisir ? 0 : -1} aria-disabled={g.choisir ? undefined : true} onKeyDown={clavier} style={sx({ padding: "18px 16px", background: `${g.fond ?? ""}`, borderTop: `2px solid ${g.filet ?? ""}`, cursor: "pointer", display: "flex", flexDirection: "column", gap: "6px" })}>
                  <div style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", color: `${g.codeCouleur ?? ""}` })}>{g.code}</div>
                  <div style={sx({ fontSize: "24px", fontWeight: "800", fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum','ss01'", letterSpacing: "-0.02em", color: `${g.nbCouleur ?? ""}` })}>
                    {g.nb}
                  </div>
                  <div style={{ fontSize: "10.5px", letterSpacing: "1.2px", textTransform: "uppercase", color: "rgba(255,255,255,0.62)" }}>{g.nom}</div>
                </div>
              </Fragment>
            ))}
          </div>
          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ fontSize: "13px", color: "rgba(255,255,255,0.72)" }}>{vm.titrePorte}</div>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px", alignItems: "flex-end" }}>
              <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11.5px", color: "rgba(255,255,255,0.6)" }}>
                {vm.compteurDemandes}
              </div>
              {vm.sources ? (
                <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", color: "rgba(0,217,255,0.75)", textAlign: "right" }}>
                  {vm.L.n196}
                </div>
              ) : null}
            </div>
          </div>
          <div style={{ border: "1px solid rgba(255,255,255,0.10)", background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)", overflowX: "auto" }}>
            <div style={{ minWidth: "860px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 132px 88px 88px 72px 170px", gap: "0 12px", padding: "12px 20px", borderBottom: "1px solid rgba(255,255,255,0.1)", background: "#0D0719", fontSize: "10px", fontWeight: "700", letterSpacing: "0.8px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)", whiteSpace: "nowrap", position: "sticky", top: "0", zIndex: "2" }}>
                <div>{vm.L.n197}</div>
                <div>{vm.L.n198}</div>
                <div style={{ textAlign: "right" }}>{vm.L.n67}</div>
                <div style={{ textAlign: "right" }}>{vm.L.n135}</div>
                <div style={{ textAlign: "right" }}>{vm.L.n73}</div>
                <div style={{ textAlign: "right" }}>{vm.L.n199}</div>
              </div>
              {liste(vm.demandes).map((d, i_d) => (
                <Fragment key={i_d}>
                  <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 132px 88px 88px 72px 170px", gap: "0 12px", padding: "12px 20px", borderBottom: "1px solid rgba(255,255,255,0.05)", alignItems: "center" }}>
                    <div className="pl-h13" onClick={d.ouvrir} role="button" tabIndex={d.ouvrir ? 0 : -1} aria-disabled={d.ouvrir ? undefined : true} onKeyDown={clavier} style={{ minWidth: "0", cursor: "pointer" }}>
                      <div style={{ fontSize: "13.5px", fontWeight: "600", lineHeight: "1.3", overflowWrap: "anywhere" }}>{d.nom}</div>
                      <div style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", color: `${d.gateCouleur ?? ""}`, marginTop: "3px" })}>
                        {d.gate}{" · "}{d.gateNom}{" · "}{vm.L.fd0}
                        <span style={sx({ color: `${d.etatCouleur ?? ""}` })}>{d.etatLibelle}</span>
                      </div>
                    </div>
                    <div style={{ fontSize: "11.5px", color: "rgba(255,255,255,0.66)" }}>{d.demandeur}</div>
                    <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "12px", textAlign: "right", color: "rgba(255,255,255,0.78)" }}>
                      {d.valeur}
                    </div>
                    <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "12px", textAlign: "right", color: "rgba(255,255,255,0.78)" }}>
                      {d.cout}
                    </div>
                    <div style={sx({ fontSize: "13px", fontWeight: "800", textAlign: "right", fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum','ss01'", letterSpacing: "-0.02em", color: `${d.scoreCouleur ?? ""}` })}>
                      {d.score}
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <span onClick={d.promouvoir} role="button" tabIndex={d.promouvoir ? 0 : -1} aria-disabled={d.promouvoir ? undefined : true} onKeyDown={clavier} style={sx({ fontSize: "10.5px", fontWeight: "700", letterSpacing: "0.5px", textTransform: "uppercase", color: `${d.actionCouleur ?? ""}`, cursor: "pointer", whiteSpace: "nowrap" })}>
                        {d.action}
                      </span>
                    </div>
                  </div>
                </Fragment>
              ))}
              {vm.porteVide ? (
                <div style={{ padding: "48px 26px", display: "flex", flexDirection: "column", alignItems: "center", gap: "12px", textAlign: "center" }}>
                  <div style={{ width: "40px", height: "2px", background: "rgba(0,217,255,0.5)", boxShadow: "0 0 10px #00D9FF" }} />
                  <div style={{ fontSize: "15px", fontWeight: "700" }}>{vm.L.n200}</div>
                  {vm.explications ? (
                    <div style={{ fontSize: "13px", color: "rgba(255,255,255,0.66)", maxWidth: "320px", lineHeight: "1.6" }}>{vm.L.n201}</div>
                  ) : null}
                </div>
              ) : null}
            </div>
          </div>
          {vm.porteOuverte ? (
            <div id="panneau-porte" style={{ scrollMarginTop: "16px", border: "1px solid rgba(0,217,255,0.45)", background: "rgba(0,217,255,0.05)", padding: "24px", display: "flex", flexDirection: "column", gap: "16px", animation: "app-in .28s cubic-bezier(.4,0,.2,1) both" }}>
              <div style={{ display: "flex", gap: "18px", flexWrap: "wrap", alignItems: "baseline", justifyContent: "space-between" }}>
                <div style={{ minWidth: "0" }}>
                  <div style={{ fontSize: "15px", fontWeight: "800", marginBottom: "5px" }}>{vm.titreCrit}</div>
                  <div style={{ fontSize: "13px", lineHeight: "1.6", color: "rgba(255,255,255,0.78)", overflowWrap: "anywhere" }}>{vm.demandeCrit}</div>
                </div>
                <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11.5px", color: "#00D9FF", whiteSpace: "nowrap" }}>
                  {vm.compteurCrit}
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column" }}>
                {liste(vm.critVues).map((cr, i_cr) => (
                  <Fragment key={i_cr}>
                    <div onClick={cr.basculer} role="button" tabIndex={cr.basculer ? 0 : -1} aria-disabled={cr.basculer ? undefined : true} onKeyDown={clavier} style={sx({ display: "grid", gridTemplateColumns: "24px minmax(0,1fr)", gap: "14px", alignItems: "center", padding: "13px 0", borderBottom: "1px solid rgba(255,255,255,0.06)", cursor: `${cr.curseur ?? ""}` })}>
                      <span style={sx({ width: "20px", height: "20px", border: `1px solid ${cr.bord ?? ""}`, background: `${cr.fond ?? ""}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px", fontWeight: "800", color: `${cr.marqueCouleur ?? ""}` })}>
                        {cr.marque}
                      </span>
                      <div style={{ display: "flex", flexDirection: "column", gap: "3px", minWidth: "0" }}>
                        <span style={sx({ fontSize: "13.5px", lineHeight: "1.5", color: `${cr.couleur ?? ""}` })}>{cr.texte}</span>
                        <span style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", letterSpacing: "0.8px", textTransform: "uppercase", color: `${cr.origineCouleur ?? ""}` })}>
                          {cr.origine}
                        </span>
                      </div>
                    </div>
                  </Fragment>
                ))}
              </div>
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", alignItems: "center" }}>
                <span onClick={vm.confirmerPorte} role="button" tabIndex={vm.confirmerPorte ? 0 : -1} aria-disabled={vm.confirmerPorte ? undefined : true} onKeyDown={clavier} style={sx({ padding: "13px 22px", background: `${vm.fondCrit ?? ""}`, border: "1px solid #00D9FF", color: `${vm.texteCrit ?? ""}`, fontSize: "12px", fontWeight: "800", letterSpacing: "1px", textTransform: "uppercase", cursor: "pointer" })}>
                  {vm.libelleCrit}
                </span>
                <span onClick={vm.choisirRenvoi} role="button" tabIndex={vm.choisirRenvoi ? 0 : -1} aria-disabled={vm.choisirRenvoi ? undefined : true} onKeyDown={clavier} style={sx({ padding: "13px 20px", border: `1px solid ${vm.bordRenvoi ?? ""}`, background: `${vm.fondRenvoi ?? ""}`, color: "#FFFFFF", fontSize: "12px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase", cursor: "pointer" })}>
                  {vm.L.gq25}
                </span>
                <span onClick={vm.choisirRefus} role="button" tabIndex={vm.choisirRefus ? 0 : -1} aria-disabled={vm.choisirRefus ? undefined : true} onKeyDown={clavier} style={sx({ padding: "13px 20px", border: `1px solid ${vm.bordRefus ?? ""}`, background: `${vm.fondRefus ?? ""}`, color: "#FFFFFF", fontSize: "12px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase", cursor: "pointer" })}>
                  {vm.L.gq26}
                </span>
                <span onClick={vm.annulerPorte} role="button" tabIndex={vm.annulerPorte ? 0 : -1} aria-disabled={vm.annulerPorte ? undefined : true} onKeyDown={clavier} style={{ padding: "13px 22px", border: "1px solid rgba(255,255,255,0.24)", fontSize: "12px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase", cursor: "pointer" }}>
                  {vm.L.n202}
                </span>
              </div>
              {vm.motifVisible ? (
                <div style={sx({ display: "flex", flexDirection: "column", gap: "10px", padding: "16px 18px", border: `1px solid ${vm.bordIssue ?? ""}`, background: "rgba(255,255,255,0.02)" })}>
                  <div style={{ fontSize: "12.5px", lineHeight: "1.5", color: "#FFFFFF", fontWeight: "700" }}>{vm.titreMotif}</div>
                  <textarea rows={3} value={vm.motifPorte ?? ""} onChange={vm.saisirMotif} style={{ width: "100%", boxSizing: "border-box", padding: "11px 13px", background: "#0A0416", border: "1px solid rgba(255,255,255,0.18)", color: "#FFFFFF", fontFamily: "inherit", fontSize: "13px", lineHeight: "1.55", resize: "vertical" }} />
                  <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", alignItems: "center" }}>
                    <span onClick={vm.confirmerIssue} role="button" tabIndex={vm.confirmerIssue ? 0 : -1} aria-disabled={vm.confirmerIssue ? undefined : true} onKeyDown={clavier} style={sx({ padding: "12px 20px", background: `${vm.fondIssue ?? ""}`, border: `1px solid ${vm.bordIssue ?? ""}`, color: `${vm.texteIssue ?? ""}`, fontSize: "12px", fontWeight: "800", letterSpacing: "1px", textTransform: "uppercase", cursor: "pointer" })}>
                      {vm.libelleIssue}
                    </span>
                    <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.6)" }}>{vm.aideMotif}</span>
                  </div>
                </div>
              ) : null}
              {vm.explications ? (
                <div style={{ fontSize: "12.5px", lineHeight: "1.6", color: "rgba(255,255,255,0.62)", maxWidth: "720px" }}>{vm.L.n203}</div>
              ) : null}
            </div>
          ) : null}
          {vm.explications ? (
            <div style={{ fontSize: "12.5px", lineHeight: "1.6", color: "rgba(255,255,255,0.62)", maxWidth: "760px" }}>{vm.L.n204}</div>
          ) : null}
        </div>
      ) : null}
    </>
  );
}
