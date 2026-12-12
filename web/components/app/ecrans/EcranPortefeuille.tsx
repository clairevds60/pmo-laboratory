// Généré par outils/convertir-maquette.mjs depuis la maquette « PMO Lab App v7 » — section « PORTEFEUILLE ».
// Pour changer l'écran : modifier la maquette puis relancer la conversion (voir CLAUDE.md).

import { Fragment } from "react";
import { type Vals, clavier, liste, sx } from "../outils";

export default function EcranPortefeuille({ vm }: { vm: Vals }) {
  return (
    <>
      {vm.voirPortefeuille ? (
        <div style={{ padding: "24px 26px 40px", display: "flex", flexDirection: "column", gap: "20px", animation: "app-in .35s cubic-bezier(.4,0,.2,1) both" }}>
          <div className="pl-hh" onClick={vm.allerImport} role="button" tabIndex={vm.allerImport ? 0 : -1} aria-disabled={vm.allerImport ? undefined : true} onKeyDown={clavier} style={sx({ borderLeft: `3px solid ${vm.rubanCouleur ?? ""}`, background: `${vm.rubanFond ?? ""}`, padding: "13px 18px", display: "flex", gap: "16px", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", cursor: "pointer" })}>
            <div style={{ fontSize: "12.5px", lineHeight: "1.5", color: "rgba(255,255,255,0.84)", minWidth: "0" }}>{vm.rubanQualite}</div>
            <div style={{ display: "flex", alignItems: "center", gap: "14px", flex: "none" }}>
              <span style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "13px", fontWeight: "600", color: `${vm.fiabiliteCouleur ?? ""}` })}>
                {vm.fiabilite}
              </span>
              <span style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase", color: "#00D9FF", whiteSpace: "nowrap" }}>
                {vm.L.n18}
              </span>
            </div>
          </div>
          <div style={sx({ borderLeft: `3px solid ${vm.mixCouleur ?? ""}`, background: "rgba(255,255,255,0.03)", padding: "18px 20px", display: "flex", flexDirection: "column", gap: "14px" })}>
            <div style={{ display: "flex", gap: "18px", flexWrap: "wrap", alignItems: "baseline", justifyContent: "space-between" }}>
              <div style={{ fontSize: "14px", fontWeight: "800" }}>{vm.titreMix}</div>
              <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.5)" }}>
                {vm.L.n19}
              </div>
            </div>
            <div style={{ display: "flex", height: "12px", gap: "1px" }}>
              {liste(vm.parNature).map((na, i_na) => (
                <Fragment key={i_na}>
                  <div style={sx({ width: `${na.larg ?? ""}`, background: `${na.couleur ?? ""}` })} />
                </Fragment>
              ))}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px,1fr))", gap: "14px" }}>
              {liste(vm.parNature).map((na, i_na) => (
                <Fragment key={i_na}>
                  <div style={sx({ display: "flex", flexDirection: "column", gap: "4px", borderLeft: `2px solid ${na.couleur ?? ""}`, paddingLeft: "11px" })}>
                    <div style={{ display: "flex", alignItems: "baseline", gap: "9px" }}>
                      <span style={{ fontSize: "17px", fontWeight: "800", fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum','ss01'", letterSpacing: "-0.02em" }}>
                        {na.pct}
                      </span>
                      <span style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", color: `${na.ecartCouleur ?? ""}` })}>
                        {na.ecart}
                      </span>
                    </div>
                    <div style={{ fontSize: "11.5px", color: "rgba(255,255,255,0.78)" }}>{na.nom}</div>
                    <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", color: "rgba(255,255,255,0.45)" }}>
                      {na.budget}{" · "}{na.cible}
                    </div>
                  </div>
                </Fragment>
              ))}
            </div>
            <div style={{ fontSize: "12.5px", lineHeight: "1.6", color: "rgba(255,255,255,0.7)", maxWidth: "820px" }}>{vm.verdictMix}</div>
          </div>
          <div className="pl-hi" onClick={vm.focus?.ouvrir} role="button" tabIndex={vm.focus?.ouvrir ? 0 : -1} aria-disabled={vm.focus?.ouvrir ? undefined : true} onKeyDown={clavier} style={{ border: "1px solid rgba(239,68,68,0.5)", background: "linear-gradient(100deg, rgba(239,68,68,0.14), rgba(16,10,32,0.4))", padding: "22px 24px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px,1fr))", gap: "20px", alignItems: "center", cursor: "pointer" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px", minWidth: "0" }}>
              <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", letterSpacing: "1.5px", textTransform: "uppercase", color: "#EF4444" }}>
                {vm.L.n20}
              </div>
              <div style={{ fontSize: "19px", fontWeight: "800", lineHeight: "1.2" }}>{vm.focus?.nom}</div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", minWidth: "0" }}>
              <div style={{ fontSize: "13.5px", lineHeight: "1.6", color: "rgba(255,255,255,0.84)" }}>{vm.focus?.texte}</div>
              <div style={{ fontSize: "11.5px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase", color: "#00D9FF" }}>{vm.L.n21}</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: "26px", flexWrap: "wrap" }}>
            {liste(vm.kpis).map((k, i_k) => (
              <Fragment key={i_k}>
                <div style={sx({ borderTop: `2px solid ${k.filet ?? ""}`, paddingTop: "12px", minWidth: "96px" })}>
                  <div style={sx({ fontSize: "22px", fontWeight: "800", fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum','ss01'", letterSpacing: "-0.02em", color: `${k.couleur ?? ""}` })}>
                    {k.valeur}
                  </div>
                  <div style={{ fontSize: "10.5px", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)", marginTop: "4px" }}>
                    {k.libelle}
                  </div>
                  {vm.sources ? (
                    <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", lineHeight: "1.4", color: "rgba(0,217,255,0.75)", marginTop: "6px", maxWidth: "150px" }}>
                      {k.source}
                    </div>
                  ) : null}
                </div>
              </Fragment>
            ))}
          </div>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", alignItems: "center" }}>
            <input className="pl-fj" type="text" value={vm.q ?? ""} onChange={vm.setQ} placeholder="Filtrer un projet ou un responsable" style={{ flex: "1 1 240px", minWidth: "0", boxSizing: "border-box", padding: "11px 14px", background: "#100A20", border: "1px solid rgba(0,217,255,0.3)", color: "#FFFFFF", fontFamily: "var(--font-montserrat), sans-serif", fontSize: "13px", outline: "none" }} />
            {liste(vm.filtres).map((f, i_f) => (
              <Fragment key={i_f}>
                <span onClick={f.choisir} role="button" tabIndex={f.choisir ? 0 : -1} aria-disabled={f.choisir ? undefined : true} onKeyDown={clavier} style={sx({ padding: "9px 14px", border: `1px solid ${f.bord ?? ""}`, background: `${f.fond ?? ""}`, fontSize: "12px", fontWeight: `${f.poids ?? ""}`, color: "#FFFFFF", cursor: "pointer", whiteSpace: "nowrap" })}>
                  {f.nom}
                </span>
              </Fragment>
            ))}
          </div>
          <div style={{ border: "1px solid rgba(255,255,255,0.10)", background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)", overflowX: "auto" }}>
            <div style={{ minWidth: "900px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 96px 104px 128px 72px 104px", gap: "0 14px", padding: "12px 20px", borderBottom: "1px solid rgba(255,255,255,0.1)", background: "#0D0719", fontSize: "10px", fontWeight: "700", letterSpacing: "0.8px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)", whiteSpace: "nowrap", position: "sticky", top: "0", zIndex: "2" }}>
                <div onClick={vm.trierNom} role="button" tabIndex={vm.trierNom ? 0 : -1} aria-disabled={vm.trierNom ? undefined : true} onKeyDown={clavier} style={{ cursor: "pointer" }}>
                  {"Projet "}{vm.flNom}
                </div>
                <div>{vm.L.n22}</div>
                <div>{vm.L.n23}</div>
                <div onClick={vm.trierCharge} role="button" tabIndex={vm.trierCharge ? 0 : -1} aria-disabled={vm.trierCharge ? undefined : true} onKeyDown={clavier} style={{ cursor: "pointer" }}>
                  {"Charge "}{vm.flCharge}
                </div>
                <div onClick={vm.trierEcart} role="button" tabIndex={vm.trierEcart ? 0 : -1} aria-disabled={vm.trierEcart ? undefined : true} onKeyDown={clavier} style={{ cursor: "pointer", textAlign: "right" }}>
                  {"Écart "}{vm.flEcart}
                </div>
                <div style={{ textAlign: "right" }}>{vm.L.n24}</div>
              </div>
              {liste(vm.lignes).map((p, i_p) => (
                <Fragment key={i_p}>
                  <div className="pl-hk" onClick={p.ouvrir} role="button" tabIndex={p.ouvrir ? 0 : -1} aria-disabled={p.ouvrir ? undefined : true} onKeyDown={clavier} style={sx({ display: "grid", gridTemplateColumns: "minmax(0,1fr) 96px 104px 128px 72px 104px", gap: "0 14px", padding: "12px 20px", borderBottom: "1px solid rgba(255,255,255,0.05)", alignItems: "center", cursor: "pointer", opacity: `${p.opacite ?? ""}`, transition: "background .14s linear, box-shadow .14s linear" })}>
                    <div style={{ minWidth: "0" }}>
                      <div style={{ fontSize: "13.5px", fontWeight: "600", lineHeight: "1.3" }}>{p.nom}</div>
                      <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.55)", marginTop: "2px" }}>{p.owner}</div>
                      {p.cpVisible ? (
                        <div style={sx({ fontSize: "11px", fontWeight: "600", color: `${p.cpCouleur ?? ""}`, marginTop: "2px" })}>{p.cpTexte}</div>
                      ) : null}
                      {p.conditionVisible ? (
                        <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.55)", marginTop: "2px" }}>{p.conditionTexte}</div>
                      ) : null}
                    </div>
                    <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.72)" }}>{p.phase}</div>
                    <div>
                      <span style={sx({ display: "inline-block", padding: "4px 9px", fontSize: "10px", fontWeight: "700", letterSpacing: "0.5px", textTransform: "uppercase", whiteSpace: "nowrap", color: `${p.etatCouleur ?? ""}`, border: `1px solid ${p.etatCouleur ?? ""}` })}>
                        {p.etat}
                      </span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "9px", minWidth: "0" }}>
                      <div style={{ flex: "1", minWidth: "0", height: "6px", background: "rgba(255,255,255,0.09)", position: "relative", overflow: "hidden" }}>
                        <div style={sx({ position: "absolute", left: "0", top: "0", bottom: "0", width: `${p.barre ?? ""}`, background: `${p.chargeCouleur ?? ""}`, boxShadow: `0 0 8px ${p.chargeCouleur ?? ""}` })} />
                      </div>
                      <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", color: "rgba(255,255,255,0.8)", width: "34px", textAlign: "right", flex: "none" }}>
                        {p.charge}
                      </span>
                    </div>
                    <div style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "12px", textAlign: "right", color: `${p.ecartCouleur ?? ""}` })}>
                      {p.ecart}
                    </div>
                    <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "12px", textAlign: "right", color: "rgba(255,255,255,0.8)" }}>
                      {p.budget}
                    </div>
                  </div>
                </Fragment>
              ))}
              {vm.aucunResultat ? (
                <div style={{ padding: "56px 26px", display: "flex", flexDirection: "column", alignItems: "center", gap: "14px", textAlign: "center" }}>
                  <div style={{ width: "44px", height: "2px", background: "rgba(0,217,255,0.5)", boxShadow: "0 0 10px #00D9FF" }} />
                  <div style={{ fontSize: "16px", fontWeight: "700" }}>{vm.L.n25}</div>
                  <div style={{ fontSize: "13px", lineHeight: "1.6", color: "rgba(255,255,255,0.66)", maxWidth: "340px" }}>{vm.messageVide}</div>
                  <span className="pl-h8" onClick={vm.reinitialiser} role="button" tabIndex={vm.reinitialiser ? 0 : -1} aria-disabled={vm.reinitialiser ? undefined : true} onKeyDown={clavier} style={{ padding: "10px 18px", border: "1px solid rgba(0,217,255,0.5)", fontSize: "12px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase", cursor: "pointer" }}>
                    {vm.L.n26}
                  </span>
                </div>
              ) : null}
            </div>
          </div>
          <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", color: "rgba(255,255,255,0.55)" }}>
            {vm.compteur}{" · cliquez une ligne pour ouvrir la fiche"}
          </div>
        </div>
      ) : null}
    </>
  );
}
