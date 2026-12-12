// Généré par outils/convertir-maquette.mjs depuis la maquette « PMO Lab App v7 » — section « IMPORT ».
// Pour changer l'écran : modifier la maquette puis relancer la conversion (voir CLAUDE.md).

import { Fragment } from "react";
import { type Vals, clavier, liste, sx } from "../outils";

export default function EcranImport({ vm }: { vm: Vals }) {
  return (
    <>
      {vm.voirImport ? (
        <div style={{ padding: "24px 26px 40px", display: "flex", flexDirection: "column", gap: "24px", animation: "app-in .35s cubic-bezier(.4,0,.2,1) both" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", color: "rgba(0,217,255,0.8)" }}>00</span>
              <span style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)", minWidth: "0" }}>
                {vm.L.i1}
              </span>
              <span style={{ position: "relative", flex: "1", height: "2px", background: "linear-gradient(90deg, rgba(0,217,255,0.55), rgba(0,217,255,0.06) 62%, transparent)" }}>
                <span style={{ position: "absolute", left: "8%", top: "0", width: "16px", height: "1px", background: "#FFFFFF" }} />
              </span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(258px,1fr))", gap: "12px" }}>
              {liste(vm.voies).map((vo, i_vo) => (
                <Fragment key={i_vo}>
                  <div className="pl-hs" onClick={vo.choisir} role="button" tabIndex={vo.choisir ? 0 : -1} aria-disabled={vo.choisir ? undefined : true} onKeyDown={clavier} style={sx({ padding: "20px", background: `${vo.fond ?? ""}`, border: `1px solid ${vo.bord ?? ""}`, boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)", cursor: "pointer", display: "flex", flexDirection: "column", gap: "9px" })}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "12px" }}>
                      <span style={{ fontSize: "14.5px", fontWeight: "800" }}>{vo.titre}</span>
                      <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", color: "#00D9FF", whiteSpace: "nowrap" }}>
                        {vo.duree}
                      </span>
                    </div>
                    <div style={{ fontSize: "12.5px", lineHeight: "1.55", color: "rgba(255,255,255,0.7)" }}>{vo.texte}</div>
                  </div>
                </Fragment>
              ))}
            </div>
            {vm.voirModele ? (
              <div style={{ display: "flex", flexDirection: "column", gap: "16px", animation: "app-in .28s cubic-bezier(.4,0,.2,1) both" }}>
                <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between" }}>
                  {vm.explications ? (
                    <div style={{ fontSize: "13px", lineHeight: "1.6", color: "rgba(255,255,255,0.76)", maxWidth: "620px" }}>{vm.L.i2}</div>
                  ) : null}
                  <span onClick={vm.telecharger} role="button" tabIndex={vm.telecharger ? 0 : -1} aria-disabled={vm.telecharger ? undefined : true} onKeyDown={clavier} style={{ padding: "13px 22px", background: "#00D9FF", color: "#0C0618", fontSize: "12px", fontWeight: "800", letterSpacing: "1px", textTransform: "uppercase", cursor: "pointer", whiteSpace: "nowrap" }}>
                    {vm.L.i3}
                  </span>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px,1fr))", gap: "12px" }}>
                  {liste(vm.niveaux).map((nv, i_nv) => (
                    <Fragment key={i_nv}>
                      <div style={sx({ padding: "16px 18px", background: "#100A20", border: "1px solid rgba(255,255,255,0.10)", borderTop: `2px solid ${nv.couleur ?? ""}`, display: "flex", flexDirection: "column", gap: "7px" })}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "10px" }}>
                          <span style={sx({ fontSize: "13px", fontWeight: "800", color: `${nv.couleur ?? ""}` })}>{nv.nom}</span>
                          <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", color: "rgba(255,255,255,0.6)" }}>
                            {nv.nb}
                          </span>
                        </div>
                        <div style={{ fontSize: "12px", lineHeight: "1.5", color: "rgba(255,255,255,0.78)" }}>{nv.ouvre}</div>
                        <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", color: "rgba(255,255,255,0.45)" }}>
                          {nv.duree}
                        </div>
                      </div>
                    </Fragment>
                  ))}
                </div>
                <div style={{ border: "1px solid rgba(255,255,255,0.10)", background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)", overflowX: "auto" }}>
                  <div style={{ minWidth: "900px" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "190px 92px 108px minmax(0,1fr)", gap: "0 14px", padding: "12px 20px", borderBottom: "1px solid rgba(255,255,255,0.1)", background: "#0D0719", fontSize: "10px", fontWeight: "700", letterSpacing: "0.8px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)" }}>
                      <div>{vm.L.i4}</div>
                      <div>{vm.L.i5}</div>
                      <div>{vm.L.i6}</div>
                      <div>{vm.L.i7}</div>
                    </div>
                    {liste(vm.colonnes).map((co, i_co) => (
                      <Fragment key={i_co}>
                        <div style={sx({ display: "grid", gridTemplateColumns: "190px 92px 108px minmax(0,1fr)", gap: "0 14px", padding: "12px 20px", borderBottom: "1px solid rgba(255,255,255,0.05)", borderLeft: `2px solid ${co.filet ?? ""}`, alignItems: "baseline" })}>
                          <div style={{ fontSize: "12.5px", fontWeight: "600" }}>{co.col}</div>
                          <div style={sx({ fontSize: "10px", fontWeight: "700", letterSpacing: "0.5px", textTransform: "uppercase", color: `${co.couleur ?? ""}` })}>
                            {co.obligatoire}
                          </div>
                          <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", color: "rgba(255,255,255,0.6)" }}>
                            {co.format}
                          </div>
                          <div style={{ minWidth: "0" }}>
                            <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11.5px", color: "#00D9FF" }}>{co.exemple}</div>
                            <div style={{ fontSize: "11.5px", lineHeight: "1.5", color: "rgba(255,255,255,0.6)", marginTop: "3px" }}>{co.regle}</div>
                          </div>
                        </div>
                      </Fragment>
                    ))}
                  </div>
                </div>
              </div>
            ) : null}
            {vm.voirPPM ? (
              <div style={{ display: "flex", flexDirection: "column", gap: "16px", animation: "app-in .28s cubic-bezier(.4,0,.2,1) both" }}>
                {vm.explications ? (
                  <div style={{ fontSize: "13px", lineHeight: "1.6", color: "rgba(255,255,255,0.76)", maxWidth: "780px" }}>{vm.L.i8}</div>
                ) : null}
                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  <div style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "#00D9FF" }}>
                    {vm.L.i20}
                  </div>
                  <div style={{ display: "flex", gap: "9px", flexWrap: "wrap" }}>
                    {liste(vm.outilsPPM).map((so, i_so) => (
                      <Fragment key={i_so}>
                        <span className="pl-ht" onClick={so.choisir} role="button" tabIndex={so.choisir ? 0 : -1} aria-disabled={so.choisir ? undefined : true} onKeyDown={clavier} style={sx({ display: "flex", alignItems: "center", gap: "9px", padding: "10px 15px", border: `1px solid ${so.bord ?? ""}`, background: `${so.fond ?? ""}`, fontSize: "12.5px", fontWeight: `${so.poids ?? ""}`, color: `${so.texte ?? ""}`, cursor: "pointer", whiteSpace: "nowrap", transition: "border-color .15s linear, background .15s linear" })}>
                          <span style={sx({ width: "8px", height: "8px", border: `1px solid ${so.point ?? ""}`, background: `${so.pointFond ?? ""}` })} />
                          {so.nom}
                        </span>
                      </Fragment>
                    ))}
                  </div>
                </div>
                <div style={{ display: "flex", gap: "22px", flexWrap: "wrap", alignItems: "baseline", padding: "14px 18px", background: "#100A20", border: "1px solid rgba(0,217,255,0.28)", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                    <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", letterSpacing: "1.4px", textTransform: "uppercase", color: "rgba(255,255,255,0.45)" }}>
                      {vm.L.i14}
                    </span>
                    <span style={{ fontSize: "14px", fontWeight: "800" }}>{vm.nomPPM}</span>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                    <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", letterSpacing: "1.4px", textTransform: "uppercase", color: "rgba(255,255,255,0.45)" }}>
                      {vm.L.i15}
                    </span>
                    <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "13px", color: "#00D9FF" }}>{vm.dureePPM}</span>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "3px", minWidth: "0", flex: "1" }}>
                    <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", letterSpacing: "1.4px", textTransform: "uppercase", color: "rgba(255,255,255,0.45)" }}>
                      {vm.L.i16}
                    </span>
                    <span style={{ fontSize: "12.5px", color: "rgba(255,255,255,0.78)" }}>{vm.droitsPPM}</span>
                  </div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(330px,1fr))", gap: "12px", alignItems: "start" }}>
                  <div style={{ border: "1px solid rgba(255,255,255,0.10)", background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)", padding: "22px", display: "flex", flexDirection: "column", gap: "14px" }}>
                    <div style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)" }}>
                      {vm.L.i17}
                    </div>
                    {liste(vm.etapesPPM).map((ep, i_ep) => (
                      <Fragment key={i_ep}>
                        <div style={{ display: "grid", gridTemplateColumns: "30px minmax(0,1fr)", gap: "12px", alignItems: "start" }}>
                          <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11.5px", color: "#00D9FF", paddingTop: "1px" }}>
                            {ep.num}
                          </span>
                          <span style={{ fontSize: "13px", lineHeight: "1.6", color: "rgba(255,255,255,0.86)" }}>{ep.texte}</span>
                        </div>
                      </Fragment>
                    ))}
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                    <div style={{ border: "1px solid rgba(255,255,255,0.10)", background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)", padding: "22px", display: "flex", flexDirection: "column", gap: "12px" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "12px" }}>
                        <span style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)" }}>
                          {vm.L.i18}
                        </span>
                        <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11.5px", color: "#00D9FF" }}>{vm.compteurVerifs}</span>
                      </div>
                      {liste(vm.verifs).map((ve, i_ve) => (
                        <Fragment key={i_ve}>
                          <div onClick={ve.basculer} role="button" tabIndex={ve.basculer ? 0 : -1} aria-disabled={ve.basculer ? undefined : true} onKeyDown={clavier} style={{ display: "grid", gridTemplateColumns: "22px minmax(0,1fr)", gap: "12px", alignItems: "start", cursor: "pointer", padding: "3px 0" }}>
                            <span style={sx({ width: "18px", height: "18px", border: `1px solid ${ve.bord ?? ""}`, background: `${ve.fond ?? ""}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontWeight: "800", color: "#FFFFFF" })}>
                              {ve.marque}
                            </span>
                            <span style={sx({ fontSize: "12.5px", lineHeight: "1.5", color: `${ve.couleur ?? ""}` })}>{ve.texte}</span>
                          </div>
                        </Fragment>
                      ))}
                    </div>
                    <div style={{ borderLeft: "3px solid #F59E0B", background: "rgba(245,158,11,0.07)", padding: "18px 20px", display: "flex", flexDirection: "column", gap: "8px" }}>
                      <div style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "#F59E0B" }}>
                        {vm.L.i10}
                      </div>
                      <div style={{ fontSize: "12.5px", lineHeight: "1.6", color: "rgba(255,255,255,0.86)" }}>{vm.piegePPM}</div>
                    </div>
                  </div>
                </div>
                <div style={{ border: "1px solid rgba(255,255,255,0.10)", background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)", padding: "22px", display: "flex", flexDirection: "column", gap: "12px" }}>
                  <div style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)" }}>
                    {vm.L.i9}
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px,1fr))", gap: "0 26px" }}>
                    {liste(vm.correspondances).map((cr, i_cr) => (
                      <Fragment key={i_cr}>
                        <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 22px minmax(0,1fr)", gap: "10px", alignItems: "baseline", padding: "10px 0", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                          <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11.5px", color: "rgba(255,255,255,0.72)" }}>
                            {cr.de}
                          </span>
                          <span style={{ color: "#00D9FF", fontSize: "13px" }}>→</span>
                          <span style={{ fontSize: "12.5px", color: "#FFFFFF" }}>{cr.vers}</span>
                        </div>
                      </Fragment>
                    ))}
                  </div>
                  {vm.explications ? (
                    <div style={{ fontSize: "12px", lineHeight: "1.6", color: "rgba(255,255,255,0.6)" }}>{vm.L.i11}</div>
                  ) : null}
                </div>
                <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", alignItems: "center" }}>
                  <span onClick={vm.allerFichier} role="button" tabIndex={vm.allerFichier ? 0 : -1} aria-disabled={vm.allerFichier ? undefined : true} onKeyDown={clavier} style={sx({ padding: "14px 24px", background: `${vm.fondPPM ?? ""}`, border: "1px solid #00D9FF", color: `${vm.textePPM ?? ""}`, fontSize: "12px", fontWeight: "800", letterSpacing: "1px", textTransform: "uppercase", cursor: "pointer" })}>
                    {vm.libellePPM}
                  </span>
                  <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.55)" }}>{vm.L.i19}</span>
                </div>
              </div>
            ) : null}
            {vm.voirManuel ? (
              <div style={{ border: "1px solid rgba(255,255,255,0.10)", background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)", padding: "24px", display: "flex", flexDirection: "column", gap: "10px", animation: "app-in .28s cubic-bezier(.4,0,.2,1) both" }}>
                <div style={{ fontSize: "14.5px", fontWeight: "800" }}>{vm.L.xjo4}</div>
                {vm.explications ? (
                  <div style={{ fontSize: "13px", lineHeight: "1.65", color: "rgba(255,255,255,0.78)", maxWidth: "760px" }}>{vm.L.xjo5}</div>
                ) : null}
                <span className="pl-h7" onClick={vm.partirDuModele} role="button" tabIndex={vm.partirDuModele ? 0 : -1} aria-disabled={vm.partirDuModele ? undefined : true} onKeyDown={clavier} style={{ alignSelf: "flex-start", marginTop: "4px", padding: "11px 18px", border: "1px solid rgba(0,217,255,0.5)", background: "rgba(0,217,255,0.12)", color: "#00D9FF", fontSize: "11.5px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase", cursor: "pointer" }}>
                  {vm.L.xjo6}
                </span>
              </div>
            ) : null}
          </div>
          {vm.cadreVisible ? (
            <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", color: "rgba(0,217,255,0.8)" }}>01</span>
                <span style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)", minWidth: "0" }}>
                  {vm.L.c1}
                </span>
                <span style={{ flex: "1", height: "1px", background: "linear-gradient(90deg, rgba(0,217,255,0.28), transparent)" }} />
              </div>
              {vm.explications ? (
                <div style={{ fontSize: "13px", lineHeight: "1.65", color: "rgba(255,255,255,0.74)", maxWidth: "880px" }}>{vm.L.c2}</div>
              ) : null}
              <div style={{ border: "1px solid rgba(255,255,255,0.10)", background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)", padding: "22px", display: "flex", flexDirection: "column", gap: "16px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "14px", flexWrap: "wrap" }}>
                  <span style={{ fontSize: "14.5px", fontWeight: "800" }}>{vm.L.c3}</span>
                  <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", color: "rgba(255,255,255,0.5)" }}>{vm.L.c4}</span>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px,1fr))", gap: "12px" }}>
                  {liste(vm.clientsEx).map((cx, i_cx) => (
                    <Fragment key={i_cx}>
                      <div className="pl-hu" onClick={cx.choisir} role="button" tabIndex={cx.choisir ? 0 : -1} aria-disabled={cx.choisir ? undefined : true} onKeyDown={clavier} style={sx({ display: "flex", alignItems: "center", gap: "13px", padding: "14px 16px", border: `1px solid ${cx.bord ?? ""}`, background: `${cx.fond ?? ""}`, cursor: "pointer" })}>
                        <span style={sx({ display: "flex", alignItems: "center", justifyContent: "center", width: "38px", height: "38px", flex: "none", background: `${cx.accent ?? ""}`, color: "#FFFFFF", fontSize: "14px", fontWeight: "800", letterSpacing: "0.5px" })}>
                          {cx.mono}
                        </span>
                        <span style={{ display: "flex", flexDirection: "column", gap: "3px", minWidth: "0" }}>
                          <span style={{ fontSize: "13px", fontWeight: "700", lineHeight: "1.3" }}>{cx.nom}</span>
                          <span style={{ fontSize: "10.5px", color: "rgba(255,255,255,0.5)" }}>{cx.secteur}</span>
                        </span>
                      </div>
                    </Fragment>
                  ))}
                </div>
                {vm.identiteFaite ? (
                  <div style={{ display: "flex", flexDirection: "column", gap: "12px", borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: "16px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "14px", flexWrap: "wrap" }}>
                      <span style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)" }}>
                        {vm.L.c5}
                      </span>
                      <span className="pl-h1" onClick={vm.retirerClient} role="button" tabIndex={vm.retirerClient ? 0 : -1} aria-disabled={vm.retirerClient ? undefined : true} onKeyDown={clavier} style={{ fontSize: "11.5px", color: "rgba(255,255,255,0.5)", cursor: "pointer", textDecoration: "underline" }}>
                        {vm.L.c6}
                      </span>
                    </div>
                    {liste(vm.portees).map((po, i_po) => (
                      <Fragment key={i_po}>
                        <div style={{ display: "grid", gridTemplateColumns: "20px 190px minmax(0,1fr)", gap: "12px", alignItems: "baseline", padding: "7px 0", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
                          <span style={sx({ fontSize: "12px", fontWeight: "800", color: `${po.couleur ?? ""}` })}>{po.marque}</span>
                          <span style={{ fontSize: "12.5px", fontWeight: "600" }}>{po.ou}</span>
                          <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.6)" }}>{po.quoi}</span>
                        </div>
                      </Fragment>
                    ))}
                    {vm.explications ? (
                      <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", lineHeight: "1.6", color: "rgba(255,255,255,0.5)" }}>
                        {vm.L.c7}
                      </div>
                    ) : null}
                  </div>
                ) : null}
              </div>
              <div style={{ border: "1px solid rgba(255,255,255,0.10)", background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)", padding: "22px", display: "flex", flexDirection: "column", gap: "16px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "14px", flexWrap: "wrap" }}>
                  <span style={{ fontSize: "14.5px", fontWeight: "800" }}>{vm.L.c8}</span>
                  <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", color: "rgba(255,255,255,0.5)" }}>{vm.L.c9}</span>
                </div>
                {vm.explications ? (
                  <div style={{ fontSize: "12.5px", lineHeight: "1.6", color: "rgba(255,255,255,0.72)", maxWidth: "820px" }}>{vm.L.c10}</div>
                ) : null}
                {vm.gabaritAbsent ? (
                  <div className="pl-hv" onClick={vm.chargerGabarit} role="button" tabIndex={vm.chargerGabarit ? 0 : -1} aria-disabled={vm.chargerGabarit ? undefined : true} onKeyDown={clavier} style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "12px", padding: "26px", border: "1px dashed rgba(0,217,255,0.45)", background: "rgba(0,217,255,0.04)", cursor: "pointer" }}>
                    <span style={{ fontSize: "13px", fontWeight: "700", color: "#00D9FF" }}>{vm.L.c11}</span>
                  </div>
                ) : null}
                {vm.gabaritLu ? (
                  <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                    <div style={{ display: "flex", gap: "26px", flexWrap: "wrap", alignItems: "flex-start" }}>
                      <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                        <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", letterSpacing: "1.4px", textTransform: "uppercase", color: "rgba(255,255,255,0.45)" }}>
                          {vm.L.c12}
                        </span>
                        <span style={{ fontSize: "12.5px" }}>{vm.gabaritMasques}</span>
                        <span style={{ fontSize: "12.5px", color: "rgba(255,255,255,0.6)" }}>{vm.gabaritFormat}</span>
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                        <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", letterSpacing: "1.4px", textTransform: "uppercase", color: "rgba(255,255,255,0.45)" }}>
                          {vm.L.c13}
                        </span>
                        {liste(vm.gabaritPolices).map((gp, i_gp) => (
                          <Fragment key={i_gp}>
                            <span style={{ fontSize: "12.5px", color: "rgba(255,255,255,0.8)" }}>{gp}</span>
                          </Fragment>
                        ))}
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: "7px" }}>
                        <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", letterSpacing: "1.4px", textTransform: "uppercase", color: "rgba(255,255,255,0.45)" }}>
                          {vm.L.c14}
                        </span>
                        <div style={{ display: "flex", gap: "4px" }}>
                          {liste(vm.gabaritCouleurs).map((gc, i_gc) => (
                            <Fragment key={i_gc}>
                              <span style={sx({ width: "24px", height: "24px", background: `${gc.c ?? ""}`, border: "1px solid rgba(255,255,255,0.16)" })} />
                            </Fragment>
                          ))}
                        </div>
                      </div>
                      <span className="pl-h1" onClick={vm.retirerGabarit} role="button" tabIndex={vm.retirerGabarit ? 0 : -1} aria-disabled={vm.retirerGabarit ? undefined : true} onKeyDown={clavier} style={{ marginLeft: "auto", fontSize: "11.5px", color: "rgba(255,255,255,0.5)", cursor: "pointer", textDecoration: "underline" }}>
                        {vm.L.c6}
                      </span>
                    </div>
                    <div style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
                      <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1fr) 74px", gap: "0 14px", padding: "10px 16px", background: "#0D0719", borderBottom: "1px solid rgba(255,255,255,0.08)", fontSize: "10px", fontWeight: "700", letterSpacing: "0.8px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)" }}>
                        <div>{vm.L.c15}</div>
                        <div>{vm.L.c16}</div>
                        <div style={{ textAlign: "right" }}>{vm.L.c17}</div>
                      </div>
                      {liste(vm.layouts).map((ly, i_ly) => (
                        <Fragment key={i_ly}>
                          <div style={sx({ display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1fr) 74px", gap: "0 14px", padding: "11px 16px", borderTop: `1px solid ${ly.bord ?? ""}`, alignItems: "baseline" })}>
                            <div style={{ fontSize: "12.5px", fontWeight: "600" }}>{ly.nom}</div>
                            <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.62)" }}>{ly.usage}</div>
                            <div style={sx({ fontSize: "10.5px", fontWeight: "700", letterSpacing: "0.5px", textTransform: "uppercase", textAlign: "right", color: `${ly.couleur ?? ""}` })}>
                              {ly.etat}
                            </div>
                          </div>
                        </Fragment>
                      ))}
                    </div>
                    {vm.gabaritManque ? (
                      <div style={{ borderLeft: "3px solid #F59E0B", background: "rgba(245,158,11,0.07)", padding: "16px 18px", fontSize: "12.5px", lineHeight: "1.6", color: "rgba(255,255,255,0.86)" }}>
                        {vm.gabaritManqueTexte}
                      </div>
                    ) : null}
                  </div>
                ) : null}
              </div>
              <div style={{ border: "1px solid rgba(255,255,255,0.10)", background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)", padding: "22px", display: "flex", flexDirection: "column", gap: "16px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "14px", flexWrap: "wrap" }}>
                  <span style={{ fontSize: "14.5px", fontWeight: "800" }}>{vm.L.c18}</span>
                  <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", color: "rgba(255,255,255,0.5)" }}>{vm.L.c19}</span>
                </div>
                {vm.explications ? (
                  <div style={{ fontSize: "12.5px", lineHeight: "1.6", color: "rgba(255,255,255,0.72)", maxWidth: "840px" }}>{vm.L.c20}</div>
                ) : null}
                <div style={{ display: "flex", gap: "9px", flexWrap: "wrap" }}>
                  {liste(vm.formatsMetho).map((fm, i_fm) => (
                    <Fragment key={i_fm}>
                      <span className="pl-ht" onClick={fm.choisir} role="button" tabIndex={fm.choisir ? 0 : -1} aria-disabled={fm.choisir ? undefined : true} onKeyDown={clavier} style={sx({ display: "flex", alignItems: "baseline", gap: "8px", padding: "10px 16px", border: `1px solid ${fm.bord ?? ""}`, background: `${fm.fond ?? ""}`, color: `${fm.texte ?? ""}`, fontSize: "12.5px", fontWeight: "600", cursor: "pointer" })}>
                        {fm.nom}
                        <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", opacity: "0.6" }}>{fm.ext}</span>
                      </span>
                    </Fragment>
                  ))}
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px,1fr))", gap: "14px" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <span style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", letterSpacing: "1.4px", textTransform: "uppercase", color: `${vm.methoCouleur ?? ""}` })}>
                      {vm.methoFiabilite}
                    </span>
                    <span style={{ fontSize: "12.5px", lineHeight: "1.6", color: "rgba(255,255,255,0.82)" }}>{vm.methoLit}</span>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", letterSpacing: "1.4px", textTransform: "uppercase", color: "rgba(255,255,255,0.45)" }}>
                      {vm.L.c21}
                    </span>
                    <span style={{ fontSize: "12.5px", lineHeight: "1.6", color: "rgba(255,255,255,0.68)" }}>{vm.methoSuite}</span>
                  </div>
                </div>
                {vm.methoAbsente ? (
                  <div className="pl-hv" onClick={vm.lireMetho} role="button" tabIndex={vm.lireMetho ? 0 : -1} aria-disabled={vm.lireMetho ? undefined : true} onKeyDown={clavier} style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "24px", border: "1px dashed rgba(0,217,255,0.45)", background: "rgba(0,217,255,0.04)", cursor: "pointer" }}>
                    <span style={{ fontSize: "13px", fontWeight: "700", color: "#00D9FF" }}>{vm.L.c22}</span>
                  </div>
                ) : null}
                {vm.methoLue ? (
                  <div style={{ display: "flex", flexDirection: "column", gap: "18px", borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: "18px" }}>
                    <div style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "#00D9FF" }}>
                      {vm.L.c23}
                    </div>
                    <div style={{ display: "flex", gap: "4px", flexWrap: "wrap" }}>
                      {liste(vm.phasesMetho).map((ph, i_ph) => (
                        <Fragment key={i_ph}>
                          <span style={{ display: "flex", alignItems: "baseline", gap: "7px", padding: "9px 14px", border: "1px solid rgba(0,217,255,0.3)", background: "rgba(0,217,255,0.06)", fontSize: "12.5px", fontWeight: "600" }}>
                            <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", color: "#00D9FF" }}>{ph.num}</span>
                            {ph.nom}
                          </span>
                        </Fragment>
                      ))}
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px,1fr))", gap: "16px", alignItems: "start" }}>
                      <div style={{ display: "flex", flexDirection: "column", gap: "9px" }}>
                        <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", letterSpacing: "1.4px", textTransform: "uppercase", color: "rgba(255,255,255,0.45)" }}>
                          {vm.L.c24}
                        </span>
                        {liste(vm.portesMetho).map((pt, i_pt) => (
                          <Fragment key={i_pt}>
                            <div style={{ display: "flex", flexDirection: "column", gap: "3px", padding: "9px 0", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                              <span style={{ fontSize: "12.5px", fontWeight: "700" }}>{pt.nom}</span>
                              <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", color: "rgba(255,255,255,0.55)" }}>
                                {pt.crit}{" · "}{pt.instance}
                              </span>
                            </div>
                          </Fragment>
                        ))}
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: "9px" }}>
                        <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", letterSpacing: "1.4px", textTransform: "uppercase", color: "rgba(255,255,255,0.45)" }}>
                          {vm.L.c25}
                        </span>
                        {liste(vm.comitesMetho).map((cm, i_cm) => (
                          <Fragment key={i_cm}>
                            <div style={{ display: "flex", flexDirection: "column", gap: "3px", padding: "9px 0", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                              <span style={{ fontSize: "12.5px", fontWeight: "700" }}>{cm.nom}</span>
                              <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", color: "rgba(255,255,255,0.55)" }}>
                                {cm.rythme}{" · "}{cm.tranche}
                              </span>
                              <span style={{ fontSize: "11.5px", color: "rgba(255,255,255,0.5)" }}>{"quorum : "}{cm.quorum}</span>
                            </div>
                          </Fragment>
                        ))}
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: "9px" }}>
                        <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", letterSpacing: "1.4px", textTransform: "uppercase", color: "rgba(255,255,255,0.45)" }}>
                          {vm.L.c26}
                        </span>
                        {liste(vm.livrablesMetho).map((lv, i_lv) => (
                          <Fragment key={i_lv}>
                            <div style={{ display: "flex", justifyContent: "space-between", gap: "10px", alignItems: "baseline", padding: "7px 0", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                              <span style={{ fontSize: "12.5px" }}>{lv.nom}</span>
                              <span style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", whiteSpace: "nowrap", color: `${lv.couleur ?? ""}` })}>
                                {lv.porte}{" · "}{lv.statut}
                              </span>
                            </div>
                          </Fragment>
                        ))}
                      </div>
                    </div>
                    <div style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "#00D9FF" }}>
                      {vm.L.c27}
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px,1fr))", gap: "12px" }}>
                      {liste(vm.impacts).map((im, i_im) => (
                        <Fragment key={i_im}>
                          <div style={{ display: "flex", flexDirection: "column", gap: "5px", borderLeft: "2px solid rgba(0,217,255,0.4)", padding: "2px 0 2px 12px" }}>
                            <span style={{ fontSize: "12.5px", fontWeight: "700" }}>{im.ou}</span>
                            <span style={{ fontSize: "12px", lineHeight: "1.55", color: "rgba(255,255,255,0.66)" }}>{im.quoi}</span>
                          </div>
                        </Fragment>
                      ))}
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "14px", flexWrap: "wrap" }}>
                      <span style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "#00D9FF" }}>
                        {vm.L.c28}
                      </span>
                      <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", color: "#F59E0B" }}>{vm.compteurReprise}</span>
                    </div>
                    <div style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
                      <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 130px 22px 150px", gap: "0 12px", padding: "10px 16px", background: "#0D0719", borderBottom: "1px solid rgba(255,255,255,0.08)", fontSize: "10px", fontWeight: "700", letterSpacing: "0.8px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)" }}>
                        <div>{vm.L.c29}</div>
                        <div>{vm.L.c30}</div>
                        <div />
                        <div>{vm.L.c31}</div>
                      </div>
                      {liste(vm.migration).map((mg, i_mg) => (
                        <Fragment key={i_mg}>
                          <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 130px 22px 150px", gap: "0 12px", padding: "10px 16px", borderTop: "1px solid rgba(255,255,255,0.05)", alignItems: "baseline" }}>
                            <div style={{ minWidth: "0" }}>
                              <div style={{ fontSize: "12.5px", fontWeight: "600" }}>{mg.projet}</div>
                              <div style={{ fontSize: "11px", color: "#F59E0B", marginTop: "2px" }}>{mg.note}</div>
                            </div>
                            <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11.5px", color: "rgba(255,255,255,0.6)" }}>
                              {mg.avant}
                            </div>
                            <div style={{ color: "#00D9FF", fontSize: "12px" }}>→</div>
                            <div style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11.5px", color: `${mg.couleur ?? ""}` })}>
                              {mg.apres}
                            </div>
                          </div>
                        </Fragment>
                      ))}
                    </div>
                    {vm.methoNonAppliquee ? (
                      <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", alignItems: "center" }}>
                        <span onClick={vm.appliquerMetho} role="button" tabIndex={vm.appliquerMetho ? 0 : -1} aria-disabled={vm.appliquerMetho ? undefined : true} onKeyDown={clavier} style={{ padding: "14px 24px", background: "#00D9FF", color: "#0C0618", fontSize: "12px", fontWeight: "800", letterSpacing: "1px", textTransform: "uppercase", cursor: "pointer" }}>
                          {vm.L.c32}
                        </span>
                        <span style={{ fontSize: "12px", lineHeight: "1.6", color: "rgba(255,255,255,0.6)", maxWidth: "520px" }}>{vm.L.c33}</span>
                      </div>
                    ) : null}
                    {vm.methoAppliquee ? (
                      <>
                        <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", alignItems: "center" }}>
                          <span className="pl-hc" onClick={vm.retirerMetho} role="button" tabIndex={vm.retirerMetho ? 0 : -1} aria-disabled={vm.retirerMetho ? undefined : true} onKeyDown={clavier} style={{ padding: "12px 20px", border: "1px solid rgba(255,255,255,0.28)", color: "#FFFFFF", fontSize: "11.5px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase", cursor: "pointer" }}>
                            {vm.L.xjo8}
                          </span>
                          <span style={{ fontSize: "12px", lineHeight: "1.6", color: "rgba(255,255,255,0.6)", maxWidth: "520px" }}>{vm.L.xjo9}</span>
                        </div>
                        {vm.explications ? (
                          <div style={{ borderLeft: "3px solid #10B981", background: "rgba(16,185,129,0.08)", padding: "16px 18px", fontSize: "12.5px", lineHeight: "1.6", color: "rgba(255,255,255,0.88)" }}>
                            {vm.L.c34}
                          </div>
                        ) : null}
                      </>
                    ) : null}
                  </div>
                ) : null}
              </div>
            </div>
          ) : null}
          {vm.cadreMasque ? (
            <div style={{ fontSize: "12.5px", lineHeight: "1.6", color: "rgba(255,255,255,0.55)" }}>{vm.L.xjo7}</div>
          ) : null}
          <div style={{ display: "flex", gap: "0", flexWrap: "wrap", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
            {liste(vm.etapes).map((e, i_e) => (
              <Fragment key={i_e}>
                <div style={sx({ padding: "12px 22px 14px", borderBottom: `2px solid ${e.filet ?? ""}`, display: "flex", alignItems: "baseline", gap: "10px" })}>
                  <span style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", color: `${e.numCouleur ?? ""}` })}>{e.num}</span>
                  <span style={sx({ fontSize: "12.5px", fontWeight: `${e.poids ?? ""}`, color: `${e.couleur ?? ""}` })}>{e.nom}</span>
                </div>
              </Fragment>
            ))}
          </div>
          {vm.import1 ? (
            <div style={{ border: "1px dashed rgba(0,217,255,0.5)", background: "rgba(0,217,255,0.04)", padding: "56px 26px", display: "flex", flexDirection: "column", alignItems: "center", gap: "16px", textAlign: "center" }}>
              <div style={{ width: "52px", height: "2px", background: "#00D9FF", boxShadow: "0 0 12px #00D9FF" }} />
              <div style={{ fontSize: "18px", fontWeight: "800" }}>{vm.L.n96}</div>
              {vm.explications ? (
                <div style={{ fontSize: "13.5px", lineHeight: "1.6", color: "rgba(255,255,255,0.7)", maxWidth: "420px" }}>{vm.L.n97}</div>
              ) : null}
              <span onClick={vm.deposer} role="button" tabIndex={vm.deposer ? 0 : -1} aria-disabled={vm.deposer ? undefined : true} onKeyDown={clavier} style={{ padding: "13px 22px", background: "#00D9FF", color: "#0C0618", fontSize: "12px", fontWeight: "800", letterSpacing: "1px", textTransform: "uppercase", cursor: "pointer", boxShadow: "0 0 22px rgba(0,217,255,0.55)" }}>
                {vm.L.n98}
              </span>
              <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", color: "rgba(255,255,255,0.5)" }}>{vm.L.n99}</div>
            </div>
          ) : null}
          {vm.import2 ? (
            <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
              <div style={{ display: "flex", gap: "14px", alignItems: "center", flexWrap: "wrap", fontSize: "13px" }}>
                <span style={{ fontFamily: "var(--font-plex-mono), monospace", color: "#00D9FF" }}>{vm.L.n100}</span>
                <span style={{ color: "rgba(255,255,255,0.6)" }}>{vm.L.n101}</span>
              </div>
              <div style={{ border: "1px solid rgba(255,255,255,0.10)", background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)" }}>
                <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 28px minmax(0,1fr)", gap: "0 14px", padding: "12px 20px", borderBottom: "1px solid rgba(255,255,255,0.1)", background: "#0D0719", fontSize: "10px", fontWeight: "700", letterSpacing: "0.8px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)", whiteSpace: "nowrap", position: "sticky", top: "0", zIndex: "2" }}>
                  <div>{vm.L.n102}</div>
                  <div />
                  <div>{vm.L.n103}</div>
                </div>
                {liste(vm.mappings).map((m, i_m) => (
                  <Fragment key={i_m}>
                    <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 28px minmax(0,1fr)", gap: "0 14px", padding: "12px 20px", borderBottom: "1px solid rgba(255,255,255,0.05)", alignItems: "center" }}>
                      <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "12px", color: "rgba(255,255,255,0.82)", minWidth: "0" }}>
                        {m.source}
                      </div>
                      <div style={{ color: "#00D9FF", fontSize: "14px" }}>→</div>
                      <div style={{ display: "flex", alignItems: "center", gap: "10px", minWidth: "0" }}>
                        <span style={sx({ fontSize: "13px", fontWeight: "600", color: `${m.couleur ?? ""}` })}>{m.cible}</span>
                        <span style={sx({ fontSize: "10px", fontWeight: "700", letterSpacing: "0.5px", textTransform: "uppercase", color: `${m.etatCouleur ?? ""}` })}>
                          {m.etat}
                        </span>
                      </div>
                    </div>
                  </Fragment>
                ))}
              </div>
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                <span onClick={vm.controler} role="button" tabIndex={vm.controler ? 0 : -1} aria-disabled={vm.controler ? undefined : true} onKeyDown={clavier} style={{ padding: "13px 22px", background: "#00D9FF", color: "#0C0618", fontSize: "12px", fontWeight: "800", letterSpacing: "1px", textTransform: "uppercase", cursor: "pointer" }}>
                  {vm.L.n104}
                </span>
                <span onClick={vm.recommencer} role="button" tabIndex={vm.recommencer ? 0 : -1} aria-disabled={vm.recommencer ? undefined : true} onKeyDown={clavier} style={{ padding: "13px 22px", border: "1px solid rgba(255,255,255,0.24)", fontSize: "12px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase", cursor: "pointer" }}>
                  {vm.L.n105}
                </span>
              </div>
            </div>
          ) : null}
          {vm.import3 ? (
            <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
              <div style={{ border: "1px solid #F59E0B", background: "rgba(245,158,11,0.08)", padding: "22px", display: "flex", flexDirection: "column", gap: "14px" }}>
                <div style={{ fontSize: "15px", fontWeight: "800" }}>{vm.L.n106}</div>
                <div style={{ display: "flex", flexDirection: "column", gap: "9px" }}>
                  <div style={{ display: "flex", gap: "12px", alignItems: "flex-start", fontSize: "13px", lineHeight: "1.5", color: "rgba(255,255,255,0.84)" }}>
                    <span style={{ fontFamily: "var(--font-plex-mono), monospace", color: "#F59E0B", flex: "none" }}>L14</span>
                    <span>{vm.L.n107}</span>
                  </div>
                  <div style={{ display: "flex", gap: "12px", alignItems: "flex-start", fontSize: "13px", lineHeight: "1.5", color: "rgba(255,255,255,0.84)" }}>
                    <span style={{ fontFamily: "var(--font-plex-mono), monospace", color: "#F59E0B", flex: "none" }}>L21</span>
                    <span>{vm.L.n108}</span>
                  </div>
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "16px", flexWrap: "wrap" }}>
                  <div style={{ display: "flex", alignItems: "baseline", gap: "11px" }}>
                    <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", color: "rgba(0,217,255,0.8)" }}>02</span>
                    <span style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)" }}>
                      {vm.nbDouteuses}{" lignes douteuses — à trancher une par une"}
                    </span>
                  </div>
                  <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11.5px", color: "#00D9FF" }}>{vm.compteurDouteuses}</div>
                </div>
                <div style={{ border: "1px solid rgba(255,255,255,0.10)", background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)" }}>
                  {liste(vm.douteuses).map((dt, i_dt) => (
                    <Fragment key={i_dt}>
                      <div style={{ padding: "16px 20px", borderBottom: "1px solid rgba(255,255,255,0.05)", display: "grid", gridTemplateColumns: "minmax(0,1fr) auto", gap: "18px", alignItems: "center" }}>
                        <div style={{ minWidth: "0", display: "flex", flexDirection: "column", gap: "6px" }}>
                          <div style={{ display: "flex", alignItems: "baseline", gap: "11px", flexWrap: "wrap" }}>
                            <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11.5px", color: "#F59E0B" }}>{dt.ligne}</span>
                            <span style={{ fontSize: "13px", fontWeight: "600" }}>{dt.projet}</span>
                            <span style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", letterSpacing: "1px", textTransform: "uppercase", color: `${dt.etatCouleur ?? ""}` })}>
                              {dt.etat}
                            </span>
                          </div>
                          <div style={{ fontSize: "12.5px", lineHeight: "1.5", color: "rgba(255,255,255,0.74)" }}>
                            {dt.champ}{" = « "}{dt.valeur}{" » — "}{dt.probleme}
                          </div>
                          <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", color: "rgba(0,217,255,0.8)" }}>
                            {"correction proposée : "}{dt.propose}
                          </div>
                        </div>
                        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", justifyContent: "flex-end" }}>
                          <span onClick={dt.corriger} role="button" tabIndex={dt.corriger ? 0 : -1} aria-disabled={dt.corriger ? undefined : true} onKeyDown={clavier} style={sx({ padding: "9px 13px", border: `1px solid ${dt.bordCorrige ?? ""}`, background: `${dt.fondCorrige ?? ""}`, fontSize: "10.5px", fontWeight: "700", letterSpacing: "0.5px", textTransform: "uppercase", color: "#FFFFFF", cursor: "pointer", whiteSpace: "nowrap" })}>
                            {vm.L.n109}
                          </span>
                          <span onClick={dt.garder} role="button" tabIndex={dt.garder ? 0 : -1} aria-disabled={dt.garder ? undefined : true} onKeyDown={clavier} style={sx({ padding: "9px 13px", border: `1px solid ${dt.bordBrut ?? ""}`, background: `${dt.fondBrut ?? ""}`, fontSize: "10.5px", fontWeight: "700", letterSpacing: "0.5px", textTransform: "uppercase", color: "#FFFFFF", cursor: "pointer", whiteSpace: "nowrap" })}>
                            {vm.L.n110}
                          </span>
                        </div>
                      </div>
                    </Fragment>
                  ))}
                </div>
                {vm.explications ? (
                  <div style={{ fontSize: "12.5px", lineHeight: "1.6", color: "rgba(255,255,255,0.62)", maxWidth: "760px" }}>{vm.L.n111}</div>
                ) : null}
              </div>
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", alignItems: "center" }}>
                <span onClick={vm.importer} role="button" tabIndex={vm.importer ? 0 : -1} aria-disabled={vm.importer ? undefined : true} onKeyDown={clavier} style={sx({ padding: "13px 22px", background: `${vm.fondImport ?? ""}`, border: "1px solid #00D9FF", color: `${vm.texteImport ?? ""}`, fontSize: "12px", fontWeight: "800", letterSpacing: "1px", textTransform: "uppercase", cursor: "pointer" })}>
                  {vm.libelleImport}
                </span>
                <span onClick={vm.recommencer} role="button" tabIndex={vm.recommencer ? 0 : -1} aria-disabled={vm.recommencer ? undefined : true} onKeyDown={clavier} style={{ padding: "13px 22px", border: "1px solid rgba(255,255,255,0.24)", fontSize: "12px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase", cursor: "pointer" }}>
                  {vm.L.n112}
                </span>
                <span style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", color: `${vm.fiabiliteCouleur ?? ""}` })}>
                  {"fiabilité estimée "}{vm.fiabilite}
                </span>
              </div>
            </div>
          ) : null}
          {vm.import4 ? (
            <div style={{ border: "1px solid #10B981", background: "rgba(16,185,129,0.08)", padding: "26px", display: "flex", flexDirection: "column", gap: "14px", alignItems: "flex-start" }}>
              <div style={{ fontSize: "17px", fontWeight: "800" }}>{vm.L.n113}</div>
              {vm.explications ? (
                <div style={{ fontSize: "13.5px", lineHeight: "1.6", color: "rgba(255,255,255,0.84)", maxWidth: "520px" }}>{vm.L.n114}</div>
              ) : null}
              <span onClick={vm.allerPortefeuille} role="button" tabIndex={vm.allerPortefeuille ? 0 : -1} aria-disabled={vm.allerPortefeuille ? undefined : true} onKeyDown={clavier} style={{ padding: "13px 22px", background: "#00D9FF", color: "#0C0618", fontSize: "12px", fontWeight: "800", letterSpacing: "1px", textTransform: "uppercase", cursor: "pointer" }}>
                {vm.L.n115}
              </span>
            </div>
          ) : null}
        </div>
      ) : null}
    </>
  );
}
