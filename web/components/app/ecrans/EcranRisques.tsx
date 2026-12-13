// Généré par outils/convertir-maquette.mjs depuis la maquette « PMO Lab App v7 » — section « RISQUES ».
// Pour changer l'écran : modifier la maquette puis relancer la conversion (voir CLAUDE.md).

import { Fragment } from "react";
import { type Vals, clavier, liste, sx } from "../outils";

export default function EcranRisques({ vm }: { vm: Vals }) {
  return (
    <>
      {vm.voirRisques ? (
        <div style={{ padding: "24px 26px 40px", display: "flex", flexDirection: "column", gap: "20px", animation: "app-in .35s cubic-bezier(.4,0,.2,1) both" }}>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", gap: "9px", flexWrap: "wrap" }}>
              {liste(vm.filtresRisque).map((fr, i_fr) => (
                <Fragment key={i_fr}>
                  <span onClick={fr.choisir} role="button" tabIndex={fr.choisir ? 0 : -1} aria-disabled={fr.choisir ? undefined : true} onKeyDown={clavier} style={sx({ padding: "9px 14px", border: `1px solid ${fr.bord ?? ""}`, background: `${fr.fond ?? ""}`, fontSize: "12px", fontWeight: `${fr.poids ?? ""}`, color: "#FFFFFF", cursor: "pointer", whiteSpace: "nowrap" })}>
                    {fr.nom}
                  </span>
                </Fragment>
              ))}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px", alignItems: "flex-end" }}>
              <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11.5px", color: "rgba(255,255,255,0.6)" }}>
                {vm.compteurRisques}
              </div>
              {vm.sources ? (
                <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", color: "rgba(0,217,255,0.75)", textAlign: "right" }}>
                  {vm.L.n51}
                </div>
              ) : null}
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px,1fr))", gap: "2px", background: "#1A1230" }}>
            {liste(vm.expoKpis).map((ek, i_ek) => (
              <Fragment key={i_ek}>
                <div style={{ padding: "20px", background: "#100A20", display: "flex", flexDirection: "column", gap: "7px" }}>
                  <div style={sx({ fontSize: "25px", fontWeight: "800", lineHeight: "1", fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum','ss01'", letterSpacing: "-0.02em", color: `${ek.couleur ?? ""}` })}>
                    {ek.valeur}
                  </div>
                  <div style={{ fontSize: "10.5px", letterSpacing: "1.4px", textTransform: "uppercase", color: "rgba(255,255,255,0.62)" }}>
                    {ek.libelle}
                  </div>
                  {vm.sources ? (
                    <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", lineHeight: "1.45", color: "rgba(0,217,255,0.75)" }}>
                      {ek.source}
                    </div>
                  ) : null}
                </div>
              </Fragment>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(430px,1fr))", gap: "16px", alignItems: "start" }}>
            <div style={{ border: "1px solid rgba(255,255,255,0.10)", background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)", padding: "22px" }}>
              <div style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.62)", marginBottom: "18px" }}>
                {vm.L.n52}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "26px repeat(5, 52px)", gap: "6px", justifyContent: "start" }}>
                {liste(vm.matriceRisques).map((mr, i_mr) => (
                  <Fragment key={i_mr}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", color: "rgba(255,255,255,0.5)" }}>
                      {mr.prob}
                    </div>
                    {liste(mr.cases).map((cl, i_cl) => (
                      <Fragment key={i_cl}>
                        <div title={cl.titre} style={sx({ aspectRatio: "1", background: `${cl.fond ?? ""}`, border: `1px solid ${cl.bord ?? ""}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px", fontWeight: "800", color: `${cl.texte ?? ""}` })}>
                          {cl.nb}
                        </div>
                      </Fragment>
                    ))}
                  </Fragment>
                ))}
                <div />
                <div style={{ textAlign: "center", fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", color: "rgba(255,255,255,0.5)" }}>
                  1
                </div>
                <div style={{ textAlign: "center", fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", color: "rgba(255,255,255,0.5)" }}>
                  2
                </div>
                <div style={{ textAlign: "center", fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", color: "rgba(255,255,255,0.5)" }}>
                  3
                </div>
                <div style={{ textAlign: "center", fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", color: "rgba(255,255,255,0.5)" }}>
                  4
                </div>
                <div style={{ textAlign: "center", fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", color: "rgba(255,255,255,0.5)" }}>
                  5
                </div>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", maxWidth: "326px", marginTop: "12px", fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", color: "rgba(255,255,255,0.5)" }}>
                <span>{vm.L.n53}</span>
                <span>{vm.L.n54}</span>
              </div>
            </div>
            <div style={{ border: "1px solid rgba(255,255,255,0.10)", background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)", padding: "22px" }}>
              <div style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.62)", marginBottom: "16px" }}>
                {vm.L.n55}
              </div>
              {liste(vm.risquesCotes).map((rc, i_rc) => (
                <Fragment key={i_rc}>
                  <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 30px 24px 30px 76px", gap: "10px", alignItems: "center", padding: "10px 0", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                    <div style={{ minWidth: "0" }}>
                      <div style={{ fontSize: "12.5px", fontWeight: "600", lineHeight: "1.3" }}>{rc.nom}</div>
                      <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", color: "rgba(255,255,255,0.55)", marginTop: "3px" }}>
                        {rc.cotation}{" · "}{rc.gain}{" · exposition "}{rc.expo}
                      </div>
                      <div style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", marginTop: "3px", color: `${rc.ratioCouleur ?? ""}` })}>
                        {"mitigation "}{rc.coutMitig}{" · retour "}{rc.ratio}{" — "}{rc.verdictMitig}
                      </div>
                    </div>
                    <div style={sx({ height: "22px", display: "flex", alignItems: "center", justifyContent: "center", background: `${rc.avantCouleur ?? ""}`, fontSize: "11px", fontWeight: "800", color: `${rc.avantEncre ?? ""}` })}>
                      {rc.avant}
                    </div>
                    <div style={{ textAlign: "center", color: "#00D9FF", fontSize: "12px" }}>→</div>
                    <div style={sx({ height: "22px", display: "flex", alignItems: "center", justifyContent: "center", background: `${rc.apresCouleur ?? ""}`, fontSize: "11px", fontWeight: "800", color: `${rc.apresEncre ?? ""}` })}>
                      {rc.apres}
                    </div>
                    <div style={{ fontSize: "10.5px", lineHeight: "1.35", color: "rgba(255,255,255,0.6)", textAlign: "right" }}>{rc.owner}</div>
                  </div>
                </Fragment>
              ))}
              {vm.ye1CotesVide ? (
                <div data-ye1="risques-cotes-vide" style={{ fontSize: "13px", lineHeight: "1.6", color: "rgba(255,255,255,0.7)", minWidth: "0" }}>
                  {vm.ye1CotesVideTexte}
                </div>
              ) : null}
            </div>
          </div>
          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "#00D9FF" }}>{vm.L.n56}</div>
            <div style={sx({ fontSize: "13px", color: `${vm.alerteMitigCouleur ?? ""}` })}>{vm.alerteMitigation}</div>
          </div>
          <div style={{ border: "1px solid rgba(255,255,255,0.10)", background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)", overflowX: "auto" }}>
            <div style={{ minWidth: "920px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 200px 132px 76px 100px", gap: "0 12px", padding: "12px 20px", borderBottom: "1px solid rgba(255,255,255,0.1)", background: "#0D0719", fontSize: "10px", fontWeight: "700", letterSpacing: "0.8px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)", whiteSpace: "nowrap", position: "sticky", top: "0", zIndex: "2" }}>
                <div>{vm.L.n57}</div>
                <div>{vm.L.n58}</div>
                <div>{vm.L.n59}</div>
                <div>{vm.L.n60}</div>
                <div style={{ textAlign: "right" }}>{vm.L.n23}</div>
              </div>
              {liste(vm.mitigations).map((mg, i_mg) => (
                <Fragment key={i_mg}>
                  <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 200px 132px 76px 100px", gap: "0 12px", padding: "12px 20px", borderBottom: "1px solid rgba(255,255,255,0.05)", alignItems: "center" }}>
                    <div style={{ fontSize: "13px", fontWeight: "600", lineHeight: "1.35", minWidth: "0" }}>{mg.action}</div>
                    <div style={{ fontSize: "11.5px", color: "rgba(255,255,255,0.66)", minWidth: "0" }}>{mg.risque}</div>
                    <div style={{ fontSize: "11.5px", color: "rgba(255,255,255,0.66)" }}>{mg.owner}</div>
                    <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11.5px", color: "rgba(255,255,255,0.7)" }}>{mg.date}</div>
                    <div style={{ textAlign: "right" }}>
                      <span style={sx({ display: "inline-block", padding: "4px 9px", fontSize: "10px", fontWeight: "700", letterSpacing: "0.5px", textTransform: "uppercase", whiteSpace: "nowrap", color: `${mg.couleur ?? ""}`, border: `1px solid ${mg.couleur ?? ""}` })}>
                        {mg.etat}
                      </span>
                    </div>
                  </div>
                </Fragment>
              ))}
            </div>
            {vm.ye1MitigVide ? (
              <div data-ye1="mitigations-vide" style={{ padding: "28px 20px", fontSize: "13px", lineHeight: "1.6", color: "rgba(255,255,255,0.7)", minWidth: "0", position: "sticky", left: "0" }}>
                {vm.ye1MitigVideTexte}
              </div>
            ) : null}
          </div>
          <div style={{ border: "1px solid rgba(255,255,255,0.10)", background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)", overflowX: "auto" }}>
            <div style={{ minWidth: "920px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 132px 118px 84px 96px 92px", gap: "0 12px", padding: "12px 20px", borderBottom: "1px solid rgba(255,255,255,0.1)", background: "#0D0719", fontSize: "10px", fontWeight: "700", letterSpacing: "0.8px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)", whiteSpace: "nowrap", position: "sticky", top: "0", zIndex: "2" }}>
                <div>{vm.L.n61}</div>
                <div>{vm.L.n62}</div>
                <div>{vm.L.n59}</div>
                <div>{vm.L.n63}</div>
                <div>{vm.L.n64}</div>
                <div style={{ textAlign: "right" }}>{vm.L.n65}</div>
              </div>
              {liste(vm.risques).map((r, i_r) => (
                <Fragment key={i_r}>
                  <div style={sx({ display: "grid", gridTemplateColumns: "minmax(0,1fr) 132px 118px 84px 96px 92px", gap: "0 12px", padding: "12px 20px", borderBottom: "1px solid rgba(255,255,255,0.05)", alignItems: "center", opacity: `${r.opacite ?? ""}` })}>
                    <div style={sx({ fontSize: "13px", fontWeight: "600", lineHeight: "1.3", minWidth: "0", textDecoration: `${r.barre ?? ""}` })}>
                      {r.nom}
                    </div>
                    <div style={{ fontSize: "11.5px", color: "rgba(255,255,255,0.66)", minWidth: "0" }}>{r.projet}</div>
                    <div style={{ fontSize: "11.5px", color: "rgba(255,255,255,0.66)" }}>{r.owner}</div>
                    <div style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11.5px", color: `${r.dateCouleur ?? ""}` })}>
                      {r.echeance}
                    </div>
                    <div>
                      <span style={sx({ display: "inline-block", padding: "4px 9px", fontSize: "10px", fontWeight: "700", letterSpacing: "0.5px", textTransform: "uppercase", whiteSpace: "nowrap", color: `${r.couleur ?? ""}`, border: `1px solid ${r.couleur ?? ""}` })}>
                        {r.niveau}
                      </span>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <span onClick={r.basculer} role="button" tabIndex={r.basculer ? 0 : -1} aria-disabled={r.basculer ? undefined : true} onKeyDown={clavier} style={{ fontSize: "11px", fontWeight: "700", letterSpacing: "0.5px", textTransform: "uppercase", color: "#00D9FF", cursor: "pointer", whiteSpace: "nowrap" }}>
                        {r.action}
                      </span>
                    </div>
                  </div>
                </Fragment>
              ))}
            </div>
            {vm.risquesVide ? (
              <div style={{ padding: "28px 20px", display: "flex", gap: "14px", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", position: "sticky", left: "0" }}>
                <div style={{ fontSize: "13px", lineHeight: "1.6", color: "rgba(255,255,255,0.7)", minWidth: "0" }}>{vm.risquesVideTexte}</div>
                {vm.focusActif ? (
                  <span onClick={vm.retirerFocus} role="button" tabIndex={vm.retirerFocus ? 0 : -1} aria-disabled={vm.retirerFocus ? undefined : true} onKeyDown={clavier} style={{ padding: "9px 14px", border: "1px solid rgba(0,217,255,0.5)", fontSize: "11.5px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase", color: "#FFFFFF", cursor: "pointer", whiteSpace: "nowrap" }}>
                    {vm.L.xpf3}
                  </span>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </>
  );
}
