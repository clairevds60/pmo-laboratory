// Généré par outils/convertir-maquette.mjs depuis la maquette « PMO Lab App v7 » — section « CONTENU ».
// Pour changer l'écran : modifier la maquette puis relancer la conversion (voir CLAUDE.md).

import { Fragment } from "react";
import { type Vals, clavier, liste, sx } from "../outils";
import EcranAccesRefuse from "../ecrans/EcranAccesRefuse";
import EcranArbitrage from "../ecrans/EcranArbitrage";
import EcranBenefices from "../ecrans/EcranBenefices";
import EcranBudget from "../ecrans/EcranBudget";
import EcranCharge from "../ecrans/EcranCharge";
import EcranComex from "../ecrans/EcranComex";
import EcranCra from "../ecrans/EcranCra";
import EcranCycle from "../ecrans/EcranCycle";
import EcranDemandes from "../ecrans/EcranDemandes";
import EcranDepot from "../ecrans/EcranDepot";
import EcranDossierDecision from "../ecrans/EcranDossierDecision";
import EcranFeuilleDeRoute from "../ecrans/EcranFeuilleDeRoute";
import EcranFicheDemande from "../ecrans/EcranFicheDemande";
import EcranFicheProjet from "../ecrans/EcranFicheProjet";
import EcranImport from "../ecrans/EcranImport";
import EcranJournee from "../ecrans/EcranJournee";
import EcranMatrice from "../ecrans/EcranMatrice";
import EcranMesDemandes from "../ecrans/EcranMesDemandes";
import EcranMobilite from "../ecrans/EcranMobilite";
import EcranParametrage from "../ecrans/EcranParametrage";
import EcranPortefeuille from "../ecrans/EcranPortefeuille";
import EcranPremierJour from "../ecrans/EcranPremierJour";
import EcranRegistreDecisions from "../ecrans/EcranRegistreDecisions";
import EcranRetrospective from "../ecrans/EcranRetrospective";
import EcranRisques from "../ecrans/EcranRisques";
import EcranScenarios from "../ecrans/EcranScenarios";
import EcranStrategie from "../ecrans/EcranStrategie";
import EcranValeurAcquise from "../ecrans/EcranValeurAcquise";

export default function Contenu({ vm }: { vm: Vals }) {
  return (
    <>
      <div style={{ minWidth: "0", display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "16px 26px", borderBottom: "1px solid rgba(255,255,255,0.08)", background: "rgba(10,4,22,0.7)", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", flexWrap: "wrap" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "5px", minWidth: "0" }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: "12px", minWidth: "0" }}>
              <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", color: "rgba(255,255,255,0.5)" }}>{vm.L.n6}</span>
              <span style={{ fontSize: "16px", fontWeight: "700", letterSpacing: "0.3px" }}>{vm.titreEcran}</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
              <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", letterSpacing: "1px", textTransform: "uppercase", color: "#00D9FF" }}>
                {vm.cycle}
              </span>
              <span className="pl-h1" onClick={vm.copierLien} role="button" tabIndex={vm.copierLien ? 0 : -1} aria-disabled={vm.copierLien ? undefined : true} onKeyDown={clavier} style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", letterSpacing: "1px", textTransform: "uppercase", color: "rgba(255,255,255,0.42)", cursor: "pointer", borderBottom: "1px dotted rgba(255,255,255,0.3)" }}>
                {vm.L.rg3}
              </span>
            </div>
            {vm.focusActif ? (
              <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "5px 10px 5px 12px", border: "1px solid rgba(0,217,255,0.4)", background: "rgba(0,217,255,0.09)", alignSelf: "flex-start" }}>
                <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", letterSpacing: "1.6px", textTransform: "uppercase", color: "rgba(255,255,255,0.55)" }}>
                  {vm.L.rg4}
                </span>
                <span style={{ fontSize: "12px", fontWeight: "700", color: "#FFFFFF" }}>{vm.focusNom}</span>
                <span className="pl-h1" onClick={vm.retirerFocus} title={vm.L.rg5} role="button" tabIndex={vm.retirerFocus ? 0 : -1} aria-disabled={vm.retirerFocus ? undefined : true} onKeyDown={clavier} style={{ fontSize: "14px", lineHeight: "1", color: "rgba(255,255,255,0.6)", cursor: "pointer", padding: "0 2px" }}>
                  ×
                </span>
              </div>
            ) : null}
            {vm.refus ? (
              <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", color: "#F59E0B" }}>{vm.refusTexte}</div>
            ) : null}
            {vm.lienInconnu ? (
              <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", color: "#F59E0B" }}>{vm.lienInconnuTexte}</div>
            ) : null}
          </div>
          <div style={{ display: "flex", gap: "7px", flexWrap: "wrap" }}>
            {liste(vm.personas).map((pe, i_pe) => (
              <Fragment key={i_pe}>
                <span onClick={pe.choisir} role="button" tabIndex={pe.choisir ? 0 : -1} aria-disabled={pe.choisir ? undefined : true} onKeyDown={clavier} style={sx({ padding: "7px 13px", border: `1px solid ${pe.bord ?? ""}`, background: `${pe.fond ?? ""}`, fontSize: "11.5px", fontWeight: `${pe.poids ?? ""}`, color: "#FFFFFF", cursor: "pointer", whiteSpace: "nowrap" })}>
                  {pe.nom}
                </span>
              </Fragment>
            ))}
            {vm.contribVisible ? (
              <>
                <span style={{ width: "1px", height: "22px", background: "rgba(255,255,255,0.14)", margin: "0 4px", alignSelf: "center" }} />
                {liste(vm.contributeurs).map((co, i_co) => (
                  <Fragment key={i_co}>
                    <span onClick={co.choisir} title={co.role} role="button" tabIndex={co.choisir ? 0 : -1} aria-disabled={co.choisir ? undefined : true} onKeyDown={clavier} style={sx({ display: "inline-flex", alignItems: "center", gap: "8px", padding: "4px 11px 4px 5px", border: `1px solid ${co.bord ?? ""}`, background: `${co.fond ?? ""}`, fontSize: "11.5px", fontWeight: `${co.poids ?? ""}`, color: "#FFFFFF", cursor: "pointer", whiteSpace: "nowrap" })}>
                      <span style={{ width: "22px", height: "22px", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", fontWeight: "700", background: "rgba(0,217,255,0.14)", color: "#00D9FF" }}>
                        {co.init}
                      </span>
                      {co.nom}
                    </span>
                  </Fragment>
                ))}
              </>
            ) : null}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "14px", flexWrap: "wrap" }}>
            <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", color: "rgba(255,255,255,0.55)" }}>{vm.ycoReleve}</span>
            <span className="pl-h2" onClick={vm.ouvrirPalette} role="button" tabIndex={vm.ouvrirPalette ? 0 : -1} aria-disabled={vm.ouvrirPalette ? undefined : true} onKeyDown={clavier} style={{ display: "flex", alignItems: "center", gap: "10px", padding: "7px 13px", border: "1px solid rgba(255,255,255,0.16)", background: "#100A20", fontSize: "12px", color: "rgba(255,255,255,0.7)", cursor: "pointer" }}>
              {vm.L.n8}
              <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", padding: "2px 6px", border: "1px solid rgba(255,255,255,0.2)", color: "rgba(255,255,255,0.6)" }}>
                {vm.raccourciPalette}
              </span>
            </span>
            <span className="pl-h1" onClick={vm.ouvrirNotifs} role="button" tabIndex={vm.ouvrirNotifs ? 0 : -1} aria-disabled={vm.ouvrirNotifs ? undefined : true} onKeyDown={clavier} style={sx({ display: "flex", alignItems: "center", gap: "8px", padding: "7px 12px", border: `1px solid ${vm.notifBord ?? ""}`, background: "#100A20", fontSize: "11.5px", color: "rgba(255,255,255,0.78)", cursor: "pointer" })}>
              {vm.L.n9}
              {vm.nbNotifs ? (
                <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", fontWeight: "700", padding: "1px 6px", background: "#F59E0B", color: "#0C0618" }}>
                  {vm.nbNotifs}
                </span>
              ) : null}
            </span>
            <span className="pl-h2" onClick={vm.ouvrirJournal} role="button" tabIndex={vm.ouvrirJournal ? 0 : -1} aria-disabled={vm.ouvrirJournal ? undefined : true} onKeyDown={clavier} style={{ display: "flex", alignItems: "center", gap: "8px", padding: "7px 12px", border: "1px solid rgba(255,255,255,0.16)", background: "#100A20", fontSize: "11.5px", color: "rgba(255,255,255,0.78)", cursor: "pointer" }}>
              {vm.L.n10}
              <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", color: "#00D9FF" }}>{vm.nbJournal}</span>
            </span>
            <div data-reglages="1" style={{ position: "relative", flex: "none" }}>
              <span className="pl-h2" onClick={vm.ouvrirReglages} role="button" tabIndex={vm.ouvrirReglages ? 0 : -1} aria-disabled={vm.ouvrirReglages ? undefined : true} onKeyDown={clavier} style={sx({ display: "flex", alignItems: "center", gap: "9px", padding: "7px 13px", border: `1px solid ${vm.bordReglages ?? ""}`, background: "#100A20", fontSize: "11.5px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase", color: "rgba(255,255,255,0.8)", cursor: "pointer", whiteSpace: "nowrap" })}>
                {vm.L.rg1}
                <span style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", color: `${vm.pemCouleur ?? ""}` })}>
                  {vm.pemCompte}
                </span>
              </span>
              {vm.reglagesOuverts ? (
                <div style={sx({ position: `${vm.reglagesPosition ?? ""}`, top: `${vm.reglagesHaut ?? ""}`, left: `${vm.reglagesGauche ?? ""}`, right: `${vm.reglagesDroite ?? ""}`, zIndex: "60", width: `${vm.reglagesLargeur ?? ""}`, maxHeight: `${vm.reglagesHauteurMax ?? ""}`, overflowY: "auto", border: "1px solid rgba(0,217,255,0.3)", background: "#0A0416", boxShadow: "0 20px 48px rgba(0,0,0,0.6)", padding: "14px", display: "flex", flexDirection: "column", gap: "10px", alignItems: "stretch" })}>
                  <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", letterSpacing: "2px", textTransform: "uppercase", color: "rgba(255,255,255,0.42)" }}>
                    {vm.L.rg2}
                  </div>
                  <span className="pl-h3" onClick={vm.basculerExplications} role="button" tabIndex={vm.basculerExplications ? 0 : -1} aria-disabled={vm.basculerExplications ? undefined : true} onKeyDown={clavier} style={sx({ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px", padding: "9px 12px", border: `1px solid ${vm.bordExplications ?? ""}`, background: "rgba(255,255,255,0.03)", fontSize: "11.5px", color: "#FFFFFF", cursor: "pointer" })}>
                    {vm.L.rg6}
                    <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", letterSpacing: "1px", textTransform: "uppercase", color: "rgba(0,217,255,0.85)" }}>
                      {vm.explicationsEtat}
                    </span>
                  </span>
                  <span className="pl-h3" onClick={vm.basculerRaccourcis} role="button" tabIndex={vm.basculerRaccourcis ? 0 : -1} aria-disabled={vm.basculerRaccourcis ? undefined : true} onKeyDown={clavier} style={sx({ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px", padding: "9px 12px", border: `1px solid ${vm.bordRaccourcis ?? ""}`, background: "rgba(255,255,255,0.03)", fontSize: "11.5px", color: "#FFFFFF", cursor: "pointer" })}>
                    {vm.L.xco1}
                    <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", letterSpacing: "1px", textTransform: "uppercase", color: "rgba(0,217,255,0.85)" }}>
                      {vm.raccourcisEtat}
                    </span>
                  </span>
                  <span onClick={vm.basculerSources} role="button" tabIndex={vm.basculerSources ? 0 : -1} aria-disabled={vm.basculerSources ? undefined : true} onKeyDown={clavier} style={sx({ padding: "7px 13px", border: `1px solid ${vm.bordSources ?? ""}`, background: `${vm.fondSources ?? ""}`, fontSize: "11.5px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase", color: "#FFFFFF", cursor: "pointer" })}>
                    {vm.libelleSources}
                  </span>
                  <div style={{ display: "flex", alignItems: "stretch", gap: "6px", flex: "none" }}>
                    <span className="pl-h4" onClick={vm.basculerLangue} title={vm.titreLangue} role="button" tabIndex={vm.basculerLangue ? 0 : -1} aria-disabled={vm.basculerLangue ? undefined : true} onKeyDown={clavier} style={{ display: "flex", alignItems: "center", gap: "8px", padding: "7px 11px", border: "1px solid rgba(255,255,255,0.16)", background: "#100A20", cursor: "pointer" }}>
                      {vm.estFr ? (
                        <span style={{ display: "flex", width: "21px", height: "14px", border: "1px solid rgba(255,255,255,0.25)", overflow: "hidden" }}>
                          <span style={{ flex: "1", background: "#002654" }} />
                          <span style={{ flex: "1", background: "#FFFFFF" }} />
                          <span style={{ flex: "1", background: "#ED2939" }} />
                        </span>
                      ) : null}
                      {vm.estEn ? (
                        <span style={{ position: "relative", display: "block", width: "21px", height: "14px", background: "#FFFFFF", border: "1px solid rgba(255,255,255,0.25)" }}>
                          <span style={{ position: "absolute", left: "0", right: "0", top: "5px", height: "4px", background: "#CE1124" }} />
                          <span style={{ position: "absolute", top: "0", bottom: "0", left: "8px", width: "4px", background: "#CE1124" }} />
                        </span>
                      ) : null}
                      <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", fontWeight: "600", letterSpacing: "1px", color: "rgba(255,255,255,0.7)" }}>
                        {vm.codeLangue}
                      </span>
                    </span>
                    <span className="pl-h5" onClick={vm.basculerClair} title={vm.titreClair} role="button" tabIndex={vm.basculerClair ? 0 : -1} aria-disabled={vm.basculerClair ? undefined : true} onKeyDown={clavier} style={sx({ display: "flex", alignItems: "center", justifyContent: "center", width: "32px", border: `1px solid ${vm.bordClair ?? ""}`, background: `${vm.fondClair ?? ""}`, cursor: "pointer", transition: "border-color .15s linear, background .15s linear" })}>
                      <span style={sx({ position: "relative", display: "block", width: "13px", height: "13px", borderRadius: "50%", background: `${vm.encreLune ?? ""}` })}>
                        <span style={sx({ position: "absolute", top: "-3.5px", left: "3.5px", width: "13px", height: "13px", borderRadius: "50%", background: `${vm.creuxLune ?? ""}` })} />
                      </span>
                    </span>
                  </div>
                  <span className="pl-h6" onClick={vm.ouvrirPem} title={vm.L.p10} role="button" tabIndex={vm.ouvrirPem ? 0 : -1} aria-disabled={vm.ouvrirPem ? undefined : true} onKeyDown={clavier} style={sx({ display: "flex", alignItems: "center", gap: "9px", padding: "7px 13px", border: `1px solid ${vm.pemCouleur ?? ""}`, background: "rgba(255,255,255,0.03)", fontSize: "11.5px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase", color: "#FFFFFF", cursor: "pointer", whiteSpace: "nowrap" })}>
                    {vm.L.p11}
                    <span style={{ display: "flex", width: "34px", height: "4px", background: "rgba(255,255,255,0.14)" }}>
                      <span style={sx({ width: `${vm.pemJauge ?? ""}`, background: `${vm.pemCouleur ?? ""}` })} />
                    </span>
                    <span style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", color: `${vm.pemCouleur ?? ""}` })}>
                      {vm.pemCompte}
                    </span>
                  </span>
                  <span className="pl-h7" onClick={vm.lancerVisite} role="button" tabIndex={vm.lancerVisite ? 0 : -1} aria-disabled={vm.lancerVisite ? undefined : true} onKeyDown={clavier} style={{ display: "flex", alignItems: "center", gap: "9px", padding: "7px 13px", border: "1px solid rgba(0,217,255,0.45)", background: "rgba(0,217,255,0.10)", fontSize: "11.5px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase", color: "#FFFFFF", cursor: "pointer", whiteSpace: "nowrap" }}>
                    <span style={{ width: "0", height: "0", borderLeft: "7px solid #00D9FF", borderTop: "4.5px solid transparent", borderBottom: "4.5px solid transparent" }} />
                    {vm.L.n11}
                  </span>
                </div>
              ) : null}
            </div>
            {vm.exportVisible ? (
              <span className="pl-h8" onClick={vm.ouvrirExport} role="button" tabIndex={vm.ouvrirExport ? 0 : -1} aria-disabled={vm.ouvrirExport ? undefined : true} onKeyDown={clavier} style={{ padding: "7px 13px", border: "1px solid rgba(0,217,255,0.45)", fontSize: "11.5px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase", color: "#FFFFFF", cursor: "pointer" }}>
                {vm.L.n12}
              </span>
            ) : null}
          </div>
        </div>
        <div style={{ height: "12px", flex: "none", backgroundImage: "repeating-linear-gradient(90deg, rgba(0,217,255,0.35) 0 1px, transparent 1px 13px), repeating-linear-gradient(90deg, rgba(0,217,255,0.8) 0 1px, transparent 1px 65px)", backgroundSize: "100% 5px, 100% 12px", backgroundPosition: "0 0, 0 0", backgroundRepeat: "no-repeat", "WebkitMaskImage": "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)", maskImage: "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)" }} />
        {vm.chargement ? (
          <div style={{ padding: "26px", display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ height: "38px", background: "rgba(255,255,255,0.06)", animation: "app-pulse 1.1s ease-in-out infinite" }} />
            <div style={{ height: "38px", background: "rgba(255,255,255,0.05)", animation: "app-pulse 1.1s ease-in-out .15s infinite" }} />
            <div style={{ height: "38px", background: "rgba(255,255,255,0.04)", animation: "app-pulse 1.1s ease-in-out .3s infinite" }} />
          </div>
        ) : null}
        {vm.ongletsVisibles ? (
          <div style={{ display: "flex", alignItems: "stretch", gap: "2px", padding: "0 26px", borderBottom: "1px solid rgba(255,255,255,0.09)", background: "rgba(10,4,22,0.55)", overflowX: "auto" }}>
            {liste(vm.onglets).map((on, i_on) => (
              <Fragment key={i_on}>
                <span className="pl-h9" onClick={on.choisir} role="button" tabIndex={on.choisir ? 0 : -1} aria-disabled={on.choisir ? undefined : true} onKeyDown={clavier} style={sx({ display: "flex", flexDirection: "column", gap: "3px", padding: "13px 20px 11px", borderBottom: `2px solid ${on.filet ?? ""}`, background: `${on.fond ?? ""}`, cursor: "pointer", whiteSpace: "nowrap", flex: "none", transition: "background .15s linear" })}>
                  <span style={sx({ fontSize: "12.5px", fontWeight: `${on.poids ?? ""}`, color: `${on.couleur ?? ""}` })}>{on.nom}</span>
                  <span style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", letterSpacing: "0.8px", color: `${on.noteCouleur ?? ""}` })}>
                    {on.note}
                  </span>
                </span>
              </Fragment>
            ))}
          </div>
        ) : null}
        <EcranCycle vm={vm} />
        <EcranJournee vm={vm} />
        <EcranPortefeuille vm={vm} />
        <EcranFicheProjet vm={vm} />
        <EcranCharge vm={vm} />
        <EcranRisques vm={vm} />
        <EcranArbitrage vm={vm} />
        <EcranComex vm={vm} />
        <EcranImport vm={vm} />
        <EcranStrategie vm={vm} />
        <EcranMatrice vm={vm} />
        <EcranCra vm={vm} />
        <EcranParametrage vm={vm} />
        <EcranDemandes vm={vm} />
        <EcranDepot vm={vm} />
        <EcranMesDemandes vm={vm} />
        <EcranFicheDemande vm={vm} />
        <EcranFeuilleDeRoute vm={vm} />
        <EcranAccesRefuse vm={vm} />
        <EcranRegistreDecisions vm={vm} />
        <EcranDossierDecision vm={vm} />
        <EcranScenarios vm={vm} />
        <EcranBudget vm={vm} />
        <EcranValeurAcquise vm={vm} />
        <EcranBenefices vm={vm} />
        <EcranRetrospective vm={vm} />
        <EcranPremierJour vm={vm} />
        <EcranMobilite vm={vm} />
        {vm.ye2BandeauSuiteVisible ? (
          <div style={{ marginTop: "auto", borderTop: "1px solid rgba(0,217,255,0.18)", background: "linear-gradient(100deg, rgba(0,217,255,0.07), rgba(10,4,22,0.6))", padding: "20px 26px", display: "flex", gap: "20px", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "5px", minWidth: "0" }}>
              <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.55)" }}>
                {vm.L.n265}
              </div>
              <div style={{ fontSize: "13.5px", lineHeight: "1.55", color: "rgba(255,255,255,0.86)", maxWidth: "720px" }}>{vm.suiteTexte}</div>
            </div>
            {vm.ye2SuiteVisible ? (
              <span className="pl-ha" onClick={vm.suiteAller} role="button" tabIndex={vm.suiteAller ? 0 : -1} aria-disabled={vm.suiteAller ? undefined : true} onKeyDown={clavier} style={{ padding: "13px 22px", border: "1px solid rgba(0,217,255,0.5)", fontSize: "11.5px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase", color: "#FFFFFF", cursor: "pointer", whiteSpace: "nowrap" }}>
                {vm.suiteCta}{" →"}
              </span>
            ) : null}
          </div>
        ) : null}
        {vm.visActive ? (
          <div style={sx({ height: `${vm.visRetrait ?? ""}`, flex: "none" })} />
        ) : null}
      </div>
      {vm.pemOuvert ? (
        <>
          <div onClick={vm.fermerPem} style={{ position: "fixed", inset: "0", background: "rgba(6,3,14,0.6)", zIndex: "118" }} />
          <div style={{ position: "fixed", top: "0", right: "0", bottom: "0", width: "min(430px, 94vw)", background: "#0E0820", borderLeft: "1px solid rgba(0,217,255,0.3)", boxShadow: "-18px 0 50px rgba(0,0,0,0.55)", zIndex: "119", display: "flex", flexDirection: "column", animation: "tiroir-in .22s cubic-bezier(.4,0,.2,1) both" }}>
            <div style={{ padding: "22px 22px 18px", borderBottom: "1px solid rgba(255,255,255,0.09)", display: "flex", flexDirection: "column", gap: "12px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "14px" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "5px", minWidth: "0" }}>
                  <span style={{ fontSize: "16px", fontWeight: "800" }}>{vm.L.p11}</span>
                  <span style={{ fontSize: "12px", lineHeight: "1.55", color: "rgba(255,255,255,0.62)" }}>{vm.L.p12}</span>
                </div>
                <span onClick={vm.fermerPem} role="button" tabIndex={vm.fermerPem ? 0 : -1} aria-disabled={vm.fermerPem ? undefined : true} onKeyDown={clavier} style={{ fontSize: "20px", color: "rgba(255,255,255,0.5)", cursor: "pointer", lineHeight: "1" }}>
                  ×
                </span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <span style={{ flex: "1", height: "5px", background: "rgba(255,255,255,0.12)" }}>
                  <span style={sx({ display: "block", height: "5px", width: `${vm.pemJauge ?? ""}`, background: `${vm.pemCouleur ?? ""}`, boxShadow: `0 0 12px ${vm.pemCouleur ?? ""}` })} />
                </span>
                <span style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "12px", color: `${vm.pemCouleur ?? ""}` })}>{vm.pemCompte}</span>
              </div>
            </div>
            <div style={{ flex: "1", overflowY: "auto", padding: "18px 22px 26px", display: "flex", flexDirection: "column", gap: "12px" }}>
              {liste(vm.missions).map((mi, i_mi) => (
                <Fragment key={i_mi}>
                  <div style={sx({ border: `1px solid ${mi.bord ?? ""}`, background: `${mi.fond ?? ""}`, padding: "16px 17px", display: "flex", flexDirection: "column", gap: "10px" })}>
                    <div style={{ display: "flex", alignItems: "baseline", gap: "11px" }}>
                      <span style={sx({ display: "flex", alignItems: "center", justifyContent: "center", width: "22px", height: "22px", flex: "none", border: `1px solid ${mi.couleur ?? ""}`, fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", fontWeight: "700", color: `${mi.couleur ?? ""}` })}>
                        {mi.marque}
                      </span>
                      <span style={{ fontSize: "13.5px", fontWeight: "700", lineHeight: "1.35", minWidth: "0" }}>{mi.titre}</span>
                    </div>
                    {mi.ouvert ? (
                      <div style={{ display: "flex", flexDirection: "column", gap: "9px" }}>
                        <div style={{ display: "flex", flexDirection: "column", gap: "3px", borderLeft: "2px solid rgba(0,217,255,0.45)", paddingLeft: "11px" }}>
                          <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9px", letterSpacing: "1.3px", textTransform: "uppercase", color: "rgba(0,217,255,0.8)" }}>
                            {vm.L.p13}
                          </span>
                          <span style={{ fontSize: "12.5px", lineHeight: "1.55", color: "#FFFFFF" }}>{mi.geste}</span>
                        </div>
                        <div style={{ display: "flex", flexDirection: "column", gap: "3px", borderLeft: "2px solid rgba(255,255,255,0.16)", paddingLeft: "11px" }}>
                          <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9px", letterSpacing: "1.3px", textTransform: "uppercase", color: "rgba(255,255,255,0.42)" }}>
                            {vm.L.p14}
                          </span>
                          <span style={{ fontSize: "12.5px", lineHeight: "1.55", color: "rgba(255,255,255,0.74)" }}>{mi.pourquoi}</span>
                        </div>
                        <div style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", lineHeight: "1.6", color: `${mi.couleur ?? ""}` })}>
                          {mi.regle}
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px" }}>
                          <span className="pl-h8" onClick={mi.aller} role="button" tabIndex={mi.aller ? 0 : -1} aria-disabled={mi.aller ? undefined : true} onKeyDown={clavier} style={{ padding: "9px 15px", border: "1px solid rgba(0,217,255,0.5)", fontSize: "11px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase", color: "#FFFFFF", cursor: "pointer" }}>
                            {vm.L.p15}
                          </span>
                          <span style={sx({ fontSize: "10.5px", fontWeight: "700", letterSpacing: "0.6px", textTransform: "uppercase", color: `${mi.couleur ?? ""}` })}>
                            {mi.etat}
                          </span>
                        </div>
                      </div>
                    ) : null}
                  </div>
                </Fragment>
              ))}
              {vm.pemFini ? (
                <>
                  {vm.explications ? (
                    <div style={{ borderLeft: "3px solid #10B981", background: "rgba(16,185,129,0.08)", padding: "16px 18px", fontSize: "12.5px", lineHeight: "1.65", color: "rgba(255,255,255,0.88)" }}>
                      {vm.L.p16}
                    </div>
                  ) : null}
                </>
              ) : null}
              {vm.pemEnCours ? (
                <>
                  {vm.explications ? (
                    <div style={{ fontSize: "11.5px", lineHeight: "1.6", color: "rgba(255,255,255,0.5)" }}>{vm.L.p17}</div>
                  ) : null}
                </>
              ) : null}
            </div>
          </div>
        </>
      ) : null}
      {vm.exportOuvert ? (
        <>
          <div onClick={vm.fermerExport} style={{ position: "fixed", inset: "0", background: "rgba(6,3,14,0.72)", zIndex: "100" }} />
          <div style={{ position: "fixed", top: "8vh", left: "50%", transform: "translateX(-50%)", width: "min(620px, 94vw)", maxHeight: "84vh", overflowY: "auto", background: "#100A20", border: "1px solid rgba(0,217,255,0.42)", boxShadow: "0 40px 120px rgba(0,0,0,0.7), 0 0 70px rgba(0,217,255,0.16)", zIndex: "101", display: "flex", flexDirection: "column" }}>
            <div style={{ padding: "22px 24px", borderBottom: "1px solid rgba(255,255,255,0.1)", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px" }}>
              <div>
                <div style={{ fontSize: "17px", fontWeight: "800" }}>{vm.L.n266}</div>
                <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", color: "rgba(255,255,255,0.6)", marginTop: "5px" }}>
                  {vm.L.n267}
                </div>
              </div>
              <span onClick={vm.fermerExport} role="button" tabIndex={vm.fermerExport ? 0 : -1} aria-disabled={vm.fermerExport ? undefined : true} onKeyDown={clavier} style={{ fontSize: "20px", color: "rgba(255,255,255,0.5)", cursor: "pointer", lineHeight: "1" }}>
                ×
              </span>
            </div>
            <div style={{ padding: "22px 24px", display: "flex", flexDirection: "column", gap: "20px" }}>
              <div style={sx({ display: "flex", gap: "14px", alignItems: "flex-start", padding: "15px 17px", borderLeft: `3px solid ${vm.bordGabaritExport ?? ""}`, background: `${vm.fondGabaritExport ?? ""}` })}>
                {vm.identiteFaite ? (
                  <span style={sx({ display: "flex", alignItems: "center", justifyContent: "center", width: "30px", height: "30px", flex: "none", background: `${vm.clientAccent ?? ""}`, color: "#FFFFFF", fontSize: "11.5px", fontWeight: "800" })}>
                    {vm.clientMono}
                  </span>
                ) : null}
                <div style={{ display: "flex", flexDirection: "column", gap: "4px", minWidth: "0" }}>
                  <div style={{ fontSize: "12.5px", fontWeight: "700" }}>{vm.titreGabaritExport}</div>
                  <div style={{ fontSize: "11.5px", lineHeight: "1.55", color: "rgba(255,255,255,0.66)" }}>{vm.texteGabaritExport}</div>
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "11px" }}>
                <div style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.62)" }}>
                  {vm.L.n268}
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px,1fr))", gap: "10px" }}>
                  {liste(vm.formats).map((fo, i_fo) => (
                    <Fragment key={i_fo}>
                      <div onClick={fo.choisir} role="button" tabIndex={fo.choisir ? 0 : -1} aria-disabled={fo.choisir ? undefined : true} onKeyDown={clavier} style={sx({ padding: "14px 16px", border: `1px solid ${fo.bord ?? ""}`, background: `${fo.fond ?? ""}`, cursor: "pointer", display: "flex", flexDirection: "column", gap: "6px" })}>
                        <div style={{ fontSize: "13.5px", fontWeight: "700" }}>{fo.nom}</div>
                        <div style={{ fontSize: "11px", lineHeight: "1.45", color: "rgba(255,255,255,0.62)" }}>{fo.detail}</div>
                      </div>
                    </Fragment>
                  ))}
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "11px" }}>
                <div style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.62)" }}>
                  {vm.L.n269}
                </div>
                {liste(vm.contenus).map((ct, i_ct) => (
                  <Fragment key={i_ct}>
                    <div onClick={ct.basculer} role="button" tabIndex={ct.basculer ? 0 : -1} aria-disabled={ct.basculer ? undefined : true} onKeyDown={clavier} style={{ display: "grid", gridTemplateColumns: "22px minmax(0,1fr)", gap: "12px", alignItems: "center", padding: "9px 0", cursor: "pointer" }}>
                      <span style={sx({ width: "20px", height: "20px", background: `${ct.fond ?? ""}`, border: `1px solid ${ct.bord ?? ""}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px", fontWeight: "800", color: "#00D9FF" })}>
                        {ct.marque}
                      </span>
                      <span style={{ fontSize: "13.5px", color: "rgba(255,255,255,0.86)" }}>{ct.nom}</span>
                    </div>
                  </Fragment>
                ))}
              </div>
              {vm.exportAttente ? (
                <span onClick={vm.genererExport} role="button" tabIndex={vm.genererExport ? 0 : -1} aria-disabled={vm.genererExport ? undefined : true} onKeyDown={clavier} style={sx({ padding: "15px 22px", background: `${vm.fondGenerer ?? ""}`, border: "1px solid #00D9FF", color: `${vm.texteGenerer ?? ""}`, textAlign: "center", fontSize: "12.5px", fontWeight: "800", letterSpacing: "1px", textTransform: "uppercase", cursor: "pointer" })}>
                  {vm.libelleGenerer}
                </span>
              ) : null}
              {vm.exportPret ? (
                <div style={{ border: "1px solid #10B981", background: "rgba(16,185,129,0.08)", padding: "20px", display: "flex", flexDirection: "column", gap: "14px" }}>
                  <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "13px", fontWeight: "600", color: "#FFFFFF" }}>
                    {vm.nomFichier}
                  </div>
                  <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "11px", lineHeight: "1.5", color: "rgba(255,255,255,0.7)" }}>
                    {vm.detailExport}
                  </div>
                  <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                    <span onClick={vm.telechargerExport} role="button" tabIndex={vm.telechargerExport ? 0 : -1} aria-disabled={vm.telechargerExport ? undefined : true} onKeyDown={clavier} style={{ padding: "12px 20px", background: "#10B981", color: "#0C0618", fontSize: "11.5px", fontWeight: "800", letterSpacing: "1px", textTransform: "uppercase", cursor: "pointer", whiteSpace: "nowrap" }}>
                      {vm.L.n270}
                    </span>
                    <span onClick={vm.envoyerExport} role="button" tabIndex={vm.envoyerExport ? 0 : -1} aria-disabled={vm.envoyerExport ? undefined : true} onKeyDown={clavier} style={{ padding: "12px 20px", border: "1px solid rgba(255,255,255,0.24)", fontSize: "11.5px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase", cursor: "pointer", whiteSpace: "nowrap" }}>
                      {vm.L.n271}
                    </span>
                  </div>
                </div>
              ) : null}
              {vm.explications ? (
                <div style={{ fontSize: "12px", lineHeight: "1.6", color: "rgba(255,255,255,0.6)" }}>{vm.L.xec3}</div>
              ) : null}
            </div>
          </div>
        </>
      ) : null}
      {vm.paletteOuverte ? (
        <>
          <div onClick={vm.fermerPalette} style={{ position: "fixed", inset: "0", background: "rgba(6,3,14,0.72)", zIndex: "100" }} />
          <div style={{ position: "fixed", top: "11vh", left: "50%", transform: "translateX(-50%)", width: "min(560px, 92vw)", background: "#100A20", border: "1px solid rgba(0,217,255,0.42)", boxShadow: "0 40px 120px rgba(0,0,0,0.7), 0 0 70px rgba(0,217,255,0.16)", zIndex: "101", display: "flex", flexDirection: "column" }}>
            <input type="text" autoFocus data-palette-champ="1" value={vm.paletteQ ?? ""} onChange={vm.setPaletteQ} onKeyDown={vm.clavierPalette} placeholder="Aller à un écran, un projet, une demande…" style={{ boxSizing: "border-box", padding: "18px 20px", background: "transparent", border: "none", borderBottom: "1px solid rgba(255,255,255,0.1)", color: "#FFFFFF", fontFamily: "var(--font-montserrat), sans-serif", fontSize: "15px", outline: "none" }} />
            <div style={{ maxHeight: "46vh", overflowY: "auto" }}>
              {liste(vm.resultats).map((res, i_res) => (
                <Fragment key={i_res}>
                  <div className="pl-hb" onClick={res.aller} role="button" tabIndex={res.aller ? 0 : -1} aria-disabled={res.aller ? undefined : true} onKeyDown={clavier} style={sx({ display: "grid", gridTemplateColumns: "76px minmax(0,1fr)", gap: "14px", alignItems: "center", padding: "13px 20px", borderBottom: "1px solid rgba(255,255,255,0.04)", background: `${res.fond ?? ""}`, boxShadow: `${res.ombre ?? ""}`, cursor: "pointer" })}>
                    <span style={sx({ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", letterSpacing: "1px", textTransform: "uppercase", color: `${res.typeCouleur ?? ""}` })}>
                      {res.type}
                    </span>
                    <span style={{ fontSize: "13.5px", color: "#FFFFFF", minWidth: "0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {res.nom}
                    </span>
                  </div>
                </Fragment>
              ))}
              {vm.paletteVide ? (
                <div style={{ padding: "34px 20px", textAlign: "center", fontSize: "13px", color: "rgba(255,255,255,0.6)" }}>{vm.L.n273}</div>
              ) : null}
            </div>
            <div style={{ padding: "12px 20px", borderTop: "1px solid rgba(255,255,255,0.08)", display: "flex", gap: "16px", flexWrap: "wrap", fontFamily: "var(--font-plex-mono), monospace", fontSize: "10.5px", color: "rgba(255,255,255,0.45)" }}>
              <span>{vm.L.xco2}</span>
              <span>{vm.L.xco3}</span>
              <span>{vm.L.n274}</span>
              {vm.raccourcisActifs ? (
                <span>{vm.L.xco4}</span>
              ) : null}
            </div>
          </div>
        </>
      ) : null}
    </>
  );
}
