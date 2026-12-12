// Généré par outils/convertir-maquette.mjs depuis la maquette « PMO Lab App v7 » — section « CHARGE ».
// Pour changer l'écran : modifier la maquette puis relancer la conversion (voir CLAUDE.md).

import { Fragment } from "react";
import { type Vals, clavier, liste, sx } from "../outils";

export default function EcranCharge({ vm }: { vm: Vals }) {
  return (
    <>
      {vm.voirCharge ? (
        <div style={{ padding: "24px 26px 40px", display: "flex", flexDirection: "column", gap: "22px", animation: "app-in .35s cubic-bezier(.4,0,.2,1) both" }}>
          {vm.conflitVisible ? (
            <div style={{ border: "1px solid #F59E0B", borderLeft: "3px solid #F59E0B", background: "rgba(245,158,11,0.09)", padding: "20px 22px", display: "flex", flexDirection: "column", gap: "16px", animation: "app-in .28s cubic-bezier(.4,0,.2,1) both" }}>
              <div style={{ display: "flex", gap: "20px", flexWrap: "wrap", alignItems: "baseline", justifyContent: "space-between" }}>
                <div style={{ minWidth: "0" }}>
                  <div style={{ fontSize: "14.5px", fontWeight: "800", marginBottom: "5px" }}>{vm.L.n37}</div>
                  <div style={{ fontSize: "13px", lineHeight: "1.6", color: "rgba(255,255,255,0.82)", maxWidth: "620px" }}>
                    {vm.conflitQui}{" a modifié "}
                    <strong>{vm.conflitLigne}</strong>
                    {" "}{vm.conflitQuand}{", pendant que vous la saisissiez. L'outil ne choisit pas à votre place : les deux valeurs sont là, la décision est tracée."}
                  </div>
                </div>
                <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", letterSpacing: "1.5px", textTransform: "uppercase", color: "#F59E0B", whiteSpace: "nowrap" }}>
                  {vm.L.n38}
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px,1fr))", gap: "12px" }}>
                <div className="pl-hm" onClick={vm.garderMienne} role="button" tabIndex={vm.garderMienne ? 0 : -1} aria-disabled={vm.garderMienne ? undefined : true} onKeyDown={clavier} style={{ padding: "16px 18px", background: "#100A20", border: "1px solid rgba(255,255,255,0.14)", cursor: "pointer", display: "flex", flexDirection: "column", gap: "7px" }}>
                  <div style={{ fontSize: "22px", fontWeight: "800", fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum','ss01'", letterSpacing: "-0.02em" }}>
                    {vm.conflitMienne}
                  </div>
                  <div style={{ fontSize: "11.5px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase", color: "#00D9FF" }}>
                    {vm.L.n39}
                  </div>
                  <div style={{ fontSize: "11px", lineHeight: "1.45", color: "rgba(255,255,255,0.55)" }}>{vm.L.n40}</div>
                </div>
                <div className="pl-hm" onClick={vm.prendreSienne} role="button" tabIndex={vm.prendreSienne ? 0 : -1} aria-disabled={vm.prendreSienne ? undefined : true} onKeyDown={clavier} style={{ padding: "16px 18px", background: "#100A20", border: "1px solid rgba(255,255,255,0.14)", cursor: "pointer", display: "flex", flexDirection: "column", gap: "7px" }}>
                  <div style={{ fontSize: "22px", fontWeight: "800", fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum','ss01'", letterSpacing: "-0.02em" }}>
                    {vm.conflitSienne}
                  </div>
                  <div style={{ fontSize: "11.5px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase", color: "#00D9FF" }}>
                    {vm.L.n41}
                  </div>
                  <div style={{ fontSize: "11px", lineHeight: "1.45", color: "rgba(255,255,255,0.55)" }}>{vm.conflitQui}{" était sur le terrain"}</div>
                </div>
                <div className="pl-hn" onClick={vm.fusionner} role="button" tabIndex={vm.fusionner ? 0 : -1} aria-disabled={vm.fusionner ? undefined : true} onKeyDown={clavier} style={{ padding: "16px 18px", background: "rgba(0,217,255,0.10)", border: "1px solid rgba(0,217,255,0.45)", cursor: "pointer", display: "flex", flexDirection: "column", gap: "7px" }}>
                  <div style={{ fontSize: "22px", fontWeight: "800", fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum','ss01'", letterSpacing: "-0.02em", color: "#00D9FF" }}>
                    {vm.conflitFusion}
                  </div>
                  <div style={{ fontSize: "11.5px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase", color: "#FFFFFF" }}>
                    {vm.L.n42}
                  </div>
                  <div style={{ fontSize: "11px", lineHeight: "1.45", color: "rgba(255,255,255,0.6)" }}>{vm.L.n43}</div>
                </div>
              </div>
            </div>
          ) : null}
          <div style={{ display: "flex", gap: "20px", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", gap: "9px", flexWrap: "wrap" }}>
              {liste(vm.semaines).map((s, i_s) => (
                <Fragment key={i_s}>
                  <span onClick={s.choisir} role="button" tabIndex={s.choisir ? 0 : -1} aria-disabled={s.choisir ? undefined : true} onKeyDown={clavier} style={sx({ padding: "9px 15px", border: `1px solid ${s.bord ?? ""}`, background: `${s.fond ?? ""}`, fontFamily: "var(--font-plex-mono), monospace", fontSize: "12px", fontWeight: "600", color: "#FFFFFF", cursor: "pointer" })}>
                    {s.nom}
                  </span>
                </Fragment>
              ))}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px", alignItems: "flex-end" }}>
              <div style={sx({ fontSize: "13px", color: `${vm.alerteCouleur ?? ""}` })}>{vm.alerteCharge}</div>
              {vm.sources ? (
                <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", color: "rgba(0,217,255,0.75)", textAlign: "right" }}>
                  {vm.L.n44}
                </div>
              ) : null}
            </div>
          </div>
          <div style={{ border: "1px solid rgba(255,255,255,0.10)", background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)", padding: "22px" }}>
            {liste(vm.profils).map((pr, i_pr) => (
              <Fragment key={i_pr}>
                <div style={{ display: "grid", gridTemplateColumns: "minmax(140px,1fr) minmax(56px,2.2fr) 54px", gap: "16px", alignItems: "center", padding: "11px 0", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                  <div style={{ minWidth: "0" }}>
                    <div style={{ fontSize: "13.5px", fontWeight: "600" }}>{pr.nom}</div>
                    <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.55)", marginTop: "2px" }}>{pr.projets}</div>
                  </div>
                  <div style={{ height: "9px", background: "rgba(255,255,255,0.09)", position: "relative", overflow: "hidden" }}>
                    <div style={sx({ position: "absolute", left: "0", top: "0", bottom: "0", width: `${pr.barre ?? ""}`, background: `${pr.couleur ?? ""}`, boxShadow: `0 0 10px ${pr.couleur ?? ""}` })} />
                    <div style={{ position: "absolute", left: "89%", top: "-3px", bottom: "-3px", width: "1px", background: "rgba(255,255,255,0.45)" }} />
                  </div>
                  <div style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "12.5px", fontWeight: "600", textAlign: "right", color: `${pr.texte ?? ""}` })}>
                    {pr.pct}
                  </div>
                </div>
              </Fragment>
            ))}
            <div style={{ paddingTop: "16px", fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", color: "rgba(255,255,255,0.55)" }}>
              {vm.L.n45}
            </div>
            <div style={{ paddingTop: "8px", fontSize: "12px", lineHeight: "1.55", color: "rgba(255,255,255,0.62)", maxWidth: "820px" }}>
              {vm.chargePerimetre}
            </div>
          </div>
          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "#00D9FF" }}>{vm.L.n46}</div>
            <div style={{ display: "flex", gap: "18px", flexWrap: "wrap", fontFamily: "var(--font-plex-mono), monospace", fontSize: "11.5px" }}>
              <span style={{ color: "rgba(255,255,255,0.72)" }}>{vm.planEtp}</span>
              <span style={sx({ color: `${vm.planLibreCouleur ?? ""}` })}>{vm.planLibre}</span>
            </div>
          </div>
          {vm.planNoteVisible ? (
            <div style={{ fontSize: "12px", lineHeight: "1.5", color: "rgba(255,255,255,0.6)" }}>{vm.planNote}</div>
          ) : null}
          {vm.planErreurVisible ? (
            <div style={{ fontSize: "12px", lineHeight: "1.5", color: "#F59E0B" }}>{vm.planErreur}</div>
          ) : null}
          <div style={{ border: "1px solid rgba(255,255,255,0.10)", background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)", overflowX: "auto" }}>
            <div style={{ minWidth: "800px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "minmax(150px,1fr) 62px 62px 62px 62px 62px 74px", gap: "0 10px", padding: "12px 20px", borderBottom: "1px solid rgba(255,255,255,0.1)", background: "#0D0719", fontSize: "10px", fontWeight: "700", letterSpacing: "0.8px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)", whiteSpace: "nowrap", position: "sticky", top: "0", zIndex: "2" }}>
                <div>{vm.L.n47}</div>
                {liste(vm.planProjets).map((pp, i_pp) => (
                  <Fragment key={i_pp}>
                    <div style={{ textAlign: "center" }}>{pp.court}</div>
                  </Fragment>
                ))}
                <div style={{ textAlign: "center" }}>{vm.L.n48}</div>
              </div>
              {liste(vm.planLignes).map((pl, i_pl) => (
                <Fragment key={i_pl}>
                  <div style={sx({ display: "grid", gridTemplateColumns: "minmax(150px,1fr) 62px 62px 62px 62px 62px 74px", gap: "0 10px", padding: "10px 20px", borderBottom: "1px solid rgba(255,255,255,0.05)", alignItems: "center", background: `${pl.fond ?? ""}` })}>
                    <div style={{ fontSize: "13px", fontWeight: "600", lineHeight: "1.3", minWidth: "0" }}>{pl.nom}</div>
                    {liste(pl.cellules).map((pc, i_pc) => (
                      <Fragment key={i_pc}>
                        <input className="pl-fo" type="text" inputMode="decimal" maxLength={6} value={pc.valeur ?? ""} onChange={pc.taper} onBlur={pc.valider} onKeyDown={pc.touche} readOnly={pc.lecture} title={pc.titre} style={{ width: "100%", boxSizing: "border-box", padding: "7px 4px", textAlign: "center", background: "#0D0719", border: "1px solid rgba(255,255,255,0.12)", color: "#FFFFFF", fontFamily: "var(--font-plex-mono), monospace", fontSize: "12px", outline: "none" }} />
                      </Fragment>
                    ))}
                    <div style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "13px", fontWeight: "800", textAlign: "center", color: `${pl.couleur ?? ""}` })}>
                      {pl.total}
                    </div>
                  </div>
                </Fragment>
              ))}
              <div style={{ display: "grid", gridTemplateColumns: "minmax(150px,1fr) 62px 62px 62px 62px 62px 74px", gap: "0 10px", padding: "13px 20px", background: "rgba(0,217,255,0.05)", alignItems: "center" }}>
                <div style={{ fontSize: "11px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase", color: "rgba(255,255,255,0.7)" }}>
                  {vm.L.n49}
                </div>
                {liste(vm.planColonnes).map((pk, i_pk) => (
                  <Fragment key={i_pk}>
                    <div style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", fontWeight: "600", textAlign: "center", color: `${pk.couleur ?? ""}` })}>
                      {pk.etp}
                    </div>
                  </Fragment>
                ))}
                <div />
              </div>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            {vm.explications ? (
              <div style={{ fontSize: "12.5px", lineHeight: "1.6", color: "rgba(255,255,255,0.66)", maxWidth: "820px" }}>{vm.L.n50}</div>
            ) : null}
            {vm.sources ? (
              <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", lineHeight: "1.45", color: "rgba(0,217,255,0.75)" }}>
                {"charge d'une ressource = somme de ses affectations de la semaine · charge d'un projet = somme des affectations ÷ 100 en ETP · capacité déclarée "}{vm.capacite}{" ETP"}
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </>
  );
}
