// Généré par outils/convertir-maquette.mjs depuis la maquette « PMO Lab App v7 » — section « PARAMÉTRAGE ».
// Pour changer l'écran : modifier la maquette puis relancer la conversion (voir CLAUDE.md).

import { Fragment } from "react";
import { type Vals, clavier, liste, sx } from "../outils";

export default function EcranParametrage({ vm }: { vm: Vals }) {
  return (
    <>
      {vm.voirParam ? (
        <div style={{ padding: "24px 26px 40px", display: "flex", flexDirection: "column", gap: "26px", animation: "app-in .35s cubic-bezier(.4,0,.2,1) both" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <div style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "#00D9FF" }}>{vm.L.n176}</div>
            <div style={{ border: "1px solid rgba(255,255,255,0.14)", background: "#100A20", padding: "20px 22px", fontSize: "13px", lineHeight: "1.7", color: "rgba(255,255,255,0.76)" }}>
              {vm.L.n177}
              <strong style={{ color: "#FFFFFF", fontWeight: "700" }}>{vm.L.n178}</strong>
              {vm.L.n179}
              <strong style={{ color: "#FFFFFF", fontWeight: "700" }}>{vm.L.n180}</strong>
              {vm.L.n181}
              <span onClick={vm.allerStrategie} role="button" tabIndex={vm.allerStrategie ? 0 : -1} aria-disabled={vm.allerStrategie ? undefined : true} onKeyDown={clavier} style={{ color: "#00D9FF", cursor: "pointer", fontWeight: "700" }}>
                {vm.L.n182}
              </span>
              {vm.L.n183}
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <div style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "#00D9FF" }}>{vm.L.n184}</div>
            {vm.explications ? (
              <div style={{ fontSize: "13px", lineHeight: "1.65", color: "rgba(255,255,255,0.76)", maxWidth: "740px" }}>
                {vm.L.n185}
                <strong style={{ color: "#FFFFFF", fontWeight: "700" }}>{vm.L.n186}</strong>
                {vm.L.n187}
              </div>
            ) : null}
            <div style={{ border: "1px solid rgba(255,255,255,0.10)", background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)", overflowX: "auto" }}>
              <div style={{ minWidth: "1000px" }}>
                <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) repeat(11, 66px)", gap: "0 8px", padding: "12px 20px", borderBottom: "1px solid rgba(255,255,255,0.1)", background: "#0D0719", fontSize: "9px", fontWeight: "700", letterSpacing: "0.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)", whiteSpace: "nowrap", position: "sticky", top: "0", zIndex: "2" }}>
                  <div>{vm.L.n188}</div>
                  {liste(vm.permissions).map((pm, i_pm) => (
                    <Fragment key={i_pm}>
                      <div style={{ textAlign: "center", whiteSpace: "normal", lineHeight: "1.35" }}>{pm}</div>
                    </Fragment>
                  ))}
                </div>
                {liste(vm.rolesMatrice).map((rm, i_rm) => (
                  <Fragment key={i_rm}>
                    <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) repeat(11, 66px)", gap: "0 8px", padding: "13px 20px", borderBottom: "1px solid rgba(255,255,255,0.05)", alignItems: "center" }}>
                      <div style={{ minWidth: "0" }}>
                        <div style={{ display: "flex", alignItems: "baseline", gap: "10px" }}>
                          <span style={{ fontSize: "13.5px", fontWeight: "700" }}>{rm.nom}</span>
                          <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", color: "rgba(0,217,255,0.75)" }}>
                            {rm.nb}
                          </span>
                        </div>
                        <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.55)", marginTop: "3px" }}>{rm.qui}</div>
                      </div>
                      {liste(rm.cases).map((cs, i_cs) => (
                        <Fragment key={i_cs}>
                          <div style={{ display: "flex", justifyContent: "center" }}>
                            <span onClick={cs.basculer} role="button" tabIndex={cs.basculer ? 0 : -1} aria-disabled={cs.basculer ? undefined : true} onKeyDown={clavier} style={sx({ width: "22px", height: "22px", background: `${cs.fond ?? ""}`, border: `1px solid ${cs.bord ?? ""}`, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px", fontWeight: "800", color: `${cs.couleur ?? ""}` })}>
                              {cs.marque}
                            </span>
                          </div>
                        </Fragment>
                      ))}
                    </div>
                  </Fragment>
                ))}
              </div>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <div style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "#00D9FF" }}>
              {vm.L.cra29}
            </div>
            {vm.explications ? (
              <div style={{ fontSize: "13px", lineHeight: "1.65", color: "rgba(255,255,255,0.76)", maxWidth: "760px" }}>{vm.L.cra30}</div>
            ) : null}
            <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", color: "#F59E0B" }}>{vm.resumeAttributions}</div>
            <div style={{ border: "1px solid rgba(255,255,255,0.10)", background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)", overflowX: "auto" }}>
              <div style={{ minWidth: "640px" }}>
                <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 168px 132px 168px", gap: "0 14px", padding: "12px 20px", borderBottom: "1px solid rgba(255,255,255,0.1)", background: "#0D0719", fontSize: "10px", fontWeight: "700", letterSpacing: "0.8px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)", whiteSpace: "nowrap" }}>
                  <div>{vm.L.n62}</div>
                  <div>{vm.L.cra31}</div>
                  <div style={{ textAlign: "right" }}>{vm.L.cra26}</div>
                  <div style={{ textAlign: "right" }}>{vm.L.cra32}</div>
                </div>
                {liste(vm.attributions).map((at, i_at) => (
                  <Fragment key={i_at}>
                    <div className="pl-h12" onClick={at.ouvrir} role="button" tabIndex={at.ouvrir ? 0 : -1} aria-disabled={at.ouvrir ? undefined : true} onKeyDown={clavier} style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 168px 132px 168px", gap: "0 14px", padding: "12px 20px", borderBottom: "1px solid rgba(255,255,255,0.05)", alignItems: "center", cursor: "pointer" }}>
                      <div style={{ fontSize: "12.5px", fontWeight: "600", minWidth: "0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                        {at.nom}
                      </div>
                      <div style={{ display: "flex", alignItems: "baseline", gap: "8px", minWidth: "0" }}>
                        <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.75)" }}>{at.cp}</span>
                        <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", color: "#00D9FF" }}>{at.moi}</span>
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: "4px", alignItems: "flex-end" }}>
                        <span style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11.5px", color: `${at.couleur ?? ""}` })}>
                          {at.pct}
                        </span>
                        <span style={{ width: "100%", height: "3px", background: "rgba(255,255,255,0.09)" }}>
                          <span style={sx({ display: "block", height: "3px", width: `${at.barre ?? ""}`, background: `${at.couleur ?? ""}` })} />
                        </span>
                      </div>
                      <div style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", textAlign: "right", color: `${at.challCouleur ?? ""}` })}>
                        {at.chall}
                      </div>
                    </div>
                  </Fragment>
                ))}
              </div>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <div style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "#00D9FF" }}>{vm.L.n189}</div>
            <div style={{ border: "1px solid rgba(255,255,255,0.10)", background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)", overflowX: "auto" }}>
              <div style={{ minWidth: "910px" }}>
                <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 148px 168px 100px 104px", gap: "0 12px", padding: "12px 20px", borderBottom: "1px solid rgba(255,255,255,0.1)", background: "#0D0719", fontSize: "10px", fontWeight: "700", letterSpacing: "0.8px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)", whiteSpace: "nowrap", position: "sticky", top: "0", zIndex: "2" }}>
                  <div>{vm.L.n190}</div>
                  <div>{vm.L.n188}</div>
                  <div>{vm.L.n191}</div>
                  <div>{vm.L.n192}</div>
                  <div style={{ textAlign: "right" }}>{vm.L.n23}</div>
                </div>
                {liste(vm.utilisateurs).map((us, i_us) => (
                  <Fragment key={i_us}>
                    <div style={sx({ display: "grid", gridTemplateColumns: "minmax(0,1fr) 148px 168px 100px 104px", gap: "0 12px", padding: "12px 20px", borderBottom: "1px solid rgba(255,255,255,0.05)", alignItems: "center", opacity: `${us.opacite ?? ""}` })}>
                      <div style={{ minWidth: "0" }}>
                        <div style={{ fontSize: "13.5px", fontWeight: "600", lineHeight: "1.3" }}>{us.nom}</div>
                        <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", color: "#F59E0B", marginTop: "3px" }}>
                          {us.alerte}
                        </div>
                      </div>
                      <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.72)" }}>{us.role}</div>
                      <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.66)", minWidth: "0" }}>{us.perimetre}</div>
                      <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", color: "rgba(255,255,255,0.6)" }}>{us.vu}</div>
                      <div style={{ textAlign: "right" }}>
                        <span style={sx({ display: "inline-block", padding: "4px 9px", fontSize: "10px", fontWeight: "700", letterSpacing: "0.5px", textTransform: "uppercase", whiteSpace: "nowrap", color: `${us.couleur ?? ""}`, border: `1px solid ${us.couleur ?? ""}` })}>
                          {us.etat}
                        </span>
                      </div>
                    </div>
                  </Fragment>
                ))}
              </div>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px,1fr))", gap: "2px", background: "#1A1230" }}>
            <div style={{ padding: "24px", background: "#100A20", display: "flex", flexDirection: "column", gap: "14px" }}>
              <div style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "#00D9FF" }}>
                {vm.L.n193}
              </div>
              <div style={sx({ fontSize: "15px", fontWeight: "700", color: `${vm.couleurDelegation ?? ""}` })}>{vm.etatDelegation}</div>
              {vm.explications ? (
                <div style={{ fontSize: "13px", lineHeight: "1.65", color: "rgba(255,255,255,0.76)" }}>{vm.L.n194}</div>
              ) : null}
              <span className="pl-h8" onClick={vm.basculerDelegation} role="button" tabIndex={vm.basculerDelegation ? 0 : -1} aria-disabled={vm.basculerDelegation ? undefined : true} onKeyDown={clavier} style={{ alignSelf: "flex-start", padding: "11px 18px", border: "1px solid rgba(0,217,255,0.5)", fontSize: "11.5px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase", cursor: "pointer", whiteSpace: "nowrap" }}>
                {vm.libelleDelegation}
              </span>
            </div>
            <div style={{ padding: "24px", background: "#100A20", display: "flex", flexDirection: "column", gap: "14px" }}>
              <div style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "#00D9FF" }}>
                {vm.L.n195}
              </div>
              {liste(vm.audit).map((au, i_au) => (
                <Fragment key={i_au}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "3px", padding: "9px 0", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                    <div style={{ fontSize: "12.5px", lineHeight: "1.5", color: "rgba(255,255,255,0.84)" }}>{au.quoi}</div>
                    <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", color: "rgba(255,255,255,0.55)" }}>
                      {au.quand}{" · "}{au.qui}
                    </div>
                  </div>
                </Fragment>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
