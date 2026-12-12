// Généré par outils/convertir-maquette.mjs depuis la maquette « PMO Lab App v7 » — section « ACCÈS REFUSÉ ».
// Pour changer l'écran : modifier la maquette puis relancer la conversion (voir CLAUDE.md).

import { type Vals, clavier } from "../outils";

export default function EcranAccesRefuse({ vm }: { vm: Vals }) {
  return (
    <>
      {vm.voirRefus ? (
        <div style={{ padding: "44px 26px 40px", display: "flex", justifyContent: "center", animation: "app-in .35s cubic-bezier(.4,0,.2,1) both" }}>
          <div style={{ maxWidth: "640px", width: "100%", display: "flex", flexDirection: "column", gap: "24px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "11px" }}>
              <div style={{ width: "44px", height: "3px", background: "#F59E0B", boxShadow: "0 0 12px #F59E0B" }} />
              <div style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "10px", letterSpacing: "2px", textTransform: "uppercase", color: "#F59E0B" }}>
                Accès refusé
              </div>
              <div style={{ fontSize: "23px", fontWeight: "800", letterSpacing: "-0.02em", lineHeight: "1.25", textWrap: "pretty" }}>
                {"« "}{vm.refusEcran}{" » n'est pas ouvert à votre rôle"}
              </div>
              <div style={{ fontSize: "13px", lineHeight: "1.6", color: "rgba(255,255,255,0.68)", textWrap: "pretty" }}>
                {"Ce n'est pas une erreur : l'écran existe, mais il exige un droit que votre rôle ne porte pas. Voici lequel, et qui peut vous l'ouvrir."}
              </div>
            </div>
            <div style={{ border: "1px solid rgba(255,255,255,0.10)", background: "#100A20", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.055)" }}>
              <div style={{ display: "grid", gridTemplateColumns: "minmax(0,150px) minmax(0,1fr)", gap: "16px", padding: "15px 20px", borderBottom: "1px solid rgba(255,255,255,0.06)", alignItems: "baseline" }}>
                <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", letterSpacing: "1.2px", textTransform: "uppercase", color: "rgba(255,255,255,0.45)" }}>
                  Rôle endossé
                </span>
                <span style={{ fontSize: "13.5px", fontWeight: "700" }}>{vm.refusRole}</span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "minmax(0,150px) minmax(0,1fr)", gap: "16px", padding: "15px 20px", borderBottom: "1px solid rgba(255,255,255,0.06)", alignItems: "baseline" }}>
                <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", letterSpacing: "1.2px", textTransform: "uppercase", color: "rgba(255,255,255,0.45)" }}>
                  Droit exigé
                </span>
                <span style={{ fontSize: "13.5px", fontWeight: "700", color: "#F59E0B" }}>{vm.refusDroit}</span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "minmax(0,150px) minmax(0,1fr)", gap: "16px", padding: "15px 20px", borderBottom: "1px solid rgba(255,255,255,0.06)", alignItems: "baseline" }}>
                <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", letterSpacing: "1.2px", textTransform: "uppercase", color: "rgba(255,255,255,0.45)" }}>
                  {"Ce qu'il permet"}
                </span>
                <span style={{ fontSize: "12.5px", lineHeight: "1.55", color: "rgba(255,255,255,0.8)", textWrap: "pretty" }}>{vm.refusPourquoi}</span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "minmax(0,150px) minmax(0,1fr)", gap: "16px", padding: "15px 20px", alignItems: "baseline" }}>
                <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "9.5px", letterSpacing: "1.2px", textTransform: "uppercase", color: "rgba(255,255,255,0.45)" }}>
                  {"Qui peut l'ouvrir"}
                </span>
                <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.84)" }}>{vm.refusQui}{" — depuis la matrice des droits"}</span>
              </div>
            </div>
            <div style={{ borderLeft: "3px solid rgba(0,217,255,0.5)", background: "rgba(0,217,255,0.05)", padding: "14px 17px", fontSize: "12.5px", lineHeight: "1.6", color: "rgba(255,255,255,0.78)", textWrap: "pretty" }}>
              {vm.refusPerimetre}
            </div>
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              {vm.refusRetourVisible ? (
                <span onClick={vm.refusRetour} role="button" tabIndex={vm.refusRetour ? 0 : -1} aria-disabled={vm.refusRetour ? undefined : true} onKeyDown={clavier} style={{ padding: "12px 18px", border: "1px solid #00D9FF", background: "rgba(0,217,255,0.12)", fontSize: "12.5px", fontWeight: "700", color: "#FFFFFF", cursor: "pointer" }}>
                  Retour à mon accueil
                </span>
              ) : null}
              {vm.refusSansEcranVisible ? (
                <span style={{ fontSize: "12.5px", lineHeight: "1.6", color: "#F59E0B", textWrap: "pretty" }}>{vm.refusSansEcran}</span>
              ) : null}
              {vm.refusPeutAdmin ? (
                <span onClick={vm.refusAllerParam} role="button" tabIndex={vm.refusAllerParam ? 0 : -1} aria-disabled={vm.refusAllerParam ? undefined : true} onKeyDown={clavier} style={{ padding: "12px 18px", border: "1px solid rgba(255,255,255,0.2)", fontSize: "12.5px", fontWeight: "600", color: "rgba(255,255,255,0.78)", cursor: "pointer" }}>
                  Ouvrir la matrice des droits
                </span>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
