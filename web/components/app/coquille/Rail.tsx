// Généré par outils/convertir-maquette.mjs depuis la maquette « PMO Lab App v7 » — section « RAIL ».
// Pour changer l'écran : modifier la maquette puis relancer la conversion (voir CLAUDE.md).

import { Fragment } from "react";
import { type Vals, clavier, liste, sx } from "../outils";

export default function Rail({ vm }: { vm: Vals }) {
  return (
    <>
      {vm.railLarge ? (
        <div style={{ background: "#0A0416", borderRight: "1px solid rgba(0,217,255,0.14)", display: "flex", flexDirection: "column", padding: "20px 0" }}>
          <div onClick={vm.allerAccueil} title={vm.etatLogo} role="button" tabIndex={vm.allerAccueil ? 0 : -1} aria-disabled={vm.allerAccueil ? undefined : true} onKeyDown={clavier} style={{ padding: "0 18px 20px", display: "flex", flexDirection: "column", gap: "9px", cursor: "pointer" }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: "9px" }}>
              <span style={sx({ fontSize: "19px", fontWeight: "800", letterSpacing: "1px", textShadow: `${vm.lueurLogo ?? ""}` })}>{vm.L.n1}</span>
              <span style={{ fontSize: "19px", fontWeight: "300", letterSpacing: "6px", marginRight: "-6px" }}>{vm.L.n2}</span>
            </div>
            {vm.identiteFaite ? (
              <div style={{ display: "flex", alignItems: "center", gap: "8px", paddingTop: "2px" }}>
                <span style={sx({ display: "flex", alignItems: "center", justifyContent: "center", width: "20px", height: "20px", flex: "none", background: `${vm.clientAccent ?? ""}`, color: "#FFFFFF", fontSize: "9px", fontWeight: "800" })}>
                  {vm.clientMono}
                </span>
                <span style={{ fontSize: "11px", color: "rgba(255,255,255,0.62)", minWidth: "0" }}>{vm.clientNom}</span>
              </div>
            ) : null}
            <div style={sx({ display: "flex", gap: "1px", width: "104px", height: "3px", boxShadow: `${vm.poulsLueur ?? ""}`, animation: `${vm.poulsAnim ?? ""}` })}>
              {liste(vm.pouls).map((po, i_po) => (
                <Fragment key={i_po}>
                  <span title={po.titre} style={sx({ width: `${po.largeur ?? ""}`, background: `${po.couleur ?? ""}`, opacity: `${po.opacite ?? ""}` })} />
                </Fragment>
              ))}
            </div>
            <div style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9px", letterSpacing: "1.2px", textTransform: "uppercase", color: `${vm.poulsCouleur ?? ""}` })}>
              {vm.etatLogo}
            </div>
          </div>
          {liste(vm.menu).map((g, i_g) => (
            <Fragment key={i_g}>
              <div style={{ margin: "16px 18px 8px", paddingTop: "12px", borderTop: "1px solid rgba(255,255,255,0.07)", fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", letterSpacing: "2px", textTransform: "uppercase", color: "rgba(255,255,255,0.45)" }}>
                {g.titre}
              </div>
              {liste(g.items).map((it, i_it) => (
                <Fragment key={i_it}>
                  <div className="pl-h0" onClick={it.aller} role="button" tabIndex={it.aller ? 0 : -1} aria-disabled={it.aller ? undefined : true} onKeyDown={clavier} style={sx({ padding: "10px 18px", fontSize: "13px", fontWeight: `${it.poids ?? ""}`, color: `${it.couleur ?? ""}`, background: `${it.fond ?? ""}`, borderLeft: `3px solid ${it.filet ?? ""}`, boxShadow: `${it.ombre ?? ""}`, cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", transition: "color .15s linear, background .15s linear" })}>
                    <span>{it.nom}</span>
                    <span style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", color: `${it.badgeCouleur ?? ""}` })}>
                      {it.badge}
                    </span>
                  </div>
                </Fragment>
              ))}
            </Fragment>
          ))}
          <div style={{ marginTop: "auto", paddingTop: "14px", borderTop: "1px solid rgba(255,255,255,0.07)" }}>
            {vm.reglagesVisibles ? (
              <div style={{ padding: "0 18px 6px", fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.42)" }}>
                {vm.L.n3}
              </div>
            ) : null}
            {liste(vm.menuBas).map((mb, i_mb) => (
              <Fragment key={i_mb}>
                <div className="pl-h1" onClick={mb.aller} role="button" tabIndex={mb.aller ? 0 : -1} aria-disabled={mb.aller ? undefined : true} onKeyDown={clavier} style={sx({ padding: "9px 18px", fontSize: "12.5px", fontWeight: `${mb.poids ?? ""}`, color: `${mb.couleur ?? ""}`, background: `${mb.fond ?? ""}`, borderLeft: `3px solid ${mb.filet ?? ""}`, cursor: "pointer" })}>
                  {mb.nom}
                </div>
              </Fragment>
            ))}
          </div>
          <div style={{ padding: "16px 18px 0", borderTop: "1px solid rgba(255,255,255,0.07)", marginTop: "14px", display: "flex", alignItems: "center", gap: "11px" }}>
            <div style={{ width: "32px", height: "32px", background: "#6B46C1", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px", fontWeight: "800", flex: "none" }}>
              {vm.initialesMoi}
            </div>
            <div style={{ minWidth: "0" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {vm.nomMoiAffiche}
              </div>
              <div style={sx({ fontSize: "10.5px", color: `${vm.roleCouleur ?? ""}` })}>{vm.roleAffiche}</div>
            </div>
          </div>
        </div>
      ) : null}
      {vm.railCompact ? (
        <div style={{ background: "#0A0416", borderBottom: "1px solid rgba(0,217,255,0.14)", display: "flex", alignItems: "center", gap: "14px", padding: "11px 14px", overflowX: "auto", scrollbarWidth: "thin", scrollSnapType: "x proximity", "WebkitOverflowScrolling": "touch", maskImage: "linear-gradient(90deg,#000 0,#000 calc(100% - 36px),transparent 100%)", "WebkitMaskImage": "linear-gradient(90deg,#000 0,#000 calc(100% - 36px),transparent 100%)" }}>
          <div onClick={vm.allerAccueil} title={vm.etatLogo} role="button" tabIndex={vm.allerAccueil ? 0 : -1} aria-disabled={vm.allerAccueil ? undefined : true} onKeyDown={clavier} style={{ display: "flex", flexDirection: "column", gap: "5px", flex: "none", cursor: "pointer" }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: "7px" }}>
              <span style={sx({ fontSize: "15px", fontWeight: "800", letterSpacing: "1px", textShadow: `${vm.lueurLogo ?? ""}` })}>{vm.L.n1}</span>
              <span style={{ fontSize: "15px", fontWeight: "300", letterSpacing: "5px", marginRight: "-5px" }}>{vm.L.n2}</span>
            </div>
            <div style={sx({ display: "flex", gap: "1px", width: "74px", height: "2px", boxShadow: `${vm.poulsLueur ?? ""}`, animation: `${vm.poulsAnim ?? ""}` })}>
              {liste(vm.pouls).map((po, i_po) => (
                <Fragment key={i_po}>
                  <span style={sx({ width: `${po.largeur ?? ""}`, background: `${po.couleur ?? ""}`, opacity: `${po.opacite ?? ""}` })} />
                </Fragment>
              ))}
            </div>
          </div>
          <div style={{ display: "flex", gap: "6px", flex: "none" }}>
            {liste(vm.menu).map((g, i_g) => (
              <Fragment key={i_g}>
                {liste(g.items).map((it, i_it) => (
                  <Fragment key={i_it}>
                    <span onClick={it.aller} data-nav-actif={it.actif} role="button" tabIndex={it.aller ? 0 : -1} aria-disabled={it.aller ? undefined : true} onKeyDown={clavier} style={sx({ padding: "10px 12px", border: `1px solid ${it.filet ?? ""}`, background: `${it.fond ?? ""}`, fontSize: "12px", fontWeight: `${it.poids ?? ""}`, color: `${it.couleur ?? ""}`, cursor: "pointer", whiteSpace: "nowrap", flex: "none", scrollSnapAlign: "start" })}>
                      {it.nom}
                    </span>
                  </Fragment>
                ))}
              </Fragment>
            ))}
            <span style={{ width: "1px", alignSelf: "stretch", background: "rgba(255,255,255,0.12)", flex: "none" }} />
            {liste(vm.menuBas).map((mb, i_mb) => (
              <Fragment key={i_mb}>
                <span onClick={mb.aller} role="button" tabIndex={mb.aller ? 0 : -1} aria-disabled={mb.aller ? undefined : true} onKeyDown={clavier} style={sx({ padding: "10px 12px", border: `1px solid ${mb.filet ?? ""}`, background: `${mb.fond ?? ""}`, fontSize: "12px", fontWeight: `${mb.poids ?? ""}`, color: `${mb.couleur ?? ""}`, cursor: "pointer", whiteSpace: "nowrap", flex: "none", scrollSnapAlign: "start" })}>
                  {mb.nom}
                </span>
              </Fragment>
            ))}
            <span style={{ width: "28px", flex: "none" }} />
          </div>
        </div>
      ) : null}
    </>
  );
}
