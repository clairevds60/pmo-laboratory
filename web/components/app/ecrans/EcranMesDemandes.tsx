// Généré par outils/convertir-maquette.mjs depuis la maquette « PMO Lab App v7 » — section « MES DEMANDES ».
// Pour changer l'écran : modifier la maquette puis relancer la conversion (voir CLAUDE.md).

import { Fragment } from "react";
import { type Vals, clavier, liste, sx } from "../outils";

export default function EcranMesDemandes({ vm }: { vm: Vals }) {
  return (
    <>
      {vm.voirMesDemandes ? (
        <div style={{ padding: "26px 26px 40px", display: "flex", flexDirection: "column", gap: "20px", animation: "app-in .35s cubic-bezier(.4,0,.2,1) both" }}>
          <div style={{ display: "flex", gap: "18px", flexWrap: "wrap", alignItems: "baseline", justifyContent: "space-between" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "7px", maxWidth: "700px" }}>
              <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", letterSpacing: "2px", textTransform: "uppercase", color: "#00D9FF" }}>
                {vm.L.dp9}
              </div>
              <div style={{ fontSize: "22px", fontWeight: "800", letterSpacing: "-0.02em" }}>{vm.L.dp10}</div>
            </div>
            <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11.5px", color: "rgba(255,255,255,0.6)" }}>
              {vm.compteurMesDemandes}
            </div>
          </div>
          {vm.aucuneDemande ? (
            <div style={{ border: "1px dashed rgba(255,255,255,0.2)", padding: "40px 26px", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "12px" }}>
              <div style={{ fontSize: "15px", fontWeight: "700" }}>{vm.L.dp11}</div>
              {vm.explications ? (
                <div style={{ fontSize: "13px", lineHeight: "1.6", color: "rgba(255,255,255,0.68)", maxWidth: "560px" }}>{vm.L.dp12}</div>
              ) : null}
            </div>
          ) : null}
          <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
            {liste(vm.mesDemandes).map((md, i_md) => (
              <Fragment key={i_md}>
                <div className="pl-h17" onClick={md.ouvrir} role="button" tabIndex={md.ouvrir ? 0 : -1} aria-disabled={md.ouvrir ? undefined : true} onKeyDown={clavier} style={sx({ display: "grid", gridTemplateColumns: `${vm.mesDemandesColonnes ?? ""}`, gap: "16px", alignItems: "center", padding: "16px 20px", background: "#100A20", border: "1px solid rgba(255,255,255,0.1)", cursor: "pointer" })}>
                  <div style={{ minWidth: "0" }}>
                    <div style={{ fontSize: "13.5px", fontWeight: "700", lineHeight: "1.3", overflowWrap: "anywhere" }}>{md.nom}</div>
                    <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", color: "rgba(255,255,255,0.5)", marginTop: "3px" }}>
                      {md.date}
                    </div>
                    {md.motifVisible ? (
                      <div style={sx({ fontSize: "12px", lineHeight: "1.5", color: "rgba(255,255,255,0.78)", marginTop: "6px", borderLeft: `2px solid ${md.etatCouleur ?? ""}`, paddingLeft: "10px" })}>
                        {md.motif}
                      </div>
                    ) : null}
                  </div>
                  <div style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11.5px", color: `${md.gateCouleur ?? ""}` })}>
                    {md.gate}
                  </div>
                  <div style={sx({ fontSize: "12px", lineHeight: "1.45", color: `${md.etatCouleur ?? ""}` })}>{md.etat}</div>
                  <div style={sx({ textAlign: `${vm.mesDemandesAlign ?? ""}` })}>
                    <span onClick={md.agir} role="button" tabIndex={md.agir ? 0 : -1} aria-disabled={md.agir ? undefined : true} onKeyDown={clavier} style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", letterSpacing: "1px", textTransform: "uppercase", color: `${md.actionCouleur ?? ""}`, cursor: "pointer", whiteSpace: "nowrap", borderBottom: "1px dotted currentColor" })}>
                      {md.actionNom}
                    </span>
                  </div>
                </div>
              </Fragment>
            ))}
          </div>
        </div>
      ) : null}
    </>
  );
}
