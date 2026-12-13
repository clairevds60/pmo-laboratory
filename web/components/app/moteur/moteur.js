// Généré par outils/convertir-maquette.mjs depuis la maquette « PMO Lab App v7 » — logique : état, actions, valeurs d'affichage.
// Pour changer l'écran : modifier la maquette puis relancer la conversion (voir CLAUDE.md).
/* eslint-disable */

import * as React from "react";
import { LogiqueBase } from "./base";
import {
  CYAN, GREEN, AMBER, RED, BLANC, MOTIF_MIN, sansAccent, lireNombre,
  fmtNombre, fmtSigne, pluriel, droitDe, seuilEtat, regleEtat, GROUPES, EMPILE,
  RESTREINT, PARENT_ECRAN, membresGroupe, groupeDe, visiblePanneau, TITRES_GROUPE, NOM_ONGLET, PROJETS,
  JALONS_FICHE, PROJET_RISQUE, RISQUES, MITIGATIONS, STRATEGIE, LEVIERS, CHARGE, SEM_DATES,
  libSem, libSemCourt, CAPACITE, DISPO, CAPACITE_NETTE, RAF_ME, CRITERES_PORTE, TJM,
  HEURES_JOUR, ATTENDU_SEMAINE, JOURS, CRA_PROJETS, MOIS_CRA, CRA_LIGNES, CATS_CRA, PROFILS_CRA,
  MOTIFS_RENVOI, CRA_EQUIPE, CRA_HISTO_BASE, RESSOURCES, PLAN_PROJETS, PLAN_BASE, RAF_BASE, CONSO_BASE,
  PERMISSIONS, CP_PROJET, MOI, ROLE_MOI, CHAMPS_FICHE, FICHE_BASE, CHALLENGES_BASE, MOTIFS_CHALLENGE,
  UTILISATEURS, AUDIT, EXPO, NATURE, CIBLE_MIX, MIX_COULEUR, ATTENTE, ETP,
  ROUTE, EVM, SPONSORS_POSSIBLES, CANAUX_POSSIBLES, ENJEUX_POSSIBLES, ORDRES_VALEUR, IMPACTS_POSSIBLES, CHAMPS_DEPOT,
  GROUPES_DEPOT, PORTES, GRILLE_VALEUR, GRILLE_COUT, DEMANDE_DETAIL, CHAMPS_REPRIS, CHAMPS_A_COMPLETER, DEMANDES,
  NOTE_POND, SCENARIOS, BENEFICES, REGLES_BASE, ROLE_PERSONA, DEMANDEUR_MOI, IDENTITES, AUJOURDHUI,
  CP_POSSIBLES, CHAMPS_BC, GROUPES_BC, TXT, aUnChiffreYe3, BC_TEXTE_YE3, bcTexteOkYe3, bcTexteFautifYe3,
  nombreDepotOkYe3, BC_VIDE_YE3, fautesDossierYe3, montantsEcartYe3, depasseFinanceYe3, CRIT_AUTO, SAISIE_SEED, BC_SEED,
  PIECES_SEED, FIL_SEED, DROIT_ECRAN, NOM_DROIT, POURQUOI_DROIT, PERIMETRE_PERSONA, ACCUEIL_PERSONA, CONTRIBUTEURS,
  contribDe, perimetreDe, nomMoi, CRA_LIGNES_EXTRA, CRA_MAPPE, CRA_STATUT_INIT, CRA_HISTO_INIT, ETAT_COULEUR,
  NIVEAU_COULEUR, NOTIFS_BASE, NOTIF_COULEUR, DOUTEUSES, ECRANS_MOBILE, LIGNES_CAPEX, LIGNES_OPEX, BLUEPRINT,
  DIMENSIONS, COLONNES_MODELE, NIVEAUX_MODELE, SOURCES_PPM, CLIENTS_EX, GABARIT_LAYOUTS, GABARIT_THEME, METHO_FORMATS,
  METHO_DETECTE, METHO_MIGRATION, LECONS, MISSIONS, LABELS, LABELS_EN, EN, FRAG,
  FRAGS2, FRAGS, tr, trad, LEVIER_PROJET, NEUTRE_ECO, arrondi2, fmtMEur,
  fmtMEurSigne, jourUtcEco, JOUR_DEMO_ECO, ANNEE_DEMO_ECO, joursAvantDemo, ID_COURT_ECO, plurielEn, idsLigneEco,
  semainesDepuisMois, NATURE_DEMANDE_YCH, projetsCreesDeYch, montantCreeYch, budgetCreeYch, natureCreeYch, aCpCreeYch, etatCreeYch,
  UNITE_EN_YCH, echeanceEnYch, dureeEnYch, etpCreeYe1, moisJalonYe1, routeYe1, mEurFrYe1, ENVELOPPE,
  BUDGET, LEVIERS_BUDGET, PID_SIGNAL, RISQUE_SIGNAL, expoRisqueP, mEurP, R1_P, EXPO_R1,
  TEXTE_R1_P, POSITIONS_P, CYCLES_P, cycleP, RETRO, VERDICT_COULEUR, SEMAINE_COMITE_ARB, nomScenarioArb,
  listeNomsArb, piedDroitYde, refusTrancherYde, verrouSeanceYde, SEMAINES_MOIS_YDE, chargePlanYde, PROFIL_SURBA_YDE, picChargeYde,
  DEPART_SURBA_YDE, PIC_SURBA_YDE, TEXTE_SURBA_YDE, SOURCE_SURBA_YDE, DECL_D2_YDE, SOURCE_D2_YDE, TEXTE_SAP_YDE, CONTESTE,
  REPONSES, R0, razPersonne, miseDeCote, SAISIES_LIBRES, garderSaisies, JOUR_YE2, insecYe2,
  VISITE_JOUR_YE2, SUITES_CONTESTE_EN_YE2, scenarioDecideYe2, sortiParArretYe2, texteD5Ye2, MOTS_PALETTE, DROIT_EN_XCO, decisionsVisiteYco,
  CHAPITRES, VIOLET, GRIS_P, FERIES_2026, deNom, auteurSaisieTemps, saisieTempsDe, saisieTempsAvec,
  MEMBRES_P, SIGNAUX_P, OPTIONS_P, PROJETS_CREES_DEPART, MOTIFS_TYPES_P, RETOURS_P, DELEGATION, TRACE_DELEGATION,
  TRACE_BROUILLON_SUPPRIME, GARDE_ADMIN, REFUS_DROIT_EN, ETATS_DOSSIER, ETAPES_CHAINE, PID_DOSSIER, SOURCE_SIGNAL, MONTANT_OK,
  xinMontant, enDe, XIN_NOTE_MIN, XIN_NOTE_MAX, XIN_DECISIONS, xinFinance, xinReporte, CAPACITES_YDM,
  BC_EN_YDM, enBcYdm, focusDepotYdm, piedRefusYdm, DOSSIERS_P, ditEN, EN_JOURNEE, porteSeanceYjo,
  seanceYjo, EN_YJO, DOUTEUSES_EN_YJO,
} from "./donnees";

export class Moteur extends LogiqueBase {
  state = {
    ecran: 'cycle', chargement: false, q: '', etatFiltre: 'Tous', tri: 'nom', sens: 1,
    raccourcis: true, raccourciPalette: 'Ctrl K', paletteSel: null, lienInconnu: null,
    fiche: 'sap', pValeur: 40, pRisque: 35, pCout: 25, decisions: {}, comiteClos: false,
    scenMotifYe2: null, scenRetourYe2: null, // lot e2e-decisions (e2e-170) : motif de renvoi en cours de saisie (écran, null = fermé) ; dernier retrait ou renvoi du scénario soumis
    semaine: 38, critFiltre: 'Tous', clos: {}, etapeImport: 1,
    decideurs: {}, pModif: null,
    porte: 'Toutes', gates: {}, scenario: 'ref', horsScenario: {}, decale: false, scenSoumis: null, scenArrete: null, scenApplique: {},
    paletteOuverte: false, paletteQ: '', etapeComite: 1, sources: false,
    ficheSaisie: {}, ficheOuverte: null, ficheErreur: null,
    ficheChamps: {}, ficheChall: {}, challOuvert: null,
    craMois: '2026-09', craVue: 'semaine', craSem: 1, craEdits: {}, rafEdits: {}, rafDepuis: {}, craStatuts: { '2026-07': 'Validé', '2026-08': 'Validé' }, craHisto: {}, craRenvoi: false, delegation: true,
    craDemandes: {}, planSaisie: {}, rafSaisie: {}, saisieErreur: null, saisieAuteur: null, craConsultee: null,
    seuils: {}, reglesActives: {}, projetSurvol: null, bLeviers: {}, porteEnCours: null, critCoches: {},
    langue: 'fr', clair: false, pemOuvert: false, mFait: {}, client: null, gabarit: false, metho: null, methoFormat: 'excel', methoAppliquee: false, verifPPM: {}, voie: null, srcPPM: 'Microsoft Project',
    seuilsSaisie: {}, seuilsErreur: {}, // lot économie : texte tapé dans un seuil d'alerte et seuil refusé, en attente de validation
    visActive: false, visChap: 0, visEtape: 0, visPause: false, visChoix: false,
    journalOuvert: false, notifsOuvert: false, journal: [], notifsFaites: {}, notifsVues: false, actesFaits: {}, focus: null, reglagesOuverts: false, explicationsManuel: null, demande: null, dep: {}, nouvelles: [], depEnvoye: null,
    importFait: false,
    recu: null, conflit: null, douteuses: {}, qualiteCorrigee: false, larg: 1280, mobileFocus: 'm1',
    engIssue: null, engMotif: '', craPersonne: null, depEdit: null, depPieces: [], brouillons: [], demSur: {}, notation: {}, notesSaisie: {}, bc: {}, demEtats: {}, etapesPlus: {}, porteIssue: null, porteMotif: '', fil: {}, message: '', projetsCrees: [], notifsDem: [],
    messagesBrouillons: {}, engagementBrouillons: {}, dossierTraces: {},
    cyStation: 'preparer', cySais: { 'derive-sap': true, 'risq-r1': true, 'sur-ba': true },
    cyReco: { 'derive-sap': 'a', 'risq-r1': 'a' },
    cyAutre: {}, cyPositions: {}, cyFige: {}, cyCycle: 0,
    cyMotif: { 'derive-sap': 'Reconnaître la dérive maintenant coûte 0,60 M€ ; la découvrir au cutover en coûtera le double et la crédibilité du comité avec.' },
    cyIssue: {}, cyOuvert: {}, cyDossier: null, cyFiltre: 'tous',
    depBrouillon: null,
    persona: 'PMO', contrib: 'diallo', refus: null, plan: {}, leviers: {}, exportOuvert: false, exportFormat: 'PowerPoint', exportPret: false, exportContenu: {},
    droits: {
      'Lecteur': { lire: true, cra: false, validerCra: false, fiche: false, challenger: false, saisir: false, arbitrer: false, porte: false, param: false, exporter: true },
      'Contributeur projet': { lire: true, cra: true, validerCra: false, fiche: true, challenger: false, saisir: true, arbitrer: false, porte: false, param: false, exporter: true, deposer: true },
      'Demandeur métier': { lire: false, cra: false, validerCra: false, fiche: false, challenger: false, saisir: false, arbitrer: false, porte: false, param: false, exporter: false, deposer: true },
      'Direction': { lire: true, cra: false, validerCra: false, fiche: false, challenger: false, saisir: false, arbitrer: true, porte: false, param: false, exporter: true },
      'PMO': { lire: true, cra: true, validerCra: true, fiche: true, challenger: true, saisir: true, arbitrer: true, porte: true, param: true, exporter: true, deposer: true },
      'Administrateur': { lire: true, cra: true, validerCra: true, fiche: true, challenger: true, saisir: true, arbitrer: true, porte: true, param: true, exporter: true },
    },
  };

  cycleCra(k, v) {
    // droit vérifié au clic : on ne saisit que SA feuille (droit « Feuille de temps »), sur un mois ouvert
    const proprio = k.indexOf('#') !== -1 ? k.split('#')[0] : 'diallo';
    if (!droitDe(this.state, 'cra') || contribDe(proprio).nom !== nomMoi(this.state.persona, this.state.contrib)) return;
    const moisK = (k.split('|')[0].split('#').pop());
    if (!(MOIS_CRA.filter((m) => m.id === moisK)[0] || {}).rempli) return;
    // feuille soumise ou validée : figée (même règle que l'écran) ; seul le manager la rouvre. Reçu de refus (règle 10a).
    const statutK = this.state.craStatuts[k.split('|')[0]] || (CRA_STATUT_INIT[proprio] || {})[moisK];
    if (statutK === 'Soumis' || statutK === 'Validé') {
      const en = this.state.langue === 'en';
      const mo = MOIS_CRA.filter((m) => m.id === moisK)[0];
      this.confirmer(en ? 'Timesheet locked' : 'Feuille figée', en ? mo.nomEn : mo.nom,
        statutK === 'Validé' ? (en ? 'approved: only the manager can reopen it' : 'validée : seul le manager peut la rouvrir')
          : (en ? 'submitted: the manager approves or returns it' : 'soumise : le manager la valide ou la renvoie'), 'refus');
      return;
    }
    // projet sorti du portefeuille : la semaine de gel compte encore ; plus de jour après elle (règle 10b, semaine ISO, année 2026)
    const app = (this.state.scenApplique || {})[k.split('|')[1]];
    const doy = Math.round((Date.UTC(2026, Number(moisK.slice(5, 7)) - 1, Number(k.split('|')[2])) - Date.UTC(2026, 0, 1)) / 86400000) + 1;
    if (app && Math.floor((doy + 2) / 7) + 1 > (app.gel !== undefined ? app.gel : SEMAINE_COMITE_ARB)) return;
    const PAS = [0, 0.25, 0.5, 0.75, 1];
    const i = PAS.indexOf(v);
    const nv = PAS[(i < 0 ? 0 : i + 1) % PAS.length];
    this.setState((st) => {
      const ee = Object.assign({}, st.craEdits); ee[k] = nv;
      const mid = k.split('|')[0];
      const ns = mid.indexOf('#') !== -1 ? mid.split('#')[0] : '';
      const cur = st.craStatuts[mid] || ((CRA_STATUT_INIT[ns] || {})[mid.replace(ns + '#', '')]);
      if (cur === 'Renvoyé') return { craEdits: ee };
      const stt = Object.assign({}, st.craStatuts); stt[mid] = 'Brouillon';
      return { craEdits: ee, craStatuts: stt };
    });
  }

  autorisePour(cle, persona) {
    const role = ROLE_PERSONA[persona || this.state.persona] || 'Administrateur';
    const d = this.state.droits[role] || {};
    const besoin = DROIT_ECRAN[cle];
    if (!besoin) return true;
    return !!d[besoin];
  }

  droitManquant(cle) { return DROIT_ECRAN[cle] || 'lire'; }

  // Sans le droit « Lire », on ne voit que ses propres demandes.
  demandeAccessible(id, persona) {
    const p = persona || this.state.persona;
    if (this.autorisePour('demandes', p)) return true;
    const idn = IDENTITES[p] || {};
    const d = DEMANDES.filter((x) => x.id === id)[0];
    if (d) return d.demandeur === idn.service;
    const n = (this.state.nouvelles || []).filter((x) => x.id === id)[0];
    return !!n && (!n._par || n._par === idn.nom);
  }

  // opts.adresse : l'écran vient de l'adresse (lien, Précédent, Suivant) : l'historique est remplacé, pas allongé.
  aller(ecran, extra, opts) {
    const persona = (extra && extra.persona) || this.state.persona;
    const contrib = (extra && extra.contrib) || this.state.contrib;
    const adresse = !!(opts && opts.adresse);
    if (GROUPES[ecran]) ecran = membresGroupe(ecran, persona)[0];
    if (extra && extra.fiche) extra = Object.assign({}, extra, { focus: extra.fiche });
    // Formulaire de dépôt : le menu « Déposer une demande » ouvre un formulaire neuf ; reprendre, compléter ou
    // changer de personne le remplacent. Avant, ce qui était en cours est mis de côté (miseDeCote).
    const formDep = !!extra && (('dep' in extra) || ('depEdit' in extra) || ('depBrouillon' in extra));
    const cote = (formDep || ecran === 'depot') ? miseDeCote(this.state, extra) : null;
    if (cote) extra = Object.assign({}, cote.base, extra || {}, cote.garde);
    if (ecran === 'demande' && !(extra && extra.demande) && !this.state.demande) ecran = 'demandes';
    const ok = this.autorisePour(ecran, persona) && (ecran !== 'demande' || this.demandeAccessible((extra && extra.demande) || this.state.demande, persona));
    let marque = {};
    if (ok && !this.state.visActive && !adresse) {
      const mm = Object.assign({}, this.state.mFait);
      if (ecran === 'fiche') mm.m1 = true;
      if (ecran === 'charge') mm.m3 = true;
      marque = { mFait: mm };
    }
    const en = this.state.langue === 'en';
    // compléments d'une demande existante : un reçu seulement si quelque chose a changé depuis l'ouverture
    const complete = !!cote && cote.abandon && this._depOuvert !== JSON.stringify([this.state.dep || {}, this.state.depPieces || []]);
    const demLaissee = complete ? DEMANDES.concat(this.state.nouvelles || []).filter((x) => x.id === this.state.depEdit)[0] : null;
    if (formDep) this._depOuvert = JSON.stringify([(extra && extra.dep) || {}, (extra && extra.depPieces) || []]);
    this.setState(Object.assign({ ecran: ok ? ecran : 'refus', chargement: true, refus: ok ? null : ecran, lienInconnu: null, notifsOuvert: false, journalOuvert: false, reglagesOuverts: false, exportOuvert: false, paletteOuverte: false }, marque, extra || {}), () => { this.majURL(adresse); try { const a = document.querySelector('[data-nav-actif="true"]'); if (a && a.parentElement) { const r = a.parentElement.closest('[style*="overflow-x: auto"], [style*="overflow-x:auto"]'); if (r) r.scrollTo({ left: Math.max(0, a.offsetLeft - r.clientWidth / 2 + a.offsetWidth / 2), behavior: 'smooth' }); } } catch (e) {} });
    if (cote && cote.brouillon) {
      const b = cote.brouillon;
      const autre = !!b.par && b.par !== nomMoi(persona, contrib);
      // la personne qui arrive ne lit ni l'intitulé ni l'auteur d'un brouillon qui n'est pas le sien
      if (autre) this.confirmer(en ? 'Entry set aside as a draft' : 'Saisie mise de côté en brouillon', '', en ? 'visible only to its author · nothing is sent' : 'visible de son seul auteur · rien n’est envoyé');
      else this.confirmer(en ? 'Entry set aside in My requests' : 'Saisie mise de côté dans Mes demandes', b.nom, en ? 'resume it from My requests — nothing is sent' : 'à reprendre depuis Mes demandes — rien n’est envoyé');
    } else if (complete) {
      this.confirmer(en ? 'Unsaved additions left aside' : 'Compléments non enregistrés laissés de côté', demLaissee ? demLaissee.nom : '', en ? 'the request is unchanged · use “complete” to come back to it' : 'la demande reste inchangée · « compléter » pour y revenir');
    }
    clearTimeout(this._t);
    // une fois l'écran chargé, une section d'un écran empilé (Économie, Pilotage) est amenée en vue
    this._t = setTimeout(() => this.setState({ chargement: false }, () => { try { const el = document.getElementById('section-' + this.state.ecran); if (el && el.scrollIntoView) el.scrollIntoView({ block: 'start' }); } catch (e) {} }), 380);
  }

  majDep(k, v) { this.setState((st) => ({ dep: Object.assign({}, st.dep, { [k]: v }) })); }
  majNote(id, k, champ, v) { this.setState((st) => { const ns = Object.assign({}, st.notesSaisie); const cur = Object.assign({}, ns[id] || {}); cur[k] = Object.assign({}, cur[k] || {}, { [champ]: v }); ns[id] = cur; return { notesSaisie: ns }; }); }
  majBc(id, cle, v) { this.setState((st) => { const bc = Object.assign({}, st.bc); bc[id] = Object.assign({}, bc[id] || {}, { [cle]: v }); return { bc: bc }; }); }
  maintenant() { return this.horodatage(this.rangHorloge(false)); }
  notifier(pour, qui, quoi, type, demande, action, cible, extra) {
    const parts = String(pour).split('|');
    const quand = this.horodatage(this.rangHorloge(false));
    this.setState((st) => ({ notifsDem: [{ id: 'nd' + ((st.notifsDem || []).length + 1), pour: parts[0], pourNom: parts[1] || null, cible: cible || null, extra: extra || null, qui: qui, quoi: quoi, type: type, demande: demande, action: action || 'Ouvrir la demande', quand: quand }].concat(st.notifsDem || []) }));
  }
  ajouterEtape(id, texte) {
    // Une étape ajoutée existe dans les deux langues : texte [fr, en] ; une chaîne seule vaut pour les deux.
    const t = Array.isArray(texte) ? texte : [texte, texte];
    this.setState((st) => { const ep = Object.assign({}, st.etapesPlus); ep[id] = (ep[id] || []).concat([[AUJOURDHUI.slice(0, 5), [t[0], t[1]], 'fait']]); return { etapesPlus: ep }; });
  }

  basculerDep(k, v) {
    this.setState((st) => {
      const cur = ((st.dep || {})[k] || []).slice();
      const i = cur.indexOf(v);
      if (i === -1) { cur.push(v); } else { cur.splice(i, 1); }
      return { dep: Object.assign({}, st.dep, { [k]: cur }) };
    });
  }

  // L'adresse suit l'écran : un changement d'écran ajoute une entrée à l'historique (Précédent y revient) ;
  // le périmètre, la personne, la visite guidée et ce qui vient de l'adresse la remplacent seulement.
  // L'écran « Accès refusé » n'est jamais écrit : l'adresse garde la dernière vue autorisée.
  majURL(remplacer) {
    try {
      const st = this.state;
      if (st.ecran === 'refus') return;
      let h = '#' + (groupeDe(st.ecran) || st.ecran);
      if (groupeDe(st.ecran)) h += '.' + st.ecran;
      if (st.ecran === 'demande' && st.demande) h += '/' + st.demande;
      // la fiche affichée garde son projet dans l'adresse, même quand le périmètre a été remis à zéro
      // (changement de personne) : le lien rouvre la même fiche
      else if (st.ecran === 'fiche' && st.fiche) h += '/' + st.fiche;
      else if (st.focus) h += '/' + st.focus;
      if (st.persona !== 'PMO') h += '?r=' + encodeURIComponent(st.persona + (st.persona === 'Contributeur' && st.contrib ? ':' + st.contrib : ''));
      const vue = (x) => { const b = String(x || '').split('?')[0].toLowerCase().replace(/\/+$/, ''); return /^#(fiche|demande)\//.test(b) ? b : b.split('/')[0]; };
      // chaque entrée écrite par l'outil porte la marque pmolab : revenue par Précédent ou Suivant, une adresse
      // marquée sans « ?r= » est celle du PMO (voir lireURL)
      const marque = { pmolab: true };
      const hs = window.history.state;
      if (window.location.hash !== h) {
        if (!remplacer && !st.visActive && vue(window.location.hash) !== vue(h)) window.history.pushState(marque, '', h);
        else window.history.replaceState(marque, '', h);
      } else if (!(hs && hs.pmolab)) window.history.replaceState(Object.assign({}, hs || {}, marque), '', h);
      this._hashLu = window.location.hash;
    } catch (e) {}
  }

  // Lit l'adresse (au montage, puis à chaque Précédent, Suivant ou ancre changée à la main).
  // La personne s'applique d'abord, puis les droits : un écran refusé ou une ancre inconnue ramènent à
  // l'accueil de la personne, avec un mot dans l'en-tête. Rend vrai s'il y avait une ancre.
  // pop : l'appel vient de Précédent, Suivant ou d'une ancre changée à la main. Une entrée écrite par l'outil
  // (marque pmolab) sans « ?r= » est celle du PMO, la personne qu'on n'écrit pas. Au montage, ou pour une
  // ancre tapée à la main (sans marque), la personne en cours reste.
  lireURL(pop) {
    try {
      this._hashLu = window.location.hash;
      const brut = (window.location.hash || '').replace(/^#/, '').trim();
      if (!brut) return false;
      const st = this.state;
      const iq = brut.indexOf('?');
      const chemin = (iq === -1 ? brut : brut.slice(0, iq)).toLowerCase().replace(/\/+$/, '');
      const mr = (iq === -1 ? '' : brut.slice(iq + 1)).match(/(?:^|&)r=([^&]*)/);
      const ch = {};
      if (mr) {
        let rc = [];
        try { rc = decodeURIComponent(mr[1]).split(':'); } catch (e) {}
        const r = ['PMO', 'Contributeur', 'Direction', 'Demandeur'].filter((p) => p.toLowerCase() === String(rc[0] || '').toLowerCase())[0];
        if (r) ch.persona = r;
        const idc = String(rc[1] || '').toLowerCase();
        if (r === 'Contributeur' && CONTRIBUTEURS.some((c) => c.id === idc)) ch.contrib = idc;
      }
      if (pop && !ch.persona && window.history.state && window.history.state.pmolab) ch.persona = 'PMO';
      const persona = ch.persona || st.persona;
      const m = chemin.match(/^([a-z]+)(?:\.([a-z]+))?(?:\/([a-z0-9]+))?$/);
      let cible = null;
      if (m) {
        const dem = m[2] || m[1];
        cible = GROUPES[dem] ? membresGroupe(dem, persona)[0] : dem;
        if (cible === 'demande') {
          const dd = m[3] && DEMANDES.concat(st.nouvelles || []).filter((x) => x.id === m[3]).length ? m[3] : null;
          if (dd) ch.demande = dd; else cible = null;
        } else if (DROIT_ECRAN[cible] || cible === 'fiche') {
          const pid = m[3] && PROJETS.filter((p) => p.id === m[3]).length ? m[3] : null;
          if (m[3] && !pid) cible = null;
          else { ch.focus = pid; if (pid && cible === 'fiche') ch.fiche = pid; }
        } else cible = null;
      }
      const ok = !!cible && this.autorisePour(cible, persona) && (cible !== 'demande' || this.demandeAccessible(ch.demande, persona));
      if (!ok) {
        delete ch.demande; delete ch.fiche; ch.focus = null;
        if (cible) ch.refus = cible; else if (chemin) ch.lienInconnu = ('#' + brut).slice(0, 48);
        cible = ACCUEIL_PERSONA[persona] || 'journee';
        if (!this.autorisePour(cible, persona)) cible = Object.keys(DROIT_ECRAN).filter((k) => this.autorisePour(k, persona))[0] || 'refus';
      }
      const autrePersonne = (ch.persona && ch.persona !== st.persona) || (ch.contrib && ch.contrib !== st.contrib);
      this.aller(cible, Object.assign(autrePersonne ? razPersonne() : {}, ch), { adresse: true });
      return true;
    } catch (e) { return false; }
  }

  componentDidMount() {
    this._mesurer = () => this.setState({ larg: window.innerWidth });
    window.addEventListener('resize', this._mesurer);
    this._mesurer();
    // le raccourci de la palette s'affiche selon le clavier : ⌘K sur Mac, Ctrl K ailleurs
    try { if (/Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent || '')) this.setState({ raccourciPalette: '⌘K' }); } catch (e) {}
    // une ancre, même inconnue, vaut un lien : pas de visite guidée automatique. Seule exception : l'ancre que
    // l'outil a posée lui-même au montage (marquée pmolabAuto dans l'historique), par exemple quand l'aperçu
    // de développement monte l'outil deux fois de suite
    const hist = window.history.state;
    const depuisLien = !!(window.location.hash || '').replace(/^#/, '').trim() && !(hist && hist.pmolabAuto);
    if (!this.lireURL()) {
      this.majURL(true);
      try { if (window.location.hash) window.history.replaceState(Object.assign({}, window.history.state || {}, { pmolabAuto: true }), '', window.location.href); } catch (e) {}
    }
    // Précédent, Suivant ou une ancre changée à la main : l'outil relit l'adresse sans repartir de zéro
    this._surAdresse = () => { if (window.location.hash !== this._hashLu && !this.lireURL(true)) this.aller(ACCUEIL_PERSONA[this.state.persona] || 'journee', {}, { adresse: true }); };
    window.addEventListener('popstate', this._surAdresse);
    window.addEventListener('hashchange', this._surAdresse);
    const auto = depuisLien ? false : (this.props.visiteAuto === undefined ? true : this.props.visiteAuto);
    const chap = Math.max(1, Math.min(CHAPITRES.length, Number(this.props.chapitreInitial || 1))) - 1;
    if (auto) this._tv = setTimeout(() => { if (!this._aInteragi) this.lancerVisite(chap); }, 2200);
    // un clic avant le départ de la visite l'annule : l'utilisateur a déjà pris la main
    this._clicPrecoce = () => { this._aInteragi = true; clearTimeout(this._tv); };
    window.addEventListener('pointerdown', this._clicPrecoce, { once: true });
    // les réglages se ferment au clic en dehors du panneau
    this._clicDehors = (e) => { if (!this.state.reglagesOuverts) return; const t = e.target; if (t && t.closest && t.closest('[data-reglages]')) return; this.setState({ reglagesOuverts: false }); };
    window.addEventListener('pointerdown', this._clicDehors);
    this._clavier = (e) => {
      const t = e.target || {};
      const proche = (sel) => !!(t.closest && t.closest(sel));
      // une liste déroulante (SELECT, combobox, listbox) compte comme une saisie : « v » y choisit une option
      const saisie = t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable || proche('[role="combobox"], [role="listbox"], [role="textbox"]');
      const s = this.state;
      if ((e.metaKey || e.ctrlKey) && !e.altKey && (e.key === 'k' || e.key === 'K')) { e.preventDefault(); this.ouvrirPaletteYco({ journalOuvert: false, notifsOuvert: false }); this.pauseSiVisite(); return; }
      if (e.key === 'Escape') { this.fermerTout(); return; }
      // palette ou export ouverts, saisie en cours, Ctrl, Alt ou Méta : aucun raccourci
      if (s.paletteOuverte || s.exportOuvert || saisie || e.metaKey || e.ctrlKey || e.altKey) return;
      if (s.visActive && e.key === 'ArrowRight') { e.preventDefault(); clearTimeout(this._tv); this.setState({ visPause: true }); this.suivante(); return; }
      if (s.visActive && e.key === 'ArrowLeft') { e.preventDefault(); clearTimeout(this._tv); this.setState({ visPause: true }); this.precedente(); return; }
      // les raccourcis d'une seule touche se coupent dans Réglages (« Raccourcis clavier »)
      if (s.raccourcis === false) return;
      if (s.visActive && e.key === ' ' && !proche('button, a[href], [role="button"], [role="link"], [role="tab"], [role="menuitem"]')) { e.preventDefault(); this.basculerPause(); return; }
      if (e.key === 'j' || e.key === 'J') { this.pauseSiVisite(); this.setState({ journalOuvert: !s.journalOuvert, notifsOuvert: false }); return; }
      if (e.key === 'a' || e.key === 'A') { this.pauseSiVisite(); this.setState({ notifsOuvert: !s.notifsOuvert, journalOuvert: false }); return; }
      if (e.key === 'v' || e.key === 'V') { if (s.visActive) this.quitterVisite(); else this.lancerVisite(0); return; }
      if (e.key >= '1' && e.key <= '7' && s.visActive) { this.lancerVisite(Number(e.key) - 1); return; }
    };
    window.addEventListener('keydown', this._clavier);
  }

  fermerTout() {
    const s = this.state;
    if (s.paletteOuverte || s.exportOuvert || s.journalOuvert || s.notifsOuvert || s.visChoix || s.recu || s.reglagesOuverts || s.pemOuvert) {
      this.setState({ paletteOuverte: false, paletteQ: '', paletteSel: null, exportOuvert: false, journalOuvert: false, notifsOuvert: false, visChoix: false, recu: null, reglagesOuverts: false, pemOuvert: false });
      if (s.paletteOuverte) this.rendreFocusPaletteYco();
    } else if (s.visActive) { this.quitterVisite(); }
  }

  // Palette de recherche : à l'ouverture, on garde l'élément qui avait le focus (bouton « Rechercher », lien du menu…)
  // et le champ prend le focus une fois affiché ; à la fermeture (Échap, clic en dehors), le focus revient à cet élément.
  ouvrirPaletteYco(extra) {
    if (!this.state.paletteOuverte && typeof document !== 'undefined') {
      const a = document.activeElement;
      this._focusAvantPaletteYco = (a && a !== document.body && !(a.hasAttribute && a.hasAttribute('data-palette-champ'))) ? a : null;
    }
    this.setState(Object.assign({ paletteOuverte: true, paletteSel: null }, extra || {}));
    clearTimeout(this._tpYco);
    const poser = (reste) => {
      const c = typeof document !== 'undefined' ? document.querySelector('[data-palette-champ]') : null;
      if (c && c.focus) c.focus();
      else if (reste > 0) this._tpYco = setTimeout(() => poser(reste - 1), 30);
    };
    this._tpYco = setTimeout(() => poser(3), 0);
  }

  rendreFocusPaletteYco() {
    const el = this._focusAvantPaletteYco;
    this._focusAvantPaletteYco = null;
    clearTimeout(this._tpYco);
    if (el && el.focus && typeof document !== 'undefined' && document.contains(el)) setTimeout(() => { if (document.contains(el)) el.focus(); }, 0);
  }

  componentWillUnmount() { clearTimeout(this._t); clearTimeout(this._tv); clearTimeout(this._tr); window.removeEventListener('resize', this._mesurer); window.removeEventListener('pointerdown', this._clicDehors); window.removeEventListener('pointerdown', this._clicPrecoce); window.removeEventListener('keydown', this._clavier); window.removeEventListener('popstate', this._surAdresse); window.removeEventListener('hashchange', this._surAdresse); }

  dureeEtape() { return Math.max(2500, Number(this.props.rythme || 5200)); }

  // Horloge de démonstration : la date reste le 09.09.2026 ; l'heure part de 14:20 et avance de 2 minutes par ligne du journal, sans jamais reculer.
  horodatage(n) {
    const t = 14 * 60 + 20 + 2 * Math.max(0, Math.floor(Number(n) || 0));
    return AUJOURDHUI.slice(0, 5) + ' · ' + ('0' + Math.floor(t / 60)).slice(-2) + ':' + ('0' + (t % 60)).slice(-2);
  }
  // Rang de l'heure du geste en cours. Le compteur du moteur garde l'heure croissante, même quand la visite vide le journal.
  // Un geste partage une seule heure entre son alerte, son message et sa première ligne de journal ; chaque ligne de plus avance de 2 minutes.
  rangHorloge(nouvelleLigne) {
    if (this._rangGeste == null || (nouvelleLigne && this._ligneGeste)) {
      this._rangGeste = Math.max(this.state.journal.length, this._rangSuivant || 0);
      this._rangSuivant = this._rangGeste + 1;
      this._ligneGeste = false;
      clearTimeout(this._tGeste);
      this._tGeste = setTimeout(() => { this._rangGeste = null; }, 0);
    }
    if (nouvelleLigne) this._ligneGeste = true;
    return this._rangGeste;
  }
  horloge() { return this.horodatage(this.rangHorloge(false)); }

  // ref = { demande: id } ou { projet: id } : il sert à ne montrer au Demandeur que les lignes de ses propres demandes.
  tracer(quoi, qui, ref) {
    const quand = this.horodatage(this.rangHorloge(true));
    this.setState((st) => ({ journal: [{ quand: quand, quoi: quoi, qui: qui || nomMoi(st.persona, st.contrib), ref: ref || null, frais: true }].concat(st.journal.map((j) => Object.assign({}, j, { frais: false }))) }));
  }

  // ton 'refus' (4e argument, contrat de la vague 2) : reçu ambre marqué « ! » ; sans lui, reçu vert marqué « ✓ », comme avant
  confirmer(titre, detail, pied, ton) {
    clearTimeout(this._tr);
    const recu = { titre: titre, detail: detail, pied: pied };
    if (ton === 'refus') recu.ton = 'refus';
    this.setState({ recu: recu });
    this._tr = setTimeout(() => this.setState({ recu: null }), 5000);
  }

  lancerVisite(chap) {
    clearTimeout(this._tv);
    // la visite tourne sur une copie : l'état réel est mis de côté à l'entrée et rendu à la sortie
    if (!this.state.visActive) this._avantVisite = Object.assign({}, this.state);
    this.setState({ visActive: true, visPause: false, visChoix: false });
    this.appliquer(chap === undefined ? this.state.visChap : chap, 0);
  }

  appliquer(chap, idx) {
    const ch = CHAPITRES[chap]; if (!ch) return;
    const st = ch.steps[idx]; if (!st) return;
    const base = { visChap: chap, visEtape: idx, ecran: st.e, chargement: false, refus: null, recu: null };
    if (ch.persona) base.persona = ch.persona;
    clearTimeout(this._tr);
    // lot e2e-decisions (outil-moteur-3) : une case du plan jouée par une étape s'ajoute au plan courant, sans effacer les autres saisies
    const pYe2 = st.p && st.p.plan ? Object.assign({}, st.p, { plan: Object.assign({}, this.state.plan, st.p.plan) }) : st.p;
    this.setState(Object.assign(base, pYe2 || {}), () => { if (st.j) this.tracer(st.j); this.planifier(); });
    if (st.p && st.p.recu) this._tr = setTimeout(() => this.setState({ recu: null }), 6000);
  }

  planifier() {
    clearTimeout(this._tv);
    const s = this.state;
    if (!s.visActive || s.visPause) return;
    const ch = CHAPITRES[s.visChap]; if (!ch) return;
    const st = ch.steps[s.visEtape];
    this._tv = setTimeout(() => this.suivante(), (st && st.d) || this.dureeEtape());
  }

  suivante() {
    const s = this.state;
    const ch = CHAPITRES[s.visChap]; if (!ch) return;
    this.appliquer(s.visChap, (s.visEtape + 1) % ch.steps.length);
  }

  precedente() {
    const s = this.state;
    const ch = CHAPITRES[s.visChap]; if (!ch) return;
    this.appliquer(s.visChap, (s.visEtape - 1 + ch.steps.length) % ch.steps.length);
  }

  pauseSiVisite() {
    if (this.state.visActive && !this.state.visPause) {
      clearTimeout(this._tv);
      this.setState({ visPause: true });
    }
  }

  basculerPause() {
    if (this.state.visPause) this.setState({ visPause: false }, () => this.planifier());
    else { clearTimeout(this._tv); this.setState({ visPause: true }); }
  }

  quitterVisite() {
    clearTimeout(this._tv);
    clearTimeout(this._tr);
    // rend l'écran, la personne, le journal, les décisions, les portes et les filtres d'avant la visite ;
    // les préférences réglées pendant la visite (langue, thème, raccourcis, explications) restent
    const avant = this._avantVisite;
    this._avantVisite = null;
    const st = this.state;
    const rendu = avant ? Object.assign({}, avant, { langue: st.langue, clair: st.clair, larg: st.larg, raccourcis: st.raccourcis, raccourciPalette: st.raccourciPalette, explicationsManuel: st.explicationsManuel, mFait: st.mFait, pemOuvert: st.pemOuvert, visChap: st.visChap, visEtape: st.visEtape, sources: st.sources }) : {};
    // ce que la visite a ajouté et qui n'existait pas avant disparaît aussi
    if (avant) Object.keys(st).forEach((k) => { if (!(k in rendu)) rendu[k] = undefined; });
    this.setState(Object.assign(rendu, { visActive: false, visPause: false, visChoix: false, journalOuvert: false, notifsOuvert: false, reglagesOuverts: false, recu: null, chargement: false }), () => this.majURL(true));
  }

  trier(cle) {
    this.setState((s) => ({ tri: cle, sens: s.tri === cle ? -s.sens : 1 }));
  }

  bascule(role, droit) {
    const on = !((this.state.droits[role] || {})[droit]);
    const pm = PERMISSIONS.find((p) => p.cle === droit);
    // Le droit se vérifie au clic, pas seulement en cachant l'écran.
    if (!this.autorisePour('param')) { this.confirmer(GARDE_ADMIN.reserve, 'Administration', GARDE_ADMIN.sansDroit, 'refus'); return; }
    // On ne retire jamais « Admin » à son propre rôle ni au dernier rôle qui le détient : sinon plus personne ne rouvre l'Administration.
    if (droit === 'param' && !on) {
      const tenants = Object.keys(this.state.droits).filter((r) => (this.state.droits[r] || {}).param);
      if (role === ROLE_PERSONA[this.state.persona]) { this.confirmer(GARDE_ADMIN.titre, role, GARDE_ADMIN.propre, 'refus'); return; }
      if (tenants.length <= 1) { this.confirmer(GARDE_ADMIN.titre, role, GARDE_ADMIN.dernier, 'refus'); return; }
    }
    this.setState((s) => {
      const d = Object.assign({}, s.droits);
      d[role] = Object.assign({}, d[role]);
      d[role][droit] = on;
      return { droits: d };
    });
    this.tracer('Droit \u00ab ' + (pm ? pm.nom : droit) + ' \u00bb ' + (on ? 'accord\u00e9 au' : 'retir\u00e9 au') + ' r\u00f4le ' + role);
  }

  majP(cle, id, val) {
    this.setState((s) => {
      const o = {};
      o[cle] = Object.assign({}, s[cle]);
      o[cle][id] = val;
      return o;
    });
  }

  // ---- lot séance : la liste des décisions telle qu'elle est, sans rien écrire dans l'état ----
  // Dossiers du registre avec leur état effectif, décisions de séance du cycle, d'arbitrage et
  // d'engagement. Chacune porte une source, une date, un auteur et dit si elle attend une décision.
  decisionsVivantes(s) {
    const EF = (fr, en) => (s.langue === 'en' ? en : fr);
    const fige = s.cyFige || {};
    const derniere = {};
    Object.keys(fige).forEach((k) => { const f = fige[k]; if (f && f.cle && (!derniere[f.cle] || f.cycle >= derniere[f.cle].cycle)) derniere[f.cle] = f; });
    const voixDe = (f) => { const p = (s.cyPositions || {})[f.cycle + '|' + f.cle] || {}; return MEMBRES_P.map((m) => [m.init, p[m.init] || null]); };
    const seanceDe = (f) => { const c = cycleP(f.cycle); return c.seance ? EF('Comité du ' + c.seance, 'Committee of ' + c.seance) : EF('Séance à fixer', 'Session to be scheduled'); };
    const decisionDe = (f, ops) => {
      const opt = ops.filter((o) => o.id === f.option)[0];
      const reco = ops.filter((o) => o.id === f.reco)[0];
      return {
        quand: seanceDe(f) + EF(' · saisie le ', ' · recorded on ') + f.date,
        instance: EF('Comité de portefeuille · décision enregistrée par ', 'Portfolio committee · decision recorded by ') + f.par,
        retenue: opt ? opt.nom : '—',
        motif: f.issue === 'autre'
          ? EF('Le comité a écarté la recommandation instruite' + (reco ? ' (« ' + reco.nom + ' »)' : '') + '. Motif de l’instruction : ', 'The committee set aside the assessed recommendation' + (reco ? ' (“' + reco.nom + '”)' : '') + '. Assessment reason: ') + (f.motif || '—')
          : (f.motif || '—'),
        ecartees: ops.filter((o) => o.id !== f.option).map((o) => [o.nom, o.id === f.reco ? EF('Recommandée à l’instruction, écartée en séance.', 'Recommended at assessment, set aside in session.') : EF('Non retenue en séance.', 'Not chosen in session.')]),
        voix: voixDe(f),
      };
    };
    const reporteTitre = (f) => EF('Reporté en séance — ', 'Deferred in session — ') + seanceDe(f);
    const reporteTexte = (f) => EF('Le comité n’a pas tranché et demande un complément d’instruction (report saisi le ' + f.date + ' par ' + f.par + '). Le dossier repart en saisine au cycle suivant.', 'The committee did not decide and asked for further assessment (deferral recorded on ' + f.date + ' by ' + f.par + '). The case goes back to referral next cycle.');
    const pendants = {};
    DOSSIERS_P.forEach((x) => { if (x.optsCle && (x.etat === 'instruire' || x.etat === 'seance')) pendants[x.optsCle] = true; });
    // 1. dossiers du registre : état effectif dès qu'une décision de séance est figée
    const dossiers = DOSSIERS_P.map((x) => {
      const attente = x.etat === 'instruire' || x.etat === 'seance';
      const base = Object.assign({}, x, { source: 'registre', projetId: PID_DOSSIER[x.id] || null, date: null, auteur: null, attente: attente });
      const f = x.optsCle && attente ? derniere[x.optsCle] : null;
      if (!f) return base;
      if (f.issue === 'reporte') return Object.assign(base, { etat: 'reporte', date: f.date, auteur: f.par, age: EF('reporté le ', 'deferred on ') + f.date, decAttenteTitre: reporteTitre(f), decAttenteTexte: reporteTexte(f) });
      return Object.assign(base, { etat: 'decide', attente: false, date: f.date, auteur: f.par, age: EF('décidé le ', 'decided on ') + f.date, decision: decisionDe(f, OPTIONS_P[x.optsCle] || []),
        promVideTexte: EF('Décision prise en séance : la promesse se pose au référentiel après signature du procès-verbal, avec un porteur et une date de mesure.', 'Decided in session: the promise is set in the baseline once the minutes are signed, with an owner and a measurement date.') });
    });
    // 2. décisions de séance sur un signal sans dossier en attente au registre
    const seances = SIGNAUX_P.filter((sg) => derniere[sg.id] && !pendants[sg.id]).map((sg) => {
      const f = derniere[sg.id];
      const pid = PID_SIGNAL[sg.id] || null;
      const reporte = f.issue === 'reporte';
      return {
        id: 'cy-' + sg.id, ref: 'DEC-' + cycleP(f.cycle).code + '-' + (11 + SIGNAUX_P.indexOf(sg)), projet: (PROJETS.filter((p) => p.id === pid)[0] || {}).nom || '',
        etat: reporte ? 'reporte' : 'decide', titre: sg.titre, resume: sg.texte, montant: sg.montant, montantCouleur: sg.montantCouleur,
        porteur: CP_PROJET[pid] || '—', age: (reporte ? EF('reporté le ', 'deferred on ') : EF('décidé le ', 'decided on ')) + f.date, declType: sg.type,
        declQuand: sg.quand, declRegle: sg.source, declTexte: sg.texte, declSource: sg.source,
        preuves: sg.preuves.map((p) => Object.assign({ note: '' }, p)),
        optsCle: sg.id, decision: reporte ? null : decisionDe(f, OPTIONS_P[sg.id] || []),
        decAttenteTitre: reporte ? reporteTitre(f) : '', decAttenteTexte: reporte ? reporteTexte(f) : '',
        promesse: null, promVideTexte: EF('La promesse se pose au référentiel après signature du procès-verbal.', 'The promise is set in the baseline once the minutes are signed.'),
        preuve: null, preuveAttenteTexte: EF('La mesure de cette décision est due à J+30 de la séance.', 'This decision is due to be measured 30 days after the session.'),
        source: 'seance', projetId: pid, date: f.date, auteur: f.par, attente: reporte,
      };
    });
    // 3. décisions d'arbitrage du comité (écran Arbitrage)
    const LIB_ARB = { 'Financer': ['Financé', 'Funded'], 'Conditionner': ['Conditionné', 'Conditional'], 'Reporter': ['Reporté', 'Deferred'] };
    const arbitrages = Object.keys(s.decisions || {}).map((pid) => {
      const p = PROJETS.filter((x) => x.id === pid)[0];
      if (!p) return null;
      const v = s.decisions[pid];
      const qui = (s.decideurs || {})[pid];
      const auteur = qui ? (typeof qui === 'string' ? qui : (qui.par || qui.qui || qui.nom || EF('auteur non relevé', 'author not recorded'))) : EF('auteur non relevé', 'author not recorded');
      const date = (qui && typeof qui === 'object' && qui.date) || AUJOURDHUI;
      const lib = LIB_ARB[v] ? EF(LIB_ARB[v][0], LIB_ARB[v][1]) : v;
      // décision n°13 : un report n'est pas une décision sur le fond — « Reporté » comme en séance (ETATS_DOSSIER.reporte),
      // le dossier reste en attente et revient au chef de projet (périmètre « Décisions sur mes projets »)
      const reporteYe2 = v === 'Reporter';
      // relecture audit D1 et D2 : la ligne d'un projet ensuite sorti par le scénario arrêté est remplacée par cet arrêt (sortiParArretYe2)
      const sortiYe2 = sortiParArretYe2(s, pid, EF), attenteYe2 = reporteYe2 && !sortiYe2;
      return {
        id: 'arb-' + pid, ref: 'ARB-2609-' + pid.toUpperCase(), projet: p.nom, etat: attenteYe2 ? 'reporte' : 'decide', titre: EF('Arbitrage 2026 — ', '2026 arbitration — ') + p.nom + ' : ' + lib + (sortiYe2 ? EF(', puis sorti de 2026', ', then taken out of 2026') : ''),
        montant: sortiYe2 ? '—' : p.budget, montantCouleur: sortiYe2 ? 'rgba(255,255,255,0.45)' : (v === 'Reporter' ? AMBER : GREEN), porteur: CP_PROJET[pid] || '—', age: (reporteYe2 ? EF('reporté le ', 'deferred on ') : EF('décidé le ', 'decided on ')) + date + ' · ' + auteur + (sortiYe2 ? ' · ' + sortiYe2 : ''),
        declType: EF('Arbitrage', 'Arbitration'), retenue: lib, decision: null, promesse: null, preuve: null,
        source: 'arbitrage', projetId: pid, date: date, auteur: auteur, attente: attenteYe2,
      };
    }).filter(Boolean);
    // 4. décisions d'engagement prises dans l'outil par la Direction (dossier d'une demande)
    const engagements = DEMANDES.concat(s.nouvelles || []).map((dm) => {
      if (!((s.bc || {})[dm.id] || {}).decision) return null;
      const bc = Object.assign({}, BC_SEED[dm.id] || {}, (s.bc || {})[dm.id] || {});
      const capex = lireNombre(xinFinance(bc.decision) && bc.capexFinanceYe3 ? bc.capexFinanceYe3 : bc.capex); // passe 4 (ye3) : le CAPEX financé, gardé avec la décision
      const auteur = bc.decisionPar || EF('auteur non relevé', 'author not recorded');
      // décision n°13 : un engagement reporté reste en attente (« Reporté »), jusqu'à ce que la Direction tranche de nouveau
      const reporteYe2 = xinReporte(bc.decision);
      return {
        id: 'eng-' + dm.id, ref: 'ENG-' + dm.id.toUpperCase(), projet: dm.demandeur || '', etat: reporteYe2 ? 'reporte' : 'decide', titre: EF('Engagement — ', 'Commitment — ') + dm.nom + ' : ' + bc.decision,
        montant: capex == null ? '—' : fmtNombre(capex, 2) + ' M€', montantCouleur: '#FFFFFF', porteur: dm.demandeur || '—',
        age: bc.decisionDate ? ((reporteYe2 ? EF('reporté le ', 'deferred on ') : EF('décidé le ', 'decided on ')) + bc.decisionDate + ' · ' + auteur) : EF('date non relevée', 'date not recorded'),
        declType: EF('Engagement', 'Commitment'), retenue: bc.decision, decision: null, promesse: null, preuve: null,
        source: 'engagement', demandeId: dm.id, projetId: null, date: bc.decisionDate || null, auteur: auteur, attente: reporteYe2,
      };
    }).filter(Boolean);
    // 5. e2e-158 : le scénario arrêté en séance (écran Scénarios), décision du jour
    return dossiers.concat(seances, arbitrages, engagements, scenarioDecideYe2(s, EF, this._sortieYe2));
  }

  // e2e-158 et décision n°13 : une décision qui n'a pas de fiche au registre (arbitrage, engagement, scénario) s'ouvre sur
  // son écran, la même cible depuis le registre et depuis le COMEX. Rend false pour un dossier qui a sa fiche au registre.
  ouvrirDecisionYe2(s, d) {
    if (d.source === 'arbitrage') { if (this.autorisePour('arbitrage', s.persona) || !d.projetId) this.aller('arbitrage'); else this.aller('fiche', { fiche: d.projetId }); return true; }
    if (d.source === 'engagement') { this.aller('demande', { demande: d.demandeId }); return true; }
    if (d.source === 'scenario') {
      if (this.autorisePour('scenarios', s.persona)) this.aller('scenarios', { scenario: d.scenarioId });
      else if (this.autorisePour('arbitrage', s.persona)) this.aller('arbitrage');
      else if (d.projetId) this.aller('fiche', { fiche: d.projetId });
      else this.aller('portefeuille');
      return true;
    }
    return false;
  }

  pv(s, ecran) {
    const VIS = (c) => visiblePanneau(c, ecran, s.persona);
    const src = s.sources;
    const EF = (fr, en) => (s.langue === 'en' ? en : fr);
    const perimP = perimetreDe(s.persona, s.contrib);
    const dansP = (id) => !perimP || perimP.indexOf(id) !== -1;
    const VIVANTES = this.decisionsVivantes(s);
    const BASE = VIVANTES.filter((x) => dansP(x.projetId));
    const ordre = ['preparer', 'instruire', 'seance', 'tracer', 'mesurer'];
    const idx = ordre.indexOf(s.cyStation);
    const peutTrancherP = droitDe(s, 'arbitrer') && (s.persona === 'Direction' || (s.persona === 'PMO' && !!s.delegation));
    const signataire = nomMoi(s.persona, s.contrib);

    const cycle = s.cyCycle || 0;
    const cyc = cycleP(cycle);
    const cleF = (cle) => cycle + '|' + cle;
    const figeDe = (cle) => (s.cyFige || {})[cleF(cle)] || null;
    const q = (t) => EF('« ' + t + ' »', '“' + t + '”');
    const cycleDe = (c) => c.de + ' ' + c.fr.replace(/^\S+ /, '');
    const seanceCourte = cyc.seance || EF('à fixer', 'to be scheduled');
    const seanceLib = cyc.seance ? EF('Comité du ' + cyc.seance, 'Committee of ' + cyc.seance) : EF('Séance à fixer', 'Session to be scheduled');
    const peutInstruireP = droitDe(s, 'porte');
    const peutRelever = peutInstruireP || peutTrancherP;
    // un signal adopté lors d'un cycle précédent ne revient pas, un risque clos non plus ; un report revient
    const decideAvant = (cle) => Object.keys(s.cyFige || {}).some((k) => { const f = s.cyFige[k]; return f && f.cle === cle && f.cycle < cycle && f.issue !== 'reporte'; });
    const SIG = SIGNAUX_P.filter((x) => !(RISQUE_SIGNAL[x.id] && (s.clos || {})[RISQUE_SIGNAL[x.id]]) && !decideAvant(x.id));
    const motifOk = (cle) => (s.cyMotif[cle] || '').trim().length >= MOTIF_MIN;

    const retenus = SIG.filter((x) => s.cySais[x.id]);
    const nbSais = retenus.length;
    const enjeuNum = retenus.reduce((t, x) => t + (parseFloat(String(x.montant).replace(',', '.')) || 0), 0);
    const instruits = retenus.filter((x) => s.cyReco[x.id] && motifOk(x.id));
    const prets = instruits.length;
    const tranches = instruits.filter((x) => s.cyIssue[x.id]);

    const etatDe = (cle) => {
      if (cle === 'preparer') return nbSais > 0 ? 'livré' : 'à faire';
      if (cle === 'instruire') return (nbSais > 0 && prets === nbSais) ? 'livré' : (nbSais === 0 ? 'en attente' : 'à compléter');
      if (cle === 'seance') return (prets > 0 && tranches.length === prets) ? 'livré' : (prets === 0 ? 'en attente' : 'à tenir');
      if (cle === 'tracer') return tranches.length > 0 ? 'livré' : 'en attente';
      return 'permanent';
    };
    const couleurEtat = (e) => (e === 'livré' ? GREEN : (e === 'permanent' ? CYAN : (e === 'en attente' ? GRIS_P : AMBER)));
    // une station ne s'ouvre que si les précédentes ont livré ; Mesurer juge le cycle précédent et reste ouverte
    const okDe = (cle) => {
      if (cle === 'preparer') return nbSais > 0;
      if (cle === 'instruire') return nbSais > 0 && prets === nbSais;
      if (cle === 'seance') return prets > 0 && tranches.length === prets;
      if (cle === 'tracer') return tranches.length > 0;
      return true;
    };
    const blocage = (cle) => {
      if (cle === 'mesurer') return null;
      for (let j = 0; j < ordre.indexOf(cle); j++) if (!okDe(ordre[j])) return ordre[j];
      return null;
    };
    const NOM_ST = { preparer: ['Préparer', 'Prepare'], instruire: ['Instruire', 'Assess'], seance: ['la séance', 'the session'], tracer: ['Tracer', 'Record'] };
    const raisonDe = (b) => {
      if (b === 'preparer') return EF('Aucun signal retenu : cochez au moins une saisine à la station Préparer.', 'No signal kept: tick at least one referral at the Prepare station.');
      if (b === 'instruire') return (prets === 0 ? EF('Aucun dossier n’est prêt pour la séance. ', 'No case is ready for the session. ') : '') + EF('Chaque saisine retenue doit avoir une option recommandée et un motif d’au moins ' + MOTIF_MIN + ' caractères.', 'Each referral kept needs a recommended option and a reason of at least ' + MOTIF_MIN + ' characters.');
      return EF('Tous les dossiers de la séance doivent être tranchés.', 'Every case on the agenda must be decided.');
    };

    const defSt = [
      ['preparer', 'J−22', 'Préparer', 'Les règles remontent ce qui force une décision.'],
      ['instruire', 'J−7', 'Instruire', 'Des options chiffrées et une recommandation motivée.'],
      ['seance', 'J', 'Séance', 'Un dossier, un temps, une décision tracée.'],
      ['tracer', 'J+1', 'Tracer', 'Le nouveau référentiel et les engagements datés.'],
      ['mesurer', 'J+30', 'Mesurer', 'Les décisions du cycle précédent, à l’épreuve.'],
    ];
    const stations = defSt.map((d) => {
      const e = etatDe(d[0]), c = couleurEtat(e), act = s.cyStation === d[0];
      const b = act ? null : blocage(d[0]);
      return {
        jour: d[1], nom: d[2], sous: d[3], etat: e, pastille: c,
        couleurJour: act ? CYAN : 'rgba(255,255,255,0.42)',
        couleurNom: act ? '#FFFFFF' : 'rgba(255,255,255,0.66)',
        poids: act ? 800 : 600,
        fond: act ? 'rgba(0,217,255,0.10)' : '#100A20',
        filet: act ? CYAN : 'transparent',
        bloque: !!b, curseur: b ? 'not-allowed' : 'pointer', opacite: b ? '0.62' : '1',
        raison: b ? EF('fermée : terminer ' + NOM_ST[b][0], 'closed: finish ' + NOM_ST[b][1]) : '',
        aller: () => { if (b) { this.confirmer(EF('Station fermée', 'Station closed'), d[2], raisonDe(b), 'refus'); return; } this.setState({ cyStation: d[0] }); },
      };
    });

    const signaux = SIG.map((x) => {
      const on = !!s.cySais[x.id];
      const fige = !!s.cyIssue[x.id];
      return Object.assign({}, x, {
        coche: on ? '✓' : '',
        caseBord: on ? CYAN : 'rgba(255,255,255,0.3)',
        caseFond: on ? CYAN : 'transparent',
        fond: on ? 'rgba(0,217,255,0.055)' : '#100A20',
        basculer: () => {
          if (fige) { this.confirmer(EF('Décision figée', 'Decision locked'), x.titre, EF('tranché en séance : le dossier reste à l’ordre du jour du procès-verbal', 'decided in session: the case stays on the minutes'), 'refus'); return; }
          if (!peutInstruireP) { this.confirmer(EF('Préparation réservée', 'Preparation reserved'), x.titre, EF('seul le PMO retient les saisines du cycle', 'only the PMO selects the cycle referrals'), 'refus'); return; }
          this.majP('cySais', x.id, !on);
        },
        srcNom: (SOURCE_SIGNAL[x.id] || [])[1] || '',
        ouvrirSource: () => this.aller((SOURCE_SIGNAL[x.id] || ['portefeuille'])[0]),
      });
    });

    const dossiersInstr = retenus.map((x, i) => {
      const ops = OPTIONS_P[x.id] || [];
      const choisi = s.cyReco[x.id];
      const mot = s.cyMotif[x.id] || '';
      const nb = mot.trim().length;
      const ok = choisi && nb >= MOTIF_MIN;
      const fige = !!s.cyIssue[x.id];
      const peut = !fige && peutInstruireP;
      const verrou = fige ? EF('Tranché en séance : l’instruction est figée avec la décision.', 'Decided in session: the assessment is locked with the decision.') : (peutInstruireP ? '' : EF('Lecture seule : l’instruction appartient au PMO.', 'Read-only: the assessment belongs to the PMO.'));
      const refuse = () => this.confirmer(fige ? EF('Décision figée', 'Decision locked') : EF('Instruction réservée', 'Assessment reserved'), x.titre, verrou, 'refus');
      return {
        num: '0' + (i + 1), titre: x.titre, motif: mot,
        etatTexte: fige ? EF('tranché en séance', 'decided in session') : (ok ? 'prêt pour la séance' : (choisi ? (nb === 0 ? 'motif manquant' : EF('motif trop court — ' + nb + ' / ' + MOTIF_MIN, 'reason too short — ' + nb + ' / ' + MOTIF_MIN)) : 'sans recommandation')),
        etatCouleur: ok ? GREEN : AMBER,
        etatBord: ok ? 'rgba(16,185,129,0.5)' : 'rgba(245,158,11,0.5)',
        motifBord: ok ? 'rgba(16,185,129,0.4)' : 'rgba(255,255,255,0.14)',
        motifTitre: EF('Motif de la recommandation — obligatoire, ' + MOTIF_MIN + ' caractères minimum', 'Reason for the recommendation — required, ' + MOTIF_MIN + ' characters minimum'),
        motifAide: EF('Pourquoi cette option et pas les autres ? (' + MOTIF_MIN + ' caractères minimum)', 'Why this option and not the others? (' + MOTIF_MIN + ' characters minimum)'),
        verrouille: !!verrou, verrouTexte: verrou,
        setMotif: (e) => { if (!peut) { refuse(); return; } this.majP('cyMotif', x.id, e.target.value); },
        motifsTypes: MOTIFS_TYPES_P.map((m) => ({ nom: m, choisir: () => { if (!peut) { refuse(); return; } this.majP('cyMotif', x.id, m); } })),
        options: ops.map((o) => ({
          nom: o.nom, note: o.note,
          marque: choisi === o.id ? 'recommandée' : (o.reco ? 'suggérée' : ''),
          marqueCouleur: choisi === o.id ? CYAN : 'rgba(255,255,255,0.35)',
          bord: choisi === o.id ? CYAN : 'rgba(255,255,255,0.12)',
          fond: choisi === o.id ? 'rgba(0,217,255,0.09)' : 'rgba(255,255,255,0.02)',
          axes: o.axes.map((a) => ({ nom: a[0], valeur: a[1], couleur: a[2] })),
          choisir: () => { if (!peut) { refuse(); return; } this.majP('cyReco', x.id, o.id); },
        })),
      };
    });

    const suivantP = cycleP(cycle + 1) !== cyc ? cycleP(cycle + 1) : null;
    const agenda = instruits.map((x, i) => {
      const ops = OPTIONS_P[x.id] || [];
      const recoOpt = ops.filter((o) => o.id === s.cyReco[x.id])[0] || ops[0];
      const iss = s.cyIssue[x.id];
      const f = figeDe(x.id);
      const optDe = (id) => ops.filter((o) => o.id === id)[0] || null;
      const retenue = f ? optDe(f.option) : (iss === 'reco' ? recoOpt : null);
      const recoNom = f ? ((optDe(f.reco) || {}).nom || '') : (recoOpt ? recoOpt.nom : '');
      const ouvert = s.cyOuvert[x.id] === undefined ? (i === 0 && !iss) : s.cyOuvert[x.id];
      const autreOuvert = !iss && (s.cyAutre || {})[x.id] === '';
      const pid = PID_SIGNAL[x.id] || null;
      // une issue posée est figée : un clic répété n'écrit rien, une reprise passe par une nouvelle saisine
      const decider = (issue, opt) => {
        const st = this.state;
        const deja = st.cyIssue[x.id];
        if (deja) {
          const fg = (st.cyFige || {})[cleF(x.id)];
          if (issue !== deja || (opt && fg && opt.id !== fg.option)) this.confirmer(EF('Décision figée', 'Decision locked'), x.titre, EF('le procès-verbal ne se réécrit pas : une reprise passe par une nouvelle saisine au cycle suivant', 'the minutes are not rewritten: reopening it takes a new referral next cycle'), 'refus');
          return;
        }
        if (!peutTrancherP) { const r = refusTrancherYde(s, EF, x.titre, EF('seule la Direction tranche — ou le PMO sous délégation active', 'only the Executive decides — or the PMO under an active delegation')); this.confirmer(r[0], r[1], r[2], 'refus'); return; }
        const reco = recoOpt ? recoOpt.id : null;
        const option = issue === 'reporte' ? null : (opt ? opt.id : reco);
        const rec = { cle: x.id, cycle: cycle, issue: issue, option: option, reco: reco, motif: (st.cyMotif[x.id] || '').trim(), date: AUJOURDHUI, par: signataire };
        this.setState((s2) => {
          if (s2.cyIssue[x.id]) return {};
          const i2 = Object.assign({}, s2.cyIssue); i2[x.id] = issue;
          const f2 = Object.assign({}, s2.cyFige); f2[cleF(x.id)] = rec;
          const o2 = Object.assign({}, s2.cyOuvert); o2[x.id] = true;
          const a2 = Object.assign({}, s2.cyAutre); delete a2[x.id];
          return { cyIssue: i2, cyFige: f2, cyOuvert: o2, cyAutre: a2 };
        });
        const nomOpt = option ? (optDe(option) || {}).nom : '';
        const quoi = issue === 'reporte' ? EF('reporté au comité suivant', 'deferred to the next committee')
          : (issue === 'reco' ? EF('recommandation adoptée', 'recommendation adopted') : EF('autre option retenue', 'another option chosen')) + (nomOpt ? ' — ' + q(nomOpt) : '');
        this.tracer(EF('Décision de séance — ', 'Session decision — ') + seanceLib + ' — ' + q(x.titre) + ' : ' + quoi, null, { projet: pid });
        this.confirmer(EF('Décision enregistrée', 'Decision recorded'), x.titre, quoi + EF(' · datée du ', ' · dated ') + AUJOURDHUI + EF(', à signer au procès-verbal', ', to be signed in the minutes'));
      };
      const pos = (s.cyPositions || {})[cleF(x.id)] || {};
      const nbRel = MEMBRES_P.filter((m) => pos[m.init]).length;
      const libPos = (v) => { const p = POSITIONS_P.filter((y) => y[0] === v)[0]; return p ? EF(p[0], p[1]) : EF('non relevée', 'not recorded'); };
      const voix = MEMBRES_P.map((m) => {
        const cur = pos[m.init] || null;
        const def = POSITIONS_P.filter((p) => p[0] === cur)[0];
        return {
          init: m.init, nom: m.nom, pastille: m.couleur,
          position: libPos(cur), couleur: def ? def[2] : 'rgba(255,255,255,0.45)',
          bord: def ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.10)',
          choix: POSITIONS_P.map((p) => ({
            nom: EF(p[0], p[1]),
            bord: cur === p[0] ? p[2] : 'rgba(255,255,255,0.16)',
            fond: cur === p[0] ? 'rgba(255,255,255,0.08)' : 'transparent',
            couleur: cur === p[0] ? '#FFFFFF' : 'rgba(255,255,255,0.6)',
            curseur: peutRelever ? 'pointer' : 'not-allowed',
            choisir: () => {
              if (!peutRelever) { this.confirmer(EF('Relevé réservé', 'Recording reserved'), m.nom, EF('les positions sont relevées par le PMO ou par qui tranche la séance', 'positions are recorded by the PMO or by whoever decides the session'), 'refus'); return; }
              const av = (((this.state.cyPositions || {})[cleF(x.id)]) || {})[m.init] || null;
              if (av === p[0]) return;
              this.setState((s2) => { const t2 = Object.assign({}, s2.cyPositions); const c2 = Object.assign({}, t2[cleF(x.id)] || {}); c2[m.init] = p[0]; t2[cleF(x.id)] = c2; return { cyPositions: t2 }; });
              this.tracer(EF('Position relevée — ', 'Position recorded — ') + m.nom + EF(' sur ', ' on ') + q(x.titre) + ' : ' + libPos(p[0]) + (av ? EF(' (modifié : ', ' (changed: ') + libPos(av) + ' → ' + libPos(p[0]) + ')' : ''), null, { projet: pid });
            },
          })),
        };
      });
      return {
        num: '0' + (i + 1), titre: x.titre, duree: '8 min',
        sous: 'porté par le PMO · ' + x.montant + ' en jeu',
        reco: recoNom || '—',
        motif: f ? f.motif : (s.cyMotif[x.id] || ''),
        bord: iss ? 'rgba(255,255,255,0.16)' : 'rgba(0,217,255,0.35)',
        numCouleur: iss ? GREEN : CYAN,
        badge: iss ? (iss === 'reporte' ? 'reporté' : 'tranché') : 'à trancher',
        badgeFond: iss ? (iss === 'reporte' ? 'rgba(245,158,11,0.16)' : 'rgba(16,185,129,0.16)') : 'rgba(0,217,255,0.16)',
        badgeCouleur: iss ? (iss === 'reporte' ? AMBER : GREEN) : CYAN,
        ouvert: ouvert, tranche: !!iss,
        ouvrir: () => this.majP('cyOuvert', x.id, !ouvert),
        decCouleur: iss === 'reporte' ? AMBER : (iss === 'autre' ? VIOLET : GREEN),
        decQuand: f ? (seanceLib + EF(' · saisie le ', ' · recorded on ') + f.date + ' · ' + f.par) : seanceLib,
        decTitre: iss === 'reco' ? 'Adopté — recommandation suivie' : (iss === 'autre' ? 'Adopté — option alternative retenue en séance'
          : (suivantP && suivantP.seanceFr ? (cycle === 0 ? 'Reporté au comité du 22 octobre' : EF('Reporté au comité du ' + suivantP.seanceFr, 'Deferred to the committee of ' + suivantP.seanceEn)) : EF('Reporté au comité suivant', 'Deferred to the next committee'))),
        decTexte: iss === 'reco' ? EF(q(retenue ? retenue.nom : '') + ' est adopté tel qu’instruit. Les engagements partent avec les porteurs et les dates portés au dossier.', q(retenue ? retenue.nom : '') + ' is adopted as assessed. The commitments go out with the owners and dates set in the case.')
          : (iss === 'autre' ? EF('Le comité écarte la recommandation (' + q(recoNom) + ') et retient ' + q(retenue ? retenue.nom : '') + '. L’écart entre instruction et décision est tracé : c’est lui qu’on relira au J+30.', 'The committee sets aside the recommendation (' + q(recoNom) + ') and chooses ' + q(retenue ? retenue.nom : '') + '. The gap between assessment and decision is recorded: it is what we will reread at D+30.')
          : EF('Le comité ne tranche pas et demande un complément d’instruction. Le report est daté : l’exposition court pendant quatre semaines de plus, et cela figure au procès-verbal.', 'The committee does not decide and asks for further assessment. The deferral is dated: the exposure runs for four more weeks, and this is in the minutes.')),
        voix: voix,
        voixTitre: EF('Positions des présents — ' + nbRel + ' / ' + MEMBRES_P.length + ' relevées', 'Attendees’ positions — ' + nbRel + ' / ' + MEMBRES_P.length + ' recorded'),
        issues: [['reco', 'Adopter la recommandation'], ['autre', 'Retenir une autre option'], ['reporte', 'Reporter']].map((b) => {
          const actif = iss === b[0] || (b[0] === 'autre' && autreOuvert);
          return {
            nom: b[1],
            bord: actif ? (b[0] === 'reporte' ? AMBER : (b[0] === 'autre' ? VIOLET : GREEN)) : 'rgba(255,255,255,0.18)',
            fond: actif ? (b[0] === 'reporte' ? 'rgba(245,158,11,0.14)' : (b[0] === 'autre' ? 'rgba(167,139,250,0.14)' : 'rgba(16,185,129,0.14)')) : 'transparent',
            couleur: actif ? '#FFFFFF' : 'rgba(255,255,255,0.7)',
            poids: actif ? 700 : 500,
            // reste-045 : sans le droit de trancher (« Arbitrer », ou PMO sans délégation), l'issue est désactivée et grisée ;
            // la raison est écrite au-dessus des boutons (seanceVerrouTexte) et au survol
            curseur: peutTrancherP ? 'pointer' : 'not-allowed', opacite: peutTrancherP ? 1 : 0.45, raison: peutTrancherP ? '' : verrouSeanceYde(s, EF),
            choisir: !peutTrancherP ? null : () => {
              if (b[0] !== 'autre' || this.state.cyIssue[x.id] || !peutTrancherP) { decider(b[0]); return; }
              // « Retenir une autre option » ouvre le choix parmi les options instruites non recommandées
              const a2 = Object.assign({}, this.state.cyAutre || {});
              if (a2[x.id] === '') delete a2[x.id]; else a2[x.id] = '';
              this.setState({ cyAutre: a2 });
            },
          };
        }),
        autreOuvert: autreOuvert,
        autres: ops.filter((o) => o.id !== (recoOpt ? recoOpt.id : '')).map((o) => ({ nom: EF('Retenir ', 'Choose ') + q(o.nom), choisir: () => decider('autre', o) })),
      };
    });

    // ce que la séance change : calculé depuis les effets chiffrés des options retenues, jamais lu dans le texte
    const adoptes = tranches.filter((x) => s.cyIssue[x.id] === 'reco' || s.cyIssue[x.id] === 'autre');
    let dB = 0, dC = 0, dBen = 0, dEtp = 0, pic = null;
    const engs = [];
    adoptes.forEach((x) => {
      const ops = OPTIONS_P[x.id] || [];
      const f = figeDe(x.id);
      const optId = f ? f.option : (s.cyIssue[x.id] === 'reco' ? s.cyReco[x.id] : (ops.filter((o) => o.id !== s.cyReco[x.id])[0] || {}).id);
      const ch = ops.filter((o) => o.id === optId)[0];
      if (!ch) return;
      dB += ch.dBudget || 0; dC += ch.dCharge || 0; dBen += ch.dBenefice || 0; dEtp += ch.etp || 0;
      if (ch.pic != null) pic = pic == null ? ch.pic : Math.min(pic, ch.pic);
      (ch.engagements || []).forEach((e) => engs.push({ qui: e[0], quoi: e[1], quand: e[2], origine: '↳ ' + x.titre, dateCouleur: CYAN }));
    });
    const nul = (n) => Math.abs(n) < 1e-9;
    const mE = (n) => fmtNombre(n, 2) + ' M€';
    const envAvant = ENVELOPPE.capex + ENVELOPPE.opex;
    const picAvant = picChargeYde(s);
    const picApres = pic == null ? picAvant : pic;
    const benAvant = Object.keys(BENEFICES).reduce((t, k) => t + (BENEFICES[k].attendu || 0), 0);
    const notesCharge = [];
    if (picApres !== picAvant) notesCharge.push(EF('Pic du chef de projet A ramené de ' + picAvant + ' % à ' + picApres + ' % par la décision.', 'Project manager A’s peak brought from ' + picAvant + '% to ' + picApres + '% by the decision.'));
    if (!nul(dC)) notesCharge.push(EF('Charge projet ' + fmtSigne(dC) + ' j à replanifier au plan de charge.', 'Project workload ' + fmtSigne(dC) + ' d to replan in the workload plan.'));
    if (!nul(dEtp)) notesCharge.push(EF(fmtSigne(dEtp, 1) + ' ETP à staffer.', fmtSigne(dEtp, 1) + ' FTE to staff.'));
    const bascules = [
      { nom: 'Enveloppe IT 2026', avant: mE(envAvant), apres: mE(envAvant + dB), couleur: dB > 0 ? RED : (dB < 0 ? GREEN : '#FFFFFF'), note: nul(dB) ? EF('Aucune décision n’a bougé l’enveloppe ce mois-ci.', 'No decision moved the envelope this month.') : EF('Écart de ' + fmtSigne(dB, 2) + ' M€ à porter au référentiel une fois le procès-verbal signé, hors de l’outil.', fmtSigne(dB, 2) + ' M€ gap to carry into the baseline once the minutes are signed, outside the tool.') },
      { nom: 'Charge du mois', avant: picAvant + ' %', apres: picApres + ' %', couleur: picApres > picAvant ? RED : (picApres < picAvant ? GREEN : '#FFFFFF'), note: notesCharge.length ? (picApres === picAvant ? EF('Pic du chef de projet A inchangé. ', 'Project manager A’s peak unchanged. ') : '') + notesCharge.join(' ') : EF('La charge projetée reste inchangée : pic du chef de projet A au plan de charge, S36 à S40.', 'The projected load is unchanged: project manager A’s peak in the workload plan, W36 to W40.') },
      { nom: 'Bénéfices promis', avant: mE(benAvant), apres: mE(benAvant + dBen), couleur: dBen < 0 ? AMBER : (dBen > 0 ? GREEN : '#FFFFFF'), note: nul(dBen) ? EF('Aucune promesse n’a été révisée.', 'No promise was revised.') : EF('Promesse révisée de ' + fmtSigne(dBen, 2) + ' M€, à reporter au suivi des bénéfices une fois le procès-verbal signé, hors de l’outil.', 'Promise revised by ' + fmtSigne(dBen, 2) + ' M€, to carry into benefits tracking once the minutes are signed, outside the tool.') },
    ];

    const evmL = [['Bascule SAP S/4HANA', 'sap'], ['Refonte SIRH', 'sirh'], ['Migration data centre', 'dc'], ['Socle données & reporting', 'data'], ['CRM commerce phase 2', 'crm']].map((x) => { const v = this._evmProjetYe1 ? this._evmProjetYe1({ id: x[1] }) : EVM[x[1]]; return [x[0], v.pv, v.ev, v.ac]; }).map((e) => {
      const spi = e[2] / e[1], cpi = e[2] / e[3];
      const col = (x) => (x >= 1 ? GREEN : (x >= 0.95 ? CYAN : (x >= 0.9 ? AMBER : RED)));
      return { nom: e[0], spi: spi.toFixed(2).replace('.', ','), cpi: cpi.toFixed(2).replace('.', ','), spiCouleur: col(spi), cpiCouleur: col(cpi) };
    });
    const promesses = [['Délai de traitement commande — Portail fournisseurs', 0.60, 0.72, 'Achats · mesuré le 30/06'], ['Temps de production du reporting — Socle données', 0.90, 0.88, 'DSI Data · mesuré le 31/03'], ['Taux de conversion commercial — CRM phase 2', 1.20, 0.45, 'Direction commerciale · mesuré le 05/09']].map((p) => {
      const r = p[2] / p[1];
      const col = r >= 1 ? GREEN : (r >= 0.9 ? CYAN : (r >= 0.6 ? AMBER : RED));
      return { nom: p[0], couleur: col, porteur: p[3], chiffres: p[2].toFixed(2).replace('.', ',') + ' / ' + p[1].toFixed(2).replace('.', ',') + ' M€', barre: Math.min(100, Math.round(r * 100)) + '%' };
    });
    const retours = RETOURS_P.map((r) => Object.assign({}, r, { badgeFond: r.couleur === GREEN ? 'rgba(16,185,129,0.16)' : (r.couleur === RED ? 'rgba(239,68,68,0.16)' : 'rgba(245,158,11,0.16)') }));

    let ok = true, pTexte = '', pBouton = 'Station suivante', pEtiq = 'Porte ouverte';
    if (s.cyStation === 'preparer') {
      ok = nbSais > 0;
      pTexte = ok ? EF(nbSais + ' ' + pluriel(nbSais, 'saisine retenue', 'saisines retenues') + ' pour ' + mE(enjeuNum) + ' en jeu. Les signaux non retenus restent tracés comme écartés au 09/09.', nbSais + ' ' + pluriel(nbSais, 'referral', 'referrals') + ' kept for ' + mE(enjeuNum) + ' at stake. Signals not kept stay recorded as set aside on 09/09.') : 'Aucun signal retenu. Un cycle sans saisine ne produit rien — cochez au moins un signal pour ouvrir l’instruction.';
      pBouton = 'Instruire les saisines';
    } else if (s.cyStation === 'instruire') {
      ok = nbSais > 0 && prets === nbSais;
      const manquants = retenus.filter((x) => !(s.cyReco[x.id] && motifOk(x.id))).map((x) => q(x.titre));
      pTexte = ok ? EF(prets + ' ' + pluriel(prets, 'dossier instruit', 'dossiers instruits') + ' avec option recommandée et motif écrit. L’ordre du jour peut être diffusé.', prets + ' ' + pluriel(prets, 'case', 'cases') + ' assessed with a recommended option and a written reason. The agenda can be circulated.')
        : (nbSais === 0 ? raisonDe('preparer') : EF('Il manque une recommandation ou un motif d’au moins ' + MOTIF_MIN + ' caractères sur : ' + manquants.join(', ') + '. Un dossier sans motif écrit ne passe pas en séance.', 'A recommendation or a reason of at least ' + MOTIF_MIN + ' characters is missing on: ' + manquants.join(', ') + '. A case without a written reason does not go to the session.'));
      pBouton = 'Ouvrir la séance';
    } else if (s.cyStation === 'seance') {
      ok = prets > 0 && tranches.length === prets;
      const reste = prets - tranches.length;
      pTexte = prets === 0 ? EF('Aucun dossier n’est prêt pour la séance : il n’y a rien à trancher. Revenez à Instruire.', 'No case is ready for the session: there is nothing to decide. Go back to Assess.')
        : (ok ? (tranches.length === 1 ? EF('Le dossier est tranché. La séance peut être close et le procès-verbal préparé pour signature.', 'The case is decided. The session can be closed and the minutes prepared for signature.') : EF('Les ' + tranches.length + ' dossiers sont tranchés. La séance peut être close et le procès-verbal préparé pour signature.', 'All ' + tranches.length + ' cases are decided. The session can be closed and the minutes prepared for signature.'))
          : EF('Il reste ' + reste + ' ' + pluriel(reste, 'dossier', 'dossiers') + ' à trancher. Un dossier non tranché repart en saisine au cycle suivant, avec un mois d’exposition en plus.', reste + ' ' + pluriel(reste, 'case is', 'cases are') + ' still to decide. A case left undecided goes back to referral next cycle, with one more month of exposure.'));
      pBouton = 'Clore et tracer';
    } else if (s.cyStation === 'tracer') {
      ok = tranches.length > 0;
      pTexte = ok ? EF('Référentiel à mettre à jour après signature, et ' + engs.length + ' ' + pluriel(engs.length, 'engagement ouvert', 'engagements ouverts') + '. La mesure de ces décisions est due ' + (cyc.mesure ? 'au ' + cyc.mesure : 'à J+30 de la séance') + '.', 'Baseline to update once signed, and ' + engs.length + ' ' + pluriel(engs.length, 'commitment', 'commitments') + ' opened. These decisions are due to be measured ' + (cyc.mesure ? 'on ' + cyc.mesure : '30 days after the session') + '.') : 'Rien n’a été décidé : il n’y a pas de référentiel à mettre à jour.';
      pBouton = 'Aller à la mesure';
    } else {
      pEtiq = 'Le cycle se referme';
      if (suivantP) {
        pTexte = cycle === 0 ? 'Cette station juge le cycle précédent. Le cycle d’octobre s’ouvre sur les signaux que cette mesure vient de produire — dont la promesse CRM non tenue.'
          : EF('Cette station juge le cycle précédent. Le cycle ' + suivantP.de + ' s’ouvre sur les signaux non tranchés et ceux que cette mesure produit.', 'This station judges the previous cycle. The ' + suivantP.deEn + ' cycle opens on the signals left undecided and those this measurement produces.');
        pBouton = EF('Ouvrir le cycle ' + suivantP.de, 'Open the ' + suivantP.deEn + ' cycle');
      } else {
        ok = false;
        pTexte = EF('Le calendrier de la démonstration s’arrête au cycle ' + cycleDe(cyc) + '.', 'The demo calendar stops at the ' + cyc.en + ' cycle.');
        pBouton = EF('Dernier cycle de la démonstration', 'Last cycle of the demo');
      }
    }
    if (!ok) pEtiq = 'Porte fermée';
    // dernière station : ouvrir vraiment le cycle suivant (le cycle courant reste au registre et au journal)
    const ouvrirSuivant = () => {
      const c0 = this.state.cyCycle || 0;
      const nx = cycleP(c0 + 1) !== cycleP(c0) ? cycleP(c0 + 1) : null;
      if (!nx) return;
      if (!droitDe(this.state, 'porte')) { this.confirmer(EF('Ouverture réservée', 'Opening reserved'), EF('Cycle ' + cycleDe(nx), nx.en + ' cycle'), EF('seul le PMO ouvre un nouveau cycle', 'only the PMO opens a new cycle'), 'refus'); return; }
      const nbDec = tranches.filter((x) => s.cyIssue[x.id] !== 'reporte').length, nbRep = nbSais - nbDec;
      this.setState({ cyCycle: c0 + 1, cyStation: 'preparer', cySais: {}, cyReco: {}, cyMotif: {}, cyIssue: {}, cyOuvert: {}, cyAutre: {} });
      this.tracer(EF('Ouverture du cycle ' + cycleDe(nx) + ' — ', 'Opening of the ' + nx.en + ' cycle — ') + EF(nbDec + ' ' + pluriel(nbDec, 'décision figée', 'décisions figées') + ' au cycle précédent, ' + nbRep + ' ' + pluriel(nbRep, 'saisine revient', 'saisines reviennent'), nbDec + ' ' + pluriel(nbDec, 'decision', 'decisions') + ' locked in the previous cycle, ' + nbRep + ' ' + pluriel(nbRep, 'referral comes', 'referrals come') + ' back'), null);
      this.confirmer(EF('Cycle ' + cycleDe(nx) + ' ouvert', nx.en + ' cycle opened'), EF('Séance ', 'Session ') + (nx.seance ? EF('du ' + nx.seance, 'of ' + nx.seance) : EF('à fixer', 'to be scheduled')), EF('les saisines se retiennent à la station Préparer', 'referrals are selected at the Prepare station'));
    };

    // ---- registre : décisions vivantes (séance, arbitrage, engagement), dans le périmètre ----
    const chaineDe = (d) => {
      const f = (d.etat === 'solde' || d.etat === 'mesure') ? 5 : (d.etat === 'decide' ? (d.promesse ? 4 : 3) : 2);
      return ETAPES_CHAINE.map((n, i) => ({ nom: n, fond: i < f ? (d.etat === 'solde' ? GREEN : CYAN) : 'transparent', bord: i < f ? 'transparent' : 'rgba(255,255,255,0.22)' }));
    };
    const filtresDef = [['tous', 'Tous', 'rgba(255,255,255,0.4)'], ['instruire', 'À instruire', AMBER], ['seance', 'En séance', CYAN], ['reporte', 'Reporté', ETATS_DOSSIER.reporte.couleur], ['decide', 'Décidé', VIOLET], ['mesure', 'En mesure', 'rgba(0,217,255,0.55)'], ['solde', 'Soldé', GREEN]];
    const filtres = filtresDef.map((f) => ({
      nom: f[1], pastille: f[2],
      nb: f[0] === 'tous' ? BASE.length : BASE.filter((d) => d.etat === f[0]).length,
      bord: s.cyFiltre === f[0] ? CYAN : 'rgba(255,255,255,0.14)',
      fond: s.cyFiltre === f[0] ? 'rgba(0,217,255,0.10)' : 'transparent',
      poids: s.cyFiltre === f[0] ? 700 : 500,
      choisir: () => this.setState({ cyFiltre: f[0] }),
    }));
    const liste = BASE.filter((d) => s.cyFiltre === 'tous' || d.etat === s.cyFiltre).map((d) => ({
      ref: d.ref, titre: d.titre, montant: d.montant, montantCouleur: d.montantCouleur, porteur: d.porteur, age: d.age, declType: d.declType,
      etatNom: ETATS_DOSSIER[d.etat].nom, etatCouleur: ETATS_DOSSIER[d.etat].couleur,
      chaine: chaineDe(d),
      ouvrir: () => {
        // décision n°13 : un arbitrage reporté revient au chef de projet ; sans accès à l'écran Arbitrage, la ligne ouvre la fiche du projet
        // (arbitrage, engagement et scénario : ouvrirDecisionYe2, même cible qu'au COMEX)
        if (this.ouvrirDecisionYe2(s, d)) return;
        this.setState({ cyDossier: d.id });
      },
    }));
    const mesures = BASE.filter((d) => d.preuve);
    const tenues = mesures.filter((d) => d.preuve.verdict === 'Tenu').length;
    const jauge = Object.keys(ETATS_DOSSIER).map((k) => {
      const n = BASE.filter((d) => d.etat === k).length;
      return { titre: ETATS_DOSSIER[k].nom + ' · ' + n, largeur: (n / Math.max(1, BASE.length) * 100) + '%', couleur: ETATS_DOSSIER[k].couleur };
    });

    const AVEC_FICHE = BASE.filter((x) => x.source === 'registre' || x.source === 'seance');
    const dd = AVEC_FICHE.filter((x) => x.id === s.cyDossier)[0] || null;
    let d = {};
    const nav = [];
    if (dd) {
      const ops = dd.options || OPTIONS_P[dd.optsCle] || [];
      const ret = dd.decision ? dd.decision.retenue : null;
      const f = (dd.etat === 'solde' || dd.etat === 'mesure') ? 5 : (dd.etat === 'decide' ? (dd.promesse ? 4 : 3) : 2);
      d = {
        ref: dd.ref, projet: dd.projet, titre: dd.titre, resume: dd.resume, montant: dd.montant,
        montantCouleur: dd.montantCouleur, montantFilet: dd.montantCouleur, porteur: dd.porteur,
        etatNom: ETATS_DOSSIER[dd.etat].nom, etatCouleur: ETATS_DOSSIER[dd.etat].couleur, etatFond: 'rgba(255,255,255,0.07)',
        chaine: ETAPES_CHAINE.map((n, i) => ({
          num: '0' + (i + 1), nom: n, etat: i < f ? 'fait' : 'à venir',
          filet: i < f ? (dd.etat === 'solde' ? GREEN : CYAN) : 'rgba(255,255,255,0.16)',
          fond: i < f ? 'rgba(0,217,255,0.06)' : '#100A20',
          couleur: i < f ? '#FFFFFF' : 'rgba(255,255,255,0.42)',
          poids: i < f ? 700 : 500,
        })),
        declQuand: dd.declQuand, declRegle: dd.declRegle, declTexte: dd.declTexte, declSource: dd.declSource, preuves: dd.preuves,
        options: ops.map((o) => {
          const est = ret && o.nom === ret;
          return {
            nom: o.nom, note: o.note,
            nomCouleur: est ? '#FFFFFF' : 'rgba(255,255,255,0.88)',
            marque: est ? 'retenue' : (o.reco ? 'recommandée' : ''),
            marqueCouleur: est ? VIOLET : (o.reco ? CYAN : 'rgba(255,255,255,0.3)'),
            bord: est ? VIOLET : (o.reco ? 'rgba(0,217,255,0.4)' : 'rgba(255,255,255,0.12)'),
            fond: est ? 'rgba(167,139,250,0.09)' : 'rgba(255,255,255,0.02)',
            axes: o.axes.map((a) => ({ nom: a[0], valeur: a[1], couleur: a[2] })),
          };
        }),
        decPrise: !!dd.decision, decAttente: !dd.decision,
        decAccent: dd.decision ? VIOLET : AMBER,
        decBord: dd.decision ? 'rgba(167,139,250,0.35)' : 'rgba(245,158,11,0.35)',
        decSousTitre: dd.decision ? 'ce qui a été retenu, et ce qui a été refusé' : 'pas encore prise',
        decQuand: dd.decision ? dd.decision.quand : '',
        decInstance: dd.decision ? dd.decision.instance : '',
        decRetenue: dd.decision ? dd.decision.retenue : '',
        decMotif: dd.decision ? dd.decision.motif : '',
        ecartees: dd.decision ? dd.decision.ecartees.map((e) => ({ nom: e[0], pourquoi: e[1] })) : [],
        voix: dd.decision ? dd.decision.voix.map((p) => {
          const m = MEMBRES_P.filter((mm) => mm.init === p[0])[0];
          const def = POSITIONS_P.filter((y) => y[0] === p[1])[0];
          return { init: p[0], nom: m.nom, position: p[1] ? (def ? EF(def[0], def[1]) : p[1]) : EF('non relevée', 'not recorded'), pastille: m.couleur, bord: 'rgba(255,255,255,0.12)', couleur: p[1] === 'Pour' ? GREEN : (p[1] === 'Contre' ? RED : (p[1] ? AMBER : 'rgba(255,255,255,0.45)')) };
        }) : [],
        decAttenteTitre: dd.decAttenteTitre || '', decAttenteTexte: dd.decAttenteTexte || '',
        promPrise: !!dd.promesse, promVide: !dd.promesse,
        promAccent: dd.promesse ? CYAN : 'rgba(255,255,255,0.35)',
        promIndic: dd.promesse ? dd.promesse.indic : '',
        promMontant: dd.promesse ? dd.promesse.montant : '',
        promDate: dd.promesse ? dd.promesse.date : '',
        promPorteur: dd.promesse ? dd.promesse.porteur : '',
        promCritere: dd.promesse ? dd.promesse.critere : '',
        promVideTexte: dd.promVideTexte || '',
        preuveFaite: !!dd.preuve, preuveAttente: !dd.preuve,
        preuveAccent: dd.preuve ? dd.preuve.couleur : 'rgba(255,255,255,0.35)',
        preuveBord: dd.preuve ? (dd.preuve.couleur === GREEN ? 'rgba(16,185,129,0.35)' : 'rgba(239,68,68,0.35)') : 'rgba(255,255,255,0.10)',
        preuveFond: dd.preuve ? (dd.preuve.couleur === GREEN ? 'rgba(16,185,129,0.16)' : 'rgba(239,68,68,0.16)') : 'transparent',
        preuveChiffre: dd.preuve ? dd.preuve.chiffre : '',
        preuveContre: dd.preuve ? dd.preuve.contre : '',
        preuveVerdict: dd.preuve ? dd.preuve.verdict : '',
        preuveBarre: dd.preuve ? dd.preuve.barre : '0%',
        preuveTexte: dd.preuve ? dd.preuve.texte : '',
        relance: !!(dd.preuve && dd.preuve.relance),
        relanceTexte: dd.preuve && dd.preuve.relance ? dd.preuve.relance : '',
        preuveAttenteTexte: dd.preuveAttenteTexte || '',
      };
      const i2 = AVEC_FICHE.indexOf(dd);
      if (AVEC_FICHE[i2 - 1]) nav.push({ nom: '← ' + AVEC_FICHE[i2 - 1].ref, aller: () => this.setState({ cyDossier: AVEC_FICHE[i2 - 1].id }) });
      if (AVEC_FICHE[i2 + 1]) nav.push({ nom: AVEC_FICHE[i2 + 1].ref + ' →', aller: () => this.setState({ cyDossier: AVEC_FICHE[i2 + 1].id }) });
    }
    const nbRelTot = tranches.reduce((t, x) => t + MEMBRES_P.filter((m) => ((s.cyPositions || {})[cleF(x.id)] || {})[m.init]).length, 0);

    return {
      voirCycle: VIS('cycle') && !s.chargement,
      voirRegistre: VIS('registre') && !s.chargement && !dd,
      voirDossier: VIS('registre') && !s.chargement && !!dd,
      src: src, stations, signaux,
      cycleTitre: EF('Cycle ' + cycleDe(cyc) + ' · ' + (cyc.seance ? 'séance du ' + cyc.seance : 'séance à fixer'), cyc.en + ' cycle · ' + (cyc.seance ? 'session of ' + cyc.seance : 'session to be scheduled')),
      seanceTitre: cyc.seanceFr ? EF('Séance du ' + cyc.seanceFr, 'Session of ' + cyc.seanceEn) : EF('Séance à fixer', 'Session to be scheduled'),
      nbSaisines: nbSais,
      enjeuTotal: mE(enjeuNum),
      enjeuCouleur: enjeuNum > 2 ? RED : (enjeuNum > 0 ? AMBER : 'rgba(255,255,255,0.5)'),
      aPreparer: s.cyStation === 'preparer', aInstruire: s.cyStation === 'instruire',
      aSeance: s.cyStation === 'seance', aTracer: s.cyStation === 'tracer', aMesurer: s.cyStation === 'mesurer',
      dossiersInstr, aucuneSaisine: nbSais === 0,
      allerPreparer: () => this.setState({ cyStation: 'preparer' }),
      allerInstruire: () => this.setState({ cyStation: 'instruire' }),
      allerSeance: () => this.setState({ cyStation: 'seance' }),
      membres: MEMBRES_P, agenda, agendaVide: prets === 0,
      minutesTotal: prets * 8 + 10,
      traiteTexte: tranches.length + ' / ' + prets,
      traiteCouleur: (prets > 0 && tranches.length === prets) ? GREEN : (tranches.length > 0 ? AMBER : 'rgba(255,255,255,0.5)'),
      raisonAgendaVide: nbSais === 0 ? EF('Aucune saisine n’a été retenue à la station Préparer : le comité est sans objet.', 'No referral was selected at the Prepare station: the committee has nothing to decide.') : EF('Des saisines existent mais aucune n’est instruite. Un dossier sans option chiffrée ni motif écrit ne passe pas la porte de la séance.', 'Referrals exist but none is assessed. A case without a costed option and a written reason does not pass the session gate.'),
      rienTrace: tranches.length === 0, quelqueChoseTrace: tranches.length > 0,
      bascules, engagements: engs,
      nbEngagements: engs.length + ' ' + EF(pluriel(engs.length, 'engagement', 'engagements'), pluriel(engs.length, 'commitment', 'commitments')),
      pvTexte: EF('Procès-verbal du ' + seanceCourte + ' · ' + tranches.length + ' ' + pluriel(tranches.length, 'dossier traité', 'dossiers traités') + ', ' + engs.length + ' ' + pluriel(engs.length, 'engagement ouvert', 'engagements ouverts') + ', ' + nbRelTot + ' ' + pluriel(nbRelTot, 'position relevée', 'positions relevées') + ' sur ' + (tranches.length * MEMBRES_P.length) + '. À signer par les présents ; les décisions sont figées et datées du ' + AUJOURDHUI + '. Toute reprise d’une décision passe par une nouvelle saisine.',
        'Minutes of ' + seanceCourte + ' · ' + tranches.length + ' ' + pluriel(tranches.length, 'case', 'cases') + ' handled, ' + engs.length + ' ' + pluriel(engs.length, 'commitment', 'commitments') + ' opened, ' + nbRelTot + ' of ' + (tranches.length * MEMBRES_P.length) + ' ' + pluriel(tranches.length * MEMBRES_P.length, 'position', 'positions') + ' recorded. To be signed by the attendees; decisions are locked and dated ' + AUJOURDHUI + '. Reopening a decision takes a new referral.'),
      retours, evmLignes: evmL, promesses,
      porteCouleur: ok ? CYAN : AMBER,
      porteBord: ok ? 'rgba(0,217,255,0.35)' : 'rgba(245,158,11,0.4)',
      porteFond: ok ? 'rgba(0,217,255,0.14)' : 'transparent',
      porteTexteCouleur: ok ? '#FFFFFF' : AMBER,
      porteCurseur: ok ? 'pointer' : 'not-allowed',
      porteEtiquette: pEtiq, porteTexte: pTexte, porteBouton: pBouton,
      peutReculer: idx > 0,
      reculer: () => this.setState({ cyStation: ordre[Math.max(0, idx - 1)] }),
      avancer: () => { if (!ok) return; if (idx >= 4) { ouvrirSuivant(); return; } this.setState({ cyStation: ordre[Math.min(4, idx + 1)] }); },
      filtres, liste, jauge,
      enAttente: BASE.filter((x) => x.attente).length,
      enJeu: mE(BASE.reduce((t, x) => t + (parseFloat(String(x.montant).replace(',', '.')) || 0), 0)),
      perimTexte: perimP ? EF('Registre restreint à votre périmètre — ' + BASE.length + ' ' + pluriel(BASE.length, 'dossier', 'dossiers') + ' sur ' + VIVANTES.length + '.', 'Register limited to your scope — ' + BASE.length + ' of ' + VIVANTES.length + ' ' + pluriel(VIVANTES.length, 'case', 'cases') + '.') : '',
      perimActif: !!perimP,
      aFiche: !!(dd && dd.projetId), ficheNom: dd ? ('Ouvrir la fiche — ' + dd.projet) : '',
      ouvrirFiche: () => { if (dd && dd.projetId) this.aller('fiche', { fiche: dd.projetId }); },
      tenuTexte: tenues + ' / ' + mesures.length,
      tenuCouleur: (mesures.length > 0 && tenues === mesures.length) ? GREEN : AMBER,
      legende: [{ nom: 'étape franchie', fond: CYAN, bord: 'transparent' }, { nom: 'étape à venir', fond: 'transparent', bord: 'rgba(255,255,255,0.22)' }, { nom: 'dossier soldé', fond: GREEN, bord: 'transparent' }],
      d: d, nav: nav,
      retour: () => this.setState({ cyDossier: null }),
      seanceVerrou: !peutTrancherP, seanceVerrouTexte: verrouSeanceYde(s, EF),
    };
  }

  renderVals() {
    const v = this.calculVals();
    if (this.state.langue !== 'en') return v;
    const out = trad(v);
    out.L = Object.assign({}, LABELS, LABELS_EN);
    // ce que la personne a tapé (recherche, motifs, messages, champs du dépôt) reste tel quel
    garderSaisies(out, v);
    return out;
  }

  calculVals() {
    const s = this.state;
    const ecran = s.ecran;
    const VIS = (c) => visiblePanneau(c, ecran, s.persona);
    const contribCourant = contribDe(s.contrib);
    const perimContrib = perimetreDe('Contributeur', s.contrib);
    // projets sortis du portefeuille 2026 par un scénario arrêté en séance ; l'application est tracée par le chef de projet
    const sortis = (s.scenArrete && s.scenArrete.exclus) || [];
    const estSorti = (id) => sortis.indexOf(id) !== -1;
    const sortieAppliquee = (id) => !!(s.scenApplique && s.scenApplique[id]);
    const actifsPf = PROJETS.filter((p) => !estSorti(p.id));
    const monCourt = contribCourant.nom.charAt(0) + '. ' + contribCourant.nom.split(' ').slice(1).join(' ');
    const mienRisque = (r) => s.persona !== 'Contributeur' || r.owner === monCourt || perimContrib.some((id) => PROJET_RISQUE[id] === r.projet);
    const peutInstruire = droitDe(s, 'porte');
    const peutTrancher = droitDe(s, 'arbitrer') && (s.persona === 'Direction' || (s.persona === 'PMO' && !!s.delegation));
    const craQui = s.persona === 'Contributeur' ? ((droitDe(s, 'validerCra') && s.craConsultee && s.craConsultee.par === s.contrib) ? contribDe(s.craConsultee.qui) : contribCourant) : contribDe(s.craPersonne || 'diallo'); // un contributeur qui a le droit « Valider » peut ouvrir la feuille d'un autre
    const NS = craQui.id === 'diallo' ? '' : craQui.id + '#';
    const refS38 = CHARGE[38];
    const facteur = (ri) => { const base = PLAN_BASE[RESSOURCES[ri]].reduce((t, v) => t + v, 0); const cible = (CHARGE[s.semaine] || CHARGE[38])[ri][1]; return base ? cible / base : 0; };
    const cellePlan = (ri, pi) => {
      const k = 'plan|' + s.semaine + '|' + ri + '|' + pi;
      if (sortieAppliquee(PLAN_PROJETS[pi].id) && s.semaine > (s.scenApplique[PLAN_PROJETS[pi].id].gel || SEMAINE_COMITE_ARB)) return 0;
      if (s.plan[k] !== undefined) return s.plan[k];
      return Math.round(PLAN_BASE[RESSOURCES[ri]][pi] * facteur(ri));
    };
    const listeCharge = RESSOURCES.map((r, ri) => [r, PLAN_PROJETS.reduce((t, _p, pi) => t + cellePlan(ri, pi), 0)]);
    // seuil et interrupteur de la règle « Charge maximale » (Administration) ; un contributeur ne compte que son propre profil
    const surcharges = regleEtat(s, 'charge') ? listeCharge.filter((c) => c[1] > seuilEtat(s, 'charge') && (s.persona !== 'Contributeur' || c[0] === contribCourant.profil)).length : 0;
    const soumis = PROJETS.slice(0, 5);
    const sortisArrete = (s.scenArrete && s.scenArrete.exclus) || [];
    const sortiParScenario = (id) => sortisArrete.indexOf(id) !== -1;
    const enDerive = actifsPf.filter((p) => p.etat === 'Dérive').length;
    let budgetTotal = ''; // « engagés » du COMEX : posé dans le bloc CAPEX / OPEX (engagesYch), même règle que les autres écrans

    const titres = { portefeuille: 'Portefeuille · table', fiche: 'Fiche projet', charge: 'Charge & temps · prévu', risques: 'Registre des risques', arbitrage: 'Décisions · en séance', comex: 'Vue COMEX', import: 'Import de fichier', param: 'Administration & droits', demandes: 'Demandes & portes', demande: 'Fiche de demande', depot: 'Déposer une demande', mesdemandes: 'Mes demandes', route: 'Portefeuille · calendrier', scenarios: 'Scénarios de portefeuille', evm: 'Économie · prévision', journee: 'Pilotage · aujourd\u2019hui', cra: 'Charge & temps · réalisé', matrice: 'Portefeuille · matrice', benefices: 'Économie · valeur constatée', strategie: 'Stratégie DSI', budget: 'Économie · enveloppe', retro: 'Décisions · passées au crible', amorcage: 'Premier jour', mobile: 'En mobilité', cycle: 'Pilotage · le mois', registre: 'Décisions · à instruire', refus: 'Accès refusé' };

    const gateDe = (d) => (s.gates[d.id] === undefined ? d.gate : s.gates[d.id]);
    const DEM_TOUTES = DEMANDES.concat(s.nouvelles || []);
    const etatDe = (d) => ((s.demEtats || {})[d.id] || {}).etat || '';
    const motifDe = (d) => ((s.demEtats || {})[d.id] || {}).motif || '';
    const identite = s.persona === 'Contributeur' ? { nom: contribCourant.nom, service: contribCourant.service, role: contribCourant.role, mail: contribCourant.mail, tel: contribCourant.tel } : (IDENTITES[s.persona] || DEMANDEUR_MOI);
    const bcDe = (id) => Object.assign({}, BC_SEED[id] || {}, (s.bc || {})[id] || {});
    const notationDe = (d) => (s.notation || {})[d.id] || null;
    const valeurDe = (d) => { const n = notationDe(d); return n ? Math.round(NOTE_POND(n.notesV, GRILLE_VALEUR)) : d.valeur; };
    const coutDe = (d) => { const n = notationDe(d); return n ? Math.round(NOTE_POND(n.notesC, GRILLE_COUT)) : d.cout; };
    const enPorte = DEM_TOUTES.filter((d) => gateDe(d) < 4 && etatDe(d) !== 'refusee').length;
    const decisionPrise = (id) => xinFinance(bcDe(id).decision);
    const aEngager = DEM_TOUTES.filter((d) => gateDe(d) === 3 && etatDe(d) !== 'refusee' && etatDe(d) !== 'renvoyee' && !decisionPrise(d.id)).length;
    const estNotee = (d) => !!(notationDe(d) || (DEMANDE_DETAIL[d.id] || {}).notesV);
    const aNoter = DEM_TOUTES.filter((d) => etatDe(d) !== 'refusee' && gateDe(d) < 4 && !estNotee(d)).length;
    const mesDepots = (s.persona === 'Demandeur' ? DEMANDES.filter((d) => d.demandeur === identite.service) : DEMANDES.filter((d) => bcDe(d.id).cp === identite.nom)).concat((s.nouvelles || []).filter((d) => !d._par || d._par === identite.nom));
    const MOISO = (mid) => MOIS_CRA.filter((m) => m.id === mid)[0] || MOIS_CRA[2];
    const estOuvre = (mo, d) => ((((mo.premier - 1 + d - 1) % 7) + 1) <= 5);
    // jour férié de FERIES_2026 (libellé dans la langue choisie), '' sinon
    const ferieDe = (mo, d) => { const f = FERIES_2026[mo.id + '-' + (d < 10 ? '0' : '') + d]; return f ? (s.langue === 'en' ? f[1] : f[0]) : ''; };
    // jours ouvrés : du lundi au vendredi, sans les jours fériés
    const joursOuvres = (mo) => { let n = 0; for (let d = 1; d <= mo.n; d++) { if (estOuvre(mo, d) && !ferieDe(mo, d)) n++; } return n; };
    const hashCra = (str) => { let h = 7; for (let i = 0; i < str.length; i++) { h = (h * 31 + str.charCodeAt(i)) % 9973; } return h; };
    const mappeCra = CRA_MAPPE[craQui.id] || null;
    const remapAvec = (b, mappe) => { if (!b || !mappe) return b; const o = {}; Object.keys(b).forEach((k) => { const t = mappe[k] || k; o[t] = (o[t] || 0) + b[k]; }); return o; };
    const remapCra = (b) => remapAvec(b, mappeCra);
    const baseJour = (mo, d) => remapCra(baseJourBrut(mo, d, craQui.id));
    const lignesToutes = CRA_LIGNES.concat(CRA_LIGNES_EXTRA);
    const craLignes = craQui.craProjets.map((id) => lignesToutes.filter((l) => l.id === id)[0]).filter(Boolean).concat(CRA_LIGNES.filter((l) => l.cat !== 'Projet'));
    const initStatut = CRA_STATUT_INIT[craQui.id] || {};
    // Journée de départ d'un contributeur : férié, mois non ouvert, sinon un tirage propre à la personne.
    // Les trous du 17 et du 24 septembre ne concernent que la feuille en brouillon d'Aïcha Diallo.
    const baseJourBrut = (mo, d, cid) => {
      const qui = cid || 'diallo';
      if (!estOuvre(mo, d)) return null;
      if (ferieDe(mo, d)) return { ferie: 1 };
      if (!mo.rempli) return {};
      if (qui === 'diallo' && mo.id === '2026-09' && d === 17) return { sap: 0.75 };
      if (qui === 'diallo' && mo.id === '2026-09' && d === 24) return { sirh: 0.5 };
      return PROFILS_CRA[hashCra((qui === 'diallo' ? '' : qui + ':') + mo.id + '-' + d) % PROFILS_CRA.length];
    };
    // Feuille de chaque contributeur, quelle que soit la feuille affichée : clé, statut, lignes et totaux.
    const nsDe = (cid) => (cid === 'diallo' ? '' : cid + '#');
    const statutDe = (c, mid) => s.craStatuts[nsDe(c.id) + mid] || (CRA_STATUT_INIT[c.id] || {})[mid] || (MOISO(mid).rempli ? 'Brouillon' : 'À venir');
    const lignesDe = (c) => c.craProjets.concat(CRA_LIGNES.filter((l) => l.cat !== 'Projet').map((l) => l.id));
    const valCraDe = (c, mid, lid, d) => {
      const k = nsDe(c.id) + mid + '|' + lid + '|' + d;
      if (s.craEdits[k] !== undefined) return s.craEdits[k];
      const b = remapAvec(baseJourBrut(MOISO(mid), d, c.id), CRA_MAPPE[c.id] || null);
      return (b && b[lid]) || 0;
    };
    const memoLigne = {};
    const totalLigneDe = (c, mid, lid) => {
      const mk = c.id + '|' + mid + '|' + lid;
      if (memoLigne[mk] !== undefined) return memoLigne[mk];
      const mo = MOISO(mid); let t = 0;
      if (lignesDe(c).indexOf(lid) !== -1) { for (let d = 1; d <= mo.n; d++) { if (estOuvre(mo, d)) t += valCraDe(c, mid, lid, d); } }
      memoLigne[mk] = t;
      return t;
    };
    // jours déclarés sur une feuille, hors jours fériés
    const joursDe = (c, mid) => lignesDe(c).filter((lid) => lid !== 'ferie').reduce((t, lid) => t + totalLigneDe(c, mid, lid), 0);
    const valCra = (mid, lid, d) => valCraDe(craQui, mid, lid, d);
    const totalJourCra = (mid, d) => craLignes.reduce((t, l) => t + valCra(mid, l.id, d), 0);
    const totalLigne = (mid, lid) => totalLigneDe(craQui, mid, lid);
    const statutMois = (mid) => statutDe(craQui, mid);
    // Le consommé additionne les feuilles de toute l'équipe (décision n°13) : il ne dépend pas de la feuille affichée.
    const joursValides = (lid) => CONTRIBUTEURS.reduce((t, c) => t + MOIS_CRA.filter((m) => statutDe(c, m.id) === 'Validé').reduce((u, m) => u + totalLigneDe(c, m.id, lid), 0), 0);
    const joursAttente = (lid) => CONTRIBUTEURS.reduce((t, c) => t + MOIS_CRA.filter((m) => statutDe(c, m.id) === 'Soumis' || statutDe(c, m.id) === 'Renvoyé').reduce((u, m) => u + totalLigneDe(c, m.id, lid), 0), 0);
    const craKe = (id) => joursValides(id) * TJM / 1000;
    const peutRenseignerFiche = (id) => droitDe(s, 'fiche') && jeSuisCp(id) && !estSorti(id);
    const peutChallenger = () => droitDe(s, 'challenger');

    const EF = (fr, en) => (s.langue === 'en' ? en : fr);
    const moi = nomMoi(s.persona, s.contrib);
    const jeSuisCp = (id) => CP_PROJET[id] === moi;
    const champOk = (id, cle) => { const k = id + '|' + cle; return s.ficheChamps[k] !== undefined ? s.ficheChamps[k] : ((FICHE_BASE[id] || []).indexOf(cle) !== -1); };
    const champChall = (id, cle) => { const k = id + '|' + cle; return s.ficheChall[k] !== undefined ? s.ficheChall[k] : (((CHALLENGES_BASE[id] || {})[cle]) || ''); };
    const champVert = (id, cle) => champOk(id, cle) && !champChall(id, cle);
    const completude = (id) => Math.round(CHAMPS_FICHE.filter((c) => champVert(id, c.cle)).length / CHAMPS_FICHE.length * 100);
    const nbChallenges = (id) => CHAMPS_FICHE.filter((c) => champChall(id, c.cle)).length;
    const nbFr = (v) => { const c = Math.round(v * 100), r = Math.abs(c); return fmtNombre(c / 100, r % 100 === 0 ? 0 : (r % 10 === 0 ? 1 : 2)); };
    const jFr = (v) => nbFr(v) + ' j';
    const joursValidesDepuis = (id, mid) => CONTRIBUTEURS.reduce((t, c) => t + MOIS_CRA.filter((m) => statutDe(c, m.id) === 'Valid\u00e9' && m.id > mid).reduce((u, m) => u + totalLigneDe(c, m.id, id), 0), 0);
    const rafRef = (id) => { const e = s.rafEdits['raf|' + id]; return (e !== undefined) ? e : Math.round((RAF_ME[id] || 0) * 1000000 / TJM); };
    const rafDepuis = (id) => (s.rafDepuis[id] || '2026-06');
    const rafDeduit = (id) => joursValidesDepuis(id, rafDepuis(id));
    const rafJours = (id) => Math.max(0, rafRef(id) - rafDeduit(id));
    const consoJours = (id) => Math.round((CONSO_BASE[id] || 0) * 1000000 / TJM) + joursValides(id);
    const chargeInit = (id) => Math.round((CONSO_BASE[id] || 0) * 1000000 / TJM) + Math.round((RAF_ME[id] || 0) * 1000000 / TJM);

    const etatCra = statutMois(s.craMois);
    const beneficesNonTenus = actifsPf.filter((p) => { const b = BENEFICES[p.id]; return b.constate !== null && b.constate < b.attendu * 0.9; }).length;
    const seuilDe = (cle) => { const r = REGLES_BASE.filter((x) => x.cle === cle)[0]; return (s.seuils[cle] !== undefined) ? s.seuils[cle] : r.seuil; };
    const regleActive = (cle) => (s.reglesActives[cle] === undefined ? true : s.reglesActives[cle]);
    const budgetNum = actifsPf.reduce((t, p) => t + parseFloat(p.budget.replace(',', '.')), 0);
    const spiPort = actifsPf.reduce((t, p) => t + EVM[p.id].ev, 0) / Math.max(0.0001, actifsPf.reduce((t, p) => t + EVM[p.id].pv, 0));
    const etpDemandes = actifsPf.reduce((t, p) => t + (ETP[p.id] || 0), 0);
    const chargeCrete = Math.round((etpDemandes / CAPACITE_NETTE) * 100);
    // un levier dont le projet est sorti du portefeuille 2026 ne compte plus (décision provisoire n°8)
    const levierVivant = (l) => !(LEVIER_PROJET[l.id] && estSorti(LEVIER_PROJET[l.id]));
    const gainLevier = (axe) => LEVIERS.filter((l) => s.leviers[l.id] && levierVivant(l)).reduce((t, l) => t + (l[axe] || 0), 0);
    // ---------- CAPEX / OPEX : un seul réel, lu par l'Économie, la Stratégie, la courbe COMEX et le verdict ----------
    // leviers de la Stratégie (gainLevier) et leviers comptables de l'Économie (bGain) se cumulent
    const bGain = (axe) => LEVIERS_BUDGET.filter((l) => s.bLeviers && s.bLeviers[l.id] && levierVivant(l)).reduce((t, l) => t + l[axe], 0);
    const consoProjet = (p) => CONSO_BASE[p.id] + craKe(p.id) / 1000;
    const sortisEco = PROJETS.filter((p) => estSorti(p.id));
    // projets ouverts depuis une demande (d9, puis ceux créés en séance) : leur CAPEX et leur OPEX comptent dans le réel
    const creesEcoYch = projetsCreesDeYch(s);
    // projet sorti : son consommé reste dans le réel (réparti comme son budget) ; seul le non consommé est rendu
    const partConso = (p, nat) => { const b = BUDGET[p.id]; const t = b.capex + b.opex; return t > 0 ? consoProjet(p) * b[nat] / t : 0; };
    const renduDe = (p) => Math.max(0, BUDGET[p.id].capex + BUDGET[p.id].opex - consoProjet(p));
    // lot e2e-decisions (ye2), e2e-158 : la ligne du scénario arrêté au registre (decisionsVivantes) lit le même rendu et le même consommé que la séance
    this._sortieYe2 = { rendu: renduDe, conso: consoProjet };
    const capexBrut = actifsPf.reduce((t, p) => t + BUDGET[p.id].capex, 0) + sortisEco.reduce((t, p) => t + partConso(p, 'capex'), 0) + creesEcoYch.reduce((t, p) => t + montantCreeYch(p.capex), 0);
    const opexBrut = actifsPf.reduce((t, p) => t + BUDGET[p.id].opex, 0) + sortisEco.reduce((t, p) => t + partConso(p, 'opex'), 0) + creesEcoYch.reduce((t, p) => t + montantCreeYch(p.opex), 0);
    // « engagés », une seule règle lue par le COMEX, le Portefeuille, l'Économie et la Stratégie : budgets des projets actifs,
    // projets ouverts depuis une demande compris, plus le consommé des projets sortis. Chaque nature est arrondie au
    // centième comme elle s'affiche : le total égale toujours CAPEX + OPEX lus à l'écran.
    const engagesYch = arrondi2(capexBrut) + arrondi2(opexBrut);
    budgetTotal = fmtNombre(engagesYch, 1) + ' M€';
    const capexReel = capexBrut + gainLevier('capex') + bGain('capex');
    const opexReel = opexBrut + gainLevier('opex') + bGain('opex');
    const reelAxe = { budget: arrondi2(capexReel) + arrondi2(opexReel), qualite: spiPort + gainLevier('qualite'), ressources: chargeCrete + gainLevier('ressources') };
    // budget tenu : chaque nature dans son enveloppe votée (CAPEX 11,0 et OPEX 7,0), donc le total sous 18,0 (même verdict que l'écran Économie)
    const dansLaCible = (cle) => (cle === 'qualite' ? reelAxe.qualite >= 0.95 : (cle === 'budget' ? (arrondi2(capexReel) <= ENVELOPPE.capex && arrondi2(opexReel) <= ENVELOPPE.opex && arrondi2(reelAxe.budget) <= 18.0) : reelAxe.ressources <= 95));
    const axesEnDerive = STRATEGIE.filter((a) => !dansLaCible(a.cle)).length;
    // valeur acquise d'un projet, feuilles de temps validées comprises ; seuils et interrupteurs lus dans les règles d'alerte
    const evmProjet = (p) => { const e = EVM[p.id]; const ac = e.ac + craKe(p.id) / 1000; return { pv: e.pv, ev: e.ev, ac: ac, spi: e.pv ? e.ev / e.pv : 1, cpi: ac ? e.ev / ac : 1 }; };
    // lot chiffres (ye1, outil-moteur-26) : le tableau du cycle (pv) lit la même valeur acquise, feuilles de temps validées comprises
    this._evmProjetYe1 = evmProjet;
    const sousSpi = (v) => regleActive('spi') && arrondi2(v) < seuilDe('spi');
    const sousCpi = (v) => regleActive('cpi') && arrondi2(v) < seuilDe('cpi');
    // TCPI : alerte au-delà de 2 − seuil CPI (1,10 pour un seuil de 0,90)
    const tcpiMax = 2 - seuilDe('cpi');
    const surTcpi = (v) => regleActive('cpi') && arrondi2(v) > arrondi2(tcpiMax);
    // revue de risque dépassée de plus de N jours (règle « revue »), hors risques clos et projets sortis
    const risqueHorsPf = (r) => sortis.some((id) => PROJET_RISQUE[id] === r.projet);
    const revueDepassee = (r) => { const j = joursAvantDemo(r.echeance); return j === null ? !!r.retard : j > seuilDe('revue'); };
    const retards = regleActive('revue') ? RISQUES.filter((r) => !s.clos[r.id] && !risqueHorsPf(r) && revueDepassee(r)).length : 0;
    const aInstruire = DEM_TOUTES.filter((d) => { const g = gateDe(d); return (g === 1 || g === 2) && etatDe(d) !== 'refusee'; }).length;
    const evmAlertes = actifsPf.filter((p) => { const v = evmProjet(p); return sousSpi(v.spi) || sousCpi(v.cpi); }).length;
    // soumis encore à trancher : ni décidés, ni sortis par un scénario arrêté (même définition que aTrancherComite)
    const restantes = soumis.filter((p) => !s.decisions[p.id] && !estSorti(p.id)).length;

    // ---------- CAPEX / OPEX ----------
    // les montants restent des nombres jusqu'ici ; on arrondit et on formate seulement à l'affichage
    const me = (v) => fmtMEur(v, 2);
    const me1 = (v) => fmtMEur(v, 1);
    const ecartCapex = arrondi2(capexReel - ENVELOPPE.capex), ecartOpex = arrondi2(opexReel - ENVELOPPE.opex);
    const plafondEnv = ENVELOPPE.capex + ENVELOPPE.opex;
    // total = somme des deux natures telles qu'elles s'affichent (arrondies au centième), pour la carte comme pour le verdict
    const totalEnv = arrondi2(capexReel) + arrondi2(opexReel), ecartTotal = arrondi2(totalEnv - plafondEnv);
    const chargeCr = capexReel / ENVELOPPE.amort + opexReel;
    const atterrissageDe = (p) => CONSO_BASE[p.id] + craKe(p.id) / 1000 + rafJours(p.id) * TJM / 1000000;
    // atterrissage : projets actifs, plus le consommé des projets sortis (déjà dépensé ; leur reste à faire passe en 2027),
    // plus les projets ouverts depuis une demande, qui n'ont encore rien consommé : leur atterrissage est leur budget
    const attTot = actifsPf.reduce((t, p) => t + atterrissageDe(p), 0) + sortisEco.reduce((t, p) => t + consoProjet(p), 0) + creesEcoYch.reduce((t, p) => t + budgetCreeYch(p), 0);
    const couleurEcartEnv = (v) => (arrondi2(v) > 0 ? RED : (arrondi2(v) < 0 ? GREEN : NEUTRE_ECO));
    const pctBarre = (v, base) => (base > 0 ? Math.min(100, Math.max(0, Math.round((v / base) * 100))) : 0) + '%';
    const consoSortis = sortisEco.reduce((t, p) => t + consoProjet(p), 0), renduSortis = sortisEco.reduce((t, p) => t + renduDe(p), 0);
    const noteSortis = sortisEco.length ? EF(' · dont ' + me(consoSortis) + ' déjà consommés par ' + pluriel(sortisEco.length, 'le projet sorti', 'les ' + sortisEco.length + ' projets sortis') + ' ; ' + me(renduSortis) + ' non engagés rendus', ' · including ' + me(consoSortis) + ' already spent by ' + plurielEn(sortisEco.length, 'the project that left', 'the ' + sortisEco.length + ' projects that left') + '; ' + me(renduSortis) + ' uncommitted returned') : '';
    const budgetKpis = [
      { valeur: me(capexReel), libelle: 'CAPEX engagé', cible: 'enveloppe votée ' + me1(ENVELOPPE.capex), ecart: fmtMEurSigne(ecartCapex), couleur: couleurEcartEnv(ecartCapex), barre: pctBarre(capexReel, ENVELOPPE.capex), source: 'immobilisations : matériel, licences perpétuelles, développements immobilisés' },
      { valeur: me(opexReel), libelle: 'OPEX engagé', cible: 'enveloppe votée ' + me1(ENVELOPPE.opex), ecart: fmtMEurSigne(ecartOpex), couleur: couleurEcartEnv(ecartOpex), barre: pctBarre(opexReel, ENVELOPPE.opex), source: 'charges de l’exercice : abonnements, conseil, hébergement, run' },
      { valeur: me(totalEnv), libelle: 'enveloppe IT 2026', cible: EF('plafond COMEX ', 'COMEX ceiling ') + me1(plafondEnv), ecart: fmtMEurSigne(ecartTotal), couleur: couleurEcartEnv(ecartTotal), barre: pctBarre(totalEnv, plafondEnv), source: EF('CAPEX + OPEX des projets actifs, leviers simulés compris', 'CAPEX + OPEX of active projects, simulated levers included') + noteSortis },
      { valeur: me(attTot), libelle: 'atterrissage prévu', cible: 'consommé + reste à engager réestimé', ecart: fmtMEurSigne(attTot - plafondEnv) + EF(' vs plafond', ' vs ceiling'), couleur: couleurEcartEnv(attTot - plafondEnv), barre: pctBarre(attTot, plafondEnv), source: 'consommé réel + reste à engager déclaré par les chefs de projet — pas la soustraction budget moins consommé' },
      { valeur: me(chargeCr), libelle: 'impact compte de résultat 2026', cible: 'CAPEX amorti sur ' + ENVELOPPE.amort + ' ans + OPEX', ecart: EF('dont ' + me(capexReel / ENVELOPPE.amort) + ' d\u2019amortissement', 'of which ' + me(capexReel / ENVELOPPE.amort) + ' depreciation'), couleur: CYAN, barre: '100%', source: 'CAPEX ÷ ' + ENVELOPPE.amort + ' + OPEX — ce que la DAF constatera réellement cette année' },
    ];
    // un projet sorti reste visible en ligne grisée : seul son consommé compte, réparti comme son budget
    const ligneBudget = (p, sorti) => {
      const b = BUDGET[p.id];
      const conso = consoProjet(p);
      const capex = sorti ? partConso(p, 'capex') : b.capex, opex = sorti ? partConso(p, 'opex') : b.opex;
      const tot = capex + opex;
      const att = sorti ? conso : atterrissageDe(p);
      const derive = arrondi2(att - tot);
      return {
        nom: p.nom,
        nature: sorti ? EF('Sorti du portefeuille 2026 · budget non engagé rendu : ' + me(renduDe(p)) + ' ; le consommé reste dans le réel', 'Left the 2026 portfolio · uncommitted budget returned: ' + me(renduDe(p)) + '; the spend stays in the actuals') : b.nature,
        capex: me(capex), opex: me(opex), total: me(tot),
        partCapex: pctBarre(b.capex, b.capex + b.opex),
        partOpex: pctBarre(b.opex, b.capex + b.opex),
        capexCouleur: arrondi2(capex) === 0 ? 'rgba(255,255,255,0.35)' : '#FFFFFF',
        conso: me(conso), reste: me(tot - conso),
        atterrissage: me(att), raf: sorti ? '—' : me(rafJours(p.id) * TJM / 1000000),
        derive: sorti ? '—' : fmtMEurSigne(derive),
        deriveCouleur: sorti ? NEUTRE_ECO : (derive > 0.03 ? RED : (derive > 0 ? AMBER : (derive < 0 ? GREEN : NEUTRE_ECO))),
        resteCouleur: (tot - conso) < 0 ? RED : 'rgba(255,255,255,0.72)',
        amorti: me(capex / ENVELOPPE.amort),
        opacite: sorti ? '0.5' : '1',
        ouvrir: () => this.aller('fiche', { fiche: p.id }),
      };
    };
    // projet ouvert depuis une demande : une ligne à son budget, rien de consommé ; la ligne ouvre la demande d'origine
    const ligneBudgetCreeYch = (p) => {
      const cx = montantCreeYch(p.capex), ox = montantCreeYch(p.opex), tot = cx + ox;
      return {
        nom: p.nom, nature: EF('Ouvert depuis une demande (porte G4) · fiche projet à produire', 'Opened from a request (gate G4) · project sheet to produce'),
        capex: me(cx), opex: me(ox), total: me(tot), partCapex: pctBarre(cx, tot), partOpex: pctBarre(ox, tot),
        capexCouleur: arrondi2(cx) === 0 ? 'rgba(255,255,255,0.35)' : '#FFFFFF',
        conso: me(0), reste: me(tot), atterrissage: me(tot), raf: '—', derive: '—', deriveCouleur: NEUTRE_ECO, resteCouleur: 'rgba(255,255,255,0.72)',
        amorti: me(cx / ENVELOPPE.amort), opacite: '1',
        ouvrir: () => ouvrirCree(p)(),
      };
    };
    const budgetLignes = actifsPf.map((p) => ligneBudget(p, false)).concat(creesEcoYch.map(ligneBudgetCreeYch), sortisEco.map((p) => ligneBudget(p, true)));
    // réglages réservés : leviers (droit « Arbitrer »), seuils et règles d'alerte (droit « Admin ») ; refus au clic, formule commune
    const peutArbitrerYch = droitDe(s, 'arbitrer'), peutParamYch = droitDe(s, 'param');
    const refuserYch = (cle, objet) => this.confirmer(EF('Action réservée', 'Action reserved'), objet, EF('votre rôle n’a pas le droit « ' + NOM_DROIT[cle] + ' » — à demander à l’administrateur', 'your role lacks the “' + (REFUS_DROIT_EN[cle] || NOM_DROIT[cle]) + '” right — ask the administrator'), 'refus');
    const titreReserveYch = (cle) => EF('Réservé au droit « ' + NOM_DROIT[cle] + ' »', 'Requires the “' + (REFUS_DROIT_EN[cle] || NOM_DROIT[cle]) + '” right');
    const leviersBudget = LEVIERS_BUDGET.map((l) => {
      const on = !!(s.bLeviers && s.bLeviers[l.id]);
      const vivant = levierVivant(l);
      const sg = (v) => (!vivant || arrondi2(v) === 0 ? '—' : fmtMEurSigne(v));
      return {
        nom: l.nom, note: vivant ? l.note : EF('Sans effet : le projet concerné est sorti du portefeuille 2026.', 'No effect: the project concerned left the 2026 portfolio.'),
        capex: sg(l.capex), opex: sg(l.opex),
        capexCouleur: vivant && l.capex < 0 ? GREEN : (vivant && l.capex > 0 ? AMBER : 'rgba(255,255,255,0.42)'),
        opexCouleur: vivant && l.opex < 0 ? GREEN : (vivant && l.opex > 0 ? AMBER : 'rgba(255,255,255,0.42)'),
        etat: on ? 'Retenu' : 'Simuler',
        etatCouleur: on ? GREEN : 'rgba(255,255,255,0.55)',
        fond: on ? 'rgba(16,185,129,0.10)' : '#100A20',
        bord: on ? GREEN : 'rgba(255,255,255,0.10)',
        basculer: () => {
          if (!droitDe(this.state, 'arbitrer')) { refuserYch('arbitrer', EF('levier « ' + l.nom + ' »', 'lever “' + tr(l.nom) + '”')); return; }
          this.setState((st) => { const ll = Object.assign({}, st.bLeviers); ll[l.id] = !(st.bLeviers && st.bLeviers[l.id]); return { bLeviers: ll }; });
        },
        lecture: !peutArbitrerYch, curseur: peutArbitrerYch ? 'pointer' : 'not-allowed', opacite: peutArbitrerYch ? 1 : 0.6, titreGeste: peutArbitrerYch ? '' : titreReserveYch('arbitrer'),
      };
    });
    const nbBLeviers = LEVIERS_BUDGET.filter((l) => s.bLeviers && s.bLeviers[l.id] && levierVivant(l)).length;
    const nbSLeviers = LEVIERS.filter((l) => s.leviers[l.id] && levierVivant(l) && (arrondi2(l.capex || 0) !== 0 || arrondi2(l.opex || 0) !== 0)).length;
    // l'enveloppe est tenue si chaque nature tient son enveloppe votée (le total suit : 11,0 + 7,0 = 18,0)
    const budgetTenu = ecartCapex <= 0 && ecartOpex <= 0 && ecartTotal <= 0;
    const compteurBLeviersV = EF(nbBLeviers + ' ' + pluriel(nbBLeviers, 'levier comptable simulé', 'leviers comptables simulés') + (nbSLeviers ? ' + ' + nbSLeviers + ' ' + pluriel(nbSLeviers, 'levier de la Stratégie', 'leviers de la Stratégie') : '') + ' · CAPEX ' + me(capexReel) + ' / OPEX ' + me(opexReel),
      nbBLeviers + ' ' + plurielEn(nbBLeviers, 'accounting lever simulated', 'accounting levers simulated') + (nbSLeviers ? ' + ' + nbSLeviers + ' ' + plurielEn(nbSLeviers, 'strategy lever', 'strategy levers') : '') + ' · CAPEX ' + me(capexReel) + ' / OPEX ' + me(opexReel));
    const queueBudget = EF(' Un report d’achat déplace la charge sur 2027, une immobilisation la lisse sur cinq ans, un passage en cloud la rend perpétuelle : ce ne sont pas des économies équivalentes.', ' Deferring a purchase moves the charge to 2027, capitalising it spreads it over five years, moving to cloud makes it perpetual: these are not equivalent savings.');
    const titreBudgetV = budgetTenu ? EF('L’enveloppe 2026 est tenue', 'The 2026 envelope holds')
      : (ecartTotal > 0 ? EF('L’enveloppe 2026 est dépassée de ' + me(ecartTotal), 'The 2026 envelope is exceeded by ' + me(ecartTotal))
        : (ecartOpex > 0 ? EF('L’enveloppe 2026 n’est pas tenue : l’OPEX dépasse la sienne de ' + me(ecartOpex), 'The 2026 envelope does not hold: OPEX exceeds its own by ' + me(ecartOpex))
          : EF('L’enveloppe 2026 n’est pas tenue : le CAPEX dépasse la sienne de ' + me(ecartCapex), 'The 2026 envelope does not hold: CAPEX exceeds its own by ' + me(ecartCapex))));
    const verdictBudgetV = budgetTenu
      ? EF('CAPEX et OPEX tiennent chacun leur enveloppe votée. Vérifiez tout de même la nature des leviers retenus : basculer du CAPEX vers l’OPEX soulage l’investissement mais alourdit le compte de résultat, chaque année, sans terme.', 'CAPEX and OPEX each hold their voted envelope. Still check the nature of the levers retained: shifting CAPEX to OPEX relieves investment but weighs on the P&L, every year, with no end.')
      : (ecartCapex > 0 && ecartOpex > 0
        ? EF('Le dépassement porte sur les deux natures : ' + me(ecartCapex) + ' de CAPEX et ' + me(ecartOpex) + ' d’OPEX.', 'The overrun hits both natures: ' + me(ecartCapex) + ' of CAPEX and ' + me(ecartOpex) + ' of OPEX.')
        : (ecartTotal > 0
          ? (ecartCapex > 0
            ? EF('Le dépassement vient du CAPEX seul : ' + me(ecartCapex) + ' au-dessus de son enveloppe, l’OPEX reste dans la sienne.', 'The overrun comes from CAPEX alone: ' + me(ecartCapex) + ' above its envelope, OPEX stays within its own.')
            : EF('Le dépassement vient de l’OPEX seul : ' + me(ecartOpex) + ' au-dessus de son enveloppe, le CAPEX reste dans la sienne.', 'The overrun comes from OPEX alone: ' + me(ecartOpex) + ' above its envelope, CAPEX stays within its own.'))
          : (ecartOpex > 0
            ? EF('Le total CAPEX + OPEX (' + me(totalEnv) + ') reste sous le plafond de ' + me1(plafondEnv) + ', mais l’OPEX dépasse son enveloppe votée de ' + me(ecartOpex) + ' : la marge du CAPEX ne se reporte pas sur l’OPEX, qui charge l’exercice en entier.', 'Total CAPEX + OPEX (' + me(totalEnv) + ') stays under the ' + me1(plafondEnv) + ' ceiling, but OPEX exceeds its voted envelope by ' + me(ecartOpex) + ': the CAPEX margin does not carry over to OPEX, which hits the whole year.')
            : EF('Le total CAPEX + OPEX (' + me(totalEnv) + ') reste sous le plafond de ' + me1(plafondEnv) + ', mais le CAPEX dépasse son enveloppe votée de ' + me(ecartCapex) + ' : la marge de l’OPEX ne finance pas un investissement.', 'Total CAPEX + OPEX (' + me(totalEnv) + ') stays under the ' + me1(plafondEnv) + ' ceiling, but CAPEX exceeds its voted envelope by ' + me(ecartCapex) + ': the OPEX margin does not fund an investment.')))) + queueBudget;

    const methoOn = !!s.methoAppliquee;
    const PHASE_MAP = {};
    METHO_MIGRATION.forEach((m) => { if (m.sur) PHASE_MAP[m.avant] = m.apres; });
    const phaseDe = (ph) => (methoOn && PHASE_MAP[ph]) ? PHASE_MAP[ph] : ph;
    const porteDe = (i) => {
      if (!methoOn) return PORTES[i];
      const p = METHO_DETECTE.portes[i];
      if (!p) return PORTES[i];
      const bout = p.nom.split(' — ');
      return { code: bout[0], nom: bout[1] || p.nom };
    };
    const instanceDe = (mEur) => {
      if (!methoOn) return null;
      const c = METHO_DETECTE.comites.filter((x) => x.tranche.indexOf('au-delà') === 0)[0];
      const d = METHO_DETECTE.comites.filter((x) => x.tranche.indexOf('jusqu') === 0)[0];
      return (mEur > 2 ? c : d) || null;
    };
    const autorise = (cle) => this.autorisePour(cle, s.persona);
    const perim = perimetreDe(s.persona, s.contrib);
    const dansPerim = (id) => !perim || perim.indexOf(id) !== -1;
    const mesProjets = PROJETS.filter((p) => dansPerim(p.id));
    // projets nés d'une demande passée en G4 : ceux du départ (d9) puis ceux créés en séance ; un Contributeur ne voit que les siens
    const projetsCreesTous = creesEcoYch;
    // tout le portefeuille actif (projets du référentiel non sortis + projets ouverts depuis une demande) : COMEX, logo, Stratégie
    const nbPortefeuilleYch = actifsPf.length + projetsCreesTous.length;
    // état affiché d'un projet du portefeuille : un projet créé sans chef de projet est « à surveiller »
    const etatPfYch = (p) => (p.demande ? etatCreeYch(p) : p.etat);
    const mesCrees = projetsCreesTous.filter((p) => s.persona !== 'Contributeur' || p.cp === identite.nom);
    // ce que comptent le menu et les indicateurs du portefeuille : projets actifs de mon périmètre (hors sortis) et projets créés
    const pfActifs = actifsPf.filter((p) => dansPerim(p.id));
    const nbPf = pfActifs.length + mesCrees.length;
    // un risque compte s'il est de mon périmètre, non clos, et si son projet n'est pas sorti du portefeuille 2026
    const risqueSorti = (r) => PROJETS.some((p) => estSorti(p.id) && PROJET_RISQUE[p.id] === r.projet);
    const risqueActif = (r) => mienRisque(r) && !s.clos[r.id] && !risqueSorti(r);
    const mesDossiers = DOSSIERS_P.filter((x) => dansPerim(PID_DOSSIER[x.id]));
    const mesBenefNonTenus = mesProjets.filter((p) => { const b = BENEFICES[p.id]; return !estSorti(p.id) && b && b.constate !== null && b.constate < b.attendu * 0.9; }).length;

    const NAV = [
      { titre: 'Ma demande', items: [
        ['depot', 'Déposer une demande', {}, '', ['Demandeur', 'Contributeur']],
        ['mesdemandes', 'Mes demandes', { Contributeur: 'Demandes que je porte' }, String(mesDepots.length + (s.brouillons || []).filter((b) => (b.par || nomMoi('Demandeur', null)) === nomMoi(s.persona, s.contrib)).length), ['Demandeur', 'Contributeur']],
      ] },
      { titre: 'Piloter', items: [
        ['pilotage', 'Pilotage du mois', { Contributeur: 'Mon pilotage' }, ''],
        ['comex', 'Tableau COMEX', {}, '', ['Direction']],
      ] },
      { titre: 'Cadrer', items: [
        ['strategie', 'Stratégie DSI', {}, axesEnDerive ? String(axesEnDerive) : '', ['PMO', 'Direction']],
        ['demandes', 'Demandes & portes', { Direction: 'Demandes & engagements' }, String(s.persona === 'Direction' ? aEngager : enPorte), ['PMO', 'Direction']],
      ] },
      { titre: 'Conduire', items: [
        ['portefeuille', 'Portefeuille', { Contributeur: 'Mes projets' }, String(nbPf)],
        ['temps', 'Charge & temps', { Contributeur: 'Ma charge & mon temps' }, (s.persona !== 'Direction' && etatCra === 'Brouillon') ? '!' : (surcharges ? String(surcharges) : '')],
        ['risques', 'Risques', { Contributeur: 'Mes risques' }, String(RISQUES.filter(risqueActif).length)],
      ] },
      { titre: 'Décider', items: [
        ['decisions', 'Décisions', { Contributeur: 'Décisions sur mes projets' }, String(this.decisionsVivantes(s).filter((x) => x.attente && dansPerim(x.projetId)).length)],
        ['scenarios', 'Scénarios', {}, String(SCENARIOS.length), ['PMO', 'Direction']],
      ] },
      { titre: 'Rendre compte', items: [
        ['economie', 'Économie du portefeuille', { Contributeur: 'Bénéfices que je porte' }, s.persona === 'Contributeur' ? (mesBenefNonTenus ? String(mesBenefNonTenus) : '') : (budgetTenu ? String(beneficesNonTenus) : '!')],
      ] },
    ];
    const BAS_NAV = [
      ['amorcage', 'Premier jour', {}, '', ['PMO', 'Contributeur']],
      ['param', 'Administration', {}, '', ['PMO']],
    ];
    const cleReelle = (k) => (GROUPES[k] ? membresGroupe(k, s.persona)[0] : k);
    const lisible = (it) => (it[2] && it[2][s.persona]) || it[1];
    const ouvert = (it) => (s.persona === 'Demandeur'
      ? (!!it[4] && it[4].indexOf('Demandeur') !== -1)
      : (!it[4] || it[4].indexOf(s.persona) !== -1)) && autorise(cleReelle(it[0]));

    const actif = groupeDe(ecran) || (ecran === 'fiche' ? 'portefeuille' : ecran);
    const style = (cle) => ({
      couleur: actif === cle ? '#FFFFFF' : 'rgba(255,255,255,0.62)',
      actif: actif === cle ? 'true' : 'false',
      poids: actif === cle ? 700 : 500,
      fond: actif === cle ? 'rgba(0,217,255,0.12)' : 'transparent',
      filet: actif === cle ? CYAN : 'transparent',
      ombre: actif === cle ? 'inset 12px 0 26px -14px rgba(0,217,255,0.9)' : 'none',
    });
    const menu = NAV.map((g) => ({
      titre: g.titre,
      items: g.items.filter(ouvert).map((it) => Object.assign({
        cle: it[0], nom: lisible(it), badge: it[3],
        badgeCouleur: it[0] === 'temps' ? AMBER : 'rgba(255,255,255,0.4)',
        aller: () => this.aller(cleReelle(it[0])),
      }, style(it[0]))),
    })).filter((g) => g.items.length > 0);
    const menuBas = BAS_NAV.filter(ouvert).map((it) => Object.assign({ nom: lisible(it), aller: () => this.aller(cleReelle(it[0])) }, style(it[0])));

    const LIB_SECTION = { cycle: 'Le mois', journee: 'Aujourd\u2019hui', budget: 'Enveloppe engagée et consommée', evm: 'Prévision à terminaison', benefices: 'Valeur constatée' };
    const rangSection = (c) => {
      const m = membresGroupe(groupeDe(c), s.persona);
      return m.length > 1 ? (m.indexOf(c) + 1) + ' · ' + LIB_SECTION[c] : '';
    };
    const sepPilotage = membresGroupe('pilotage', s.persona).length > 1;
    const sepEconomie = membresGroupe('economie', s.persona).length > 1;

    const gActif = groupeDe(ecran);
    const membresActifs = gActif ? membresGroupe(gActif, s.persona).filter((c) => autorise(c)) : [];
    const ongletsVisibles = !!gActif && !EMPILE[gActif] && membresActifs.length > 1 && !s.chargement;
    const onglets = ongletsVisibles ? membresActifs.map((c) => {
      const on = ecran === c || (ecran === 'fiche' && c === 'portefeuille');
      return {
        nom: (NOM_ONGLET[c] || [c, ''])[0],
        note: (NOM_ONGLET[c] || ['', ''])[1],
        couleur: on ? '#FFFFFF' : 'rgba(255,255,255,0.58)',
        noteCouleur: on ? 'rgba(0,217,255,0.85)' : 'rgba(255,255,255,0.32)',
        poids: on ? 800 : 500,
        filet: on ? CYAN : 'transparent',
        fond: on ? 'rgba(0,217,255,0.07)' : 'transparent',
        choisir: () => this.aller(c),
      };
    }) : [];
    const contributeurs = CONTRIBUTEURS.map((c) => {
      const on = s.persona === 'Contributeur' && s.contrib === c.id;
      const nbProjetsYco = perimetreDe('Contributeur', c.id).length;
      return {
        id: c.id, nom: c.nom, init: c.init, role: EF(c.role + ' \u00b7 ' + nbProjetsYco + ' ' + pluriel(nbProjetsYco, 'projet', 'projets'), tr(c.role) + ' \u00b7 ' + nbProjetsYco + ' ' + plurielEn(nbProjetsYco, 'project', 'projects')),
        bord: on ? CYAN : 'rgba(255,255,255,0.16)', fond: on ? 'rgba(0,217,255,0.16)' : 'transparent', poids: on ? 700 : 500,
        choisir: () => { if (on) return; const cible = this.autorisePour(s.ecran, 'Contributeur') ? s.ecran : 'journee'; this.aller(cible, Object.assign(razPersonne(), { persona: 'Contributeur', contrib: c.id })); },
      };
    });
    const personas = ['PMO', 'Contributeur', 'Direction', 'Demandeur'].map((p) => ({
      nom: p,
      bord: s.persona === p ? CYAN : 'rgba(255,255,255,0.16)',
      fond: s.persona === p ? 'rgba(0,217,255,0.16)' : 'transparent',
      poids: s.persona === p ? 700 : 500,
      choisir: () => { if (s.persona === p) return; const cible = ACCUEIL_PERSONA[p] || 'journee'; this.aller(this.autorisePour(s.ecran, p) ? s.ecran : cible, Object.assign(razPersonne(), { persona: p })); },
    }));

    // ---------- portefeuille ----------
    // recherche sans accents ni majuscules, sur le projet, son service et son chef de projet
    const q = sansAccent(s.q);
    // les projets créés entrent dans la liste AVANT le filtre et le tri : ils se trient comme les autres
    const sourcePf = mesProjets.concat(mesCrees.map((p) => Object.assign({}, p, { _cree: true })));
    let lignes = sourcePf.filter((p) => {
      const okQ = !q || sansAccent(p.nom + ' ' + p.owner + ' ' + (p._cree ? p.cp : (CP_PROJET[p.id] || ''))).indexOf(q) !== -1;
      const okE = s.etatFiltre === 'Tous' || ((p._cree ? etatCreeYch(p) : p.etat) === s.etatFiltre && !estSorti(p.id));
      return okQ && okE && (!s.focus || p.id === s.focus);
    });
    const cle = s.tri;
    lignes = lignes.slice().sort((a, b) => {
      if (cle === 'nom') return a.nom.localeCompare(b.nom) * s.sens;
      return (a[cle] - b[cle]) * s.sens;
    });
    const fleche = (c) => (s.tri === c ? (s.sens === 1 ? '↑' : '↓') : '');

    // ligne d'un projet créé : pas encore de fiche projet, la ligne ouvre la demande d'origine quand on y a accès
    const ouvrirCree = (p) => () => {
      if (this.demandeAccessible(p.demande)) { this.aller('demande', { demande: p.demande }); return; }
      this.confirmer(EF('Fiche projet à produire', 'Project sheet to produce'), p.nom, EF('la demande d’origine se consulte avec le PMO', 'the original request is held by the PMO'));
    };
    const ligneCree = (p) => ({
      nom: p.nom, phase: phaseDe(p.phase), etat: etatCreeYch(p),
      // chef de projet nommé, ou son absence en ambre ; la condition de financement en note
      cpVisible: true, cpTexte: aCpCreeYch(p) ? EF('chef de projet : ', 'project manager: ') + p.cp : EF('chef de projet à affecter', 'project manager to assign'),
      cpCouleur: aCpCreeYch(p) ? 'rgba(255,255,255,0.55)' : AMBER,
      conditionVisible: !!p.condition, conditionTexte: p.condition ? EF('financé sous condition : ', 'funded with a condition: ') + p.condition : '',
      owner: p.owner + (p.depuis ? EF(' · projet ouvert le ' + p.depuis.slice(0, 5), ' · project opened on ' + p.depuis.slice(0, 5)) : EF(' · issu de la demande', ' · from the request')) + EF(' — fiche projet à produire, la ligne ouvre la demande', ' — project sheet to produce, the row opens the request'),
      opacite: 1, etatCouleur: ETAT_COULEUR[etatCreeYch(p)] || CYAN, charge: '0 %', barre: '0%', chargeCouleur: CYAN, ecart: '0 j', ecartCouleur: GREEN,
      budget: budgetCreeYch(p) > 0 ? fmtMEur(budgetCreeYch(p), 1) : '—',
      ouvrir: ouvrirCree(p),
    });
    const lignesVues = lignes.map((p) => (p._cree ? ligneCree(p) : {
      nom: p.nom, phase: phaseDe(p.phase),
      owner: estSorti(p.id) ? (p.owner + EF(' · sorti du portefeuille 2026 le ' + JOUR_YE2 + ', à confirmer au comité du 18.09 · ajustements appliqués · ', ' · out of the 2026 portfolio on ' + JOUR_YE2 + ', to be confirmed at the committee of 18.09 · adjustments applied · ') + (sortieAppliquee(p.id) && s.scenApplique[p.id].lu ? EF('lu par ', 'read by ') + CP_PROJET[p.id] : EF('à lire par ', 'to be read by ') + CP_PROJET[p.id])) : p.owner,
      etat: estSorti(p.id) ? EF('Sorti · 2027', 'Out · 2027') : p.etat,
      etatCouleur: estSorti(p.id) ? 'rgba(255,255,255,0.45)' : ETAT_COULEUR[p.etat],
      opacite: estSorti(p.id) ? 0.55 : 1,
      charge: p.charge + ' %', barre: Math.min(100, p.charge) + '%',
      chargeCouleur: p.charge > 100 ? RED : (p.charge >= 90 ? AMBER : CYAN),
      ecart: (p.ecart > 0 ? '+' : '') + p.ecart + ' j',
      ecartCouleur: p.ecart > 5 ? RED : (p.ecart > 0 ? AMBER : GREEN),
      budget: p.budget,
      ouvrir: () => this.aller('fiche', { fiche: p.id }),
    }));
    // pied du tableau : lignes affichées sur tout ce que la vue peut montrer ; le périmètre de travail se dit et se retire
    const nbVuePf = mesProjets.length + mesCrees.length;
    const focusNomPf = s.focus ? ((PROJETS.filter((p) => p.id === s.focus)[0] || {}).nom || '') : '';
    const compteurPf = EF(lignesVues.length + ' ' + pluriel(lignesVues.length, 'projet affiché', 'projets affichés') + ' sur ' + nbVuePf, lignesVues.length + ' ' + pluriel(lignesVues.length, 'project shown', 'projects shown') + ' of ' + nbVuePf)
      + (focusNomPf ? EF(' · vue limitée au projet « ' + focusNomPf + ' »', ' · view limited to the project “' + focusNomPf + '”') : '');
    // liste vide : on dit ce qui la vide (recherche, état, périmètre de travail), sans guillemets vides
    const messageVidePf = s.q.trim()
      ? EF('La recherche « ' + s.q.trim() + ' » ne renvoie rien avec l’état sélectionné. Élargissez la recherche ou repassez sur tous les états.', 'The search “' + s.q.trim() + '” returns nothing with the selected status. Widen the search or switch back to all statuses.')
      : (focusNomPf
        ? EF('La vue est limitée au projet « ' + focusNomPf + ' », qui n’est pas à cet état. Retirez le périmètre ou repassez sur tous les états.', 'The view is limited to the project “' + focusNomPf + '”, which is not at this status. Remove the scope or switch back to all statuses.')
        : EF('Aucun projet à cet état dans votre périmètre. Repassez sur tous les états.', 'No project at this status in your scope. Switch back to all statuses.'));

    const filtres = ['Tous', 'Tenu', 'Surveiller', 'Dérive'].map((f) => ({
      nom: f,
      bord: s.etatFiltre === f ? CYAN : 'rgba(0,217,255,0.35)',
      fond: s.etatFiltre === f ? 'rgba(0,217,255,0.16)' : 'transparent',
      poids: s.etatFiltre === f ? 700 : 500,
      choisir: () => this.setState({ etatFiltre: f }),
    }));

    // composition du portefeuille actif : parts arrondies au plus fort reste, pour que leur somme fasse 100 %
    // même base que « engagés » : projets actifs, projets ouverts depuis une demande (leur nature), consommé des projets sortis
    const natBud = Object.keys(CIBLE_MIX).map((n) => actifsPf.filter((p) => NATURE[p.id] === n).reduce((t, p) => t + BUDGET[p.id].capex + BUDGET[p.id].opex, 0)
      + projetsCreesTous.filter((p) => natureCreeYch(p) === n).reduce((t, p) => t + budgetCreeYch(p), 0)
      + sortisEco.filter((p) => NATURE[p.id] === n).reduce((t, p) => t + consoProjet(p), 0));
    const natTotYch = natBud.reduce((t, b) => t + b, 0);
    const natBrut = natBud.map((b) => (natTotYch > 0 ? (b / natTotYch) * 100 : 0));
    const natPct = natBrut.map((v) => Math.floor(v));
    const natCible = natTotYch > 0 ? Math.round(natBrut.reduce((t, v) => t + v, 0)) : 0;
    natBrut.map((v, i) => ({ i: i, reste: v - Math.floor(v) })).sort((a, b) => b.reste - a.reste)
      .slice(0, Math.max(0, natCible - natPct.reduce((t, v) => t + v, 0))).forEach((x) => { natPct[x.i] += 1; });
    const parNature = Object.keys(CIBLE_MIX).map((n, i) => {
      const bud = natBud[i];
      const pct = natPct[i];
      const ec = pct - CIBLE_MIX[n];
      return { nom: n, pct: pct + ' %', larg: pct + '%', couleur: MIX_COULEUR[n], budget: fmtMEur(bud, 1),
        cible: 'cible ' + CIBLE_MIX[n] + ' %', ecart: (ec === 0 ? '0' : fmtSigne(ec, 0)) + ' pts',
        ecartCouleur: Math.abs(ec) <= 5 ? GREEN : (Math.abs(ec) <= 12 ? AMBER : RED) };
    });
    // une nature hors de la tolérance de 5 points compte, qu'elle soit en orange ou en rouge
    const horsCible = parNature.filter((n) => n.ecartCouleur !== GREEN).length;
    const attenteMoy = Math.round(soumis.reduce((t, p) => t + (ATTENTE[p.id] || 0), 0) / Math.max(1, soumis.length));
    const attenteMax = Math.max.apply(null, soumis.map((p) => ATTENTE[p.id] || 0));
    // source du compte « tout le portefeuille » (COMEX) : lignes importées, sorties actées, projets nés d'une demande
    const srcLignes = (sortis.length
      ? EF(PROJETS.length + ' lignes importées − ' + sortis.length + ' ' + pluriel(sortis.length, 'sortie actée', 'sorties actées') + ' le ' + JOUR_YE2 + ', à confirmer au comité du 18.09', PROJETS.length + ' imported rows − ' + sortis.length + ' ' + plurielEn(sortis.length, 'removal', 'removals') + ' agreed on ' + JOUR_YE2 + ', to be confirmed at the committee of 18.09')
      : EF('lignes du portefeuille importé', 'rows of the imported portfolio'))
      + (projetsCreesTous.length ? EF(' + ' + projetsCreesTous.length + ' ' + pluriel(projetsCreesTous.length, 'projet né', 'projets nés') + ' d’une demande passée en G4', ' + ' + projetsCreesTous.length + ' ' + plurielEn(projetsCreesTous.length, 'project', 'projects') + ' born from a request past G4') : '');
    // source de « engagés » : la règle unique, dite en clair (le consommé des projets sortis seulement s'il y en a)
    const srcEngagesYch = EF('budgets des ' + nbPortefeuilleYch + ' ' + pluriel(nbPortefeuilleYch, 'projet actif', 'projets actifs'), 'budgets of the ' + nbPortefeuilleYch + ' active ' + plurielEn(nbPortefeuilleYch, 'project', 'projects'))
      + (sortisEco.length ? EF(' + ' + me(consoSortis) + ' déjà consommés par ' + pluriel(sortisEco.length, 'le projet sorti', 'les ' + sortisEco.length + ' projets sortis'), ' + ' + me(consoSortis) + ' already spent by ' + plurielEn(sortisEco.length, 'the project that left', 'the ' + sortisEco.length + ' projects that left')) : '');
    // indicateurs de l'écran : même base que le menu (projets actifs de mon périmètre + projets créés), comme « Mes projets » pour un Contributeur
    const pfKpi = pfActifs.concat(mesCrees);
    // un Contributeur lit le budget de ses projets ; le PMO et la Direction lisent « engagés », la règle unique
    const budgetPf = perim ? pfKpi.reduce((t, p) => t + (p.demande ? budgetCreeYch(p) : BUDGET[p.id].capex + BUDGET[p.id].opex), 0) : engagesYch;
    const aArbitrerPf = soumis.filter((p) => dansPerim(p.id) && !s.decisions[p.id] && !estSorti(p.id)).length;
    const srcPf = (s.persona === 'Contributeur'
      ? EF('vos projets actifs', 'your active projects')
      : (sortis.length
        ? EF(PROJETS.length + ' lignes importées − ' + sortis.length + ' ' + pluriel(sortis.length, 'sortie actée', 'sorties actées') + ' le ' + JOUR_YE2 + ', à confirmer au comité du 18.09', PROJETS.length + ' imported rows − ' + sortis.length + ' ' + plurielEn(sortis.length, 'removal', 'removals') + ' agreed on ' + JOUR_YE2 + ', to be confirmed at the committee of 18.09')
        : EF('lignes du portefeuille importé', 'rows of the imported portfolio')))
      + (mesCrees.length ? EF(' + ' + mesCrees.length + ' ' + pluriel(mesCrees.length, 'projet né', 'projets nés') + ' d’une demande passée en G4', ' + ' + mesCrees.length + ' ' + plurielEn(mesCrees.length, 'project', 'projects') + ' born from a request past G4') : '');
    const kpis = [
      { valeur: String(nbPf), libelle: EF(pluriel(nbPf, 'projet', 'projets'), plurielEn(nbPf, 'project', 'projects')), couleur: '#FFFFFF', filet: CYAN, source: srcPf },
      { valeur: String(pfKpi.filter((p) => etatPfYch(p) === 'Dérive').length), libelle: 'en dérive', couleur: RED, filet: RED, source: EF('état saisi par le chef de projet', 'status entered by the project manager') },
      { valeur: fmtNombre(budgetPf, 1) + ' M€', libelle: 'engagés', couleur: '#FFFFFF', filet: CYAN, source: perim ? EF('somme des budgets des ' + nbPf + ' ' + pluriel(nbPf, 'projet', 'projets'), 'sum of the budgets of the ' + nbPf + ' ' + plurielEn(nbPf, 'project', 'projects')) : srcEngagesYch },
      { valeur: String(aArbitrerPf), libelle: 'à arbitrer', couleur: CYAN, filet: CYAN, source: EF('projets soumis au comité du 18.09, ni tranchés ni sortis', 'projects submitted to the 18.09 committee, neither settled nor removed') },
    ];
    // une décision reste due tant que le projet soumis n'est ni tranché ni sorti par un scénario arrêté
    const decisionsDues = soumis.filter((p) => !s.decisions[p.id] && !estSorti(p.id)).length;
    const comexTitre = decisionsDues === 0
      ? EF('Portefeuille 2026 — aucune décision due', 'Portfolio 2026 — no decision due')
      : EF('Portefeuille 2026 — ' + decisionsDues + (decisionsDues > 1 ? ' décisions dues' : ' décision due'), 'Portfolio 2026 — ' + decisionsDues + (decisionsDues > 1 ? ' decisions due' : ' decision due'));
    const comexKpis = [
      { valeur: String(nbPortefeuilleYch), libelle: EF(pluriel(nbPortefeuilleYch, 'projet au portefeuille', 'projets au portefeuille'), plurielEn(nbPortefeuilleYch, 'project in the portfolio', 'projects in the portfolio')), couleur: '#FFFFFF', ombre: 'none', source: srcLignes, aller: () => this.aller('portefeuille', { etatFiltre: 'Tous' }) },
      { valeur: String(enDerive), libelle: 'en dérive', couleur: RED, ombre: '0 0 26px rgba(239,68,68,0.55)', source: 'état saisi par le chef de projet', aller: () => this.aller('portefeuille', { etatFiltre: 'Dérive' }) },
      { valeur: budgetTotal, libelle: 'engagés', couleur: '#FFFFFF', ombre: 'none', source: srcEngagesYch, aller: () => this.aller('budget') },
      { valeur: String(decisionsDues), libelle: 'décisions dues', couleur: CYAN, ombre: '0 0 26px rgba(0,217,255,0.7)', source: EF('projets soumis au comité du 18.09, sans issue en séance (un report en est une) ni sortis', 'projects submitted to the 18.09 committee, with no outcome in session (a deferral is one) and not removed'), aller: () => this.aller('arbitrage') },
    ];
    // courbe COMEX : projets actifs seulement (décision provisoire n°8)
    const evmPV = actifsPf.reduce((t, p) => t + EVM[p.id].pv, 0), evmEV = actifsPf.reduce((t, p) => t + EVM[p.id].ev, 0);
    const ratioAv = evmPV ? evmEV / evmPV : 1;
    const evmBudget = actifsPf.reduce((t, p) => t + BUDGET[p.id].capex + BUDGET[p.id].opex, 0);
    const xMois = (i) => Math.round(70 + i * 79.27);
    const moisCourantIdx = 8;
    // la courbe passe par le planifié réel du mois (valeur planifiée ÷ budget) et atteint 100 % en décembre
    const penteAv = (evmPV > 0 && evmBudget > 0) ? Math.log(evmPV / evmBudget) / Math.log((moisCourantIdx + 1) / 12) : 1;
    const pctPlan = (i) => 100 * Math.pow((i + 1) / 12, penteAv);
    const pctReel = (i) => pctPlan(i) * ratioAv;
    const yPlan = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => Math.round(272 - pctPlan(i) * 2.52));
    const yReel = (i) => Math.round(272 - pctReel(i) * 2.52);
    const avPrevu = Math.round(pctPlan(moisCourantIdx)), avReel = Math.round(pctReel(moisCourantIdx));
    const comexPrevu = yPlan.map((y, i) => xMois(i) + ',' + y).join(' ');
    const comexReel = yPlan.slice(0, moisCourantIdx + 1).map((y, i) => xMois(i) + ',' + yReel(i)).join(' ');
    const comexX = xMois(moisCourantIdx), comexYPlan = yPlan[moisCourantIdx], comexYReel = yReel(moisCourantIdx);
    const comexEcart = (avReel < avPrevu ? '−' : '+') + Math.abs(avPrevu - avReel) + ' pts';
    // la courbe ne suit que les projets qui ont une valeur acquise : la légende le dit, et rappelle le compte du portefeuille
    const comexLegende = EF('Prévu ' + avPrevu + ' % contre réalisé ' + avReel + ' % en septembre — valeur planifiée et valeur acquise rapportées au budget des ' + actifsPf.length + ' ' + pluriel(actifsPf.length, 'projet suivi', 'projets suivis') + ' en valeur acquise' + (nbPortefeuilleYch !== actifsPf.length ? ' (sur ' + nbPortefeuilleYch + ' au portefeuille)' : ''),
      'Planned ' + avPrevu + '% against actual ' + avReel + '% in September — planned and earned value over the budget of the ' + actifsPf.length + ' ' + plurielEn(actifsPf.length, 'project', 'projects') + ' tracked in earned value' + (nbPortefeuilleYch !== actifsPf.length ? ' (out of ' + nbPortefeuilleYch + ' in the portfolio)' : ''));
    const dusCx = this.decisionsVivantes(s).filter((x) => x.attente);
    // décision n°13 : un report reste en attente au registre. Le titre garde son compte (« décisions dues ») et dit les reports ;
    // au-delà des 3 dossiers affichés, « +N » dit combien de dossiers restent au registre, et combien sont reportés
    const reportesCxYe2 = dusCx.filter((x) => x.etat === 'reporte').length, reportesPlusYe2 = dusCx.slice(3).filter((x) => x.etat === 'reporte').length;
    const comexTitreYe2 = comexTitre + (reportesCxYe2 ? EF(' · ' + reportesCxYe2 + ' ' + pluriel(reportesCxYe2, 'reportée en attente', 'reportées en attente'), ' · ' + reportesCxYe2 + ' deferred, still pending') : '');
    const comexPlus = dusCx.length > 3 ? EF('+' + (dusCx.length - 3) + ' ' + pluriel(dusCx.length - 3, 'dossier', 'dossiers') + ' au registre des décisions', '+' + (dusCx.length - 3) + ' more ' + plurielEn(dusCx.length - 3, 'case', 'cases') + ' in the decision register') + (reportesPlusYe2 ? EF(', dont ' + reportesPlusYe2 + ' ' + pluriel(reportesPlusYe2, 'reporté', 'reportés'), ', ' + reportesPlusYe2 + ' of them deferred') : '') : '';
    const comexDossiers = dusCx.slice(0, 3).map((x, i) => ({
      num: EF('Dossier ', 'Case ') + (i + 1), titre: x.titre, sous: x.projet + ' · ' + x.montant + ' · ' + EF('porté par ', 'carried by ') + x.porteur,
      etat: x.etat === 'reporte' ? (x.source === 'engagement' ? EF('reporté au dossier d’engagement', 'deferred in the commitment file') : EF('reporté en séance', 'deferred in session')) : (x.etat === 'seance' ? EF('à trancher en séance', 'to settle in session') : EF('en instruction', 'under assessment')),
      etatCouleur: x.etat === 'reporte' ? ETATS_DOSSIER.reporte.couleur : (x.etat === 'seance' ? CYAN : 'rgba(255,255,255,0.55)'),
      ouvrir: () => { if (!this.ouvrirDecisionYe2(s, x)) this.aller('registre', { cyDossier: x.id }); },
    }));

    // ---------- fiche ----------
    const p0 = PROJETS.filter((p) => p.id === s.fiche)[0] || PROJETS[0];
    // l'écart de budget se lit sur l'atterrissage : (consommé + reste à engager) rapporté au budget voté
    const budgetP0 = BUDGET[p0.id].capex + BUDGET[p0.id].opex;
    const ecartBudP0 = Math.round((atterrissageDe(p0) / budgetP0 - 1) * 100);
    // jalons propres au projet : passés en vert, le prochain coloré selon l'écart de délai, les suivants grisés
    const rangJour = (d) => d.slice(3, 5) + d.slice(0, 2);
    const jalonsP0 = JALONS_FICHE[p0.id] || [];
    const jalonPasse = (j) => rangJour(j[2]) < rangJour(AUJOURDHUI);
    const prochainP0 = jalonsP0.filter((j) => !jalonPasse(j))[0];
    const risquesP0 = RISQUES.filter((r) => r.projet === PROJET_RISQUE[p0.id] && !s.clos[r.id]);
    const fiche = {
      nom: p0.nom, owner: p0.owner, phase: phaseDe(p0.phase), etat: estSorti(p0.id) ? EF('Sorti · 2027', 'Out · 2027') : p0.etat, etatCouleur: estSorti(p0.id) ? 'rgba(255,255,255,0.45)' : ETAT_COULEUR[p0.etat],
      maj: '08.09.2026', budget: p0.budget,
      conso: (CONSO_BASE[p0.id] + craKe(p0.id) / 1000).toFixed(2).replace('.', ',') + ' M€',
      consoCra: CRA_PROJETS.indexOf(p0.id) === -1 ? EF('aucune saisie en feuille de temps sur ce projet', 'no timesheet entry on this project')
        : EF('dont ' + Math.round(craKe(p0.id)) + ' k€ saisis en feuille de temps sur la période', 'of which ' + Math.round(craKe(p0.id)) + ' k€ entered on timesheets over the period'),
      consoBarre: Math.min(100, Math.round(((CONSO_BASE[p0.id] + craKe(p0.id) / 1000) / parseFloat(p0.budget.replace(',', '.'))) * 100)) + '%',
      capex: BUDGET[p0.id].capex.toFixed(2).replace('.', ',') + ' M€',
      opex: BUDGET[p0.id].opex.toFixed(2).replace('.', ',') + ' M€',
      partCapex: Math.round((BUDGET[p0.id].capex / (BUDGET[p0.id].capex + BUDGET[p0.id].opex)) * 100) + '%',
      partOpex: Math.round((BUDGET[p0.id].opex / (BUDGET[p0.id].capex + BUDGET[p0.id].opex)) * 100) + '%',
      nature: BUDGET[p0.id].nature,
      amorti: EF(fmtMEur(BUDGET[p0.id].capex / ENVELOPPE.amort, 2) + ' d\u2019amortissement par an sur ' + ENVELOPPE.amort + ' ans · ' + fmtMEur(BUDGET[p0.id].opex, 2) + ' de charge dès cette année',
        fmtMEur(BUDGET[p0.id].capex / ENVELOPPE.amort, 2) + ' of depreciation a year over ' + ENVELOPPE.amort + ' years · ' + fmtMEur(BUDGET[p0.id].opex, 2) + ' of expense from this year'),
      ecartBudget: estSorti(p0.id) ? EF('rendu', 'returned') : ((ecartBudP0 > 0 ? '+' : (ecartBudP0 < 0 ? '−' : '')) + Math.abs(ecartBudP0) + ' %'),
      ecartCouleur: estSorti(p0.id) ? 'rgba(255,255,255,0.5)' : (ecartBudP0 > 5 ? RED : (ecartBudP0 > 0 ? AMBER : GREEN)),
      // projet sorti : les jalons restants sont suspendus (→ 2027), les risques ouverts gelés
      jalons: estSorti(p0.id) ? jalonsP0.slice(0, 3).map((j) => (jalonPasse(j)
        ? { nom: EF(j[0], j[1]), date: j[2], couleur: GREEN, dateCouleur: 'rgba(255,255,255,0.6)' }
        : { nom: EF(j[0] + ' — suspendu → 2027', j[1] + ' — suspended → 2027'), date: '2027', couleur: 'rgba(255,255,255,0.25)', dateCouleur: 'rgba(255,255,255,0.45)' })).concat([
        { nom: EF('Clôture 2026 — décision du ' + JOUR_YE2 + ', à confirmer au comité du 18.09', '2026 closure — decision of ' + JOUR_YE2 + ', to be confirmed at the committee of 18.09'), date: AUJOURDHUI.slice(0, 5), couleur: CYAN, dateCouleur: CYAN },
      ]) : jalonsP0.map((j) => ({
        nom: EF(j[0], j[1]), date: j[2],
        couleur: jalonPasse(j) ? GREEN : (j === prochainP0 ? (p0.ecart > 5 ? RED : AMBER) : 'rgba(255,255,255,0.3)'),
        dateCouleur: jalonPasse(j) ? 'rgba(255,255,255,0.6)' : (j === prochainP0 ? (p0.ecart > 5 ? RED : BLANC) : 'rgba(255,255,255,0.6)'),
      })),
      risques: risquesP0.length === 0 ? [{ nom: EF('Aucun risque ouvert sur ce projet', 'No open risk on this project'), niveau: EF('Néant', 'None'), couleur: GREEN }] : risquesP0.map((r) => (estSorti(p0.id) ? { nom: r.nom, niveau: EF('Gelé', 'Frozen'), couleur: 'rgba(255,255,255,0.45)' } : { nom: r.nom, niveau: r.niveau, couleur: NIVEAU_COULEUR[r.niveau] })),
      cp: CP_PROJET[p0.id],
      completude: completude(p0.id) + ' %',
      completudeBarre: completude(p0.id) + '%',
      completudeCouleur: completude(p0.id) >= 85 ? GREEN : (completude(p0.id) >= 60 ? AMBER : RED),
      chargeInit: jFr(chargeInit(p0.id)),
      consoJours: jFr(consoJours(p0.id)),
      rafJours: jFr(rafJours(p0.id)),
      attJours: jFr(consoJours(p0.id) + rafJours(p0.id)),
      attCout: ((consoJours(p0.id) + rafJours(p0.id)) * TJM / 1000000).toFixed(2).replace('.', ',') + ' M\u20ac',
      avancement: (consoJours(p0.id) + rafJours(p0.id)) > 0 ? Math.round(consoJours(p0.id) / (consoJours(p0.id) + rafJours(p0.id)) * 100) + ' %' : '0 %',
      avancementBarre: (consoJours(p0.id) + rafJours(p0.id)) > 0 ? Math.round(consoJours(p0.id) / (consoJours(p0.id) + rafJours(p0.id)) * 100) + '%' : '0%',
      ecartCharge: (function () { const e = consoJours(p0.id) + rafJours(p0.id) - chargeInit(p0.id); return (e > 0 ? '+' : (e < 0 ? '\u2212' : '')) + jFr(Math.abs(e)); })(),
      ecartChargeCouleur: (function () { const e = consoJours(p0.id) + rafJours(p0.id) - chargeInit(p0.id); return e > 30 ? RED : (e > 0 ? AMBER : GREEN); })(),
      rafDeduitTexte: (function () { const LM = {"2026-06":"juin","2026-07":"juillet","2026-08":"août","2026-09":"septembre","2026-10":"octobre","2026-11":"novembre"}; const d = rafDeduit(p0.id); return d > 0 ? ('\u2212 ' + jFr(d) + ' retir\u00e9s du reste \u00e0 faire depuis la r\u00e9estimation de ' + (LM[rafDepuis(p0.id)] || '')) : 'aucune consommation valid\u00e9e depuis la derni\u00e8re r\u00e9estimation'; })(),
    };

    // ---------- charge ----------
    const semaines = [36, 37, 38, 39, 40].map((n) => ({
      nom: libSemCourt(n),
      bord: s.semaine === n ? CYAN : 'rgba(0,217,255,0.35)',
      fond: s.semaine === n ? 'rgba(0,217,255,0.16)' : 'transparent',
      choisir: () => this.setState({ semaine: n }),
    }));
    // seuil de la règle « Charge maximale » (Administration) ; les projets se comptent dans le plan de la semaine
    const seuilCharge = seuilEtat(s, 'charge');
    const regleCharge = regleEtat(s, 'charge');
    const fmtPct = (v) => fmtNombre(v, Math.round(v * 10) % 10 === 0 ? 0 : 1) + ' %';
    const profils = listeCharge.map((c, ri) => {
      const nbP = PLAN_PROJETS.filter((_p, pi) => cellePlan(ri, pi) > 0).length;
      const sur = regleCharge && c[1] > seuilCharge;
      return {
        nom: c[0], pct: fmtPct(c[1]), barre: Math.min(100, Math.round(c[1] * 0.89)) + '%',
        couleur: sur ? RED : (c[1] >= 90 ? AMBER : CYAN),
        texte: sur ? RED : (c[1] >= 90 ? AMBER : BLANC),
        projets: nbP === 0 ? EF('aucune affectation cette semaine', 'no assignment this week') : EF('engagé sur ' + nbP + ' ' + pluriel(nbP, 'projet', 'projets'), 'assigned to ' + nbP + ' ' + pluriel(nbP, 'project', 'projects')),
      };
    });
    const surchargesEquipe = regleCharge ? listeCharge.filter((c) => c[1] > seuilCharge).length : 0;
    const monProfilCharge = listeCharge.filter((c) => c[0] === contribCourant.profil)[0];
    const semaineCharge = EF(' sur la semaine du ', ' in the week of ') + libSem(s.semaine);
    const alerteCharge = !regleCharge
      ? EF('Règle « Charge maximale » désactivée dans l\u2019administration : aucune surcharge signalée', '\u201cMaximum load\u201d rule switched off in administration: no overload flagged')
      : (s.persona === 'Contributeur'
        ? (monProfilCharge
          ? (surcharges > 0
            ? EF('Votre profil (' + monProfilCharge[0] + ') est au-delà de ' + seuilCharge + ' %', 'Your profile (' + tr(monProfilCharge[0]) + ') is above ' + seuilCharge + '%')
            : EF('Votre profil (' + monProfilCharge[0] + ') n\u2019est pas en surcharge', 'Your profile (' + tr(monProfilCharge[0]) + ') is not overloaded'))
            + semaineCharge + (surchargesEquipe > surcharges ? EF(' · ' + (surchargesEquipe - surcharges) + ' ' + pluriel(surchargesEquipe - surcharges, 'autre profil', 'autres profils') + ' de l\u2019équipe au-delà', ' · ' + (surchargesEquipe - surcharges) + ' other team ' + pluriel(surchargesEquipe - surcharges, 'profile', 'profiles') + ' above') : '')
          : EF('Votre profil n\u2019est pas dans le plan de charge', 'Your profile is not in the workload plan') + semaineCharge)
        : (surcharges > 0
          ? EF(surcharges + ' ' + pluriel(surcharges, 'profil clé', 'profils clés') + ' sur ' + RESSOURCES.length + ' au-delà de ' + seuilCharge + ' %', surcharges + ' key ' + pluriel(surcharges, 'profile', 'profiles') + ' of ' + RESSOURCES.length + ' above ' + seuilCharge + '%') + semaineCharge
          : EF('Aucune surcharge', 'No overload') + semaineCharge));
    // décision n°9 : le plan suit 6 profils clés ; la demande totale (Stratégie, Scénarios) compte tous les projets actifs.
    // Règle 10d : les projets ouverts depuis une demande (d9, ceux créés en séance) comptent aussi, comme dans le menu
    // Portefeuille ; ceux qui n'ont pas encore de charge saisie (aucun ETP) sont dits à part.
    const projetsChargeYtt = actifsPf.concat(projetsCreesTous.filter((p) => !estSorti(p.id)));
    const sansChargeYtt = projetsChargeYtt.filter((p) => !((ETP[p.id] || 0) > 0)).length;
    const chargePerimetre = EF(RESSOURCES.length + ' profils clés suivis dans ce plan nominatif. La Stratégie et les Scénarios comptent toute la demande : ' + fmtNombre(etpDemandes, 1) + ' ETP pour ' + projetsChargeYtt.length + ' ' + pluriel(projetsChargeYtt.length, 'projet actif', 'projets actifs') + (sansChargeYtt > 0 ? ', dont ' + sansChargeYtt + ' sans charge saisie' : '') + ', sur ' + fmtNombre(CAPACITE_NETTE, 1) + ' ETP nets.', RESSOURCES.length + ' key profiles tracked in this named plan. Strategy and Scenarios count the whole demand: ' + fmtNombre(etpDemandes, 1) + ' FTE for ' + projetsChargeYtt.length + ' active ' + plurielEn(projetsChargeYtt.length, 'project', 'projects') + (sansChargeYtt > 0 ? ', of which ' + sansChargeYtt + ' with no workload entered' : '') + ', against ' + fmtNombre(CAPACITE_NETTE, 1) + ' net FTE.');

    // ---------- risques ----------
    const critFiltre = s.critFiltre;
    // périmètre de travail : un projet sans risque au registre (Portail, CRM, Socle, Schéma directeur) n'en montre aucun
    const rFocus = s.focus ? (PROJET_RISQUE[s.focus] || '') : null;
    const risquesBase = RISQUES.filter((r) => mienRisque(r) && (critFiltre === 'Tous' || r.niveau === critFiltre) && (rFocus === null || r.projet === rFocus));
    const risques = risquesBase.map((r) => {
      const clos = !!s.clos[r.id];
      // projet sorti du portefeuille 2026 : le risque reste lisible, grisé, gelé, hors des compteurs et de la matrice
      const sorti = risqueSorti(r);
      return {
        nom: r.nom, projet: sorti ? r.projet + EF(' · sorti du portefeuille 2026', ' · out of the 2026 portfolio') : r.projet, owner: r.owner, echeance: r.echeance,
        niveau: sorti ? EF('Gelé', 'Frozen') : (clos ? 'Clos' : r.niveau),
        couleur: sorti ? 'rgba(255,255,255,0.45)' : (clos ? GREEN : NIVEAU_COULEUR[r.niveau]),
        dateCouleur: (!clos && !sorti && r.retard) ? RED : 'rgba(255,255,255,0.7)',
        opacite: (clos || sorti) ? 0.5 : 1,
        barre: clos ? 'line-through' : 'none',
        action: sorti ? '' : (clos ? 'Réouvrir' : 'Clore'),
        basculer: () => !risqueSorti(r) && this.setState((st) => {
          const c = Object.assign({}, st.clos); c[r.id] = !c[r.id];
          const mm = st.visActive ? st.mFait : Object.assign({}, st.mFait, { m4: true });
          return { clos: c, mFait: mm };
        }),
      };
    });
    const filtresRisque = ['Tous', 'Critique', 'Élevé', 'Modéré'].map((f) => ({
      nom: f,
      bord: critFiltre === f ? CYAN : 'rgba(0,217,255,0.35)',
      fond: critFiltre === f ? 'rgba(0,217,255,0.16)' : 'transparent',
      poids: critFiltre === f ? 700 : 500,
      choisir: () => this.setState({ critFiltre: f }),
    }));
    const nbClos = risquesBase.filter((r) => s.clos[r.id]).length;
    // registre vide : on dit pourquoi (projet sans risque, filtre de criticité, ou rien dans le périmètre du rôle)
    const projetADesRisques = rFocus !== null && RISQUES.some((r) => mienRisque(r) && r.projet === rFocus);
    const nomFocusR = rFocus !== null ? ((PROJETS.filter((p) => p.id === s.focus)[0] || {}).nom || '') : '';
    const risquesVideTexte = risques.length > 0 ? '' : ((rFocus !== null && !projetADesRisques)
      ? EF('Aucun risque au registre pour le projet «\u00a0' + nomFocusR + '\u00a0». La vue est limitée à ce projet.', 'No risk in the register for the project “' + nomFocusR + '”. The view is limited to this project.')
      : (critFiltre !== 'Tous'
        ? EF('Aucun risque de niveau «\u00a0' + critFiltre + '\u00a0»' + (rFocus !== null ? ' sur le projet «\u00a0' + nomFocusR + '\u00a0»' : ' dans votre périmètre') + '. Choisissez «\u00a0Tous\u00a0» pour voir les autres.', 'No “' + tr(critFiltre) + '” risk' + (rFocus !== null ? ' on the project “' + nomFocusR + '”' : ' in your scope') + '. Choose “All” to see the others.')
        : EF('Aucun risque dans votre périmètre.', 'No risk in your scope.')));

    // ---------- arbitrage ----------
    const wV = s.pValeur, wR = s.pRisque, wC = s.pCout;
    const somme = Math.max(1, wV + wR + wC);
    const pct = (w) => Math.round((w / somme) * 100) + ' %';
    const scoreDe = (v, r, c) => (v * wV + r * wR + (11 - c) * wC) / somme;
    // les projets engagés non soumis au comité consomment déjà leur capacité : le classement se finance sur le reste
    const etpEngages = PROJETS.filter((p) => soumis.indexOf(p) === -1 && !sortiParScenario(p.id)).reduce((t, p) => t + (ETP[p.id] || 0), 0);
    let cumEtp = etpEngages, cumBud = 0, rangFlottaison = 0;
    const arbitrage = soumis.map((p) => Object.assign({}, p, { n: scoreDe(p.valeur, p.risque, p.cout) }))
      .sort((a, b) => b.n - a.n)
      .map((p, i) => {
        // un projet sorti par le scénario arrêté ne se tranche plus : la décision est prise, il ne pèse plus sur le cumul
        if (sortiParScenario(p.id)) {
          const inst0 = instanceDe(parseFloat(p.budget.replace(',', '.')));
          return {
            cumul: '—', cumulBud: cumBud.toFixed(1).replace('.', ',') + ' M€', cumulCouleur: 'rgba(255,255,255,0.3)', filetFlot: 'transparent', fondFlot: 'transparent',
            rang: '0' + (i + 1), nom: p.nom, valeur: p.valeur, risque: p.risque, cout: (11 - p.cout), instance: inst0 ? inst0.nom : '', instanceCouleur: 'rgba(255,255,255,0.3)',
            score: p.n.toFixed(1).replace('.', ','), scoreCouleur: 'rgba(255,255,255,0.3)', scoreOmbre: 'none', opacite: 0.45, sorti: true, nonSorti: false,
            etatDecision: EF('Sorti · 2027 — scénario', 'Out · 2027 — scenario'), etatCouleur: 'rgba(255,255,255,0.55)', etatBord: 'rgba(255,255,255,0.2)',
            bordFinance: 'transparent', fondFinance: 'transparent', bordCond: 'transparent', fondCond: 'transparent', bordRep: 'transparent', fondRep: 'transparent',
            financer: () => {}, conditionner: () => {}, reporter: () => {},
          };
        }
        const d = s.decisions[p.id] || '';
        const sel = (v) => ({
          bord: d === v ? (v === 'Financer' ? GREEN : (v === 'Conditionner' ? AMBER : 'rgba(255,255,255,0.5)')) : 'rgba(255,255,255,0.18)',
          fond: d === v ? (v === 'Financer' ? 'rgba(16,185,129,0.22)' : (v === 'Conditionner' ? 'rgba(245,158,11,0.22)' : 'rgba(255,255,255,0.12)')) : 'transparent',
        });
        const poser = (v) => () => {
          if (!peutTrancher) { const r = refusTrancherYde(s, EF, p.nom, EF('seule la Direction tranche — ou le PMO sous délégation active', 'only the Executive decides — or the PMO under an active delegation')); this.confirmer(r[0], r[1], r[2], 'refus'); return; }
          // même décision déjà posée (double-clic, clic répété) : rien ne change, rien n'est écrit
          const avant = (this.state.decisions || {})[p.id] || '';
          if (avant === v) return;
          const qui = nomMoi(s.persona, s.contrib);
          this.setState((st) => {
            const dd = Object.assign({}, st.decisions); dd[p.id] = v;
            const qq = Object.assign({}, st.decideurs); qq[p.id] = { nom: qui, date: AUJOURDHUI, decision: v };
            const mm = st.visActive ? st.mFait : Object.assign({}, st.mFait, { m2: true });
            return { decisions: dd, decideurs: qq, comiteClos: false, mFait: mm };
          });
          const MOT = { 'Financer': 'financé', 'Conditionner': 'conditionné', 'Reporter': 'reporté' };
          const MOT_EN = { 'Financer': 'funded', 'Conditionner': 'conditional', 'Reporter': 'deferred' };
          const mot = MOT[v];
          this.tracer(ditEN('Décision du ' + JOUR_YE2 + ', à confirmer au comité du 18.09 — ' + p.nom + '\u00a0: ' + mot + (avant ? ' (modifié\u00a0: ' + MOT[avant] + ' → ' + mot + ')' : ''), 'Decision of ' + JOUR_YE2 + ', to be confirmed at the committee of 18.09 — ' + p.nom + ': ' + MOT_EN[v] + (avant ? ' (changed: ' + MOT_EN[avant] + ' → ' + MOT_EN[v] + ')' : '')), undefined, { projet: p.id });
          // le chef de projet reçoit une vraie alerte ; le sponsor n'a pas de rôle dans l'outil : il lira le compte rendu
          const cp = CP_PROJET[p.id];
          const prevenir = !!cp && cp !== qui;
          if (prevenir) this.notifier(cp === MOI.PMO ? 'PMO' : ('Contributeur|' + cp), qui, EF('Décision du ' + JOUR_YE2 + ', à confirmer au comité du 18.09, sur «\u00a0', 'Decision of ' + JOUR_YE2 + ', to be confirmed at the committee of 18.09, on “') + p.nom + EF('\u00a0»\u00a0: ', '”: ') + EF(mot, MOT_EN[v]) + (avant ? EF(' (modifié\u00a0: ' + MOT[avant] + ' → ' + mot + ')', ' (changed: ' + MOT_EN[avant] + ' → ' + MOT_EN[v] + ')') : ''), 'validation', null, EF('Voir la fiche', 'See the sheet'), 'fiche', { fiche: p.id });
          this.confirmer(avant ? EF('Décision modifiée', 'Decision changed') : EF('Décision enregistrée', 'Decision recorded'), p.nom + ' — ' + EF(mot, MOT_EN[v]), prevenir
            ? EF('inscrite au journal · notifiée au chef de projet (', 'written to the log · notified to the project manager (') + cp + EF(') · le sponsor la lira au compte rendu', ') · the sponsor will read it in the minutes')
            : EF('inscrite au journal · vous êtes le chef de projet · le sponsor la lira au compte rendu', 'written to the log · you are the project manager · the sponsor will read it in the minutes'));
        };
        const repousse = d === 'Reporter';
        if (!repousse) { cumEtp += (ETP[p.id] || 0); cumBud += parseFloat(p.budget.replace(',', '.')); }
        const tient = repousse || cumEtp <= CAPACITE_NETTE;
        if (tient && !repousse) rangFlottaison += 1;
        return {
          cumul: repousse ? '—' : (cumEtp.toFixed(1).replace('.', ',') + ' ETP'),
          cumulBud: cumBud.toFixed(1).replace('.', ',') + ' M€',
          cumulCouleur: tient ? 'rgba(255,255,255,0.72)' : RED,
          filetFlot: tient ? 'transparent' : RED,
          fondFlot: tient ? 'transparent' : 'rgba(239,68,68,0.06)',
          rang: '0' + (i + 1), nom: p.nom, valeur: p.valeur, risque: p.risque, cout: (11 - p.cout),
          instance: (function () { const inst = instanceDe(parseFloat(p.budget.replace(',', '.'))); return inst ? inst.nom : ''; })(),
          instanceCouleur: parseFloat(p.budget.replace(',', '.')) > 2 ? AMBER : 'rgba(255,255,255,0.5)',
          score: p.n.toFixed(1).replace('.', ','),
          scoreCouleur: i === 0 ? CYAN : BLANC,
          scoreOmbre: i === 0 ? '0 0 16px rgba(0,217,255,0.85)' : 'none',
          opacite: 1, sorti: false, nonSorti: true,
          etatDecision: d ? ({ 'Financer': 'Financé', 'Conditionner': 'Conditionné', 'Reporter': 'Reporté' })[d] : 'À trancher',
          etatCouleur: d === 'Financer' ? GREEN : (d === 'Conditionner' ? AMBER : (d === 'Reporter' ? 'rgba(255,255,255,0.6)' : 'rgba(255,255,255,0.5)')),
          etatBord: d === 'Financer' ? GREEN : (d === 'Conditionner' ? AMBER : 'rgba(255,255,255,0.2)'),
          bordFinance: sel('Financer').bord, fondFinance: sel('Financer').fond,
          bordCond: sel('Conditionner').bord, fondCond: sel('Conditionner').fond,
          bordRep: sel('Reporter').bord, fondRep: sel('Reporter').fond,
          financer: poser('Financer'), conditionner: poser('Conditionner'), reporter: poser('Reporter'),
        };
      });
    const aTrancherComite = soumis.filter((p) => !sortiParScenario(p.id));
    // projets soumis au comité puis sortis par le scénario arrêté : les sortis jamais soumis ne comptent pas dans le compte rendu
    const nbSortisSoumis = soumis.length - aTrancherComite.length;
    // décisions comptées sur la même liste que la séance : un projet sorti par le scénario arrêté n'y est plus
    const nbDecisions = aTrancherComite.filter((p) => !!s.decisions[p.id]).length;
    const nbAFinancer = aTrancherComite.filter((p) => s.decisions[p.id] !== 'Reporter').length;
    const complet = nbDecisions === aTrancherComite.length;
    const compte = (v) => aTrancherComite.filter((p) => s.decisions[p.id] === v).length;
    // scénario soumis que la séance n'a pas arrêté : la clôture avertit sans bloquer, le compte rendu le dit « non traité »
    const scenEnAttente = !!s.scenSoumis && !s.scenArrete;
    const nomScenAttente = scenEnAttente ? nomScenarioArb(s.scenSoumis, EF) : '';
    // les décideurs réels, enregistrés au moment de chaque décision (jamais la personne qui consulte le compte rendu) ;
    // un décideur enregistré pour une autre décision que celle affichée (décisions reposées par la visite guidée) n'est pas retenu
    const decideurDe = (id) => { const e = (s.decideurs || {})[id]; return e && e.nom && (!e.decision || e.decision === s.decisions[id]) ? e : null; };
    const decidesCr = aTrancherComite.filter((p) => !!s.decisions[p.id]);
    const auteursCr = decidesCr.map((p) => (decideurDe(p.id) || {}).nom).filter((n, i, t) => !!n && t.indexOf(n) === i);
    const sansAuteurCr = decidesCr.some((p) => !decideurDe(p.id));
    const decideursTexte = listeNomsArb(auteursCr, EF(' et ', ' and '));
    const nF = compte('Financer'), nC = compte('Conditionner'), nR = compte('Reporter');
    // sans décideur enregistré (décisions reposées par la visite guidée), le compte rendu ne nomme personne plutôt que d'inventer un nom
    const crResume = (decidesCr.length
      ? EF(nF + ' ' + pluriel(nF, 'financé', 'financés') + ' · ' + nC + ' sous condition · ' + nR + ' ' + pluriel(nR, 'reporté', 'reportés'), nF + ' funded · ' + nC + ' conditional · ' + nR + ' deferred')
      : EF('Aucune décision prise', 'No decision taken'))
      + (nbSortisSoumis ? EF(' · ' + nbSortisSoumis + ' ' + pluriel(nbSortisSoumis, 'projet sorti', 'projets sortis') + ' par décision du scénario', ' · ' + nbSortisSoumis + ' ' + pluriel(nbSortisSoumis, 'project', 'projects') + ' out by scenario decision') : '')
      + (scenEnAttente ? EF(' · scénario « ' + nomScenAttente + ' » soumis, non traité', ' · scenario “' + nomScenAttente + '” submitted, not handled') : '')
      + '.' + (auteursCr.length
        ? EF(' Décisions horodatées et attribuées à ', ' Decisions timestamped and attributed to ') + decideursTexte + (sansAuteurCr ? EF(' (certaines sans décideur enregistré)', ' (some without a recorded decision-maker)') : '') + '.'
        : '');
    const crPied = EF('horodaté ' + AUJOURDHUI + ' · à confirmer au comité du 18.09 · pondérations valeur ', 'timestamped ' + AUJOURDHUI + ' · to be confirmed at the committee of 18.09 · weightings value ') + pct(wV) + EF(' / risque ', ' / risk ') + pct(wR) + EF(' / coût ', ' / cost ') + pct(wC)
      + (auteursCr.length
        ? ' · ' + EF(pluriel(auteursCr.length, 'décideur ', 'décideurs '), pluriel(auteursCr.length, 'decision-maker ', 'decision-makers ')) + decideursTexte + EF(' · chefs de projet alertés, sauf quand ils décident eux-mêmes', ' · project managers alerted, except when they decide themselves')
        : (decidesCr.length ? '' : EF(' · aucune décision', ' · no decision')));
    // une seule clôture, quel que soit le bouton : trace « Séance close le 09.09, à confirmer au comité du 18.09 » et reçu ; un comité déjà clos ne se reclôt pas
    const clore = () => {
      if (!complet) return;
      const deja = !!this.state.comiteClos;
      this.setState({ etapeComite: 3, comiteClos: true });
      if (deja) return;
      this.tracer(ditEN('Séance close le ' + JOUR_YE2 + ', à confirmer au comité du 18.09 — ' + nbDecisions + ' ' + pluriel(nbDecisions, 'décision', 'décisions') + '\u00a0: ' + nF + ' ' + pluriel(nF, 'financé', 'financés') + ', ' + nC + ' sous condition, ' + nR + ' ' + pluriel(nR, 'reporté', 'reportés')
        + (nbSortisSoumis ? ', ' + nbSortisSoumis + ' ' + pluriel(nbSortisSoumis, 'projet sorti', 'projets sortis') + ' par le scénario arrêté' : '')
        + (scenEnAttente ? ' · scénario «\u00a0' + nomScenarioArb(s.scenSoumis, (fr) => fr) + '\u00a0» soumis, non traité' : ''),
        'Session closed on ' + JOUR_YE2 + ', to be confirmed at the committee of 18.09 — ' + nbDecisions + ' ' + plurielEn(nbDecisions, 'decision', 'decisions') + ': ' + nF + ' funded, ' + nC + ' conditional, ' + nR + ' deferred'
        + (nbSortisSoumis ? ', ' + nbSortisSoumis + ' ' + plurielEn(nbSortisSoumis, 'project', 'projects') + ' out by the settled scenario' : '')
        + (scenEnAttente ? ' · scenario “' + nomScenarioArb(s.scenSoumis, (fr, en) => en) + '” submitted, not handled' : '')));
      if (scenEnAttente) this.confirmer(EF('Comité clos · scénario non traité', 'Committee closed · scenario not handled'), nomScenAttente, EF('le scénario soumis n’a pas été arrêté : il figure « non traité » au compte rendu et rien ne change au portefeuille', 'the submitted scenario was not settled: it is marked “not handled” in the minutes and nothing changes in the portfolio'));
      else this.confirmer(EF('Comité clos', 'Committee closed'), nbDecisions + ' ' + EF(pluriel(nbDecisions, 'décision', 'décisions'), pluriel(nbDecisions, 'decision', 'decisions')), EF('compte rendu prêt · inscrit au journal', 'minutes ready · written to the log'));
    };
    // pondérations : un geste (glisser ou flèches) donne une seule ligne de journal « ancien → nouveau », écrite quand le curseur s'arrête
    const pctDe = (w) => { const t = Math.max(1, w[0] + w[1] + w[2]); return w.map((x) => Math.round((x / t) * 100)); };
    const noterPoids = () => {
      const d = this._pDepart; this._pDepart = null;
      const st = this.state;
      if (!d) return;
      const a = pctDe(d), b = pctDe([st.pValeur, st.pRisque, st.pCout]);
      if (a[0] === b[0] && a[1] === b[1] && a[2] === b[2]) return;
      const lib = ['valeur', 'risque', 'coût'].map((n, i) => n + ' ' + (a[i] === b[i] ? b[i] + ' %' : a[i] + ' → ' + b[i] + ' %')).join(', ');
      this.setState({ pModif: { par: nomMoi(st.persona, st.contrib), date: AUJOURDHUI } });
      this.tracer('Pondérations du classement (modifié : ' + lib + ')');
    };
    const majPoids = (cle) => (e) => {
      if (!droitDe(this.state, 'arbitrer')) { this.confirmer(EF('Pondérations réservées', 'Weightings reserved'), EF('Pondérations du classement', 'Ranking weightings'), piedDroitYde('arbitrer', EF), 'refus'); return; }
      const v = Number(e.target.value);
      if (!isFinite(v) || v === this.state[cle]) return;
      if (!this._pDepart) this._pDepart = [this.state.pValeur, this.state.pRisque, this.state.pCout];
      this.setState({ [cle]: v });
      clearTimeout(this._tp);
      this._tp = setTimeout(noterPoids, 300);
    };
    const pDerniere = s.pModif
      ? EF('dernière modification : ', 'last change: ') + String(s.pModif.date).slice(0, 5) + ' · ' + s.pModif.par + EF(' · détail au journal', ' · details in the log')
      : EF('dernière modification : 02.09 · 14:55 · Claire V.', 'last change: 02.09 · 14:55 · Claire V.');

    // ---------- import ----------
    const etapes = [['01', EF('Fichier', 'File')], ['02', EF('Mapping', 'Mapping')], ['03', EF('Contrôle', 'Check')]].map((e, i) => {
      const n = i + 1;
      const cur = Math.min(3, s.etapeImport);
      return {
        num: e[0], nom: e[1],
        filet: cur === n ? CYAN : 'transparent',
        couleur: cur >= n ? '#FFFFFF' : 'rgba(255,255,255,0.5)',
        numCouleur: cur >= n ? CYAN : 'rgba(255,255,255,0.4)',
        poids: cur === n ? 700 : 500,
      };
    });
    // [colonne du fichier déposé, champ de l'outil qui la reçoit, état] ; chaque texte avec son anglais
    const mappings = [
      [EF('A — Nom du projet', 'A — Project name'), EF('Projet', 'Project'), 'reconnu'],
      [EF('C — Étape', 'C — Stage'), EF('Phase', 'Phase'), 'reconnu'],
      [EF('D — Responsable', 'D — Owner'), EF('Propriétaire', 'Owner'), 'reconnu'],
      [EF('F — Budget engagé', 'F — Committed budget'), EF('Budget', 'Budget'), 'reconnu'],
      [EF('H — Commentaire libre', 'H — Free comment'), EF('Non importé', 'Not imported'), 'ignoré'],
    ].map((m) => ({
      source: m[0], cible: m[1],
      couleur: m[2] === 'reconnu' ? '#FFFFFF' : 'rgba(255,255,255,0.55)',
      etat: m[2] === 'reconnu' ? EF('reconnu', 'recognised') : EF('ignoré', 'ignored'), etatCouleur: m[2] === 'reconnu' ? GREEN : 'rgba(255,255,255,0.45)',
    }));

    // ---------- rôles ----------
    const roles = ['Lecteur', 'Contributeur projet', 'Direction', 'PMO', 'Administrateur'].map((nom) => {
      const d = s.droits[nom];
      const qui = { 'Lecteur': EF('sponsors, membres du COMEX', 'sponsors, executive committee members'), 'Contributeur projet': EF('chefs de projet', 'project managers'), 'Direction': EF('COMEX, direction générale', 'Executive committee, general management'), 'PMO': EF('équipe PMO', 'PMO team'), 'Administrateur': EF('DSI, référent outil', 'IT department, tool owner') }[nom];
      const sw = (k) => ({
        f: d[k] ? 'rgba(0,217,255,0.22)' : 'rgba(255,255,255,0.06)',
        c: d[k] ? CYAN : 'rgba(255,255,255,0.22)',
        x: d[k] ? '18px' : '2px',
        p: d[k] ? CYAN : 'rgba(255,255,255,0.4)',
      });
      const a = sw('lire'), b = sw('saisir'), c = sw('arbitrer'), e = sw('param');
      return {
        nom: nom, qui: qui,
        fLire: a.f, cLire: a.c, xLire: a.x, pLire: a.p, bLire: () => this.bascule(nom, 'lire'),
        fSaisir: b.f, cSaisir: b.c, xSaisir: b.x, pSaisir: b.p, bSaisir: () => this.bascule(nom, 'saisir'),
        fArbitrer: c.f, cArbitrer: c.c, xArbitrer: c.x, pArbitrer: c.p, bArbitrer: () => this.bascule(nom, 'arbitrer'),
        fParam: e.f, cParam: e.c, xParam: e.x, pParam: e.p, bParam: () => this.bascule(nom, 'param'),
      };
    });

    // ---------- demandes · stage-gate ----------
    // Somme des pondérations valeur et coût : à 0, le score n'est pas calculé (pas de division par zéro).
    const sommeDem = wV + wC;
    const couleurScoreDem = (sc) => (sc >= 7 ? GREEN : (sc >= 5 ? CYAN : AMBER));
    // Geste refusé faute de droit (règles 8 et 10a) : titre, objet visé, pied commun, reçu ambre.
    // Décision n°8 de Claire (e2e-155) : tout écran de demande parle en G0 à G4, noms de PORTES, même avec la méthodologie du client ; ses codes restent aux écrans de projet.
    const nomPorteYdm = (g) => { const p = PORTES[g]; return EF(p.nom, p.nomEn || p.nom); };
    const refusDroitYdm = (cle, objet) => { const p = piedRefusYdm(cle); this.confirmer(EF('Action réservée', 'Action reserved'), objet, EF(p[0], p[1]), 'refus'); };
    const optsDecision = CHAMPS_BC.filter((c) => c.cle === 'decision')[0].options;
    const libDecision = (dcn) => { const o = optsDecision.filter((x) => x[0] === dcn)[0]; return o ? TT(o) : dcn; };
    // Écart entre un critère de porte et la fiche : « contredit » (non cochable à la main) ou simple rappel.
    const ecartCrit = (g, i, x) => {
      const bc = (x && x.bc) || {};
      // e2e-110 (ye3) : un dossier financé dont le coût ou le business case est devenu fautif ne lance pas de projet ; la raison cite les valeurs.
      if (g === 4 && i === 0 && xinFinance(bc.decision) && fautesDossierYe3(bc).length) return { contredit: true, texte: EF('financé, mais le dossier d’engagement est à corriger : ', 'funded, but the commitment file needs correcting: ') + fautesDossierYe3(bc).map((f) => EF(f[0], f[1])).join(' · ') };
      // e2e-110, passe 3 (ye3) : un coût au-dessus du montant financé ne lance pas de projet (même sous condition) ; un coût revu à la baisse passe.
      if (g === 4 && i === 0 && xinFinance(bc.decision) && depasseFinanceYe3(bc).length) return { contredit: true, texte: EF('au-dessus du montant financé par la Direction : ', 'above the amount funded by the Executive: ') + depasseFinanceYe3(bc).map((f) => EF(f[0], f[1])).join(' · ') + EF(' — un projet ne part pas au-delà de ce qui a été financé', ' — a project does not start beyond what was funded') };
      if (g === 4 && i === 0) {
        const dcn = String(bc.decision || '');
        if (xinFinance(dcn) && dcn.indexOf('Financ\u00e9 \u2014') !== 0) return { contredit: false, texte: EF('Financé sous condition — condition : « ', 'Funded with conditions — condition: “') + (bc.decisionMotif || '—') + EF(' » · à cocher quand elle est levée', '” · tick once it is lifted') };
        if (xinFinance(dcn)) return null;
        // Relecture d'audit D1 (ye3) : sans décision, un dossier fautif ne peut pas être financé (règle 14) ; la fiche dit ce qui l'en empêche, calculé depuis le dossier.
        if ((!dcn || dcn === '—') && fautesDossierYe3(bc).length) { const fautesD1Ye3 = fautesDossierYe3(bc), corrigerYe3 = fautesD1Ye3.some((f) => f[0].indexOf('«') !== -1); return { contredit: true, texte: (corrigerYe3 ? EF('dossier d’engagement à corriger avant la décision de la Direction\u00a0: ', 'commitment file to correct before the Executive decision: ') : EF('dossier d’engagement à compléter avant la décision de la Direction\u00a0: ', 'commitment file to complete before the Executive decision: ')) + fautesD1Ye3.map((f) => EF(f[0], f[1])).join(' · ') }; }
        if (!dcn || dcn === '—') return { contredit: true, texte: EF('décision de la Direction attendue : elle se prend sur la fiche de la demande', 'Executive decision awaited: it is taken on the request sheet') };
        return { contredit: true, texte: EF('contredit par la Direction : « ', 'contradicted by the Executive: “') + libDecision(dcn) + (bc.decisionMotif ? ' — ' + bc.decisionMotif : '') + EF(' »', '”') };
      }
      if (g === 3 && i === 2) {
        const faux = (v) => !!v && v !== '—' && !MONTANT_OK(v);
        if (faux(bc.capex) || faux(bc.opex)) return { contredit: true, texte: EF('montant invalide dans le dossier : CAPEX « ', 'invalid amount in the file: CAPEX “') + (bc.capex || '—') + EF(' » · OPEX « ', '” · OPEX “') + (bc.opex || '—') + EF(' » — nombre en M€ supérieur à 0, ex. 0,45', '” — number in €M above 0, e.g. 0.45') };
      }
      // e2e-125 (ye3) : bénéfice, date ou propriétaire tapés mais vides de sens ; la raison cite la valeur fautive.
      if (g === 3 && i === 0) {
        const fautesYe3 = Object.keys(BC_TEXTE_YE3).filter((k) => bcTexteFautifYe3(k, bc[k])).map((k) => EF(BC_TEXTE_YE3[k].faute[0] + ' «\u00a0', BC_TEXTE_YE3[k].faute[1] + ' “') + bc[k] + EF('\u00a0»', '”'));
        if (fautesYe3.length) return { contredit: true, texte: EF('à corriger dans le dossier\u00a0: ', 'to correct in the file: ') + fautesYe3.join(' · ') };
      }
      return null;
    };
    // Amène le panneau de porte à l'écran ; s'il n'est pas encore affiché, réessaie quelques fois.
    const defilerPorte = (essais) => {
      clearTimeout(this._xinDefile);
      let el = null;
      try { el = typeof document !== 'undefined' ? document.getElementById('panneau-porte') : null; } catch (e) { return; }
      if (el && el.scrollIntoView) { el.scrollIntoView({ block: 'start' }); return; }
      if (essais > 0) this._xinDefile = setTimeout(() => defilerPorte(essais - 1), 150);
    };
    const nbParPorte = PORTES.map((_, i) => DEM_TOUTES.filter((d) => gateDe(d) === i).length);
    const portes = PORTES.map((g, i) => ({
      code: g.code, nom: nomPorteYdm(i), nb: String(nbParPorte[i]),
      fond: s.porte === g.code ? 'rgba(0,217,255,0.12)' : '#100A20',
      filet: s.porte === g.code ? CYAN : 'transparent',
      codeCouleur: s.porte === g.code ? CYAN : 'rgba(255,255,255,0.5)',
      nbCouleur: nbParPorte[i] === 0 ? 'rgba(255,255,255,0.35)' : '#FFFFFF',
      choisir: () => this.setState({ porte: s.porte === g.code ? 'Toutes' : g.code }),
    }));
    const demandesVues = DEM_TOUTES.filter((d) => s.porte === 'Toutes' || PORTES[gateDe(d)].code === s.porte)
      .map((d) => {
        const g = gateDe(d), et = etatDe(d), dv = valeurDe(d), dc = coutDe(d);
        const aEngagerD = g === 3 && et !== 'refusee' && et !== 'renvoyee' && !decisionPrise(d.id);
        const reporteeD = g === 3 && xinReporte(bcDe(d.id).decision);
        const notee = dv !== null && dv !== undefined && dc !== null && dc !== undefined;
        const sc = notee && sommeDem > 0 ? (dv * wV + (11 - dc) * wC) / sommeDem : 0;
        return {
          nom: d.nom, demandeur: d.demandeur,
          valeur: notee ? (dv + '/10') : '—', cout: notee ? (dc + '/10') : '—',
          score: notee && sommeDem > 0 ? fmtNombre(sc, 1) : '—',
          scoreCouleur: notee && sommeDem > 0 ? couleurScoreDem(sc) : 'rgba(255,255,255,0.4)',
          gate: PORTES[g].code, gateNom: nomPorteYdm(g),
          gateCouleur: et === 'refusee' ? RED : (g >= 3 ? GREEN : (g >= 2 ? CYAN : 'rgba(255,255,255,0.5)')),
          etatLibelle: et === 'refusee' ? EF(' · refusée', ' · refused') : (et === 'renvoyee' ? EF(' · renvoyée au demandeur', ' · sent back') : ''),
          etatCouleur: et === 'refusee' ? RED : AMBER,
          action: et === 'refusee' ? EF('Refusée', 'Refused') : (g === 4 ? 'Projet ouvert' : (et === 'renvoyee' ? EF('Compléments attendus', 'Additions expected') : (!peutInstruire ? ((aEngagerD && s.persona === 'Direction' && droitDe(s, 'arbitrer')) ? EF('Engager →', 'Commit →') : EF('Lire le dossier →', 'Read the file →')) : (reporteeD ? EF('Reportée →', 'Deferred →') : (aEngagerD ? EF('Engagement attendu', 'Commitment awaited') : 'Faire passer →'))))),
          actionCouleur: (g === 4 || et) ? 'rgba(255,255,255,0.45)' : (aEngagerD ? AMBER : CYAN),
          // Une demande renvoyée ou reportée s'ouvre sur sa fiche : on lit le motif, on ne franchit pas la porte.
          promouvoir: () => { if (!peutInstruire || et === 'renvoyee' || et === 'refusee' || reporteeD) { this.aller('demande', { demande: d.id }); return; } if (g >= 4 || et === 'refusee') return; this.setState({ porteEnCours: d.id, critCoches: {}, porteIssue: null, porteMotif: '' }, () => defilerPorte(3)); },
          ouvrir: () => this.aller('demande', { demande: d.id }),
        };
      });

    const TT = (v) => (Array.isArray(v) ? (s.langue === 'en' ? v[1] : v[0]) : v);
    const detailDe = (d) => {
      const sur = (s.demSur || {})[d.id] || {};
      const base = Object.assign({}, DEMANDE_DETAIL[d.id] || d._detail || {}, sur._detail || {}, notationDe(d) || {});
      base.saisie = Object.assign({}, SAISIE_SEED[d.id] || {}, base.saisie || {});
      base.bc = bcDe(d.id);
      base.demandeur = d.demandeur;
      return base;
    };
    const saisieDe = (d) => {
      const sur = (s.demSur || {})[d.id];
      if (sur && sur._saisie) return sur._saisie;
      if (d._saisie) return d._saisie;
      const x = DEMANDE_DETAIL[d.id] || {}; const sd = SAISIE_SEED[d.id] || {};
      // Le canal et l'enjeu se comparent aux libellés français des listes, quelle que soit la langue affichée.
      const canalTxt = (Array.isArray(x.canal) ? x.canal[0] : x.canal) || ''; const canal = CANAUX_POSSIBLES.filter((o) => o[0] !== '—' && canalTxt.indexOf(o[0]) === 0)[0];
      const enjeuTxt = (Array.isArray(x.enjeu) ? x.enjeu[0] : x.enjeu) || ''; const enjeu = ENJEUX_POSSIBLES.filter((o) => o[0] === enjeuTxt)[0];
      const sponsor = SPONSORS_POSSIBLES.filter((o) => o[0] !== '—' && x.sponsor && o[0] === x.sponsor)[0];
      return { intitule: d.nom, canal: canal ? canal[0] : '—', probleme: TT(x.probleme || '') || '', sansRien: TT(x.sansRien || '') || '', ordre: sd.ordre || '—', utilisateurs: sd.utilisateurs || '', enjeu: enjeu ? enjeu[0] : '—', charge: sd.charge || '', impacts: (sd.impacts || []).slice(), sponsor: sponsor ? sponsor[0] : '—' };
    };
    const piecesDe = (d) => { const sur = (s.demSur || {})[d.id] || {}; return sur._pieces || (PIECES_SEED[d.id] || []).concat(d._pieces || []); };
    // Destinataires d'une demande : son demandeur, plus son chef de projet affecté. Jamais l'auteur du geste.
    const moiDest = s.persona === 'Contributeur' ? 'Contributeur|' + moi : s.persona;
    const cpDest = (d) => { const cp = bcDe(d.id).cp; if (!cp || cp === '—') return null; if (CONTRIBUTEURS.some((c) => c.nom === cp)) return 'Contributeur|' + cp; return cp === MOI.PMO ? 'PMO' : null; };
    const demandeurDest = (d) => {
      if (d._persona) return d._persona === 'Contributeur' ? 'Contributeur|' + (d._par || '') : d._persona;
      // Une autre direction métier n'a pas de persona ici : sa notification est adressée nommément, donc invisible de Rémi Fauvel.
      return d.demandeur === DEMANDEUR_MOI.service ? 'Demandeur' : 'Demandeur|' + d.demandeur;
    };
    const pourDe = (d) => {
      const liste = [demandeurDest(d)];
      const cp = cpDest(d);
      if (cp && liste.indexOf(cp) === -1) liste.push(cp);
      return liste.filter((p) => p !== moiDest);
    };
    const votreDem = (d, p) => (p === demandeurDest(d) ? EF('Votre demande « ', 'Your request “') : EF('La demande « ', 'The request “'));
    const dSel = DEM_TOUTES.filter((x) => x.id === s.demande)[0] || null;
    const xSel = dSel ? detailDe(dSel) : null;
    let fd = {};
    if (dSel && xSel) {
      const gSel = gateDe(dSel);
      const notee = !!(xSel.notesV && xSel.notesC);
      const vSel = notee ? valeurDe(dSel) : null, cSel = notee ? coutDe(dSel) : null;
      const scSel = notee && sommeDem > 0 ? (vSel * wV + (11 - cSel) * wC) / sommeDem : 0;
      const saisieSel = xSel.saisie || {}, bcSel = xSel.bc || {}, etatSel = etatDe(dSel), piecesSel = piecesDe(dSel);
      const filSel = (FIL_SEED[dSel.id] || []).concat((s.fil || {})[dSel.id] || []);
      const estMienne = mesDepots.filter((m) => m.id === dSel.id).length > 0;
      // Une demande renvoyée reste à compléter par son demandeur, quelle que soit sa porte.
      const peutCompleter = estMienne && (s.persona === 'Demandeur' || s.persona === 'Contributeur') && (gSel < 3 || etatSel === 'renvoyee') && etatSel !== 'refusee';
      const ns = (s.notesSaisie || {})[dSel.id] || {};
      const noteOk = (e) => !!e && e.note !== undefined && e.note !== '' && lireNombre(e.note, XIN_NOTE_MIN, XIN_NOTE_MAX) !== null;
      // Une note hors de 1 à 10 se signale à la sortie du champ : bordure rouge et critère nommé dans l'aide.
      const noteFautive = (e) => !!e && !!e.vu && e.note !== undefined && e.note !== '' && !noteOk(e);
      // Champ texte : la valeur tapée est gardée telle quelle (7,5 comme 7.5), puis contrôlée à la sortie du champ ou sur Entrée.
      // Pendant la frappe, le message s'efface ; il revient au contrôle suivant si la note reste hors de 1 à 10.
      const ligneNote = (k, g, i) => { const e = ns[k + i] || {}; const vuNote = () => { if (!e.vu) this.majNote(dSel.id, k + i, 'vu', true); }; return { cle: k + i, nom: TT([g[0], g[1]]), poids: g[2] + ' %', note: e.note === undefined ? '' : e.note, preuve: e.preuve || '', source: e.source || '', bord: noteFautive(e) ? RED : 'rgba(255,255,255,0.18)', invalide: noteFautive(e) ? true : null, erreurVisible: noteFautive(e), erreur: EF('entre 1 et 10', 'between 1 and 10'), quitterNote: vuNote, clavierNote: (ev) => { if (ev.key === 'Enter') { ev.preventDefault(); vuNote(); } }, saisirNote: (ev) => { const v = ev.target.value; this.majNote(dSel.id, k + i, 'note', v); if (e.vu) this.majNote(dSel.id, k + i, 'vu', false); }, saisirPreuve: (ev) => this.majNote(dSel.id, k + i, 'preuve', ev.target.value), saisirSource: (ev) => this.majNote(dSel.id, k + i, 'source', ev.target.value) }; };
      const notationComplete = [0, 1, 2, 3].every((i) => noteOk(ns['V' + i]) && noteOk(ns['C' + i]));
      const notesFautives = ['V', 'C'].reduce((t, k) => t.concat([0, 1, 2, 3].filter((i) => noteFautive(ns[k + i])).map((i) => (k === 'V' ? EF('Valeur', 'Value') : EF('Coût', 'Cost')) + ' · ' + TT((k === 'V' ? GRILLE_VALEUR : GRILLE_COUT)[i]))), []);
      const notesPosees = ['V', 'C'].reduce((t, k) => t + [0, 1, 2, 3].filter((i) => noteOk(ns[k + i])).length, 0);
      const notationSel = notationDe(dSel);
      const estEtapeNotation = (e) => e[2] === 'attente' && TXT(e[1]).indexOf('Instruction du PMO : notation') === 0;
      // Projet ouvert depuis la demande : celui du départ (d9) comme ceux créés en séance (projetsCreesTous).
      const projetCree = projetsCreesTous.filter((p) => p.demande === dSel.id)[0] || null;
      // Le Contributeur ne touche qu'au dossier de ses propres demandes ; le PMO garde la main.
      const peutEditerBc = s.persona === 'PMO' || (s.persona === 'Contributeur' && estMienne);
      // Après G4, le PMO peut encore réaffecter le chef de projet et déplacer le jalon : le projet créé suit.
      const champEditable = (c) => peutEditerBc && c.cle !== 'decision' && (gSel < 4 || (s.persona === 'PMO' && (c.cle === 'cp' || c.cle === 'jalon')));
      const traces = s.dossierTraces || {};
      // Brouillon de message propre à la personne et à la demande.
      const cleMessage = moi + '|' + dSel.id;
      const messageBrut = (s.messagesBrouillons || {})[cleMessage] || '';
      const messageTxt = String(messageBrut).trim();
      // Brouillon de décision d'engagement propre à la personne et à la demande.
      const cleEng = moi + '|' + dSel.id;
      const brouillonEng = (s.engagementBrouillons || {})[cleEng] || {};
      const engIssue = brouillonEng.issue || null, engMotif = brouillonEng.motif || '';
      const majEng = (champ, val) => this.setState((st) => { const eb = Object.assign({}, st.engagementBrouillons); eb[cleEng] = Object.assign({}, eb[cleEng] || {}, { [champ]: val }); return { engagementBrouillons: eb }; });
      const decisionSel = String(bcSel.decision || '');
      const engagerOk = s.persona === 'Direction' && gSel === 3 && !decisionPrise(dSel.id) && etatSel !== 'refusee' && etatSel !== 'renvoyee' && droitDe(s, 'arbitrer');
      // Sans le droit « Arbitrer », la Direction voit pourquoi la décision d'engagement ne lui est pas offerte (règle 8).
      const engagerSansDroitYdm = s.persona === 'Direction' && gSel === 3 && !decisionPrise(dSel.id) && etatSel !== 'refusee' && etatSel !== 'renvoyee' && !droitDe(s, 'arbitrer');
      // e2e-110 (ye3) : la Direction ne finance (Financer, Financer sous condition) qu'un dossier dont le coût et le business case tiennent ; reporter reste possible.
      const fautesEngYe3 = fautesDossierYe3(bcSel), financeYe3 = (iss) => iss === 'financer' || iss === 'condition';
      const engPret = !!engIssue && (engIssue === 'financer' || String(engMotif).trim().length >= MOTIF_MIN) && !(financeYe3(engIssue) && fautesEngYe3.length > 0);
      const enTT = (v, table) => { const t = TT(v); if (s.langue !== 'en') return t; const fr = TXT(v); const en = enDe(table, fr); return en !== fr ? en : t; };
      const ligne = (grille, notes, preuves, sources, i) => ({
        nom: TT([grille[i][0], grille[i][1]]),
        poids: grille[i][2] + ' %',
        note: notes[i] + '/10',
        pesee: ((notes[i] * grille[i][2]) / 100).toFixed(2).replace('.', ','),
        barre: (notes[i] * 10) + '%',
        preuve: TT(preuves[i]),
        source: sources[i],
        couleur: notes[i] >= 7 ? CYAN : (notes[i] >= 4 ? BLANC : 'rgba(255,255,255,0.5)'),
      });
      // Critères de la porte suivante, évalués comme dans le panneau de porte : on ne liste que ce qui manque.
      const critSuiv = (CRITERES_PORTE[gSel + 1] || []).map((c, i) => { let ok = false; try { ok = !!(CRIT_AUTO[gSel + 1] && CRIT_AUTO[gSel + 1][i] && CRIT_AUTO[gSel + 1][i](xSel)); } catch (e) { ok = false; } return { texte: c, ok: ok, ecart: ok ? null : ecartCrit(gSel + 1, i, xSel) }; });
      const critManquants = critSuiv.filter((c) => !c.ok);
      const montantDe = (v) => xinMontant(lireNombre(v, 0.01, 500));
      // mdo-06 (ye3) : lever un refus. Seul le droit « Porte » (le PMO) le peut, avec un motif de MOTIF_MIN caractères au moins :
      // même champ et même règle que le renvoi (porteMotif ; porteIssue 'lever' sur porteEnCours). Les autres voient le geste grisé, avec la raison.
      const leverDroitYe3 = droitDe(s, 'porte');
      const leverOuvertYe3 = etatSel === 'refusee' && leverDroitYe3 && s.porteIssue === 'lever' && s.porteEnCours === dSel.id;
      const leverOkYe3 = String(s.porteMotif || '').trim().length >= MOTIF_MIN;
      const piedLeverYe3 = piedRefusYdm('porte');
      // Passe 3 (ye3) : « (le PMO) » n'est dit qu'à un autre rôle, et seulement si le PMO a bien le droit « Porte ».
      const pmoPorteYe3 = s.persona !== 'PMO' && droitDe(Object.assign({}, s, { persona: 'PMO' }), 'porte');
      fd = {
        nom: dSel.nom, demandeur: dSel.demandeur, sponsor: enTT(xSel.sponsor, SPONSORS_POSSIBLES),
        canal: enTT(xSel.canal, CANAUX_POSSIBLES), date: xSel.date, instance: enTT(xSel.instance, CANAUX_POSSIBLES),
        probleme: TT(xSel.probleme), sansRien: TT(xSel.sansRien), enjeu: enTT(xSel.enjeu, ENJEUX_POSSIBLES),
        // Sans estimation de départ, on montre le CAPEX et l'OPEX saisis dans le dossier d'engagement.
        budget: (xSel.budget && xSel.budget !== '—') ? xSel.budget : (MONTANT_OK(bcSel.capex) ? 'CAPEX ' + montantDe(bcSel.capex) + ' M€' : '—'),
        run: (xSel.run && xSel.run !== '—') ? EF(xSel.run, String(xSel.run).replace(/ M€\/an$/, ' M€/yr')) : (MONTANT_OK(bcSel.opex) ? montantDe(bcSel.opex) + EF(' M€/an', ' M€/yr') : '—'),
        phase: TT(xSel.phase),
        gate: PORTES[gSel].code, gateNom: nomPorteYdm(gSel),
        gateCouleur: gSel >= 3 ? GREEN : (gSel >= 2 ? CYAN : 'rgba(255,255,255,0.5)'),
        valeur: notee ? (vSel + '/10') : '—', cout: notee ? (cSel + '/10') : '—',
        score: notee && sommeDem > 0 ? fmtNombre(scSel, 1) : '—',
        scoreCouleur: notee && sommeDem > 0 ? couleurScoreDem(scSel) : 'rgba(255,255,255,0.4)',
        noteeVisible: notee, nonNoteeVisible: !notee,
        manquants: (xSel.manquants || []).map((m2) => ({ texte: TT(m2) })),
        manquantsVisibles: !notee && (xSel.manquants || []).length > 0,
        formule: sommeDem > 0 ? EF('score = (valeur × ' + wV + ' + (11 − coût) × ' + wC + ') ÷ ' + sommeDem + ' · pondérations du comité', 'score = (value × ' + wV + ' + (11 − cost) × ' + wC + ') ÷ ' + sommeDem + ' · committee weightings') : EF('score non calculé : pondérations Valeur et Coût à 0', 'score not computed: Value and Cost weightings at 0'),
        lignesV: notee ? GRILLE_VALEUR.map((_, i) => ligne(GRILLE_VALEUR, xSel.notesV, xSel.preuvesV, xSel.sourcesV, i)) : [],
        lignesC: notee ? GRILLE_COUT.map((_, i) => ligne(GRILLE_COUT, xSel.notesC, xSel.preuvesC, xSel.sourcesC, i)) : [],
        totalV: notee ? NOTE_POND(xSel.notesV, GRILLE_VALEUR).toFixed(2).replace('.', ',') : '—',
        totalC: notee ? NOTE_POND(xSel.notesC, GRILLE_COUT).toFixed(2).replace('.', ',') : '—',
        etapes: (xSel.etapes || []).map((e) => ((notationSel && notationSel.etape && estEtapeNotation(e)) ? notationSel.etape : e)).concat((s.etapesPlus || {})[dSel.id] || []).map((e) => ({
          date: e[0], texte: TT(e[1]),
          couleur: e[2] === 'fait' ? GREEN : AMBER,
          marque: e[2] === 'fait' ? '■' : '□',
          opacite: e[2] === 'fait' ? 1 : 0.85,
        })),
        repris: CHAMPS_REPRIS.map((c) => ({ nom: TT(c[0]), detail: TT(c[1]) })),
        aCompleter: CHAMPS_A_COMPLETER.map((c) => ({ nom: TT(c[0]), detail: TT(c[1]) })),
        critSuiv: critManquants.map((c) => ({ texte: c.texte, detail: c.ecart ? c.ecart.texte : '', detailVisible: !!c.ecart })),
        critRien: critManquants.length === 0 && etatSel !== 'refusee',
        // Relecture (ye3) : une demande refusée n'a pas « rien qui manque » — sa porte n'est pas instruite tant que le refus tient.
        critRefusVisibleYe3: etatSel === 'refusee', critRefusYe3: EF('Demande refusée : la porte n’est pas instruite tant que le refus tient. ', 'Request refused: the gate is not assessed while the refusal stands. ') + (leverDroitYe3 ? EF('Vous pouvez lever le refus, avec un motif : bouton « Lever le refus » en haut de la fiche.', 'You can lift the refusal, with a reason: “Lift the refusal” button at the top of the sheet.') : EF('Seul un rôle qui a le droit « Porte »' + (pmoPorteYe3 ? ' (le PMO)' : '') + ' peut lever le refus, avec un motif.', 'Only a role with the “Gate” right' + (pmoPorteYe3 ? ' (the PMO)' : '') + ' can lift the refusal, with a reason.')),
        porteSuivante: gSel >= 4 ? '' : PORTES[gSel + 1].code + ' · ' + nomPorteYdm(gSel + 1),
        critVisibles: gSel < 4 && critSuiv.length > 0,
        devenue: gSel >= 4,
        promouvoirVisible: peutInstruire && gSel < 4 && etatSel !== 'refusee' && etatSel !== 'renvoyee',
        promouvoir: () => { this.aller('demandes', { porteEnCours: dSel.id, critCoches: {}, porteIssue: null, porteMotif: '' }); clearTimeout(this._xinDefile); this._xinDefile = setTimeout(() => defilerPorte(6), 420); },
        retour: () => this.aller(autorise('demandes') && s.persona !== 'Contributeur' ? 'demandes' : 'mesdemandes'),
        retourNom: autorise('demandes') && s.persona !== 'Contributeur' ? EF('← Demandes & portes', '← Demands & gates') : EF('← Mes demandes', '← My requests'),
        sOrdre: saisieSel.ordre && saisieSel.ordre !== '—' ? enTT(saisieSel.ordre, ORDRES_VALEUR) : '—',
        sUtilisateurs: nombreDepotOkYe3(saisieSel.utilisateurs) ? fmtNombre(Number(String(saisieSel.utilisateurs).trim())) : '—',
        sImpacts: (saisieSel.impacts || []).length ? saisieSel.impacts.map((i) => enTT(i, IMPACTS_POSSIBLES)).join(' · ') : '—',
        sCharge: saisieSel.charge ? String(saisieSel.charge) : '—',
        etatVisible: !!etatSel,
        etatTitre: etatSel === 'refusee' ? EF('Demande refusée', 'Request refused') : EF('Demande renvoyée — compléments attendus', 'Request sent back — additions expected'),
        etatMotif: motifDe(dSel), etatCouleur: etatSel === 'refusee' ? RED : AMBER,
        etatFond: etatSel === 'refusee' ? 'rgba(239,68,68,0.08)' : 'rgba(245,158,11,0.08)',
        completerVisible: peutCompleter,
        completer: () => { this.aller('depot', { dep: Object.assign({}, saisieDe(dSel)), depPieces: piecesDe(dSel).slice(), depEdit: dSel.id, depEtape: null }); focusDepotYdm(15); },
        leverVisibleYe3: etatSel === 'refusee', leverMotifVisibleYe3: leverOuvertYe3,
        leverTitreYe3: leverDroitYe3 ? '' : EF(piedLeverYe3[0], piedLeverYe3[1]), leverCurseurYe3: leverDroitYe3 ? 'pointer' : 'not-allowed', leverOpaciteYe3: leverDroitYe3 ? '1' : '0.6',
        leverBordYe3: leverOuvertYe3 ? RED : 'rgba(239,68,68,0.45)', leverFondYe3: leverOuvertYe3 ? 'rgba(239,68,68,0.16)' : 'transparent',
        // Relecture de mdo-06 : sans le droit « Porte », la raison se lit sous le bouton grisé (pas seulement au survol), comme pour l'engagement.
        leverRaisonVisibleYe3: etatSel === 'refusee' && !leverDroitYe3, leverRaisonYe3: EF('Levée du refus non offerte : ' + piedLeverYe3[0] + '.', 'Lifting the refusal not offered: ' + piedLeverYe3[1] + '.'),
        leverYe3: () => {
          if (!droitDe(this.state, 'porte')) { refusDroitYdm('porte', dSel.nom); return; }
          this.setState({ porteEnCours: leverOuvertYe3 ? null : dSel.id, porteIssue: leverOuvertYe3 ? null : 'lever', porteMotif: '', critCoches: {} });
        },
        leverMotifYe3: s.porteMotif || '', saisirLeverYe3: (ev) => this.setState({ porteMotif: ev.target.value }),
        leverFondOkYe3: leverOkYe3 ? CYAN : 'transparent', leverTexteOkYe3: leverOkYe3 ? '#0C0618' : 'rgba(255,255,255,0.55)',
        leverAideYe3: leverOkYe3 ? '' : EF('Dix caractères minimum\u00a0: un motif vide n\u2019est pas un motif.', 'Ten characters minimum: an empty reason is not a reason.'),
        annulerLeverYe3: () => this.setState({ porteEnCours: null, critCoches: {}, porteIssue: null, porteMotif: '' }),
        confirmerLeverYe3: () => {
          // Revérifié au clic : droit « Porte », demande toujours refusée, motif d'au moins MOTIF_MIN caractères.
          if (!droitDe(this.state, 'porte')) { refusDroitYdm('porte', dSel.nom); return; }
          const motif = String(this.state.porteMotif || '').trim();
          if (((this.state.demEtats || {})[dSel.id] || {}).etat !== 'refusee' || motif.length < MOTIF_MIN) return;
          const id = dSel.id, code = PORTES[gSel].code, refusAvant = motifDe(dSel);
          this.setState((st) => { const de = Object.assign({}, st.demEtats); delete de[id]; return { demEtats: de, porteEnCours: null, critCoches: {}, porteIssue: null, porteMotif: '' }; });
          // Le refus lev\u00e9 ferme (marque trait\u00e9es) les alertes de refus encore ouvertes chez leurs destinataires (type 'risque' de confirmerIssue).
          this.setState((st) => { const nf = Object.assign({}, st.notifsFaites); (st.notifsDem || []).forEach((n) => { if (n.demande === id && n.type === 'risque' && ['Lire le motif', 'Read the reason'].indexOf(n.action) !== -1) nf[n.id] = true; }); return { notifsFaites: nf }; });
          this.ajouterEtape(id, ['Refus lev\u00e9 par ' + identite.nom + ' \u2014 motif\u00a0: ' + motif + ' \u2014 la demande revient \u00e0 instruire en ' + code, 'Refusal lifted by ' + identite.nom + ' \u2014 reason: ' + motif + ' \u2014 the request is back for assessment at ' + code]);
          this.tracer(ditEN('Refus levé\u00a0: ' + dSel.nom + ' — ' + motif + ' (refus levé\u00a0: «\u00a0' + refusAvant + '\u00a0») — la demande revient à instruire en ' + code, 'Refusal lifted: ' + dSel.nom + ' — ' + motif + ' (lifted refusal: “' + refusAvant + '”) — the request is back for assessment at ' + code), undefined, { demande: id });
          pourDe(dSel).forEach((p) => this.notifier(p, identite.nom, votreDem(dSel, p) + dSel.nom + EF('\u00a0» n\u2019est plus refusée\u00a0: ' + identite.nom + ' a levé le refus — ', '” is no longer refused: ' + identite.nom + ' lifted the refusal — ') + motif + EF(' — elle revient à instruire en ', ' — it is back for assessment at ') + code, 'demande', id));
          this.confirmer(EF('Refus levé', 'Refusal lifted'), dSel.nom, EF('la demande revient à instruire en ' + code + ' · le demandeur est prévenu', 'the request is back for assessment at ' + code + ' · the requester is notified'));
        },
        pieces: piecesSel.map((p) => ({ nom: p.nom, taille: p.taille })), piecesVisibles: piecesSel.length > 0,
        noterVisible: !notee && peutInstruire && etatSel !== 'refusee',
        notesV: GRILLE_VALEUR.map((g, i) => ligneNote('V', g, i)),
        notesC: GRILLE_COUT.map((g, i) => ligneNote('C', g, i)),
        fondNoter: notationComplete ? CYAN : 'transparent', texteNoter: notationComplete ? '#0C0618' : 'rgba(255,255,255,0.55)', curseurNoter: notationComplete ? 'pointer' : 'not-allowed',
        aideNoter: notationComplete ? EF('8 notes posées — preuves et sources seront tracées avec la notation', '8 scores set — proofs and sources will be recorded with the scoring') : (notesFautives.length ? EF('Note attendue de 1 à 10 : ', 'Score expected from 1 to 10: ') + notesFautives.join(', ') : EF('Une note de 1 à 10 sur chacun des 8 critères', 'A score from 1 to 10 on each of the 8 criteria') + ' — ' + notesPosees + ' / 8'),
        aideNoterCouleur: notesFautives.length ? AMBER : 'rgba(255,255,255,0.62)',
        enregistrerNotation: () => {
          if (!droitDe(this.state, 'porte')) { refusDroitYdm('porte', dSel.nom); return; }
          // Notation incomplète : chaque note saisie hors de 1 à 10 est signalée, rien n'est enregistré.
          if (!notationComplete) { ['V', 'C'].forEach((k) => [0, 1, 2, 3].forEach((i) => { const e = ns[k + i]; if (e && e.note !== undefined && e.note !== '' && !e.vu) this.majNote(dSel.id, k + i, 'vu', true); })); return; }
          const prendre = (k) => [0, 1, 2, 3].map((i) => ns[k + i] || {});
          const nv = prendre('V'), nc = prendre('C');
          const notation = {
            notesV: nv.map((e) => lireNombre(e.note, XIN_NOTE_MIN, XIN_NOTE_MAX)), notesC: nc.map((e) => lireNombre(e.note, XIN_NOTE_MIN, XIN_NOTE_MAX)),
            preuvesV: nv.map((e) => [e.preuve || '—', e.preuve || '—']), preuvesC: nc.map((e) => [e.preuve || '—', e.preuve || '—']),
            sourcesV: nv.map((e) => e.source || '—'), sourcesC: nc.map((e) => e.source || '—'),
          };
          const v = Math.round(NOTE_POND(notation.notesV, GRILLE_VALEUR)), c = Math.round(NOTE_POND(notation.notesC, GRILLE_COUT));
          const texteEtape = ['Notation du PMO : valeur ' + v + '/10, co\u00fbt ' + c + '/10 \u2014 sur la grille du comit\u00e9, preuves et sources trac\u00e9es', 'PMO scoring: value ' + v + '/10, cost ' + c + '/10 \u2014 on the committee grid, proofs and sources recorded'];
          // L'étape « Instruction du PMO : notation » en attente passe à faite, au lieu d'ajouter une ligne à côté.
          const enAttente = (xSel.etapes || []).some(estEtapeNotation);
          if (enAttente) notation.etape = [AUJOURDHUI.slice(0, 5), texteEtape, 'fait'];
          this.setState((st) => ({ notation: Object.assign({}, st.notation, { [dSel.id]: notation }) }));
          if (!enAttente) this.ajouterEtape(dSel.id, texteEtape);
          this.tracer('Demande not\u00e9e : ' + dSel.nom + ' \u2014 valeur ' + v + '/10, co\u00fbt ' + c + '/10', undefined, { demande: dSel.id });
          pourDe(dSel).forEach((p) => this.notifier(p, identite.nom, votreDem(dSel, p) + dSel.nom + EF(' » a été notée : valeur ', '” has been scored: value ') + v + EF('/10, coût ', '/10, cost ') + c + '/10', 'demande', dSel.id));
          this.confirmer(EF('Notation enregistrée', 'Scoring saved'), dSel.nom, EF('valeur ' + v + '/10 · coût ' + c + '/10 · preuves et sources tracées', 'value ' + v + '/10 · cost ' + c + '/10 · proofs and sources recorded'));
        },
        bcVisible: gSel >= 2, bcEditable: CHAMPS_BC.some(champEditable), bcLecture: !CHAMPS_BC.some(champEditable),
        bcGroupes: GROUPES_BC.filter((g) => gSel >= g.gate - 1).map((g) => ({
          titre: TT(g.titre), sous: TT(g.sous),
          // Un montant invalide (« à corriger ») ne compte pas : le compteur dit la même chose que le panneau de porte.
          compteur: CHAMPS_BC.filter((c) => c.gate === g.gate && bcSel[c.cle] && bcSel[c.cle] !== '—' && (c.type !== 'nombre' || MONTANT_OK(bcSel[c.cle])) && bcTexteOkYe3(c.cle, bcSel[c.cle])).length + ' / ' + CHAMPS_BC.filter((c) => c.gate === g.gate).length,
          filet: gSel === g.gate - 1 ? AMBER : GREEN,
          champs: CHAMPS_BC.filter((c) => c.gate === g.gate).map((c) => {
            const v = bcSel[c.cle] === undefined ? '' : String(bcSel[c.cle]);
            const opts = c.options || [];
            const rempli = !!v && v !== '—';
            const opt = opts.filter((o) => o[0] === v)[0];
            const verrou = c.cle === 'decision';
            const editable = champEditable(c);
            // Montant : le texte tapé est gardé tel quel ; il est contrôlé à la sortie du champ.
            const k = dSel.id + '|' + c.cle;
            const invalide = (c.type === 'nombre' && rempli && !MONTANT_OK(v)) || bcTexteFautifYe3(c.cle, v);
            const ancien = traces[k] !== undefined ? traces[k] : String((BC_SEED[dSel.id] || {})[c.cle] || '');
            // Chaque modification du dossier est tracée une fois, avec l'ancienne et la nouvelle valeur.
            // Un montant invalide n'est pas tracé : il est signalé sous le champ jusqu'à correction.
            const tracerChamp = (avant, apres) => {
              const fauxMontant = (c.type === 'nombre' && !!apres && apres !== '—' && !MONTANT_OK(apres)) || bcTexteFautifYe3(c.cle, apres);
              // Deux écritures du même montant (0,10 et 0.1) ne sont pas une modification.
              const memeValeur = (c.type === 'nombre' && MONTANT_OK(avant) && MONTANT_OK(apres)) ? lireNombre(avant, 0.01, 500) === lireNombre(apres, 0.01, 500) : String(avant || '') === String(apres || '');
              const change = !memeValeur && !fauxMontant;
              if (traces[k + '|vu'] !== apres || change) this.setState((st) => ({ dossierTraces: Object.assign({}, st.dossierTraces, change ? { [k + '|vu']: apres, [k]: apres } : { [k + '|vu']: apres }) }));
              if (!change) return;
              const de = (x) => (x && x !== '—' ? ((c.type === 'nombre' && MONTANT_OK(x)) ? xinMontant(lireNombre(x, 0.01, 500)) : x) : '—');
              this.tracer('Dossier d\u2019engagement « ' + dSel.nom + ' » — ' + TXT(c.nom) + ' (modifié : ' + de(avant) + ' → ' + de(apres) + ')', undefined, { demande: dSel.id });
              const dest = c.cle === 'cp' && projetCree && apres && apres !== '—' ? (CONTRIBUTEURS.some((x) => x.nom === apres) ? 'Contributeur|' + apres : (apres === MOI.PMO ? 'PMO' : null)) : null;
              if (dest && dest !== moiDest) this.notifier(dest, identite.nom, EF('« ', '“') + dSel.nom + EF(' » vous est confié comme chef de projet — lancement ', '” is entrusted to you as project manager — launch ') + (bcSel.jalon || '—'), 'validation', dSel.id, EF('Ouvrir la demande', 'Open the request'));
            };
            return { cle: c.cle, nom: TT(c.nom), exemple: c.exemple ? TT(c.exemple) : '', exempleVisible: !!c.exemple && !rempli && !verrou,
              valeur: v, estTexte: c.type === 'texte', estNombre: c.type === 'nombre', estChoix: c.type === 'choix' && !verrou,
              options: opts.map((o) => ({ nom: TT(o), valeur: o[0] })),
              verrou: verrou, editable: editable, lectureVisible: !editable || verrou,
              verrouTexte: verrou ? (bcSel.decisionPar ? (EF('décidé par ', 'decided by ') + bcSel.decisionPar + ' · ' + (bcSel.decisionDate || '') + (bcSel.decisionMotif ? ' — ' + bcSel.decisionMotif : '')) : EF('à la main de la Direction — se décide en séance, pas dans un formulaire', 'in the hands of the Executive — decided in session, not in a form')) : '',
              lecture: rempli ? (opt ? TT(opt) : EF(v, enBcYdm(v))) : '—',
              etat: invalide ? EF('à corriger', 'to correct') : (rempli ? EF('renseigné', 'filled in') : EF('à produire', 'to produce')), etatCouleur: invalide ? AMBER : (rempli ? GREEN : 'rgba(255,255,255,0.45)'),
              bord: invalide ? 'rgba(245,158,11,0.6)' : (rempli ? 'rgba(16,185,129,0.45)' : 'rgba(255,255,255,0.16)'),
              erreurVisible: invalide && traces[k + '|vu'] === v, bordSaisie: (invalide && traces[k + '|vu'] === v) ? AMBER : 'rgba(255,255,255,0.18)',
              erreur: EF('Montant en M€ supérieur à 0, avec une virgule ou un point : ex. 0,45', 'Amount in €M above 0, with a comma or a point: e.g. 0.45'),
              erreurTexteYe3: BC_TEXTE_YE3[c.cle] ? EF(BC_TEXTE_YE3[c.cle].regle[0], BC_TEXTE_YE3[c.cle].regle[1]) : '',
              saisir: (ev) => {
                const nv = ev.target.value;
                if (!champEditable(c)) return;
                this.majBc(dSel.id, c.cle, nv);
                if (projetCree && (c.cle === 'cp' || c.cle === 'jalon')) this.setState((st) => { const l = st.projetsCrees || []; const val = nv && nv !== '—' ? nv : '—'; return { projetsCrees: l.some((p) => p.demande === dSel.id) ? l.map((p) => (p.demande === dSel.id ? Object.assign({}, p, { [c.cle]: val }) : p)) : l.concat([Object.assign({}, projetCree, { [c.cle]: val })]) }; });
                if (c.type === 'choix') tracerChamp(v, nv);
              },
              quitter: () => { if (c.type !== 'choix' && champEditable(c)) tracerChamp(ancien, v); } };
          }),
        })),
        fil: filSel.map((m) => ({ qui: m.qui, role: ROLE_PERSONA[m.role] || m.role, quand: m.quand, texte: m.texte, bord: m.role === 'PMO' ? CYAN : AMBER })),
        filVide: filSel.length === 0,
        message: messageBrut, saisirMessage: (ev) => { const v = ev.target.value; this.setState((st) => ({ messagesBrouillons: Object.assign({}, st.messagesBrouillons, { [cleMessage]: v }) })); },
        envoyerFond: messageTxt ? 'rgba(0,217,255,0.16)' : 'transparent', envoyerBord: messageTxt ? CYAN : 'rgba(255,255,255,0.2)', envoyerTexte: messageTxt ? '#FFFFFF' : 'rgba(255,255,255,0.4)',
        envoyer: () => {
          if (!messageTxt) return;
          const m = { qui: identite.nom, role: s.persona, quand: this.maintenant(), texte: messageTxt };
          this.setState((st) => { const f = Object.assign({}, st.fil); f[dSel.id] = (f[dSel.id] || []).concat([m]); const mb = Object.assign({}, st.messagesBrouillons); delete mb[cleMessage]; return { fil: f, messagesBrouillons: mb }; });
          const pour = s.persona === 'PMO' ? pourDe(dSel) : ['PMO'];
          pour.forEach((p) => this.notifier(p, identite.nom, EF('Message sur « ', 'Message on “') + dSel.nom + EF(' » : ', '”: ') + messageTxt, 'demande', dSel.id, EF('Répondre', 'Reply')));
          this.tracer('Message sur la demande « ' + dSel.nom + ' » : ' + messageTxt, identite.nom, { demande: dSel.id });
        },
        engagerVisible: engagerOk,
        engagerRefusVisible: engagerSansDroitYdm,
        engagerRefus: (() => { const p = piedRefusYdm('arbitrer'); return EF('Décision d\u2019engagement non offerte : ' + p[0] + '.', 'Commitment decision not offered: ' + p[1] + '.'); })(),
        engagerResume: (bcSel.benefice ? EF(bcSel.benefice, enBcYdm(bcSel.benefice)) : EF('bénéfice non chiffré', 'benefit not quantified')) + ' · ' + EF('mesure ', 'measured ') + (bcSel.dateMesure ? EF(bcSel.dateMesure, enBcYdm(bcSel.dateMesure)) : '—') + ' · CAPEX ' + (MONTANT_OK(bcSel.capex) ? montantDe(bcSel.capex) : '—') + ' M€ · OPEX ' + (MONTANT_OK(bcSel.opex) ? montantDe(bcSel.opex) : '—') + EF(' M€/an · ', ' M€/yr · ') + (bcSel.capacite && bcSel.capacite !== '—' ? EF(bcSel.capacite, enDe(CAPACITES_YDM, bcSel.capacite)) : EF('capacité non vérifiée', 'capacity not checked')),
        // Une demande déjà reportée reste décidable : la Direction voit le report précédent.
        engDejaVisible: engagerOk && xinReporte(decisionSel),
        engDeja: EF('Déjà reportée le ', 'Already deferred on ') + (bcSel.decisionDate || '—') + (bcSel.decisionMotif ? EF(' — motif : ', ' — reason: ') + bcSel.decisionMotif : '') + (bcSel.represente ? EF(' · représentée par le PMO le ', ' · re-presented by the PMO on ') + bcSel.represente : ''),
        engIssues: [['financer', EF('Financer', 'Fund'), GREEN], ['condition', EF('Financer sous condition', 'Fund with conditions'), AMBER], ['reporter', EF('Reporter', 'Defer'), 'rgba(255,255,255,0.6)']].map((b) => ({
          nom: b[1], bord: engIssue === b[0] ? b[2] : 'rgba(255,255,255,0.2)', fond: engIssue === b[0] ? (b[0] === 'financer' ? 'rgba(16,185,129,0.16)' : (b[0] === 'condition' ? 'rgba(245,158,11,0.16)' : 'rgba(255,255,255,0.08)')) : 'transparent',
          poids: engIssue === b[0] ? 700 : 500, choisir: () => majEng('issue', engIssue === b[0] ? null : b[0]),
        })),
        engMotif: engMotif, saisirEngMotif: (ev) => { const v = ev.target.value; majEng('motif', v); },
        engMotifTitre: engIssue === 'financer' ? EF('Motif — facultatif, il sera porté au dossier', 'Reason — optional, it will be put on file') : EF('Motif — obligatoire, ' + MOTIF_MIN + ' caractères au moins : la condition ou le report se motive', 'Reason — required, at least ' + MOTIF_MIN + ' characters: a condition or a deferral must be justified'),
        engOk: engPret,
        engFond: engPret ? CYAN : 'transparent',
        engTexte: engPret ? '#0C0618' : 'rgba(255,255,255,0.55)',
        // Relecture (ye3) : « Le dossier d'engagement est complet côté PMO » (L.gq56) ne s'affiche que sur un dossier sans faute ; sinon la raison ambre dit le contraire.
        engExplicVisibleYe3: fautesEngYe3.length === 0,
        engFautesVisibleYe3: fautesEngYe3.length > 0, engFautesYe3: EF('Financement impossible tant que le dossier n’est pas corrigé : ', 'Funding unavailable until the file is corrected: ') + fautesEngYe3.map((f) => EF(f[0], f[1])).join(' · ') + EF('. Vous pouvez reporter, avec un motif.', '. You can defer, with a reason.'),
        confirmerEngagement: () => {
          // Revérifié au clic : seule la Direction tranche, sur une demande en G3 ni renvoyée ni refusée.
          if (this.state.persona === 'Direction' && !droitDe(this.state, 'arbitrer')) { refusDroitYdm('arbitrer', dSel.nom); return; }
          // e2e-110 (ye3) : revérifié au clic, sur le dossier enregistré : un coût ou un business case fautif ne se finance pas.
          const fautesClicYe3 = fautesDossierYe3(Object.assign({}, BC_SEED[dSel.id] || {}, (this.state.bc || {})[dSel.id] || {}));
          if (this.state.persona === 'Direction' && engagerOk && financeYe3(engIssue) && fautesClicYe3.length) { this.confirmer(EF('Financement refusé', 'Funding refused'), dSel.nom, EF('dossier d’engagement à corriger : ', 'commitment file to be corrected: ') + fautesClicYe3.map((f) => EF(f[0], f[1])).join(' · '), 'refus'); return; }
          if (!engPret || !engagerOk || this.state.persona !== 'Direction') return;
          const choix = XIN_DECISIONS[engIssue];
          const lib = choix[0], libAff = TT(choix);
          const motif = String(engMotif).trim();
          const id = dSel.id;
          const avant = decisionSel && decisionSel !== '—' ? decisionSel : '';
          if (avant === lib && String(bcSel.decisionMotif || '') === motif) return;
          const modif = avant ? ' (modifié : ' + avant + ' → ' + lib + ')' : '';
          this.setState((st) => { const bc = Object.assign({}, st.bc); bc[id] = Object.assign({}, bc[id] || {}, { decision: lib, decisionMotif: motif, decisionPar: identite.nom, decisionDate: AUJOURDHUI, represente: null }); const eb = Object.assign({}, st.engagementBrouillons); delete eb[cleEng]; return { bc: bc, engagementBrouillons: eb }; });
          // e2e-110, passe 3 (ye3) : le coût financé (dossier enregistré au moment de la décision) est gardé avec elle ; G4 refuse ensuite un coût au-dessus.
          if (engIssue !== 'reporter') this.setState((st) => { const bc = Object.assign({}, st.bc), cur = Object.assign({}, BC_SEED[id] || {}, bc[id] || {}); bc[id] = Object.assign({}, bc[id] || {}, { capexFinanceYe3: String(cur.capex || ''), opexFinanceYe3: String(cur.opex || '') }); return { bc: bc }; });
          const modifEnYdm = avant ? ' (changed: ' + enDe(optsDecision, avant) + ' → ' + choix[1] + ')' : '';
          this.ajouterEtape(id, ['Décision d\u2019engagement de la Direction : ' + lib + (motif ? ' — ' + motif : '') + modif, 'Executive commitment decision: ' + choix[1] + (motif ? ' — ' + motif : '') + modifEnYdm]);
          this.tracer('Engagement — « ' + dSel.nom + ' » : ' + lib + (motif ? ' — ' + motif : '') + modif, identite.nom, { demande: id });
          // Effet de bord de mdo-05 (ye3) : la décision posée ferme (marque traitée) l'alerte de report que le PMO avait encore ouverte sur cette demande.
          this.setState((st) => { const nf = Object.assign({}, st.notifsFaites); (st.notifsDem || []).forEach((n) => { if (n.pour === 'PMO' && n.demande === id && ['Lire le motif du report', 'Read the deferral reason'].indexOf(n.action) !== -1) nf[n.id] = true; }); return { notifsFaites: nf }; });
          if (engIssue === 'reporter') this.notifier('PMO', identite.nom, EF('« ', '“') + dSel.nom + EF(' » est reportée par la Direction', '” is deferred by the Executive') + EF(' — motif : ', ' — reason: ') + motif + EF(' — à représenter à un prochain comité', ' — to be re-presented at a later committee'), 'relance', id, EF('Lire le motif du report', 'Read the deferral reason'));
          else this.notifier('PMO', identite.nom, EF('Engagement tranché sur « ', 'Commitment settled on “') + dSel.nom + EF(' » : ', '”: ') + libAff + (engIssue === 'condition' ? EF(' — condition : ', ' — condition: ') + motif : (motif ? ' — ' + motif : '')) + EF(' — affecter un chef de projet et poser le jalon pour lancer', ' — assign a project manager and set the milestone to launch'), 'validation', id, EF('Préparer le lancement', 'Prepare the launch'));
          pourDe(dSel).filter((p) => p !== 'PMO').forEach((p) => this.notifier(p, identite.nom, EF('« ', '“') + dSel.nom + EF(' » — décision de la Direction : ', '” — Executive decision: ') + libAff + (motif ? ' — ' + motif : ''), engIssue === 'reporter' ? 'relance' : 'validation', id));
          this.confirmer(EF('Décision d\u2019engagement tracée', 'Commitment decision recorded'), dSel.nom, libAff + EF(' · horodatée, attribuée, notifiée au PMO et au porteur', ' · timestamped, attributed, PMO and owner notified'));
        },
        // Le PMO représente une demande reportée : la Direction est prévenue et peut trancher de nouveau.
        representerVisible: peutInstruire && gSel === 3 && xinReporte(decisionSel) && etatSel !== 'refusee',
        representerTexte: EF('Reportée le ', 'Deferred on ') + (bcSel.decisionDate || '—') + EF(' par ', ' by ') + (bcSel.decisionPar || '—') + (bcSel.decisionMotif ? EF(' — motif : ', ' — reason: ') + bcSel.decisionMotif : '') + (bcSel.represente ? EF(' · représentée le ', ' · re-presented on ') + bcSel.represente + EF(' : la Direction est prévenue', ': the Executive has been alerted') : ''),
        representerBouton: !bcSel.represente,
        representer: () => {
          if (!droitDe(this.state, 'porte')) { refusDroitYdm('porte', dSel.nom); return; }
          if (!xinReporte(decisionSel) || bcSel.represente) return;
          const id = dSel.id;
          this.setState((st) => { const bc = Object.assign({}, st.bc); bc[id] = Object.assign({}, bc[id] || {}, { represente: AUJOURDHUI.slice(0, 5), representePar: identite.nom }); return { bc: bc }; });
          this.ajouterEtape(id, ['Demande représentée par le PMO après son report — à porter au comité du 18.09', 'Request re-presented by the PMO after its deferral — to be taken to the committee of 18.09']);
          this.tracer('Demande représentée après report : « ' + dSel.nom + ' » — à porter au comité du 18.09', identite.nom, { demande: id });
          this.notifier('Direction', identite.nom, EF('« ', '“') + dSel.nom + EF(' » est représentée par le PMO après son report : la décision d\u2019engagement vous revient', '” is re-presented by the PMO after its deferral: the commitment decision is yours again'), 'validation', id, EF('Engager', 'Commit'));
          this.confirmer(EF('Demande représentée', 'Request re-presented'), dSel.nom, EF('la Direction est prévenue · à porter au comité du 18.09', 'the Executive has been alerted · to be taken to the committee of 18.09'));
        },
        projetCreeVisible: !!projetCree,
        projetCreeDetail: projetCree ? (projetCree.nom + ' · ' + EF('CP ', 'PM ') + projetCree.cp + ' · ' + projetCree.budget + ' · ' + EF('lancement ', 'launch ') + ((projetCree.jalon && projetCree.jalon !== '—') ? projetCree.jalon : (bcSel.jalon || '—'))) : '',
        allerPortefeuille: () => this.aller('portefeuille'),
      };
    }
    const OPTS_DEPOT = { CANAUX_POSSIBLES: CANAUX_POSSIBLES, ORDRES_VALEUR: ORDRES_VALEUR, ENJEUX_POSSIBLES: ENJEUX_POSSIBLES, SPONSORS_POSSIBLES: SPONSORS_POSSIBLES, IMPACTS_POSSIBLES: IMPACTS_POSSIBLES };
    const dep = s.dep || {};
    const depVide = (c) => {
      const v = dep[c.cle];
      if (c.type === 'multi') return !v || v.length === 0;
      if (c.type === 'choix') return !v || v === '—';
      if (c.type === 'nombre') return !/^\d{1,7}$/.test(String(v === undefined || v === null ? '' : v).trim()) || Number(v) < 1;
      return !v || String(v).trim().length < (c.type === 'long' ? 20 : 3);
    };
    const champDepot = (c) => {
      const v = dep[c.cle];
      const manque = depVide(c);
      const opts = c.options ? OPTS_DEPOT[c.options] : [];
      return {
        cle: c.cle, nom: TT([c.nom[0], c.nom[1]]), aide: TT([c.aide[0], c.aide[1]]),
        exemple: c.exemple ? TT([c.exemple[0], c.exemple[1]]) : '',
        exempleVisible: !!c.exemple && manque,
        valeur: c.type === 'multi' ? '' : (v === undefined ? '' : v),
        estTexte: c.type === 'texte', estLong: c.type === 'long', estChoix: c.type === 'choix',
        estNombre: c.type === 'nombre', estMulti: c.type === 'multi',
        saisir: (e) => this.majDep(c.cle, e.target.value),
        options: c.type === 'choix' ? opts.map((o) => ({ nom: TT(o), valeur: o[0] })) : [],
        puces: c.type === 'multi' ? opts.map((o) => {
          const on = (v || []).indexOf(o[0]) !== -1;
          return {
            nom: TT(o), actif: on,
            bord: on ? CYAN : 'rgba(255,255,255,0.2)',
            fond: on ? 'rgba(0,217,255,0.16)' : 'transparent',
            basculer: () => this.basculerDep(c.cle, o[0]),
          };
        }) : [],
        manque: manque,
        etat: manque ? (c.groupe === 0 ? EF('obligatoire pour déposer', 'required to file') : EF('attendu pour la porte', 'expected for the gate')) : EF('renseigné', 'filled in'),
        etatCouleur: manque ? (c.groupe === 0 ? AMBER : 'rgba(255,255,255,0.45)') : GREEN,
        bord: manque ? (c.groupe === 0 ? 'rgba(245,158,11,0.5)' : 'rgba(255,255,255,0.16)') : 'rgba(16,185,129,0.45)',
      };
    };
    const groupesDepot = GROUPES_DEPOT.map((g) => {
      const champs = CHAMPS_DEPOT.filter((c) => c.groupe === g.gate);
      const remplis = champs.filter((c) => !depVide(c)).length;
      return {
        titre: TT([g.titre[0], g.titre[1]]), sous: TT([g.sous[0], g.sous[1]]),
        compteur: remplis + ' / ' + champs.length,
        compteurCouleur: remplis === champs.length ? GREEN : (g.gate === 0 ? AMBER : 'rgba(255,255,255,0.45)'),
        filet: g.gate === 0 ? CYAN : 'rgba(255,255,255,0.14)',
        champs: champs.map(champDepot),
      };
    });
    const manquantsDepot = CHAMPS_DEPOT.filter((c) => c.groupe === 0 && depVide(c));
    const deposable = manquantsDepot.length === 0;
    const nomsManquants = manquantsDepot.map((c) => TT([c.nom[0], c.nom[1]])).join(' · ');
    const modeBrouillon = !!s.depEdit && String(s.depEdit).indexOf('b') === 0;
    const demEdit = (s.depEdit && !modeBrouillon) ? (DEM_TOUTES.filter((x) => x.id === s.depEdit)[0] || null) : null;
    const modeEdit = !!demEdit;
    const depPieces = s.depPieces || [];
    // Un brouillon appartient à son auteur (par) ; un ancien brouillon sans auteur appartient au Demandeur.
    // On filtre à l'affichage, jamais dans l'état : les brouillons des autres restent intacts.
    const moiDep = nomMoi(s.persona, s.contrib);
    const auteurBrouillon = (b) => b.par || nomMoi('Demandeur', null);
    const mesBrouillons = (s.brouillons || []).filter((b) => auteurBrouillon(b) === moiDep);
    // Le brouillon repris se lit dans depEdit : un depBrouillon resté d'une autre personne est ignoré.
    const idRepris = modeBrouillon ? s.depEdit : null;
    const brouillonRepris = idRepris ? ((s.brouillons || []).filter((b) => b.id === idRepris)[0] || null) : null;
    const brouillonAMoi = !!brouillonRepris && auteurBrouillon(brouillonRepris) === moiDep;
    // Mode compléter : seulement sur une demande à soi, et seulement s'il y a vraiment un complément.
    const demEditAMoi = modeEdit && mesDepots.some((d) => d.id === demEdit.id);
    const valeurComparee = (v) => (Array.isArray(v) ? v.map(String).sort().join('|') : ((v === undefined || v === null || v === '—') ? '' : String(v).trim()));
    // « Rien n'a changé » ne dépend pas de la langue : saisieDe traduit le problème, le « sans rien », le canal et l'enjeu
    // de la fiche d'origine. Pour ces champs, la version française et la version anglaise valent toutes deux « inchangé ».
    const autresRef = {};
    if (modeEdit && !(((s.demSur || {})[demEdit.id] || {})._saisie) && !demEdit._saisie) {
      const xRef = DEMANDE_DETAIL[demEdit.id] || {};
      const enFr = (v) => (Array.isArray(v) ? v[0] : v) || '';
      const canalRef = CANAUX_POSSIBLES.filter((o) => o[0] !== '—' && enFr(xRef.canal).indexOf(o[0]) === 0)[0];
      const enjeuRef = ENJEUX_POSSIBLES.filter((o) => o[0] === enFr(xRef.enjeu))[0];
      autresRef.probleme = [].concat(xRef.probleme || []); autresRef.sansRien = [].concat(xRef.sansRien || []);
      autresRef.canal = [canalRef ? canalRef[0] : '—']; autresRef.enjeu = [enjeuRef ? enjeuRef[0] : '—'];
    }
    const memeChamp = (a, b, k) => valeurComparee(a[k]) === valeurComparee(b[k]) || (autresRef[k] || []).some((v) => valeurComparee(v) === valeurComparee(a[k]));
    const memeSaisie = (a, b) => Object.keys(Object.assign({}, a, b)).every((k) => memeChamp(a, b, k));
    const clesPieces = (l) => (l || []).map((p) => p.nom + '|' + p.taille).sort().join('/');
    // e2e-096 (ye3) : la saisie telle qu'elle sera déposée. Un nombre facultatif refusé à la relecture (« à corriger ») n'est pas déposé :
    // la fiche le compte comme manquant ; en complément, la valeur déjà déposée reste ; une case vidée reste vide ('', gardé par l'enregistrement : une clé retirée laisserait reparaître la valeur de départ au rechargement).
    const avantYe3 = modeEdit ? saisieDe(demEdit) : {}, depNetYe3 = Object.assign({}, dep);
    CHAMPS_DEPOT.forEach((c) => { if (c.groupe > 0 && c.type === 'nombre' && depVide(c)) { if (String(dep[c.cle] == null ? '' : dep[c.cle]).trim() && nombreDepotOkYe3(avantYe3[c.cle])) depNetYe3[c.cle] = avantYe3[c.cle]; else depNetYe3[c.cle] = ''; } });
    const complementsVides = modeEdit && memeSaisie(depNetYe3, saisieDe(demEdit)) && clesPieces(depPieces) === clesPieces(piecesDe(demEdit));
    // Relecture (ye3) : des compléments dont le seul changement est un nombre refusé ne disent pas « Rien n'a changé » : ils citent la valeur à corriger et ce qui reste déposé.
    const refusesYe3 = complementsVides ? CHAMPS_DEPOT.filter((c) => c.groupe > 0 && c.type === 'nombre' && depVide(c) && String(dep[c.cle] == null ? '' : dep[c.cle]).trim()) : [];
    const refusTxtYe3 = refusesYe3.map((c) => { const v = String(dep[c.cle]).trim(), garde = nombreDepotOkYe3(avantYe3[c.cle]) ? fmtNombre(Number(String(avantYe3[c.cle]).trim())) : ''; return EF(c.nom[0] + ' «\u00a0' + v + '\u00a0» est à corriger (nombre entier de 1 à ' + fmtNombre(9999999) + ')\u00a0: ' + (garde ? 'la valeur déposée reste ' + garde : 'rien n’est déposé'), c.nom[1] + ' “' + v + '” needs correcting (whole number from 1 to ' + fmtNombre(9999999) + '): ' + (garde ? 'the filed value stays ' + garde : 'nothing is filed')); }).join(' · ');
    // e2e-096, passe 3 (ye3) : le reçu du dépôt, ou des compléments, dit le nombre écarté, seulement s'il y en a un ; la valeur tapée ne se traduit pas.
    const ecartesTxtYe3 = CHAMPS_DEPOT.filter((c) => c.groupe > 0 && c.type === 'nombre' && depVide(c) && String(dep[c.cle] == null ? '' : dep[c.cle]).trim()).map((c) => { const v = String(dep[c.cle]).trim(), garde = modeEdit && nombreDepotOkYe3(avantYe3[c.cle]) ? fmtNombre(Number(String(avantYe3[c.cle]).trim())) : ''; return EF(c.nom[0] + ' « ' + v + ' » non déposé (à corriger)' + (garde ? ', la valeur déposée reste ' + garde : ''), c.nom[1] + ' “' + v + '” not filed (to correct)' + (garde ? ', the filed value stays ' + garde : '')); }).join(' · ');
    const depAQuelqueChose = depPieces.length > 0 || Object.keys(dep).some((k) => valeurComparee(dep[k]) !== '');
    const blocageDepotTxt = !deposable ? (EF('Il manque : ', 'Missing: ') + nomsManquants)
      : (modeEdit && !demEditAMoi ? EF('Cette demande n’est pas à vous : seul son demandeur peut la compléter.', 'This request is not yours: only its requester can complete it.')
      : (complementsVides ? (refusTxtYe3 ? refusTxtYe3 + EF('. Rien d’autre n’a changé.', '. Nothing else has changed.') : EF('Rien n’a changé depuis le dépôt : modifiez ou joignez quelque chose.', 'Nothing has changed since filing: edit or attach something.')) : ''));
    const depotActif = !blocageDepotTxt;
    // « Enregistrer le brouillon » n'apparaît que s'il y a quelque chose à enregistrer.
    const brouillonPossible = !modeEdit && depAQuelqueChose;
    const nbDeposees = mesDepots.length, nbBrouillons = mesBrouillons.length;
    const compteurMesDem = nbDeposees + ' ' + EF(pluriel(nbDeposees, 'demande déposée', 'demandes déposées'), nbDeposees === 1 ? 'request filed' : 'requests filed')
      + (nbBrouillons ? ' · ' + nbBrouillons + ' ' + EF(pluriel(nbBrouillons, 'brouillon', 'brouillons'), nbBrouillons === 1 ? 'draft' : 'drafts') : '');
    // Mes demandes sur téléphone : une seule colonne, l'action alignée à gauche.
    const mesDemandesColonnes = s.larg >= 720 ? 'minmax(0,1fr) 130px minmax(160px,220px) 110px' : 'minmax(0,1fr)';
    const mesDemandesAlign = s.larg >= 720 ? 'right' : 'left';
    const detailDepuis = (d, etapes, neuf) => {
      const det = {
        probleme: [d.probleme, d.probleme], sansRien: [d.sansRien, d.sansRien],
        manquants: CHAMPS_DEPOT.filter((c) => c.groupe > 0 && (c.type === 'nombre' ? !nombreDepotOkYe3(d[c.cle]) : depVide(c))).map((c) => [c.nom[0] + ' — ' + PORTES[c.groupe].code, c.nom[1] + ' — ' + PORTES[c.groupe].code]),
        saisie: { ordre: d.ordre, utilisateurs: d.utilisateurs, impacts: (d.impacts || []).slice(), charge: d.charge },
      };
      if (etapes) det.etapes = etapes;
      if (neuf || (d.canal && d.canal !== '—')) { det.canal = [d.canal, d.canal]; det.instance = [d.canal, d.canal]; }
      if (neuf || (d.sponsor && d.sponsor !== '—')) det.sponsor = (d.sponsor && d.sponsor !== '—') ? d.sponsor : EF('non désigné — bloque la porte G2', 'not appointed — blocks gate G2');
      if (neuf || (d.enjeu && d.enjeu !== '—')) det.enjeu = (d.enjeu && d.enjeu !== '—') ? [d.enjeu, d.enjeu] : [EF('aucun enjeu visé', 'no stake targeted'), 'no stake targeted'];
      if (neuf) { det.date = AUJOURDHUI; det.budget = '—'; det.run = '—'; det.phase = ['Idée', 'Idea']; }
      return det;
    };
    const deposer = () => {
      if (!deposable) return;
      // Compléments refusés sur une demande qui n'est pas à soi, ou sans aucun changement (le renvoi n'est pas levé).
      if (modeEdit && !demEditAMoi) { this.confirmer(EF('Compléments refusés', 'Additions refused'), demEdit.nom, EF('seul son demandeur peut compléter cette demande', 'only its requester can complete this request'), 'refus'); return; }
      if (complementsVides && refusTxtYe3) { this.confirmer(EF('Valeur à corriger', 'Value to correct'), demEdit.nom, refusTxtYe3 + EF(' — rien d’autre n’a changé', ' — nothing else has changed'), 'refus'); return; }
      if (complementsVides) { this.confirmer(EF('Rien n’a changé', 'Nothing has changed'), demEdit.nom, EF('modifiez ou joignez quelque chose avant d’enregistrer des compléments', 'edit or attach something before saving additions'), 'refus'); return; }
      // En mode compléter, l'intitulé reste celui du dépôt : reçu, journal, alerte et fiche disent le même nom.
      const nom = modeEdit ? demEdit.nom : String(dep.intitule).trim();
      const saisie = Object.assign({}, depNetYe3, modeEdit ? { intitule: demEdit.nom } : {});
      if (modeEdit) {
        const id = demEdit.id;
        const etaitRenvoyee = etatDe(demEdit) === 'renvoyee';
        const det = detailDepuis(saisie, null, false);
        this.setState((st) => {
          const sur = Object.assign({}, st.demSur); sur[id] = { _saisie: saisie, _detail: det, _pieces: depPieces.slice() };
          const de = Object.assign({}, st.demEtats); delete de[id];
          return { demSur: sur, demEtats: de, dep: {}, depPieces: [], depEdit: null, depEtape: null, depBrouillon: null };
        });
        this.ajouterEtape(id, [identite.nom + ' apporte des compl\u00e9ments \u00e0 la demande' + (etaitRenvoyee ? ' \u2014 le renvoi est lev\u00e9, instruction \u00e0 reprendre' : ''), identite.nom + ' adds details to the request' + (etaitRenvoyee ? ' \u2014 the send-back is lifted, assessment to resume' : '')]);
        this.tracer('Compl\u00e9ments apport\u00e9s \u00e0 la demande \u00ab ' + nom + ' \u00bb' + (etaitRenvoyee ? ' \u2014 renvoi lev\u00e9, instruction \u00e0 reprendre' : ''), identite.nom, { demande: id });
        // L'auteur ne se notifie jamais lui-même : un PMO qui complète n'alerte pas le PMO.
        if (s.persona !== 'PMO') this.notifier('PMO', identite.nom, EF('Compléments apportés à « ', 'Details added to “') + nom + EF(' » — instruction à reprendre', '” — assessment to resume'), 'validation', id, EF('Reprendre l\u2019instruction', 'Resume assessment'));
        this.confirmer(EF('Compléments enregistrés', 'Additions saved'), nom, (s.persona !== 'PMO' ? EF('le PMO est notifié · instruction à reprendre', 'the PMO is notified · assessment to resume') : EF('instruction à reprendre', 'assessment to resume')) + (ecartesTxtYe3 ? ' · ' + ecartesTxtYe3 : ''));
        this.aller('demande', { demande: id });
        return;
      }
      const n = (s.nouvelles || []).length + 1;
      const id = 'dn' + n;
      const etapes = [
        [AUJOURDHUI.slice(0, 5), [identite.nom + ' dépose la demande — recevable', identite.nom + ' files the request — admissible'], 'fait'],
        ['—', ['Instruction du PMO : notation valeur et coût sur la grille du comité', 'PMO assessment: value and cost scoring on the committee grid'], 'attente'],
      ];
      const nouvelle = { id: id, nom: nom, demandeur: identite.service, valeur: null, cout: null, gate: 0, _par: identite.nom, _persona: s.persona, _saisie: saisie, _pieces: depPieces.slice(), _detail: detailDepuis(saisie, etapes, true) };
      // Le brouillon repris n'est retiré que s'il appartient à l'auteur du dépôt.
      const idBrouillon = brouillonAMoi ? brouillonRepris.id : null;
      this.setState((st) => ({ nouvelles: (st.nouvelles || []).concat([nouvelle]), dep: {}, depPieces: [], depEdit: null, depEtape: null, depBrouillon: null, brouillons: (st.brouillons || []).filter((b) => b.id !== idBrouillon) }), () => this.aller('demande', { demande: id }));
      this.tracer('Demande déposée par ' + identite.nom + ' — « ' + nom + ' » : recevable, en attente d\u2019instruction', identite.nom, { demande: id });
      if (s.persona !== 'PMO') this.notifier('PMO', identite.nom, EF('Nouvelle demande déposée : « ', 'New request filed: “') + nom + EF(' » — à instruire', '” — to assess'), 'demande', id, EF('Instruire', 'Assess'));
      this.confirmer(EF('Demande déposée', 'Request filed'), nom, EF('recevable · instruction attendue du PMO', 'admissible · assessment awaited from the PMO') + (ecartesTxtYe3 ? ' · ' + ecartesTxtYe3 : ''));
    };
    const enregistrerBrouillon = () => {
      if (!depAQuelqueChose) return;
      const nomB = String(dep.intitule || '').trim() || EF('Sans titre', 'Untitled');
      // On ne réécrit que son propre brouillon ; celui d'un autre reste intact et la saisie devient un nouveau brouillon.
      const idB = brouillonAMoi ? brouillonRepris.id : ('b' + Date.now());
      const b = { id: idB, saisie: Object.assign({}, dep), pieces: depPieces.slice(), date: AUJOURDHUI, nom: nomB, par: moiDep };
      this.setState((st) => ({ brouillons: (st.brouillons || []).filter((x) => x.id !== idB).concat([b]), dep: {}, depPieces: [], depEdit: null, depEtape: null, depBrouillon: null }));
      this.confirmer(EF('Brouillon enregistré', 'Draft saved'), nomB, EF('reprenez-le depuis Mes demandes — rien n\u2019est envoyé au PMO', 'resume it from My requests — nothing is sent to the PMO'));
      this.aller('mesdemandes');
    };
    const supprimerBrouillon = () => {
      if (!modeBrouillon) return;
      if (!brouillonAMoi) { this.confirmer(EF('Suppression refusée', 'Deletion refused'), brouillonRepris ? brouillonRepris.nom : EF('Brouillon', 'Draft'), EF('seul son auteur peut supprimer ce brouillon', 'only its author can delete this draft'), 'refus'); return; }
      const idB = brouillonRepris.id;
      const nomB = brouillonRepris.nom || EF('Sans titre', 'Untitled');
      this.setState((st) => ({ brouillons: (st.brouillons || []).filter((x) => x.id !== idB), dep: {}, depPieces: [], depEdit: null, depEtape: null, depBrouillon: null }));
      // Le journal ne cite pas l'intitulé : un brouillon reste invisible du PMO.
      this.tracer(TRACE_BROUILLON_SUPPRIME);
      this.confirmer(EF('Brouillon supprimé', 'Draft deleted'), nomB, EF('retiré de Mes demandes · rien n\u2019avait été envoyé au PMO', 'removed from My requests · nothing had been sent to the PMO'));
      this.aller('mesdemandes');
    };
    const abandonner = () => {
      this.setState({ dep: {}, depPieces: [], depEdit: null, depEtape: null, depBrouillon: null });
      if (modeEdit) this.aller('demande', { demande: demEdit.id }); else this.aller('mesdemandes');
    };
    const fmtTaille = (o) => (o >= 1048576 ? (o / 1048576).toFixed(1).replace('.', ',') + ' Mo' : (o === 0 ? '0 Ko' : Math.max(1, Math.round(o / 1024)) + ' Ko'));
    const joindre = (ev) => {
      const fs = Array.prototype.slice.call((ev.target && ev.target.files) || []);
      if (!fs.length) return;
      const ajout = fs.map((f) => ({ nom: f.name, taille: fmtTaille(f.size) }));
      // Même nom et même taille : c'est le même fichier, on ne le joint qu'une fois.
      const cle = (p) => p.nom + '|' + p.taille;
      const vus = depPieces.map(cle);
      const doubles = ajout.filter((a) => { const k = cle(a); if (vus.indexOf(k) !== -1) return true; vus.push(k); return false; });
      this.setState((st) => { const deja = (st.depPieces || []).map(cle); const neufs = ajout.filter((a) => { const k = cle(a); if (deja.indexOf(k) !== -1) return false; deja.push(k); return true; }); return { depPieces: (st.depPieces || []).concat(neufs) }; });
      if (doubles.length) this.confirmer(EF('Pièce déjà jointe', 'File already attached'), doubles.map((d) => d.nom).join(' · '), EF('le même fichier n\u2019est joint qu\u2019une fois', 'the same file is attached only once'), 'refus');
      try { ev.target.value = ''; } catch (e) {}
    };
    const piecesDepot = depPieces.map((p, i) => ({ nom: p.nom, taille: p.taille, retirer: () => this.setState((st) => ({ depPieces: (st.depPieces || []).filter((_, j) => j !== i) })) }));
    const STOP_MOTS = ['dans', 'pour', 'avec', 'sans', 'sous', 'vers', 'entre', 'projet', 'refonte', 'mise', 'outil', 'outils', 'application', 'nouvelle', 'nouveau', 'gestion', 'portail', 'systeme', 'solution', 'plateforme', 'service', 'services', 'direction', 'groupe', 'phase', 'vague'];
    const motsDe = (t) => String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').split(/[^a-z0-9]+/).filter((m) => m.length >= 4 && STOP_MOTS.indexOf(m) === -1);
    const motsQ = motsDe(dep.intitule);
    const scoreDoublon = (nomX) => { const communs = motsDe(nomX).filter((m) => motsQ.indexOf(m) !== -1); return communs.reduce((t, m) => t + m.length, 0) + (communs.length > 1 ? 4 : 0); };
    let doublon = null;
    if (motsQ.length) {
      const cands = DEM_TOUTES.filter((d) => d.id !== s.depEdit && !projetsCreesTous.some((p) => p.demande === d.id)).map((d) => ({ nom: d.nom, sc: scoreDoublon(d.nom), sous: PORTES[gateDe(d)].code + ' · ' + nomPorteYdm(gateDe(d)) + ' · ' + d.demandeur, ouvrir: this.demandeAccessible(d.id) ? (() => this.aller('demande', { demande: d.id })) : null }))
        // Relecture (ye3, décision n°1 « d9 partout ») : un projet ouvert depuis une demande se trouve comme projet, à la place de sa demande ; le lien ouvre la demande d'origine (pas encore de fiche projet).
        .concat(projetsCreesTous.map((p) => ({ nom: p.nom, sc: scoreDoublon(p.nom), sous: EF('projet en cours · ', 'project underway · ') + p.owner + EF(' · ouvert depuis une demande', ' · opened from a request'), ouvrir: this.demandeAccessible(p.demande) ? ouvrirCree(p) : null })))
        .concat(PROJETS.map((p) => ({ nom: p.nom, sc: scoreDoublon(p.nom), sous: EF('projet en cours · ', 'project underway · ') + p.owner, ouvrir: autorise('fiche') ? (() => this.aller('fiche', { fiche: p.id })) : null })));
      doublon = cands.filter((c) => c.sc >= 6).sort((a, b) => b.sc - a.sc)[0] || null;
    }
    // ---------- assistant de saisie : une question à la fois, avec aide ----------
    const ETAPES_DEP = CHAMPS_DEPOT;
    const nbEtapesDep = ETAPES_DEP.length + 1;
    const premierManquant = (() => { for (let i = 0; i < ETAPES_DEP.length; i++) { if (depVide(ETAPES_DEP[i])) return i; } return ETAPES_DEP.length; })();
    const etapeDep = (s.depEtape === null || s.depEtape === undefined) ? (Object.keys(dep).length ? premierManquant : 0) : Math.max(0, Math.min(nbEtapesDep - 1, s.depEtape));
    const allerEtape = (i) => { this.setState({ depEtape: Math.max(0, Math.min(nbEtapesDep - 1, i)) }); focusDepotYdm(3); };
    // L'étape auto (premier champ manquant) se fige dès la première saisie, sinon l'écran sauterait en pleine frappe.
    const fixer = () => { if (s.depEtape === null || s.depEtape === undefined) this.setState({ depEtape: etapeDep }); };
    // En mode compléter, l'intitulé est figé : poser l'ignore (champ en lecture seule).
    const poser = (cle, v) => { if (modeEdit && cle === 'intitule') return; if (cle === 'intitule' && typeof v === 'string' && v.length > 120) v = v.slice(0, 120); fixer(); this.majDep(cle, v); };
    const cDep = etapeDep < ETAPES_DEP.length ? ETAPES_DEP[etapeDep] : null;
    const estRelecture = !cDep;
    const nomGroupeDep = (g) => (g === 0 ? EF('Recevabilité', 'Admissibility') : ('G' + g + ' · ' + nomPorteYdm(g)));
    const txtDe = (c) => (c.type === 'multi' ? '' : String(dep[c.cle] === undefined ? '' : dep[c.cle]));
    const RX_SOL = /(application|logiciel|outil|plateforme|portail|\bsap\b|excel|module|licence|d[ée]velopp|\berp\b|\bcrm\b)/i;
    const RX_QUI = /(technicien|agent|client|utilisateur|[ée]quipe|service|direction|personne|collaborateur|chef|op[ée]rateur|fournisseur|salari|comptable|acheteur|manager|staff|team|user)/i;
    const RX_QUAND = /(20\d\d|depuis|chaque|par (jour|semaine|mois|an)|hebdo|quotidien|mensuel|tous les|toutes les|le soir|le matin|since|every|per (day|week|month))/i;
    const RX_RISQUE = /(risque|perte|p[ée]nalit|amende|retard|non-conform|sanction|co[uû]t|marge|rupture|erreur|litige|d[ée]lai|insatisf|risk|loss|penalt|fine|delay|cost|margin)/i;
    const RX_ECHEANCE = /(d.ici|avant |[àa] la prochaine|au prochain|fin 20|202\d|dans \d+ (mois|semaines|ans)|[àa] la cl[ôo]ture|prochain audit|trimestre|by |before |next |within)/i;
    const RX_VERBE = /^(r[ée]duire|fiabiliser|supprimer|rendre|s[ée]curiser|acc[ée]l[ée]rer|simplifier|tracer|automatiser|garantir|mesurer|unifier|limiter|[ée]viter|tenir|saisir|reduce|remove|secure|speed|simplify|track|automate|guarantee|measure|unify|avoid)/i;
    const checksDe = (c, t) => {
      const n = t.trim().length, chiffre = /\d/.test(t), sol = RX_SOL.test(t);
      if (c.cle === 'intitule') return [
        [n >= 3 && n <= 80, EF('Court : entre 3 et 80 caractères', 'Short: 3 to 80 characters'), false],
        [n > 0 && !sol, EF('Le besoin, pas la solution — pas d\u2019« application », d\u2019« outil », de « portail »', 'The need, not the solution — no “application”, “tool”, “portal”'), sol],
        [RX_VERBE.test(t.trim()), EF('Commence par le résultat attendu : réduire, fiabiliser, supprimer…', 'Starts with the expected outcome: reduce, secure, remove…'), false],
      ];
      if (c.cle === 'probleme') return [
        [n >= 120, EF('Assez de matière : 120 caractères au moins, une page au plus', 'Enough substance: at least 120 characters, one page at most'), false],
        [RX_QUI.test(t), EF('Qui est concerné', 'Who is affected'), false],
        [chiffre, EF('Un fait chiffré : volume, délai, fréquence', 'A quantified fact: volume, delay, frequency'), false],
        [RX_QUAND.test(t), EF('Depuis quand, ou à quelle fréquence', 'Since when, or how often'), false],
        [n > 0 && !sol, EF('Aucune solution imposée', 'No solution imposed'), sol],
      ];
      if (c.cle === 'sansRien') return [
        [n >= 80, EF('Assez de matière : 80 caractères au moins', 'Enough substance: at least 80 characters'), false],
        [RX_RISQUE.test(t), EF('La perte ou le risque, nommé', 'The loss or the risk, named'), false],
        [chiffre, EF('Un coût, un délai ou un volume chiffré', 'A quantified cost, delay or volume'), false],
        [RX_ECHEANCE.test(t), EF('Une échéance : quand cela devient grave', 'A deadline: when it gets serious'), false],
      ];
      return [];
    };
    const AMORCES = {
      intitule: [['Réduire le délai de ', 'Reduce the time to '], ['Fiabiliser ', 'Make reliable: '], ['Supprimer la ressaisie de ', 'Remove the re-entry of '], ['Rendre visible ', 'Make visible: ']],
      probleme: [['Aujourd\u2019hui, ', 'Today, '], ['Chaque semaine, ', 'Every week, '], ['Depuis 2024, ', 'Since 2024, '], ['Concrètement, ', 'Concretely, '], ['Les chiffres : ', 'The figures: ']],
      sansRien: [['Si rien ne change d\u2019ici ', 'If nothing changes by '], ['Chaque mois de retard coûte ', 'Each month of delay costs '], ['Le risque est ', 'The risk is '], ['À la prochaine ', 'At the next ']],
    };
    const RAPIDES = { utilisateurs: ['10', '50', '140', '500'], charge: ['50 j/h', '150 j/h', '300 j/h', '600 j/h'] };
    const REPERES = {
      canal: EF('Si la demande n\u2019a encore été évoquée nulle part, choisissez « Demande directe au PMO » : ce n\u2019est pas pénalisant, c\u2019est tracé.', 'If the request has not been raised anywhere yet, choose “Direct request to the PMO”: it is not penalising, it is recorded.'),
      ordre: EF('Gain annuel pour l\u2019entreprise, tout compris : temps économisé, pertes évitées, pénalités épargnées. Large est acceptable — c\u2019est le PMO qui affine.', 'Annual gain for the company, all included: time saved, losses avoided, penalties spared. Broad is fine — the PMO refines it.'),
      utilisateurs: identite.service === 'Services terrain' ? EF('Comptez les personnes dont le geste change. Repère : les services terrain comptent 140 techniciens.', 'Count the people whose work changes. Benchmark: field services have 140 technicians.') : EF('Comptez les personnes dont le geste change, pas les comptes ouverts.', 'Count the people whose work changes, not the accounts opened.'),
      enjeu: EF('Les enjeux viennent de la stratégie DSI votée. Choisissez celui que la demande sert le plus directement.', 'The stakes come from the voted IT strategy. Pick the one the request serves most directly.'),
      charge: EF('Repères : une interface entre deux systèmes ≈ 40–80 j/h · une application mobile métier ≈ 150–300 j/h · un portail self-service ≈ 200–400 j/h.', 'Benchmarks: an interface between two systems ≈ 40–80 person-days · a business mobile app ≈ 150–300 · a self-service portal ≈ 200–400.'),
      impacts: EF('Dans le doute, cochez : l\u2019instruction retirera ce qui ne tient pas.', 'When in doubt, tick it: the assessment will remove what does not hold.'),
      sponsor: EF('Un directeur qui accepte de défendre le sujet en comité. Vous pouvez vous désigner vous-même.', 'A director who agrees to defend the topic in committee. You may name yourself.'),
    };
    const inserer = (c, texte) => { const v = txtDe(c); const sep = v && !/\s$/.test(v) ? (c.type === 'long' ? '\n' : ' ') : ''; poser(c.cle, v + sep + texte); };
    const apercuDe = (c) => {
      const v = dep[c.cle];
      if (c.type === 'multi') return (v || []).map((x) => { const o = (OPTS_DEPOT[c.options] || []).filter((y) => y[0] === x)[0]; return o ? TT(o) : x; }).join(' · ');
      if (v === undefined || v === '' || v === '—') return '';
      const opts = c.options ? OPTS_DEPOT[c.options] : null; const o = opts ? opts.filter((x) => x[0] === v)[0] : null;
      return o ? TT(o) : String(v);
    };
    const champDep = cDep ? (() => {
      const c = cDep, t = txtDe(c), n = t.trim().length, opts = c.options ? OPTS_DEPOT[c.options] : [];
      const nomCourt = identite.nom.split(' ').pop();
      const checks = checksDe(c, t).map((k) => ({ texte: k[1], marque: k[0] ? '✓' : (k[2] ? '!' : '○'), couleur: k[0] ? GREEN : (k[2] ? AMBER : 'rgba(255,255,255,0.4)'), texteCouleur: k[0] ? 'rgba(255,255,255,0.88)' : (k[2] ? AMBER : 'rgba(255,255,255,0.6)') }));
      const amorces = (AMORCES[c.cle] || []).map((a) => ({ texte: TT(a), inserer: () => inserer(c, TT(a)) }));
      const rapides = (RAPIDES[c.cle] || []).map((r) => ({ nom: r, choisir: () => poser(c.cle, r), bord: t === r ? CYAN : 'rgba(255,255,255,0.2)', fond: t === r ? 'rgba(0,217,255,0.16)' : 'transparent' }));
      const exemple = c.exemple ? TT(c.exemple).replace(/^(ex\.|e\.g\.)\s*/i, '') : '';
      return {
        cle: c.cle, nom: TT(c.nom), aide: TT(c.aide), valeur: c.type === 'multi' ? '' : t, placeholder: exemple,
        estTexte: c.type === 'texte', estLong: c.type === 'long', estChoix: c.type === 'choix', estNombre: c.type === 'nombre', estMulti: c.type === 'multi',
        saisir: (e) => poser(c.cle, e.target.value),
        clavier: (e) => { if (e.key === 'Enter') { e.preventDefault(); allerEtape(etapeDep + 1); } },
        cartes: c.type === 'choix' ? opts.filter((o) => o[0] !== '—').map((o, i) => { const on = t === o[0]; const vous = c.cle === 'sponsor' && o[0].indexOf(nomCourt) !== -1; return { nom: TT(o) + (vous ? EF(' · vous', ' · you') : ''), marque: on ? '●' : '○', bord: on ? CYAN : 'rgba(255,255,255,0.14)', fond: on ? 'rgba(0,217,255,0.12)' : 'rgba(255,255,255,0.02)', couleur: on ? CYAN : 'rgba(255,255,255,0.4)', choisir: () => poser(c.cle, on ? '—' : o[0]), premier: i === 0 ? '1' : null }; }) : [],
        puces: c.type === 'multi' ? opts.map((o, i) => { const on = (dep[c.cle] || []).indexOf(o[0]) !== -1; return { nom: TT(o), bord: on ? CYAN : 'rgba(255,255,255,0.2)', fond: on ? 'rgba(0,217,255,0.16)' : 'transparent', basculer: () => { fixer(); this.basculerDep(c.cle, o[0]); }, premier: i === 0 ? '1' : null }; }) : [],
        amorces, amorcesVisibles: amorces.length > 0 && (c.type === 'long' || n === 0),
        rapides, rapidesVisibles: rapides.length > 0,
        exemple, exempleVisible: !!exemple && n === 0 && c.type === 'long', partirExemple: () => poser(c.cle, exemple),
        checks, checksVisibles: checks.length > 0,
        compteur: n + EF(' caractères', ' characters'), compteurVisible: c.type === 'long',
        repere: (modeEdit && c.cle === 'intitule') ? EF('L\u2019intitulé reste celui du dépôt : complétez les autres champs.', 'The title stays as filed: complete the other fields.') : (REPERES[c.cle] || ''),
        repereVisible: (modeEdit && c.cle === 'intitule') || !!REPERES[c.cle],
        entreeVisible: c.type === 'texte' || c.type === 'nombre',
        lecture: modeEdit && c.cle === 'intitule',
        longueurMax: c.cle === 'intitule' ? 120 : null,
      };
    })() : {};
    const progDepot = [];
    for (let i = 0; i < nbEtapesDep; i++) {
      const ok = i < ETAPES_DEP.length ? !depVide(ETAPES_DEP[i]) : deposable;
      progDepot.push({ nom: i < ETAPES_DEP.length ? TT(ETAPES_DEP[i].nom) : EF('Relecture & dépôt', 'Review & file'), fond: i === etapeDep ? CYAN : (ok ? 'rgba(16,185,129,0.65)' : 'rgba(255,255,255,0.14)'), aller: () => allerEtape(i) });
    }
    const etapesDepot = [];
    GROUPES_DEPOT.forEach((g) => {
      const champs = ETAPES_DEP.filter((c) => c.groupe === g.gate);
      const remplis = champs.filter((c) => !depVide(c)).length;
      etapesDepot.push({ estTitre: true, estLigne: false, nom: nomGroupeDep(g.gate), compteur: remplis + ' / ' + champs.length, couleur: remplis === champs.length ? GREEN : (g.gate === 0 ? AMBER : 'rgba(255,255,255,0.45)') });
      champs.forEach((c) => {
        const i = ETAPES_DEP.indexOf(c), on = i === etapeDep, ok = !depVide(c), ap = apercuDe(c);
        etapesDepot.push({ estTitre: false, estLigne: true, nom: TT(c.nom), apercu: ap, apercuVisible: !!ap, marque: ok ? '✓' : (c.groupe === 0 ? '!' : '○'), marqueCouleur: ok ? GREEN : (c.groupe === 0 ? AMBER : 'rgba(255,255,255,0.35)'), filet: on ? CYAN : 'transparent', fond: on ? 'rgba(0,217,255,0.08)' : 'transparent', poids: on ? 700 : 500, couleur: on ? '#FFFFFF' : 'rgba(255,255,255,0.75)', aller: () => allerEtape(i) });
      });
    });
    etapesDepot.push({ estTitre: true, estLigne: false, nom: EF('Dépôt', 'Filing'), compteur: '', couleur: 'rgba(255,255,255,0.45)' });
    etapesDepot.push({ estTitre: false, estLigne: true, nom: EF('Relecture & dépôt', 'Review & file'), apercu: deposable ? EF('prête à déposer', 'ready to file') : (manquantsDepot.length + EF(pluriel(manquantsDepot.length, ' champ obligatoire manquant', ' champs obligatoires manquants'), plurielEn(manquantsDepot.length, ' required field missing', ' required fields missing'))), apercuVisible: true, marque: deposable ? '✓' : '○', marqueCouleur: deposable ? GREEN : 'rgba(255,255,255,0.35)', filet: estRelecture ? CYAN : 'transparent', fond: estRelecture ? 'rgba(0,217,255,0.08)' : 'transparent', poids: estRelecture ? 700 : 500, couleur: estRelecture ? '#FFFFFF' : 'rgba(255,255,255,0.75)', aller: () => allerEtape(ETAPES_DEP.length) });
    // « renseigné » suit la même règle que le dépôt (depVide) ; une valeur saisie mais refusée reste visible, en ambre.
    const relecture = ETAPES_DEP.map((c, i) => { const ap = apercuDe(c); const ok = !depVide(c); return { nom: TT(c.nom), valeur: ap || '—', couleur: ok ? '#FFFFFF' : (ap ? AMBER : 'rgba(255,255,255,0.35)'), etat: ok ? EF('renseigné', 'filled in') : (ap ? EF('à corriger', 'to fix') : (c.groupe === 0 ? EF('obligatoire', 'required') : ('G' + c.groupe))), etatCouleur: ok ? GREEN : ((ap || c.groupe === 0) ? AMBER : 'rgba(255,255,255,0.45)'), aller: () => allerEtape(i) }; });
    const cDepRempli = !!cDep && !depVide(cDep);
    const stopper = (fn) => (ev) => { if (ev && ev.stopPropagation) ev.stopPropagation(); fn(); };
    // Seuls les brouillons de la personne connectée : elle seule les reprend, les supprime ou les dépose.
    const brouillonsVues = mesBrouillons.map((b) => {
      const reprendre = () => { this.aller('depot', { dep: Object.assign({}, b.saisie || {}), depPieces: (b.pieces || []).slice(), depEdit: b.id, depEtape: null, depBrouillon: b.id }); focusDepotYdm(15); };
      return {
        nom: b.nom || (b.saisie || {}).intitule || EF('Sans titre', 'Untitled'), date: b.date || AUJOURDHUI, motif: '', motifVisible: false,
        gate: EF('brouillon', 'draft'), gateCouleur: 'rgba(255,255,255,0.45)',
        etat: EF('non déposé — invisible du PMO', 'not filed — invisible to the PMO'), etatCouleur: 'rgba(255,255,255,0.62)',
        actionNom: EF('reprendre →', 'resume →'), actionCouleur: CYAN,
        agir: stopper(reprendre), ouvrir: reprendre,
      };
    });
    const mesDemandesVues = brouillonsVues.concat(mesDepots.map((d) => {
      const g = gateDe(d), et = etatDe(d), x = detailDe(d);
      const notee = !!(x.notesV && x.notesC);
      const peutCompleter = (s.persona === 'Demandeur' || s.persona === 'Contributeur') && (et === 'renvoyee' || g < 3) && et !== 'refusee';
      const etatTxt = et === 'refusee' ? EF('refusée — motif transmis', 'refused — reason sent')
        : (et === 'renvoyee' ? EF('renvoyée — compléments attendus', 'sent back — additions expected')
        : (g >= 4 ? EF('devenue projet du portefeuille', 'became a portfolio project')
        : (notee ? EF('notée ', 'scored ') + valeurDe(d) + '/10 · ' + coutDe(d) + '/10' + EF(' — en instruction', ' — under assessment')
        : (g === 0 ? EF('en attente d\u2019instruction', 'awaiting assessment') : EF('en instruction', 'under assessment')))));
      const ouvrir = () => this.aller('demande', { demande: d.id });
      const completer = () => { this.aller('depot', { dep: Object.assign({}, saisieDe(d)), depPieces: piecesDe(d).slice(), depEdit: d.id, depEtape: null }); focusDepotYdm(15); };
      return {
        nom: d.nom, date: x.date || '', motif: motifDe(d), motifVisible: !!motifDe(d),
        gate: PORTES[g].code + ' · ' + nomPorteYdm(g),
        gateCouleur: et === 'refusee' ? RED : (g >= 3 ? GREEN : (g >= 2 ? CYAN : AMBER)),
        etat: etatTxt, etatCouleur: et === 'refusee' ? RED : (et === 'renvoyee' ? AMBER : 'rgba(255,255,255,0.72)'),
        actionNom: peutCompleter ? EF('compléter →', 'complete →') : EF('ouvrir →', 'open →'),
        actionCouleur: et === 'renvoyee' && peutCompleter ? AMBER : CYAN,
        agir: stopper(peutCompleter ? completer : ouvrir), ouvrir: ouvrir,
      };
    }));
    const dPorte = DEM_TOUTES.filter((x) => x.id === s.porteEnCours && gateDe(x) < 4)[0];
    const gSuiv = dPorte ? gateDe(dPorte) + 1 : 0;
    const critList = dPorte ? (CRITERES_PORTE[gSuiv] || []) : [];
    const xPorte = dPorte ? detailDe(dPorte) : null;
    const critVues = critList.map((c, i) => {
      let auto = false;
      try { auto = !!(xPorte && CRIT_AUTO[gSuiv] && CRIT_AUTO[gSuiv][i] && CRIT_AUTO[gSuiv][i](xPorte)); } catch (e) { auto = false; }
      // Un critère contredit par la fiche (décision de la Direction, montant invalide) ne peut pas être coché à la main.
      const ecart = auto ? null : ecartCrit(gSuiv, i, xPorte);
      const contredit = !!(ecart && ecart.contredit);
      const manuel = !contredit && !!(s.critCoches && s.critCoches[i]);
      const on = auto || manuel;
      return {
        texte: c, marque: on ? '✓' : (contredit ? '✕' : ''), marqueCouleur: contredit ? RED : GREEN, on: on, manuel: manuel,
        origine: auto ? EF('vérifié dans la fiche', 'verified in the sheet') : (contredit ? ecart.texte : ((manuel ? EF('coché à la main — l\u2019écart est tracé', 'ticked by hand — the gap is recorded') : (ecart ? '' : EF('absent de la fiche — à cocher seulement si vérifié autrement', 'missing from the sheet — tick only if verified otherwise'))) + (ecart ? (manuel ? ' · ' : '') + ecart.texte : ''))),
        origineCouleur: auto ? GREEN : (contredit ? RED : ((manuel || ecart) ? AMBER : 'rgba(255,255,255,0.45)')),
        bord: on ? GREEN : (contredit ? RED : 'rgba(255,255,255,0.24)'),
        fond: on ? 'rgba(16,185,129,0.20)' : (contredit ? 'rgba(239,68,68,0.12)' : 'transparent'),
        couleur: on ? '#FFFFFF' : 'rgba(255,255,255,0.72)',
        curseur: auto ? 'default' : (contredit ? 'not-allowed' : 'pointer'),
        basculer: () => { if (auto || contredit) return; this.setState((st) => ({ critCoches: Object.assign({}, st.critCoches, { [i]: !(st.critCoches && st.critCoches[i]) }) })); },
      };
    });
    const nbCrit = critVues.filter((c) => c.on).length;
    const nbCritMain = critVues.filter((c) => c.manuel).length;
    const motifOk = String(s.porteMotif || '').trim().length >= MOTIF_MIN;
    const critOk = critVues.length > 0 && nbCrit === critVues.length;

    // ---------- feuille de route ----------
    // simulation « +4 semaines » : la vague 2 glisse de 28 j ; un projet qui dépend d'un projet de la vague 2 (ROUTE[id].dep) glisse d'autant
    const GLISSE_J = 28;
    const glisseDe = (id) => {
      const r = ROUTE[id];
      if (!s.decale || !r || estSorti(id)) return 0;
      if (r.vague === 2) return GLISSE_J;
      return (r.dep && ROUTE[r.dep] && ROUTE[r.dep].vague === 2 && !estSorti(r.dep)) ? GLISSE_J : 0;
    };
    // « jj.mm » ou « jj.mm.aaaa » → position en mois sur l'année (janvier = 0) ; null si la date manque
    const moisDeDate = (d) => { const m = String(d || '').match(/^(\d{1,2})\.(\d{1,2})/); return m ? (Number(m[2]) - 1) + (Number(m[1]) - 1) / 30.4 : null; };
    const pctMois = (m) => ((Math.max(0, Math.min(12, m)) / 12) * 100).toFixed(2) + '%';
    const routePf = mesProjets.filter((p) => !s.focus || p.id === s.focus).map((p) => {
      const r = routeYe1(p.id);
      const glisse = glisseDe(p.id);
      const dec = glisse / 30.4;
      // un seul écart par projet : celui du portefeuille, en jours ; le référentiel s'en déduit
      const ecartJ = p.ecart + glisse;
      const baseDuree = r.duree - p.ecart / 30.4;
      const jalonM = r.jalon + dec;
      const depNom = (glisse && r.vague !== 2) ? ((PROJETS.filter((x) => x.id === r.dep)[0] || {}).nom || '') : '';
      return {
        nom: p.nom,
        cp: CP_PROJET[p.id] + ' \u00b7 ' + EF('fiche ', 'sheet ') + completude(p.id) + ' %',
        cpCouleur: completude(p.id) >= 85 ? 'rgba(255,255,255,0.45)' : (completude(p.id) >= 60 ? AMBER : RED),
        ouvrir: () => this.aller('fiche', { fiche: p.id }),
        left: pctMois(r.debut + dec),
        width: pctMois(Math.min(r.duree, 12 - (r.debut + dec))),
        baseLeft: ((r.debut / 12) * 100).toFixed(2) + '%',
        baseWidth: ((baseDuree / 12) * 100).toFixed(2) + '%',
        // le jalon reste dans l'année affichée ; au-delà de décembre, il est annoncé « reporté en 2027 »
        jalon: pctMois(jalonM), aJalon: true,
        couleur: estSorti(p.id) ? 'rgba(255,255,255,0.28)' : ETAT_COULEUR[p.etat],
        derive: estSorti(p.id) ? EF('sorti du portefeuille 2026 le ' + JOUR_YE2 + ' · à confirmer au comité du 18.09', 'out of the 2026 portfolio on ' + JOUR_YE2 + ' · to be confirmed at the committee of 18.09') : ((ecartJ === 0 ? EF('au référentiel', 'on baseline') : ((ecartJ > 0 ? '+' : '−') + Math.abs(ecartJ) + EF(' j sur référentiel', ' d against baseline')))
          + (glisse ? (depNom ? EF(' · dont +' + glisse + ' j simulés, via ' + depNom, ' · incl. +' + glisse + ' d simulated, via ' + depNom) : EF(' · dont +' + glisse + ' j simulés', ' · incl. +' + glisse + ' d simulated')) : '')
          + (jalonM > 12 ? EF(' · jalon reporté en 2027', ' · milestone pushed to 2027') : '')),
        derCouleur: estSorti(p.id) ? 'rgba(255,255,255,0.5)' : (ecartJ > 5 ? RED : (ecartJ > 0 ? AMBER : 'rgba(255,255,255,0.5)')),
        opacite: estSorti(p.id) ? 0.5 : 1,
        glisse: glisse, depNom: depNom, horsAnnee: jalonM > 12 && !estSorti(p.id),
      };
    });
    // projets créés : pas encore de référentiel ; la barre part de leur ouverture et court jusqu'à décembre
    const routeCrees = s.focus ? [] : mesCrees.map((p) => {
      const debut = moisDeDate(p.depuis || AUJOURDHUI);
      const jal = moisDeDate(p.jalon);
      return {
        nom: p.nom,
        cp: (p.cp && p.cp !== '—' ? p.cp : EF('chef de projet à nommer', 'project manager to name')) + ' · ' + EF('fiche projet à produire', 'project sheet to produce'),
        cpCouleur: AMBER, ouvrir: ouvrirCree(p),
        left: pctMois(debut), width: pctMois(12 - debut), baseLeft: '0%', baseWidth: '0%',
        jalon: jal === null ? '0%' : pctMois(jal), aJalon: jal !== null,
        couleur: ETAT_COULEUR[p.etat] || CYAN,
        derive: EF('issu de la demande · référentiel à poser', 'from the request · baseline to set'), derCouleur: 'rgba(255,255,255,0.5)', opacite: 1,
        glisse: 0, depNom: '', horsAnnee: false,
      };
    });
    const route = routePf.concat(routeCrees);
    // « Ce que le décalage casse » : tiré des lignes ci-dessus, rien d'écrit à la main
    const vague2Glisse = routePf.filter((x) => x.glisse && !x.depNom);
    const parDependance = routePf.filter((x) => x.glisse && x.depNom);
    const jalons2027 = routePf.filter((x) => x.horsAnnee);
    const texteDecalage = !s.decale ? '' : EF(
      (vague2Glisse.length ? vague2Glisse.map((x) => x.nom).join(', ') + ' ' + pluriel(vague2Glisse.length, 'glisse', 'glissent') + ' de ' + GLISSE_J + ' j' : 'Aucun projet de la vague 2 dans cette vue')
        + (parDependance.length ? ' · ' + parDependance.map((x) => x.nom + ' dépend de ' + x.depNom + ' et glisse d’autant').join(' · ') : '')
        + (jalons2027.length ? ' · ' + pluriel(jalons2027.length, 'le jalon de ', 'les jalons de ') + jalons2027.map((x) => x.nom).join(', ') + ' ' + pluriel(jalons2027.length, 'passe', 'passent') + ' en 2027' : '') + '.',
      (vague2Glisse.length ? vague2Glisse.map((x) => x.nom).join(', ') + ' ' + pluriel(vague2Glisse.length, 'slips', 'slip') + ' by ' + GLISSE_J + ' d' : 'No wave-2 project in this view')
        + (parDependance.length ? ' · ' + parDependance.map((x) => x.nom + ' depends on ' + x.depNom + ' and slips as much').join(' · ') : '')
        + (jalons2027.length ? ' · ' + pluriel(jalons2027.length, 'the milestone of ', 'the milestones of ') + jalons2027.map((x) => x.nom).join(', ') + ' ' + pluriel(jalons2027.length, 'moves', 'move') + ' to 2027' : '') + '.');

    // ---------- scénarios ----------
    const defaut = SCENARIOS.filter((x) => x.id === s.scenario)[0] || SCENARIOS[0];
    const scenSoumis = s.scenSoumis || null, scenArrete = s.scenArrete || null;
    // un scénario soumis ou arrêté est figé : sa carte et sa liste lisent ce qui a été soumis, plus le brouillon
    const fige = scenArrete || scenSoumis;
    const figeDe = (id) => (fige && fige.id === id ? fige.exclus : null);
    const nomScen = (sc) => nomScenarioArb(sc, EF);
    const nomScenFr = (sc) => nomScenarioArb(sc, (fr) => fr);
    const horsCourant = figeDe(s.scenario) || s.horsScenario[s.scenario] || defaut.exclus;
    const dedans = (id, exclus) => exclus.indexOf(id) === -1;
    // lot chiffres (ye1) : les projets ouverts depuis une demande (d9, ceux créés en séance) sont retenus d'office dans chaque scénario :
    // budget voté en G4 et note de valeur de leur demande comptés, charge comptée seulement si leurs ETP sont connus (sinon « non estimée »).
    // Ils ne se sortent pas d'un scénario et ne comptent pas pour « garder au moins un projet » : les exclusions existantes ne changent pas.
    const creesScenYe1 = projetsCreesTous.filter((p) => !estSorti(p.id));
    // (passe 5) une demande jamais notée (valeur null) ou sans note lisible compte 5, la valeur par défaut, comme une demande introuvable
    const valeurCreeYe1 = (p) => { const d = DEM_TOUTES.filter((x) => x.id === p.demande)[0]; const v = d ? valeurDe(d) : null; return typeof v === 'number' && isFinite(v) ? v : 5; };
    const baseCreesYe1 = { bud: creesScenYe1.reduce((t, p) => t + budgetCreeYch(p), 0), etp: creesScenYe1.reduce((t, p) => t + etpCreeYe1(p), 0), val: creesScenYe1.reduce((t, p) => t + valeurCreeYe1(p), 0) };
    // lot chiffres (ye1, relecture) : « garder au moins un projet » compte les projets d'origine. Quand ils sont tous sortis mais qu'un
    // projet ouvert depuis une demande reste retenu, le portefeuille n'est pas vide : la jauge et le refus disent la règle telle qu'elle est.
    const videScenYe1 = () => (creesScenYe1.length
      ? { badge: EF('Aucun projet d’origine gardé', 'No original project kept'), couleur: RED, niveau: 4, chemin: EF('Tous les projets d’origine sont sortis\u00a0: gardez-en au moins un. Les projets ouverts depuis une demande, retenus d’office, ne suffisent pas pour soumettre un scénario au comité.', 'Every original project is dropped: keep at least one. Projects opened from a request, kept by default, are not enough to submit a scenario to the committee.') }
      : { badge: EF('Aucun projet gardé', 'No project kept'), couleur: RED, niveau: 4, chemin: EF('Tous les projets sont sortis\u00a0: gardez au moins un projet, un portefeuille vide ne se soumet pas au comité.', 'Every project is dropped: keep at least one project, an empty portfolio is not submitted to the committee.') });
    const refusVideScenYe1 = () => (creesScenYe1.length
      ? [EF('Garder au moins un projet d’origine', 'Keep at least one original project'), EF('ce scénario sort tous les projets d’origine\u00a0: les projets ouverts depuis une demande, retenus d’office, ne suffisent pas pour le soumettre au comité', 'this scenario drops every original project: projects opened from a request, kept by default, are not enough to submit it to the committee')]
      : [EF('Garder au moins un projet', 'Keep at least one project'), EF('ce scénario sort tous les projets\u00a0: un portefeuille vide ne se soumet pas au comité', 'this scenario drops every project: an empty portfolio is not submitted to the committee')]);
    // lot chiffres (ye1, e2e-149) : le résumé d'une carte dit vrai sur ses chiffres. La « Référence » vaut les engagés du Portefeuille
    // (projets ouverts depuis une demande compris) tant qu'aucun scénario n'a sorti de projet ; après l'arrêt d'un scénario qui en
    // sort, elle reste la base d'avant l'arbitrage, et le dit.
    // lot chiffres (ye1, passe 3) : CAPEX et OPEX d'un scénario, comptés comme le réel de l'Économie (capexBrut, opexBrut) mais sur sa
    // liste : budget des projets gardés, part consommée des projets qu'il sort (partConso), projets ouverts depuis une demande ; leviers non
    // compris, comme la carte. Sa place face à l'enveloppe se juge comme dansLaCible : chaque nature dans son enveloppe votée, et le total.
    // (passe 4) l'Économie, elle, compte les leviers simulés qui bougent le budget (nbSLeviers, nbBLeviers) : s'il y en a, la phrase le dit.
    const enveloppeScenYe1 = (exclus) => {
      const nat = (n) => PROJETS.reduce((t, p) => t + (dedans(p.id, exclus) ? BUDGET[p.id][n] : partConso(p, n)), 0) + creesScenYe1.reduce((t, p) => t + montantCreeYch(p[n]), 0);
      const capex = nat('capex'), opex = nat('opex'), env = ENVELOPPE.capex + ENVELOPPE.opex, m1 = (v) => fmtMEur(v, 1), m2 = (v) => fmtMEur(v, 2), f1 = (v) => mEurFrYe1(v, 1), f2 = (v) => mEurFrYe1(v, 2), hl = nbSLeviers + nbBLeviers > 0 ? EF(', hors leviers simulés', ', excluding simulated levers') : '';
      const eC = arrondi2(capex - ENVELOPPE.capex), eO = arrondi2(opex - ENVELOPPE.opex), eT = arrondi2(arrondi2(capex) + arrondi2(opex) - env);
      if (eC <= 0 && eO <= 0 && eT <= 0) return EF('Le scénario tient dans l’enveloppe votée de ' + f1(env) + hl + '\u00a0: CAPEX et OPEX chacun dans la sienne.', 'The scenario fits within the voted ' + m1(env) + ' envelope' + hl + ': CAPEX and OPEX each within its own.');
      if (eT <= 0) return eO > 0 ? EF('Le total tient sous les ' + f1(env) + ' votés' + hl + ', mais l’OPEX dépasse de ' + f2(eO) + ' son enveloppe de ' + f1(ENVELOPPE.opex) + '.', 'The total stays under the voted ' + m1(env) + hl + ', but OPEX exceeds its ' + m1(ENVELOPPE.opex) + ' envelope by ' + m2(eO) + '.')
        : EF('Le total tient sous les ' + f1(env) + ' votés' + hl + ', mais le CAPEX dépasse de ' + f2(eC) + ' son enveloppe de ' + f1(ENVELOPPE.capex) + '.', 'The total stays under the voted ' + m1(env) + hl + ', but CAPEX exceeds its ' + m1(ENVELOPPE.capex) + ' envelope by ' + m2(eC) + '.');
      return EF('Le scénario dépasse l’enveloppe de ' + f1(env) + ' de ' + f2(eT) + hl + '\u00a0: ', 'The scenario exceeds the ' + m1(env) + ' envelope by ' + m2(eT) + hl + ': ')
        + (eC > 0 && eO > 0 ? EF('les deux natures dépassent, ' + f2(eC) + ' de CAPEX et ' + f2(eO) + ' d’OPEX.', 'both natures overrun, ' + m2(eC) + ' of CAPEX and ' + m2(eO) + ' of OPEX.')
          : (eC > 0 ? EF('le CAPEX dépasse la sienne de ' + f2(eC) + ', l’OPEX reste dans la sienne.', 'CAPEX exceeds its own by ' + m2(eC) + ', OPEX stays within its own.')
            : EF('l’OPEX dépasse la sienne de ' + f2(eO) + ', le CAPEX reste dans la sienne.', 'OPEX exceeds its own by ' + m2(eO) + ', CAPEX stays within its own.')));
    };
    const resumeScenYe1 = (x, c) => {
      // (passe 3) la base ne se date pas : un projet ouvert depuis une demande après l'arrêt y entre aussi ; elle se décrit par sa liste
      if (x.id === 'ref' && scenArrete && scenArrete.exclus.length) return EF('Tous les projets d’origine gardés, sans arbitrage', 'Every original project kept, with no arbitration')
        + (creesScenYe1.length ? EF(', plus ' + pluriel(creesScenYe1.length, 'le projet ouvert', 'les ' + creesScenYe1.length + ' projets ouverts') + ' depuis une demande', ', plus ' + plurielEn(creesScenYe1.length, 'the project', 'the ' + creesScenYe1.length + ' projects') + ' opened from a request') : '')
        + EF('\u00a0: la base d’avant l’arrêt de «\u00a0' + nomScen(scenArrete) + '\u00a0», à laquelle se comparent les scénarios.', ': the baseline from before “' + nomScen(scenArrete) + '” was settled, which the scenarios are compared with.');
      // lot chiffres (ye1, e2e-176) : « Budget −20 % » est la proposition de la direction financière ; ce qu'elle rend vraiment (budget
      // non consommé du projet sorti) et sa place face à l'enveloppe, nature par nature (enveloppeScenYe1), se lisent sur la carte.
      if (x.id === 'budget') {
        const cR = calcul([]), rendu = cR.bud - c.bud, libere = cR.etp - c.etp;
        const pctR = cR.bud > 0 ? Math.round((rendu / cR.bud) * 100) : 0;
        // (passe 3) ce qu'il rend se lit sur la Référence d'origine (tous les projets gardés) ; si la carte Référence est ajustée, la phrase le dit et donne cette base
        const refAjusteeYe1 = (figeDe('ref') || s.horsScenario.ref || []).length > 0;
        return EF('Proposition de la direction financière, objectif −20\u00a0%\u00a0: sortir le plus gros budget non encore engagé. Il ne rend que ' + mEurFrYe1(rendu, 1) + ' (' + fmtNombre(-pctR) + '\u00a0% sur la Référence' + (refAjusteeYe1 ? ' d’origine, ' + mEurFrYe1(cR.bud, 1) : '') + '), le consommé restant au réel, et ne libère que ' + F1(libere) + '\u00a0ETP. ',
          'Finance’s proposal, target −20%: drop the largest budget not yet committed. It returns only ' + fmtMEur(rendu, 1) + ' (' + fmtNombre(-pctR) + '% of the ' + (refAjusteeYe1 ? 'original Baseline, ' + fmtMEur(cR.bud, 1) : 'Baseline') + '), the amount already spent staying in the actuals, and frees only ' + F1(libere) + ' FTE. ') + enveloppeScenYe1(x.exclus);
      }
      return EF(x.resume, x.resumeEn || x.resume);
    };
    // lot chiffres (ye1, e2e-176) : un projet sorti par un scénario ne rend que son budget non consommé ; son consommé reste au réel,
    // comme dans les engagés du Portefeuille et du COMEX (engagesYch). La Référence vaut donc les engagés, un scénario arrêté aussi.
    const calcul = (exclus) => {
      const gardes = PROJETS.filter((p) => dedans(p.id, exclus));
      const bud = gardes.reduce((t, p) => t + parseFloat(p.budget.replace(',', '.')), 0) + PROJETS.filter((p) => !dedans(p.id, exclus)).reduce((t, p) => t + consoProjet(p), 0);
      const etp = gardes.reduce((t, p) => t + (ETP[p.id] || 0), 0);
      const val = gardes.reduce((t, p) => t + p.valeur, 0);
      return { bud: bud + baseCreesYe1.bud, etp: etp + baseCreesYe1.etp, val: val + baseCreesYe1.val, pct: Math.round(((etp + baseCreesYe1.etp) / CAPACITE_NETTE) * 100), n: gardes.length };
    };
    // jauge d'effort : combien manque-t-il, et quel est le chemin le plus court pour tenir
    const F1 = (n) => n.toFixed(1).replace('.', ',');
    const ORANGE = '#F97316';
    const jaugeEffort = (c, exclus) => {
      const ecart = c.etp - CAPACITE_NETTE;
      // un portefeuille vide ne tient pas : il ne se soumet pas
      if (!c.n) return videScenYe1();
      if (c.pct <= 95) return { badge: EF('Tient', 'Holds'), couleur: GREEN, niveau: 0, chemin: EF('Marge de ' + F1(-ecart) + ' ETP sous la capacité nette : soumis en l\u2019état.', F1(-ecart) + ' FTE of margin under the net capacity: submitted as is.') };
      if (c.pct <= 100) return { badge: EF('Tient · sans marge', 'Holds · no margin'), couleur: AMBER, niveau: 1, chemin: EF(F1(-ecart) + ' ETP de marge seulement, au-dessus de l\u2019objectif de 95 % : à soumettre avec réserve.', 'Only ' + F1(-ecart) + ' FTE of margin, above the 95% target: to be submitted with a caveat.') };
      if (ecart <= 1) return { badge: EF('Ajustement léger', 'Light adjustment'), couleur: AMBER, niveau: 2, chemin: EF('Il manque ' + F1(ecart) + ' ETP : retirez un projet ou décalez-en un à 2027 (passez-le à « Sorti » dans la liste ci-dessous), puis soumettez.', 'Short by ' + F1(ecart) + ' FTE: remove a project or push one to 2027 (set it to “Dropped” in the list below), then submit.') };
      // combinaison minimale de projets à sortir : moins valorisés d'abord, puis moins avancés
      // un projet consommé à 70 % ou plus ne se sort pas : on cherche parmi les autres, toutes tailles de combinaison confondues,
      // la moins coûteuse (valeur perdue, alourdie par l'avancement déjà engagé), puis la plus petite
      const gardes = PROJETS.filter((p) => dedans(p.id, exclus) && p.consoPct < 70);
      const cout = (combo) => [combo.reduce((t, p) => t + p.valeur + p.consoPct / 25, 0), combo.reduce((t, p) => t + (ETP[p.id] || 0), 0)];
      const couvre = (combo) => combo.reduce((t, p) => t + (ETP[p.id] || 0), 0) >= ecart;
      const combos = [];
      const rec = (debut, acc) => { if (acc.length) combos.push(acc); if (acc.length === 3) return; for (let i = debut; i < gardes.length; i++) rec(i + 1, acc.concat([gardes[i]])); };
      rec(0, []);
      const choix = combos.filter(couvre).sort((a, b) => { const ca = cout(a), cb = cout(b); return (ca[0] - cb[0]) || (ca[1] - cb[1]); })[0];
      // lot chiffres (ye1, e2e-184) : un renfort ne se pose pas dans un scénario (le levier de la Stratégie est une simulation ; scénarios,
      // Charge et séance comptent la même capacité nette) : la jauge ne le conseille plus, elle dit où il se décide (décision n°6).
      const renfort = ecart <= 2 ? (choix && choix.length > 1 ? EF(' (un renfort externe, lui, se décide en séance, hors scénario)', ' (an external reinforcement is decided in session, outside the scenario)') : EF('\u00a0; un renfort externe, lui, se décide en séance, hors scénario', '; an external reinforcement is decided in session, outside the scenario')) : '';
      if (!choix) return { badge: EF('Hors de portée en l\u2019état', 'Out of reach as is'), couleur: RED, niveau: 4, chemin: EF('Il manque ' + F1(ecart) + ' ETP : aucune sortie de projets encore peu engagés ne suffit' + renfort + ' — la capacité elle-même est à revoir avec la DSI.', 'Short by ' + F1(ecart) + ' FTE: dropping projects that are still barely committed is not enough' + renfort + ' — capacity itself has to be reviewed with the IT department.') };
      const noms = choix.map((p) => EF('«\u00a0', '“') + p.nom + EF('\u00a0»', '”')).join(EF(' et ', ' and '));
      const libere = choix.reduce((t, p) => t + (ETP[p.id] || 0), 0);
      if (choix.length === 1) return { badge: EF('Un projet à sortir', 'One project to drop'), couleur: ORANGE, niveau: 3, chemin: EF('Il manque ' + F1(ecart) + ' ETP : sortir ' + noms + ' (' + F1(libere) + ' ETP)' + renfort + '.', 'Short by ' + F1(ecart) + ' FTE: drop ' + noms + ' (' + F1(libere) + ' FTE)' + renfort + '.') };
      return { badge: EF((choix.length === 2 ? 'Deux' : 'Trois') + ' projets à sortir', (choix.length === 2 ? 'Two' : 'Three') + ' projects to drop'), couleur: RED, niveau: 4, chemin: EF('Il manque ' + F1(ecart) + ' ETP : sortir ' + noms + ' (' + F1(libere) + ' ETP)' + renfort + ', ou revoir la capacité avec la DSI avant de promettre.', 'Short by ' + F1(ecart) + ' FTE: drop ' + noms + ' (' + F1(libere) + ' FTE)' + renfort + ', or review capacity with the IT department before promising.') };
    };
    // « A », « B » et « C » : à l'écran dans la langue active, au journal toujours en français
    const nomsListe = (ids, ef) => listeNomsArb(ids.map((id) => ef('« ', '“') + ((PROJETS.filter((p) => p.id === id)[0] || {}).nom || id) + ef(' »', '”')), ef(' et ', ' and '));
    const memeListe = (a, b) => a.slice().sort().join() === b.slice().sort().join();
    const scenarios = SCENARIOS.map((x) => {
      const ex = figeDe(x.id) || s.horsScenario[x.id] || x.exclus;
      const c = calcul(ex);
      const ok = c.pct <= 100;
      const j = jaugeEffort(c, ex);
      // une carte ajustée ne garde pas le résumé de la proposition d'origine : elle dit ce qui sort vraiment
      const resumeX = memeListe(ex, x.exclus) ? resumeScenYe1(x, c)
        : (ex.length ? EF('(ajusté) Ce scénario sort ', '(adjusted) This scenario drops ') + nomsListe(ex, EF) : EF('(ajusté) Ce scénario garde tous les projets', '(adjusted) This scenario keeps every project'))
          + EF(' ; la proposition d’origine ', '; the original proposal ') + (x.exclus.length ? EF('sortait ', 'dropped ') + nomsListe(x.exclus, EF) : EF('les gardait tous', 'kept them all')) + '.';
      return {
        nom: EF(x.nom, x.nomEn || x.nom), resume: (scenArrete && scenArrete.id === x.id ? EF('Arrêté le ' + JOUR_YE2 + ', à confirmer au comité du 18.09 — ', 'Settled on ' + JOUR_YE2 + ', to be confirmed at the committee of 18.09 — ') : (scenSoumis && scenSoumis.id === x.id ? EF('Soumis au comité — ', 'Submitted to the committee — ') : '')) + resumeX,
        budget: c.bud.toFixed(1).replace('.', ',') + ' M€',
        charge: c.pct + ' %', valeur: String(c.val),
        chargeCouleur: c.pct <= 95 ? GREEN : (ok ? AMBER : RED),
        faisabilite: j.badge,
        faisCouleur: j.couleur,
        chemin: j.chemin,
        crans: [1, 2, 3, 4].map((n) => ({ fond: n <= j.niveau ? j.couleur : 'rgba(255,255,255,0.12)' })),
        effort: j.niveau === 0 ? 'aucun effort' : (j.niveau === 1 ? 'effort nul, marge faible' : (j.niveau === 2 ? 'effort léger' : (j.niveau === 3 ? 'effort modéré' : 'effort lourd'))),
        fond: s.scenario === x.id ? 'rgba(0,217,255,0.12)' : '#100A20',
        filet: s.scenario === x.id ? CYAN : 'transparent',
        choisir: () => this.aller('scenarios', { scenario: x.id }),
      };
    });
    const cCourant = calcul(horsCourant);
    // un scénario qui sort tous les projets ne se soumet pas : il faut garder au moins un projet
    const resteUnProjet = cCourant.n > 0;
    const okCourant = cCourant.pct <= 100 && resteUnProjet;
    const serreCourant = okCourant && cCourant.pct > 95;
    const jCourant = jaugeEffort(cCourant, horsCourant);
    const listeFigee = !!figeDe(s.scenario);
    const arbitrageScenario = PROJETS.map((p) => {
      const dans = dedans(p.id, horsCourant);
      return {
        nom: p.nom, budget: p.budget, etp: (ETP[p.id] || 0).toFixed(1).replace('.', ','), valeur: p.valeur + '/10',
        etat: dans ? 'Retenu' : 'Sorti',
        couleur: dans ? GREEN : 'rgba(255,255,255,0.5)',
        opacite: dans ? 1 : 0.5,
        curseur: listeFigee ? 'not-allowed' : 'pointer',
        // la liste d'un scénario soumis ou arrêté est figée : on ne la rejoue plus sous la même étiquette
        basculer: () => (listeFigee ? this.confirmer(EF('Liste figée', 'List frozen'), nomScen(fige), scenArrete ? EF('arrêté le ' + JOUR_YE2 + ', à confirmer au comité du 18.09\u00a0: sa liste de projets ne change plus', 'settled on ' + JOUR_YE2 + ', to be confirmed at the committee of 18.09: its project list no longer changes') : EF('soumis au comité : sa liste ne change plus avant la séance', 'submitted to the committee: its list no longer changes before the session'), 'refus') : this.setState((st) => {
          const cur = (st.horsScenario[st.scenario] || (SCENARIOS.filter((y) => y.id === st.scenario)[0] || SCENARIOS[0]).exclus).slice();
          const i = cur.indexOf(p.id);
          if (i === -1) { cur.push(p.id); } else { cur.splice(i, 1); }
          const h = Object.assign({}, st.horsScenario); h[st.scenario] = cur;
          return { horsScenario: h };
        })),
      };
    });
    // lot chiffres (ye1) : une ligne par projet ouvert depuis une demande, retenue d'office ; le clic dit pourquoi et ne change rien
    creesScenYe1.forEach((p) => arbitrageScenario.push({
      nom: p.nom, budget: budgetCreeYch(p) > 0 ? EF(mEurFrYe1(budgetCreeYch(p), 1), fmtMEur(budgetCreeYch(p), 1)) : '—', etp: etpCreeYe1(p) > 0 ? F1(etpCreeYe1(p)) : '—', valeur: valeurCreeYe1(p) + '/10',
      etat: EF('Retenu', 'Kept'), couleur: GREEN, opacite: 1, curseur: 'not-allowed',
      basculer: () => this.confirmer(EF('Retenu d’office', 'Kept by default'), p.nom, EF('ouvert depuis une demande à la porte G4\u00a0: il compte dans chaque scénario et ne se sort pas ici', 'opened from a request at gate G4: it counts in every scenario and cannot be dropped here'), 'refus'),
    }));
    const sansEtpScenYe1 = creesScenYe1.filter((p) => !(etpCreeYe1(p) > 0)).length;
    const chargeCreesYe1 = !sansEtpScenYe1 ? EF('charge comptée (' + F1(baseCreesYe1.etp) + '\u00a0ETP)', 'load counted (' + F1(baseCreesYe1.etp) + ' FTE)')
      : (sansEtpScenYe1 === creesScenYe1.length ? EF('charge non estimée (aucun ETP saisi), donc absente de la charge crête', 'load not estimated (no FTE entered), so left out of the peak load')
        : EF('charge non estimée pour ' + sansEtpScenYe1 + ' d’entre eux (aucun ETP saisi), donc absente de la charge crête', 'load not estimated for ' + sansEtpScenYe1 + ' of them (no FTE entered), so left out of the peak load'));
    const noteCreesScenYe1 = !creesScenYe1.length ? '' : (creesScenYe1.length === 1
      ? EF('«\u00a0' + creesScenYe1[0].nom + '\u00a0», ouvert depuis une demande (porte G4), est retenu d’office dans chaque scénario\u00a0: budget (' + mEurFrYe1(baseCreesYe1.bud, 1) + ') et note de valeur comptés, ', '“' + creesScenYe1[0].nom + '”, opened from a request (gate G4), is kept by default in every scenario: budget (' + fmtMEur(baseCreesYe1.bud, 1) + ') and value score counted, ')
      : EF(creesScenYe1.length + ' projets ouverts depuis une demande (porte G4) sont retenus d’office dans chaque scénario\u00a0: budget (' + mEurFrYe1(baseCreesYe1.bud, 1) + ') et notes de valeur comptés, ', creesScenYe1.length + ' projects opened from a request (gate G4) are kept by default in every scenario: budget (' + fmtMEur(baseCreesYe1.bud, 1) + ') and value scores counted, ')) + chargeCreesYe1 + '.';
    // lot chiffres (ye1, passe 3) : depuis e2e-176, le budget d'une carte compte le consommé des projets qu'elle sort (il reste au réel) ;
    // la somme des lignes « Retenu » ne le contient pas : la note sous la liste le chiffre, pour le scénario affiché, s'il y en a un.
    const consoSortisScenYe1 = PROJETS.filter((p) => !dedans(p.id, horsCourant)).reduce((t, p) => t + consoProjet(p), 0);
    const noteConsoScenYe1 = Math.round(consoSortisScenYe1 * 10) > 0 ? EF('Budget de la carte\u00a0: les lignes «\u00a0Retenu\u00a0», plus le consommé des projets sortis (' + mEurFrYe1(consoSortisScenYe1, 1) + '), qui reste au réel.', 'Card budget: the “Kept” lines, plus what was already spent on the dropped projects (' + fmtMEur(consoSortisScenYe1, 1) + '), which stays in the actuals.') : '';
    // lot chiffres (ye1, relecture) : un scénario soumis ou arrêté fige sa LISTE (les projets d'origine qu'il sort), pas ses chiffres.
    // Sa décision (titre, motif, effets) se lit sur cette liste, projets retenus d'office compris, comme sa carte et le verdict :
    // un projet ouvert depuis une demande après la soumission y compte aussi. Les chiffres enregistrés restent au journal.
    const scenFigeEnDirectYe1 = (sc) => { if (!sc) return null; const c = calcul(sc.exclus); return Object.assign({}, sc, { bud: c.bud, etp: c.etp, val: c.val, pct: c.pct }); };

    // ---------- scénario : soumission, arrêt en séance, application automatique ----------
    // rien ne change au portefeuille tant que la séance n'a pas arrêté le scénario ; à l'arrêt, le système applique lui-même chaque sortie
    // (plan de charge gelé, fiche close, reste à faire porté à 2027, budget non engagé rendu) et informe le chef de projet, qui n'a qu'à en prendre connaissance
    const projetDe = (id) => PROJETS.filter((p) => p.id === id)[0];
    const ajuste = horsCourant.slice().sort().join() !== defaut.exclus.slice().sort().join();
    const nomCourant = nomScen({ id: s.scenario, ajuste: ajuste });
    const sortieLue = (id) => !!(sortieAppliquee(id) && s.scenApplique[id].lu);
    const nbLu = sortis.filter(sortieLue).length;
    const nomsDe = (ids) => nomsListe(ids, EF);
    const nomsFr = (ids) => nomsListe(ids, (fr) => fr);
    const cRef = calcul([]);
    const rafDe = (id) => RAF_ME[id] || 0;
    const etpDe = (ids) => ids.reduce((t, id) => t + (ETP[id] || 0), 0);
    const rafTot = (ids) => ids.reduce((t, id) => t + rafDe(id), 0);
    // les ajustements que le système applique lui-même sur un projet sorti
    const ajustementsDe = (id) => {
      const p = projetDe(id);
      // la semaine de gel est celle enregistrée à l'arrêt, jamais la semaine consultée dans l'écran Charge
      const gel = ((s.scenApplique || {})[id] || {}).gel || SEMAINE_COMITE_ARB;
      const debutGel = (SEM_DATES[gel + 1] || [String(gel + 1)])[0];
      return [
        EF('Plan de charge gelé à partir de la semaine du ' + debutGel + ', semaines passées conservées — ', 'Workload plan frozen from the week of ' + debutGel + ', past weeks kept — ') + F1(ETP[id] || 0) + EF(' ETP rendus à la capacité', ' FTE returned to capacity'),
        EF('Fiche close en 2026 — reste à faire (', 'Sheet closed for 2026 — remaining work (') + F1(rafDe(id)) + EF(' M€) porté au portefeuille 2027, jalons restants suspendus', ' M€) carried to the 2027 portfolio, remaining milestones suspended'),
        EF('Budget non engagé rendu à l\u2019enveloppe 2026 — consommé ', 'Uncommitted budget returned to the 2026 envelope — spent ') + p.conso + EF(' sur ', ' of ') + p.budget + ' (' + p.consoPct + ' %)',
        EF('Chef de projet (', 'Project manager (') + CP_PROJET[id] + EF(') alerté dans l’outil avec le motif du comité ; sponsor (', ') alerted in the tool with the committee’s reason; sponsor (') + p.owner + EF(') : le lira au compte rendu ; portefeuille, feuille de route et charge mis à jour', '): will read it in the minutes; portfolio, roadmap and workload updated'),
      ];
    };
    const soumettreScenario = () => {
      if (scenArrete) { this.aller('portefeuille', { etatFiltre: 'Tous' }); return; }
      if (scenSoumis) { this.aller('arbitrage', { etapeComite: 2 }); return; }
      if (!resteUnProjet) { const rv = refusVideScenYe1(); this.confirmer(rv[0], nomCourant, rv[1], 'refus'); return; }
      if (!okCourant) { this.confirmer(EF('Ce scénario ne tient pas encore', 'This scenario does not hold yet'), jCourant.badge, EF('sortez d\u2019abord un projet dans la liste ci-dessous : un scénario se soumet quand il tient', 'take a project out in the list below first: a scenario is submitted once it holds'), 'refus'); return; }
      const ex = horsCourant.slice().sort();
      // le nom se recalcule à l'affichage (id + ajusté) ; nom reste en français pour les autres lecteurs
      // les autres scénarios sont figés tels qu'ils étaient à la soumission : la ligne « Écartés » ne bouge plus ensuite
      const ecartesSoumis = SCENARIOS.filter((x) => x.id !== s.scenario).map((x) => { const exx = (s.horsScenario[x.id] || x.exclus).slice(); return { id: x.id, exclus: exx, ajuste: !memeListe(exx, x.exclus) }; });
      const nomFr = nomScenFr({ id: s.scenario, ajuste: ajuste });
      this.setState({ scenSoumis: { id: s.scenario, nom: nomFr, ajuste: ajuste, ecartes: ecartesSoumis, exclus: ex, pct: cCourant.pct, etp: cCourant.etp, bud: cCourant.bud, val: cCourant.val, par: identite.nom, quand: this.maintenant() } });
      this.tracer('Scénario « ' + nomFr + ' » soumis au comité du 18.09 — charge crête ' + cCourant.pct + ' %, ' + (ex.length ? ex.length + ' ' + pluriel(ex.length, 'projet à sortir', 'projets à sortir') + ' : ' + nomsFr(ex) : 'aucun projet à sortir'));
      this.confirmer(EF('Scénario soumis', 'Scenario submitted'), nomCourant, EF('à l\u2019ordre du jour du 18.09 · la Direction est notifiée · rien ne change au portefeuille avant l\u2019arrêt en séance', 'on the 18.09 agenda · the Executive is notified · nothing changes in the portfolio until settled in session'));
    };
    const arreterScenario = () => {
      if (!scenSoumis || scenArrete || s.comiteClos) return; // comité clos : le scénario reste « non traité » au compte rendu
      if (!peutTrancher) { const r = refusTrancherYde(s, EF, nomScen(scenSoumis), EF('seule la Direction arrête un scénario — ou le PMO sous délégation active', 'only the Executive settles a scenario — or the PMO under an active delegation')); this.confirmer(r[0], r[1], r[2], 'refus'); return; }
      const ex = scenSoumis.exclus;
      const quand = this.maintenant();
      const applique = {};
      ex.forEach((id) => { applique[id] = { qui: EF('système', 'system'), quand: quand, par: identite.nom, lu: null, gel: SEMAINE_COMITE_ARB }; });
      this.setState((st) => ({ scenArrete: Object.assign({}, scenSoumis, { arretePar: identite.nom, arreteQuand: quand }), scenApplique: Object.assign({}, st.scenApplique, applique) }));
      this.tracer(ditEN('Décision du ' + JOUR_YE2 + ', à confirmer au comité du 18.09 — scénario «\u00a0' + nomScenFr(scenSoumis) + '\u00a0» arrêté\u00a0: ' + (ex.length ? insecYe2(nomsFr(ex)) + pluriel(ex.length, ' sort', ' sortent') : 'aucun projet ne sort') + ' du portefeuille 2026 · charge crête ' + cRef.pct + '\u00a0% → ' + scenSoumis.pct + '\u00a0% · ' + F1(etpDe(ex)) + '\u00a0ETP rendus · motif\u00a0: demande ' + F1(cRef.etp) + '\u00a0ETP pour ' + F1(CAPACITE_NETTE) + '\u00a0ETP nets',
        'Decision of ' + JOUR_YE2 + ', to be confirmed at the committee of 18.09 — scenario “' + nomScenarioArb(scenSoumis, (fr, en) => en) + '” settled: ' + (ex.length ? nomsListe(ex, (fr, en) => en) + plurielEn(ex.length, ' leaves', ' leave') : 'no project leaves') + ' the 2026 portfolio · peak load ' + cRef.pct + '% → ' + scenSoumis.pct + '% · ' + F1(etpDe(ex)) + ' FTE returned · reason: ' + F1(cRef.etp) + ' FTE requested for ' + F1(CAPACITE_NETTE) + ' net FTE'));
      ex.forEach((id) => {
        const p = projetDe(id); const cp = CP_PROJET[id];
        this.tracer(ditEN('Ajustements appliqués automatiquement sur «\u00a0' + p.nom + '\u00a0» (décision du ' + JOUR_YE2 + ') — plan de charge gelé après la semaine du comité (à partir du ' + (SEM_DATES[SEMAINE_COMITE_ARB + 1] || [''])[0] + '), ' + F1(ETP[id] || 0) + '\u00a0ETP rendus, fiche close, reste à faire ' + F1(rafDe(id)) + '\u00a0M€ porté à 2027, budget non engagé rendu · alerte envoyée à ' + cp,
          'Adjustments applied automatically to “' + p.nom + '” (decision of ' + JOUR_YE2 + ') — workload plan frozen after the committee week (from ' + (SEM_DATES[SEMAINE_COMITE_ARB + 1] || [''])[0] + '), ' + F1(ETP[id] || 0) + ' FTE returned, sheet closed, remaining work ' + F1(rafDe(id)) + ' M€ carried to 2027, uncommitted budget returned · alert sent to ' + cp), 'système', { projet: id });
        this.notifier(cp === MOI.PMO ? 'PMO' : ('Contributeur|' + cp), identite.nom, EF('Décision du ' + JOUR_YE2 + ', à confirmer au comité du 18.09 — ajustements appliqués sur «\u00a0', 'Decision of ' + JOUR_YE2 + ', to be confirmed at the committee of 18.09 — adjustments applied to “') + p.nom + EF('\u00a0». Le scénario «\u00a0', '”. Scenario “') + nomScen(scenSoumis) + EF('\u00a0» sort ce projet du portefeuille 2026\u00a0; le système a gelé le plan de charge (', '” takes this project out of the 2026 portfolio; the system froze the workload plan (') + F1(ETP[id] || 0) + EF('\u00a0ETP rendus), clos la fiche, porté le reste à faire (', ' FTE returned), closed the sheet, carried the remaining work (') + F1(rafDe(id)) + EF('\u00a0M€) à 2027 et rendu le budget non engagé. Motif\u00a0: ', ' M€) to 2027 and returned the uncommitted budget. Reason: ') + F1(cRef.etp) + EF('\u00a0ETP demandés pour ', ' FTE requested for ') + F1(CAPACITE_NETTE) + EF(' nets. Rien à décider de votre côté\u00a0: prenez-en connaissance sur la fiche.', ' net. Nothing to decide on your side: read it on the sheet.'), 'validation', null, EF('Prendre connaissance', 'Acknowledge'), 'fiche', { fiche: id });
      });
      if (identite.nom !== MOI.PMO) this.notifier('PMO', identite.nom, EF('Scénario « ', 'Scenario “') + nomScen(scenSoumis) + EF(' » arrêté en séance — ajustements appliqués automatiquement sur ', '” settled in session — adjustments applied automatically to ') + ex.length + EF(pluriel(ex.length, ' projet, son chef de projet alerté', ' projets, leurs chefs de projet alertés') + ' ; reste à suivre la prise de connaissance', pluriel(ex.length, ' project, its project manager alerted', ' projects, their project managers alerted') + '; acknowledgement left to track'), 'validation', null, EF('Suivre', 'Track'), 'scenarios', { scenario: scenSoumis.id });
      this.confirmer(EF('Scénario arrêté · ajustements appliqués', 'Scenario settled · adjustments applied'), nomScen(scenSoumis), F1(etpDe(ex)) + EF(' ETP rendus · portefeuille, feuille de route, charge et fiches mis à jour · ', ' FTE returned · portfolio, roadmap, workload and sheets updated · ') + EF(pluriel(ex.length, 'chef de projet alerté', 'chefs de projet alertés'), pluriel(ex.length, 'project manager alerted', 'project managers alerted')) + EF(' · inscrit au journal', ' · written to the log'));
    };
    // le chef de projet n'applique rien : il prend connaissance, et cette lecture est tracée
    const prendreConnaissanceDe = (id) => {
      const p = projetDe(id); if (!p || !sortieAppliquee(id) || sortieLue(id)) return;
      const cp = CP_PROJET[id];
      if (cp !== identite.nom) { this.confirmer(EF('Lecture attendue du chef de projet', 'Acknowledgement expected from the project manager'), p.nom, EF('la prise de connaissance est celle de ', 'the acknowledgement belongs to ') + cp + EF(' — les ajustements, eux, sont déjà appliqués', ' — the adjustments themselves are already applied'), 'refus'); return; }
      const quand = this.maintenant();
      this.setState((st) => ({ scenApplique: Object.assign({}, st.scenApplique, { [id]: Object.assign({}, st.scenApplique[id], { lu: { qui: identite.nom, quand: quand } }) }) }));
      this.tracer(ditEN('«\u00a0' + p.nom + '\u00a0» — ' + identite.nom + ' a pris connaissance des ajustements appliqués par décision du ' + JOUR_YE2, '“' + p.nom + '” — ' + identite.nom + ' acknowledged the adjustments applied by the decision of ' + JOUR_YE2), identite.nom);
      this.notifier('PMO', identite.nom, EF('«\u00a0', '“') + p.nom + EF('\u00a0» — ', '” — ') + identite.nom + EF(' a pris connaissance des ajustements de la décision du ' + JOUR_YE2, ' has acknowledged the adjustments of the decision of ' + JOUR_YE2), 'validation', null, EF('Suivre', 'Track'), 'scenarios', { scenario: scenArrete ? scenArrete.id : s.scenario });
      this.confirmer(EF('Lecture tracée', 'Acknowledgement recorded'), p.nom, EF('le PMO est notifié · inscrit au journal', 'the PMO is notified · written to the log'));
    };
    const scenRef = scenFigeEnDirectYe1(scenArrete || scenSoumis);
    const ligneSortie = (id) => {
      const p = projetDe(id); const app = sortieAppliquee(id); const lu = sortieLue(id);
      return {
        nom: p.nom,
        detail: CP_PROJET[id] + ' · ' + F1(ETP[id] || 0) + EF(' ETP · ', ' FTE · ') + p.budget + ' (' + p.consoPct + ' %) · ' + EF('valeur ', 'value ') + p.valeur + '/10 · ' + EF('reste à faire ', 'remaining ') + F1(rafDe(id)) + ' M€ → 2027' + (lu ? ' · ' + EF('lu le ', 'read on ') + s.scenApplique[id].lu.quand : ''),
        etat: scenArrete ? (lu ? EF('Appliquée · lue', 'Applied · read') : (app ? EF('Appliquée · à lire par ', 'Applied · to be read by ') + CP_PROJET[id] : EF('Appliquée', 'Applied'))) : EF('Sortirait', 'Would exit'),
        couleur: scenArrete ? (lu ? GREEN : AMBER) : 'rgba(255,255,255,0.55)',
        ouvrir: () => this.aller('fiche', { fiche: id }),
      };
    };
    const scenSuiviLignes = scenRef ? scenRef.exclus.map(ligneSortie) : [];
    const nbSorties = scenRef ? scenRef.exclus.length : 0;
    const p0App = sortieAppliquee(p0.id) ? s.scenApplique[p0.id] : null;
    const p0Lu = p0App && p0App.lu ? p0App.lu : null;
    // la décision, détaillée : motif, effets chiffrés, options écartées, ce que le système applique
    // les options écartées sont lues telles qu'enregistrées à la soumission ; seuls l'effort et la langue se recalculent
    const ecartes = scenRef ? (scenRef.ecartes || SCENARIOS.filter((x) => x.id !== scenRef.id).map((x) => ({ id: x.id, exclus: s.horsScenario[x.id] || x.exclus }))).map((e) => EF('« ', '“') + nomScen(e) + EF(' » (', '” (') + jaugeEffort(calcul(e.exclus), e.exclus).badge.toLowerCase() + ')').join(', ') : '';
    const scenDecisionLignes = scenRef ? [
      { cle: EF('Motif', 'Reason'), texte: F1(cRef.etp) + EF(' ETP demandés pour ', ' FTE requested for ') + F1(CAPACITE_NETTE) + EF(' ETP nets (', ' net FTE (') + cRef.pct + EF(' %) : le portefeuille 2026 ne tient pas en l\u2019état. Le scénario retenu ramène la charge crête à ', ' %): the 2026 portfolio does not hold as is. The chosen scenario brings peak load down to ') + scenRef.pct + ' %.' },
      { cle: EF('Effets', 'Effects'), texte: nomsDe(scenRef.exclus) + EF(pluriel(scenRef.exclus.length, ' sort', ' sortent') + ' du portefeuille 2026 : ', pluriel(scenRef.exclus.length, ' leaves', ' leave') + ' the 2026 portfolio: ') + F1(etpDe(scenRef.exclus)) + EF(' ETP rendus, budget non engagé rendu : ', ' FTE returned, uncommitted budget returned: ') + fmtMEur(scenRef.exclus.reduce((t, id) => t + renduDe(projetDe(id)), 0), 2) + EF(' ; ', '; ') + fmtMEur(scenRef.exclus.reduce((t, id) => t + consoProjet(projetDe(id)), 0), 2) + EF(' déjà consommés restent au réel, valeur ', ' already spent stay in the actuals, value ') + scenRef.val + ' (−' + (cRef.val - scenRef.val) + EF(' points), reste à faire ', ' points), remaining work ') + F1(rafTot(scenRef.exclus)) + EF(' M€ porté à 2027.', ' M€ carried to 2027.') },
      { cle: EF('Écartés', 'Set aside'), texte: ecartes + '.' },
      { cle: EF('Application', 'Application'), texte: scenArrete ? EF('Appliquée automatiquement le ', 'Applied automatically on ') + scenArrete.arreteQuand + EF(' : plans de charge gelés, fiches closes, reste à faire porté à 2027, budget non engagé rendu, portefeuille · feuille de route · charge mis à jour. Chefs de projet informés — rien à décider de leur côté.', ': workload plans frozen, sheets closed, remaining work carried to 2027, uncommitted budget returned, portfolio · roadmap · workload updated. Project managers informed — nothing to decide on their side.') : EF('À l\u2019arrêt, le système applique lui-même : plans de charge gelés, fiches closes, reste à faire porté à 2027, budget non engagé rendu, portefeuille · feuille de route · charge mis à jour. Les chefs de projet sont informés des ajustements — ils n\u2019ont rien à décider.', 'On settlement the system applies everything itself: workload plans frozen, sheets closed, remaining work carried to 2027, uncommitted budget returned, portfolio · roadmap · workload updated. Project managers are informed of the adjustments — nothing to decide on their side.') },
    ] : [];
    const scenVals = {
      soumettreScenario, arreterScenario,
      figeVisible: listeFigee,
      figeTexte: listeFigee ? (EF('«\u00a0', '“') + nomScen(fige) + EF('\u00a0» ', '” ') + (scenArrete ? EF('est arrêté le ' + JOUR_YE2 + ', à confirmer au comité du 18.09\u00a0: sa liste de projets est figée et ne se rejoue plus.', 'was settled on ' + JOUR_YE2 + ', to be confirmed at the committee of 18.09: its project list is frozen and can no longer be replayed.') : EF('est soumis au comité : sa liste de projets est figée jusqu\u2019à la séance.', 'is submitted to the committee: its project list is frozen until the session.'))) : '',
      scenBouton: scenArrete ? EF('Arrêté le ' + JOUR_YE2 + ' · voir le portefeuille', 'Settled on ' + JOUR_YE2 + ' · see the portfolio') : (scenSoumis ? EF('Soumis · ouvrir la séance', 'Submitted · open the session') : (okCourant ? EF('Soumettre au comité', 'Submit to the committee') : EF('Ne se soumet pas en l\u2019état', 'Cannot be submitted as is'))),
      scenBoutonBord: (okCourant || scenRef) ? 'rgba(0,217,255,0.5)' : 'rgba(255,255,255,0.22)',
      scenBoutonCouleur: (okCourant || scenRef) ? '#FFFFFF' : 'rgba(255,255,255,0.5)',
      scenSuiviVisible: !!scenRef,
      scenSuiviCouleur: scenArrete ? (nbLu === nbSorties ? GREEN : AMBER) : CYAN,
      scenSuiviSur: scenArrete ? EF('Scénario arrêté le ' + JOUR_YE2 + ' · à confirmer au comité du 18.09', 'Scenario settled on ' + JOUR_YE2 + ' · to be confirmed at the committee of 18.09') : s.comiteClos ? EF('Scénario soumis · non traité, séance close le ' + JOUR_YE2, 'Submitted scenario · not handled, session closed on ' + JOUR_YE2) : EF('Scénario soumis · en attente de la séance du 18.09', 'Scenario submitted · awaiting the 18.09 session'),
      scenSuiviTexte: scenArrete
        ? (EF('« ', '“') + nomScen(scenArrete) + EF(' »', '”') + EF(' arrêté par ', ' settled by ') + scenArrete.arretePar + ' · ' + nbSorties + EF(pluriel(nbSorties, ' projet sorti', ' projets sortis') + ' du portefeuille 2026, ajustements appliqués automatiquement · ', pluriel(nbSorties, ' project', ' projects') + ' out of the 2026 portfolio, adjustments applied automatically · ') + nbLu + '/' + nbSorties + EF(pluriel(nbSorties, ' prise de connaissance par le chef de projet', ' prises de connaissance par les chefs de projet') + '. Portefeuille, feuille de route, charge et fiches lisent déjà ce scénario.', pluriel(nbSorties, ' acknowledged by the project manager', ' acknowledged by the project managers') + '. Portfolio, roadmap, workload and sheets already read this scenario.'))
        : (scenSoumis ? (EF('« ', '“') + nomScen(scenSoumis) + EF(' »', '”') + EF(' soumis par ', ' submitted by ') + scenSoumis.par + EF(' le ', ' on ') + scenSoumis.quand + EF(' · charge crête ', ' · peak load ') + scenSoumis.pct + ' %. ' + EF('Rien ne change au portefeuille tant que la séance ne l\u2019a pas arrêté : la Direction tranche à l\u2019étape 02.', 'Nothing changes in the portfolio until the session settles it: the Executive decides at step 02.')) : ''),
      scenSuiviLien: scenArrete ? EF('Voir le portefeuille', 'See the portfolio') : EF('Ouvrir la séance', 'Open the session'),
      scenSuiviAller: () => (scenArrete ? this.aller('portefeuille', { etatFiltre: 'Tous' }) : this.aller('arbitrage', { etapeComite: 2 })),
      scenSuiviLignes,
      scenComiteVisible: !!scenRef,
      scenComiteBord: scenArrete ? GREEN : 'rgba(0,217,255,0.4)',
      scenComiteFond: scenArrete ? 'rgba(16,185,129,0.06)' : 'rgba(0,217,255,0.05)',
      scenComiteCouleur: scenArrete ? GREEN : CYAN,
      scenComiteSur: scenArrete ? EF('Scénario arrêté en séance', 'Scenario settled in session') : (EF('Scénario soumis par ', 'Scenario submitted by ') + (scenSoumis ? scenSoumis.par : '') + EF(' · à arrêter en séance', ' · to settle in session')),
      scenComiteTitre: scenRef ? (EF('« ', '“') + nomScen(scenRef) + EF(' » — ', '” — ') + EF('charge crête ', 'peak load ') + scenRef.pct + ' %, ' + F1(scenRef.bud) + ' M€, ' + scenRef.val + EF(' points de valeur', ' value points')) : '',
      scenComiteTexte: scenArrete
        ? (EF('Arrêté par ', 'Settled by ') + scenArrete.arretePar + EF(' le ', ' on ') + scenArrete.arreteQuand + '. ' + EF('Ajustements appliqués automatiquement sur ', 'Adjustments applied automatically to ') + nbSorties + EF(pluriel(nbSorties, ' projet ; ', ' projets ; '), pluriel(nbSorties, ' project; ', ' projects; ')) + nbLu + '/' + nbSorties + EF(pluriel(nbSorties, ' prise de connaissance par le chef de projet', ' prises de connaissance par les chefs de projet') + '. Portefeuille, feuille de route, charge et fiches lisent ce scénario.', pluriel(nbSorties, ' acknowledged by the project manager', ' acknowledged by the project managers') + '. Portfolio, roadmap, workload and sheets read this scenario.'))
        : (scenSoumis && s.comiteClos ? EF('La séance a été close le ' + JOUR_YE2 + ' sans arrêter ce scénario\u00a0: il figure «\u00a0non traité\u00a0» au compte rendu et rien ne change au portefeuille.', 'The session was closed on ' + JOUR_YE2 + ' without settling this scenario: it is marked “not handled” in the minutes and nothing changes in the portfolio.') : scenSoumis ? (EF('Soumis le ', 'Submitted on ') + scenSoumis.quand + '. ' + EF('L\u2019arrêter sort ', 'Settling it takes ') + nbSorties + EF(pluriel(nbSorties, ' projet du portefeuille 2026 et applique aussitôt les ajustements ci-dessous — son chef de projet en est alerté, sans rien à décider. Rien ne bouge avant.', ' projets du portefeuille 2026 et applique aussitôt les ajustements ci-dessous — leurs chefs de projet en sont alertés, sans rien à décider. Rien ne bouge avant.'), pluriel(nbSorties, ' project out of the 2026 portfolio and applies the adjustments below at once — its project manager is alerted, with nothing to decide. Nothing moves before.', ' projects out of the 2026 portfolio and applies the adjustments below at once — their project managers are alerted, with nothing to decide. Nothing moves before.')) + (s.etapeComite === 2 ? '' : EF(' Se tranche à l\u2019étape 02, en séance.', ' Settled at step 02, in session.'))) : ''),
      scenComiteBouton: !!scenSoumis && !scenArrete && !s.comiteClos && s.etapeComite === 2,
      scenComiteBoutonNom: EF('Arrêter et appliquer', 'Settle and apply'),
      scenComiteNote: scenArrete ? EF('inscrit au compte rendu · horodaté · appliqué', 'in the minutes · timestamped · applied') : (peutTrancher ? (s.persona === 'PMO' && !!s.delegation ? EF('décision du PMO sous délégation de la Direction · appliquée aussitôt, tracée, notifiée', 'PMO decision under delegation from the Executive · applied at once, logged, notified') : EF('décision de la Direction · appliquée aussitôt, tracée, notifiée', 'Executive decision · applied at once, logged, notified')) : (droitDe(s, 'arbitrer') ? EF('seule la Direction arrête — ou le PMO sous délégation', 'only the Executive settles — or the PMO under delegation') : EF('lecture seule : droit « Arbitrer » requis', 'read-only: “Arbitrate” right required'))),
      scenComiteSorties: scenSuiviLignes,
      scenDecisionLignes,
      scenDecisionSur: scenArrete ? EF('Décision détaillée — compte rendu', 'Detailed decision — minutes') : EF('Décision détaillée — ce que la séance arrête', 'Detailed decision — what the session settles'),
      scenArreteVisible: !!scenArrete,
      scenArreteSur: EF('Scénario arrêté', 'Scenario settled'),
      scenArreteTexte: scenArrete ? (EF('« ', '“') + nomScen(scenArrete) + EF(' »', '”') + EF(' arrêté par ', ' settled by ') + scenArrete.arretePar + EF(pluriel(scenArrete.exclus.length, ' — sort du portefeuille 2026 : ', ' — sortent du portefeuille 2026 : '), ' — leaving the 2026 portfolio: ') + nomsDe(scenArrete.exclus) + ' (' + F1(etpDe(scenArrete.exclus)) + EF(' ETP rendus · charge crête ', ' FTE returned · peak load ') + scenArrete.pct + ' %). ' + EF('Ajustements appliqués automatiquement ; chefs de projet informés, prise de connaissance suivie depuis les fiches.', 'Adjustments applied automatically; project managers informed, acknowledgement tracked from the sheets.')) : '',
      ficheSortieVisible: estSorti(p0.id),
      ficheSortieCouleur: p0Lu ? GREEN : (p0App ? CYAN : AMBER),
      ficheSortieFond: p0Lu ? 'rgba(16,185,129,0.06)' : (p0App ? 'rgba(0,217,255,0.06)' : 'rgba(245,158,11,0.07)'),
      ficheSortieSur: EF('Décision du ' + JOUR_YE2 + ', à confirmer au comité du 18.09 · scénario «\u00a0', 'Decision of ' + JOUR_YE2 + ', to be confirmed at the committee of 18.09 · scenario “') + nomScen(scenArrete) + EF('\u00a0» · arrêté par ', '” · settled by ') + (scenArrete ? scenArrete.arretePar : ''),
      ficheSortieTitre: p0App ? (EF('Ce projet sort du portefeuille 2026 — ajustements appliqués automatiquement le ', 'This project leaves the 2026 portfolio — adjustments applied automatically on ') + p0App.quand) : EF('Ce projet sort du portefeuille 2026', 'This project leaves the 2026 portfolio'),
      ficheSortieTexte: (EF('Motif : ', 'Reason: ') + F1(cRef.etp) + EF(' ETP demandés pour ', ' FTE requested for ') + F1(CAPACITE_NETTE) + EF(' ETP nets (', ' net FTE (') + cRef.pct + EF(' %) ; le scénario retenu ramène la charge crête à ', ' %); the chosen scenario brings peak load down to ') + (scenArrete ? scenArrete.pct : '') + ' %. ') + (p0Lu ? (EF('Lu par ', 'Read by ') + p0Lu.qui + EF(' le ', ' on ') + p0Lu.quand + EF(' · le PMO est notifié · tout est au journal.', ' · the PMO is notified · everything is in the log.')) : (CP_PROJET[p0.id] === identite.nom ? EF('Rien à décider de votre côté : les ajustements ci-dessous sont faits et tracés au journal. Prenez-en connaissance — cette lecture est notifiée au PMO.', 'Nothing to decide on your side: the adjustments below are done and written to the log. Acknowledge them — the acknowledgement is notified to the PMO.') : (EF('Rien à décider pour le chef de projet : les ajustements ci-dessous sont faits et tracés au journal. Prise de connaissance attendue de ', 'Nothing to decide for the project manager: the adjustments below are done and written to the log. Acknowledgement expected from ') + CP_PROJET[p0.id] + '.'))),
      ficheSortieBouton: !!p0App && !p0Lu && CP_PROJET[p0.id] === identite.nom,
      ficheSortieBoutonNom: EF('J\u2019ai pris connaissance', 'Acknowledged'),
      ficheSortieEtapes: ajustementsDe(p0.id).map((n) => ({ nom: n, marque: '✓', couleur: p0Lu ? GREEN : CYAN })),
      appliquerSortie: () => prendreConnaissanceDe(p0.id),
      ydeSources: EF('budget = projets retenus + consommé des projets sortis, qui reste au réel · charge crête = ETP demandés ÷ ' + F1(CAPACITE_NETTE) + ' ETP nets (' + CAPACITE + ' déclarés × ' + Math.round(DISPO * 100) + ' %) · valeur = somme des notes', 'budget = kept projects + what was already spent on the dropped projects, which stays in the actuals · peak load = requested FTE ÷ ' + F1(CAPACITE_NETTE) + ' net FTE (' + CAPACITE + ' declared × ' + Math.round(DISPO * 100) + '%) · value = sum of the scores'),
      ydeNoteCapacite: EF("Capacité nette : " + F1(CAPACITE_NETTE) + " ETP (" + CAPACITE + " déclarés, " + Math.round(DISPO * 100) + " % disponibles). Un scénario n'est pas seulement une somme de budgets : s'il dépasse la capacité nette, il ne tient pas encore — la jauge indique l'effort pour y arriver, et la question posée au comité devient « lequel sort », pas « comment on tient ».", 'Net capacity: ' + F1(CAPACITE_NETTE) + ' FTE (' + CAPACITE + ' declared, ' + Math.round(DISPO * 100) + '% available). A scenario is not just a sum of budgets: if it exceeds net capacity, it does not hold yet — the gauge shows the effort needed to get there, and the question put to the committee becomes “which one leaves”, not “how do we cope”.'),
    };

    // ---- lot e2e-decisions (ye2) : e2e-170, décision n°7 — retirer ou renvoyer un scénario soumis ----
    // Tant qu'il n'est ni arrêté ni le comité clos : son auteur le retire (la Direction est notifiée) ; la Direction (ou le
    // PMO sous délégation) le renvoie à son auteur avec un motif. Droit « Arbitrer » vérifié au geste et montré à l'écran.
    const ouvertYe2 = !!scenSoumis && !scenArrete && !s.comiteClos;
    const droitYe2 = droitDe(s, 'arbitrer');
    const parYe2 = scenSoumis ? scenSoumis.par : '';
    const auteurYe2 = !!scenSoumis && parYe2 === identite.nom;
    // e2e-170 (relecture) : un scénario soumis par la Direction ne quitte l'ordre du jour que par elle (retrait) ; personne d'autre
    // ne le retire ni ne le renvoie, PMO sous délégation compris (la séance l'arrête ou non)
    const parDirYe2 = !!scenSoumis && !auteurYe2 && parYe2 === MOI.Direction;
    const soumisDirYe2 = EF('soumis par la Direction\u00a0: elle seule peut le retirer', 'submitted by the Executive: only the Executive can withdraw it');
    const raisonRetraitYe2 = !droitYe2 ? piedDroitYde('arbitrer', EF) : (auteurYe2 ? '' : (parDirYe2 ? soumisDirYe2 : EF('réservé à ' + parYe2 + ', qui l’a soumis', 'reserved for ' + parYe2 + ', who submitted it')));
    const raisonRenvoiYe2 = !droitYe2 ? piedDroitYde('arbitrer', EF) : (auteurYe2 ? EF('c’est vous qui l’avez soumis\u00a0: retirez-le plutôt', 'you submitted it: withdraw it instead')
      : parDirYe2 ? soumisDirYe2 : (peutTrancher ? '' : (s.persona === 'PMO' ? EF('sans délégation active, le renvoi revient à la Direction', 'without an active delegation, sending back belongs to the Executive') : EF('seule la Direction renvoie un scénario — ou le PMO sous délégation active', 'only the Executive sends a scenario back — or the PMO under an active delegation'))));
    // refus commun aux deux gestes : [titre, détail, pied], ou null si le geste est permis
    const refusYe2 = (raison) => {
      if (scenArrete) return [EF('Décision figée', 'Decision frozen'), nomScen(scenArrete), EF('un scénario arrêté en séance ne se retire ni ne se renvoie', 'a scenario settled in session can be neither withdrawn nor sent back')];
      if (s.comiteClos) return [EF('Comité clos', 'Committee closed'), nomScen(scenSoumis), EF('séance close le ' + JOUR_YE2 + '\u00a0: le scénario figure «\u00a0non traité\u00a0» au compte rendu', 'session closed on ' + JOUR_YE2 + ': the scenario is marked “not handled” in the minutes')];
      // droit « Arbitrer » manquant : « Action réservée » et la formule commune ; règle du geste (auteur, délégation) : « Décision réservée »
      return raison ? refusTrancherYde(s, EF, nomScen(scenSoumis), raison) : null;
    };
    const cibleYe2 = (pour) => (this.autorisePour('scenarios', pour) ? 'scenarios' : 'journee');
    const retirerYe2 = () => {
      if (!scenSoumis) return;
      const r = refusYe2(raisonRetraitYe2);
      if (r) { this.confirmer(r[0], r[1], r[2], 'refus'); return; }
      const fr = nomScenFr(scenSoumis), en = nomScenarioArb(scenSoumis, (a, b) => b);
      const pour = s.persona === 'Direction' ? 'PMO' : 'Direction';
      this.setState({ scenSoumis: null, scenMotifYe2: null, scenRetourYe2: { id: scenSoumis.id, ajuste: scenSoumis.ajuste, geste: 'retrait', par: identite.nom, quand: this.maintenant(), motif: '', auteur: parYe2 } });
      this.tracer(ditEN('Scénario «\u00a0' + fr + '\u00a0» retiré de l’ordre du jour du comité du 18.09 par son auteur — rien n’avait changé au portefeuille',
        'Scenario “' + en + '” withdrawn from the agenda of the 18.09 committee by its author — nothing had changed in the portfolio'));
      this.notifier(pour, identite.nom, ditEN('Scénario «\u00a0' + fr + '\u00a0» retiré par ' + identite.nom + '\u00a0: il n’est plus à arrêter au comité du 18.09',
        'Scenario “' + en + '” withdrawn by ' + identite.nom + ': no longer to settle at the 18.09 committee'), 'demande', null, EF('Voir les scénarios', 'See the scenarios'), cibleYe2(pour), { scenario: scenSoumis.id });
      this.confirmer(EF('Scénario retiré', 'Scenario withdrawn'), nomScen(scenSoumis), EF('retiré de l’ordre du jour du 18.09 · ' + (pour === 'PMO' ? 'le PMO est notifié' : 'la Direction est notifiée') + ' · inscrit au journal · à retravailler puis soumettre de nouveau',
        'withdrawn from the 18.09 agenda · ' + (pour === 'PMO' ? 'the PMO is notified' : 'the Executive is notified') + ' · written to the log · rework it, then submit it again'));
    };
    const renvoyerYe2 = () => {
      if (!scenSoumis) return;
      const r = refusYe2(raisonRenvoiYe2);
      if (r) { this.confirmer(r[0], r[1], r[2], 'refus'); return; }
      this.setState({ scenMotifYe2: s.scenMotifYe2 == null ? '' : null });
    };
    const confirmerRenvoiYe2 = () => {
      if (!scenSoumis) return;
      const r = refusYe2(raisonRenvoiYe2);
      if (r) { this.confirmer(r[0], r[1], r[2], 'refus'); return; }
      const motif = String(s.scenMotifYe2 || '').trim();
      if (motif.length < MOTIF_MIN) {
        this.confirmer(EF('Motif trop court', 'Reason too short'), nomScen(scenSoumis), EF('un renvoi dit pourquoi\u00a0: ' + MOTIF_MIN + ' caractères au moins (' + motif.length + ' ' + pluriel(motif.length, 'saisi', 'saisis') + ')', 'a reason is needed to send it back: at least ' + MOTIF_MIN + ' characters (' + motif.length + ' typed)'), 'refus');
        return;
      }
      const fr = nomScenFr(scenSoumis), en = nomScenarioArb(scenSoumis, (a, b) => b);
      const pour = parYe2 === MOI.Direction ? 'Direction' : 'PMO';
      this.setState({ scenSoumis: null, scenMotifYe2: null, scenRetourYe2: { id: scenSoumis.id, ajuste: scenSoumis.ajuste, geste: 'renvoi', par: identite.nom, quand: this.maintenant(), motif: motif, auteur: parYe2 } });
      this.tracer(ditEN('Scénario «\u00a0' + fr + '\u00a0» renvoyé à ' + parYe2 + ' avant la séance du 18.09 — motif\u00a0: ' + motif,
        'Scenario “' + en + '” sent back to ' + parYe2 + ' before the 18.09 session — reason: ' + motif));
      this.notifier(pour, identite.nom, ditEN('Scénario «\u00a0' + fr + '\u00a0» renvoyé par ' + identite.nom + ' — motif\u00a0: «\u00a0' + motif + '\u00a0» · à retravailler avant de le soumettre de nouveau',
        'Scenario “' + en + '” sent back by ' + identite.nom + ' — reason: “' + motif + '” · to rework before submitting it again'), 'relance', null, EF('Reprendre le scénario', 'Rework the scenario'), cibleYe2(pour), { scenario: scenSoumis.id });
      this.confirmer(EF('Scénario renvoyé', 'Scenario sent back'), nomScen(scenSoumis), EF('renvoyé à ' + parYe2 + ' avec votre motif · notifié · inscrit au journal · rien ne change au portefeuille',
        'sent back to ' + parYe2 + ' with your reason · notified · written to the log · nothing changes in the portfolio'));
    };
    const motifYe2 = s.scenMotifYe2 == null ? null : String(s.scenMotifYe2);
    const nbMotifYe2 = motifYe2 == null ? 0 : motifYe2.trim().length;
    const retourYe2 = s.scenRetourYe2 || null;
    // le bandeau s'adresse à son lecteur : « retravaillez-le » à qui reprend le scénario (l'auteur renvoyé, ou qui l'a retiré)
    const repreneurYe2 = !retourYe2 ? '' : (retourYe2.geste === 'renvoi' ? retourYe2.auteur : retourYe2.par);
    const aMoiYe2 = !!retourYe2 && repreneurYe2 === identite.nom;
    const noteYe2 = !droitYe2 ? EF('Lecture seule\u00a0: ', 'Read-only: ') + piedDroitYde('arbitrer', EF) + '.'
      : [!raisonRetraitYe2 ? EF('Vous l’avez soumis\u00a0: retirez-le tant que la séance ne l’a pas arrêté, puis retravaillez-le.', 'You submitted it: withdraw it while the session has not settled it, then rework it.') : EF('Retrait\u00a0: ', 'Withdrawal: ') + raisonRetraitYe2 + '.',
        !raisonRenvoiYe2 ? EF('Renvoyez-le à ' + parYe2 + ' avec un motif (' + MOTIF_MIN + ' caractères au moins) tant que la séance ne l’a pas arrêté.', 'Send it back to ' + parYe2 + ' with a reason (at least ' + MOTIF_MIN + ' characters) while the session has not settled it.')
          : (auteurYe2 ? (s.persona === 'PMO' ? EF('Le renvoi, avec un motif, revient à la Direction.', 'Sending back, with a reason, belongs to the Executive.') : '') : EF('Renvoi\u00a0: ', 'Sending back: ') + raisonRenvoiYe2 + '.')].filter(Boolean).join(' ');
    Object.assign(scenVals, {
      ye2ActionsVisible: ouvertYe2,
      ye2Retirer: retirerYe2, ye2Renvoyer: renvoyerYe2, ye2ConfirmerRenvoi: confirmerRenvoiYe2, ye2AnnulerRenvoi: () => this.setState({ scenMotifYe2: null }),
      ye2SaisirMotif: (ev) => this.setState({ scenMotifYe2: ev.target.value }),
      ye2RetraitNom: EF('Retirer le scénario', 'Withdraw the scenario'), ye2RetraitRaison: raisonRetraitYe2,
      ye2RetraitCurseur: raisonRetraitYe2 ? 'not-allowed' : 'pointer', ye2RetraitOpacite: raisonRetraitYe2 ? 0.5 : 1,
      ye2RenvoiNom: EF('Renvoyer à ', 'Send back to ') + parYe2, ye2RenvoiRaison: raisonRenvoiYe2,
      // e2e-170 (relecture) : l'auteur ne voit pas « Renvoyer à » son propre nom (la note lui dit qui renvoie) ; un scénario de la
      // Direction ne se renvoie pas (passe 3) : personne ne verrait qu'un bouton grisé, la note « Soumis par la Direction… » suffit
      ye2RenvoiVisible: !auteurYe2 && !parDirYe2,
      ye2RenvoiCurseur: raisonRenvoiYe2 ? 'not-allowed' : 'pointer', ye2RenvoiOpacite: raisonRenvoiYe2 ? 0.5 : 1,
      ye2ActionsNote: droitYe2 && parDirYe2 ? EF('Soumis par la Direction\u00a0: elle seule peut le retirer de l’ordre du jour, tant que la séance ne l’a pas arrêté.', 'Submitted by the Executive: only the Executive can withdraw it from the agenda, while the session has not settled it.') : noteYe2,
      ye2MotifVisible: ouvertYe2 && motifYe2 != null && !raisonRenvoiYe2,
      ye2MotifSur: EF('Motif du renvoi — lu par ', 'Reason for sending back — read by ') + parYe2,
      ye2MotifAide: EF('Pourquoi ce scénario repart-il en préparation\u00a0? (' + MOTIF_MIN + ' caractères au moins)', 'Why does this scenario go back to preparation? (at least ' + MOTIF_MIN + ' characters)'),
      ye2RenvoiMotif: motifYe2 || '',
      ye2Compte: nbMotifYe2 + ' / ' + MOTIF_MIN + EF(' caractères', ' characters'), ye2CompteCouleur: nbMotifYe2 >= MOTIF_MIN ? GREEN : AMBER,
      ye2ConfirmerNom: EF('Confirmer le renvoi', 'Confirm sending back'), ye2AnnulerNom: EF('Annuler', 'Cancel'),
      ye2RetourVisible: !!retourYe2 && !scenSoumis && !s.visActive,
      ye2RetourCouleur: retourYe2 && retourYe2.geste === 'renvoi' ? AMBER : CYAN,
      ye2RetourSur: retourYe2 && retourYe2.geste === 'renvoi' ? EF('Scénario renvoyé', 'Scenario sent back') : EF('Scénario retiré', 'Scenario withdrawn'),
      ye2RetourTexte: !retourYe2 ? '' : (EF('«\u00a0', '“') + nomScen(retourYe2) + EF('\u00a0» ', '” ') + (retourYe2.geste === 'renvoi'
        ? EF('renvoyé à ' + retourYe2.auteur + ' par ' + retourYe2.par + ' le ' + retourYe2.quand + '. Rien n’a changé au portefeuille\u00a0: ' + (aMoiYe2 ? 'retravaillez-le avec ce motif, puis soumettez-le de nouveau.' : repreneurYe2 + ' le retravaille avec ce motif avant de le soumettre de nouveau.'), 'sent back to ' + retourYe2.auteur + ' by ' + retourYe2.par + ' on ' + retourYe2.quand + '. Nothing changed in the portfolio: ' + (aMoiYe2 ? 'rework it with this reason, then submit it again.' : repreneurYe2 + ' reworks it with this reason before submitting it again.'))
        : EF('retiré de l’ordre du jour du 18.09 par ' + retourYe2.par + ' le ' + retourYe2.quand + '. Rien n’a changé au portefeuille\u00a0: ' + (aMoiYe2 ? 'retravaillez-le, puis soumettez-le de nouveau.' : 'il reviendra au comité si ' + repreneurYe2 + ' le soumet de nouveau.'), 'withdrawn from the 18.09 agenda by ' + retourYe2.par + ' on ' + retourYe2.quand + '. Nothing changed in the portfolio: ' + (aMoiYe2 ? 'rework it, then submit it again.' : 'it comes back to the committee if ' + repreneurYe2 + ' submits it again.')))),
      ye2RetourAvecMotif: !!retourYe2 && !!retourYe2.motif,
      ye2RetourMotif: retourYe2 && retourYe2.motif ? EF('Motif\u00a0: «\u00a0', 'Reason: “') + retourYe2.motif + EF('\u00a0»', '”') : '',
    });
    // ---- fin du lot e2e-decisions (e2e-170) ----

    // ---------- valeur acquise ----------
    // seuils et interrupteurs lus dans les règles d'alerte (sousSpi, sousCpi, surTcpi) ; projets sortis en ligne grisée, hors totaux
    const ligneEvm = (p, sorti) => {
      const v = evmProjet(p);
      const spi = v.spi, cpi = v.cpi, acReel = v.ac;
      const bac = parseFloat(p.budget.replace(',', '.'));
      const eac = cpi > 0 ? bac / cpi : bac, vac = bac - eac;
      const tcpi = (bac - acReel) > 0.001 ? (bac - v.ev) / (bac - acReel) : 99;
      // budget entièrement consommé (TCPI à 99, affiché « — ») : « Re-baseliner », comme avant, tant que la règle CPI est active
      const tSpi = sousSpi(spi), tCpi = sousCpi(cpi), tTcpi = surTcpi(tcpi);
      const dec = sorti ? EF('Sorti', 'Left') : (tTcpi ? 'Re-baseliner' : ((tSpi && tCpi) ? 'Replanifier + budget' : (tSpi ? 'Replanifier' : (tCpi ? 'Arbitrer le budget' : '—'))));
      const alerte = !sorti && (tSpi || tCpi || tTcpi);
      const proche = (val, seuil) => arrondi2(val) < arrondi2(seuil + 0.08);
      return {
        nom: p.nom, sorti: sorti, opacite: sorti ? '0.5' : '1',
        pv: fmtNombre(v.pv, 2), ev: fmtNombre(v.ev, 2), ac: fmtNombre(acReel, 2),
        spi: fmtNombre(spi, 2), cpi: fmtNombre(cpi, 2),
        bac: fmtNombre(bac, 2),
        eac: sorti ? '—' : fmtNombre(eac, 2),
        vac: sorti ? '—' : fmtSigne(arrondi2(vac), 2),
        vacCouleur: sorti ? NEUTRE_ECO : (arrondi2(vac) < -0.05 ? RED : (arrondi2(vac) < 0 ? AMBER : (arrondi2(vac) > 0 ? GREEN : NEUTRE_ECO))),
        tcpi: sorti || tcpi > 9 ? '—' : fmtNombre(tcpi, 2),
        tcpiCouleur: sorti ? NEUTRE_ECO : (tTcpi ? RED : (arrondi2(tcpi) > 1.02 ? AMBER : GREEN)),
        spiCouleur: sorti ? NEUTRE_ECO : (tSpi ? RED : (proche(spi, seuilDe('spi')) ? AMBER : GREEN)),
        cpiCouleur: sorti ? NEUTRE_ECO : (tCpi ? RED : (proche(cpi, seuilDe('cpi')) ? AMBER : GREEN)),
        decision: dec,
        decCouleur: alerte ? '#FFFFFF' : 'rgba(255,255,255,0.5)',
        decBord: alerte ? AMBER : 'rgba(255,255,255,0.18)',
      };
    };
    const evm = actifsPf.map((p) => ligneEvm(p, false)).concat(sortisEco.map((p) => ligneEvm(p, true)));
    const totPv = actifsPf.reduce((t, p) => t + EVM[p.id].pv, 0);
    const totEv = actifsPf.reduce((t, p) => t + EVM[p.id].ev, 0);
    const totAc = actifsPf.reduce((t, p) => t + EVM[p.id].ac + craKe(p.id) / 1000, 0);
    const spiG = totPv > 0 ? totEv / totPv : 1, cpiG = totAc > 0 ? totEv / totAc : 1;
    const nbAlertes = evm.filter((v) => !v.sorti && v.decision !== '—').length;
    const bacTot = actifsPf.reduce((t, p) => t + parseFloat(p.budget.replace(',', '.')), 0);
    const eacTot = cpiG > 0 ? bacTot / cpiG : bacTot;
    const vacTot = arrondi2(bacTot - eacTot);
    // aide de lecture : le seuil TCPI cité est celui que règlent les règles d'alerte (2 − seuil CPI)
    const aideEvmV = EF('SPI = acquis ÷ prévu · CPI = acquis ÷ réel · EAC = budget ÷ CPI (coût final si rien ne change) · VAC = budget − EAC · TCPI = travail restant ÷ argent restant. Au-delà de ' + fmtNombre(tcpiMax, 2) + ' (2 − seuil CPI des règles d’alerte), le TCPI dit que l’objectif n’est plus atteignable : la décision n’est plus « faire un effort » mais « re-baseliner ». Attention au SPI en fin de projet : il remonte mécaniquement vers 1,00 même sur un projet en retard — c’est la date de jalon qui tranche, pas l’indice.',
      'SPI = earned ÷ planned · CPI = earned ÷ actual · EAC = budget ÷ CPI (final cost if nothing changes) · VAC = budget − EAC · TCPI = remaining work ÷ remaining money. Above ' + fmtNombre(tcpiMax, 2) + ' (2 − CPI threshold of the alert rules), TCPI says the objective can no longer be reached: the decision is no longer “make an effort” but “re-baseline”. Beware of SPI at the end of a project: it mechanically climbs back towards 1,00 even on a late project — the milestone date decides, not the index.');
    const evmKpis = [
      { valeur: fmtNombre(spiG, 2), libelle: 'SPI portefeuille', couleur: sousSpi(spiG) ? RED : AMBER, filet: sousSpi(spiG) ? RED : AMBER, source: EF('valeur acquise ÷ valeur prévue, sur les ' + actifsPf.length + ' ' + pluriel(actifsPf.length, 'projet suivi', 'projets suivis') + ' en valeur acquise', 'earned value ÷ planned value, over the ' + actifsPf.length + ' ' + plurielEn(actifsPf.length, 'project', 'projects') + ' tracked in earned value') },
      { valeur: fmtNombre(cpiG, 2), libelle: 'CPI portefeuille', couleur: sousCpi(cpiG) ? RED : AMBER, filet: sousCpi(cpiG) ? RED : AMBER, source: EF('valeur acquise ÷ coût réel, feuilles de temps de la période comprises', 'earned value ÷ actual cost, timesheets of the period included') },
      { valeur: fmtMEur(eacTot, 1), libelle: 'coût final prévu (EAC)', couleur: vacTot < 0 ? RED : GREEN, filet: vacTot < 0 ? RED : GREEN, source: 'budget à terminaison ÷ CPI portefeuille — ce que le portefeuille coûtera si rien ne change' },
      { valeur: fmtMEurSigne(vacTot), libelle: 'écart à terminaison (VAC)', couleur: vacTot < 0 ? RED : (vacTot > 0 ? GREEN : NEUTRE_ECO), filet: vacTot < 0 ? RED : (vacTot > 0 ? GREEN : NEUTRE_ECO), source: 'budget initial − coût final prévu, à performance de coût constante' },
      { valeur: String(nbAlertes), libelle: 'décisions déclenchées', couleur: CYAN, filet: CYAN, source: (regleActive('spi') || regleActive('cpi'))
        ? EF('projets actifs sous ' + fmtNombre(seuilDe('spi'), 2) + ' en SPI ou ' + fmtNombre(seuilDe('cpi'), 2) + ' en CPI, ou dont le TCPI dépasse ' + fmtNombre(tcpiMax, 2) + ' (seuils des règles d\u2019alerte)', 'active projects below ' + fmtNombre(seuilDe('spi'), 2) + ' SPI or ' + fmtNombre(seuilDe('cpi'), 2) + ' CPI, or whose TCPI exceeds ' + fmtNombre(tcpiMax, 2) + ' (alert rule thresholds)')
        : EF('règles SPI et CPI désactivées dans la Stratégie', 'SPI and CPI rules disabled in Strategy') },
    ];

    // ---------- CRA ----------
    const moisCra = MOISO(s.craMois);
    const fmtT = (v) => (Math.round(v * 100) / 100).toString().replace('.', ',');
    const fmtJ = (v) => (v === 0 ? '' : (v === 1 ? '1' : fmtT(v)));
    const LETTRES = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
    const joursMois = [];
    for (let d = 1; d <= moisCra.n; d++) { if (estOuvre(moisCra, d)) joursMois.push(d); }
    const isoSem = (mm, d) => { const t = new Date(Date.UTC(2026, mm - 1, d)); const dn = (t.getUTCDay() + 6) % 7; t.setUTCDate(t.getUTCDate() - dn + 3); const f4 = new Date(Date.UTC(t.getUTCFullYear(), 0, 4)); return 1 + Math.round(((t - f4) / 86400000 - 3 + ((f4.getUTCDay() + 6) % 7)) / 7); };
    const mmCra = parseInt(moisCra.id.slice(5, 7), 10);
    const pad2 = (n) => (n < 10 ? '0' + n : String(n));
    const semainesMois = [];
    joursMois.forEach((d) => {
      const wd = ((moisCra.premier - 1 + d - 1) % 7) + 1;
      if (wd === 1 || semainesMois.length === 0) semainesMois.push({ jours: [] });
      semainesMois[semainesMois.length - 1].jours.push(d);
    });
    semainesMois.forEach((w) => {
      w.no = isoSem(mmCra, w.jours[0]);
      w.label = pad2(w.jours[0]) + '\u2013' + pad2(w.jours[w.jours.length - 1]) + '.' + moisCra.id.slice(5, 7);
    });
    const vueSemaine = s.craVue === 'semaine';
    const semIdx = Math.max(0, Math.min(semainesMois.length - 1, s.craSem));
    const joursVus = vueSemaine ? semainesMois[semIdx].jours : joursMois;
    const enteteJours = joursVus.map((d) => ({
      num: d < 10 ? ('0' + d) : String(d),
      lettre: LETTRES[(moisCra.premier - 1 + d - 1) % 7],
      couleur: ferieDe(moisCra, d) ? AMBER : 'rgba(255,255,255,0.5)',
      titre: ferieDe(moisCra, d) ? (ferieDe(moisCra, d) + EF(' — jour chômé', ' — public holiday')) : '',
    }));
    // Droits de la feuille, revérifiés au clic : on ne saisit que SA feuille (droit « Feuille de temps »),
    // on ne valide, ne renvoie ni ne rouvre que celle d'un autre (droit « Valider »).
    const maFeuille = craQui.nom === moi;
    const peutSaisir = droitDe(s, 'cra') && maFeuille;
    const peutValiderCra = droitDe(s, 'validerCra') && !maFeuille;
    // projet sorti du portefeuille : gelCra rend la PREMIÈRE semaine fermée, celle qui suit la semaine de gel (règle 10b ;
    // semaine du comité si la décision ne la précise pas) ; 99 si le projet n'est pas sorti
    const gelCra = (id) => (sortieAppliquee(id) ? ((s.scenApplique[id].gel !== undefined ? s.scenApplique[id].gel : SEMAINE_COMITE_ARB) + 1) : 99);
    const craFige = etatCra === 'Soumis' || etatCra === 'Validé';
    const teinte = { 'Projet': ['rgba(0,217,255,0.16)', 'rgba(0,217,255,0.45)'], 'Run': ['rgba(159,122,234,0.20)', 'rgba(159,122,234,0.5)'], 'Hors production': ['rgba(245,158,11,0.16)', 'rgba(245,158,11,0.45)'] };
    const couleurCat = { 'Projet': CYAN, 'Run': '#9F7AEA', 'Hors production': AMBER };
    const craGroupes = CATS_CRA.map((cat) => {
      const lignes = craLignes.filter((l) => l.cat === cat).map((l) => {
        const cells = joursVus.map((d) => {
          const v = valCra(s.craMois, l.id, d);
          const fer = !!ferieDe(moisCra, d);
          const gele = isoSem(mmCra, d) >= gelCra(l.id);
          const verrou = craFige || l.auto || fer || !peutSaisir || !moisCra.rempli || gele;
          const k = NS + s.craMois + '|' + l.id + '|' + d;
          return {
            val: fmtJ(v),
            fond: v > 0 ? teinte[cat][0] : (fer ? 'rgba(245,158,11,0.06)' : '#0D0719'),
            bord: v > 0 ? teinte[cat][1] : 'rgba(255,255,255,0.07)',
            texte: v > 0 ? '#FFFFFF' : 'rgba(255,255,255,0.25)',
            curseur: verrou ? 'default' : 'pointer',
            titre: fer ? (ferieDe(moisCra, d) + EF(' — jour chômé, non saisissable', ' — public holiday, no entry'))
              : (!moisCra.rempli ? EF('période non ouverte — saisie impossible', 'period not open yet — no entry')
                : (gele ? EF('projet sorti du portefeuille 2026 — saisie fermée à partir de la semaine ' + gelCra(l.id), 'project out of the 2026 portfolio — no entry from week ' + gelCra(l.id))
                  : (!peutSaisir ? EF('lecture seule — feuille ' + deNom(craQui.nom), 'read-only — ' + craQui.nom + '’s timesheet')
                    : (verrou ? EF('saisie verrouillée', 'entry locked') : EF('clic : 0,25 · 0,50 · 0,75 · 1 · vide', 'click: 0.25 · 0.50 · 0.75 · 1 · empty'))))),
            cliquer: verrou ? null : () => this.cycleCra(k, v),
          };
        });
        const tot = joursVus.reduce((t, d) => t + valCra(s.craMois, l.id, d), 0);
        return {
          nom: l.nom, imput: l.imput, cells: cells,
          total: tot > 0 ? fmtT(tot) : '—',
          totalCouleur: tot > 0 ? '#FFFFFF' : 'rgba(255,255,255,0.3)',
          cout: cat === 'Hors production' ? '—' : (tot * TJM / 1000).toFixed(1).replace('.', ',') + ' k€',
          coutCouleur: cat === 'Hors production' ? 'rgba(255,255,255,0.3)' : couleurCat[cat],
        };
      });
      const totCat = lignes.reduce((t, l) => t + (l.total === '—' ? 0 : parseFloat(l.total.replace(',', '.'))), 0);
      return { nom: cat, couleur: couleurCat[cat], total: fmtT(totCat) + ' j', lignes: lignes };
    });
    const totauxJour = joursVus.map((d) => {
      const t = totalJourCra(s.craMois, d);
      return { val: t === 0 ? '·' : fmtT(t), couleur: t === 1 ? 'rgba(255,255,255,0.75)' : (t === 0 ? 'rgba(255,255,255,0.22)' : (t < 1 ? AMBER : RED)) };
    });
    const jOuvres = joursOuvres(moisCra);
    const jFeries = joursMois.filter((d) => ferieDe(moisCra, d)).length;
    // jours saisis sur les jours ouvrés, hors fériés : la ligne « Jour férié » est comptée à part
    const jSaisis = joursMois.filter((d) => !ferieDe(moisCra, d)).reduce((t, d) => t + totalJourCra(s.craMois, d), 0);
    const jProjet = craLignes.filter((l) => l.cat === 'Projet').reduce((t, l) => t + totalLigne(s.craMois, l.id), 0);
    const jRun = craLignes.filter((l) => l.cat === 'Run').reduce((t, l) => t + totalLigne(s.craMois, l.id), 0);
    const jHors = craLignes.filter((l) => l.cat === 'Hors production').reduce((t, l) => t + totalLigne(s.craMois, l.id), 0);
    const jTravail = jProjet + jRun;
    const incomplets = joursMois.filter((d) => totalJourCra(s.craMois, d) !== 1);
    const craSurcharges = joursMois.filter((d) => totalJourCra(s.craMois, d) > 1);
    const semStrip = semainesMois.map((w, i) => {
      const tw = w.jours.reduce((t, d) => t + totalJourCra(s.craMois, d), 0);
      const complet = w.jours.every((d) => totalJourCra(s.craMois, d) === 1);
      const vide = tw === 0;
      const actif = vueSemaine && i === semIdx;
      return {
        titre: 'S' + w.no, plage: w.label,
        total: fmtT(tw) + ' / ' + w.jours.length + ' j',
        marque: complet ? '\u2713' : (vide ? '' : '!'),
        marqueCouleur: complet ? GREEN : AMBER,
        bord: actif ? CYAN : 'rgba(255,255,255,0.14)',
        fond: actif ? 'rgba(0,217,255,0.14)' : 'transparent',
        totalCouleur: complet ? GREEN : (vide ? 'rgba(255,255,255,0.35)' : AMBER),
        choisir: () => this.setState({ craVue: 'semaine', craSem: i }),
      };
    });
    const vuesCra = [['semaine', EF('Semaine', 'Week')], ['mois', EF('Mois', 'Month')]].map((v) => ({
      nom: v[1],
      bord: s.craVue === v[0] ? CYAN : 'rgba(255,255,255,0.16)',
      fond: s.craVue === v[0] ? 'rgba(0,217,255,0.16)' : 'transparent',
      poids: s.craVue === v[0] ? 800 : 500,
      choisir: () => this.setState({ craVue: v[0] }),
    }));
    const idxMois = MOIS_CRA.map((m) => m.id).indexOf(s.craMois);
    const allerMois = (pas) => { const n = MOIS_CRA[idxMois + pas]; if (n) this.setState({ craMois: n.id, craSem: 0, craRenvoi: false }); };
    const moisSaisis = MOIS_CRA.filter((m) => m.rempli).length;
    const LIB_MOIS = {"2026-06":"juin","2026-07":"juillet","2026-08":"août","2026-09":"septembre","2026-10":"octobre","2026-11":"novembre"};
    // saisie en cours de la personne connectée : celle d'une autre personne (autre rôle, autre contributeur) n'est pas montrée
    const saisieEnCours = saisieTempsDe(s);
    // Réestimation du reste à faire (0 à 9 999 j) : datée du mois en cours, quel que soit le mois affiché.
    const validerRaf = (id, nom, ancien) => {
      const st0 = this.state;
      const brut = saisieTempsDe(st0).raf[id];
      if (brut === undefined) return;
      const oter = (st) => { const o = Object.assign({}, saisieTempsDe(st).raf); delete o[id]; return o; };
      if (!droitDe(st0, 'cra') || !maFeuille || sortieAppliquee(id)) { this.setState((st) => ({ rafSaisie: oter(st) })); return; }
      const n = lireNombre(brut, 0, 9999);
      if (n === null) {
        this.setState({ saisieErreur: { cle: 'raf|' + id, texte: EF('« ' + brut + ' » n’est pas pris : saisissez un nombre de jours de 0 à 9 999.', '“' + brut + '” not taken: enter a number of days from 0 to 9,999.') } });
        return;
      }
      const courant = (MOIS_CRA.filter((m) => m.courant)[0] || MOIS_CRA[2]).id;
      this.setState((st) => ({ rafEdits: Object.assign({}, st.rafEdits, { ['raf|' + id]: n }), rafDepuis: Object.assign({}, st.rafDepuis, { [id]: courant }), rafSaisie: oter(st), saisieErreur: null }));
      if (n !== ancien) this.tracer('Reste à faire de « ' + nom + ' » réestimé (modifié : ' + fmtT(ancien) + ' j → ' + fmtT(n) + ' j)', undefined, { projet: id });
    };
    const rafLignes = craLignes.filter((l) => l.cat === 'Projet').map((l) => {
      const id = l.id;
      const init = chargeInit(id), conso = consoJours(id), raf = rafJours(id), att = conso + raf;
      const ded = rafDeduit(id), ec = att - init;
      const pct = att > 0 ? Math.round((conso / att) * 100) : 0;
      return {
        nom: l.nom,
        init: jFr(init),
        conso: jFr(conso),
        consoDetail: EF('dont ' + fmtT(joursValides(id)) + ' j des feuilles validées de l’équipe', 'incl. ' + fmtT(joursValides(id)) + ' d from the team’s approved timesheets'),
        raf: (saisieEnCours.raf[id] !== undefined) ? saisieEnCours.raf[id] : fmtT(raf),
        lecture: !peutSaisir || sortieAppliquee(id),
        titre: sortieAppliquee(id) ? EF('projet sorti du portefeuille 2026 : reste à faire porté à 2027', 'project out of the 2026 portfolio: remaining work carried to 2027') : (!peutSaisir ? EF('lecture seule : le reste à faire se réestime depuis sa propre feuille', 'read-only: remaining work is re-estimated from one’s own timesheet') : EF('jours de 0 à 9 999 · Entrée ou sortie du champ pour valider', 'days from 0 to 9,999 · Enter or leave the field to confirm')),
        erreur: (saisieEnCours.erreur && saisieEnCours.erreur.cle === 'raf|' + id) ? saisieEnCours.erreur.texte : '',
        aErreur: !!(saisieEnCours.erreur && saisieEnCours.erreur.cle === 'raf|' + id),
        deduit: ded > 0 ? EF('\u2212 ' + fmtT(ded) + ' j d\u00e9duits depuis la r\u00e9estimation de ' + (LIB_MOIS[rafDepuis(id)] || ''), '\u2212 ' + fmtT(ded) + ' d deducted since the ' + (LIB_MOIS[rafDepuis(id)] || '') + ' re-estimate') : EF('aucune consommation valid\u00e9e depuis la derni\u00e8re r\u00e9estimation', 'no approved time since the last re-estimate'),
        att: jFr(att),
        cout: (att * TJM / 1000000).toFixed(2).replace('.', ',') + ' M\u20ac',
        pct: pct + ' %', barre: pct + '%',
        barreCouleur: pct >= 80 ? GREEN : (pct >= 40 ? CYAN : AMBER),
        ecart: (ec > 0 ? '+' : (ec < 0 ? '\u2212' : '')) + jFr(Math.abs(ec)),
        ecartCouleur: ec > 30 ? RED : (ec > 0 ? AMBER : GREEN),
        // le texte tapé est gardé tel quel (rafSaisie) ; il est lu à la sortie du champ ou sur Entrée
        taper: (e) => { if (!peutSaisir || sortieAppliquee(id)) return; const v = e.target.value; this.setState((st) => saisieTempsAvec(st, 'rafSaisie', id, v)); },
        valider: () => validerRaf(id, l.nom, raf),
        touche: (e) => { if (e.key === 'Enter') validerRaf(id, l.nom, raf); },
      };
    });
    const idF = p0.id;
    const monRoleFiche = s.persona === 'Contributeur' ? contribCourant.role : (ROLE_MOI[s.persona] || s.persona);
    // droits lus dans la matrice (Fiche, Challenger) ; un projet sorti du portefeuille 2026 a sa fiche close : lecture seule
    const sortiF = estSorti(idF);
    const jeTiens = peutRenseignerFiche(idF);
    const jeChallenge = peutChallenger() && !jeTiens && !jeSuisCp(idF) && !sortiF;
    const pourCpF = CP_PROJET[idF] === MOI.PMO ? 'PMO' : 'Contributeur|' + CP_PROJET[idF];
    const champsFiche = CHAMPS_FICHE.map((c) => {
      const ch = champChall(idF, c.cle), ok = champOk(idF, c.cle);
      const etat = ch ? 'Contest\u00e9' : (ok ? 'Renseign\u00e9' : 'Manquant');
      const coul = ch ? RED : (ok ? GREEN : AMBER);
      const k = idF + '|' + c.cle;
      // une zone de saisie par champ : « Renseigner » ou « Répondre » l'ouvre, on n'enregistre qu'un texte non vide
      const saisie = String(((s.ficheSaisie || {})[k]) || '');
      const ouverte = jeTiens && s.ficheOuverte === k;
      return {
        nom: c.nom, pourquoi: c.pourquoi, etat: etat, couleur: coul, challenge: ch, conteste: ch !== '',
        actionVisible: (jeTiens && (!ok || ch) && !ouverte) || (jeChallenge && ok && !ch),
        actionNom: jeTiens ? (ch ? EF('R\u00e9pondre', 'Answer') : EF('Renseigner', 'Fill in')) : EF('Challenger', 'Challenge'),
        actionCouleur: jeTiens ? CYAN : AMBER,
        agir: jeTiens
          ? () => { if (!peutRenseignerFiche(idF)) return; this.setState({ ficheOuverte: k, ficheErreur: null, challOuvert: null }); }
          : () => { if (!jeChallenge) return; this.setState({ challOuvert: s.challOuvert === k ? null : k }); },
        saisieOuverte: ouverte,
        saisieTitre: ch ? EF('Votre réponse au challenge', 'Your answer to the challenge') : EF('Ce que vous renseignez', 'What you fill in'),
        saisieAide: EF('Écrivez le contenu du champ « ', 'Write the content of the field “') + c.nom + EF(' »', '”'),
        saisieTexte: saisie,
        saisir: (e) => { const v = e.target.value; this.setState((st) => ({ ficheSaisie: Object.assign({}, st.ficheSaisie, { [k]: v }), ficheErreur: null })); },
        saisieErreur: ouverte && s.ficheErreur === k,
        validerNom: ch ? EF('Envoyer la réponse', 'Send the answer') : EF('Enregistrer', 'Save'),
        valider: () => {
          if (!peutRenseignerFiche(idF)) return;
          const v = String(((this.state.ficheSaisie || {})[k]) || '').trim();
          if (!v) { this.setState({ ficheErreur: k }); return; }
          this.setState((st) => ({ ficheChamps: Object.assign({}, st.ficheChamps, { [k]: true }), ficheChall: Object.assign({}, st.ficheChall, { [k]: '' }), ficheOuverte: null, ficheErreur: null, challOuvert: null }));
          this.tracer(EF('Fiche projet « ' + p0.nom + ' » : ' + (ch ? 'réponse au challenge sur « ' + c.nom + ' » — ' : 'champ « ' + c.nom + ' » renseigné — '), 'Project sheet “' + tr(p0.nom) + '”: ' + (ch ? 'answer to the challenge on “' + tr(c.nom) + '” — ' : 'field “' + tr(c.nom) + '” filled in — ')) + v, null, { projet: idF });
        },
        annuler: () => this.setState({ ficheOuverte: null, ficheErreur: null }),
        // ce qui a été saisi reste lisible sous le champ
        valeurVisible: ok && !ch && !ouverte && saisie.trim() !== '',
        valeurTexte: saisie.trim(),
        picker: jeChallenge && s.challOuvert === k,
        motifs: MOTIFS_CHALLENGE.map((m) => ({
          texte: m,
          choisir: () => {
            if (!jeChallenge || !peutChallenger()) return;
            this.setState((st) => ({ ficheChall: Object.assign({}, st.ficheChall, { [k]: m }), challOuvert: null }));
            this.tracer(EF('Fiche projet « ' + p0.nom + ' » : ' + moi + ' challenge « ' + c.nom + ' » — ' + m, 'Project sheet “' + tr(p0.nom) + '”: ' + moi + ' challenges “' + tr(c.nom) + '” — ' + tr(m)), null, { projet: idF });
            this.notifier(pourCpF, moi, EF(moi + ' conteste « ' + c.nom + ' » sur la fiche « ' + p0.nom + ' » : ' + m, moi + ' challenges “' + tr(c.nom) + '” on the sheet “' + tr(p0.nom) + '”: ' + tr(m)), 'relance', null, EF('Répondre au challenge', 'Answer the challenge'), 'fiche', { fiche: idF });
            this.confirmer('Challenge envoyé', c.nom, 'le chef de projet est notifié');
          },
        })),
      };
    });
    const ficheProprio = sortiF
      ? EF('Projet sorti du portefeuille 2026 par la décision du ' + JOUR_YE2 + ', à confirmer au comité du 18.09\u00a0: fiche close, lecture seule.', 'Project removed from the 2026 portfolio by the decision of ' + JOUR_YE2 + ', to be confirmed at the committee of 18.09: sheet closed, read only.')
      : (jeTiens
        ? (s.persona === 'PMO'
          ? EF('Vous tenez cette fiche : vous êtes le chef de projet de ce projet. Les autres rôles ne la remplissent pas à votre place.', 'You own this sheet: you are the project manager of this project. No other role fills it in for you.')
          : EF('Vous tenez cette fiche. Le PMO peut la challenger, il ne la remplit pas à votre place.', 'You own this sheet. The PMO can challenge it, never fill it for you.'))
        : (jeChallenge
          ? EF('Fiche tenue par ' + CP_PROJET[idF] + '. Vous pouvez challenger un champ, pas le corriger — la correction lui revient.', 'Sheet owned by ' + CP_PROJET[idF] + '. You may challenge a field, not correct it — that is up to them.')
          : (jeSuisCp(idF)
            ? EF('Vous êtes chef de projet, mais votre rôle n’a pas le droit « Fiche » dans l’Administration : lecture seule.', 'You are the project manager, but your role lacks the “Sheet” right in Administration: read only.')
            : EF('Fiche tenue par ' + CP_PROJET[idF] + '. Ce projet ne vous est pas attribué : lecture seule.', 'Sheet owned by ' + CP_PROJET[idF] + '. This project is not assigned to you: read only.'))));
    const ficheProprioCouleur = sortiF ? 'rgba(255,255,255,0.45)' : (jeTiens ? CYAN : (jeChallenge ? AMBER : 'rgba(255,255,255,0.45)'));
    const attributions = PROJETS.map((p) => ({
      nom: p.nom, cp: CP_PROJET[p.id],
      moi: CP_PROJET[p.id] === moi ? EF('vous', 'you') : '',
      pct: completude(p.id) + ' %', barre: completude(p.id) + '%',
      couleur: completude(p.id) >= 85 ? GREEN : (completude(p.id) >= 60 ? AMBER : RED),
      chall: nbChallenges(p.id) > 0 ? (nbChallenges(p.id) + EF(' ' + pluriel(nbChallenges(p.id), 'challenge ouvert', 'challenges ouverts'), ' open ' + plurielEn(nbChallenges(p.id), 'challenge', 'challenges'))) : EF('aucun challenge', 'no challenge'),
      challCouleur: nbChallenges(p.id) > 0 ? RED : 'rgba(255,255,255,0.4)',
      ouvrir: () => this.aller('fiche', { fiche: p.id }),
    }));
    // lot chiffres (ye1, d9 partout) : un projet ouvert depuis une demande n'a pas encore de fiche projet. Il a sa ligne « fiche à
    // produire » (son chef de projet, ou « à affecter »), compte parmi les fiches incomplètes, et sa ligne ouvre sa demande d'origine.
    const fichesAProduireYe1 = projetsCreesTous.filter((p) => !estSorti(p.id));
    fichesAProduireYe1.forEach((p) => attributions.push({
      nom: p.nom, cp: aCpCreeYch(p) ? p.cp : EF('à affecter', 'to assign'), moi: aCpCreeYch(p) && p.cp === moi ? EF('vous', 'you') : '',
      pct: EF('fiche à produire', 'sheet to produce'), barre: '0%', couleur: RED,
      chall: EF('aucun challenge', 'no challenge'), challCouleur: 'rgba(255,255,255,0.4)',
      ouvrir: ouvrirCree(p),
    }));
    const fichesIncompletes = PROJETS.filter((p) => completude(p.id) < 100).length + fichesAProduireYe1.length;
    const craKpis = [
      { val: fmtT(jSaisis) + ' / ' + jOuvres, lib: EF('jours saisis sur jours ouvrés', 'days entered of working days'), couleur: jSaisis === jOuvres ? GREEN : AMBER },
      { val: jTravail > 0 ? Math.round((jProjet / jTravail) * 100) + ' %' : '—', lib: EF('taux d’imputation projet', 'project charge rate'), couleur: CYAN },
      { val: jTravail > 0 ? Math.round((jRun / jTravail) * 100) + ' %' : '—', lib: EF('part run & maintenance', 'run & maintenance share'), couleur: '#9F7AEA' },
      { val: fmtT(jHors) + ' j', lib: jFeries > 0 ? EF('hors production · dont ' + jFeries + ' ' + pluriel(jFeries, 'férié', 'fériés'), 'non-productive · incl. ' + jFeries + ' ' + pluriel(jFeries, 'public holiday', 'public holidays')) : EF('hors production · aucun férié ce mois', 'non-productive · no public holiday'), couleur: AMBER },
    ];
    const moisCraListe = MOIS_CRA.map((m) => {
      const st = statutMois(m.id);
      return {
        nom: m.court,
        bord: s.craMois === m.id ? CYAN : 'rgba(0,217,255,0.3)',
        fond: s.craMois === m.id ? 'rgba(0,217,255,0.16)' : 'transparent',
        marque: st === 'Validé' ? '✓' : (st === 'Soumis' ? '·' : (st === 'Renvoyé' ? '!' : '')),
        marqueCouleur: st === 'Validé' ? GREEN : (st === 'Renvoyé' ? RED : AMBER),
        choisir: () => this.setState({ craMois: m.id, craRenvoi: false }),
      };
    });
    const fmtTen = (v) => String(Math.round(v * 100) / 100);
    const joursProjetMois = (mid) => craLignes.filter((l) => l.cat === 'Projet').reduce((t, l) => t + totalLigne(mid, l.id), 0);
    const joursRunMois = (mid) => craLignes.filter((l) => l.cat === 'Run').reduce((t, l) => t + totalLigne(mid, l.id), 0);
    // Historique de départ : celui des données ; sinon, pour un mois soumis ou validé, la soumission et la validation
    // sont reconstituées avec les jours que la feuille calcule (plus de « jamais soumise » sur un mois validé).
    const histoBase = (mid) => {
      const h = NS ? ((CRA_HISTO_INIT[craQui.id] || {})[mid]) : CRA_HISTO_BASE[mid];
      if (h) return h;
      const st = statutDe(craQui, mid);
      if (st !== 'Soumis' && st !== 'Validé') return [];
      const mo = MOISO(mid); const mm = mid.slice(5, 7);
      let dl = mo.n; while (dl > 1 && !estOuvre(mo, dl)) dl--;
      const jT = joursDe(craQui, mid), jP = joursProjetMois(mid), jR = joursRunMois(mid);
      const ev = [{ quand: pad2(dl) + '.' + mm + ' · 17:30', qui: craQui.nom, quoi: 'Feuille de temps soumise — ' + fmtT(jT) + ' jours', quoiEn: 'Timesheet submitted — ' + fmtTen(jT) + ' days', type: 'soumis' }];
      if (st === 'Validé') ev.push({ quand: '03.' + pad2(parseInt(mm, 10) + 1) + ' · 09:10', qui: MOI.PMO + ' (manager)', quoi: 'Validée — ' + fmtT(jP) + ' j projet passent en consommé · ' + fmtT(jR) + ' j de run hors projets', quoiEn: 'Approved — ' + fmtTen(jP) + ' project days become actuals · ' + fmtTen(jR) + ' run days outside projects', type: 'valide' });
      return ev;
    };
    const histoBrut = s.craHisto[NS + s.craMois] || histoBase(s.craMois);
    const histoCra = histoBrut.map((e) => ({
      quand: e.quand, qui: e.qui, quoi: (s.langue === 'en' && e.quoiEn) ? e.quoiEn : e.quoi,
      couleur: e.type === 'renvoi' ? RED : (e.type === 'valide' ? GREEN : (e.type === 'rouvre' ? AMBER : CYAN)),
    }));
    const rouverte = etatCra === 'Brouillon' && (histoBrut.slice(-1)[0] || {}).type === 'rouvre';
    const nbSoumissions = histoBrut.filter((e) => e.type === 'soumis').length;
    const versionCra = nbSoumissions === 0 ? EF('jamais soumise', 'never submitted') : EF('version ' + nbSoumissions, 'version ' + nbSoumissions);
    const finMois = (moisCra.n < 10 ? '0' : '') + moisCra.n + '.' + moisCra.id.slice(5, 7) + '.' + moisCra.id.slice(0, 4);
    const echeanceCra = etatCra === 'Validé'
      ? EF('validée — les jours sont passés en consommé', 'approved — the days are now actuals')
      : (etatCra === 'Soumis'
        ? EF('soumise — en attente de validation du manager', 'submitted — awaiting manager approval')
        : ((etatCra === 'Renvoyé' || rouverte)
          ? (moisCra.courant
            ? EF((rouverte ? 'rouverte par le manager — ' : '') + 'à corriger et resoumettre avant le ' + finMois, (rouverte ? 'reopened by the manager — ' : '') + 'to correct and resubmit before ' + finMois)
            : EF((rouverte ? 'rouverte par le manager — ' : '') + 'à corriger et resoumettre dès que possible (période close le ' + finMois + ')', (rouverte ? 'reopened by the manager — ' : '') + 'to correct and resubmit as soon as possible (period ended on ' + finMois + ')'))
          : (moisCra.courant
            ? EF('à soumettre avant le ' + finMois + ' — il reste 21 jours', 'due before ' + finMois + ' — 21 days left')
            : (moisCra.rempli ? EF('période close le ' + finMois, 'period ended on ' + finMois) : EF('période non ouverte — ouverture le 01.' + moisCra.id.slice(5, 7) + '.' + moisCra.id.slice(0, 4), 'period not open — opens 01.' + moisCra.id.slice(5, 7) + '.' + moisCra.id.slice(0, 4))))));
    const echeanceCouleur = etatCra === 'Validé' ? GREEN : (etatCra === 'Renvoyé' ? RED : ((etatCra === 'Brouillon' && moisCra.courant) ? AMBER : 'rgba(255,255,255,0.5)'));
    const soumettable = (etatCra === 'Brouillon' || etatCra === 'Renvoyé') && moisCra.rempli && peutSaisir;
    const blocage = !soumettable ? '' : (incomplets.length > 0
      ? EF(incomplets.length + ' ' + pluriel(incomplets.length, 'journée incomplète', 'journées incomplètes') + ' (' + incomplets.slice(0, 6).join(', ') + (incomplets.length > 6 ? '…' : '') + ') — un mois ne se soumet pas incomplet : chaque jour ouvré doit totaliser 1.', incomplets.length + ' ' + pluriel(incomplets.length, 'incomplete day', 'incomplete days') + ' (' + incomplets.slice(0, 6).join(', ') + (incomplets.length > 6 ? '…' : '') + ') — a month cannot be submitted incomplete: every working day must total 1.')
      : (craSurcharges.length > 0 ? EF('des journées dépassent 1 : un jour ne se déclare pas deux fois.', 'some days exceed 1: a day cannot be declared twice.') : ''));
    const pousserHisto = (st, mid, ev) => { const h = Object.assign({}, st.craHisto); h[NS + mid] = (h[NS + mid] || histoBase(mid)).concat([ev]); return h; };
    const craSoumissionPossible = soumettable && incomplets.length === 0 && craSurcharges.length === 0;
    // Refus du droit « Valider » (revérifié au clic) : reçu de refus à la formule commune (règles 8 et 10a), jamais un retour muet.
    const refusValiderYtt = (qui) => this.confirmer(EF('Action réservée', 'Action reserved'),
      EF('Feuille de temps ' + deNom(qui), qui + '\u2019s timesheet') + ' · ' + EF(moisCra.nom, moisCra.nomEn),
      EF('votre rôle n\u2019a pas le droit « ' + NOM_DROIT.validerCra + ' » — à demander à l\u2019administrateur', 'your role lacks the \u201c' + REFUS_DROIT_EN.validerCra + '\u201d right — ask the administrator'), 'refus');
    const soumettreCra = () => {
      if (!craSoumissionPossible || !droitDe(this.state, 'cra')) return false;
      const v = nbSoumissions + 1;
      this.setState((st) => ({
        craStatuts: Object.assign({}, st.craStatuts, { [NS + st.craMois]: 'Soumis' }),
        craHisto: pousserHisto(st, st.craMois, { quand: this.maintenant(), qui: moi, quoi: (v > 1 ? 'Corrigée et resoumise — ' : 'Feuille de temps soumise — ') + fmtT(jSaisis) + ' jours', quoiEn: (v > 1 ? 'Corrected and resubmitted — ' : 'Timesheet submitted — ') + fmtTen(jSaisis) + ' days', type: 'soumis' }),
        craRenvoi: false,
      }));
      this.tracer('Feuille de temps ' + deNom(moisCra.nom) + ' soumise (v' + v + ') : ' + fmtT(jSaisis) + ' jours, dont ' + fmtT(jRun) + ' j de run');
      if (s.persona !== 'PMO') this.notifier('PMO', identite.nom, EF('Feuille de temps ' + deNom(moisCra.nom) + ' soumise' + (v > 1 ? ' (corrigée, v' + v + ')' : '') + ' — ' + fmtT(jSaisis) + ' jours, en attente de votre validation', 'Timesheet for ' + moisCra.nomEn + ' submitted' + (v > 1 ? ' (corrected, v' + v + ')' : '') + ' — ' + fmtTen(jSaisis) + ' days, awaiting your approval'), 'validation', null, EF('Ouvrir la validation', 'Open the approval'), 'cra', { craPersonne: craQui.id, craMois: s.craMois });
      this.confirmer(EF('Feuille de temps soumise', 'Timesheet submitted'), EF(moisCra.nom, moisCra.nomEn) + ' · ' + fmtT(jSaisis) + EF(' jours', ' days'), EF('en attente de validation du manager', 'awaiting manager approval'));
      return true;
    };
    const validerCra = () => {
      if (!droitDe(this.state, 'validerCra')) { refusValiderYtt(craQui.nom); return; }
      if (maFeuille || etatCra !== 'Soumis' || incomplets.length > 0) return;
      const kE = fmtNombre(jProjet * TJM / 1000, 1);
      this.setState((st) => ({
        craStatuts: Object.assign({}, st.craStatuts, { [NS + st.craMois]: 'Validé' }),
        craHisto: pousserHisto(st, st.craMois, { quand: this.maintenant(), qui: moi + ' (manager)', quoi: 'Validée — ' + fmtT(jProjet) + ' j projet passent en consommé · ' + fmtT(jRun) + ' j de run hors projets', quoiEn: 'Approved — ' + fmtTen(jProjet) + ' project days become actuals · ' + fmtTen(jRun) + ' run days outside projects', type: 'valide' }),
        craRenvoi: false,
      }));
      this.tracer('Feuille de temps ' + deNom(craQui.nom) + ' · ' + moisCra.nom + ' validée — ' + fmtT(jProjet) + ' j projet passent en consommé (' + kE + ' k€) · ' + fmtT(jRun) + ' j de run hors projets');
      this.notifier('Contributeur|' + craQui.nom, identite.nom, EF('Votre feuille de temps ' + deNom(moisCra.nom) + ' est validée — ' + fmtT(jProjet) + ' j projet passent en consommé, ' + fmtT(jRun) + ' j de run à part', 'Your timesheet for ' + moisCra.nomEn + ' is approved — ' + fmtTen(jProjet) + ' project days become actuals, ' + fmtTen(jRun) + ' run days apart'), 'validation', null, EF('Ouvrir ma feuille', 'Open my timesheet'), 'cra', { craMois: s.craMois });
      this.confirmer(EF('Mois validé', 'Month approved'), EF(moisCra.nom, moisCra.nomEn) + ' · ' + fmtT(jProjet) + EF(' j projet · ', ' project days · ') + kE + ' k€', EF('consommé et CPI mis à jour · ' + fmtT(jRun) + ' j de run à part', 'actuals and CPI updated · ' + fmtTen(jRun) + ' run days apart'));
    };
    const motifsRenvoi = MOTIFS_RENVOI.map((m) => ({
      texte: m,
      choisir: () => {
        if (!droitDe(this.state, 'validerCra')) { refusValiderYtt(craQui.nom); return; }
        if (maFeuille || etatCra !== 'Soumis') return;
        this.setState((st) => ({
          craStatuts: Object.assign({}, st.craStatuts, { [NS + st.craMois]: 'Renvoyé' }),
          craHisto: pousserHisto(st, st.craMois, { quand: this.maintenant(), qui: moi + ' (manager)', quoi: 'Renvoyée pour correction : ' + m, quoiEn: 'Returned for correction: ' + tr(m), type: 'renvoi' }),
          craRenvoi: false,
        }));
        this.tracer('Feuille de temps ' + deNom(craQui.nom) + ' · ' + moisCra.nom + ' renvoyée pour correction : ' + m);
        this.notifier('Contributeur|' + craQui.nom, identite.nom, EF('Votre feuille de temps ' + deNom(moisCra.nom) + ' est renvoyée pour correction : ' + m, 'Your timesheet for ' + moisCra.nomEn + ' is returned for correction: ' + tr(m)), 'relance', null, EF('Corriger ma feuille', 'Correct my timesheet'), 'cra', { craMois: s.craMois });
        this.confirmer(EF('Renvoyée pour correction', 'Returned for correction'), EF(moisCra.nom, moisCra.nomEn), EF(craQui.nom + ' est notifié, rien ne passe en consommé', craQui.nom + ' is notified, nothing becomes actuals'));
      },
    }));
    const dernierRenvoi = histoBrut.filter((e) => e.type === 'renvoi').slice(-1)[0] || {};
    const correctionDemandee = etatCra === 'Renvoyé' ? ((s.langue === 'en' && dernierRenvoi.quoiEn) ? dernierRenvoi.quoiEn : (dernierRenvoi.quoi || '')) : '';
    // Panneau d'équipe : réservé au droit « Valider les CRA » ; statuts et jours calculés pour chaque feuille.
    const equipeVisible = droitDe(s, 'validerCra');
    const equipeCra = CONTRIBUTEURS.map((c) => {
      const et = statutDe(c, s.craMois); const j = joursDe(c, s.craMois);
      const etAff = et === 'Brouillon' ? 'Non soumis' : et;
      const actif = craQui.id === c.id;
      return {
        nom: c.nom, role: c.role, jours: j > 0 ? fmtT(j) + ' j' : '—', etat: etAff,
        couleur: ({ 'Validé': GREEN, 'Soumis': AMBER, 'Renvoyé': RED, 'Non soumis': RED })[etAff] || 'rgba(255,255,255,0.45)',
        relancable: etAff === 'Non soumis' && MOISO(s.craMois).rempli && equipeVisible && c.nom !== moi,
        relancer: () => { if (!droitDe(this.state, 'validerCra')) { refusValiderYtt(c.nom); return; } if (c.nom === moi) return; this.tracer('Relance envoyée à ' + c.nom + ' — feuille de temps ' + deNom(moisCra.nom) + ' non soumise'); this.notifier('Contributeur|' + c.nom, identite.nom, EF('Relance : votre feuille de temps ' + deNom(moisCra.nom) + ' n’est pas soumise', 'Reminder: your timesheet for ' + moisCra.nomEn + ' is not submitted'), 'relance', null, EF('Ouvrir ma feuille', 'Open my timesheet'), 'cra', { craMois: s.craMois }); this.confirmer(EF('Relance envoyée', 'Reminder sent'), c.nom, EF('feuille de temps ' + moisCra.nom + ' · alerte déposée dans sa cloche', 'timesheet ' + moisCra.nomEn + ' · alert placed in their bell')); },
        // le droit « Valider » ouvre les feuilles de l'équipe, quel que soit le rôle ; un contributeur garde son choix pour lui seul
        ouvrable: equipeVisible && !actif, actif: actif, bord: actif ? CYAN : 'transparent',
        ouvrir: () => this.setState(s.persona === 'Contributeur' ? { craConsultee: { par: s.contrib, qui: c.id }, craRenvoi: false } : { craPersonne: c.id, craRenvoi: false }),
      };
    });
    const enAttenteEquipe = equipeCra.filter((e) => e.etat === 'Soumis').length;
    const manquantsEquipe = equipeCra.filter((e) => e.etat === 'Non soumis').length;
    const resumeEquipeCra = EF(enAttenteEquipe + ' ' + pluriel(enAttenteEquipe, 'feuille', 'feuilles') + ' en attente de votre validation · ' + manquantsEquipe + ' ' + pluriel(manquantsEquipe, 'non soumise', 'non soumises'), enAttenteEquipe + ' ' + pluriel(enAttenteEquipe, 'sheet', 'sheets') + ' awaiting your approval · ' + manquantsEquipe + ' not submitted');
    // Titre de la feuille : « Feuille de Yanis Bouaziz », « Feuille d'Aïcha Diallo »
    const libelleMoisCra = maFeuille ? EF('Feuille de temps · ' + moisCra.nom, 'Timesheet · ' + moisCra.nomEn) : EF('Feuille ' + deNom(craQui.nom) + ' · ' + moisCra.nom, craQui.nom + '’s timesheet · ' + moisCra.nomEn);
    const titrePeriodeGrille = vueSemaine ? EF('Semaine ' + semainesMois[semIdx].no + ' · ' + semainesMois[semIdx].label, 'Week ' + semainesMois[semIdx].no + ' · ' + semainesMois[semIdx].label) : EF('Mois complet · ' + jOuvres + ' jours ouvrés' + (jFeries > 0 ? ' · ' + jFeries + ' ' + pluriel(jFeries, 'férié', 'fériés') : ''), 'Full month · ' + jOuvres + ' working days' + (jFeries > 0 ? ' · ' + jFeries + ' ' + pluriel(jFeries, 'public holiday', 'public holidays') : ''));
    // Feuille validée : son auteur peut demander UNE réouverture ; ensuite « Demande envoyée le … »
    const cleDemande = NS + s.craMois;
    const demandeFaite = (s.craDemandes || {})[cleDemande] || '';
    const craVerrouille = etatCra === 'Validé' && maFeuille && droitDe(s, 'cra');
    const demanderReouverture = () => {
      const st0 = this.state;
      if ((st0.craDemandes || {})[cleDemande] || !droitDe(st0, 'cra') || !maFeuille || etatCra !== 'Validé') return;
      const quand = this.maintenant();
      this.setState((st) => ({ craDemandes: Object.assign({}, st.craDemandes, { [cleDemande]: quand }) }));
      this.tracer('Feuille de temps ' + deNom(moisCra.nom) + ' : demande de réouverture adressée au manager');
      this.notifier('PMO', craQui.nom, EF('Demande de réouverture de la feuille de temps ' + deNom(moisCra.nom) + ' — ' + craQui.nom, 'Request to reopen the timesheet for ' + moisCra.nomEn + ' — ' + craQui.nom), 'relance', null, EF('Ouvrir la feuille', 'Open the timesheet'), 'cra', { craPersonne: craQui.id, craMois: s.craMois });
      this.confirmer(EF('Demande envoyée', 'Request sent'), EF(moisCra.nom, moisCra.nomEn), EF('seul le manager peut rouvrir une feuille validée', 'only the manager can reopen an approved timesheet'));
    };
    const texteDemande = demandeFaite ? EF('Demande de réouverture envoyée le ' + demandeFaite + ' — en attente du manager', 'Reopening request sent on ' + demandeFaite + ' — awaiting the manager') : '';
    // Rouvrir une feuille validée : valideur seulement ; l'événement entre dans l'historique, l'auteur est prévenu
    const rouvrirCra = () => {
      if (!droitDe(this.state, 'validerCra')) { refusValiderYtt(craQui.nom); return; }
      if (maFeuille || etatCra !== 'Validé') return;
      const kE = fmtNombre(jProjet * TJM / 1000, 1);
      this.setState((st) => {
        const dm = Object.assign({}, st.craDemandes); delete dm[NS + st.craMois];
        return {
          craStatuts: Object.assign({}, st.craStatuts, { [NS + st.craMois]: 'Brouillon' }),
          craHisto: pousserHisto(st, st.craMois, { quand: this.maintenant(), qui: moi + ' (manager)', quoi: 'Rouverte par le manager — ' + fmtT(jProjet) + ' j projet sortent du consommé jusqu’à la prochaine validation', quoiEn: 'Reopened by the manager — ' + fmtTen(jProjet) + ' project days leave actuals until the next approval', type: 'rouvre' }),
          craDemandes: dm,
        };
      });
      this.tracer('Feuille de temps ' + deNom(craQui.nom) + ' · ' + moisCra.nom + ' rouverte par le manager — ' + fmtT(jProjet) + ' j projet retirés du consommé (' + kE + ' k€)');
      this.notifier('Contributeur|' + craQui.nom, identite.nom, EF('Votre feuille de temps ' + deNom(moisCra.nom) + ' est rouverte : corrigez-la puis resoumettez-la', 'Your timesheet for ' + moisCra.nomEn + ' is reopened: correct it, then submit it again'), 'relance', null, EF('Corriger ma feuille', 'Correct my timesheet'), 'cra', { craMois: s.craMois });
      this.confirmer(EF('Feuille rouverte', 'Timesheet reopened'), craQui.nom + ' · ' + EF(moisCra.nom, moisCra.nomEn), EF(craQui.nom + ' est notifié · ' + fmtT(jProjet) + ' j projet sortent du consommé', craQui.nom + ' is notified · ' + fmtTen(jProjet) + ' project days leave actuals'));
    };

    // ---------- administration ----------
    const permissions = PERMISSIONS.map((pm) => EF(pm.nom, REFUS_DROIT_EN[pm.cle] || pm.nom));
    const rolesMatrice = ['Lecteur', 'Demandeur métier', 'Contributeur projet', 'Direction', 'PMO', 'Administrateur'].map((nom) => {
      const d = s.droits[nom] || {};
      const qui = { 'Lecteur': EF('sponsors, COMEX, direction financière', 'sponsors, executive committee, finance department'), 'Demandeur métier': EF('directions métier qui déposent un besoin', 'business units that file a need'), 'Contributeur projet': EF('chefs de projet, prestataires', 'project managers, contractors'), 'Direction': EF('COMEX, direction générale', 'Executive committee, general management'), 'PMO': EF('équipe PMO', 'PMO team'), 'Administrateur': EF('référent outil', 'tool owner') }[nom];
      return {
        nom: nom, qui: qui,
        nb: PERMISSIONS.filter((pm) => d[pm.cle]).length + '/' + PERMISSIONS.length,
        cases: PERMISSIONS.map((pm) => ({
          actif: !!d[pm.cle],
          fond: d[pm.cle] ? 'rgba(0,217,255,0.22)' : 'rgba(255,255,255,0.05)',
          bord: d[pm.cle] ? CYAN : 'rgba(255,255,255,0.18)',
          marque: d[pm.cle] ? '✓' : '',
          couleur: d[pm.cle] ? CYAN : 'transparent',
          basculer: () => this.bascule(nom, pm.cle),
        })),
      };
    });
    const utilisateurs = UTILISATEURS.map((u) => ({
      nom: u.nom, role: u.role, perimetre: u.perimetre, vu: u.vu,
      etat: u.actif ? 'Actif' : 'Suspendu',
      couleur: u.actif ? GREEN : 'rgba(255,255,255,0.5)',
      opacite: u.actif ? 1 : 0.55,
      alerte: (!u.actif || u.vu.indexOf('46') !== -1) ? 'compte dormant' : '',
    }));
    // Délégation d'arbitrage : nominative, datée, tracée au journal des droits, réservée au droit Admin.
    const basculerDeleg = () => {
      if (!autorise('param')) { this.confirmer(GARDE_ADMIN.reserve, EF('Délégation d\u2019arbitrage', 'Arbitration delegation'), GARDE_ADMIN.sansDroit, 'refus'); return; }
      const on = !s.delegation;
      this.setState({ delegation: on });
      this.tracer(on ? TRACE_DELEGATION.on : TRACE_DELEGATION.off);
    };
    const etatDeleg = s.delegation ? EF('Active — ' + DELEGATION.a + ', jusqu\u2019au ' + DELEGATION.jusquau, 'Active — ' + DELEGATION.a + ', until ' + DELEGATION.jusquau) : EF('Aucune délégation en cours', 'No delegation in force');
    // Écran de refus : un retour vers un écran vraiment ouvert au rôle, et un texte de périmètre juste.
    const accueilRole = ACCUEIL_PERSONA[s.persona] || 'journee';
    const premierOuvert = menu.flatMap((g) => g.items)[0] || menuBas[0] || null;
    const refusRetourFn = autorise(accueilRole) ? (() => this.aller(accueilRole)) : (premierOuvert ? premierOuvert.aller : null);
    const refusQuiNom = (UTILISATEURS.filter((u) => u.role === 'Administrateur')[0] || { nom: EF('un administrateur', 'an administrator') }).nom;
    const refusSansEcranTxt = refusRetourFn ? '' : EF('Votre rôle n\u2019a plus aucun écran ouvert : demandez à ' + refusQuiNom + ' de rétablir un droit dans la matrice.', 'Your role no longer has any screen open: ask ' + refusQuiNom + ' to restore a right in the matrix.');
    // e2e-060 (passe 3) : « vous ne voyez que vos propres demandes » n'est vrai que pour qui a l'écran « Mes demandes » (Demandeur ;
    // « Demandes que je porte » du chef de projet) ; un autre rôle sans « Lire » (PMO, Direction) lit seulement que l'écran lui est fermé
    const mesDemandesYe2 = menu.some((g) => g.items.some((it) => it.cle === 'mesdemandes'));
    // e2e-060 (passe 4) : la Feuille de temps reste ouverte sans « Lire » (droit « Feuille de temps ») ; si elle l'est, la phrase la nomme aussi
    const feuilleTempsYe2 = autorise('cra');
    const refusPerimetreTxt = !droitDe(s, 'lire')
      ? (refusRetourFn && mesDemandesYe2 ? (feuilleTempsYe2 ? EF('Cet écran n\u2019est pas ouvert à votre rôle\u00a0: vous ne voyez que vos propres demandes et votre feuille de temps.', 'This screen is not open to your role: you only see your own requests and your timesheet.') : EF('Cet écran n\u2019est pas ouvert à votre rôle : vous ne voyez que vos propres demandes.', 'This screen is not open to your role: you only see your own requests.')) : EF('Cet écran n\u2019est pas ouvert à votre rôle.', 'This screen is not open to your role.'))
      // e2e-060 : sans écran ouvert, le refus ne promet plus « vos propres demandes » ; le périmètre nomme aussi les projets ouverts depuis une demande (décision n°1)
      : (perim ? (EF('Cet écran n\u2019est pas ouvert à votre rôle. Votre périmètre : ', 'This screen is not open to your role. Your scope: ') + mesProjets.concat(mesCrees).map((p) => p.nom).join(' · ')) : EF('Votre périmètre couvre tout le portefeuille.', 'Your scope covers the whole portfolio.'));

    // ---------- focus ----------
    // carte prioritaire : le projet actif de mon périmètre qui dérive le plus ; ses risques en retard, pas ceux de tout le portefeuille
    const pire = pfActifs.slice().sort((a, b) => b.ecart - a.ecart)[0] || null;
    const retardsPire = pire ? RISQUES.filter((r) => r.retard && !s.clos[r.id] && r.projet === PROJET_RISQUE[pire.id]).length : 0;
    const focus = pire ? {
      nom: pire.nom,
      texte: EF(fmtSigne(pire.ecart, 0) + ' j sur le référentiel, charge à ' + pire.charge + ' % et ' + (retardsPire > 0 ? retardsPire + ' ' + pluriel(retardsPire, 'risque', 'risques') + ' de ce projet en revue dépassée' : 'aucun risque en retard sur ce projet') + '. C\u2019est le sujet qui coûte le plus cher si rien n\u2019est décidé au comité du 18.09.',
        fmtSigne(pire.ecart, 0) + ' d against baseline, load at ' + pire.charge + ' % and ' + (retardsPire > 0 ? retardsPire + ' ' + pluriel(retardsPire, 'risk', 'risks') + ' of this project past review' : 'no overdue risk on this project') + '. It is the costliest issue if nothing is decided at the 18.09 committee.'),
      ouvrir: () => this.aller('fiche', { fiche: pire.id }),
    } : {
      nom: EF('Aucun projet actif', 'No active project'),
      texte: EF('Aucun projet actif dans votre périmètre : rien à prioriser pour le comité du 18.09.', 'No active project in your scope: nothing to prioritise for the 18.09 committee.'),
      ouvrir: () => {},
    };

    // ---------- plan de charge ----------
    // droit « Projet » (clé saisir, nom lu dans NOM_DROIT ; revérifié à la validation) ; la colonne d'un projet sorti reste ouverte la semaine de gel
    // et se gèle après elle (règle 10b ; semaine du comité si la décision ne la précise pas)
    const planModifiable = droitDe(s, 'saisir');
    const planGele = (id) => sortieAppliquee(id) && s.semaine > (s.scenApplique[id].gel !== undefined ? s.scenApplique[id].gel : SEMAINE_COMITE_ARB);
    const sansCle = (o, k) => { const c = Object.assign({}, o); delete c[k]; return c; };
    const planLignes = RESSOURCES.map((r, ri) => {
      const cells = PLAN_PROJETS.map((p, pi) => {
        const k = 'plan|' + s.semaine + '|' + ri + '|' + pi;
        const lecture = !planModifiable || planGele(p.id);
        const texte = saisieEnCours.plan[k];
        // le texte tapé est gardé tel quel ; il est lu à la sortie du champ ou sur Entrée (0 à 100 %)
        const valider = () => {
          const st0 = this.state;
          const brut = saisieTempsDe(st0).plan[k];
          if (brut === undefined) return;
          if (!droitDe(st0, 'saisir') || planGele(p.id)) { this.setState((st) => ({ planSaisie: sansCle(saisieTempsDe(st).plan, k) })); return; }
          const n = lireNombre(String(brut).replace(/%/g, ''), 0, 100);
          if (n === null) {
            this.setState({ saisieErreur: { cle: k, texte: EF('« ' + brut + ' » n\u2019est pas pris pour ' + r + ' · ' + p.court + ' : saisissez un pourcentage de 0 à 100.', '“' + brut + '” not taken for ' + tr(r) + ' · ' + p.court + ': enter a percentage from 0 to 100.') } });
            return;
          }
          const ancien = cellePlan(ri, pi);
          this.setState((st) => {
            const pp = Object.assign({}, st.plan); pp[k] = n;
            // l'autre version part de la valeur d'avant la saisie ; tant qu'on reste sur la même case, « la mienne » suit
            const autreQui = CP_PROJET[p.id] !== identite.nom ? CP_PROJET[p.id] : (MOI.PMO !== identite.nom ? MOI.PMO : 'Sophie Bertin');
            const change = n !== ancien;
            const nouveau = (st.conflit && st.conflit.k === k)
              ? Object.assign({}, st.conflit, { mienne: n })
              : ((!st.conflitDejaVu && !st.conflit && n > 0 && change)
                ? { k: k, ligne: r, col: p.court, mienne: n, sienne: Math.min(100, ancien + 12), qui: autreQui, quand: 'il y a 12 s', par: st.persona }
                : st.conflit);
            return { plan: pp, planSaisie: sansCle(saisieTempsDe(st).plan, k), saisieErreur: null, conflit: nouveau, conflitDejaVu: !!st.conflitDejaVu || change };
          });
        };
        return {
          valeur: texte !== undefined ? texte : fmtNombre(cellePlan(ri, pi), cellePlan(ri, pi) % 1 ? 1 : 0),
          nombre: cellePlan(ri, pi),
          lecture: lecture,
          titre: planGele(p.id) ? EF('projet sorti du portefeuille 2026 : plan gelé', 'project out of the 2026 portfolio: plan frozen') : (!planModifiable ? EF('lecture seule : votre rôle n\u2019a pas le droit « ' + NOM_DROIT.saisir + ' »', 'read-only: your role does not have the \u201c' + REFUS_DROIT_EN.saisir + '\u201d right') : EF('0 à 100 % · Entrée ou sortie du champ pour valider', '0 to 100% · Enter or leave the field to confirm')),
          taper: (e) => { if (lecture) return; const v = e.target.value; this.setState((st) => saisieTempsAvec(st, 'planSaisie', k, v)); },
          valider: valider,
          touche: (e) => { if (e.key === 'Enter') valider(); },
        };
      });
      const tot = cells.reduce((t, c) => t + c.nombre, 0);
      return {
        nom: r, cellules: cells, total: fmtPct(tot),
        couleur: tot > 100 ? RED : (tot >= 90 ? AMBER : (tot === 0 ? 'rgba(255,255,255,0.35)' : CYAN)),
        fond: tot > 100 ? 'rgba(239,68,68,0.10)' : 'transparent',
      };
    });
    const planColonnes = PLAN_PROJETS.map((p, pi) => {
      const t = RESSOURCES.reduce((u, _r, ri) => u + cellePlan(ri, pi), 0);
      const gele = planGele(p.id);
      return { court: p.court, etp: gele ? EF('gelé', 'frozen') : fmtNombre(t / 100, 1) + EF(' ETP', ' FTE'), couleur: (t > 0 && !gele) ? '#FFFFFF' : 'rgba(255,255,255,0.35)' };
    });
    const planTotal = RESSOURCES.reduce((t, _r, ri) => t + PLAN_PROJETS.reduce((u, _p, pi) => u + cellePlan(ri, pi), 0), 0);
    // décision n°9 : même base que les scénarios (demande des projets actifs sur la capacité nette) ; un projet sorti rend ses ETP
    const planEtp = fmtNombre(etpDemandes, 1);
    const planLibre = fmtNombre(CAPACITE_NETTE - etpDemandes, 1);
    const planErreur = (saisieEnCours.erreur && String(saisieEnCours.erreur.cle).indexOf('plan|') === 0) ? saisieEnCours.erreur.texte : '';
    const planNote = !planModifiable
      ? EF('Lecture seule : votre rôle n\u2019a pas le droit « ' + NOM_DROIT.saisir + ' » sur le plan de charge.', 'Read-only: your role does not have the \u201c' + REFUS_DROIT_EN.saisir + '\u201d right on the workload plan.')
      : (PLAN_PROJETS.some((p) => planGele(p.id)) ? EF('Les colonnes « gelé » sont des projets sortis du portefeuille 2026 : plus de saisie.', 'The “frozen” columns are projects out of the 2026 portfolio: no more entries.') : '');

    // ---------- matrice de risques ----------
    const zone = (n) => (n >= 15 ? RED : (n >= 8 ? AMBER : (n >= 4 ? 'rgba(0,217,255,0.85)' : 'rgba(255,255,255,0.14)')));
    const encre = (n) => (n >= 4 ? '#0C0618' : '#FFFFFF');
    // lot chiffres (ye1, e2e-030) : le périmètre de travail (fiche ouverte, « PÉRIMÈTRE X × ») vaut pour tout le registre, comme pour sa liste :
    // matrice, cotation et exposition, indicateurs, plan de mitigation et son alerte. Retirer le périmètre (×) rend tout le registre.
    const dansFocusRYe1 = (r) => rFocus === null || (!!r && r.projet === rFocus);
    const risqueActifYe1 = (r) => risqueActif(r) && dansFocusRYe1(r);
    const matriceRisques = [5, 4, 3, 2, 1].map((pr) => ({
      prob: String(pr),
      cases: [1, 2, 3, 4, 5].map((im) => {
        const dedans = RISQUES.filter((r) => risqueActifYe1(r) && r.prob === pr && r.impact === im);
        const n = pr * im;
        return {
          nb: dedans.length ? String(dedans.length) : '',
          fond: dedans.length ? zone(n) : 'rgba(255,255,255,0.04)',
          bord: dedans.length ? zone(n) : 'rgba(255,255,255,0.08)',
          texte: encre(n),
          titre: dedans.map((r) => r.nom).join(' · '),
        };
      }),
    }));
    const expoDe = (r) => (r.prob / 5) * EXPO[r.id].impact;
    const expoApres = (r) => (r.cibleProb / 5) * EXPO[r.id].impact;
    // risques ouverts de mon périmètre, hors projets sortis du portefeuille 2026
    const ouverts = RISQUES.filter(risqueActifYe1);
    const expoBrute = ouverts.reduce((t, r) => t + expoDe(r), 0);
    const expoResid = ouverts.reduce((t, r) => t + expoApres(r), 0);
    const coutMitig = ouverts.reduce((t, r) => t + EXPO[r.id].cout, 0);
    const meR = (v) => v.toFixed(2).replace('.', ',') + ' M€';
    const expoKpis = [
      { valeur: meR(expoBrute), libelle: 'exposition brute', couleur: RED, source: 'somme de (probabilité ÷ 5) × impact financier, sur les risques ouverts' },
      { valeur: meR(expoResid), libelle: 'exposition résiduelle visée', couleur: AMBER, source: 'même calcul avec la probabilité cible, une fois les mitigations faites' },
      { valeur: meR(coutMitig), libelle: 'coût des mitigations', couleur: CYAN, source: 'budget des actions de réduction inscrites au registre' },
      { valeur: ((expoBrute - expoResid) / Math.max(0.01, coutMitig)).toFixed(1).replace('.', ',') + '×', libelle: 'retour sur mitigation', couleur: ((expoBrute - expoResid) / Math.max(0.01, coutMitig)) >= 1 ? GREEN : RED, source: 'exposition évitée ÷ coût des mitigations — sous 1, on dépense plus que ce qu\u2019on évite' },
    ];
    const risquesCotes = RISQUES.filter(risqueActifYe1).map((r) => {
      const avant = r.prob * r.impact, apres = r.cibleProb * r.cibleImpact;
      const gainE = expoDe(r) - expoApres(r), coutE = EXPO[r.id].cout;
      const ratio = gainE / Math.max(0.001, coutE);
      return {
        nom: r.nom, projet: r.projet, owner: r.owner,
        avant: String(avant), apres: String(apres),
        avantCouleur: zone(avant), apresCouleur: zone(apres),
        avantEncre: encre(avant), apresEncre: encre(apres),
        gain: '−' + (avant - apres) + ' pts',
        cotation: 'P' + r.prob + ' × I' + r.impact,
        expo: meR(expoDe(r)), coutMitig: meR(coutE),
        ratio: ratio.toFixed(1).replace('.', ',') + '×',
        ratioCouleur: ratio >= 2 ? GREEN : (ratio >= 1 ? AMBER : RED),
        verdictMitig: ratio >= 2 ? 'mitigation rentable' : (ratio >= 1 ? 'gain à peine supérieur au coût' : 'la mitigation coûte plus que le risque évité'),
      };
    });
    const mitigations = MITIGATIONS.filter((m) => { const r = RISQUES.filter((x) => x.id === m.risque)[0]; return r && mienRisque(r) && !risqueSorti(r) && dansFocusRYe1(r); }).map((m) => {
      const r = RISQUES.filter((x) => x.id === m.risque)[0];
      const c = { 'Faite': GREEN, 'En cours': CYAN, 'Planifiée': 'rgba(255,255,255,0.6)', 'En retard': RED, 'À décider': AMBER }[m.etat];
      return { action: m.action, risque: r.nom, owner: m.owner, date: m.date, etat: m.etat, couleur: c };
    });
    const mitigEnRetard = MITIGATIONS.filter((m) => { const r = RISQUES.filter((x) => x.id === m.risque)[0]; return (m.etat === 'En retard' || m.etat === 'À décider') && r && mienRisque(r) && !(r && risqueSorti(r)) && dansFocusRYe1(r); }).length;
    // lot chiffres (ye1, relecture) : un panneau vidé par le périmètre (ou un périmètre sans risque ouvert) le dit, comme la liste du bas
    const ouRisqueYe1 = rFocus !== null ? (nomFocusR ? EF(' sur le projet «\u00a0' + nomFocusR + '\u00a0»', ' on the project “' + nomFocusR + '”') : EF(' sur ce périmètre', ' in this scope')) : EF(' dans votre périmètre', ' in your scope');
    const cotesVideYe1 = risquesCotes.length ? '' : EF('Aucun risque ouvert à coter', 'No open risk to rate') + ouRisqueYe1 + '.';
    const mitigVideYe1 = mitigations.length ? '' : EF('Aucune action de mitigation', 'No mitigation action') + ouRisqueYe1 + '.';

    // ---------- stratégie ----------
    // budget : le même réel CAPEX / OPEX que l'écran Économie (projets actifs, consommé des sortis, leviers des deux écrans)
    const fmt = (cle, v) => (cle === 'qualite' ? fmtNombre(v, 2) : (cle === 'ressources' ? fmtNombre(Math.round(v), 0) + ' %' : fmtMEur(v, 2)));
    const capexStrat = capexReel;
    const opexStrat = opexReel;
    const carteNature = (nom, val, env, trait, note) => {
      const ec = arrondi2(val - env);
      return { nom: nom, valeur: fmtMEur(val, 2), cible: 'cible ' + fmtMEur(env, 1), ecart: fmtMEurSigne(ec), couleur: couleurEcartEnv(ec), barre: pctBarre(val, env), trait: trait, note: note };
    };
    const axes = STRATEGIE.map((a) => {
      const reel = reelAxe[a.cle], ok = dansLaCible(a.cle);
      const ecart = reel - a.cible;
      return {
        nom: a.nom, objectif: a.objectif, detail: a.detail,
        cible: a.cle === 'budget' ? fmtMEur(a.cible, 1) : fmt(a.cle, a.cible), reel: fmt(a.cle, reel),
        ecart: a.cle === 'qualite' ? fmtSigne(arrondi2(ecart), 2) : (a.cle === 'ressources' ? fmtSigne(Math.round(ecart), 0) + ' pts' : fmtMEurSigne(ecart)),
        etat: ok ? 'Dans la cible' : 'En dérive',
        couleur: ok ? GREEN : RED,
        barre: Math.min(100, Math.round((a.cle === 'qualite' ? (reel / a.cible) : (a.cible / Math.max(reel, 0.01))) * 100)) + '%',
        natures: a.cle !== 'budget' ? [] : [
          carteNature('CAPEX', capexStrat, ENVELOPPE.capex, CYAN, 'immobilisé, amorti sur 5 ans'),
          carteNature('OPEX', opexStrat, ENVELOPPE.opex, '#9F7AEA', 'charge de l\u2019exercice, reconduite chaque année'),
        ],
        source: a.cle === 'budget'
          ? EF('CAPEX + OPEX des ' + nbPortefeuilleYch + ' ' + pluriel(nbPortefeuilleYch, 'projet actif', 'projets actifs') + ', leviers de la Stratégie et de l\u2019Économie compris · tenu si chaque nature tient son enveloppe', 'CAPEX + OPEX of the ' + nbPortefeuilleYch + ' active ' + plurielEn(nbPortefeuilleYch, 'project', 'projects') + ', Strategy and Economics levers included · held if each nature holds its envelope') + noteSortis
          : (a.cle === 'qualite' ? EF('valeur acquise ÷ valeur prévue des ' + actifsPf.length + ' ' + pluriel(actifsPf.length, 'projet suivi', 'projets suivis') + ' en valeur acquise', 'earned value ÷ planned value of the ' + actifsPf.length + ' ' + plurielEn(actifsPf.length, 'project', 'projects') + ' tracked in earned value') : 'ETP demandés ÷ capacité nette de ' + CAPACITE_NETTE.toFixed(1).replace('.', ',') + ' ETP (18 déclarés × 80 % de disponibilité)'),
      };
    });
    const leviersVues = LEVIERS.map((l) => {
      const on = !!s.leviers[l.id];
      const vivant = levierVivant(l);
      const sgn = (v, u) => (!vivant || v === 0 ? '—' : (u === '%' ? fmtSigne(Math.round(v), 0) + ' pts' : (u === 'q' ? fmtSigne(v, 2) : fmtMEurSigne(v))));
      return {
        nom: l.nom, type: l.type, note: vivant ? l.note : EF('Sans effet : le projet concerné est déjà sorti du portefeuille 2026.', 'No effect: the project concerned has already left the 2026 portfolio.'), delai: l.delai,
        budget: sgn(l.budget, 'e'), qualite: sgn(l.qualite, 'q'), ressources: sgn(l.ressources, '%'),
        capex: sgn(l.capex || 0, 'e'), opex: sgn(l.opex || 0, 'e'),
        capexCouleur: vivant && (l.capex || 0) < 0 ? GREEN : (vivant && (l.capex || 0) > 0 ? AMBER : 'rgba(255,255,255,0.42)'),
        opexCouleur: vivant && (l.opex || 0) < 0 ? GREEN : (vivant && (l.opex || 0) > 0 ? AMBER : 'rgba(255,255,255,0.42)'),
        budgetCouleur: vivant && l.budget < 0 ? GREEN : (vivant && l.budget > 0 ? AMBER : 'rgba(255,255,255,0.45)'),
        qualiteCouleur: vivant && l.qualite > 0 ? GREEN : (vivant && l.qualite < 0 ? RED : 'rgba(255,255,255,0.45)'),
        ressourcesCouleur: vivant && l.ressources < 0 ? GREEN : (vivant && l.ressources > 0 ? AMBER : 'rgba(255,255,255,0.45)'),
        typeCouleur: l.type === 'Projet' ? CYAN : AMBER,
        etat: on ? 'Retenu' : 'Simuler',
        etatCouleur: on ? GREEN : 'rgba(255,255,255,0.55)',
        etatFond: on ? 'rgba(16,185,129,0.18)' : 'transparent',
        basculer: () => {
          if (!droitDe(this.state, 'arbitrer')) { refuserYch('arbitrer', EF('levier « ' + l.nom + ' »', 'lever “' + tr(l.nom) + '”')); return; }
          this.setState((st) => { const ll = Object.assign({}, st.leviers); ll[l.id] = !st.leviers[l.id]; return { leviers: ll }; });
        },
        lecture: !peutArbitrerYch, curseur: peutArbitrerYch ? 'pointer' : 'not-allowed', opacite: peutArbitrerYch ? 1 : 0.6, titreGeste: peutArbitrerYch ? '' : titreReserveYch('arbitrer'),
      };
    });
    const nbLeviers = LEVIERS.filter((l) => s.leviers[l.id] && levierVivant(l)).length;
    const tousDansCible = axesEnDerive === 0;
    const nbLeviersTexteV = EF(nbLeviers + ' ' + pluriel(nbLeviers, 'levier simulé', 'leviers simulés'), nbLeviers + ' ' + plurielEn(nbLeviers, 'lever simulated', 'levers simulated'));
    const titreVerdictStratV = tousDansCible ? EF('Les trois axes reviennent dans la cible', 'All three axes are back on target') : EF(axesEnDerive + ' ' + pluriel(axesEnDerive, 'axe encore en dérive', 'axes encore en dérive'), axesEnDerive + ' ' + plurielEn(axesEnDerive, 'axis still drifting', 'axes still drifting'));

    // ---------- export ----------
    const formats = ['PowerPoint', 'Excel', 'PDF'].map((f) => ({
      nom: f,
      detail: f === 'PowerPoint' ? 'support de comité, une planche par sujet' : (f === 'Excel' ? 'données brutes, une feuille par module' : 'relevé figé, prêt à diffuser'),
      bord: s.exportFormat === f ? CYAN : 'rgba(255,255,255,0.16)',
      fond: s.exportFormat === f ? 'rgba(0,217,255,0.14)' : 'transparent',
      choisir: () => this.setState({ exportFormat: f, exportPret: false }),
    }));
    const contenuDef = ['Vue COMEX et courbe d\u2019avancement', 'Portefeuille détaillé', 'Grille d\u2019arbitrage et décisions', 'Charge et capacité', 'Registre des risques et mitigations', 'Stratégie DSI et leviers', EF('Économie du portefeuille (budget, valeur acquise, bénéfices)', 'Portfolio economics (budget, earned value, benefits)')];
    const contenus = contenuDef.map((c, idx) => {
      const on = s.exportContenu[idx] === undefined ? idx < 3 : s.exportContenu[idx];
      return {
        nom: c, actif: on,
        fond: on ? 'rgba(0,217,255,0.22)' : 'rgba(255,255,255,0.05)',
        bord: on ? CYAN : 'rgba(255,255,255,0.18)',
        marque: on ? '✓' : '',
        basculer: () => this.setState((st) => { const cc = Object.assign({}, st.exportContenu); cc[idx] = !on; return { exportContenu: cc, exportPret: false }; }),
      };
    });
    const nbContenus = contenus.filter((c) => c.actif).length;
    // démonstration : quel que soit le format choisi, le fichier réellement téléchargé est un CSV des sections cochées
    const extension = '.csv';
    const detailExportV = EF(nbContenus + ' ' + pluriel(nbContenus, 'section', 'sections') + ' · fichier CSV à ouvrir dans Excel · relevé du 09.09.2026 14:20 · démonstration : la mise en page ' + s.exportFormat + ' n\u2019est pas générée',
      nbContenus + ' ' + plurielEn(nbContenus, 'section', 'sections') + ' · CSV file to open in Excel · snapshot of 09.09.2026 14:20 · demo: the ' + s.exportFormat + ' layout is not generated');

    // ---------- matrice de portefeuille ----------
    // projets de mon périmètre et projets créés (valeur tirée de leur demande) ; un projet sorti reste visible, grisé, hors décompte
    const valeurCree = (p) => { const d = DEMANDES.concat(s.nouvelles || []).filter((x) => x.id === p.demande)[0]; return d ? valeurDe(d) : 5; };
    const sourceMatrice = mesProjets.filter((p) => !s.focus || p.id === s.focus)
      .concat(s.focus ? [] : mesCrees.map((p) => Object.assign({}, p, { valeur: valeurCree(p), _cree: true })));
    const matrice = sourceMatrice.map((p) => {
      const sorti = !p._cree && estSorti(p.id);
      const taille = 18 + ((parseFloat(String(p.budget).replace(',', '.')) || 0) / 5.4) * 34;
      const rayon = Math.round(taille / 2);
      const quadrant = sorti ? EF('Sorti du portefeuille 2026', 'Out of the 2026 portfolio') : (p.valeur >= 7
        ? (p.charge <= 90 ? 'Faire maintenant' : 'Sécuriser la capacité')
        : (p.charge <= 90 ? 'Optimiser' : 'Sortir du portefeuille'));
      return {
        nom: p.nom, court: p.nom.split(' ')[0] + ' ' + (p.nom.split(' ')[1] || ''),
        // la bulle reste entière dans le cadre et sous les étiquettes de coin (26 px en haut et en bas)
        x: 'clamp(' + rayon + 'px, ' + (Math.min(120, p.charge) / 120 * 100).toFixed(1) + '%, calc(100% - ' + rayon + 'px))',
        y: 'clamp(' + (26 + rayon) + 'px, ' + (100 - (p.valeur / 10 * 100)).toFixed(1) + '%, calc(100% - ' + (26 + rayon) + 'px))',
        taille: Math.round(taille) + 'px',
        decalage: '-' + rayon + 'px',
        couleur: sorti ? 'rgba(255,255,255,0.35)' : (ETAT_COULEUR[p.etat] || CYAN),
        quadrant: quadrant, compte: !sorti,
        etiquette: p.valeur + '/10 · ' + p.charge + ' % · ' + p.budget + (p._cree ? EF(' · projet né d\u2019une demande', ' · project born from a request') : ''),
        ouvrir: p._cree ? ouvrirCree(p) : () => this.aller('fiche', { fiche: p.id }),
      };
    });
    const parQuadrant = ['Faire maintenant', 'Sécuriser la capacité', 'Optimiser', 'Sortir du portefeuille'].map((q) => ({
      nom: q,
      nb: String(matrice.filter((m) => m.compte && m.quadrant === q).length),
      couleur: q === 'Faire maintenant' ? GREEN : (q === 'Sécuriser la capacité' ? AMBER : (q === 'Sortir du portefeuille' ? RED : 'rgba(255,255,255,0.6)')),
    }));

    // ---------- bénéfices ----------
    // le Contributeur ne voit que les bénéfices qu'il porte (son périmètre) ; projets sortis en ligne grisée, hors totaux
    const benefBase = actifsPf.filter((p) => s.persona !== 'Contributeur' || dansPerim(p.id));
    const benefSortis = sortisEco.filter((p) => s.persona !== 'Contributeur' || dansPerim(p.id));
    const ligneBenef = (p, sorti) => {
      const b = BENEFICES[p.id];
      const mesure = b.constate !== null;
      const tenu = mesure && b.constate >= b.attendu * 0.9;
      const ecart = mesure ? arrondi2(b.constate - b.attendu) : null;
      return {
        nom: p.nom, indicateur: b.indicateur, owner: b.owner, echeance: EF(b.echeance, echeanceEnYch(b.echeance)),
        sorti: sorti, opacite: sorti ? '0.5' : '1',
        attendu: fmtMEur(b.attendu, 2),
        constate: mesure ? fmtMEur(b.constate, 2) : '—',
        constateCouleur: sorti ? NEUTRE_ECO : (mesure ? (tenu ? GREEN : RED) : 'rgba(255,255,255,0.4)'),
        ecart: mesure ? fmtMEurSigne(ecart) : '—',
        ecartCouleur: sorti ? NEUTRE_ECO : (mesure ? (ecart === 0 ? NEUTRE_ECO : (tenu ? GREEN : RED)) : 'rgba(255,255,255,0.4)'),
        etat: sorti ? EF('Sorti', 'Left') : (mesure ? (tenu ? 'Tenu' : 'Non tenu') : 'À mesurer'),
        etatCouleur: sorti ? NEUTRE_ECO : (mesure ? (tenu ? GREEN : RED) : 'rgba(255,255,255,0.5)'),
        barre: Math.min(100, mesure && b.attendu > 0 ? Math.round((b.constate / b.attendu) * 100) : 0) + '%',
        barreCouleur: sorti ? NEUTRE_ECO : (tenu ? GREEN : RED),
      };
    };
    const benefices = benefBase.map((p) => ligneBenef(p, false)).concat(benefSortis.map((p) => ligneBenef(p, true)));
    // lot chiffres (ye1, d9 partout) : un projet ouvert depuis une demande a sa ligne, sans chiffre (son bénéfice se fixe avec sa fiche
    // projet) ; il n'entre pas dans les totaux, qui restent ceux du référentiel des bénéfices.
    mesCrees.filter((p) => !estSorti(p.id)).forEach((p) => benefices.push({
      nom: p.nom, indicateur: EF('Bénéfice pas encore défini au référentiel\u00a0: il se chiffre avec la fiche projet', 'Benefit not defined in the register yet: it is quantified with the project sheet'),
      owner: bcDe(p.demande).proprietaire ? EF(bcDe(p.demande).proprietaire, enBcYdm(bcDe(p.demande).proprietaire)) : p.owner,
      echeance: bcDe(p.demande).dateMesure ? EF(bcDe(p.demande).dateMesure, echeanceEnYch(bcDe(p.demande).dateMesure)) : EF('échéance à fixer', 'date to set'), sorti: false, opacite: '1', attendu: '—', constate: '—', ecart: '—',
      constateCouleur: 'rgba(255,255,255,0.4)', ecartCouleur: 'rgba(255,255,255,0.4)', etat: EF('À définir', 'To define'), etatCouleur: AMBER,
      barre: '0%', barreCouleur: AMBER,
    }));
    const promis = benefBase.reduce((t, p) => t + BENEFICES[p.id].attendu, 0);
    const mesureTot = benefBase.reduce((t, p) => t + (BENEFICES[p.id].constate || 0), 0);
    const aMesurer = benefBase.filter((p) => BENEFICES[p.id].constate === null).length;
    const nonTenusBase = benefBase.filter((p) => { const b = BENEFICES[p.id]; return b.constate !== null && b.constate < b.attendu * 0.9; }).length;
    // lot chiffres (ye1, passe 3) : la liste montre aussi la ligne d'un projet ouvert depuis une demande, sans montant ; la source compte le référentiel (passe 4 : à zéro, « aucun projet »)
    const perimBenef = s.persona === 'Contributeur'
      ? !benefBase.length ? EF(' · aucun projet du référentiel des bénéfices que vous portez', ' · no project you carry in the benefits baseline') : EF(' · ' + pluriel(benefBase.length, 'le projet du référentiel des bénéfices que vous portez', 'les ' + benefBase.length + ' projets du référentiel des bénéfices que vous portez'), ' · ' + plurielEn(benefBase.length, 'the project you carry in the benefits baseline', 'the ' + benefBase.length + ' projects you carry in the benefits baseline'))
      : EF(' · ' + benefBase.length + ' ' + pluriel(benefBase.length, 'projet actif', 'projets actifs') + ' du référentiel des bénéfices', ' · ' + benefBase.length + ' active ' + plurielEn(benefBase.length, 'project', 'projects') + ' in the benefits baseline');
    const beneficesKpis = [
      { valeur: fmtMEur(promis, 1), libelle: 'bénéfices promis', couleur: '#FFFFFF', filet: CYAN, source: EF('somme des bénéfices annoncés dans les dossiers d\u2019engagement', 'sum of the benefits announced in the commitment files') + perimBenef },
      { valeur: fmtMEur(mesureTot, 2), libelle: 'constatés à ce jour', couleur: CYAN, filet: CYAN, source: 'mesures réalisées par les propriétaires de bénéfice' },
      { valeur: String(aMesurer), libelle: EF(pluriel(aMesurer, 'jamais mesuré', 'jamais mesurés'), 'never measured'), couleur: AMBER, filet: AMBER, source: 'projets dont l\u2019échéance de mesure n\u2019est pas encore atteinte' },
      { valeur: String(nonTenusBase), libelle: EF(pluriel(nonTenusBase, 'promesse non tenue', 'promesses non tenues'), plurielEn(nonTenusBase, 'promise not kept', 'promises not kept')), couleur: RED, filet: RED, source: 'constaté inférieur à 90 % de l\u2019attendu' },
    ];

    // ---------- règles d'alerte ----------
    // chaque compteur applique la règle de l'alerte qu'il annonce : projets actifs, seuil réglé, règle désactivée = 0
    // reste à faire : semaines complètes depuis la dernière réestimation, comparées au seuil réglé
    const semRaf = (id) => Math.floor(semainesDepuisMois(rafDepuis(id)));
    const rafPerime = (id) => semRaf(id) > seuilDe('raf');
    const semRafMax = actifsPf.filter((p) => CRA_PROJETS.indexOf(p.id) !== -1).reduce((m, p) => Math.max(m, semRaf(p.id)), -1);
    // le compteur RAF dépend surtout des données : on dit l'âge de la plus ancienne réestimation, pour que le réglage se comprenne
    const noteRaf = semRafMax < 0 ? null : [' Aujourd’hui, la plus ancienne réestimation des projets suivis en feuille de temps date de ' + semRafMax + ' ' + pluriel(semRafMax, 'semaine', 'semaines') + '.', ' Today, the oldest re-estimate of the projects tracked in timesheets is ' + semRafMax + ' ' + plurielEn(semRafMax, 'week', 'weeks') + ' old.'];
    const declenchees = {
      spi: actifsPf.filter((p) => sousSpi(evmProjet(p).spi)).length,
      cpi: actifsPf.filter((p) => sousCpi(evmProjet(p).cpi)).length,
      charge: listeCharge.filter((c) => c[1] > seuilDe('charge')).length,
      revue: retards,
      raf: actifsPf.filter((p) => CRA_PROJETS.indexOf(p.id) !== -1 && rafPerime(p.id)).length,
    };
    const regles = REGLES_BASE.map((r) => {
      const dec = r.dec || 0;
      const saisie = (s.seuilsSaisie || {})[r.cle];
      const refuse = !!(s.seuilsErreur || {})[r.cle];
      // le texte tapé reste tel quel ; il n'est lu et validé qu'en quittant le champ ou avec Entrée
      const valider = (brut) => {
        if (!droitDe(this.state, 'param')) { refuserYch('param', EF('seuil « ' + r.nom + ' »', 'threshold “' + tr(r.nom) + '”')); return; }
        const lu = lireNombre(brut, r.min, r.max);
        if (lu === null) { this.setState((st) => ({ seuilsErreur: Object.assign({}, st.seuilsErreur, { [r.cle]: true }) })); return; }
        // bornes contrôlées sur la valeur tapée ; on enregistre la valeur arrondie comme elle s'affiche (« 99.5 » % devient 100)
        const v = Number(lu.toFixed(dec));
        const ancien = seuilEtat(this.state, r.cle);
        this.setState((st) => {
          const sa = Object.assign({}, st.seuilsSaisie); delete sa[r.cle];
          const se = Object.assign({}, st.seuilsErreur); delete se[r.cle];
          return { seuils: Object.assign({}, st.seuils, { [r.cle]: v }), seuilsSaisie: sa, seuilsErreur: se };
        });
        if (fmtNombre(v, dec) !== fmtNombre(ancien, dec)) this.tracer('Seuil d\u2019alerte « ' + r.nom + ' » réglé (modifié : ' + fmtNombre(ancien, dec) + ' → ' + fmtNombre(v, dec) + (r.unite ? ' ' + r.unite : '') + ')');
      };
      return {
        nom: r.nom, texte: (r.cle === 'raf' && noteRaf) ? EF(r.texte + noteRaf[0], tr(r.texte) + noteRaf[1]) : r.texte, unite: EF(r.unite, UNITE_EN_YCH[r.unite] !== undefined ? UNITE_EN_YCH[r.unite] : r.unite),
        lecture: !peutParamYch, curseur: peutParamYch ? 'pointer' : 'not-allowed', opacite: peutParamYch ? 1 : 0.6, titreGeste: peutParamYch ? '' : titreReserveYch('param'),
        seuil: saisie !== undefined ? saisie : fmtNombre(seuilDe(r.cle), dec),
        setSeuil: (e) => {
          if (!droitDe(this.state, 'param')) { refuserYch('param', EF('seuil « ' + r.nom + ' »', 'threshold “' + tr(r.nom) + '”')); return; }
          const t = e.target.value; this.setState((st) => ({ seuilsSaisie: Object.assign({}, st.seuilsSaisie, { [r.cle]: t }) }));
        },
        // un champ seulement traversé (rien tapé) ne règle rien
        quitterSeuil: (e) => { if ((this.state.seuilsSaisie || {})[r.cle] !== undefined) valider(e.target.value); },
        toucheSeuil: (e) => { if (e.key === 'Enter' && (this.state.seuilsSaisie || {})[r.cle] !== undefined) valider(e.target.value); },
        erreur: refuse,
        erreurTexte: EF('Valeur refusée : saisissez un nombre entre ' + fmtNombre(r.min, dec) + ' et ' + fmtNombre(r.max, dec) + (r.unite ? ' ' + r.unite : '') + '. Le seuil reste à ' + fmtNombre(seuilDe(r.cle), dec) + '.',
          'Value refused: enter a number between ' + fmtNombre(r.min, dec) + ' and ' + fmtNombre(r.max, dec) + (r.unite ? ' ' + (UNITE_EN_YCH[r.unite] !== undefined ? UNITE_EN_YCH[r.unite] : r.unite) : '') + '. The threshold stays at ' + fmtNombre(seuilDe(r.cle), dec) + '.'),
        bordSeuil: refuse ? AMBER : 'rgba(0,217,255,0.3)',
        actif: regleActive(r.cle),
        fond: regleActive(r.cle) ? 'rgba(0,217,255,0.22)' : 'rgba(255,255,255,0.05)',
        bord: regleActive(r.cle) ? CYAN : 'rgba(255,255,255,0.18)',
        pos: regleActive(r.cle) ? '18px' : '2px',
        pion: regleActive(r.cle) ? CYAN : 'rgba(255,255,255,0.4)',
        basculer: () => {
          if (!droitDe(this.state, 'param')) { refuserYch('param', EF('règle « ' + r.nom + ' »', 'rule “' + tr(r.nom) + '”')); return; }
          this.setState((st) => { const rr = Object.assign({}, st.reglesActives); rr[r.cle] = !regleActive(r.cle); return { reglesActives: rr }; });
        },
        nb: regleActive(r.cle) ? EF(declenchees[r.cle] + ' ' + pluriel(declenchees[r.cle], 'déclenchement', 'déclenchements'), declenchees[r.cle] + ' ' + plurielEn(declenchees[r.cle], 'trigger', 'triggers')) : 'règle désactivée',
        nbCouleur: regleActive(r.cle) ? (declenchees[r.cle] > 0 ? AMBER : GREEN) : 'rgba(255,255,255,0.4)',
      };
    });

    // ---------- ce qui a changé ----------
    const heuresPeriode = CRA_PROJETS.reduce((t, id) => t + joursValides(id), 0);
    const clos = Object.keys(s.clos).filter((k) => s.clos[k]).length;
    const spark = (serie, couleur) => serie.map((v, i) => ({ h: Math.max(8, v) + '%', c: i === serie.length - 1 ? couleur : 'rgba(255,255,255,0.16)' }));
    // décisions prises par la personne connectée : grille du comité, séance du cycle (cyFige, jamais vidé) et engagement d'une demande
    const mesDecisionsYjo = Object.keys(s.decideurs || {}).filter((id) => { const e = s.decideurs[id]; return e && e.nom === moi && !!s.decisions[id] && (!e.decision || e.decision === s.decisions[id]); }).length
      + Object.keys(s.cyFige || {}).filter((k) => !!s.cyFige[k] && s.cyFige[k].par === moi).length
      + Object.keys(s.bc || {}).filter((id) => { const b = s.bc[id] || {}; return !!b.decision && b.decision !== '—' && b.decisionPar === moi; }).length;
    const changements = [
      { quoi: 'projets passés en dérive depuis le 02.09', valeur: '+2', signe: '↗', couleur: RED, barres: spark([20, 20, 35, 35, 55, 80, 100], RED) },
      { quoi: 'de budget engagé en plus', valeur: '+1,2 M€', signe: '↗', couleur: AMBER, barres: spark([46, 52, 55, 61, 70, 78, 100], AMBER) },
      { quoi: 'nouveau risque critique ouvert', valeur: '+1', signe: '↗', couleur: RED, barres: spark([30, 30, 30, 45, 45, 60, 100], RED) },
      { quoi: EF('jours projet validés en feuille de temps', 'project days approved in timesheets'), valeur: fmtNombre(heuresPeriode, 2).replace(/,00$/, '').replace(/(,\d)0$/, '$1') + EF(' j', ' d'), signe: '↗', couleur: CYAN, barres: spark([38, 55, 72, 60, 84, 66, 100], CYAN) },
      { quoi: EF(pluriel(mesDecisionsYjo, 'décision que vous avez enregistrée', 'décisions que vous avez enregistrées'), plurielEn(mesDecisionsYjo, 'decision you recorded', 'decisions you recorded')), valeur: String(mesDecisionsYjo), signe: mesDecisionsYjo ? '↗' : '·', couleur: mesDecisionsYjo ? CYAN : 'rgba(255,255,255,0.45)', barres: spark([8, 8, 8, 8, 8, 8, Math.min(100, 12 + mesDecisionsYjo * 18)], mesDecisionsYjo ? CYAN : 'rgba(255,255,255,0.28)') },
      { quoi: 'risques que vous avez clos', valeur: String(clos), signe: clos ? '↘' : '·', couleur: clos ? GREEN : 'rgba(255,255,255,0.45)', barres: spark([8, 8, 8, 8, 8, 8, Math.min(100, 12 + clos * 22)], clos ? GREEN : 'rgba(255,255,255,0.28)') },
    ];

    // ---------- ma journée ----------
    const actions = [];
    // Séance du cycle : même porte que la station Séance (règle 10c) ; on ne compte que les dossiers prêts et pas encore tranchés.
    const porteYjo = porteSeanceYjo(s);
    const saisinesPretes = porteYjo.prets.filter((x) => !s.cyIssue[x.id]).length;
    const nbRetenusYjo = porteYjo.retenus.length;
    // trancher, arrêter un scénario, engager : réservé au droit « Arbitrer » (règle 8 du plan)
    const arbitreYjo = droitDe(s, 'arbitrer');
    // mentions tournées vers l'avenir : la séance du cycle en cours, « prochain comité » si elle n'est pas fixée
    const seanceProchaineYjo = seanceYjo(s);
    const comiteFrYjo = seanceProchaineYjo ? 'comité du ' + seanceProchaineYjo : 'prochain comité';
    const comiteEnYjo = seanceProchaineYjo ? seanceProchaineYjo + ' committee' : 'next committee';
    const enSeanceFrYjo = seanceProchaineYjo ? 'en séance du ' + seanceProchaineYjo : 'au prochain comité';
    const enSeanceEnYjo = seanceProchaineYjo ? 'in the ' + seanceProchaineYjo + ' session' : 'at the next committee';
    // projets soumis encore à trancher (ni décidés, ni sortis) : même nombre que « restantes » ; l'attente se calcule sur eux seuls
    const restantsYjo = soumis.filter((p) => !s.decisions[p.id] && !estSorti(p.id));
    const attentesYjo = restantsYjo.map((p) => ATTENTE[p.id] || 0);
    const attenteMoyYjo = attentesYjo.length ? Math.round(attentesYjo.reduce((t, v) => t + v, 0) / attentesYjo.length) : 0;
    const attenteMaxYjo = attentesYjo.length ? Math.max.apply(null, attentesYjo) : 0;
    const nbDecidesYjo = soumis.filter((p) => !!s.decisions[p.id] && !estSorti(p.id)).length;
    const nbSortisYjo = soumis.filter((p) => estSorti(p.id)).length;
    const libRestantsYjo = EF(pluriel(restantes, 'projet soumis à trancher au comité', 'projets soumis à trancher au comité'), plurielEn(restantes, 'submitted project to decide at the committee', 'submitted projects to decide at the committee'));
    const sourceRestantsYjo = EF('projets soumis (' + soumis.length + ') − décidés (' + nbDecidesYjo + ') − sortis par scénario (' + nbSortisYjo + ') = ' + restantes, 'submitted projects (' + soumis.length + ') − decided (' + nbDecidesYjo + ') − removed by a scenario (' + nbSortisYjo + ') = ' + restantes);
    // seuils SPI et CPI réglés dans l'Administration (0,90 par défaut)
    const seuilSpiYjo = fmtNombre(seuilDe('spi'), 2), seuilCpiYjo = fmtNombre(seuilDe('cpi'), 2);
    // Destinataires des gestes : un chef de projet reçoit l'alerte à son nom, le PMO et la Direction par leur rôle ; jamais la personne qui agit.
    const versNom = (nom) => (nom === MOI.PMO ? 'PMO' : (CONTRIBUTEURS.some((c) => c.nom === nom) ? 'Contributeur|' + nom : null));
    const nomDuSigle = (abr) => CONTRIBUTEURS.map((c) => c.nom).concat([MOI.PMO]).filter((n) => n.charAt(0) + '. ' + n.split(' ').slice(1).join(' ') === abr)[0] || null;
    const pasMoi = (pour) => { const p = String(pour).split('|'); return !(p[0] === s.persona && (!p[1] || p[1] === moi)); };
    const destFR = (pour) => { const p = String(pour).split('|'); return p[0] === 'PMO' ? 'le PMO' : (p[0] === 'Direction' ? 'la Direction' : (p[1] || (p[0] === 'Demandeur' ? DEMANDEUR_MOI.nom : p[0]))); };
    const destEN = (pour) => { const p = String(pour).split('|'); return p[0] === 'PMO' ? 'the PMO' : (p[0] === 'Direction' ? 'the Executive' : (p[1] ? (EN[p[1]] || p[1]) : (p[0] === 'Demandeur' ? DEMANDEUR_MOI.nom : p[0]))); };
    const listeNoms = (l, et) => { const u = l.filter((v, i, a) => a.indexOf(v) === i); return u.length < 2 ? u.join('') : u.slice(0, -1).join(', ') + et + u[u.length - 1]; };
    const nomEN = (t) => EN[t] || t;
    // chaque action porte une clé stable (cle) : les gestes, la priorité de station et la marque « fait » la lisent, jamais le libellé affiché
    if (s.persona === 'Contributeur') {
      const manquantsDe = (id) => CHAMPS_FICHE.filter((c) => !champOk(id, c.cle)).length;
      const manquants = mesProjets.reduce((t, p) => t + manquantsDe(p.id), 0);
      const contestes = mesProjets.reduce((t, p) => t + nbChallenges(p.id), 0);
      const ficheManquante = mesProjets.filter((p) => manquantsDe(p.id) > 0)[0], ficheContestee = mesProjets.filter((p) => nbChallenges(p.id) > 0)[0];
      const decidesMoi = mesDossiers.filter((x) => x.decision).length;
      const enCoursMoi = mesDossiers.filter((x) => !x.decision).length;
      if (etatCra === 'Brouillon') actions.push({ cle: 'cra', nb: '1', libelle: EF('feuille de temps à soumettre', 'timesheet to submit'), texte: EF('Tant qu’elle n’est pas soumise, le reste à faire de vos projets ne se déduit pas et votre charge réelle reste invisible au comité.', 'Until it is submitted, the remaining work of your projects is not deducted and your actual load stays invisible to the committee.'), couleur: AMBER, cible: 'cra', cta: EF('Ouvrir ma feuille de temps', 'Open my timesheet'), source: EF('statut du mois en cours sur votre feuille de temps', 'status of the current month on your timesheet'), aller: () => this.aller('cra') });
      if (contestes > 0) actions.push({ cle: 'contestes', nb: String(contestes), libelle: EF(pluriel(contestes, 'champ contesté par le PMO', 'champs contestés par le PMO'), plurielEn(contestes, 'field challenged by the PMO', 'fields challenged by the PMO')), texte: EF('Un champ contesté bloque l’instruction du projet : le PMO ne peut pas le porter en comité tant que vous n’avez pas répondu.', 'A challenged field blocks the project assessment: the PMO cannot take it to the committee until you have answered.'), couleur: RED, cible: 'fiche', cta: EF('Répondre au challenge', 'Answer the challenge'), source: EF('challenges ouverts sur les fiches de votre périmètre', 'open challenges on the sheets in your scope'), aller: () => this.aller('fiche', { fiche: ficheContestee.id }) });
      if (manquants > 0) actions.push({ cle: 'manquants', nb: String(manquants), libelle: EF(pluriel(manquants, 'champ manquant sur vos fiches', 'champs manquants sur vos fiches'), plurielEn(manquants, 'missing field on your sheets', 'missing fields on your sheets')), texte: EF('Un champ vide n’est pas un oubli administratif : c’est une décision que le comité ne pourra pas prendre sur votre projet.', 'An empty field is not an administrative oversight: it is a decision the committee will not be able to take on your project.'), couleur: AMBER, cible: 'fiche', cta: EF('Compléter ma fiche', 'Complete my sheet'), source: EF('complétude des fiches dont vous êtes chef de projet', 'completeness of the sheets you manage as project manager'), aller: () => this.aller('fiche', { fiche: ficheManquante.id }) });
      if (enCoursMoi > 0) actions.push({ cle: 'enCoursMoi', nb: String(enCoursMoi), libelle: EF(pluriel(enCoursMoi, 'décision en préparation sur vos projets', 'décisions en préparation sur vos projets'), plurielEn(enCoursMoi, 'decision being prepared on your projects', 'decisions being prepared on your projects')), texte: EF('Un arbitrage se prépare sur un projet que vous portez. Vous pouvez lire le dossier et ses options avant qu’il passe en séance.', 'An arbitration is being prepared on a project you lead. You can read the case and its options before it goes to the session.'), couleur: CYAN, cible: 'registre', cta: EF('Lire le dossier', 'Read the case'), source: EF('dossiers ouverts sur les projets de votre périmètre', 'open cases on the projects in your scope'), aller: () => this.aller('registre') });
      if (decidesMoi > 0) actions.push({ cle: 'decidesMoi', nb: String(decidesMoi), libelle: EF(pluriel(decidesMoi, 'décision prise sur vos projets', 'décisions prises sur vos projets'), plurielEn(decidesMoi, 'decision taken on your projects', 'decisions taken on your projects')), texte: EF('Le comité a tranché. Le motif, les options écartées et les engagements qui vous reviennent sont au dossier.', 'The committee has decided. The reason, the options set aside and the commitments that fall to you are in the case.'), couleur: VIOLET, cible: 'registre', cta: EF('Voir la décision', 'See the decision'), source: EF('dossiers décidés sur les projets de votre périmètre', 'decided cases on the projects in your scope'), aller: () => this.aller('registre') });
      const aLireMoi = sortis.filter((id) => CP_PROJET[id] === identite.nom && !sortieLue(id));
      const nbLireMoi = aLireMoi.length, nomArreteMoi = nomScenarioArb(scenArrete, EF);
      // e2e-146 : l'arrêt se date du jour où il a été décidé (09.09) ; le comité du 18.09 reste la séance à venir
      if (nbLireMoi > 0) actions.push({ cle: 'aLireMoi', nb: String(nbLireMoi), libelle: EF(pluriel(nbLireMoi, 'projet sorti par décision du comité, ajustements appliqués', 'projets sortis par décision du comité, ajustements appliqués'), plurielEn(nbLireMoi, 'project removed by committee decision, adjustments applied', 'projects removed by committee decision, adjustments applied')), texte: EF('Le scénario «\u00a0' + nomArreteMoi + '\u00a0» a été arrêté le ' + JOUR_YE2 + ', à confirmer au comité du 18.09\u00a0: ' + insecYe2(nomsDe(aLireMoi)) + pluriel(nbLireMoi, ' sort', ' sortent') + ' du portefeuille 2026. Le système a déjà gelé le plan de charge (' + F1(etpDe(aLireMoi)) + '\u00a0ETP rendus), ' + pluriel(nbLireMoi, 'clos la fiche', 'clos les fiches') + ', porté le reste à faire à 2027 et rendu le budget non engagé. Rien à décider\u00a0: prenez-en connaissance.', 'The “' + nomArreteMoi + '” scenario was settled on ' + JOUR_YE2 + ', to be confirmed at the committee of 18.09: ' + nomsDe(aLireMoi) + plurielEn(nbLireMoi, ' leaves', ' leave') + ' the 2026 portfolio. The system has already frozen the load plan (' + F1(etpDe(aLireMoi)) + ' FTE released), closed the ' + plurielEn(nbLireMoi, 'sheet', 'sheets') + ', moved the remaining work to 2027 and released the uncommitted budget. Nothing to decide: please acknowledge it.'), couleur: CYAN, cible: 'fiche', cta: EF('Prendre connaissance', 'Acknowledge'), source: EF('projets de votre périmètre sortis par décision de comité, ajustements appliqués, lecture non tracée', 'projects in your scope removed by committee decision, adjustments applied, reading not logged'), aller: () => this.aller('fiche', { fiche: aLireMoi[0] }) });
      if (surcharges > 0) actions.push({ cle: 'surchargeMoi', nb: String(surcharges), libelle: EF(pluriel(surcharges, 'semaine au-delà de votre capacité', 'semaines au-delà de votre capacité'), plurielEn(surcharges, 'week above your capacity', 'weeks above your capacity')), texte: EF('Votre charge projetée dépasse la capacité nette. Signalez-le avant le comité : après, c’est un jalon qui saute.', 'Your projected load exceeds your net capacity. Flag it before the committee: afterwards, a milestone slips.'), couleur: RED, cible: 'charge', cta: EF('Voir ma charge', 'See my load'), source: EF('plan de charge projeté sur votre profil', 'projected load plan on your profile'), aller: () => this.aller('charge') });
    } else if (s.persona === 'Direction') {
      // un comité clos sans arrêt laisse le scénario soumis, non traité : il n'est plus « à arrêter en séance »
      if (arbitreYjo && scenSoumis && !scenArrete && !s.comiteClos) {
        const nbSortiraient = scenSoumis.exclus.length;
        actions.push({ cle: 'scenario', nb: '1', libelle: EF('scénario soumis à arrêter en séance', 'submitted scenario to settle in session'), texte: EF('« ' + nomScenarioArb(scenSoumis, EF) + ' » — charge crête ' + scenSoumis.pct + ' %, ' + nbSortiraient + ' ' + pluriel(nbSortiraient, 'projet sortirait', 'projets sortiraient') + ' du portefeuille 2026. Tant qu’il n’est pas arrêté, rien ne change pour les équipes.', '“' + nomScenarioArb(scenSoumis, EF) + '” — peak load ' + scenSoumis.pct + ' %, ' + nbSortiraient + ' ' + plurielEn(nbSortiraient, 'project would leave', 'projects would leave') + ' the 2026 portfolio. Until it is settled, nothing changes for the teams.'), couleur: CYAN, cible: 'arbitrage', cta: EF('Ouvrir la grille du comité', 'Open the committee grid'), source: EF('scénario soumis par le PMO, non arrêté', 'scenario submitted by the PMO, not settled'), aller: () => this.aller('arbitrage', { etapeComite: 2 }) });
      }
      // la séance ne s'ouvre que porte ouverte ; sinon le geste mène à l'instruction, jamais à la séance
      if (arbitreYjo && saisinesPretes > 0) {
        if (porteYjo.ouverte) actions.push({ cle: 'dossiersDir', nb: String(saisinesPretes), libelle: EF(pluriel(saisinesPretes, 'dossier instruit attend votre arbitrage', 'dossiers instruits attendent votre arbitrage'), plurielEn(saisinesPretes, 'assessed case awaits your decision', 'assessed cases await your decision')), texte: EF('Chacun arrive avec des options chiffrées et une recommandation motivée. Vous tranchez ' + enSeanceFrYjo + ', le motif est tracé.', 'Each one comes with costed options and a reasoned recommendation. You decide ' + enSeanceEnYjo + ', and the reason is logged.'), couleur: CYAN, cible: 'cycle', cta: EF('Ouvrir la séance', 'Open the session'), source: EF('saisines retenues, toutes instruites, du cycle en cours', 'referrals kept and all assessed, current cycle'), aller: () => this.aller('cycle', { cyStation: 'seance' }) });
        else actions.push({ cle: 'dossiersDirInstruction', nb: String(saisinesPretes), libelle: EF(pluriel(saisinesPretes, 'dossier instruit, séance pas encore ouverte', 'dossiers instruits, séance pas encore ouverte'), plurielEn(saisinesPretes, 'assessed case, session not open yet', 'assessed cases, session not open yet')), texte: EF(saisinesPretes + ' ' + pluriel(saisinesPretes, 'dossier instruit', 'dossiers instruits') + ' sur ' + nbRetenusYjo + ' ' + pluriel(nbRetenusYjo, 'retenu', 'retenus') + ' : la séance ouvrira quand tous le seront.', saisinesPretes + ' ' + plurielEn(saisinesPretes, 'case', 'cases') + ' assessed out of ' + nbRetenusYjo + ' kept: the session will open once all of them are.'), couleur: 'rgba(255,255,255,0.7)', cible: 'cycle', cta: EF('Voir l’instruction', 'See the assessment'), source: EF('saisines retenues avec option recommandée et motif écrit', 'kept referrals with a recommended option and a written reason'), aller: () => this.aller('cycle', { cyStation: 'instruire' }) });
      }
      if (beneficesNonTenus > 0) actions.push({ cle: 'promesses', nb: String(beneficesNonTenus), libelle: EF(pluriel(beneficesNonTenus, 'promesse non tenue', 'promesses non tenues'), plurielEn(beneficesNonTenus, 'promise not kept', 'promises not kept')), texte: EF('Un bénéfice annoncé en comité et non constaté à l’échéance. C’est la seule mesure qui juge vos décisions passées.', 'A benefit announced in committee and not observed at its due date. It is the only measure that judges your past decisions.'), couleur: RED, cible: 'benefices', cta: EF('Voir les promesses', 'See the promises'), source: EF('constaté inférieur à 90 % de l’attendu à échéance dépassée', 'observed below 90 % of the expected value, due date passed'), aller: () => this.aller('benefices') });
      // budgetTenu juge le total, le CAPEX et l'OPEX chacun contre son enveloppe
      if (!budgetTenu) actions.push({ cle: 'enveloppe', nb: '1', libelle: EF('enveloppe 2026 non tenue', '2026 envelope not held'), texte: EF('L’enveloppe 2026 n’est pas tenue : le total, le CAPEX ou l’OPEX dépasse l’enveloppe votée au COMEX de décembre.', 'The 2026 envelope is not held: the total, CAPEX or OPEX is above the envelope voted at the December COMEX.'), couleur: AMBER, cible: 'budget', cta: EF('Ouvrir le budget', 'Open the budget'), source: EF('atterrissage projeté contre enveloppe votée, nature par nature', 'projected landing against the voted envelope, item by item'), aller: () => this.aller('budget') });
      if (axesEnDerive > 0) actions.push({ cle: 'axes', nb: String(axesEnDerive), libelle: EF(pluriel(axesEnDerive, 'axe stratégique en dérive', 'axes stratégiques en dérive'), plurielEn(axesEnDerive, 'strategic axis drifting', 'strategic axes drifting')), texte: EF('Un objectif que vous avez fixé n’est plus tenu par le portefeuille tel qu’il est engagé.', 'A goal you set is no longer met by the portfolio as committed.'), couleur: AMBER, cible: 'strategie', cta: EF('Voir la stratégie', 'See the strategy'), source: EF('axes dont la cible n’est plus atteinte', 'axes whose target is no longer met'), aller: () => this.aller('strategie') });
      if (arbitreYjo && restantes > 0) actions.push({ cle: 'aTrancherDir', nb: String(restantes), libelle: libRestantsYjo, texte: EF('En attente depuis ' + attenteMoyYjo + ' ' + pluriel(attenteMoyYjo, 'jour', 'jours') + ' en moyenne. Un sujet qui attend consomme du budget sans produire de valeur.', 'Waiting for ' + attenteMoyYjo + ' ' + plurielEn(attenteMoyYjo, 'day', 'days') + ' on average. An item that waits burns budget without producing value.'), couleur: 'rgba(255,255,255,0.7)', cible: 'arbitrage', cta: EF('Ouvrir la grille', 'Open the grid'), source: sourceRestantsYjo, aller: () => this.aller('arbitrage') });
    } else {
      const nonLus = sortis.filter((id) => !sortieLue(id));
      // le PMO ne se relance pas lui-même : s'il porte un projet sorti, sa propre lecture lui est rappelée à part
      const autresCp = nonLus.map((id) => CP_PROJET[id]).filter((v, i, a) => a.indexOf(v) === i && v !== moi);
      const laMienne = nonLus.some((id) => CP_PROJET[id] === moi);
      const resteLecture = (autresCp.length ? listeNoms(autresCp, EF(' et ', ' and ')) + EF(pluriel(autresCp.length, ' n’a pas encore tracé la sienne', ' n’ont pas encore tracé la leur'), pluriel(autresCp.length, ' has not logged theirs yet', ' have not logged theirs yet')) + (laMienne ? EF(' ; la vôtre', '; yours') : '') : (laMienne ? EF('la vôtre', 'yours') : '')) + (laMienne ? EF(' reste à tracer sur la fiche.', ' is still to log on the sheet.') : '.');
      const nomArretePmo = nomScenarioArb(scenArrete, EF);
      if (nonLus.length > 0) actions.push({ cle: 'sortiesNonLues', nb: String(nonLus.length), libelle: EF(pluriel(nonLus.length, 'sortie de projet dont le chef de projet n’a pas encore pris connaissance', 'sorties de projet dont les chefs de projet n’ont pas encore pris connaissance'), plurielEn(nonLus.length, 'project exit not yet acknowledged by its project manager', 'project exits not yet acknowledged by their project managers')), texte: EF('Le scénario « ' + nomArretePmo + ' » est arrêté et ses ajustements sont appliqués (charge gelée, fiches closes, reste à faire porté à 2027). Reste la lecture : ', 'The “' + nomArretePmo + '” scenario is settled and its adjustments are applied (load frozen, sheets closed, remaining work moved to 2027). Reading remains: ') + resteLecture, couleur: AMBER, cible: 'scenarios', cta: EF('Suivre la prise de connaissance', 'Track the acknowledgements'), source: EF('projets sortis par décision de comité − lectures tracées par les chefs de projet', 'projects removed by committee decision − readings logged by project managers'), aller: () => this.aller('scenarios', { scenario: scenArrete.id }) });
      // porte ouverte : la séance ; porte fermée : finir l'instruction (jamais la séance)
      if (arbitreYjo && saisinesPretes > 0) {
        if (porteYjo.ouverte) actions.push({ cle: 'saisines', nb: String(saisinesPretes), libelle: EF(pluriel(saisinesPretes, 'saisine prête pour la séance', 'saisines prêtes pour la séance'), plurielEn(saisinesPretes, 'referral ready for the session', 'referrals ready for the session')), texte: EF('Instruites, chiffrées et motivées. Les signaux non retenus ne passeront pas la porte du ' + comiteFrYjo + '.', 'Assessed, costed and reasoned. Signals not kept will not pass the gate of the ' + comiteEnYjo + '.'), couleur: CYAN, cible: 'cycle', cta: EF('Ouvrir la séance', 'Open the session'), source: EF('saisines retenues avec recommandation et motif écrits', 'kept referrals with a written recommendation and reason'), aller: () => this.aller('cycle', { cyStation: 'seance' }) });
        else actions.push({ cle: 'saisinesInstruction', nb: String(saisinesPretes), libelle: EF(pluriel(saisinesPretes, 'saisine instruite, instruction à finir', 'saisines instruites, instruction à finir'), plurielEn(saisinesPretes, 'referral assessed, assessment to finish', 'referrals assessed, assessment to finish')), texte: EF(saisinesPretes + ' ' + pluriel(saisinesPretes, 'saisine instruite', 'saisines instruites') + ' sur ' + nbRetenusYjo + ' ' + pluriel(nbRetenusYjo, 'retenue', 'retenues') + ' : la séance ouvrira quand toutes le seront.', saisinesPretes + ' ' + plurielEn(saisinesPretes, 'referral', 'referrals') + ' assessed out of ' + nbRetenusYjo + ' kept: the session will open once all of them are.'), couleur: AMBER, cible: 'cycle', cta: EF('Finir l’instruction', 'Finish the assessment'), source: EF('saisines retenues avec recommandation et motif écrits', 'kept referrals with a written recommendation and reason'), aller: () => this.aller('cycle', { cyStation: 'instruire' }) });
      }
      if (arbitreYjo && restantes > 0) actions.push({ cle: 'aTrancherPmo', nb: String(restantes), libelle: libRestantsYjo, texte: EF('En attente depuis ' + attenteMoyYjo + ' ' + pluriel(attenteMoyYjo, 'jour', 'jours') + ' en moyenne, ' + attenteMaxYjo + ' pour le plus ancien. Un sujet qui attend une décision consomme du budget sans produire de valeur.', 'Waiting for ' + attenteMoyYjo + ' ' + plurielEn(attenteMoyYjo, 'day', 'days') + ' on average, ' + attenteMaxYjo + ' for the oldest. An item waiting for a decision burns budget without producing value.'), couleur: CYAN, cible: 'arbitrage', cta: EF('Ouvrir la grille', 'Open the grid'), source: sourceRestantsYjo, aller: () => this.aller('arbitrage') });
      if (retards > 0) actions.push({ cle: 'risquesRetard', nb: String(retards), libelle: EF(pluriel(retards, 'risque en revue dépassée', 'risques en revue dépassée'), plurielEn(retards, 'risk past its review date', 'risks past their review date')), texte: EF('Une mitigation dont la date est passée n’est plus une mitigation, c’est un problème.', 'A mitigation past its date is no longer a mitigation, it is a problem.'), couleur: RED, cible: 'risques', cta: EF('Voir le registre', 'See the register'), source: EF('risques non clos dont la date de revue est passée', 'open risks whose review date has passed'), aller: () => this.aller('risques') });
      if (surcharges > 0) actions.push({ cle: 'surchargesPmo', nb: String(surcharges), libelle: EF(pluriel(surcharges, 'profil en surcharge', 'profils en surcharge'), plurielEn(surcharges, 'overloaded profile', 'overloaded profiles')), texte: EF('Au-delà de la capacité déclarée sur la semaine du ' + libSem(s.semaine) + ' : un jalon va sauter si rien ne bouge.', 'Above the declared capacity in the week of ' + libSem(s.semaine) + ': a milestone will slip if nothing moves.'), couleur: AMBER, cible: 'charge', cta: EF('Voir la charge', 'See the load'), source: EF('profils dont la charge saisie dépasse la capacité déclarée', 'profiles whose entered load exceeds the declared capacity'), aller: () => this.aller('charge') });
      if (evmAlertes > 0) actions.push({ cle: 'evm', nb: String(evmAlertes), libelle: EF(pluriel(evmAlertes, 'écart SPI ou CPI', 'écarts SPI ou CPI'), plurielEn(evmAlertes, 'SPI or CPI variance', 'SPI or CPI variances')), texte: EF('Sous ' + seuilSpiYjo + ' en SPI ou ' + seuilCpiYjo + ' en CPI, l’écart mérite d’être porté au comité : signalez-le à la Direction avant la séance.', 'Below ' + seuilSpiYjo + ' in SPI or ' + seuilCpiYjo + ' in CPI, the variance deserves to go to the committee: flag it to the Executive before the session.'), couleur: AMBER, cible: 'evm', cta: EF('Voir la valeur acquise', 'See earned value'), source: EF('projets sous ' + seuilSpiYjo + ' en SPI ou sous ' + seuilCpiYjo + ' en CPI, feuilles de temps validées incluses', 'projects below ' + seuilSpiYjo + ' in SPI or below ' + seuilCpiYjo + ' in CPI, approved timesheets included'), aller: () => this.aller('evm') });
      if (aNoter > 0) actions.push({ cle: 'aNoter', nb: String(aNoter), libelle: EF(pluriel(aNoter, 'demande déposée à noter', 'demandes déposées à noter'), plurielEn(aNoter, 'filed request to score', 'filed requests to score')), texte: EF('Recevables et non notées : sans note de valeur et de coût sur la grille du comité, elles n’ont pas de rang au portefeuille et n’entreront pas en séance.', 'Admissible and not scored: without a value and cost score on the committee grid, they have no rank in the portfolio and will not go to the session.'), couleur: CYAN, cible: 'demandes', cta: EF('Noter les demandes', 'Score the requests'), source: EF('demandes recevables sans notation valeur / coût', 'admissible requests without a value / cost score'), aller: () => this.aller('demandes') });
      if (aInstruire > 0) actions.push({ cle: 'aInstruire', nb: String(aInstruire), libelle: EF(pluriel(aInstruire, 'demande à instruire', 'demandes à instruire'), plurielEn(aInstruire, 'request to assess', 'requests to assess')), texte: EF('En attente de cadrage ou de faisabilité : une porte non franchie bloque le pipeline.', 'Awaiting scoping or feasibility: an uncrossed gate blocks the pipeline.'), couleur: 'rgba(255,255,255,0.7)', cible: 'demandes', cta: EF('Ouvrir le pipeline', 'Open the pipeline'), source: EF('demandes positionnées en G1 (cadrage) ou G2 (faisabilité)', 'requests at G1 (scoping) or G2 (feasibility)'), aller: () => this.aller('demandes') });
    }

    // Chaque geste prévient vraiment quelqu'un : une alerte chez chaque destinataire (jamais la personne qui agit) et une ligne de journal.
    // [clé de l'action, [[bouton, journal, journal EN, suite du reçu, suite EN, destinataires]]] ; {qui} = les destinataires.
    // Les mentions tournées vers l'avenir lisent la séance du cycle en cours ; un fait passé garde sa date (arrêt du scénario le 09.09, à confirmer au comité du 18.09).
    // Un destinataire = { pour, fr, en, type, action, cible, extra, demande } ; sans destinataire possible, le bouton n'apparaît pas.
    const nonTenu = (p) => { const b = BENEFICES[p.id]; return b.constate !== null && b.constate < b.attendu * 0.9; };
    const enRetard = RISQUES.filter((r) => r.retard && !s.clos[r.id]);
    const GESTES_JOURNEE = [
      ['sortiesNonLues', [['Relancer les chefs de projet', 'Relance envoyée à {qui} \u2014 ajustements du ' + JOUR_YE2 + ' à lire', 'Follow-up sent to {qui} \u2014 ' + JOUR_YE2 + ' adjustments to read', 'lecture attendue sous 48 h', 'reading expected within 48 h',
        () => sortis.filter((id) => !sortieLue(id) && versNom(CP_PROJET[id])).map((id) => ({ pour: versNom(CP_PROJET[id]), fr: 'Relance\u00a0: prenez connaissance de la sortie de «\u00a0' + projetDe(id).nom + '\u00a0» décidée le ' + JOUR_YE2 + ', à confirmer au comité du 18.09', en: 'Follow-up: read the exit of \u201c' + nomEN(projetDe(id).nom) + '\u201d decided on ' + JOUR_YE2 + ', to be confirmed at the committee of 18.09', type: 'relance', action: 'Prendre connaissance', cible: 'fiche', extra: { fiche: id } }))]]],
      ['cra', [['Soumettre la feuille', '', '', 'la feuille part en validation, sans ouvrir l\u2019écran', '', null]]],
      ['surchargeMoi', [['Signaler ma surcharge', 'Surcharge signalée au PMO', 'Overload flagged to the PMO', 'il la voit dans ses alertes et dans le plan de charge', 'they see it in their alerts and in the load plan',
        () => [{ pour: 'PMO', fr: 'Surcharge signalée par ' + identite.nom + ' : ' + surcharges + ' ' + pluriel(surcharges, 'semaine', 'semaines') + ' au-delà de sa capacité', en: 'Overload flagged by ' + identite.nom + ': ' + surcharges + ' ' + pluriel(surcharges, 'week', 'weeks') + ' above capacity', type: 'risque', action: 'Voir la charge', cible: 'charge' }]]]],
      ['promesses', [['Demander un plan de rattrapage', 'Plan de rattrapage demandé à {qui}', 'Recovery plan requested from {qui}', 'réponse attendue avant le prochain comité', 'answer expected before the next committee',
        () => PROJETS.filter((p) => nonTenu(p) && versNom(CP_PROJET[p.id])).map((p) => ({ pour: versNom(CP_PROJET[p.id]), fr: 'Plan de rattrapage demandé sur « ' + p.nom + ' » : bénéfice non tenu à l\u2019échéance', en: 'Recovery plan requested on \u201c' + nomEN(p.nom) + '\u201d: benefit not delivered at due date', type: 'demande', action: 'Ouvrir la fiche', cible: 'fiche', extra: { fiche: p.id } }))]]],
      ['enveloppe', [['Demander un arbitrage budgétaire', 'Arbitrage budgétaire demandé au PMO \u2014 enveloppe 2026 non tenue', 'Budget arbitration requested from the PMO \u2014 2026 envelope not held', 'demande d\u2019arbitrage transmise au PMO, à inscrire au prochain comité', 'arbitration request sent to the PMO, to put on the next committee agenda',
        () => [{ pour: 'PMO', fr: 'Arbitrage budgétaire demandé par la Direction : enveloppe 2026 non tenue, à inscrire au prochain comité', en: 'Budget arbitration requested by the Executive: 2026 envelope not held, to put on the next committee agenda', type: 'demande', action: 'Ouvrir le budget', cible: 'budget' }]]]],
      ['aTrancherDir', [['Fixer une date limite', 'Date limite posée au ' + comiteFrYjo + ' pour les dossiers en attente \u2014 alerte à {qui}', 'Deadline set at the ' + comiteEnYjo + ' for pending files \u2014 alert to {qui}', 'décision attendue au ' + comiteFrYjo, 'decision expected at the ' + comiteEnYjo,
        () => soumis.filter((p) => !s.decisions[p.id] && !estSorti(p.id) && versNom(CP_PROJET[p.id])).map((p) => ({ pour: versNom(CP_PROJET[p.id]), fr: 'Date limite : décision attendue au ' + comiteFrYjo + ' sur « ' + p.nom + ' », dossier à compléter avant la séance', en: 'Deadline: decision expected at the ' + comiteEnYjo + ' on \u201c' + nomEN(p.nom) + '\u201d, complete the file before the session', type: 'demande', action: 'Ouvrir la fiche', cible: 'fiche', extra: { fiche: p.id } }))]]],
      ['saisines', [['Prévenir la Direction', 'Direction prévenue : saisines prêtes ' + (seanceProchaineYjo ? 'pour la séance du ' + seanceProchaineYjo : 'pour le prochain comité'), 'Executive notified: referrals ready ' + (seanceProchaineYjo ? 'for the ' + seanceProchaineYjo + ' session' : 'for the next committee'), 'la séance reste à ouvrir par la Direction', 'the Executive still opens the session',
        () => [{ pour: 'Direction', fr: saisinesPretes + ' ' + pluriel(saisinesPretes, 'saisine instruite prête', 'saisines instruites prêtes') + (seanceProchaineYjo ? ' pour la séance du ' + seanceProchaineYjo : ' pour le prochain comité'), en: saisinesPretes + ' assessed ' + plurielEn(saisinesPretes, 'referral', 'referrals') + (seanceProchaineYjo ? ' ready for the ' + seanceProchaineYjo + ' session' : ' ready for the next committee'), type: 'demande', action: 'Ouvrir la séance', cible: 'cycle', extra: { cyStation: 'seance' } }]]]],
      ['risquesRetard', [['Relancer les propriétaires', 'Relance envoyée aux propriétaires des risques en revue dépassée : {qui}', 'Follow-up sent to the owners of overdue risks: {qui}', 'réponse attendue sous 48 h', 'answer expected within 48 h',
        () => enRetard.filter((r) => versNom(nomDuSigle(r.owner))).map((r) => ({ pour: versNom(nomDuSigle(r.owner)), fr: 'Relance : la revue du risque « ' + r.nom + ' » est dépassée (échéance ' + r.echeance + ')', en: 'Follow-up: the review of risk \u201c' + nomEN(r.nom) + '\u201d is overdue (due ' + r.echeance + ')', type: 'relance', action: 'Ouvrir le registre', cible: 'risques' }))],
        ['Escalader à la Direction', 'Risques en revue dépassée escaladés à la Direction \u2014 à porter au ' + comiteFrYjo, 'Overdue risks escalated to the Executive \u2014 to bring to the ' + comiteEnYjo, 'inscrit au journal, à porter au comité', 'logged in the journal, to bring to the committee',
        () => [{ pour: 'Direction', fr: 'Escalade du PMO : ' + enRetard.length + ' ' + pluriel(enRetard.length, 'risque', 'risques') + ' en revue dépassée (' + enRetard.map((r) => r.nom).join(', ') + '), à porter au comité', en: 'PMO escalation: ' + enRetard.length + ' overdue ' + pluriel(enRetard.length, 'risk', 'risks') + ' (' + enRetard.map((r) => nomEN(r.nom)).join(', ') + '), to bring to the committee', type: 'risque', action: 'Ouvrir le registre', cible: 'risques' }]]]],
      ['surchargesPmo', [['Signaler à la Direction', 'Surcharges de la semaine signalées à la Direction \u2014 à porter au comité', 'Overloads of the week flagged to the Executive \u2014 to bring to the committee', 'inscrit au journal, à porter au comité', 'logged in the journal, to bring to the committee',
        () => [{ pour: 'Direction', fr: surcharges + ' ' + pluriel(surcharges, 'profil en surcharge', 'profils en surcharge') + ' sur la semaine du ' + libSem(s.semaine) + ', à porter au comité', en: surcharges + ' overloaded ' + pluriel(surcharges, 'profile', 'profiles') + ' in the week of ' + libSem(s.semaine) + ', to bring to the committee', type: 'risque', action: 'Voir la charge', cible: 'charge' }]]]],
      ['evm', [['Signaler à la Direction', 'Écarts SPI/CPI signalés à la Direction \u2014 à porter au comité', 'SPI/CPI variances flagged to the Executive \u2014 to bring to the committee', 'inscrit au journal, à porter au comité', 'logged in the journal, to bring to the committee',
        () => [{ pour: 'Direction', fr: evmAlertes + ' ' + pluriel(evmAlertes, 'projet', 'projets') + ' sous ' + seuilSpiYjo + ' en SPI ou ' + seuilCpiYjo + ' en CPI, à porter au comité', en: evmAlertes + ' ' + plurielEn(evmAlertes, 'project', 'projects') + ' below ' + seuilSpiYjo + ' in SPI or ' + seuilCpiYjo + ' in CPI, to bring to the committee', type: 'risque', action: 'Voir la valeur acquise', cible: 'evm' }]]]],
      ['aInstruire', [['Relancer les demandeurs', 'Relance envoyée aux demandeurs des dossiers non instruits : {qui}', 'Follow-up sent to the requesters of unassessed files: {qui}', 'la porte reste fermée sans instruction', 'the gate stays closed without assessment',
        () => DEM_TOUTES.filter((d) => { const g = gateDe(d); return (g === 1 || g === 2) && etatDe(d) !== 'refusee'; }).map((d) => ({ pour: pourDe(d), fr: 'Relance du PMO : la demande « ' + d.nom + ' » attend ses compléments pour passer la porte G' + gateDe(d), en: 'PMO follow-up: the request \u201c' + nomEN(d.nom) + '\u201d needs details to pass gate G' + gateDe(d), type: 'relance', action: 'Ouvrir la demande', cible: 'demande', demande: d.id }))]]],
    ];
    const STATION_PRIORITE = {
      preparer: ['aInstruire', 'contestes', 'manquants', 'cra'],
      instruire: ['saisines', 'saisinesInstruction', 'dossiersDirInstruction', 'risquesRetard', 'evm'],
      seance: ['aTrancherPmo', 'dossiersDir', 'aTrancherDir'],
      tracer: ['enveloppe', 'surchargesPmo'],
      mesurer: ['promesses', 'axes'],
    };
    const motsStation = STATION_PRIORITE[s.cyStation] || [];
    const prioritaire = (a) => motsStation.indexOf(a.cle) !== -1;
    const actionsVues = actions.filter((a) => autorise(a.cible)).slice().sort((x, y) => (prioritaire(y) ? 1 : 0) - (prioritaire(x) ? 1 : 0)).map((a) => {
      // chacun ses gestes : la marque « fait » vaut pour la personne connectée, pour ce nombre et pour CE geste ; un élément nouveau rouvre le geste
      const cleAction = moi + '|' + a.cle + '|' + a.nb;
      const cleGeste = (gg) => cleAction + '|' + gg[0];
      const gesteFait = (gg) => !!s.actesFaits[cleGeste(gg)];
      let def = GESTES_JOURNEE.filter((g) => g[0] === a.cle)[0];
      const estCra = a.cle === 'cra';
      const empeche = estCra && !craSoumissionPossible ? (blocage || EF('la feuille n\u2019est pas soumettable en l\u2019état', 'the sheet cannot be submitted as it stands')) : '';
      if (empeche) def = null;
      const faitsNoms = def ? def[1].filter(gesteFait).map((gg) => gg[0]) : [];
      const possibles = !def ? [] : def[1].filter((gg) => !gesteFait(gg)).map((gg) => ({ gg: gg, envois: gg[5] ? gg[5]().filter((x) => x.pour && pasMoi(x.pour)) : null })).filter((x) => x.envois === null || x.envois.length > 0);
      // l'action est « faite » quand au moins un geste l'est et qu'il n'en reste aucun à faire
      const fait = faitsNoms.length > 0 && possibles.length === 0;
      const gestes = possibles.map((x, i) => ({
        nom: x.gg[0],
        primaire: i === 0,
        bord: i === 0 ? 'rgba(0,217,255,0.5)' : 'rgba(255,255,255,0.2)',
        fond: i === 0 ? 'rgba(0,217,255,0.12)' : 'transparent',
        faire: (e) => {
          const gg = x.gg, envois = x.envois || [];
          const marquer = () => this.setState((st) => ({ actesFaits: Object.assign({}, st.actesFaits, { [cleGeste(gg)]: true }) }));
          if (e && e.stopPropagation) e.stopPropagation();
          if (gg[1] === '') { if (soumettreCra()) marquer(); return; }
          const quiFR = listeNoms(envois.map((v) => destFR(v.pour)), ' et ');
          const quiEN = listeNoms(envois.map((v) => destEN(v.pour)), ' and ');
          envois.forEach((v) => this.notifier(v.pour, identite.nom, ditEN(v.fr, v.en), v.type, v.demande || null, v.action, this.autorisePour(v.cible, String(v.pour).split('|')[0]) ? v.cible : 'journee', v.extra || null));
          marquer();
          this.tracer(ditEN(gg[1].split('{qui}').join(quiFR), gg[2].split('{qui}').join(quiEN)));
          this.confirmer(gg[0], a.libelle, ditEN(pluriel(envois.length, 'alerte déposée chez ', 'alertes déposées chez ') + quiFR + ' \u00b7 ' + gg[3], pluriel(envois.length, 'alert placed with ', 'alerts placed with ') + quiEN + ' \u00b7 ' + gg[4]));
        },
      }));
      return Object.assign({}, a, {
        empeche: empeche,
        empecheVisible: empeche !== '',
        prioritaire: prioritaire(a),
        marqueStation: prioritaire(a) ? EF('station en cours', 'current station') : '',
        gestes: gestes,
        gestesVisibles: gestes.length > 0,
        fait: fait,
        opacite: fait ? 0.62 : 1,
        traceVisible: faitsNoms.length > 0,
        traceFaite: fait ? EF('fait · inscrit au journal', 'done · logged in the journal') : (faitsNoms.length ? EF(faitsNoms.join(', ') + ' : fait · inscrit au journal', faitsNoms.map(nomEN).join(', ') + ': done · logged in the journal') : ''),
      });
    });

    // le badge « Pilotage du mois » compte exactement les sujets listés ci-dessus
    menu.forEach((g) => g.items.forEach((it) => { if (it.cle === 'pilotage') it.badge = actionsVues.length ? String(actionsVues.length) : ''; }));
    const echeances = [
      { date: '12.09', nom: EF('Revue de risque — reprise de données SAP', 'Risk review — SAP data migration'), couleur: RED },
      { date: '18.09', nom: EF('Comité de direction — 5 arbitrages', 'Executive committee — 5 arbitrations'), couleur: CYAN },
      { date: '24.09', nom: EF('Mitigation attendue — M. Leroy', 'Mitigation due — M. Leroy'), couleur: AMBER },
      { date: '30.09', nom: EF('Jalon recette métier SIRH', 'HRIS business acceptance milestone'), couleur: AMBER },
    ];

    // ---------- palette de commandes ----------
    // la recherche ignore les accents et la casse ; elle lit le titre affiché (français et anglais), la clé interne et quelques mots-clés
    const pq = sansAccent(s.paletteQ);
    const cibles = [];
    Object.keys(titres).forEach((k) => { if (['fiche', 'demande', 'refus'].indexOf(k) === -1) cibles.push({ type: 'écran', nom: titres[k], ecranCible: k, id: null, cles: k + ' ' + (TITRES_GROUPE[groupeDe(k)] || '') + ' ' + (MOTS_PALETTE[k] || '') }); });
    PROJETS.forEach((p) => cibles.push({ type: 'projet', nom: p.nom, ecranCible: 'fiche', id: p.id, cles: p.id }));
    // projets nés d'une demande passée en G4 : trouvés par leur nom et par leur demande d'origine ; ils s'ouvrent comme
    // dans le portefeuille (leur demande d'origine si elle est consultable, sinon un reçu qui le dit)
    projetsCreesTous.forEach((p) => {
      const dOrigineYco = DEM_TOUTES.filter((d) => d.id === p.demande)[0];
      const versDemandeYco = this.demandeAccessible(p.demande);
      cibles.push({ type: 'projet', nom: p.nom, ecranCible: versDemandeYco ? 'demande' : 'fiche', id: null, ouvrirYco: ouvrirCree(p), cles: p.id + ' ' + p.demande + ' ' + (dOrigineYco ? dOrigineYco.nom : '') });
    });
    (autorise('demandes') ? DEM_TOUTES : mesDepots).forEach((d) => cibles.push({ type: 'demande', nom: d.nom, ecranCible: 'demande', id: d.id, cleId: 'demande', cles: d.id }));
    const trouves = cibles.filter((c) => autorise(c.ecranCible)).filter((c) => !pq || sansAccent(c.nom + ' ' + tr(c.nom) + ' ' + c.cles).indexOf(pq) !== -1).slice(0, 8);
    // le résultat choisi aux flèches ; il revient au premier dès que la recherche change
    const selPalette = (s.paletteSel && s.paletteSel.q === s.paletteQ) ? Math.max(0, Math.min(s.paletteSel.i, trouves.length - 1)) : 0;
    const resultats = trouves.map((c, i) => ({
      type: c.type, nom: c.nom,
      typeCouleur: c.type === 'écran' ? CYAN : (c.type === 'projet' ? 'rgba(255,255,255,0.6)' : AMBER),
      fond: i === selPalette ? 'rgba(0,217,255,0.08)' : 'transparent',
      ombre: i === selPalette ? 'inset 3px 0 0 #00D9FF' : 'none',
      aller: () => { this.setState({ paletteOuverte: false, paletteQ: '', paletteSel: null }); if (c.ouvrirYco) { c.ouvrirYco(); return; } this.aller(c.ecranCible, c.id ? (c.cleId === 'demande' ? { demande: c.id } : { fiche: c.id }) : {}); },
    }));

    // ---------- comité guidé ----------
    const etapesComite = [
      { n: 1, nom: 'Préparer', detail: 'pondérations et classement' },
      { n: 2, nom: 'En séance', detail: 'décision projet par projet' },
      { n: 3, nom: 'Compte rendu', detail: 'trace et diffusion' },
    ].map((e) => ({
      num: '0' + e.n, nom: e.nom, detail: e.detail,
      filet: s.etapeComite === e.n ? CYAN : 'transparent',
      couleur: s.etapeComite === e.n ? '#FFFFFF' : (e.n < s.etapeComite ? 'rgba(255,255,255,0.72)' : 'rgba(255,255,255,0.42)'),
      numCouleur: e.n <= s.etapeComite ? CYAN : 'rgba(255,255,255,0.35)',
      // l'onglet « Compte rendu » passe par la même clôture que le bouton (trace et reçu)
      aller: () => { if (e.n === 3) { clore(); return; } this.setState({ etapeComite: e.n }); },
    }));
    const PARTICIPE = { 'Financer': 'Financé', 'Conditionner': 'Conditionné', 'Reporter': 'Reporté' };
    const minutes = soumis.map((p) => ({
      nom: p.nom,
      decision: sortiParScenario(p.id) ? EF('Sorti par décision du scénario', 'Out by scenario decision') : (PARTICIPE[s.decisions[p.id]] || 'Non tranché'),
      couleur: sortiParScenario(p.id) ? 'rgba(255,255,255,0.45)' : (s.decisions[p.id] === 'Financer' ? GREEN : (s.decisions[p.id] === 'Conditionner' ? AMBER : 'rgba(255,255,255,0.6)')),
    }));

    // Bandeau « Étape suivante » (vague 2). Chaque écran propose une ou plusieurs suites, de la plus juste à la plus
    // générale : [texte, bouton, écran visé, rôles (facultatif)]. On retient la première dont l'écran est autorisé ET
    // présent dans le menu visible de la personne (dansMenuYco), sinon un repli, lui aussi pris dans son menu.
    // Import, fiche et demande s'ouvrent depuis une entrée du menu (Premier jour, Portefeuille, demandes) : ils comptent
    // comme présents quand cette entrée l'est. Textes et boutons dans les deux langues.
    const sousEcransYco = { import: ['amorcage'], fiche: ['portefeuille'], demande: ['mesdemandes', 'demandes'] };
    const dansMenuYco = (cle) => autorise(cle) && (
      NAV.concat([{ items: BAS_NAV }]).some((g) => g.items.some((it) => ouvert(it) && (it[0] === cle || (!!GROUPES[it[0]] && membresGroupe(it[0], s.persona).indexOf(cle) !== -1))))
      || (sousEcransYco[cle] || []).some((p) => dansMenuYco(p)));
    const choixSuiteYco = (liste) => (liste || []).filter((x) => (!x[3] || x[3].indexOf(s.persona) !== -1) && x[2] !== ecran && dansMenuYco(x[2]))[0];
    const porteProjetYco = PORTES[4].code;
    const vosDecisionsYco = [EF('Voir les décisions', 'See the decisions'), 'registre'];
    const mesProjetsYco = [EF('Voir mes projets', 'See my projects'), 'portefeuille'];
    // reste-045 (relecture) : l'entrée « séance » du cycle ne vaut que pour qui peut trancher (Direction, ou PMO sous délégation)
    const trancheYe2 = droitDe(s, 'arbitrer') && (s.persona === 'Direction' || (s.persona === 'PMO' && !!s.delegation));
    const SUITES = {
      journee: [
        // reste-045 : sans le droit « Arbitrer », la séance ne s'ouvre pas : le PMO ou la Direction lit le portefeuille, la séance revient à d'autres
        [EF('Le comité du 18 se prépare depuis le portefeuille\u00a0: vous en lisez les états\u00a0; la séance revient aux rôles qui portent le droit «\u00a0' + NOM_DROIT.arbitrer + '\u00a0».', 'The committee on the 18th is prepared from the portfolio: you read its statuses; the session belongs to the roles holding the “' + REFUS_DROIT_EN.arbitrer + '” right.'), EF('Ouvrir le portefeuille', 'Open the portfolio'), 'portefeuille', droitDe(s, 'arbitrer') ? [] : ['PMO', 'Direction']],
        [EF('Le comité du 18 se prépare depuis le portefeuille : vérifiez les états, puis ouvrez la séance.', 'The committee on the 18th is prepared from the portfolio: check the statuses, then open the session.'), EF('Ouvrir le portefeuille', 'Open the portfolio'), 'portefeuille', ['PMO', 'Direction']],
        [EF('Vos projets passent au comité du 18 : vérifiez leur état dans Mes projets.', 'Your projects go before the committee on the 18th: check their status in My projects.')].concat(mesProjetsYco),
      ],
      cycle: [
        [EF('Le mois se conclut en séance : les écarts relevés y deviennent des décisions.', 'The month ends in session: the gaps found there become decisions.'), EF('Ouvrir la séance', 'Open the session'), 'arbitrage', trancheYe2 ? null : []],
        [EF('Vos projets passent au comité du 18 : vérifiez leur état dans Mes projets.', 'Your projects go before the committee on the 18th: check their status in My projects.')].concat(mesProjetsYco, [['Contributeur']]),
        // reste-045 (relecture) : le PMO qui porte « Arbitrer » sans délégation active instruit ; la Direction tranche
        [EF('Vous instruisez le cycle\u00a0: sans délégation active, la Direction tranche en séance. Le registre dit où en est chaque dossier.', 'You assess the cycle: without an active delegation, the Executive decides in session. The register shows where each case stands.'), EF('Voir les décisions', 'See the decisions'), 'registre', (s.persona === 'PMO' && droitDe(s, 'arbitrer') && !s.delegation) ? ['PMO'] : []],
        // reste-045 : un rôle qui consulte sans trancher (sans le droit « Arbitrer ») suit les dossiers au registre
        [EF('Vous consultez le cycle\u00a0: en séance, la décision revient aux rôles qui portent le droit «\u00a0' + NOM_DROIT.arbitrer + '\u00a0». Le registre dit où en est chaque dossier.', 'You are viewing the cycle: in session, the decision belongs to the roles holding the “' + REFUS_DROIT_EN.arbitrer + '” right. The register shows where each case stands.'), EF('Voir les décisions', 'See the decisions'), 'registre'],
      ],
      depot: [[EF('Une fois déposée, la demande suit son instruction : c\u2019est là que vous voyez sa porte et son état.', 'Once filed, the request goes through assessment: that is where you see its gate and status.'), EF('Voir mes demandes', 'See my requests'), 'mesdemandes']],
      mesdemandes: [[EF('Un autre besoin à faire entrer dans le circuit se dépose ici, en quatre champs.', 'Another need to bring into the process is filed here, in four fields.'), EF('Déposer une demande', 'File a request'), 'depot']],
      demande: [
        [EF('Une demande suit son instruction porte après porte : retrouvez les vôtres dans vos demandes.', 'A request is assessed gate by gate: find yours in your requests.'), EF('Voir mes demandes', 'See my requests'), 'mesdemandes', ['Demandeur', 'Contributeur']],
        [EF('La demande avance porte après porte : la liste des demandes montre où chacune en est.', 'The request moves on gate by gate: the request list shows where each one stands.'), s.persona === 'Direction' ? EF('Demandes & engagements', 'Requests & commitments') : EF('Demandes & portes', 'Demands & gates'), 'demandes'],
      ],
      strategie: [[EF('Les leviers retenus doivent être actés : ils deviennent des décisions de comité.', 'The levers you keep must be formally decided: they become committee decisions.'), EF('Ouvrir la séance', 'Open the session'), 'arbitrage']],
      demandes: [[EF('Une demande qui franchit ' + porteProjetYco + ' devient un projet : elle rejoint le portefeuille et le plan de charge.', 'A request that clears ' + porteProjetYco + ' becomes a project: it joins the portfolio and the capacity plan.'), EF('Voir le portefeuille', 'See the portfolio'), 'portefeuille']],
      portefeuille: [
        [EF('Les projets en dérive attendent une décision. Le comité du 18 est à J-9.', 'Projects off track are waiting on a decision. The committee sits in 9 days.'), EF('Préparer le comité', 'Prepare the committee'), 'arbitrage'],
        [EF('Vos projets en dérive attendent une décision : suivez celles qui les concernent.', 'Your projects off track are waiting on a decision: follow the ones that concern them.')].concat(vosDecisionsYco),
      ],
      fiche: [
        [EF('Un écart de délai se traite par un levier : décaler, réduire le périmètre ou renforcer.', 'A schedule gap is closed with a lever: shift it, cut the scope, or add people.'), EF('Voir les leviers', 'See the levers'), 'strategie'],
        [EF('Un écart de délai se traite par une décision : suivez celles de vos projets.', 'A schedule gap is handled by a decision: follow the ones on your projects.')].concat(vosDecisionsYco),
      ],
      route: [[EF('Un décalage se paie en charge : vérifiez le plan avant de l\u2019annoncer.', 'A slip is paid for in capacity: check the plan before you announce it.'), EF('Ouvrir le plan de charge', 'Open the capacity plan'), 'charge']],
      matrice: [[EF('Les projets à sortir ou à sécuriser se testent en scénario avant d\u2019être proposés.', 'Projects to drop or protect are tested as a scenario before being proposed.'), EF('Simuler un scénario', 'Simulate a scenario'), 'scenarios']],
      arbitrage: [[EF('Une fois les décisions prises, le compte rendu se diffuse et les bénéfices se suivent.', 'Once the decisions are made, the minutes go out and the benefits get tracked.'), EF('Suivre les bénéfices', 'Track the benefits'), 'benefices']],
      registre: [[EF('Une décision prise se juge à ses effets : suivez les bénéfices qu\u2019elle engage.', 'A decision is judged by its effects: track the benefits it commits.'), EF('Suivre les bénéfices', 'Track the benefits'), 'benefices']],
      scenarios: [[EF('Un scénario faisable se soumet au comité, avec la liste des projets qui sortent.', 'A feasible scenario goes to the committee with the list of projects being dropped.'), EF('Ouvrir la séance', 'Open the session'), 'arbitrage']],
      charge: [
        [EF('Le plan est une prévision : le consommé réel remonte des feuilles de temps de l\u2019équipe.', 'The plan is a forecast: actuals come up from the team timesheets.'), s.persona === 'PMO' ? EF('Voir les feuilles de temps', 'See the timesheets') : EF('Voir ma feuille de temps', 'See my timesheet'), 'cra'],
        [EF('Les écarts de charge se tranchent en séance : un renfort ou un décalage s\u2019y décide.', 'Capacity gaps are settled in session: extra staff or a slip is decided there.'), EF('Ouvrir la séance', 'Open the session'), 'arbitrage'],
      ],
      risques: [
        [EF('Les mitigations en retard ou non décidées remontent à l\u2019ordre du jour du comité.', 'Overdue or undecided mitigations go straight onto the committee agenda.'), EF('Ouvrir la séance', 'Open the session'), 'arbitrage'],
        [EF('Les mitigations en retard ou non décidées remontent en décision : suivez celles de vos projets.', 'Overdue or undecided mitigations come up for decision: follow the ones on your projects.')].concat(vosDecisionsYco),
      ],
      cra: [
        [EF('Les jours déclarés alimentent le coût réel : l\u2019écart de coût se lit dans la valeur acquise.', 'The days declared feed actual cost: the cost variance shows up in earned value.'), EF('Voir la valeur acquise', 'See earned value'), 'evm'],
        [EF('Vos jours alimentent le coût réel de vos projets : leur avancement se lit dans Mes projets.', 'Your days feed the actual cost of your projects: their progress shows in My projects.')].concat(mesProjetsYco),
      ],
      evm: [[EF('Un projet livré ne prouve rien : le bénéfice se mesure à son échéance.', 'A delivered project proves nothing: the benefit is measured at its due date.'), EF('Voir les bénéfices', 'See the benefits'), 'benefices']],
      benefices: [
        [EF('Une promesse non tenue doit corriger la stratégie, pas seulement le projet.', 'A promise not kept must correct the strategy, not just the project.'), EF('Revoir la stratégie', 'Revisit the strategy'), 'strategie'],
        [EF('Une promesse non tenue se corrige sur le projet : reprenez-le dans Mes projets.', 'A promise not kept is corrected on the project: pick it up again in My projects.')].concat(mesProjetsYco),
      ],
      comex: [[EF('Le mode projection sert la séance : revenez à la grille pour trancher.', 'Projection mode serves the room: go back to the grid to decide.'), EF('Retour à la séance', 'Back to session'), 'arbitrage']],
      import: [[EF('Une fois les projets importés, affectez les ressources dans le plan de charge.', 'Once projects are imported, assign resources in the capacity plan.'), EF('Ouvrir le plan de charge', 'Open the capacity plan'), 'charge']],
      param: [[EF('Les critères et les seuils se règlent avec les engagements qu\u2019ils servent.', 'Criteria and thresholds are set together with the commitments they serve.'), EF('Ouvrir la stratégie', 'Open the strategy'), 'strategie']],
      budget: [[EF('Une nature de coût n\u2019est pas l\u2019autre : ce qui tient l\u2019enveloppe peut charger le compte de résultat.', 'One cost nature is not the other: what fits the envelope can still hit the P&L.'), EF('Revoir la stratégie', 'Revisit the strategy'), 'strategie']],
      retro: [[EF('Une décision se juge à ce qu\u2019elle a produit, pas à la qualité de la séance.', 'A decision is judged on what it produced, not on how good the meeting was.'), EF('Revoir les bénéfices', 'Revisit the benefits'), 'benefices']],
      amorcage: [[EF('Un espace vide se remplit par le haut : le fichier d\u2019abord, les décisions ensuite.', 'An empty space fills from the top: the file first, the decisions after.'), EF('Importer un fichier', 'Import a file'), 'import']],
      mobile: [[EF('Le mobile sert la saisie et l\u2019alerte ; l\u2019arbitrage se joue au bureau, en séance.', 'Mobile carries entry and alerts; arbitration happens at the desk, in session.'), EF('Ouvrir la séance', 'Open the session'), 'arbitrage']],
    };
    const REPLIS = [
      [EF('Votre périmètre s\u2019arrête ici : le portefeuille reste consultable pour situer votre projet.', 'Your scope ends here: the portfolio is still open for you to place your project.'), EF('Voir le portefeuille', 'See the portfolio'), 'portefeuille'],
      [EF('La suite de cet écran sort de votre périmètre : reprenez par les engagements de la DSI.', 'What follows this screen is outside your scope: start again from the IT commitments.'), EF('Ouvrir la stratégie', 'Open the strategy'), 'strategie'],
      [EF('La suite se joue en séance : c\u2019est là que les écarts deviennent des décisions.', 'What comes next happens in session: that is where gaps become decisions.'), EF('Ouvrir la séance', 'Open the session'), 'arbitrage'],
      [EF('Situez les projets les uns par rapport aux autres avant d\u2019aller plus loin.', 'Place the projects against one another before going further.'), EF('Voir la matrice', 'See the matrix'), 'matrice'],
      [EF('Votre feuille de temps du mois reste le geste utile du jour.', 'Your timesheet for the month is still the useful step today.'), EF('Ouvrir ma feuille de temps', 'Open my timesheet'), 'cra'],
      [EF('Le geste utile depuis ce rôle : faire entrer un besoin dans le circuit.', 'The useful step from this role: bring a need into the process.'), EF('Déposer une demande', 'File a request'), 'depot'],
      [EF('Rien d\u2019autre ne vous attend ici.', 'Nothing else is waiting for you here.'), EF('Revenir à ma journée', 'Back to my day'), 'journee'],
    ];
    // dernier recours : la première entrée du menu de la personne
    // e2e-060 : sinon la première entrée ouverte du bas du menu ; sans aucun écran ouvert, aucun (null), jamais le refus lui-même
    const premierEcranYco = menu.length ? cleReelle(menu[0].items[0].cle) : (BAS_NAV.filter(ouvert).map((it) => cleReelle(it[0]))[0] || null);
    const sui = choixSuiteYco(SUITES[ecran]) || choixSuiteYco(REPLIS) || [EF('Rien d\u2019autre ne vous attend ici.', 'Nothing else is waiting for you here.'), EF('Revenir à mon accueil', 'Back to my home'), premierEcranYco];
    const suiteTexte = sui[0], suiteCta = sui[1];
    // e2e-060 : le bouton ne s'affiche que s'il mène à un autre écran ouvert au rôle ; sinon le bandeau garde son seul texte
    const suiteVisibleYe2 = !!sui[2] && sui[2] !== 'refus' && sui[2] !== ecran && autorise(sui[2]);
    const suiteAller = () => { if (suiteVisibleYe2) this.aller(sui[2]); };

    // ---------- visite guidée ----------
    // en-tête « relevé 09.09.2026 · hh:mm » : la date reste fixe, l'heure est celle de l'horloge du journal,
    // lue sans la faire avancer (dernière heure donnée à un geste ; 14:20 avant le premier)
    const releveYco = EF('relevé ', 'as of ') + AUJOURDHUI + ' · ' + this.horodatage(Math.max(0, (this._rangSuivant || 0) - 1)).slice(-5);
    // droit qui manque pour l'écran refusé (avis de l'en-tête)
    const droitRefusYco = this.droitManquant(s.refus) || 'lire';
    const chapCourant = CHAPITRES[s.visChap] || CHAPITRES[0];
    const etapeVis = chapCourant.steps[s.visEtape] || chapCourant.steps[0];
    const dureeVis = (etapeVis && etapeVis.d) || this.dureeEtape();
    const jauge = React.createElement('div', { key: s.visChap + '|' + s.visEtape, style: { height: '100%', width: '100%', background: CYAN, boxShadow: '0 0 12px ' + CYAN, transformOrigin: 'left', animation: 'visite-prog ' + dureeVis + 'ms linear both', animationPlayState: s.visPause ? 'paused' : 'running' } });
    const pastilles = chapCourant.steps.map((_x, i) => ({
      fond: i === s.visEtape ? CYAN : (i < s.visEtape ? 'rgba(0,217,255,0.40)' : 'rgba(255,255,255,0.14)'),
      larg: i === s.visEtape ? '20px' : '8px',
    }));
    const chapitres = CHAPITRES.map((c, i) => ({
      num: '0' + (i + 1), titre: c.titre, sous: c.sous, nb: c.steps.length + ' étapes',
      fond: i === s.visChap ? 'rgba(0,217,255,0.14)' : 'transparent',
      bord: i === s.visChap ? CYAN : 'rgba(255,255,255,0.10)',
      couleur: i === s.visChap ? '#FFFFFF' : 'rgba(255,255,255,0.66)',
      choisir: () => this.lancerVisite(i),
    }));

    // ---------- journal vivant ----------
    // sans le droit « Lire » (le Demandeur), on ne lit que les lignes de ses propres demandes : ni l'audit, ni les lignes sans référence
    const lireJournal = droitDe(s, 'lire');
    const journalSession = lireJournal ? s.journal : s.journal.filter((j) => !!(j.ref && j.ref.demande && this.demandeAccessible(j.ref.demande, s.persona)));
    const journalLisible = lireJournal ? journalSession.concat(AUDIT.map((a) => ({ quand: a.quand, quoi: a.quoi, qui: a.qui, frais: false }))) : journalSession;
    const nbJournalSession = journalSession.length;
    const journalVues = journalLisible.map((j) => ({
      quand: j.quand, quoi: j.quoi, qui: j.qui,
      filet: j.frais ? CYAN : 'rgba(255,255,255,0.10)',
      fond: j.frais ? 'rgba(0,217,255,0.06)' : 'transparent',
      marque: j.frais ? EF('cette session', 'this session') : '',
    }));

    // ---------- alertes & relances ----------
    const notifs = NOTIFS_BASE.map((n) => {
      const faite = !!s.notifsFaites[n.id];
      return {
        quand: n.quand, qui: n.qui, quoi: n.quoi,
        type: n.type, couleur: NOTIF_COULEUR[n.type],
        action: faite ? (n.type === 'relance' ? EF('Relance envoyée', 'Follow-up sent') : EF('Alerte ouverte', 'Alert opened')) : n.action,
        actionCouleur: faite ? GREEN : '#FFFFFF',
        actionBord: faite ? GREEN : 'rgba(255,255,255,0.22)',
        opacite: faite ? 0.6 : 1,
        agir: () => {
          if (faite) return;
          if (n.type === 'relance') {
            // une vraie relance : l'alerte arrive chez la personne relancée, et le journal le dit
            this.notifier((n.pour || 'Contributeur') + '|' + n.qui, identite.nom, n.relance, 'relance', null, 'Ouvrir ma feuille', n.cible, n.extra || null);
            this.tracer(ditEN('Relance envoyée à ' + n.qui + ' — ' + n.quoi, 'Follow-up sent to ' + n.qui + ' — ' + (EN[n.quoi] || n.quoi)));
            this.setState((st) => ({ notifsFaites: Object.assign({}, st.notifsFaites, { [n.id]: true }) }));
            this.confirmer(EF('Relance envoyée', 'Follow-up sent'), n.qui, EF('alerte déposée chez ' + n.qui + ' · inscrite au journal', 'alert placed with ' + n.qui + ' · logged in the journal'));
            return;
          }
          // les autres alertes ouvrent l'écran qu'elles annoncent ; l'alerte est alors marquée ouverte et le volet se ferme
          this.aller(n.cible, n.extra || {});
          this.setState((st) => ({ notifsFaites: Object.assign({}, st.notifsFaites, { [n.id]: true }), notifsOuvert: false }));
        },
      };
    });
    const pourMoi = (n) => n.pour === s.persona && (!n.pourNom || n.pourNom === moi);
    // une alerte « prendre connaissance » s'éteint d'elle-même quand la lecture est tracée sur la fiche
    const notifPerimee = (n) => n.cible === 'fiche' && n.pour !== 'PMO' && !!(n.extra && n.extra.fiche && s.scenApplique[n.extra.fiche] && s.scenApplique[n.extra.fiche].lu);
    const notifsDemVues = (s.notifsDem || []).filter(pourMoi).filter((n) => !notifPerimee(n)).map((n) => {
      const faite = !!s.notifsFaites[n.id];
      return {
        quand: n.quand, qui: n.qui, quoi: n.quoi, type: n.type, couleur: NOTIF_COULEUR[n.type] || CYAN,
        action: n.action, actionCouleur: faite ? GREEN : '#FFFFFF', actionBord: faite ? GREEN : 'rgba(255,255,255,0.22)', opacite: faite ? 0.6 : 1,
        agir: () => { this.setState((st) => ({ notifsFaites: Object.assign({}, st.notifsFaites, { [n.id]: true }), notifsOuvert: false })); this.aller(n.cible || 'demande', Object.assign({}, n.extra || {}, n.demande ? { demande: n.demande } : {})); },
      };
    });
    const notifsDirection = [];
    if (s.persona === 'Direction') {
      const pousseDir = (quoi, type, action, cible, extra) => notifsDirection.push({ quand: EF('ce matin', 'this morning'), qui: 'PMO · ' + MOI.PMO, quoi: quoi, type: type, couleur: NOTIF_COULEUR[type] || CYAN, action: action, actionCouleur: '#FFFFFF', actionBord: 'rgba(255,255,255,0.22)', opacite: 1, agir: () => { this.setState({ notifsOuvert: false }); this.aller(cible, extra || {}); } });
      // trancher, arrêter un scénario, engager : seulement avec le droit « Arbitrer » ; un comité clos sans arrêt n'a plus de scénario « à arrêter »
      if (arbitreYjo && scenSoumis && !scenArrete && !s.comiteClos) { const nbSortDir = scenSoumis.exclus.length; pousseDir(EF('Scénario « ' + nomScenarioArb(scenSoumis, EF) + ' » soumis par ' + scenSoumis.par + ' — à arrêter ' + enSeanceFrYjo + ' : ' + nbSortDir + ' ' + pluriel(nbSortDir, 'projet sortirait', 'projets sortiraient'), 'Scenario \u201c' + nomScenarioArb(scenSoumis, EF) + '\u201d submitted by ' + scenSoumis.par + ' — to settle ' + enSeanceEnYjo + ': ' + nbSortDir + ' ' + plurielEn(nbSortDir, 'project would leave', 'projects would leave')), 'demande', EF('Ouvrir la grille du comité', 'Open the committee grid'), 'arbitrage', { etapeComite: 2 }); }
      // même compte que Ma journée : dossiers prêts et non tranchés ; la séance n'est proposée que porte ouverte (règle 10c)
      const pretsDir = saisinesPretes;
      if (arbitreYjo && pretsDir > 0) {
        if (porteYjo.ouverte) pousseDir(pretsDir + ' ' + EF(pluriel(pretsDir, 'dossier instruit attend', 'dossiers instruits attendent') + ' votre arbitrage ' + enSeanceFrYjo, plurielEn(pretsDir, 'assessed case awaits', 'assessed cases await') + ' your decision ' + enSeanceEnYjo), 'demande', EF('Ouvrir la séance', 'Open the session'), 'cycle', { cyStation: 'seance' });
        else pousseDir(EF(pretsDir + ' ' + pluriel(pretsDir, 'dossier instruit', 'dossiers instruits') + ' sur ' + nbRetenusYjo + ' ' + pluriel(nbRetenusYjo, 'retenu', 'retenus') + ' : la séance ouvrira quand tous le seront', pretsDir + ' ' + plurielEn(pretsDir, 'case', 'cases') + ' assessed out of ' + nbRetenusYjo + ' kept: the session will open once all of them are'), 'demande', EF('Voir l\u2019instruction', 'See the assessment'), 'cycle', { cyStation: 'instruire' });
      }
      // une demande renvoyée attend ses compléments : la décision d'engagement n'est pas encore à prendre (même compte que le menu « Demandes & engagements »)
      if (arbitreYjo) DEM_TOUTES.filter((d) => gateDe(d) === 3 && etatDe(d) !== 'refusee' && etatDe(d) !== 'renvoyee' && !decisionPrise(d.id)).forEach((d) => pousseDir(EF('« ', '“') + d.nom + EF(' » a franchi G3 : la décision d\u2019engagement vous revient', '” crossed G3: the commitment decision is yours'), 'validation', EF('Engager', 'Commit'), 'demande', { demande: d.id }));
      if (beneficesNonTenus > 0) pousseDir(beneficesNonTenus + ' ' + EF(pluriel(beneficesNonTenus, 'promesse faite en comité non tenue', 'promesses faites en comité non tenues') + ' à l\u2019échéance', plurielEn(beneficesNonTenus, 'promise', 'promises') + ' made in committee not kept at due date'), 'risque', EF('Voir les promesses', 'See the promises'), 'benefices');
      if (!budgetTenu) pousseDir(EF('Enveloppe 2026 non tenue : le total, le CAPEX ou l\u2019OPEX dépasse l\u2019enveloppe votée', '2026 envelope not held: the total, CAPEX or OPEX is above the voted envelope'), 'risque', EF('Ouvrir le budget', 'Open the budget'), 'budget');
      if (axesEnDerive > 0) pousseDir(axesEnDerive + ' ' + EF(pluriel(axesEnDerive, 'axe stratégique hors de la cible votée', 'axes stratégiques hors de la cible votée'), plurielEn(axesEnDerive, 'strategic axis off the voted target', 'strategic axes off the voted target')), 'relance', EF('Voir la stratégie', 'See the strategy'), 'strategie');
    }
    const notifsToutes = notifsDemVues.concat((s.persona === 'Demandeur' || s.persona === 'Contributeur') ? [] : (s.persona === 'Direction' ? notifsDirection : notifs));
    const nbNotifs = ((s.persona === 'Demandeur' || s.persona === 'Contributeur') ? 0 : (s.persona === 'Direction' ? notifsDirection.length : NOTIFS_BASE.filter((n) => !s.notifsFaites[n.id]).length)) + (s.notifsDem || []).filter((n) => pourMoi(n) && !notifPerimee(n) && !s.notifsFaites[n.id]).length;

    // ---------- lignes douteuses ----------
    const douteuses = DOUTEUSES.map((d) => {
      const et = s.douteuses[d.id];
      return {
        ligne: d.ligne, projet: d.projet, valeur: d.valeur, propose: d.propose,
        champ: EF(d.champ, (DOUTEUSES_EN_YJO[d.id] || {}).champ || d.champ), probleme: EF(d.probleme, (DOUTEUSES_EN_YJO[d.id] || {}).probleme || d.probleme),
        etat: et === 'corrige' ? EF('Corrigée', 'Corrected') : (et === 'brut' ? EF('Importée telle quelle', 'Imported as is') : EF('À trancher', 'To settle')),
        etatCouleur: et === 'corrige' ? GREEN : (et === 'brut' ? AMBER : 'rgba(255,255,255,0.55)'),
        bordCorrige: et === 'corrige' ? GREEN : 'rgba(255,255,255,0.20)',
        fondCorrige: et === 'corrige' ? 'rgba(16,185,129,0.18)' : 'transparent',
        bordBrut: et === 'brut' ? AMBER : 'rgba(255,255,255,0.20)',
        fondBrut: et === 'brut' ? 'rgba(245,158,11,0.18)' : 'transparent',
        corriger: () => { this.setState((st) => ({ douteuses: Object.assign({}, st.douteuses, { [d.id]: 'corrige' }) })); this.tracer(ditEN('Ligne ' + d.ligne + ' corrigée à l\u2019import : ' + d.champ + ' → ' + d.propose, 'Row ' + d.ligne + ' corrected at import: ' + ((DOUTEUSES_EN_YJO[d.id] || {}).champ || d.champ) + ' → ' + (EN[d.propose] || d.propose))); },
        garder: () => { this.setState((st) => ({ douteuses: Object.assign({}, st.douteuses, { [d.id]: 'brut' }) })); this.tracer(ditEN('Ligne ' + d.ligne + ' importée telle quelle malgré l\u2019alerte : ' + d.champ, 'Row ' + d.ligne + ' imported as is despite the alert: ' + ((DOUTEUSES_EN_YJO[d.id] || {}).champ || d.champ))); },
      };
    });
    const nbTraitees = DOUTEUSES.filter((d) => s.douteuses[d.id]).length;
    const toutesTraitees = nbTraitees === DOUTEUSES.length;
    const nbBrutes = DOUTEUSES.filter((d) => s.douteuses[d.id] === 'brut').length;
    const fiabilite = Math.round(100 - (DOUTEUSES.length - nbTraitees) * 4.5 - nbBrutes * 2);

    // ---------- amorçage ----------
    const gestes = [
      { titre: EF('Partir de votre fichier', 'Start from your file'), texte: EF('Le tableau Excel que le PMO tient déjà à la main. Une dizaine de lignes suffit pour commencer.', 'The Excel sheet the PMO already keeps by hand. About ten rows are enough to start.'), duree: '≈ 15 min', cta: EF('Importer un fichier', 'Import a file'), cible: 'import' },
      { titre: EF('Partir des demandes métier', 'Start from business requests'), texte: EF('Aucun portefeuille formalisé ? On commence par le pipeline : les demandes entrent, les portes filtrent.', 'No formal portfolio? Start with the pipeline: requests come in, gates filter them.'), duree: '≈ 30 min', cta: EF('Ouvrir le pipeline', 'Open the pipeline'), cible: 'demandes' },
      { titre: EF('Reprendre un modèle', 'Use a template'), texte: EF('Le modèle de fichier de l\u2019outil : douze colonnes, dont cinq obligatoires. Vous le remplissez, puis vous l\u2019importez.', 'The tool\u2019s file template: twelve columns, five of them required. You fill it in, then you import it.'), duree: '≈ 5 min', cta: EF('Ouvrir le modèle', 'Open the template'), cible: 'import', extra: { voie: 'modele' } },
    ].map((g) => Object.assign({}, g, droitPremierJour(g.cible, g.cta), { aller: autorise(g.cible) ? (() => this.aller(g.cible, g.extra || {})) : null }));
    // une étape réservée à un droit qu'on n'a pas reste visible, grisée et sans lien
    function droitPremierJour(cible, cta) { const d = DROIT_ECRAN[cible]; return autorise(cible) ? { curseur: 'pointer', opacite: 1, cta: cta } : { curseur: 'default', opacite: 0.5, cta: EF('Droit « ' + NOM_DROIT[d] + ' » requis', 'Requires the \u201c' + (EN[NOM_DROIT[d]] || NOM_DROIT[d]) + '\u201d right') }; }
    // une décision compte d'où qu'elle vienne : grille du comité, séance du cycle ou engagement d'une demande
    // cyFige n'est jamais vidé (ouvrirSuivant vide cyIssue) : le jalon reste fait après l'ouverture du cycle suivant
    const decisionPrisePj = Object.keys(s.decisions).length > 0 || Object.keys(s.cyIssue || {}).length > 0 || Object.keys(s.cyFige || {}).length > 0 || Object.keys(s.bc || {}).some((id) => !!((s.bc[id] || {}).decision) && s.bc[id].decision !== '\u2014');
    const jalonsAmorce = [
      { nom: EF('Portefeuille importé', 'Portfolio imported'), detail: EF(PROJETS.length + ' projets, 2 lignes rejetées', PROJETS.length + ' projects, 2 rows rejected'), fait: !!s.importFait || s.etapeImport === 4, cible: 'import' },
      { nom: EF('Lignes douteuses tranchées', 'Questionable rows settled'), detail: EF(DOUTEUSES.length + ' ' + pluriel(DOUTEUSES.length, 'anomalie détectée', 'anomalies détectées') + ' à l\u2019import', DOUTEUSES.length + ' ' + plurielEn(DOUTEUSES.length, 'anomaly', 'anomalies') + ' detected at import'), fait: toutesTraitees, cible: 'import' },
      { nom: EF('Seuils d\u2019alerte réglés', 'Alert thresholds set'), detail: EF('SPI, CPI, charge, revue de risque', 'SPI, CPI, load, risk review'), fait: Object.keys(s.seuils).length > 0, cible: 'strategie' },
      { nom: EF('Première décision enregistrée', 'First decision recorded'), detail: EF('le premier comité tenu dans l\u2019outil', 'the first committee held in the tool'), fait: decisionPrisePj, cible: 'cycle' },
    ].map((j) => {
      // un jalon réservé à un droit qu'on n'a pas : grisé et expliqué, comme les cartes d'entrée (droitPremierJour)
      const dr = droitPremierJour(j.cible, '');
      const permis = autorise(j.cible);
      return {
        nom: j.nom, detail: j.detail,
        marque: j.fait ? '✓' : '',
        couleur: j.fait ? GREEN : 'rgba(255,255,255,0.30)',
        texte: j.fait ? '#FFFFFF' : 'rgba(255,255,255,0.62)',
        etat: j.fait ? EF('fait', 'done') : EF('à faire', 'to do'),
        curseur: dr.curseur,
        opacite: dr.opacite,
        droitVisible: !permis,
        droitTexte: permis ? '' : dr.cta,
        aller: permis ? (() => this.aller(j.cible)) : null,
      };
    });
    const nbJalonsFaits = jalonsAmorce.filter((j) => j.marque).length;
    // les explications se replient quand tous les jalons sont faits
    const nbFaits = nbJalonsFaits;

    // ---------- mobilité ----------
    // m1 lit la vraie feuille du mois courant d'Aïcha Diallo (même calcul que l'écran Feuille de temps) et le reste à faire SAP
    // de l'écran Charge ; les valeurs écrites dans ECRANS_MOBILE ne servent plus que de repli.
    const fmtJourYjo = (v) => { const r = Math.round(v * 100) / 100; return fmtNombre(r, r % 1 ? 2 : 0).replace(/(,\d)0$/, '$1'); };
    const m1Yjo = (() => {
      const c = contribDe('diallo');
      const mo = MOIS_CRA.filter((m) => m.courant)[0] || MOISO(s.craMois);
      const lids = lignesDe(c);
      let saisis = 0;
      for (let d = 1; d <= mo.n; d++) { if (estOuvre(mo, d) && !ferieDe(mo, d)) saisis += lids.reduce((t, lid) => t + valCraDe(c, mo.id, lid, d), 0); }
      const toutes = CRA_LIGNES.concat(CRA_LIGNES_EXTRA);
      const lignes = lids.filter((lid) => lid !== 'ferie').map((lid) => ({ lid: lid, l: toutes.filter((x) => x.id === lid)[0], v: totalLigneDe(c, mo.id, lid) }))
        .filter((x) => x.l && x.v > 0).sort((a, b) => b.v - a.v).slice(0, 3)
        .map((x) => ({ nom: x.l.nom.split(' \u2014 ')[0], v: fmtJourYjo(x.v) + EF(' j', ' d'), c: x.l.cat === 'Projet' ? CYAN : 'rgba(255,255,255,0.5)' }));
      return {
        entete: EF('Ma feuille · ' + mo.nom.split(' ')[0], 'My timesheet · ' + mo.nomEn.split(' ')[0]),
        valeur: fmtJourYjo(saisis) + EF(' j', ' d'),
        legende: EF('saisis sur ' + joursOuvres(mo) + ' jours ouvrés · ' + mo.nom, 'entered out of ' + joursOuvres(mo) + ' working days · ' + mo.nomEn),
        lignes: lignes,
        pied: EF('reste à faire SAP · ', 'SAP remaining work · ') + fmtJourYjo(rafJours('sap')) + EF(' j réestimés', ' d re-estimated'),
      };
    })();
    const telephones = ECRANS_MOBILE.map((m) => Object.assign({}, m, m.id === 'm1' ? m1Yjo : {})).map((m) => ({
      titre: m.titre, sous: m.sous, entete: m.entete, valeur: m.valeur, legende: m.legende,
      lignes: m.lignes, cta: m.cta, ctaFond: m.ctaFond, ctaTexte: m.ctaTexte, pied: m.pied,
      bord: s.mobileFocus === m.id ? 'rgba(0,217,255,0.55)' : 'rgba(255,255,255,0.14)',
      ombre: s.mobileFocus === m.id ? '0 30px 80px rgba(0,0,0,0.6), 0 0 60px rgba(0,217,255,0.14)' : '0 20px 50px rgba(0,0,0,0.5)',
      choisir: () => this.setState({ mobileFocus: m.id }),
    }));

    // ---------- conflit ----------
    // le conflit n'apparaît qu'à celui qui a saisi : un autre persona n'a pas de « mienne » à garder
    const cf = s.conflit && (!s.conflit.par || s.conflit.par === s.persona) ? s.conflit : null;
    const resoudre = (mode) => () => {
      if (!cf) return;
      const v = cf ? (mode === 'sienne' ? cf.sienne : (mode === 'fusion' ? Math.round((cf.mienne + cf.sienne) / 2) : cf.mienne)) : 0;
      if (!droitDe(this.state, 'saisir')) return;
      const vTxt = fmtNombre(v, v % 1 ? 1 : 0);
      // « votre version » ne vaut que pour le reçu de celui qui résout ; l'autre auteur et le journal lisent le nom de la personne dont la version est gardée
      const libFr = mode === 'sienne' ? 'version ' + deNom(cf.qui) + ' retenue' : (mode === 'fusion' ? 'versions fusionnées à ' + vTxt + ' %' : 'version ' + deNom(identite.nom) + ' conservée à ' + vTxt + ' %');
      const libEn = mode === 'sienne' ? cf.qui + '\u2019s version kept' : (mode === 'fusion' ? 'versions merged at ' + vTxt + '%' : identite.nom + '\u2019s version kept at ' + vTxt + '%');
      const libelle = (mode !== 'sienne' && mode !== 'fusion') ? EF('votre version conservée à ' + vTxt + ' %', 'your version kept at ' + vTxt + '%') : EF(libFr, libEn);
      this.setState((st) => ({ conflit: null, plan: cf.k ? Object.assign({}, st.plan, { [cf.k]: v }) : st.plan }));
      // l'autre auteur est prévenu dans sa cloche (PMO ou contributeur nommé) ; sinon le texte ne promet rien
      const dest = cf.qui === MOI.PMO ? 'PMO' : (CONTRIBUTEURS.some((c) => c.nom === cf.qui) ? 'Contributeur|' + cf.qui : '');
      this.tracer('Conflit d\u2019édition sur ' + cf.ligne + ' · ' + cf.col + ' — ' + libFr + (dest ? ' · ' + cf.qui + ' prévenu' : ''));
      if (dest) this.notifier(dest, identite.nom, EF('Plan de charge, ' + cf.ligne + ' · ' + cf.col + ' : conflit d\u2019édition résolu par ' + identite.nom + ' — ' + libFr, 'Workload plan, ' + tr(cf.ligne) + ' · ' + cf.col + ': editing conflict settled by ' + identite.nom + ' — ' + libEn), 'relance', null, EF('Ouvrir le plan de charge', 'Open the workload plan'), 'charge', { semaine: s.semaine });
      this.confirmer(EF('Conflit résolu', 'Conflict settled'), EF(cf.ligne, tr(cf.ligne)) + ' · ' + cf.col + ' — ' + EF(vTxt + ' %', vTxt + '%'), libelle + (dest ? EF(' · ' + cf.qui + ' est notifié', ' · ' + cf.qui + ' is notified') : EF(' · inscrit au journal', ' · logged')));
    };


    // ---------- blueprint ----------
    const nomProjet = (id) => { const p = PROJETS.filter((x) => x.id === id)[0]; return p ? p.nom : id; };
    // un projet sorti du portefeuille 2026 ne livre plus et n'instruit plus l'enjeu
    const vivants = (ids) => ids.filter((id) => !estSorti(id));
    const etatBp = (b) => (vivants(b.livre).length > 0 ? 'En trajectoire' : (vivants(b.prepare).length > 0 ? 'Instruit, non livré' : 'Non couvert'));
    const couleurBp = { 'En trajectoire': GREEN, 'Instruit, non livré': AMBER, 'Non couvert': RED };
    const blueprint = DIMENSIONS.map((d) => {
      const lignes = BLUEPRINT.filter((b) => b.dim === d).map((b) => {
        const et = etatBp(b);
        const liv = vivants(b.livre), pre = vivants(b.prepare);
        const partis = b.livre.concat(b.prepare).filter((id) => estSorti(id));
        return {
          enjeu: b.enjeu, actuel: b.actuel, cible: b.cible, echeance: EF(b.echeance, echeanceEnYch(b.echeance)), owner: b.owner,
          etat: et, couleur: couleurBp[et],
          projets: liv.length > 0 ? liv.map(nomProjet).join(' · ') : (pre.length > 0 ? EF(pre.map(nomProjet).join(' · ') + ' — instruction seulement', pre.map(nomProjet).join(' · ') + ' — assessment only')
            : (partis.length > 0 ? EF(partis.map(nomProjet).join(' · ') + ' — sorti du portefeuille 2026 : plus aucun projet ne porte cet enjeu', partis.map(nomProjet).join(' · ') + ' — left the 2026 portfolio: no project carries this stake any more') : EF('aucun projet ne porte cet enjeu', 'no project carries this stake'))),
          projetsCouleur: liv.length > 0 ? 'rgba(255,255,255,0.78)' : (pre.length > 0 ? AMBER : RED),
          // enjeu livré : fiche du projet qui le livre ; enjeu instruit : fiche du projet qui l'instruit ; sinon les demandes
          aller: () => (liv.length > 0 ? this.aller('fiche', { fiche: liv[0] }) : (pre.length > 0 ? this.aller('fiche', { fiche: pre[0] }) : this.aller('demandes', {}))),
        };
      });
      const ok = lignes.filter((l) => l.etat === 'En trajectoire').length;
      return { nom: d, lignes: lignes, compte: ok + '/' + lignes.length,
        couleur: ok === lignes.length ? GREEN : (ok > 0 ? AMBER : RED),
        barre: Math.round((ok / Math.max(1, lignes.length)) * 100) + '%' };
    });
    const portes_ = BLUEPRINT.reduce((t, b) => t.concat(b.livre, b.prepare), []);
    // lot chiffres (ye1, d9 partout) : un projet ouvert depuis une demande a sa colonne dans la grille. Aucun enjeu ne le nomme tant que sa
    // fiche projet ne l'y rattache pas (règle de l'import : sans lien, le projet sort du blueprint) : colonne vide, et il compte hors blueprint.
    const creesBpYe1 = projetsCreesTous.filter((p) => !estSorti(p.id));
    const ye1GrilleBp = 'minmax(0,1fr) repeat(' + (PROJETS.length + creesBpYe1.length) + ', 74px) 128px', ye1LargeurBp = (1080 + Math.max(0, creesBpYe1.length - 1) * 82) + 'px';
    const horsBlueprint = actifsPf.filter((p) => portes_.indexOf(p.id) === -1).concat(creesBpYe1.map((p) => Object.assign({}, p, { _cree: true })));
    const budgetHors = horsBlueprint.reduce((t, p) => t + (p._cree ? budgetCreeYch(p) : parseFloat(p.budget.replace(',', '.'))), 0);
    const nonCouverts = BLUEPRINT.filter((b) => etatBp(b) !== 'En trajectoire').length;
    // « non couvert » (aucun projet) et « instruit, non livré » (un projet le prépare) ne disent pas la même chose
    const sansPorteur = BLUEPRINT.filter((b) => etatBp(b) === 'Non couvert');
    const instruits = BLUEPRINT.filter((b) => etatBp(b) === 'Instruit, non livré');
    const nomsInstruits = instruits.map((b) => vivants(b.prepare).map(nomProjet).join(' · ')).join(' ; ');
    const nomsInstruitsEn = instruits.map((b) => vivants(b.prepare).map((id) => tr(nomProjet(id))).join(' · ')).join('; ');
    const texteSansPorteur = 'Un enjeu sans projet n\u2019est pas un enjeu : c\u2019est une intention. Tant que personne ne le porte, l\u2019état cible ne sera pas atteint — et aucun arbitrage de séance ne le rattrapera.';
    const texteInstruits = EF(pluriel(instruits.length, 'Un enjeu est instruit', instruits.length + ' enjeux sont instruits') + ' par ' + nomsInstruits + ' sans être livré : le projet prépare le terrain, il ne produit pas l\u2019état cible. Le comité doit décider qui le livrera, et quand.',
      plurielEn(instruits.length, 'One stake is being assessed', instruits.length + ' stakes are being assessed') + ' by ' + nomsInstruitsEn + ' without being delivered: the project prepares the ground, it does not produce the target state. The committee must decide who will deliver it, and when.');
    const bpTitreV = sansPorteur.length > 0 && instruits.length > 0
      ? EF(nonCouverts + ' enjeux que le portefeuille ne livre pas : ' + sansPorteur.length + ' sans aucun projet, ' + instruits.length + ' ' + pluriel(instruits.length, 'instruit seulement', 'instruits seulement'), nonCouverts + ' stakes the portfolio does not deliver: ' + sansPorteur.length + ' with no project, ' + instruits.length + ' only assessed')
      : (sansPorteur.length > 0
        ? EF(sansPorteur.length + ' ' + pluriel(sansPorteur.length, 'enjeu que le portefeuille ne livre pas', 'enjeux que le portefeuille ne livre pas'), sansPorteur.length + ' ' + plurielEn(sansPorteur.length, 'stake the portfolio does not deliver', 'stakes the portfolio does not deliver'))
        : EF(instruits.length + ' ' + pluriel(instruits.length, 'enjeu instruit, pas encore livré', 'enjeux instruits, pas encore livrés'), instruits.length + ' ' + plurielEn(instruits.length, 'stake assessed, not yet delivered', 'stakes assessed, not yet delivered')));
    const texteSansPorteurV = EF(texteSansPorteur, 'A stake with no project is not a stake: it is an intention. As long as nobody carries it, the target state will not be reached — and no committee arbitration will make up for it.');
    const bpTexteV = sansPorteur.length > 0 ? (instruits.length > 0 ? texteSansPorteurV + ' ' + texteInstruits : texteSansPorteurV) : texteInstruits;
    const bpHorsTitreV = EF(horsBlueprint.length + ' ' + pluriel(horsBlueprint.length, 'projet hors blueprint', 'projets hors blueprint') + ' · ' + fmtMEur(budgetHors, 1), horsBlueprint.length + ' ' + plurielEn(horsBlueprint.length, 'project outside the blueprint', 'projects outside the blueprint') + ' · ' + fmtMEur(budgetHors, 1));

    // détail CAPEX / OPEX : les lignes de coût votées, puis ce qui les ajuste (projets sortis, leviers simulés) jusqu'au réel des cartes
    const totCapexL = capexReel;
    const totOpexL = opexReel;
    const renduNature = (nat) => sortisEco.reduce((t, p) => t + BUDGET[p.id][nat] - partConso(p, nat), 0);
    const effetLeviers = (nat) => gainLevier(nat) + bGain(nat);
    const nomsSortis = sortisEco.map((p) => p.nom).join(' · ');
    // OPEX récurrent reconduit en 2027 : la part d'une ligne portée par un projet sorti (répartie à parts égales entre les projets cités) ne se reconduit pas
    const partActiveLigne = (l) => { const ids = idsLigneEco(l); return ids.length ? ids.filter((id) => !estSorti(id)).length / ids.length : 1; };
    const recurrent = LIGNES_OPEX.filter((l) => l.recurrent).reduce((t, l) => t + l.montant * partActiveLigne(l), 0)
      + LEVIERS_BUDGET.filter((l) => l.recurrent && s.bLeviers && s.bLeviers[l.id] && levierVivant(l)).reduce((t, l) => t + l.opex, 0);
    const pctRecurrent = totOpexL > 0 ? Math.round((recurrent / totOpexL) * 100) : 0;
    const partRecurrentV = EF(pctRecurrent + ' % de l\u2019OPEX 2026', pctRecurrent + '% of 2026 OPEX');
    const ajustements = (nat) => {
      const r = [];
      const rendu = arrondi2(renduNature(nat)), effet = arrondi2(effetLeviers(nat));
      const ouverts = arrondi2(projetsCreesTous.reduce((t, p) => t + montantCreeYch(p[nat]), 0));
      if (ouverts !== 0) r.push({ nom: EF('Projets ouverts depuis une demande', 'Projects opened from a request'), valeur: ouverts, projets: projetsCreesTous.filter((p) => montantCreeYch(p[nat]) !== 0).map((p) => p.nom).join(' · '), regle: EF('budget voté à la porte G4, compté dans le réel', 'budget voted at gate G4, counted in the actuals') });
      if (rendu !== 0) r.push({ nom: EF('Projets sortis du portefeuille 2026', 'Projects that left the 2026 portfolio'), valeur: -rendu, projets: nomsSortis, regle: EF('budget non engagé rendu ; le consommé reste dans le réel', 'uncommitted budget returned; the spend stays in the actuals') });
      if (effet !== 0) r.push({ nom: EF('Effet des leviers simulés', 'Effect of simulated levers'), valeur: effet, projets: EF('Stratégie et Économie', 'Strategy and Economics'), regle: EF('total après leviers = carte ' + nat.toUpperCase() + ' engagé', 'total after levers = committed ' + nat.toUpperCase() + ' card') });
      return r;
    };
    const detailCapex = LIGNES_CAPEX.map((l) => ({
      nom: l.nom, montant: me(l.montant), projets: l.projets, regle: l.regle, duree: EF(l.duree, dureeEnYch(l.duree)),
      part: pctBarre(l.montant, LIGNES_CAPEX.reduce((t, x) => t + x.montant, 0)),
      amorti: me(l.montant / (parseInt(l.duree, 10) || 5)),
      couleurMontant: '#FFFFFF',
    })).concat(ajustements('capex').map((a) => ({
      nom: a.nom, montant: fmtMEurSigne(a.valeur), projets: a.projets, regle: a.regle, duree: '—', part: '—',
      amorti: fmtMEurSigne(a.valeur / ENVELOPPE.amort), couleurMontant: a.valeur < 0 ? GREEN : AMBER,
    })));
    const detailOpex = LIGNES_OPEX.map((l) => ({
      nom: l.nom, montant: me(l.montant), projets: l.projets, regle: l.regle,
      part: pctBarre(l.montant, LIGNES_OPEX.reduce((t, x) => t + x.montant, 0)),
      recurrence: l.recurrent ? 'Récurrent' : 'Non récurrent',
      couleur: l.recurrent ? AMBER : 'rgba(255,255,255,0.55)',
      couleurMontant: '#FFFFFF',
    })).concat(ajustements('opex').map((a) => ({
      nom: a.nom, montant: fmtMEurSigne(a.valeur), projets: a.projets, regle: a.regle, part: '—',
      recurrence: '—', couleur: 'rgba(255,255,255,0.55)', couleurMontant: a.valeur < 0 ? GREEN : AMBER,
    })));

    const COURT = { sap: 'SAP', sirh: 'SIRH', dc: 'Data centre', sdsi: 'Schéma dir.', four: 'Portail', crm: 'CRM', data: 'Socle données', cyber: 'NIS2' };
    const colsBp = PROJETS.map((p) => ({ court: (COURT[p.id] || p.nom) + (estSorti(p.id) ? EF(' (sorti)', ' (left)') : ''), hors: portes_.indexOf(p.id) === -1 })).concat(creesBpYe1.map((p) => ({ court: p.nom.split(' ')[0].length > 9 ? p.nom.split(' ')[0].slice(0, 8) + '.' : p.nom.split(' ')[0], hors: true })));
    const lignesBp = BLUEPRINT.map((b) => ({
      enjeu: b.enjeu, dim: b.dim,
      etat: etatBp(b), couleur: couleurBp[etatBp(b)],
      cases: PROJETS.map((p) => {
        const l = b.livre.indexOf(p.id) !== -1, pr = b.prepare.indexOf(p.id) !== -1, so = estSorti(p.id);
        return {
          fond: l && !so ? CYAN : 'transparent',
          bord: so && (l || pr) ? 'rgba(255,255,255,0.35)' : (l ? CYAN : (pr ? AMBER : 'rgba(255,255,255,0.10)')),
          taille: l ? '13px' : (pr ? '11px' : '5px'),
          titre: so && (l || pr) ? EF(p.nom + ' est sorti du portefeuille 2026', tr(p.nom) + ' left the 2026 portfolio') : (l ? EF(p.nom + ' livre cet enjeu', tr(p.nom) + ' delivers this stake') : (pr ? EF(p.nom + ' instruit cet enjeu sans le livrer', tr(p.nom) + ' assesses this stake without delivering it') : '')),
        };
      }).concat(creesBpYe1.map((p) => ({ fond: 'transparent', bord: 'rgba(255,255,255,0.10)', taille: '5px', titre: EF(p.nom + ' n’est encore rattaché à aucun enjeu', p.nom + ' is not linked to any stake yet') }))),
    }));

    // ---------- point de départ import ----------
    const voie = s.voie || null;
    const voies = [
      { cle: 'modele', titre: EF('Partir du modèle', 'Start from the template'), texte: EF('Douze colonnes, dont cinq obligatoires. Vous le remplissez, vous le déposez.', 'Twelve columns, five of them required. You fill it in, you drop it in.'), duree: EF('modèle CSV prêt', 'CSV template ready') },
      { cle: 'ppm', titre: EF('Reprendre votre PPM', 'Take over your PPM'), texte: EF('Un export de votre outil actuel suffit. La correspondance des champs est déjà écrite.', 'An export from your current tool is enough. The field mapping is already written.'), duree: EF(SOURCES_PPM.length + ' outils couverts', SOURCES_PPM.length + ' tools covered') },
      { cle: 'manuel', titre: EF('Saisir à la main', 'Enter by hand'), texte: EF('Sous quinze projets, remplissez le modèle à la main, ligne par ligne : c\u2019est le même import, sans export à préparer.', 'Under fifteen projects, fill in the template by hand, row by row: the same import, with no export to prepare.'), duree: EF('≈ 3 min par projet', '≈ 3 min per project') },
    ].map((v) => ({
      titre: v.titre, texte: v.texte, duree: v.duree,
      fond: voie === v.cle ? 'rgba(0,217,255,0.10)' : '#100A20',
      bord: voie === v.cle ? CYAN : 'rgba(255,255,255,0.10)',
      choisir: () => this.setState({ voie: voie === v.cle ? null : v.cle }),
    }));
    const colonnes = COLONNES_MODELE.map((c) => ({
      col: c.col, format: c.format, exemple: c.exemple, regle: c.regle, niveau: c.niveau,
      obligatoire: c.obl ? 'obligatoire' : 'optionnelle',
      couleur: c.obl ? CYAN : 'rgba(255,255,255,0.45)',
      filet: c.niveau === 'Socle' ? CYAN : (c.niveau === 'Pilotage' ? AMBER : '#9F7AEA'),
    }));
    const niveaux = NIVEAUX_MODELE.map((nv) => ({
      nom: nv.nom, nb: nv.nb, ouvre: nv.ouvre, duree: nv.duree,
      couleur: nv.nom === 'Socle' ? CYAN : (nv.nom === 'Pilotage' ? AMBER : '#9F7AEA'),
    }));
    const src = SOURCES_PPM.filter((x) => x.nom === (s.srcPPM || 'Microsoft Project'))[0] || SOURCES_PPM[0];
    const sources = SOURCES_PPM.map((x) => ({
      nom: x.nom,
      bord: x.nom === src.nom ? CYAN : 'rgba(255,255,255,0.18)',
      fond: x.nom === src.nom ? 'rgba(0,217,255,0.16)' : '#100A20',
      poids: x.nom === src.nom ? 700 : 500,
      texte: x.nom === src.nom ? '#FFFFFF' : 'rgba(255,255,255,0.72)',
      point: x.nom === src.nom ? CYAN : 'rgba(255,255,255,0.28)',
      pointFond: x.nom === src.nom ? CYAN : 'transparent',
      choisir: () => this.setState({ srcPPM: x.nom }),
    }));
    const correspondances = src.champs.map((c) => ({ de: c[0], vers: c[1] }));
    const etapesPPM = src.etapes.map((e, i2) => ({ num: '0' + (i2 + 1), texte: e }));
    const verifs = src.verifs.map((v, i2) => {
      const k = src.nom + '|' + i2;
      const on = !!(s.verifPPM && s.verifPPM[k]);
      return {
        texte: v, marque: on ? '✓' : '',
        bord: on ? GREEN : 'rgba(255,255,255,0.24)',
        fond: on ? 'rgba(16,185,129,0.20)' : 'transparent',
        couleur: on ? '#FFFFFF' : 'rgba(255,255,255,0.72)',
        basculer: () => this.setState((st) => ({ verifPPM: Object.assign({}, st.verifPPM, { [k]: !(st.verifPPM && st.verifPPM[k]) }) })),
      };
    });
    const nbVerifs = verifs.filter((v) => v.marque).length;
    const pretPPM = nbVerifs === verifs.length;
    // l'export de démonstration livre les données du portefeuille en CSV ; la mise en page PDF ou PowerPoint n'est pas produite
    const telechargerExport = () => {
      const nom = 'PMO-Lab_Comite_18-09-2026.csv';
      try {
        // chiffres lisibles par Excel : virgule décimale, tiret simple, jamais « -0,00 »
        const n2 = (v) => (Math.abs(v) < 0.005 ? 0 : v).toFixed(2).replace('.', ',');
        const en = s.langue === 'en', T = (v) => (en ? tr(String(v)) : String(v)), E = (fr, an) => (en ? an : fr);
        const sec = (titre, entete, lignes) => [titre, entete.join(';')].concat(lignes.map((l) => l.join(';'))).concat(['']);
        const blocs = [];
        const coche = (idx) => contenus[idx] && contenus[idx].actif;
        // lot chiffres (ye1) : les projets ouverts depuis une demande (d9, ceux créés en séance) ont leur ligne, avec leurs chiffres :
        // budget voté en G4, rien de consommé, atterrissage = budget (comme l'écran Économie et le total réel) ; ETP et charge vides tant qu'ils ne sont pas estimés
        const creesCsvYe1 = projetsCreesTous.filter((p) => !estSorti(p.id));
        const chargeCsvYe1 = (p) => (etpCreeYe1(p) > 0 || (p.charge || 0) > 0 ? (p.charge || 0) : '');
        const pfCsvYe1 = creesCsvYe1.map((p) => [T(p.nom), T(p.owner), T(p.phase), T(etatPfYch(p)), n2(budgetCreeYch(p)), n2(0), n2(budgetCreeYch(p)), p.ecart || 0, chargeCsvYe1(p)]);
        const chargeLignesYe1 = creesCsvYe1.map((p) => [T(p.nom), etpCreeYe1(p) > 0 ? n2(etpCreeYe1(p)) : '', chargeCsvYe1(p)]);
        const budgetCsvYe1 = creesCsvYe1.map((p) => [T(p.nom), n2(montantCreeYch(p.capex)), n2(montantCreeYch(p.opex)), n2(0), n2(budgetCreeYch(p)), E('Ouvert depuis une demande (porte G4)', 'Opened from a request (gate G4)')]);
        if (coche(0)) blocs.push(sec(T(contenuDef[0]), [E('Indicateur', 'Indicator'), E('Valeur', 'Value')], comexKpis.map((k) => [T(k.libelle), T(k.valeur)]).concat([[E('Avancement prévu (%)', 'Planned progress (%)'), avPrevu], [E('Avancement réalisé (%)', 'Actual progress (%)'), avReel]])));
        if (coche(1)) blocs.push(sec(T(contenuDef[1]), en ? ['Project', 'Owner', 'Phase', 'Status', 'Budget (M€)', 'Spent (M€)', 'Forecast (M€)', 'Delay (days)', 'Load (%)'] : ['Projet', 'Porteur', 'Phase', 'État', 'Budget (M€)', 'Consommé (M€)', 'Atterrissage (M€)', 'Écart (jours)', 'Charge (%)'],
          actifsPf.map((p) => [T(p.nom), T(p.owner), T(p.phase), T(p.etat), n2(BUDGET[p.id].capex + BUDGET[p.id].opex), n2(consoProjet(p)), n2(atterrissageDe(p)), p.ecart, p.charge]).concat(pfCsvYe1)));
        if (coche(2)) blocs.push(sec(T(contenuDef[2]), [E('Projet soumis', 'Submitted project'), E('Décision', 'Decision')], soumis.map((p) => [T(p.nom), estSorti(p.id) ? E('Sorti du portefeuille 2026', 'Left the 2026 portfolio') : (s.decisions[p.id] ? T(s.decisions[p.id]) : E('À trancher', 'To settle'))])));
        if (coche(3)) blocs.push(sec(T(contenuDef[3]), [E('Projet', 'Project'), E('ETP demandés', 'FTE requested'), E('Charge (%)', 'Load (%)')], actifsPf.map((p) => [T(p.nom), n2(ETP[p.id] || 0), p.charge]).concat(chargeLignesYe1)));
        if (coche(4)) blocs.push(sec(T(contenuDef[4]), [E('Risque', 'Risk'), E('Projet', 'Project'), E('Responsable', 'Owner'), E('Revue', 'Review'), E('Niveau', 'Level')], RISQUES.filter((r) => !s.clos[r.id] && !risqueHorsPf(r)).map((r) => [T(r.nom), T(r.projet), T(r.owner), r.echeance, T(r.niveau)])));
        if (coche(5)) blocs.push(sec(T(contenuDef[5]), [E('Axe ou levier', 'Axis or lever'), E('Cible', 'Target'), E('Constaté', 'Actual'), E('État', 'Status')], axes.map((a) => [T(a.nom), T(a.cible), T(a.reel), T(a.etat)]).concat(leviersVues.filter((l) => l.etat === 'Retenu').map((l) => [T(l.nom), '', T(l.budget), T(l.etat)]))));
        if (coche(6)) {
          blocs.push(sec(E('Économie du portefeuille — budget', 'Portfolio economics — budget'), [E('Projet', 'Project'), 'CAPEX (M€)', 'OPEX (M€)', E('Consommé (M€)', 'Spent (M€)'), E('Atterrissage (M€)', 'Forecast (M€)'), E('Statut', 'Status')],
            actifsPf.map((p) => [T(p.nom), n2(BUDGET[p.id].capex), n2(BUDGET[p.id].opex), n2(consoProjet(p)), n2(atterrissageDe(p)), E('Actif', 'Active')]).concat(budgetCsvYe1)
              .concat(sortisEco.map((p) => [T(p.nom), n2(partConso(p, 'capex')), n2(partConso(p, 'opex')), n2(consoProjet(p)), n2(consoProjet(p)), E('Sorti du portefeuille 2026', 'Left the 2026 portfolio')]))
              .concat([[E('Total réel (leviers simulés compris)', 'Total actuals (simulated levers included)'), n2(capexReel), n2(opexReel), '', n2(attTot), budgetTenu ? E('Enveloppe tenue', 'Envelope holds') : E('Enveloppe non tenue', 'Envelope does not hold')]])));
          blocs.push(sec(E('Économie du portefeuille — valeur acquise', 'Portfolio economics — earned value'), [E('Projet', 'Project'), 'SPI', 'CPI', E('Décision proposée', 'Proposed decision')], evm.map((v) => [T(v.nom), T(v.spi), T(v.cpi), T(v.decision)])));
          blocs.push(sec(E('Économie du portefeuille — bénéfices', 'Portfolio economics — benefits'), [E('Projet', 'Project'), E('Attendu', 'Expected'), E('Constaté', 'Measured'), E('État', 'Status')], benefices.map((b) => [T(b.nom), T(b.attendu), T(b.constate), T(b.etat)])));
        }
        const tete = [E('PMO Lab — relevé du 09.09.2026 14:20 · démonstration, données fictives', 'PMO Lab — snapshot of 09.09.2026 14:20 · demo, fictitious data'), ''];
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([String.fromCharCode(65279) + tete.concat([].concat.apply([], blocs)).join('\n')], { type: 'text/csv;charset=utf-8' }));
        a.download = nom;
        document.body.appendChild(a); a.click(); document.body.removeChild(a);
        this.confirmer(EF('Données téléchargées', 'Data downloaded'), nom, EF(blocs.length + ' ' + pluriel(blocs.length, 'tableau', 'tableaux') + ' des sections cochées, à ouvrir dans Excel · démonstration : la mise en page ' + s.exportFormat + ' n’est pas générée', blocs.length + ' ' + plurielEn(blocs.length, 'table', 'tables') + ' from the ticked sections, to open in Excel · demo: the ' + s.exportFormat + ' layout is not generated'));
      } catch (e) { this.confirmer(EF('Téléchargement indisponible', 'Download unavailable'), nom, EF('l’aperçu bloque les téléchargements', 'the preview blocks downloads')); }
    };
    const envoyerExport = () => this.confirmer(EF('Envoi simulé', 'Simulated sending'), 'PMO-Lab_Comite_18-09-2026', EF('démonstration : aucun message n’est parti', 'demo: no message was sent'));
    const telecharger = () => {
      try {
        const entete = COLONNES_MODELE.map((c) => c.col).join(';');
        const l1 = ['Bascule SAP S/4HANA — vague 1', 'Direction industrielle', 'Cutover', '5,4', '18/11/2026', '3,8', '1,6', '5,5', '9', '3,9', '2,4 · T2 2027', 'Clôturer les comptes en 5 jours'].join(';');
        const l2 = ['Refonte SIRH — paie & temps', 'DRH', 'Recette', '3,1', '20/12/2026', '1,7', '1,4', '3,5', '7', '2,2', '1,1 · T4 2026', 'Une seule chaîne paie et temps'].join(';');
        const csv = '\uFEFF' + [entete, l1, l2].join('\n');
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
        a.download = 'PMO-Lab_modele-portefeuille.csv';
        document.body.appendChild(a); a.click(); document.body.removeChild(a);
        this.confirmer(EF('Modèle téléchargé', 'Template downloaded'), 'PMO-Lab_modele-portefeuille.csv', EF('12 colonnes · 2 lignes d\u2019exemple à remplacer', '12 columns · 2 sample rows to replace'));
      } catch (e) { this.confirmer(EF('Téléchargement indisponible', 'Download unavailable'), EF('copiez les colonnes du tableau ci-dessous', 'copy the columns from the table below'), EF('l\u2019aperçu bloque les téléchargements', 'the preview blocks downloads')); }
    };

    // ---------- logo vivant ----------
    const reporte = (p) => s.decisions[p.id] === 'Reporter' || estSorti(p.id);
    // même compte que le menu et le COMEX : projets actifs du référentiel et projets ouverts depuis une demande
    const actifs = actifsPf.concat(projetsCreesTous);
    const parEtat = { 'Tenu': 0, 'Surveiller': 0, 'Dérive': 0 };
    actifs.forEach((p) => { const e = etatPfYch(p); parEtat[e] = (parEtat[e] || 0) + 1; });
    // Sans le droit « Lire », le logo reste neutre : il ne montre pas l'état du portefeuille.
    const logoNeutre = !droitDe(s, 'lire');
    const poulsYch = PROJETS.concat(projetsCreesTous);
    const pouls = poulsYch.map((p) => ({
      largeur: (100 / poulsYch.length) + '%',
      couleur: (logoNeutre || reporte(p)) ? 'rgba(255,255,255,0.22)' : ETAT_COULEUR[etatPfYch(p)],
      opacite: (logoNeutre || reporte(p)) ? 1 : (etatPfYch(p) === 'Tenu' ? 0.5 : 1),
      titre: logoNeutre ? '' : (p.nom + ' — ' + (estSorti(p.id) ? EF('sorti le ' + JOUR_YE2 + ' — à confirmer au comité du 18.09', 'out on ' + JOUR_YE2 + ' — to be confirmed at the committee of 18.09') : (reporte(p) ? EF('reporté au comité', 'deferred by the committee') : etatPfYch(p)))),
    }));
    const teintePouls = logoNeutre ? 'rgba(255,255,255,0.55)' : (parEtat['Dérive'] > 0 ? RED : (parEtat['Surveiller'] > 0 ? AMBER : GREEN));
    const enAttente = NOTIFS_BASE.filter((n) => !s.notifsFaites[n.id]).length;
    const alertePouls = !logoNeutre && (parEtat['Dérive'] > 0 || enAttente > 0);
    const etatLogo = logoNeutre ? EF('Vos demandes', 'Your requests') : (parEtat['Dérive'] > 0
      ? EF(parEtat['Dérive'] + ' en dérive · ' + actifs.length + ' ' + pluriel(actifs.length, 'projet', 'projets'), parEtat['Dérive'] + ' drifting · ' + actifs.length + ' ' + plurielEn(actifs.length, 'project', 'projects'))
      : (parEtat['Surveiller'] > 0 ? EF(parEtat['Surveiller'] + ' à surveiller · ' + actifs.length + ' ' + pluriel(actifs.length, 'projet', 'projets'), parEtat['Surveiller'] + ' to watch · ' + actifs.length + ' ' + plurielEn(actifs.length, 'project', 'projects'))
        : EF(actifs.length + ' ' + pluriel(actifs.length, 'projet tenu', 'projets tenus'), actifs.length + ' ' + plurielEn(actifs.length, 'project on track', 'projects on track'))));

    // ---------- cadre client ----------
    const cli = s.client || null;
    // le cadre du client (identité, gabarit, méthodologie) engage tout l'outil : réservé au droit Admin, vérifié au moment du clic
    const refusCadre = () => { if (droitDe(this.state, 'param')) return false; this.confirmer(EF('Réservé à l\u2019administration', 'Reserved to administration'), EF('cadre du client', 'client framework'), EF('droit « Admin » requis', '\u201cAdmin\u201d right required')); return true; };
    const clientsEx = CLIENTS_EX.map((c) => ({
      nom: c.nom, mono: c.mono, secteur: c.secteur, accent: c.accent,
      bord: cli && cli.nom === c.nom ? c.accent : 'rgba(255,255,255,0.14)',
      fond: cli && cli.nom === c.nom ? 'rgba(255,255,255,0.05)' : '#100A20',
      choisir: () => { if (refusCadre() || (this.state.client && this.state.client.nom === c.nom)) return; this.setState({ client: c }); this.tracer('Identité client appliquée : ' + c.nom); this.confirmer('Logo appliqué', c.nom, 'visible dans l\u2019interface, les exports et les comptes rendus'); },
    }));
    const retirerClient = () => { if (refusCadre() || !this.state.client) return; this.setState({ client: null }); this.tracer('Identité client retirée'); };
    const identiteFaite = !!cli;
    const portees = [
      { ou: 'Interface', quoi: 'cobranding sous le logo PMO Lab, dans le rail', fait: identiteFaite },
      { ou: 'Export PowerPoint', quoi: 'couverture et pied de chaque diapositive', fait: identiteFaite && !!s.gabarit },
      { ou: 'Compte rendu PDF', quoi: 'en-tête, pied de page, page de garde', fait: identiteFaite },
      { ou: 'Relances par courriel', quoi: 'signature et bandeau', fait: identiteFaite },
    ].map((p) => ({ ou: p.ou, quoi: p.quoi, marque: p.fait ? '✓' : '—', couleur: p.fait ? GREEN : 'rgba(255,255,255,0.35)' }));

    // ---------- gabarit PowerPoint ----------
    const gab = !!s.gabarit;
    const layouts = GABARIT_LAYOUTS.map((l) => ({
      nom: l.nom, usage: l.usage, etat: l.etat,
      couleur: l.etat === 'trouvé' ? GREEN : AMBER,
      bord: l.etat === 'trouvé' ? 'rgba(255,255,255,0.06)' : AMBER,
    }));
    const manquants = GABARIT_LAYOUTS.filter((l) => l.etat === 'absent');
    const chargerGabarit = () => { if (refusCadre() || this.state.gabarit) return; this.setState({ gabarit: true }); this.tracer('Gabarit PowerPoint groupe importé — 2 masques, 6 dispositions'); this.confirmer('Gabarit lu', GABARIT_THEME.masques + ' masques · ' + GABARIT_LAYOUTS.length + ' dispositions', 'les exports partiront désormais au format groupe'); };
    const retirerGabarit = () => { if (refusCadre() || !this.state.gabarit) return; this.setState({ gabarit: false }); this.tracer('Gabarit PowerPoint retiré'); };

    // ---------- méthodologie ----------
    const mFormat = s.methoFormat || 'excel';
    const mf = METHO_FORMATS.filter((x) => x.cle === mFormat)[0] || METHO_FORMATS[0];
    const formatsMetho = METHO_FORMATS.map((x) => ({
      nom: x.nom, ext: x.ext,
      bord: x.cle === mFormat ? CYAN : 'rgba(255,255,255,0.16)',
      fond: x.cle === mFormat ? 'rgba(0,217,255,0.14)' : '#100A20',
      texte: x.cle === mFormat ? '#FFFFFF' : 'rgba(255,255,255,0.7)',
      choisir: () => { if (refusCadre()) return; this.setState({ methoFormat: x.cle }); },
    }));
    const methoLue = !!s.metho;
    const lireMetho = () => { if (refusCadre()) return; this.setState({ metho: mFormat }); this.tracer('Méthodologie client lue depuis un fichier ' + mf.nom + ' — 6 phases, 5 portes, 8 livrables'); this.confirmer('Méthodologie lue', mf.nom + ' · ' + METHO_DETECTE.phases.length + ' phases, ' + METHO_DETECTE.portes.length + ' portes', EF('à relire avant de l\u2019appliquer', 'to review before applying it')); };
    const phasesMetho = METHO_DETECTE.phases.map((p, i) => ({ nom: p, num: '0' + (i + 1) }));
    const portesMetho = METHO_DETECTE.portes.map((p) => ({ nom: p.nom, crit: p.crit + ' critères', instance: p.instance }));
    const comitesMetho = METHO_DETECTE.comites;
    const livrablesMetho = METHO_DETECTE.livrables.map((l) => ({
      nom: l.nom, porte: l.porte,
      statut: l.obligatoire ? 'obligatoire' : 'recommandé',
      couleur: l.obligatoire ? CYAN : 'rgba(255,255,255,0.45)',
    }));
    const migration = METHO_MIGRATION.map((m) => ({
      projet: m.projet, avant: m.avant, apres: m.sur ? m.apres : EF('hors référentiel (reste en phase libre)', 'outside the framework (stays in a free phase)'),
      couleur: m.sur ? '#FFFFFF' : AMBER,
      note: m.sur ? '' : EF('aucune phase équivalente dans le référentiel client : le projet garde ses phases actuelles', 'no matching phase in the client framework: the project keeps its current phases'),
    }));
    const aTrancher = METHO_MIGRATION.filter((m) => !m.sur).length;
    const impacts = [
      { ou: 'Portefeuille et fiche projet', quoi: 'les 6 phases client remplacent Cadrage / Build / Recette / Cutover' },
      { ou: 'Demandes', quoi: EF('les demandes gardent leurs portes G0 → G4\u00a0: les 5 portes J0 → J4 du client et leurs 21 critères ne s’appliquent pas aux demandes', 'requests keep their gates G0 → G4: the client’s 5 gates J0 → J4 and their 21 criteria do not apply to requests') },
      { ou: 'Comité', quoi: '3 instances, chacune avec son rythme, sa tranche de délégation et son quorum' },
      { ou: 'Fiche projet', quoi: '8 livrables attendus, rattachés à leur porte — un livrable manquant bloque le passage' },
      { ou: 'Journal', quoi: 'le changement de référentiel est daté et attribué : les décisions passées restent lues avec l\u2019ancien' },
    ];
    const nbRepris = METHO_MIGRATION.length - aTrancher;
    const compteurReprise = nbRepris + EF(' ' + pluriel(nbRepris, 'projet repris', 'projets repris') + ' automatiquement · ' + aTrancher + ' hors référentiel (reste en phase libre)', ' ' + pluriel(nbRepris, 'project', 'projects') + ' carried over automatically · ' + aTrancher + ' outside the framework (stays in a free phase)');
    const appliquerMetho = () => { if (refusCadre() || this.state.methoAppliquee) return; this.setState({ methoAppliquee: true }); this.tracer('Référentiel client appliqué — 6 phases, 5 portes, 3 instances, 8 livrables'); this.confirmer(EF('Référentiel appliqué', 'Framework applied'), compteurReprise, EF('le changement est daté au journal', 'the change is dated in the journal')); };
    const retirerMetho = () => { if (refusCadre() || !this.state.methoAppliquee) return; this.setState({ methoAppliquee: false, metho: null }); this.tracer(ditEN('Référentiel client retiré — retour aux phases et aux portes de l\u2019outil', 'Client framework removed \u2014 back to the tool\u2019s phases and gates')); this.confirmer(EF('Référentiel retiré', 'Framework removed'), EF('retour aux phases et aux portes de l\u2019outil', 'back to the tool\u2019s phases and gates'), EF('le changement est daté au journal', 'the change is dated in the journal')); };

    // ---------- livrables de la fiche (référentiel client) ----------
    const PORTE_DE_PHASE = { 'Opportunité': 'J0', 'Faisabilité': 'J1', 'Conception': 'J2', 'Réalisation': 'J2', 'Déploiement': 'J3', 'Bilan': 'J4' };
    const FOURNIS = { 'Note de cadrage': true, 'Business case chiffré': true, 'Analyse de risques': true, 'Dossier d\u2019architecture': true, 'Plan de recette': true, 'PV de recette': false, 'Homologation sécurité': false, 'Bilan de bénéfices': false };
    // e2e-059 (ye3) : un projet sans phase équivalente (Schéma directeur, « hors référentiel ») n'a pas de porte J : plus de J1 par défaut.
    const porteFiche = PORTE_DE_PHASE[phaseDe(p0.phase)] || '';
    const rangPorte = ['J0', 'J1', 'J2', 'J3', 'J4'].indexOf(porteFiche);
    const livrablesFiche = METHO_DETECTE.livrables
      .filter((l) => ['J0', 'J1', 'J2', 'J3', 'J4'].indexOf(l.porte) <= rangPorte)
      .map((l) => {
        const ok = !!FOURNIS[l.nom];
        return {
          nom: l.nom, porte: l.porte,
          etat: ok ? 'fourni' : (l.obligatoire ? 'manquant' : 'non requis à ce stade'),
          couleur: ok ? GREEN : (l.obligatoire ? RED : 'rgba(255,255,255,0.42)'),
          marque: ok ? '✓' : (l.obligatoire ? '!' : '—'),
        };
      });
    const bloquants = livrablesFiche.filter((l) => l.etat === 'manquant').length;
    const instanceFiche = instanceDe(parseFloat(p0.budget.replace(',', '.')));

    // ---------- prise en main ----------
    const faitM = s.mFait || {};
    const nbFaites = MISSIONS.filter((m) => faitM[m.id]).length;
    const missions = MISSIONS.map((m, i) => {
      const ok = faitM[m.id];
      const encours = !ok && MISSIONS.slice(0, i).every((x) => faitM[x.id]);
      return {
        num: '0' + (i + 1), titre: m.titre, geste: m.geste, pourquoi: m.pourquoi, regle: m.regle,
        etat: ok ? EF('Fait', 'Done') : (encours ? EF('À faire maintenant', 'To do now') : EF('Ensuite', 'Next')),
        couleur: ok ? GREEN : (encours ? CYAN : 'rgba(255,255,255,0.4)'),
        bord: ok ? 'rgba(16,185,129,0.4)' : (encours ? CYAN : 'rgba(255,255,255,0.10)'),
        fond: ok ? 'rgba(16,185,129,0.06)' : (encours ? 'rgba(0,217,255,0.05)' : '#100A20'),
        marque: ok ? '✓' : ('0' + (i + 1)),
        ouvert: encours || ok,
        aller: () => { this.aller(m.ecran); this.setState({ pemOuvert: false }); },
      };
    });
    const pemFini = nbFaites === MISSIONS.length;

    // ---------- rétrospective des décisions ----------
    const retro = RETRO.map((r) => ({
      date: r.date, sujet: r.sujet, promesse: r.promesse, reel: r.reel, qui: r.qui,
      verdict: r.verdict, couleur: VERDICT_COULEUR[r.verdict],
      ecart: r.ecart,
      ecartCouleur: r.ecart.indexOf('+') === 0 ? GREEN : (r.ecart.indexOf('−') === 0 ? RED : AMBER),
    }));
    const tenues = RETRO.filter((r) => r.verdict === 'Tenue').length;
    const retroKpis = [
      { valeur: tenues + '/' + RETRO.length, libelle: 'décisions tenues', couleur: '#FFFFFF', filet: CYAN, source: 'décisions dont la promesse chiffrée a été constatée à l\u2019échéance' },
      { valeur: Math.round((tenues / RETRO.length) * 100) + ' %', libelle: 'taux de tenue', couleur: tenues / RETRO.length >= 0.6 ? GREEN : AMBER, filet: AMBER, source: 'sur les 5 décisions arrivées à échéance de mesure' },
      { valeur: '−1,33 M€', libelle: 'coût des décisions non tenues', couleur: RED, filet: RED, source: 'somme des écarts négatifs constatés sur les bénéfices promis' },
      { valeur: '6 sem.', libelle: 'décalage causé par un refus', couleur: AMBER, filet: AMBER, source: 'jalon recette SIRH, renfort refusé au comité du 18.06' },
    ];

    // ---------- contestation ----------
    const contest = s.contest;
    const reponses = REPONSES.map((rp) => ({
      nom: rp.nom, detail: rp.detail,
      choisir: () => { this.setState({ contest: rp.cle }); this.tracer('Contestation de la direction commerciale — ' + rp.nom.toLowerCase()); this.confirmer(EF('Contestation traitée', 'Challenge handled'), rp.nom, EF('inscrite au journal · à transmettre à la direction commerciale et au COMEX', 'written to the log · to be passed on to the sales department and the COMEX')); },
    }));
    const reponseChoisie = REPONSES.filter((rp) => rp.cle === contest)[0];

    const etroit = s.larg < 940;

    return {
      budgetKpis, budgetLignes, leviersBudget,
      voirBudget: VIS('budget') && !s.chargement,
      compteurBLeviers: compteurBLeviersV,
      titreBudget: titreBudgetV,
      verdictBudget: verdictBudgetV,
      bordBudget: budgetTenu ? GREEN : RED,
      fondBudget: budgetTenu ? 'rgba(16,185,129,0.08)' : 'rgba(239,68,68,0.08)',
      detailCapex, detailOpex,
      totalCapexL: me(totCapexL), totalOpexL: me(totOpexL),
      amortiAnnuel: me(capexReel / ENVELOPPE.amort),
      recurrent2027: me(recurrent),
      partRecurrent: partRecurrentV,
      alerteRecurrent: 'Cette part se reconduit en 2027 sans nouvelle décision : elle est déjà engagée. Le seul moyen de la réduire est de sortir un service, pas de reporter un projet.',
      colsBp, lignesBp,
      voies, voirModele: voie === 'modele', voirPPM: voie === 'ppm', voirManuel: voie === 'manuel',
      colonnes, niveaux, outilsPPM: sources, correspondances, telecharger,
      partirDuModele: () => this.setState({ voie: 'modele' }),
      etapesPPM, verifs, nomPPM: src.nom, piegePPM: src.piege,
      dureePPM: src.duree, droitsPPM: src.droits,
      compteurVerifs: nbVerifs + ' / ' + verifs.length + EF(' ' + pluriel(nbVerifs, 'vérifié', 'vérifiés'), ' checked'),
      pretPPM,
      libellePPM: pretPPM ? EF('Déposer le fichier exporté', 'Drop the exported file') : EF('Encore ' + (verifs.length - nbVerifs) + ' ' + pluriel(verifs.length - nbVerifs, 'point à vérifier', 'points à vérifier'), (verifs.length - nbVerifs) + ' ' + plurielEn(verifs.length - nbVerifs, 'point', 'points') + ' left to check'),
      fondPPM: pretPPM ? CYAN : 'transparent',
      textePPM: pretPPM ? '#0C0618' : 'rgba(255,255,255,0.55)',
      allerFichier: () => { if (pretPPM) { this.setState({ etapeImport: 1, voie: null }); this.confirmer('Reprise préparée', src.nom + ' · ' + verifs.length + ' points vérifiés', 'déposez maintenant le fichier exporté'); } },
      pouls, etatLogo,
      poulsCouleur: teintePouls,
      poulsLueur: '0 0 6px ' + teintePouls + ', 0 0 16px ' + (alertePouls ? teintePouls : 'rgba(0,217,255,0.5)'),
      poulsAnim: alertePouls ? 'app-pulse 2.4s ease-in-out infinite' : 'none',
      lueurLogo: '0 0 18px ' + (alertePouls ? 'rgba(239,68,68,0.55)' : 'rgba(0,217,255,0.8)'),
      allerAccueil: () => this.aller(autorise('journee') ? 'journee' : (ACCUEIL_PERSONA[s.persona] || 'journee')),
      clientsEx, retirerClient, portees, identiteFaite, sansClient: !cli,
      livrablesFiche, referentielOn: methoOn,
      porteFiche: porteFiche ? porteFiche + ' — ' + (METHO_DETECTE.portes[rangPorte] ? METHO_DETECTE.portes[rangPorte].nom.split(' — ')[1] : '') : EF('hors référentiel — garde ses phases', 'outside the framework — keeps its phases'),
      titreLivrables: bloquants > 0 ? (bloquants + ' ' + EF(pluriel(bloquants, 'livrable obligatoire manquant', 'livrables obligatoires manquants'), plurielEn(bloquants, 'required deliverable missing', 'required deliverables missing'))) : EF('Tous les livrables obligatoires sont fournis', 'All required deliverables are provided'),
      couleurLivrables: bloquants > 0 ? RED : GREEN,
      texteLivrables: bloquants > 0
        ? 'Le passage de porte est bloqué tant qu\u2019ils ne sont pas déposés. C\u2019est votre référentiel qui l\u2019exige, pas l\u2019outil.'
        : 'Le projet peut être présenté à sa porte suivante.',
      instanceFicheNom: instanceFiche ? instanceFiche.nom : '',
      instanceFicheDetail: instanceFiche ? (instanceFiche.rythme + ' · ' + instanceFiche.tranche + ' · quorum : ' + instanceFiche.quorum) : '',
      bordGabaritExport: gab ? GREEN : AMBER,
      fondGabaritExport: gab ? 'rgba(16,185,129,0.08)' : 'rgba(245,158,11,0.07)',
      titreGabaritExport: gab
        ? ('Gabarit ' + (cli ? cli.nom : 'du groupe') + ' — 2 masques, 6 dispositions')
        : 'Aucun gabarit client importé',
      texteGabaritExport: gab
        ? 'Le fichier partira sur vos masques, vos polices et vos couleurs. Les graphiques passent en image, faute de disposition dédiée dans le gabarit.'
        : 'L\u2019export utilisera le gabarit PMO Lab. Pour qu\u2019il parte au format groupe et n\u2019ait pas à être remis en forme, importez le modèle depuis l\u2019écran Import.',
      clientNom: cli ? cli.nom : '', clientMono: cli ? cli.mono : '', clientAccent: cli ? cli.accent : CYAN,
      layouts, chargerGabarit, retirerGabarit, gabaritLu: gab, gabaritAbsent: !gab,
      gabaritPolices: GABARIT_THEME.polices, gabaritCouleurs: GABARIT_THEME.couleurs.map((c) => ({ c: c })),
      gabaritFormat: GABARIT_THEME.format, gabaritMasques: GABARIT_THEME.masques + ' masques · ' + GABARIT_LAYOUTS.length + ' dispositions',
      gabaritManque: manquants.length > 0,
      gabaritManqueTexte: manquants.length > 0 ? ('Aucune disposition « ' + manquants[0].nom + ' » dans le gabarit : les graphiques partiront en image sur une disposition « Titre et contenu ». Signalez-le à la direction de la communication, ou acceptez ce repli.') : '',
      formatsMetho, methoLit: mf.lit, methoFiabilite: mf.fiabilite, methoCouleur: mf.couleur, methoSuite: mf.suite,
      lireMetho, methoLue, methoAbsente: !methoLue,
      phasesMetho, portesMetho, comitesMetho, livrablesMetho, migration, impacts, appliquerMetho,
      retirerMetho, compteurReprise, cadreVisible: droitDe(s, 'param'), cadreMasque: !droitDe(s, 'param'),
      methoAppliquee: !!s.methoAppliquee, methoNonAppliquee: !s.methoAppliquee,
      missions, pemOuvert: !!s.pemOuvert, pemFini, pemEnCours: !pemFini,
      pemCompte: nbFaites + ' / ' + MISSIONS.length,
      pemJauge: Math.round((nbFaites / MISSIONS.length) * 100) + '%',
      pemCouleur: pemFini ? GREEN : CYAN,
      ouvrirPem: () => { this.pauseSiVisite(); this.setState((st) => ({ pemOuvert: !st.pemOuvert, journalOuvert: false, notifsOuvert: false })); },
      fermerPem: () => this.setState({ pemOuvert: false }),
      visLecon: LECONS[s.visChap] || '',
      blueprint,
      bpCompte: EF(BLUEPRINT.length + ' enjeux · ' + (BLUEPRINT.length - nonCouverts) + ' en trajectoire', BLUEPRINT.length + ' stakes · ' + (BLUEPRINT.length - nonCouverts) + ' on track'),
      bpAlerte: nonCouverts > 0,
      bpTitre: bpTitreV,
      bpTexte: bpTexteV,
      horsBlueprint: horsBlueprint.map((p) => (p._cree ? { nom: p.nom + EF(' · ouvert depuis une demande, à rattacher à un enjeu avec sa fiche projet', ' · opened from a request, to link to a stake with its project sheet'), budget: EF(mEurFrYe1(budgetCreeYch(p), 1), fmtMEur(budgetCreeYch(p), 1)), owner: p.owner, ouvrir: ouvrirCree(p) } : { nom: p.nom, budget: p.budget, owner: p.owner, ouvrir: () => this.aller('fiche', { fiche: p.id }) })),
      bpHors: horsBlueprint.length > 0,
      bpHorsTitre: bpHorsTitreV,
      bpHorsTexte: 'Ces projets ne rapprochent d\u2019aucun état cible. Ce n\u2019est pas interdit — mais cela doit être un choix assumé en comité, pas un oubli de cadrage.',
      retro, retroKpis, voirRetro: VIS('retro') && !s.chargement,
      contesteQui: CONTESTE.qui, contesteQuand: CONTESTE.quand, contesteQuoi: CONTESTE.quoi,
      reponses, contestOuvert: !contest, contestTraite: !!contest,
      contestSuite: reponseChoisie ? reponseChoisie.suite : '',
      visActive: s.visActive, visPause: !!s.visPause, visLecture: s.visActive && !s.visPause,
      visTexte: etapeVis ? etapeVis.t : '', visChapTitre: chapCourant.titre, visChapSous: chapCourant.sous,
      // téléphone : la barre de visite passe en une colonne et ne prend pas plus de 35 % de la hauteur
      visGrille: etroit ? 'minmax(0,1fr)' : 'minmax(180px,215px) minmax(0,1fr) auto', visEcart: etroit ? '10px' : '22px', visMarge: etroit ? '12px 14px' : '16px 22px 15px',
      visHauteurMax: etroit ? '35vh' : 'none', visDefile: etroit ? 'auto' : 'visible', visRetrait: etroit ? '35vh' : '104px',
      choixBas: etroit ? 'calc(35vh + 10px)' : '118px', choixHauteur: etroit ? 'calc(65vh - 30px)' : '70vh',
      visCompte: (s.visEtape + 1) + ' / ' + chapCourant.steps.length,
      visNum: '0' + (s.visChap + 1), jauge, pastilles, chapitres,
      visChoix: s.visChoix,
      libellePause: s.visPause ? EF('Reprendre', 'Resume') : EF('Pause', 'Pause'),
      basculerPause: () => this.basculerPause(),
      etapeSuivante: () => { clearTimeout(this._tv); this.setState({ visPause: true }); this.suivante(); },
      etapePrecedente: () => { clearTimeout(this._tv); this.setState({ visPause: true }); this.precedente(); },
      lancerVisite: () => this.lancerVisite(0),
      quitterVisite: () => this.quitterVisite(),
      ouvrirChoix: () => { clearTimeout(this._tv); this.setState({ visPause: true, visChoix: true }); },
      fermerChoix: () => this.setState({ visChoix: false }),
      pauseSiVisite: () => this.pauseSiVisite(),
      stopClic: (e) => { if (e && e.stopPropagation) e.stopPropagation(); },

      journalVues, nbJournal: String(nbJournalSession),
      journalOuvert: s.journalOuvert, journalVide: journalVues.length === 0,
      compteurJournal: nbJournalSession + EF(pluriel(nbJournalSession, ' geste tracé', ' gestes tracés') + ' pendant cette session', pluriel(nbJournalSession, ' action', ' actions') + ' logged during this session'),
      ouvrirJournal: () => this.setState({ journalOuvert: true, notifsOuvert: false }),
      fermerJournal: () => this.setState({ journalOuvert: false }),
      notifs: notifsToutes, notifsOuvert: s.notifsOuvert,
      aucuneAlerte: notifsToutes.length === 0,
      nbNotifs: nbNotifs ? String(nbNotifs) : '',
      notifBord: nbNotifs > 0 ? 'rgba(245,158,11,0.6)' : 'rgba(255,255,255,0.16)',
      ouvrirNotifs: () => this.setState({ notifsOuvert: true, journalOuvert: false }),
      fermerNotifs: () => this.setState({ notifsOuvert: false }),

      recu: s.recu, recuVisible: !!s.recu,
      recuTitre: s.recu ? s.recu.titre : '', recuDetail: s.recu ? s.recu.detail : '', recuPied: s.recu ? s.recu.pied : '',
      fermerRecu: () => this.setState({ recu: null }),
      ycoRecuCouleur: (s.recu && s.recu.ton === 'refus') ? '#F59E0B' : '#10B981', ycoRecuFond: (s.recu && s.recu.ton === 'refus') ? '#1E1608' : '#0F1A18', ycoRecuOmbre: (s.recu && s.recu.ton === 'refus') ? 'rgba(245,158,11,0.16)' : 'rgba(16,185,129,0.16)', ycoRecuMarque: (s.recu && s.recu.ton === 'refus') ? '!' : '✓', ycoReleve: releveYco,

      douteuses, nbDouteuses: String(DOUTEUSES.length),
      compteurDouteuses: nbTraitees + ' / ' + DOUTEUSES.length + EF(' ' + pluriel(nbTraitees, 'tranchée', 'tranchées'), ' settled'),
      toutesTraitees, resteDouteuses: !toutesTraitees,
      libelleImport: toutesTraitees ? EF('Importer les ' + PROJETS.length + ' lignes', 'Import the ' + PROJETS.length + ' rows') : EF((DOUTEUSES.length - nbTraitees) > 1 ? 'Tranchez les ' + (DOUTEUSES.length - nbTraitees) + ' lignes douteuses' : 'Tranchez la ligne douteuse', (DOUTEUSES.length - nbTraitees) > 1 ? 'Settle the ' + (DOUTEUSES.length - nbTraitees) + ' questionable rows' : 'Settle the questionable row'),
      fondImport: toutesTraitees ? CYAN : 'transparent',
      texteImport: toutesTraitees ? '#0C0618' : 'rgba(255,255,255,0.55)',
      fiabilite: fiabilite + ' %',
      fiabiliteCouleur: fiabilite >= 96 ? GREEN : (fiabilite >= 88 ? AMBER : RED),
      rubanQualite: toutesTraitees
        ? EF('Données contrôlées · fiabilité ' + fiabilite + ' % · ' + nbBrutes + ' ' + pluriel(nbBrutes, 'ligne assumée telle quelle', 'lignes assumées telles quelles'), 'Checked data · reliability ' + fiabilite + ' % · ' + nbBrutes + ' ' + plurielEn(nbBrutes, 'row', 'rows') + ' kept as is')
        : EF((DOUTEUSES.length - nbTraitees) + ' ' + pluriel(DOUTEUSES.length - nbTraitees, 'ligne douteuse non tranchée', 'lignes douteuses non tranchées') + ' — le portefeuille affiche des chiffres qu\u2019il ne garantit pas', (DOUTEUSES.length - nbTraitees) + ' questionable ' + plurielEn(DOUTEUSES.length - nbTraitees, 'row', 'rows') + ' not settled — the portfolio shows figures it does not guarantee'),
      rubanCouleur: toutesTraitees ? GREEN : AMBER,
      rubanFond: toutesTraitees ? 'rgba(16,185,129,0.07)' : 'rgba(245,158,11,0.07)',
      allerImport: () => this.aller('import', { etapeImport: Math.max(3, s.etapeImport) }),

      gestes, jalonsAmorce,
      compteurAmorce: nbJalonsFaits + ' / ' + jalonsAmorce.length + EF(' ' + pluriel(nbJalonsFaits, 'fait', 'faits'), ' done'),
      voirAmorcage: VIS('amorcage') && !s.chargement,
      voirMobile: VIS('mobile') && !s.chargement,
      telephones,

      conflitVisible: !!cf,
      conflitLigne: cf ? (cf.ligne + ' · ' + cf.col) : '', conflitQui: cf ? cf.qui : '', conflitQuand: cf ? cf.quand : '',
      conflitMienne: cf ? (cf.mienne + ' %') : '', conflitSienne: cf ? (cf.sienne + ' %') : '',
      conflitFusion: cf ? (Math.round((cf.mienne + cf.sienne) / 2) + ' %') : '',
      garderMienne: resoudre('mienne'), prendreSienne: resoudre('sienne'), fusionner: resoudre('fusion'),

      etroit, railLarge: !etroit, railCompact: etroit,
      colonnes: etroit ? 'minmax(0,1fr)' : '206px minmax(0,1fr)',
      // téléphone : le panneau Réglages se fixe à l'écran avec 12 px de marge, pour rester entièrement visible
      reglagesPosition: etroit ? 'fixed' : 'absolute', reglagesHaut: etroit ? '12px' : 'calc(100% + 9px)', reglagesGauche: etroit ? '12px' : 'auto', reglagesDroite: etroit ? '12px' : '0',
      reglagesLargeur: etroit ? 'auto' : 'min(320px, 84vw)', reglagesHauteurMax: etroit ? 'calc(100vh - 24px)' : 'none',
      raccourcisActifs: s.raccourcis !== false,
      raccourcisEtat: s.raccourcis !== false ? EF('activés', 'on') : EF('désactivés', 'off'),
      bordRaccourcis: s.raccourcis !== false ? 'rgba(0,217,255,0.45)' : 'rgba(255,255,255,0.18)',
      basculerRaccourcis: () => this.setState({ raccourcis: s.raccourcis === false }),

      L: LABELS, langue: s.langue,
      estFr: s.langue !== 'en', estEn: s.langue === 'en',
      codeLangue: s.langue === 'en' ? 'EN' : 'FR',
      titreLangue: s.langue === 'en' ? 'Passer en français' : 'Switch to English',
      basculerLangue: () => this.setState({ langue: s.langue === 'en' ? 'fr' : 'en' }),
      filtreClair: 'none',
      libelleClair: s.clair ? 'Sombre' : 'Clair',
      titreClair: s.clair ? 'Revenir à l\u2019écran sombre' : 'Passer à l\u2019écran clair',
      bordClair: s.clair ? 'rgba(0,217,255,0.5)' : 'rgba(255,255,255,0.18)',
      encreLune: s.clair ? '#00D9FF' : 'rgba(255,255,255,0.78)',
      creuxLune: s.clair ? '#0A2B36' : '#100A20',
      fondClair: s.clair ? '#0A2B36' : '#100A20',
      basculerClair: () => { const v = !s.clair; try { document.body.setAttribute('data-clair', v ? '1' : '0'); } catch (e) {} this.setState({ clair: v }); },
      menu, titreEcran: TITRES_GROUPE[groupeDe(ecran)] || titres[ecran], chargement: s.chargement,
      onglets, ongletsVisibles,
      explications: s.explicationsManuel === null ? (nbFaits < jalonsAmorce.length) : s.explicationsManuel,
      explicationsEtat: (s.explicationsManuel === null ? (nbFaits < jalonsAmorce.length) : s.explicationsManuel) ? 'affichées' : 'repliées',
      bordExplications: (s.explicationsManuel === null ? (nbFaits < jalonsAmorce.length) : s.explicationsManuel) ? 'rgba(0,217,255,0.45)' : 'rgba(255,255,255,0.18)',
      basculerExplications: () => this.setState({ explicationsManuel: !(s.explicationsManuel === null ? (nbFaits < jalonsAmorce.length) : s.explicationsManuel) }),
      reglagesOuverts: s.reglagesOuverts,
      bordReglages: s.reglagesOuverts ? 'rgba(0,217,255,0.5)' : 'rgba(255,255,255,0.16)',
      ouvrirReglages: () => this.setState({ reglagesOuverts: !s.reglagesOuverts }),
      focusActif: !!s.focus && ['portefeuille', 'matrice', 'route', 'fiche', 'risques'].indexOf(ecran) !== -1,
      focusNom: s.focus ? ((PROJETS.filter((p) => p.id === s.focus)[0] || {}).nom || '') : '',
      risquesVide: risques.length === 0, risquesVideTexte,
      retirerFocus: () => { this.setState({ focus: null }, () => this.majURL()); this.tracer('Périmètre de travail élargi à tout le portefeuille'); },
      copierLien: () => {
        const u = window.location.href;
        try { if (navigator.clipboard) navigator.clipboard.writeText(u); } catch (e) {}
        this.confirmer(EF('Lien copié', 'Link copied'), (TITRES_GROUPE[groupeDe(ecran)] || titres[ecran] || ''), EF('l\u2019écran, l\u2019onglet et le périmètre sont dans l\u2019adresse', 'the screen, the tab and the scope are in the address'));
      },
      sepPilotage, sepEconomie,
      sepCycle: rangSection('cycle'), sepJournee: rangSection('journee'),
      sepBudget: rangSection('budget'), sepEvm: rangSection('evm'), sepBenefices: rangSection('benefices'),
      suiteTexte, suiteCta, suiteAller,
      ye2SuiteVisible: suiteVisibleYe2, ye2BandeauSuiteVisible: suiteVisibleYe2 || !!refusRetourFn,
      voirJournee: VIS('journee') && !s.chargement,
      voirCra: VIS('cra') && !s.chargement,
      voirMatrice: VIS('matrice') && !s.chargement,
      voirBenefices: VIS('benefices') && !s.chargement,
      matrice, parQuadrant, benefices, beneficesKpis, regles, changements,
      voirStrategie: VIS('strategie') && !s.chargement,
      matriceRisques, risquesCotes, mitigations,
      alerteMitigation: mitigEnRetard > 0 ? EF(mitigEnRetard + ' ' + pluriel(mitigEnRetard, 'action de mitigation en retard ou non décidée', 'actions de mitigation en retard ou non décidées'), mitigEnRetard + ' ' + plurielEn(mitigEnRetard, 'mitigation action late or undecided', 'mitigation actions late or undecided')) : EF('toutes les mitigations sont sous contrôle', 'all mitigations are under control'),
      alerteMitigCouleur: mitigEnRetard > 0 ? AMBER : GREEN,
      axes, leviers: leviersVues,
      verdictStrat: tousDansCible
        ? 'Avec les leviers retenus, budget, qualité et ressources tiennent la stratégie votée. Reste à faire acter les décisions correspondantes au comité — elles ne sont pas gratuites : relisez les notes de chaque levier.'
        : 'Aucune combinaison de leviers retenue ne ramène encore les trois axes dans la cible. Cochez des leviers ci-dessous : l\u2019écart se recalcule à chaque clic, et vous verrez lesquels suffisent.',
      bordVerdictStrat: tousDansCible ? GREEN : RED,
      fondVerdictStrat: tousDansCible ? 'rgba(16,185,129,0.08)' : 'rgba(239,68,68,0.08)',
      exportOuvert: s.exportOuvert, exportFormat: s.exportFormat, formats, contenus,
      exportVisible: droitDe(s, 'exporter'),
      ouvrirExport: () => this.setState(Object.assign({ exportOuvert: true, exportPret: false }, (s.ecran === 'comex' || s.ecran === 'arbitrage') ? { exportFormat: 'PDF' } : {})),
      fermerExport: () => this.setState({ exportOuvert: false }),
      genererExport: () => { if (nbContenus > 0) this.setState((st) => ({ exportPret: true, mFait: Object.assign({}, st.mFait, { m5: true }) })); },
      exportPret: s.exportPret, exportAttente: !s.exportPret,
      detailExport: detailExportV,
      nbLeviersTexte: nbLeviersTexteV, titreVerdictStratTexte: titreVerdictStratV, aideEvm: aideEvmV,
      libelleGenerer: nbContenus > 0 ? ('Générer le fichier ' + extension) : 'Choisissez au moins une section',
      fondGenerer: nbContenus > 0 ? CYAN : 'transparent',
      texteGenerer: nbContenus > 0 ? '#0C0618' : 'rgba(255,255,255,0.55)',
      telechargerExport, envoyerExport,
      nomFichier: 'PMO-Lab_Comite_18-09-2026' + extension,
      detailFichier: EF(nbContenus + ' ' + pluriel(nbContenus, 'section', 'sections') + ' · ' + (s.exportFormat === 'PowerPoint' ? (nbContenus * 4 + ' ' + pluriel(nbContenus * 4, 'planche', 'planches')) : (s.exportFormat === 'Excel' ? (nbContenus + ' ' + pluriel(nbContenus, 'feuille', 'feuilles')) : (nbContenus * 3 + ' ' + pluriel(nbContenus * 3, 'page', 'pages')))) + ' · relevé du 09.09.2026 14:20',
        nbContenus + ' ' + plurielEn(nbContenus, 'section', 'sections') + ' · ' + (s.exportFormat === 'PowerPoint' ? (nbContenus * 4 + ' ' + plurielEn(nbContenus * 4, 'slide', 'slides')) : (s.exportFormat === 'Excel' ? (nbContenus + ' ' + plurielEn(nbContenus, 'sheet', 'sheets')) : (nbContenus * 3 + ' ' + plurielEn(nbContenus * 3, 'page', 'pages')))) + ' · snapshot of 09.09.2026 14:20'),
      craGroupes, enteteJours, totauxJour, equipeCra, moisCraListe, craKpis, histoCra, motifsRenvoi,
      histoVide: histoCra.length === 0,
      texteHistoVide: EF('Aucun aller-retour sur ce mois : la feuille n\u2019a pas encore \u00e9t\u00e9 soumise. Chaque soumission, chaque renvoi et chaque validation viendra s\u2019inscrire ici, dat\u00e9 et attribu\u00e9.', 'No round-trip on this month: the sheet has not been submitted yet. Every submission, return and approval will be recorded here, dated and attributed.'),
      grilleCra: vueSemaine ? ('220px repeat(' + joursVus.length + ', minmax(0,1fr)) 62px 68px') : ('220px repeat(' + joursVus.length + ', 40px) 56px 62px'),
      largeurCra: vueSemaine ? '520px' : ((220 + joursVus.length * 43 + 140) + 'px'),
      semStrip, vuesCra, rafLignes,
      craVueSemaine: vueSemaine,
      titrePeriodeGrille,
      moisPrecedent: () => allerMois(-1), moisSuivant: () => allerMois(1),
      aPrecedent: idxMois > 0, aSuivant: idxMois < MOIS_CRA.length - 1,
      historiqueMois: EF(moisSaisis + ' mois de saisie disponibles \u2014 les mois clos restent consultables en lecture', moisSaisis + ' months of entries available \u2014 closed months stay readable'),
      titreEquipeCra: EF('Feuilles de temps de l\u2019équipe · ' + moisCra.nom, 'Team timesheets · ' + moisCra.nomEn),
      libelleMoisCra,
      libelleSemaineCharge: 'Semaine du ' + libSem(s.semaine),
      echeanceCra, echeanceCouleur, versionCra,
      etatCra: etatCra,
      etatCraCouleur: etatCra === 'Validé' ? GREEN : (etatCra === 'Soumis' ? AMBER : (etatCra === 'Renvoyé' ? RED : 'rgba(255,255,255,0.6)')),
      craSoumettable: soumettable,
      craValidable: peutValiderCra && etatCra === 'Soumis',
      craRouvrable: peutValiderCra && etatCra === 'Validé',
      craVerrouille,
      demanderReouverture,
      craBloque: blocage !== '',
      blocageCra: blocage,
      fondSoumettre: blocage === '' ? CYAN : 'transparent',
      texteSoumettre: blocage === '' ? '#0C0618' : 'rgba(255,255,255,0.45)',
      bordSoumettre: blocage === '' ? CYAN : 'rgba(255,255,255,0.2)',
      curseurSoumettre: blocage === '' ? 'pointer' : 'not-allowed',
      correctionDemandee, craCorrige: correctionDemandee !== '',
      demandePossible: craVerrouille && !demandeFaite, demandeEnvoyee: craVerrouille && !!demandeFaite, texteDemande, equipeVisible,
      renvoiOuvert: !!s.craRenvoi && peutValiderCra && etatCra === 'Soumis',
      ouvrirRenvoi: () => this.setState({ craRenvoi: !s.craRenvoi }),
      soumettreCra, validerCra,
      rouvrirCra,
      resumeEquipeCra,
      consommePeriode: Math.round(CRA_PROJETS.reduce((t, id) => t + craKe(id), 0)) + ' k€',
      attenteValidation: Math.round(CRA_PROJETS.reduce((t, id) => t + joursAttente(id), 0) * TJM / 1000) + ' k€',
      runPeriode: fmtT(jRun) + ' j · ' + Math.round(jRun * TJM / 1000) + ' k€',
      permissions, rolesMatrice, utilisateurs, audit: s.journal.filter((j) => (j.quoi || '').indexOf('Droit \u00ab') === 0).concat(AUDIT),
      delegation: s.delegation,
      basculerDelegation: basculerDeleg,
      libelleDelegation: s.delegation ? 'Révoquer la délégation' : 'Déléguer l\u2019arbitrage',
      etatDelegation: etatDeleg,
      couleurDelegation: s.delegation ? AMBER : 'rgba(255,255,255,0.5)',

      menuBas, reglagesVisibles: menuBas.length > 0, personas, contributeurs, contribVisible: s.persona === 'Contributeur', cycle: 'Cycle de septembre · J-9 avant le comité',
      roleAffiche: s.persona === 'Contributeur' ? contribCourant.role : (s.persona === 'PMO' ? EF('PMO · portefeuille DSI', 'PMO · IT portfolio') : ((IDENTITES[s.persona] || {}).role || ROLE_PERSONA[s.persona] || '')),
      nomMoiAffiche: nomMoi(s.persona, s.contrib),
      lienInconnu: !!s.lienInconnu,
      lienInconnuTexte: s.lienInconnu ? EF('Adresse non reconnue (' + s.lienInconnu + ') : voici votre écran d\u2019accueil.', 'Unrecognised address (' + s.lienInconnu + '): here is your home screen.') : '',
      initialesMoi: nomMoi(s.persona, s.contrib).split(' ').map((m) => m.charAt(0)).join('').slice(0, 2).toUpperCase(),
      roleCouleur: s.persona === 'PMO' ? 'rgba(255,255,255,0.55)' : CYAN,
      voirRefus: VIS('refus') && !s.chargement,
      refusEcran: titres[s.refus] || s.refus || '',
      refusDroit: NOM_DROIT[this.droitManquant(s.refus)] || '',
      refusPourquoi: POURQUOI_DROIT[this.droitManquant(s.refus)] || '',
      refusRole: ROLE_PERSONA[s.persona] || '',
      refusQui: (UTILISATEURS.filter((u) => u.role === 'Administrateur')[0] || { nom: 'un administrateur' }).nom,
      refusPeutAdmin: autorise('param'),
      refusAllerParam: () => this.aller('param'),
      refusRetour: refusRetourFn,
      refusRetourVisible: !!refusRetourFn, refusSansEcran: refusSansEcranTxt, refusSansEcranVisible: !refusRetourFn,
      refusPerimetre: refusPerimetreTxt,
      refus: !!s.refus,
      refusTexte: EF('Droit manquant : cet écran exige « ' + NOM_DROIT[droitRefusYco] + ' ».', 'Missing right: this screen requires “' + (REFUS_DROIT_EN[droitRefusYco] || NOM_DROIT[droitRefusYco]) + '”.'),
      focus,
      allerStrategie: () => this.aller('strategie'),
      allerArbitrage: () => this.aller('arbitrage'),
      allerComex: () => this.aller('comex'),
      actions: actionsVues, echeances, aucuneAction: actionsVues.length === 0,
      resumeJournee: actionsVues.length > 0 ? EF(actionsVues.length + ' ' + pluriel(actionsVues.length, 'sujet demande une décision', 'sujets demandent une décision') + ' de votre part aujourd\u2019hui.', actionsVues.length + ' ' + plurielEn(actionsVues.length, 'item needs', 'items need') + ' a decision from you today.') : EF('Rien ne bloque : le portefeuille est à jour et le comité est prêt.', 'Nothing is blocked: the portfolio is up to date and the committee is ready.'),
      sources: s.sources,
      basculerSources: () => this.setState({ sources: !s.sources }),
      libelleSources: s.sources ? 'Masquer les sources' : 'Afficher les sources',
      bordSources: s.sources ? CYAN : 'rgba(0,217,255,0.45)',
      fondSources: s.sources ? 'rgba(0,217,255,0.16)' : 'transparent',
      paletteOuverte: s.paletteOuverte, paletteQ: s.paletteQ, resultats,
      paletteVide: resultats.length === 0,
      raccourciPalette: s.raccourciPalette || 'Ctrl K',
      // Entrée ouvre le résultat choisi (le premier par défaut) ; les flèches changent de résultat
      clavierPalette: (e) => {
        if (!e) return;
        if (e.key === 'Enter') { if (e.preventDefault) e.preventDefault(); if (resultats[selPalette]) resultats[selPalette].aller(); return; }
        if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
        if (e.preventDefault) e.preventDefault();
        const n = resultats.length;
        if (n) this.setState({ paletteSel: { q: s.paletteQ, i: (selPalette + (e.key === 'ArrowDown' ? 1 : n - 1)) % n } });
      },
      ouvrirPalette: () => this.ouvrirPaletteYco(),
      fermerPalette: () => { this.setState({ paletteOuverte: false, paletteQ: '', paletteSel: null }); this.rendreFocusPaletteYco(); },
      setPaletteQ: (e) => this.setState({ paletteQ: e.target.value }),
      etapesComite, minutes,
      comitePrep: s.etapeComite <= 2, comiteCR: s.etapeComite === 3,
      comiteEtape1: s.etapeComite === 1, comiteEtape2: s.etapeComite === 2,
      boutonComite: s.etapeComite < 3,
      voirDemandes: VIS('demandes') && !s.chargement,
      voirDemandeFiche: VIS('demande') && !s.chargement && !!fd.nom,
      fd: fd,
      voirDepot: VIS('depot') && !s.chargement,
      voirMesDemandes: VIS('mesdemandes') && !s.chargement,
      groupesDepot, deposerDemande: deposer, depotPossible: depotActif,
      depotColonnes: s.larg >= 1100 ? 'minmax(0,1fr) 290px' : 'minmax(0,1fr)',
      progDepot, etapesDepot, relecture, champDep, champVisible: !estRelecture, estRelecture,
      libEtapeDepot: EF('Étape ', 'Step ') + (etapeDep + 1) + ' / ' + nbEtapesDep + ' · ' + (cDep ? nomGroupeDep(cDep.groupe) : EF('Relecture', 'Review')),
      badgeDep: cDep ? (cDep.groupe === 0 ? EF('Obligatoire pour déposer', 'Required to file') : EF('Utile pour la porte G' + cDep.groupe + ' — peut attendre', 'Useful for gate G' + cDep.groupe + ' — can wait')) : (deposable ? EF('Recevable — prête à déposer', 'Admissible — ready to file') : EF('Pas encore recevable', 'Not yet admissible')),
      badgeCouleurDep: cDep ? (cDep.groupe === 0 ? AMBER : 'rgba(255,255,255,0.5)') : (deposable ? GREEN : AMBER),
      precedentVisible: etapeDep > 0, precedentDepot: () => allerEtape(etapeDep - 1),
      suivantVisible: !estRelecture, suivantDepot: () => allerEtape(etapeDep + 1),
      suivantNom: cDepRempli ? (etapeDep === ETAPES_DEP.length - 1 ? EF('Relire →', 'Review →') : EF('Suivant →', 'Next →')) : EF('Passer pour l\u2019instant →', 'Skip for now →'),
      suivantBord: cDepRempli ? CYAN : 'rgba(255,255,255,0.24)', suivantFond: cDepRempli ? 'rgba(0,217,255,0.16)' : 'transparent', suivantCouleur: cDepRempli ? '#FFFFFF' : 'rgba(255,255,255,0.7)',
      doublonIci: !!doublon && (estRelecture || (!!cDep && cDep.cle === 'intitule')),
      blocageDepotVisible: !depotActif,
      bordDeposer: depotActif ? CYAN : 'rgba(255,255,255,0.18)',
      fondDeposer: depotActif ? 'rgba(0,217,255,0.16)' : 'transparent',
      texteDeposer: depotActif ? '#FFFFFF' : 'rgba(255,255,255,0.4)',
      curseurDeposer: depotActif ? 'pointer' : 'not-allowed',
      blocageDepot: blocageDepotTxt,
      moiDemandeur: identite.nom, serviceDemandeur: identite.service,
      roleDemandeur: identite.role, contactDemandeur: identite.mail + ' · ' + identite.tel,
      mesDemandes: mesDemandesVues, aucuneDemande: mesDemandesVues.length === 0,
      mesDemandesColonnes, mesDemandesAlign,
      compteurMesDemandes: compteurMesDem,
      titreDepot: modeEdit ? (EF('Compléter « ', 'Complete “') + demEdit.nom + EF(' »', '”')) : (modeBrouillon ? EF('Reprise du brouillon — rien n\u2019est encore déposé', 'Resuming the draft — nothing is filed yet') : EF(LABELS.dp2, LABELS_EN.dp2)),
      libelleDeposer: modeEdit ? EF('Enregistrer les compléments', 'Save the additions') : EF(LABELS.dp7, LABELS_EN.dp7),
      brouillonVisible: brouillonPossible, enregistrerBrouillon: enregistrerBrouillon, supprimerBrouillonVisible: modeBrouillon && brouillonAMoi, supprimerBrouillon: supprimerBrouillon,
      abandonVisible: modeEdit || modeBrouillon, abandonner: abandonner,
      modeEditVisible: modeEdit,
      noteEdit: modeEdit ? EF('Vous complétez une demande déjà déposée : l\u2019intitulé reste celui du dépôt, le reste est repris tel quel, le PMO sera notifié des compléments et le renvoi éventuel sera levé.', 'You are completing a request already filed: the title stays as filed, the rest is carried over as is, the PMO will be notified of the additions and any send-back will be lifted.') : '',
      piecesDepot: piecesDepot, joindre: joindre,
      doublonVisible: !!doublon, doublonNom: doublon ? doublon.nom : '', doublonSous: doublon ? doublon.sous : '', doublonOuvrir: doublon ? doublon.ouvrir : null, doublonLien: !!(doublon && doublon.ouvrir),
      voirRoute: VIS('route') && !s.chargement,
      voirScenarios: VIS('scenarios') && !s.chargement,
      voirEvm: VIS('evm') && !s.chargement,
      livrablesVisibleYe3: !!porteFiche, horsRefFicheYe3: !porteFiche, horsRefTexteYe3: EF('Aucune phase équivalente dans le référentiel client : ce projet garde ses phases actuelles, sans porte ni livrable attendu par le référentiel.', 'No equivalent phase in the client framework: this project keeps its current phases, with no gate or deliverable required by the framework.'),

      portes, demandes: demandesVues, porteVide: demandesVues.length === 0,
      porteOuverte: !!dPorte && peutInstruire && etatDe(dPorte) !== 'renvoyee' && etatDe(dPorte) !== 'refusee', critVues, critOk,
      titreCrit: dPorte ? EF('Franchir la porte ' + PORTES[gSuiv].code + ' — ' + PORTES[gSuiv].nom, 'Cross gate ' + PORTES[gSuiv].code + ' — ' + PORTES[gSuiv].nomEn) : '',
      demandeCrit: dPorte ? dPorte.nom : '',
      compteurCrit: nbCrit + ' / ' + critVues.length + EF(pluriel(critVues.length, ' critère rempli', ' critères remplis'), pluriel(critVues.length, ' criterion met', ' criteria met')) + (nbCritMain ? EF(' · ' + nbCritMain + ' à la main', ' · ' + nbCritMain + ' by hand') : ''),
      libelleCrit: critOk ? EF('Confirmer le passage en ', 'Confirm the move to ') + (dPorte ? PORTES[gSuiv].code : '') : EF('Tous les critères doivent être remplis', 'All criteria must be met'),
      fondCrit: critOk ? CYAN : 'transparent',
      texteCrit: critOk ? '#0C0618' : 'rgba(255,255,255,0.55)',
      annulerPorte: () => this.setState({ porteEnCours: null, critCoches: {}, porteIssue: null, porteMotif: '' }),
      confirmerPorte: () => {
        // Revérifié au clic : droit d'instruire, demande ni renvoyée ni refusée, financement décidé pour G4.
        if (dPorte && !droitDe(this.state, 'porte')) { refusDroitYdm('porte', dPorte.nom); return; }
        if (!critOk || !dPorte) return;
        if (etatDe(dPorte) === 'renvoyee' || etatDe(dPorte) === 'refusee') return;
        if (gSuiv === 4 && !xinFinance(bcDe(dPorte.id).decision)) return;
        const id = dPorte.id, gn = gSuiv, bcx = bcDe(id);
        // Budget du projet : CAPEX plus la première année d'OPEX.
        const cx = lireNombre(bcx.capex, 0.01, 500), ox = lireNombre(bcx.opex, 0.01, 500);
        const totalBudget = cx !== null ? cx + (ox !== null ? ox : 0) : null;
        const projet = gn === 4 ? { id: 'p_' + id, demande: id, nom: dPorte.nom, owner: dPorte.demandeur, phase: 'Cadrage', etat: 'Tenu', charge: 0, ecart: 0, budget: totalBudget !== null ? xinMontant(totalBudget) + ' M€' : '—', cp: bcx.cp || '—', jalon: bcx.jalon || '—', capex: cx, opex: ox, condition: (xinFinance(bcx.decision) && String(bcx.decision).indexOf('Financ\u00e9 \u2014') !== 0) ? (bcx.decisionMotif || '—') : null } : null;
        this.setState((st) => {
          const gg = Object.assign({}, st.gates); gg[id] = gn;
          const de = Object.assign({}, st.demEtats); delete de[id];
          return { gates: gg, demEtats: de, porteEnCours: null, critCoches: {}, porteIssue: null, porteMotif: '', projetsCrees: projet ? (st.projetsCrees || []).filter((p) => p.demande !== id).concat([projet]) : (st.projetsCrees || []) };
        });
        this.ajouterEtape(id, ['Porte ' + PORTES[gn].code + ' \u00b7 ' + PORTES[gn].nom + ' franchie \u2014 ' + critVues.length + ' crit\u00e8res v\u00e9rifi\u00e9s' + (nbCritMain ? ', ' + nbCritMain + ' \u00e0 la main' : '') + (gn === 4 ? ' \u2014 projet cr\u00e9\u00e9 au portefeuille' : ''), 'Gate ' + PORTES[gn].code + ' \u00b7 ' + (PORTES[gn].nomEn || PORTES[gn].nom) + ' crossed \u2014 ' + critVues.length + ' criteria checked' + (nbCritMain ? ', ' + nbCritMain + ' by hand' : '') + (gn === 4 ? ' \u2014 project created in the portfolio' : '')]);
        this.tracer('Porte ' + PORTES[gn].code + ' franchie : ' + dPorte.nom + ' — ' + critVues.length + ' critères vérifiés' + (nbCritMain ? ' (' + nbCritMain + ' à la main)' : '') + (gn === 4 ? ' — projet créé au portefeuille, CP ' + (bcx.cp || '—') + ', budget ' + projet.budget + (projet.condition ? ', sous condition : ' + projet.condition : '') : ''), undefined, { demande: id });
        // Le demandeur est prévenu ; en G4, le chef de projet affecté reçoit le projet qui lui est confié.
        const cpG4 = gn === 4 ? cpDest(dPorte) : null;
        pourDe(dPorte).forEach((p) => this.notifier(p, identite.nom, (p === cpG4 && p !== demandeurDest(dPorte))
          ? EF('« ', '“') + dPorte.nom + EF(' » devient un projet du portefeuille et vous est confié comme chef de projet — lancement ', '” becomes a portfolio project and is entrusted to you as project manager — launch ') + (bcx.jalon || '—')
          : EF('« ', '“') + dPorte.nom + EF(' » franchit la porte ', '” crosses gate ') + PORTES[gn].code + ' · ' + EF(PORTES[gn].nom, PORTES[gn].nomEn) + (gn === 4 ? EF(' — la demande devient un projet du portefeuille', ' — the request becomes a portfolio project') : ''), 'validation', id));
        this.confirmer(EF('Porte ' + PORTES[gn].code + ' franchie', 'Gate ' + PORTES[gn].code + ' crossed'), dPorte.nom, gn === 4 ? EF('la demande devient un projet du portefeuille', 'the request becomes a portfolio project') : EF('instruction attendue de ' + dPorte.demandeur, 'assessment awaited from ' + dPorte.demandeur));
      },
      issueRenvoi: s.porteIssue === 'renvoi', issueRefus: s.porteIssue === 'refus', motifVisible: !!s.porteIssue,
      motifPorte: s.porteMotif || '', saisirMotif: (e) => this.setState({ porteMotif: e.target.value }),
      choisirRenvoi: () => this.setState({ porteIssue: s.porteIssue === 'renvoi' ? null : 'renvoi' }),
      choisirRefus: () => this.setState({ porteIssue: s.porteIssue === 'refus' ? null : 'refus' }),
      bordRenvoi: s.porteIssue === 'renvoi' ? AMBER : 'rgba(245,158,11,0.45)', fondRenvoi: s.porteIssue === 'renvoi' ? 'rgba(245,158,11,0.16)' : 'transparent',
      bordRefus: s.porteIssue === 'refus' ? RED : 'rgba(239,68,68,0.45)', fondRefus: s.porteIssue === 'refus' ? 'rgba(239,68,68,0.16)' : 'transparent',
      titreMotif: s.porteIssue === 'refus' ? EF('Motif du refus — transmis au demandeur tel quel et inscrit au journal', 'Reason for refusal — sent to the requester as is and recorded in the log') : EF('Ce qui manque — transmis au demandeur tel quel ; la demande attend ses compléments', 'What is missing — sent to the requester as is; the request awaits its additions'),
      libelleIssue: s.porteIssue === 'refus' ? EF('Confirmer le refus', 'Confirm the refusal') : EF('Confirmer le renvoi', 'Confirm the send-back'),
      fondIssue: motifOk ? (s.porteIssue === 'refus' ? RED : AMBER) : 'transparent', texteIssue: motifOk ? '#0C0618' : 'rgba(255,255,255,0.55)', bordIssue: s.porteIssue === 'refus' ? RED : AMBER,
      aideMotif: motifOk ? '' : EF('Dix caractères minimum : un motif vide n\u2019est pas un motif.', 'Ten characters minimum: an empty reason is not a reason.'),
      confirmerIssue: () => {
        if (dPorte && !droitDe(this.state, 'porte')) { refusDroitYdm('porte', dPorte.nom); return; }
        if (!dPorte || !motifOk || etatDe(dPorte) === 'refusee') return;
        const id = dPorte.id, refus = s.porteIssue === 'refus', motif = String(s.porteMotif || '').trim();
        this.setState((st) => ({ demEtats: Object.assign({}, st.demEtats, { [id]: { etat: refus ? 'refusee' : 'renvoyee', motif: motif, date: AUJOURDHUI } }), porteEnCours: null, critCoches: {}, porteIssue: null, porteMotif: '' }));
        this.ajouterEtape(id, [(refus ? 'Demande refus\u00e9e par le PMO \u2014 motif : ' : 'Demande renvoy\u00e9e au demandeur \u2014 compl\u00e9ments attendus : ') + motif, (refus ? 'Request refused by the PMO \u2014 reason: ' : 'Request sent back to the requester \u2014 additions expected: ') + motif]);
        this.tracer((refus ? 'Demande refusée : ' : 'Demande renvoyée au demandeur : ') + dPorte.nom + ' — ' + motif, undefined, { demande: id });
        pourDe(dPorte).forEach((p) => this.notifier(p, identite.nom, votreDem(dPorte, p) + dPorte.nom + (refus ? EF(' » est refusée — ', '” is refused — ') : EF(' » est renvoyée pour compléments — ', '” is sent back for additions — ')) + motif, refus ? 'risque' : 'relance', id, refus ? EF('Lire le motif', 'Read the reason') : (p === demandeurDest(dPorte) ? EF('Lire le motif et compléter', 'Read the reason and complete') : EF('Lire le motif', 'Read the reason'))));
        // Une demande refusée s'annonce en reçu ambre (règle 10a) ; un renvoi reste un reçu normal.
        if (refus) this.confirmer(EF('Demande refusée', 'Request refused'), dPorte.nom, EF('motif transmis au demandeur et inscrit au journal', 'reason sent to the requester and recorded in the log'), 'refus');
        else this.confirmer(EF('Demande renvoyée', 'Request sent back'), dPorte.nom, EF('le demandeur est notifié · la demande attend ses compléments', 'the requester is notified · the request awaits its additions'));
      },
      titrePorte: s.porte === 'Toutes' ? EF('Toutes les portes', 'All gates') : EF('Porte ' + s.porte, 'Gate ' + s.porte),
      compteurDemandes: EF(demandesVues.length + pluriel(demandesVues.length, ' demande', ' demandes') + ' · ' + enPorte + ' encore en instruction', demandesVues.length + plurielEn(demandesVues.length, ' request', ' requests') + ' · ' + enPorte + ' still under assessment'),

      route, decale: s.decale,
      basculerDecalage: () => this.setState({ decale: !s.decale }),
      texteDecalage,
      libelleDecalage: s.decale ? 'Annuler la simulation' : 'Simuler +4 semaines sur la vague 2',
      bordDecalage: s.decale ? AMBER : 'rgba(0,217,255,0.45)',
      fondDecalage: s.decale ? 'rgba(245,158,11,0.18)' : 'transparent',

      scenarios, arbitrageScenario, capacite: CAPACITE_NETTE.toFixed(1).replace('.', ','),
      SC: scenVals,
      capaciteTexte: 'capacité brute ' + CAPACITE + ' ETP · disponibilité ' + Math.round(DISPO * 100) + ' % (congés, run, réunions, absences) · capacité nette ' + CAPACITE_NETTE.toFixed(1).replace('.', ',') + ' ETP',
      titreVerdict: okCourant ? (serreCourant ? EF('Ce scénario tient, sans marge', 'This scenario holds, with no margin') : EF('Ce scénario tient', 'This scenario holds')) : (EF('Ce scénario ne tient pas encore — ', 'This scenario does not hold yet — ') + jCourant.badge.toLowerCase()),
      verdict: EF('Charge crête à ' + cCourant.pct + ' % de la capacité nette, pour ' + cCourant.bud.toFixed(1).replace('.', ',') + ' M€ et ' + cCourant.val + ' points de valeur. ', 'Peak load at ' + cCourant.pct + '% of net capacity, for ' + cCourant.bud.toFixed(1).replace('.', ',') + ' M€ and ' + cCourant.val + ' value points. ') + jCourant.chemin + (okCourant || !resteUnProjet ? '' : EF(' Une fois l\u2019écart couvert, le scénario se soumet au comité avec la liste de ce qui sort.', ' Once the gap is covered, the scenario goes to the committee with the list of what leaves.')),
      bordVerdict: jCourant.couleur,
      fondVerdict: jCourant.niveau <= 0 ? 'rgba(16,185,129,0.08)' : (jCourant.niveau <= 2 ? 'rgba(245,158,11,0.08)' : (jCourant.niveau === 3 ? 'rgba(249,115,22,0.08)' : 'rgba(239,68,68,0.08)')),

      evm, evmKpis,

      voirPortefeuille: VIS('portefeuille') && !s.chargement,
      voirFiche: VIS('fiche') && !s.chargement,
      voirCharge: VIS('charge') && !s.chargement,
      voirRisques: VIS('risques') && !s.chargement,
      voirArbitrage: VIS('arbitrage') && !s.chargement,
      P: this.pv(s, ecran),
      voirComex: VIS('comex') && !s.chargement,
      comexTitre, comexPrevu, comexReel, comexX, comexYPlan, comexYReel, comexEcart, comexLegende, comexDossiers, comexMois: 'SEPT',
      comexPlus, comexPlusVoir: !!comexPlus, comexAucun: comexDossiers.length === 0, comexPlusAller: () => this.aller('registre', { cyDossier: null, cyFiltre: 'tous' }),
      ye2ComexTitre: comexTitreYe2,
      comexXTexte: comexX + 22, comexYTexte: comexYReel + 34,
      voirImport: VIS('import') && !s.chargement,
      voirParam: VIS('param') && !s.chargement,

      kpis, comexKpis, filtres, lignes: lignesVues, q: s.q,
      setQ: (e) => this.setState({ q: e.target.value }),
      trierNom: () => this.trier('nom'), trierCharge: () => this.trier('charge'), trierEcart: () => this.trier('ecart'),
      flNom: fleche('nom'), flCharge: fleche('charge'), flEcart: fleche('ecart'),
      aucunResultat: lignesVues.length === 0,
      parNature, horsCible: horsCible > 0,
      titreMix: horsCible > 0 ? EF(horsCible + ' ' + pluriel(horsCible, 'nature de dépense hors de la cible votée', 'natures de dépense hors de la cible votée'), horsCible + ' ' + plurielEn(horsCible, 'nature of spend outside the voted target', 'natures of spend outside the voted target')) : EF('La composition du portefeuille tient la cible', 'The portfolio mix is on target'),
      verdictMix: horsCible > 0
        ? 'Un portefeuille ne se pilote pas projet par projet : c\u2019est sa composition qui engage la DSI. Un écart durable sur une nature de dépense se corrige à l\u2019entrée du pipeline, pas en séance d\u2019arbitrage.'
        : 'Réglementaire, dette technique, efficacité et croissance restent dans les proportions votées. La composition n\u2019appelle pas d\u2019arbitrage.',
      mixCouleur: horsCible > 0 ? AMBER : GREEN,
      attenteMoy: attenteMoy + ' j', attenteMax: attenteMax + ' j',
      compteur: compteurPf,
      reinitialiser: () => this.setState({ q: '', etatFiltre: 'Tous', focus: null }, () => this.majURL()),
      messageVide: messageVidePf,
      ye1ScenCreesVisible: !!noteCreesScenYe1, ye1ScenCreesTexte: noteCreesScenYe1, ye1ScenConsoVisible: !!noteConsoScenYe1, ye1ScenConsoTexte: noteConsoScenYe1,
      ye1CotesVide: !!cotesVideYe1, ye1CotesVideTexte: cotesVideYe1, ye1MitigVide: !!mitigVideYe1, ye1MitigVideTexte: mitigVideYe1,
      ye1GrilleBp, ye1LargeurBp,

      fiche, retourPortefeuille: () => this.aller('portefeuille', { focus: null }), allerRisques: () => this.aller('risques'), allerCra: () => this.aller('cra'),
      champsFiche, ficheProprio, ficheProprioCouleur, monRoleFiche, attributions,
      resumeAttributions: EF(fichesIncompletes + ' ' + pluriel(fichesIncompletes, 'fiche', 'fiches') + ' sur ' + attributions.length + ' ' + pluriel(fichesIncompletes, 'incompl\u00e8te', 'incompl\u00e8tes') + ' \u2014 une fiche incompl\u00e8te ne passe pas en comit\u00e9', fichesIncompletes + ' of ' + attributions.length + ' sheets incomplete \u2014 an incomplete sheet does not reach the committee'),

      semaines, profils, alerteCharge,
      planLignes, planColonnes, planProjets: PLAN_PROJETS,
      planEtp: EF(planEtp + ' ETP demandés', planEtp + ' FTE requested'), planLibre: EF(planLibre + ' ETP disponibles', planLibre + ' FTE available'),
      planLibreCouleur: (CAPACITE_NETTE - etpDemandes) < 0 ? RED : GREEN,
      planNote, planNoteVisible: planNote !== '', planErreur, planErreurVisible: planErreur !== '', chargePerimetre,
      alerteCouleur: surcharges > 0 ? AMBER : GREEN,

      risques, filtresRisque,
      compteurRisques: EF(risques.length + ' ' + pluriel(risques.length, 'risque', 'risques') + ' · ' + nbClos + ' clos', risques.length + ' ' + plurielEn(risques.length, 'risk', 'risks') + ' · ' + nbClos + ' closed'),

      arbitrage, pValeur: wV, pRisque: wR, pCout: wC,
      flottaisonTexte: aTrancherComite.length === 0 ? EF('Aucun projet ne reste à trancher : le scénario arrêté a sorti les ' + soumis.length + ' projets soumis du portefeuille 2026. Il n’y a rien à financer en séance.', 'No project is left to decide: the settled scenario took the ' + soumis.length + ' submitted projects out of the 2026 portfolio. There is nothing to fund in session.') : rangFlottaison >= nbAFinancer
        ? nbAFinancer < aTrancherComite.length
          ? EF('Les projets non reportés (' + nbAFinancer + ' sur ' + aTrancherComite.length + ') tiennent dans la capacité nette : ils peuvent être financés.', 'The projects not deferred (' + nbAFinancer + ' of ' + aTrancherComite.length + ') fit within net capacity: they can be funded.')
          : EF(pluriel(nbAFinancer, 'Le projet ', 'Les ' + nbAFinancer + ' projets ') + (sortisArrete.length ? 'restant à trancher' : 'soumis') + pluriel(nbAFinancer, ' tient', ' tiennent') + ' dans la capacité nette' + (sortisArrete.length ? ' — le scénario arrêté a sorti ' + sortisArrete.length + pluriel(sortisArrete.length, ' projet, il ne pèse plus', ' projets, ils ne pèsent plus') : '') + '. Le classement peut être financé de bout en bout.', pluriel(nbAFinancer, 'The project ', 'The ' + nbAFinancer + ' projects ') + (sortisArrete.length ? 'left to decide' : 'submitted') + pluriel(nbAFinancer, ' fits', ' fit') + ' within net capacity' + (sortisArrete.length ? ' — the settled scenario took out ' + sortisArrete.length + pluriel(sortisArrete.length, ' project, it no longer weighs', ' projects, they no longer weigh') : '') + '. The ranking can be funded end to end.')
        : EF('Capacité nette épuisée après ' + rangFlottaison + pluriel(rangFlottaison, ' projet finançable', ' projets finançables') + ' : au-delà, financer revient à promettre sans capacité. Sortez un projet, obtenez des ETP, ou décalez — mais ne signez pas ' + ((nbAFinancer - rangFlottaison) === 1 ? 'le dernier' : ('les ' + (nbAFinancer - rangFlottaison) + ' derniers')) + ' en l\u2019état.', 'Net capacity exhausted after ' + rangFlottaison + pluriel(rangFlottaison, ' fundable project', ' fundable projects') + ': beyond that, funding means promising without capacity. Drop a project, obtain FTE, or postpone — but do not sign ' + ((nbAFinancer - rangFlottaison) === 1 ? 'the last one' : ('the last ' + (nbAFinancer - rangFlottaison))) + ' as is.'),
      flottaisonChiffre: 'capacité nette ' + CAPACITE_NETTE.toFixed(1).replace('.', ',') + ' ETP · ' + etpEngages.toFixed(1).replace('.', ',') + ' déjà engagés hors comité · ' + rangFlottaison + '/' + nbAFinancer + ' finançables' + (sortisArrete.length ? ' · ' + sortisArrete.length + EF(pluriel(sortisArrete.length, ' sorti par le scénario', ' sortis par le scénario'), ' out by scenario') : ''),
      flotCouleur: rangFlottaison >= nbAFinancer ? GREEN : AMBER,
      pctValeur: pct(wV), pctRisque: pct(wR), pctCout: pct(wC),
      setValeur: majPoids('pValeur'),
      setRisque: majPoids('pRisque'),
      setCout: majPoids('pCout'),
      compteurDecisions: EF(nbDecisions + ' ' + pluriel(nbDecisions, 'décision prise', 'décisions prises'), nbDecisions + ' ' + pluriel(nbDecisions, 'decision taken', 'decisions taken')),
      cloturer: clore,
      libelleCloture: s.etapeComite === 1 ? 'Ouvrir la séance' : (complet ? 'Passer au compte rendu' : 'Décidez les ' + aTrancherComite.length + ' projets'),
      fondCloture: (s.etapeComite === 1 || complet) ? CYAN : 'transparent',
      texteCloture: (s.etapeComite === 1 || complet) ? '#0C0618' : 'rgba(255,255,255,0.6)',
      comiteClos: s.comiteClos,
      actionSeance: s.etapeComite === 1 ? () => this.setState({ etapeComite: 2 }) : clore,
      crResume, crPied, pDerniere,
      contesteVisible: s.decisions.sdsi === 'Reporter' && !sortiParScenario('sdsi'),
      crScenNonTraite: scenEnAttente,
      crScenSur: EF('Scénario soumis · non traité en séance', 'Submitted scenario · not handled in session'),
      crScenTexte: scenEnAttente ? (EF('« ', '“') + nomScenAttente + EF(' » ', '” ') + EF('soumis par ', 'submitted by ') + s.scenSoumis.par + EF(' le ', ' on ') + s.scenSoumis.quand + EF(' n’a pas été arrêté par la séance : rien n’a changé au portefeuille 2026. Il reste à porter à un prochain comité.', ' was not settled by the session: nothing changed in the 2026 portfolio. It remains to be taken to a later committee.')) : '',
      ydePoidsBloque: !droitDe(s, 'arbitrer'), ydePoidsCurseur: droitDe(s, 'arbitrer') ? 'pointer' : 'not-allowed', ydePoidsOpacite: droitDe(s, 'arbitrer') ? '1' : '0.5', ydeEnteteSeance: EF('Comité du 18 septembre · ' + soumis.length + ' ' + pluriel(soumis.length, 'projet soumis', 'projets soumis') + (nbSortisSoumis ? ' · ' + nbSortisSoumis + ' ' + pluriel(nbSortisSoumis, 'sorti par le scénario', 'sortis par le scénario') : '') + ' · ' + nbDecisions + ' ' + pluriel(nbDecisions, 'décision prise', 'décisions prises'), 'Committee of 18 September · ' + soumis.length + ' ' + plurielEn(soumis.length, 'project submitted', 'projects submitted') + (nbSortisSoumis ? ' · ' + nbSortisSoumis + ' left with the scenario' : '') + ' · ' + nbDecisions + ' ' + plurielEn(nbDecisions, 'decision taken', 'decisions taken')),

      etapes,
      import1: s.etapeImport === 1, import2: s.etapeImport === 2, import3: s.etapeImport === 3, import4: s.etapeImport === 4,
      mappings,
      deposer: () => this.setState({ etapeImport: 2 }),
      controler: () => this.setState({ etapeImport: 3 }),
      importer: () => { if (!toutesTraitees) return; this.setState({ etapeImport: 4, qualiteCorrigee: true, importFait: true }); this.tracer(ditEN('Import de portefeuille : ' + PROJETS.length + ' projets, 2 lignes rejetées, ' + nbBrutes + ' ' + pluriel(nbBrutes, 'importée telle quelle', 'importées telles quelles'), 'Portfolio import: ' + PROJETS.length + ' projects, 2 rows rejected, ' + nbBrutes + ' imported as is')); this.confirmer(ditEN(PROJETS.length + ' projets importés', PROJETS.length + ' projects imported'), EF('fiabilité ', 'reliability ') + fiabilite + ' %', EF('les lignes rejetées restent dans le journal d\u2019import', 'rejected rows stay in the import log')); },
      recommencer: () => this.setState({ etapeImport: 1 }),
      allerPortefeuille: () => this.aller('portefeuille'),

      roles,
    };
  }
}
