// Généré par outils/convertir-maquette.mjs depuis la maquette « PMO Lab App v7 » — section « FICHE PROJET ».
// Pour changer l'écran : modifier la maquette puis relancer la conversion (voir CLAUDE.md).

import { Fragment } from "react";
import { type Vals, clavier, liste, sx } from "../outils";

export default function EcranFicheProjet({ vm }: { vm: Vals }) {
  return (
    <>
      {vm.voirFiche ? (
        <div style={{ padding: "24px 26px 40px", display: "flex", flexDirection: "column", gap: "24px", animation: "app-in .35s cubic-bezier(.4,0,.2,1) both" }}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: "20px", flexWrap: "wrap", alignItems: "flex-start" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", minWidth: "0" }}>
              <span onClick={vm.retourPortefeuille} role="button" tabIndex={vm.retourPortefeuille ? 0 : -1} aria-disabled={vm.retourPortefeuille ? undefined : true} onKeyDown={clavier} style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11.5px", color: "#00D9FF", cursor: "pointer" }}>
                {vm.L.n27}
              </span>
              <h1 style={{ margin: "0", fontSize: "clamp(22px,3vw,30px)", lineHeight: "1.15", fontWeight: "800", letterSpacing: "-0.3px" }}>
                {vm.fiche?.nom}
              </h1>
              <div style={{ fontSize: "13px", color: "rgba(255,255,255,0.7)" }}>
                {vm.fiche?.owner}{" · "}{vm.fiche?.phase}{" · dernière mise à jour "}{vm.fiche?.maj}
              </div>
              <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", color: "rgba(0,217,255,0.75)" }}>
                {vm.L.cra24}{" "}{vm.fiche?.cp}
              </div>
            </div>
            <span style={sx({ padding: "7px 13px", fontSize: "11px", fontWeight: "700", letterSpacing: "0.5px", textTransform: "uppercase", whiteSpace: "nowrap", color: `${vm.fiche?.etatCouleur ?? ""}`, border: `1px solid ${vm.fiche?.etatCouleur ?? ""}` })}>
              {vm.fiche?.etat}
            </span>
          </div>
          {vm.SC?.ficheSortieVisible ? (
            <div style={sx({ border: `1px solid ${vm.SC?.ficheSortieCouleur ?? ""}`, borderLeft: `3px solid ${vm.SC?.ficheSortieCouleur ?? ""}`, background: `${vm.SC?.ficheSortieFond ?? ""}`, padding: "20px 22px", display: "flex", flexDirection: "column", gap: "14px" })}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", flexWrap: "wrap", alignItems: "flex-start" }}>
                <div style={{ minWidth: "0", display: "flex", flexDirection: "column", gap: "6px" }}>
                  <span style={sx({ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: `${vm.SC?.ficheSortieCouleur ?? ""}` })}>
                    {vm.SC?.ficheSortieSur}
                  </span>
                  <span style={{ fontSize: "16px", fontWeight: "800", textWrap: "balance" }}>{vm.SC?.ficheSortieTitre}</span>
                  <span style={{ fontSize: "12.5px", lineHeight: "1.6", color: "rgba(255,255,255,0.8)", maxWidth: "680px", textWrap: "pretty" }}>
                    {vm.SC?.ficheSortieTexte}
                  </span>
                </div>
                {vm.SC?.ficheSortieBouton ? (
                  <span onClick={vm.SC?.appliquerSortie} role="button" tabIndex={vm.SC?.appliquerSortie ? 0 : -1} aria-disabled={vm.SC?.appliquerSortie ? undefined : true} onKeyDown={clavier} style={sx({ padding: "12px 20px", background: `${vm.SC?.ficheSortieCouleur ?? ""}`, color: "#0C0618", fontSize: "11.5px", fontWeight: "800", letterSpacing: "1px", textTransform: "uppercase", cursor: "pointer", whiteSpace: "nowrap" })}>
                    {vm.SC?.ficheSortieBoutonNom}
                  </span>
                ) : null}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px,1fr))", gap: "10px" }}>
                {liste(vm.SC?.ficheSortieEtapes).map((se, i_se) => (
                  <Fragment key={i_se}>
                    <div style={{ display: "flex", gap: "10px", alignItems: "flex-start", padding: "11px 13px", border: "1px solid rgba(255,255,255,0.08)", background: "rgba(255,255,255,0.02)" }}>
                      <span style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "12px", fontWeight: "700", color: `${se.couleur ?? ""}`, flex: "none" })}>
                        {se.marque}
                      </span>
                      <span style={{ fontSize: "12px", lineHeight: "1.5", color: "rgba(255,255,255,0.82)" }}>{se.nom}</span>
                    </div>
                  </Fragment>
                ))}
              </div>
            </div>
          ) : null}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px,1fr))", gap: "2px", background: "#1A1230" }}>
            <div style={{ padding: "22px", background: "#100A20" }}>
              <div style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)", marginBottom: "14px" }}>
                {vm.L.n28}
              </div>
              {liste(vm.fiche?.jalons).map((j, i_j) => (
                <Fragment key={i_j}>
                  <div style={{ display: "grid", gridTemplateColumns: "14px minmax(0,1fr) 68px", gap: "12px", alignItems: "center", padding: "9px 0", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                    <span style={sx({ width: "10px", height: "10px", borderRadius: "50%", background: `${j.couleur ?? ""}`, boxShadow: `0 0 8px ${j.couleur ?? ""}` })} />
                    <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.86)", minWidth: "0" }}>{j.nom}</span>
                    <span style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11.5px", textAlign: "right", color: `${j.dateCouleur ?? ""}` })}>
                      {j.date}
                    </span>
                  </div>
                </Fragment>
              ))}
            </div>
            <div style={{ padding: "22px", background: "#100A20" }}>
              <div style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)", marginBottom: "14px" }}>
                {vm.L.n24}
              </div>
              <div style={{ display: "flex", gap: "22px", flexWrap: "wrap", marginBottom: "18px" }}>
                <div>
                  <div style={{ fontSize: "19px", fontWeight: "800", fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum','ss01'", letterSpacing: "-0.02em" }}>
                    {vm.fiche?.budget}
                  </div>
                  <div style={{ fontSize: "10px", letterSpacing: "1.2px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)", marginTop: "3px" }}>
                    {vm.L.n29}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: "19px", fontWeight: "800", fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum','ss01'", letterSpacing: "-0.02em", color: "#00D9FF" }}>
                    {vm.fiche?.conso}
                  </div>
                  <div style={{ fontSize: "10px", letterSpacing: "1.2px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)", marginTop: "3px" }}>
                    {vm.L.n30}
                  </div>
                </div>
                <div>
                  <div style={sx({ fontSize: "19px", fontWeight: "800", fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum','ss01'", letterSpacing: "-0.02em", color: `${vm.fiche?.ecartCouleur ?? ""}` })}>
                    {vm.fiche?.ecartBudget}
                  </div>
                  <div style={{ fontSize: "10px", letterSpacing: "1.2px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)", marginTop: "3px" }}>
                    {vm.L.n31}
                  </div>
                </div>
              </div>
              <div style={{ height: "9px", background: "rgba(255,255,255,0.09)", position: "relative", overflow: "hidden" }}>
                <div style={sx({ position: "absolute", left: "0", top: "0", bottom: "0", width: `${vm.fiche?.consoBarre ?? ""}`, background: "#00D9FF", boxShadow: "0 0 10px #00D9FF" })} />
              </div>
              <div style={{ display: "flex", gap: "1px", height: "8px", marginTop: "16px" }}>
                <div style={sx({ width: `${vm.fiche?.partCapex ?? ""}`, background: "#00D9FF" })} />
                <div style={sx({ width: `${vm.fiche?.partOpex ?? ""}`, background: "#6B46C1" })} />
              </div>
              <div style={{ display: "flex", gap: "22px", flexWrap: "wrap", marginTop: "11px" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                  <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", letterSpacing: "1.4px", textTransform: "uppercase", color: "#00D9FF" }}>
                    {vm.L.n32}
                  </span>
                  <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "13px", fontWeight: "600" }}>{vm.fiche?.capex}</span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                  <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", letterSpacing: "1.4px", textTransform: "uppercase", color: "#9F7AEA" }}>
                    {vm.L.n33}
                  </span>
                  <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "13px", fontWeight: "600" }}>{vm.fiche?.opex}</span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "3px", minWidth: "0" }}>
                  <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", letterSpacing: "1.4px", textTransform: "uppercase", color: "rgba(255,255,255,0.45)" }}>
                    {vm.L.n34}
                  </span>
                  <span style={{ fontSize: "11.5px", color: "rgba(255,255,255,0.7)" }}>{vm.fiche?.nature}</span>
                </div>
              </div>
              <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", lineHeight: "1.6", color: "rgba(255,255,255,0.6)", marginTop: "12px" }}>
                {vm.fiche?.amorti}
                <br />
                {vm.fiche?.consoBarre}{" du budget engagé"}
                <br />
                {vm.fiche?.consoCra}
              </div>
            </div>
            <div style={{ padding: "22px", background: "#100A20" }}>
              <div style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)", marginBottom: "14px" }}>
                {vm.L.n35}
              </div>
              {liste(vm.fiche?.risques).map((r, i_r) => (
                <Fragment key={i_r}>
                  <div style={{ padding: "9px 0", borderBottom: "1px solid rgba(255,255,255,0.05)", display: "flex", justifyContent: "space-between", gap: "12px", alignItems: "center" }}>
                    <span style={{ fontSize: "12.5px", color: "rgba(255,255,255,0.84)", minWidth: "0" }}>{r.nom}</span>
                    <span style={sx({ padding: "3px 8px", fontSize: "9.5px", fontWeight: "700", letterSpacing: "0.5px", textTransform: "uppercase", whiteSpace: "nowrap", color: `${r.couleur ?? ""}`, border: `1px solid ${r.couleur ?? ""}` })}>
                      {r.niveau}
                    </span>
                  </div>
                </Fragment>
              ))}
              <div onClick={vm.allerRisques} role="button" tabIndex={vm.allerRisques ? 0 : -1} aria-disabled={vm.allerRisques ? undefined : true} onKeyDown={clavier} style={{ marginTop: "14px", fontSize: "12px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase", color: "#00D9FF", cursor: "pointer" }}>
                {vm.L.n36}
              </div>
            </div>
          </div>
          <div style={{ border: "1px solid rgba(255,255,255,0.10)", background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)", padding: "22px", display: "flex", flexDirection: "column", gap: "16px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "16px", flexWrap: "wrap" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "7px", minWidth: "0" }}>
                <span style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)" }}>
                  {vm.L.cra25}
                </span>
                <span style={sx({ fontSize: "12.5px", lineHeight: "1.55", color: `${vm.ficheProprioCouleur ?? ""}`, maxWidth: "560px" })}>
                  {vm.ficheProprio}
                </span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px", alignItems: "flex-end" }}>
                <span style={sx({ fontSize: "27px", fontWeight: "800", fontVariantNumeric: "tabular-nums", letterSpacing: "-0.02em", color: `${vm.fiche?.completudeCouleur ?? ""}` })}>
                  {vm.fiche?.completude}
                </span>
                <span style={{ fontSize: "10px", letterSpacing: "1.2px", textTransform: "uppercase", color: "rgba(255,255,255,0.5)" }}>{vm.L.cra26}</span>
                <span style={{ padding: "4px 10px", fontSize: "9.5px", fontWeight: "700", letterSpacing: "0.7px", textTransform: "uppercase", whiteSpace: "nowrap", border: "1px solid rgba(255,255,255,0.2)", color: "rgba(255,255,255,0.7)" }}>
                  {vm.monRoleFiche}
                </span>
              </div>
            </div>
            <div style={{ height: "5px", background: "rgba(255,255,255,0.09)" }}>
              <div style={sx({ height: "5px", width: `${vm.fiche?.completudeBarre ?? ""}`, background: `${vm.fiche?.completudeCouleur ?? ""}` })} />
            </div>
            {liste(vm.champsFiche).map((cf, i_cf) => (
              <Fragment key={i_cf}>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px", padding: "12px 0", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 104px 104px", gap: "14px", alignItems: "center" }}>
                    <div style={{ minWidth: "0", display: "flex", flexDirection: "column", gap: "3px" }}>
                      <span style={{ fontSize: "12.5px", fontWeight: "600", lineHeight: "1.35" }}>{cf.nom}</span>
                      <span style={{ fontSize: "11px", lineHeight: "1.45", color: "rgba(255,255,255,0.45)" }}>{cf.pourquoi}</span>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <span style={sx({ display: "inline-block", padding: "4px 9px", fontSize: "9px", fontWeight: "700", letterSpacing: "0.6px", textTransform: "uppercase", whiteSpace: "nowrap", color: `${cf.couleur ?? ""}`, border: `1px solid ${cf.couleur ?? ""}` })}>
                        {cf.etat}
                      </span>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      {cf.actionVisible ? (
                        <span className="pl-hc" onClick={cf.agir} role="button" tabIndex={cf.agir ? 0 : -1} aria-disabled={cf.agir ? undefined : true} onKeyDown={clavier} style={sx({ display: "inline-block", padding: "6px 12px", border: `1px solid ${cf.actionCouleur ?? ""}`, color: `${cf.actionCouleur ?? ""}`, fontSize: "9.5px", fontWeight: "700", letterSpacing: "0.8px", textTransform: "uppercase", cursor: "pointer", whiteSpace: "nowrap" })}>
                          {cf.actionNom}
                        </span>
                      ) : null}
                    </div>
                  </div>
                  {cf.conteste ? (
                    <div style={{ borderLeft: "3px solid #EF4444", background: "rgba(239,68,68,0.07)", padding: "9px 12px", fontSize: "11.5px", lineHeight: "1.5", color: "rgba(255,255,255,0.82)" }}>
                      {cf.challenge}
                    </div>
                  ) : null}
                  {cf.valeurVisible ? (
                    <div style={{ borderLeft: "3px solid #10B981", background: "rgba(16,185,129,0.06)", padding: "9px 12px", fontSize: "12px", lineHeight: "1.5", color: "rgba(255,255,255,0.82)", whiteSpace: "pre-wrap" }}>
                      {cf.valeurTexte}
                    </div>
                  ) : null}
                  {cf.saisieOuverte ? (
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px", border: "1px solid rgba(0,217,255,0.35)", background: "rgba(0,217,255,0.05)", padding: "12px 14px" }}>
                      <span style={{ fontSize: "10px", fontWeight: "800", letterSpacing: "1px", textTransform: "uppercase", color: "#00D9FF" }}>
                        {cf.saisieTitre}
                      </span>
                      <textarea rows={3} value={cf.saisieTexte ?? ""} onChange={cf.saisir} placeholder={cf.saisieAide} aria-label={cf.saisieAide} style={{ width: "100%", boxSizing: "border-box", padding: "10px 12px", background: "#0A0416", border: "1px solid rgba(255,255,255,0.18)", color: "#FFFFFF", fontFamily: "inherit", fontSize: "13px", lineHeight: "1.5", resize: "vertical" }} />
                      {cf.saisieErreur ? (
                        <div style={{ borderLeft: "3px solid #F59E0B", background: "rgba(245,158,11,0.08)", padding: "8px 12px", fontSize: "11.5px", lineHeight: "1.5", color: "#F59E0B" }}>
                          {vm.L.xpf2}
                        </div>
                      ) : null}
                      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", justifyContent: "flex-end" }}>
                        <span onClick={cf.annuler} role="button" tabIndex={cf.annuler ? 0 : -1} aria-disabled={cf.annuler ? undefined : true} onKeyDown={clavier} style={{ display: "inline-block", padding: "7px 13px", border: "1px solid rgba(255,255,255,0.25)", color: "rgba(255,255,255,0.75)", fontSize: "9.5px", fontWeight: "700", letterSpacing: "0.8px", textTransform: "uppercase", cursor: "pointer", whiteSpace: "nowrap" }}>
                          {vm.L.xpf1}
                        </span>
                        <span onClick={cf.valider} role="button" tabIndex={cf.valider ? 0 : -1} aria-disabled={cf.valider ? undefined : true} onKeyDown={clavier} style={{ display: "inline-block", padding: "7px 13px", border: "1px solid #00D9FF", background: "rgba(0,217,255,0.12)", color: "#00D9FF", fontSize: "9.5px", fontWeight: "700", letterSpacing: "0.8px", textTransform: "uppercase", cursor: "pointer", whiteSpace: "nowrap" }}>
                          {cf.validerNom}
                        </span>
                      </div>
                    </div>
                  ) : null}
                  {cf.picker ? (
                    <div style={{ display: "flex", flexDirection: "column", gap: "7px", border: "1px solid rgba(245,158,11,0.4)", background: "rgba(245,158,11,0.06)", padding: "12px 14px" }}>
                      <span style={{ fontSize: "10px", fontWeight: "800", letterSpacing: "1px", textTransform: "uppercase", color: "#F59E0B" }}>
                        {vm.L.cra27}
                      </span>
                      {liste(cf.motifs).map((mt, i_mt) => (
                        <Fragment key={i_mt}>
                          <span className="pl-hl" onClick={mt.choisir} role="button" tabIndex={mt.choisir ? 0 : -1} aria-disabled={mt.choisir ? undefined : true} onKeyDown={clavier} style={{ fontSize: "12px", lineHeight: "1.5", padding: "8px 11px", border: "1px solid rgba(255,255,255,0.14)", cursor: "pointer" }}>
                            {mt.texte}
                          </span>
                        </Fragment>
                      ))}
                    </div>
                  ) : null}
                </div>
              </Fragment>
            ))}
            {vm.explications ? (
              <div style={{ fontSize: "12.5px", lineHeight: "1.65", color: "rgba(255,255,255,0.7)" }}>{vm.L.cra28}</div>
            ) : null}
          </div>
          <div style={{ border: "1px solid rgba(255,255,255,0.10)", background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)", padding: "22px", display: "flex", flexDirection: "column", gap: "16px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "14px", flexWrap: "wrap" }}>
              <span style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)" }}>
                {vm.L.cra20}
              </span>
              <span onClick={vm.allerCra} role="button" tabIndex={vm.allerCra ? 0 : -1} aria-disabled={vm.allerCra ? undefined : true} onKeyDown={clavier} style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", color: "#00D9FF", cursor: "pointer" }}>
                {vm.L.cra21}
              </span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px,1fr))", gap: "20px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <span style={{ fontSize: "19px", fontWeight: "800", fontVariantNumeric: "tabular-nums", letterSpacing: "-0.02em", color: "rgba(255,255,255,0.7)" }}>
                  {vm.fiche?.chargeInit}
                </span>
                <span style={{ fontSize: "10px", letterSpacing: "1.2px", textTransform: "uppercase", color: "rgba(255,255,255,0.5)" }}>{vm.L.cra15}</span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <span style={{ fontSize: "19px", fontWeight: "800", fontVariantNumeric: "tabular-nums", letterSpacing: "-0.02em" }}>
                  {vm.fiche?.consoJours}
                </span>
                <span style={{ fontSize: "10px", letterSpacing: "1.2px", textTransform: "uppercase", color: "rgba(255,255,255,0.5)" }}>{vm.L.cra14}</span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <span style={{ fontSize: "19px", fontWeight: "800", fontVariantNumeric: "tabular-nums", letterSpacing: "-0.02em", color: "#00D9FF" }}>
                  {vm.fiche?.rafJours}
                </span>
                <span style={{ fontSize: "10px", letterSpacing: "1.2px", textTransform: "uppercase", color: "rgba(0,217,255,0.7)" }}>{vm.L.n171}</span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <span style={{ fontSize: "19px", fontWeight: "800", fontVariantNumeric: "tabular-nums", letterSpacing: "-0.02em" }}>
                  {vm.fiche?.attJours}
                </span>
                <span style={{ fontSize: "10px", letterSpacing: "1.2px", textTransform: "uppercase", color: "rgba(255,255,255,0.5)" }}>
                  {vm.L.cra16}{" · "}{vm.fiche?.attCout}
                </span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <span style={sx({ fontSize: "19px", fontWeight: "800", fontVariantNumeric: "tabular-nums", letterSpacing: "-0.02em", color: `${vm.fiche?.ecartChargeCouleur ?? ""}` })}>
                  {vm.fiche?.ecartCharge}
                </span>
                <span style={{ fontSize: "10px", letterSpacing: "1.2px", textTransform: "uppercase", color: "rgba(255,255,255,0.5)" }}>{vm.L.cra22}</span>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "7px" }}>
              <div style={{ height: "5px", background: "rgba(255,255,255,0.09)" }}>
                <div style={sx({ height: "5px", width: `${vm.fiche?.avancementBarre ?? ""}`, background: "#00D9FF" })} />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", gap: "12px", flexWrap: "wrap" }}>
                <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", color: "rgba(0,217,255,0.7)" }}>
                  {vm.fiche?.rafDeduitTexte}
                </span>
                <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", color: "rgba(255,255,255,0.5)" }}>
                  {vm.fiche?.avancement}
                </span>
              </div>
            </div>
            {vm.explications ? (
              <div style={{ fontSize: "12.5px", lineHeight: "1.65", color: "rgba(255,255,255,0.7)" }}>{vm.L.cra23}</div>
            ) : null}
          </div>
          {vm.referentielOn ? (
            <div style={{ border: "1px solid rgba(255,255,255,0.10)", background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)", padding: "22px", display: "flex", flexDirection: "column", gap: "14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "14px", flexWrap: "wrap" }}>
                <span style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)" }}>
                  {vm.L.c36}
                </span>
                <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", color: "#00D9FF" }}>{vm.porteFiche}</span>
              </div>
              {liste(vm.livrablesFiche).map((lf, i_lf) => (
                <Fragment key={i_lf}>
                  <div style={{ display: "grid", gridTemplateColumns: "20px minmax(0,1fr) 46px 132px", gap: "12px", alignItems: "baseline", padding: "8px 0", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
                    <span style={sx({ fontSize: "12px", fontWeight: "800", color: `${lf.couleur ?? ""}` })}>{lf.marque}</span>
                    <span style={{ fontSize: "12.5px" }}>{lf.nom}</span>
                    <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", color: "rgba(255,255,255,0.5)" }}>{lf.porte}</span>
                    <span style={sx({ fontSize: "10.5px", fontWeight: "700", letterSpacing: "0.5px", textTransform: "uppercase", textAlign: "right", color: `${lf.couleur ?? ""}` })}>
                      {lf.etat}
                    </span>
                  </div>
                </Fragment>
              ))}
              {vm.livrablesVisibleYe3 ? (
                <div style={sx({ borderLeft: `3px solid ${vm.couleurLivrables ?? ""}`, padding: "12px 14px", background: "rgba(255,255,255,0.03)", display: "flex", flexDirection: "column", gap: "5px" })}>
                  <span style={sx({ fontSize: "12.5px", fontWeight: "700", color: `${vm.couleurLivrables ?? ""}` })}>{vm.titreLivrables}</span>
                  <span style={{ fontSize: "12px", lineHeight: "1.55", color: "rgba(255,255,255,0.72)" }}>{vm.texteLivrables}</span>
                </div>
              ) : null}
              {vm.horsRefFicheYe3 ? (
                <div data-fiche="hors-referentiel" style={{ borderLeft: "3px solid rgba(255,255,255,0.3)", padding: "12px 14px", background: "rgba(255,255,255,0.03)", fontSize: "12px", lineHeight: "1.55", color: "rgba(255,255,255,0.72)" }}>
                  {vm.horsRefTexteYe3}
                </div>
              ) : null}
              <div style={{ display: "flex", flexDirection: "column", gap: "4px", borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "12px" }}>
                <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", letterSpacing: "1.4px", textTransform: "uppercase", color: "rgba(255,255,255,0.45)" }}>
                  {vm.L.c37}
                </span>
                <span style={{ fontSize: "12.5px", fontWeight: "700" }}>{vm.instanceFicheNom}</span>
                <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", color: "rgba(255,255,255,0.55)" }}>
                  {vm.instanceFicheDetail}
                </span>
              </div>
            </div>
          ) : null}
        </div>
      ) : null}
    </>
  );
}
