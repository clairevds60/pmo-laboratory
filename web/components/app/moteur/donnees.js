// Généré par outils/convertir-maquette.mjs depuis la maquette « PMO Lab App v7 » — données et fonctions.
// Pour changer l'écran : modifier la maquette puis relancer la conversion (voir CLAUDE.md).
/* eslint-disable */

import * as React from "react";

const CYAN = '#00D9FF', GREEN = '#10B981', AMBER = '#F59E0B', RED = '#EF4444', BLANC = 'rgba(255,255,255,0.86)';

// ---- bloc commun des correcteurs : identique dans tous les lots, ne jamais le modifier ----
const MOTIF_MIN = 10;
const sansAccent = (t) => String(t == null ? '' : t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
const lireNombre = (brut, min, max) => {
  const t = String(brut == null ? '' : brut).replace(/[\s\u00a0\u202f]/g, '').replace(/\u2212/g, '-').replace(',', '.');
  if (!/^-?(\d+(\.\d+)?|\.\d+)$/.test(t)) return null;
  const n = Number(t);
  if (!isFinite(n) || (min != null && n < min) || (max != null && n > max)) return null;
  return n;
};
const fmtNombre = (n, dec) => {
  const d = dec == null ? 0 : dec;
  const txt = Math.abs(Number(n) || 0).toFixed(d);
  const neg = Number(n) < 0 && Number(txt) !== 0;
  const p = txt.split('.');
  return (neg ? '\u2212' : '') + p[0].replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f') + (p[1] ? ',' + p[1] : '');
};
const fmtSigne = (n, dec) => { const t = fmtNombre(n, dec); return (Number(n) > 0 && /[1-9]/.test(t)) ? '+' + t : t; };
const pluriel = (n, sing, plur) => (Math.abs(Number(n) || 0) < 2 ? sing : plur);
const droitDe = (s, cle) => !!(((s.droits || {})[ROLE_PERSONA[s.persona]] || {})[cle]);
const seuilEtat = (s, cle) => { const r = REGLES_BASE.filter((x) => x.cle === cle)[0]; const v = (s.seuils || {})[cle]; return (typeof v === 'number' && isFinite(v)) ? v : (r ? r.seuil : null); };
const regleEtat = (s, cle) => { const v = (s.reglesActives || {})[cle]; return v === undefined ? true : !!v; };
// ---- fin du bloc commun ----

const GROUPES = {
  pilotage: ['cycle', 'journee'],
  portefeuille: ['portefeuille', 'matrice', 'route'],
  decisions: ['registre', 'arbitrage', 'retro'],
  temps: ['charge', 'cra'],
  economie: ['budget', 'evm', 'benefices'],
};
const EMPILE = { pilotage: true, economie: true };
const RESTREINT = { Contributeur: { economie: ['benefices'], decisions: ['registre'], portefeuille: ['portefeuille', 'route'] } };
const PARENT_ECRAN = {};
Object.keys(GROUPES).forEach((g) => GROUPES[g].forEach((c) => { PARENT_ECRAN[c] = g; }));
function membresGroupe(g, persona) { const r = (RESTREINT[persona] || {})[g]; return r || GROUPES[g] || []; }
function groupeDe(e) { return PARENT_ECRAN[e] || null; }
function visiblePanneau(cible, ecran, persona) {
  const g = groupeDe(ecran);
  if (!g) return cible === ecran;
  const m = membresGroupe(g, persona);
  if (m.indexOf(ecran) === -1) return cible === ecran;
  if (EMPILE[g]) return m.indexOf(cible) !== -1;
  return cible === ecran;
}
const TITRES_GROUPE = { pilotage: 'Pilotage du mois', portefeuille: 'Portefeuille', decisions: 'Décisions', temps: 'Charge & temps', economie: 'Économie du portefeuille' };
const NOM_ONGLET = {
  portefeuille: ['Table', 'tous les projets, ligne à ligne'],
  matrice: ['Matrice', 'valeur × charge'],
  route: ['Calendrier', '12 mois'],
  registre: ['À instruire', 'dossiers en préparation'],
  arbitrage: ['En séance', 'la grille de décision'],
  retro: ['Passées au crible', 'ce que les décisions ont donné'],
  charge: ['Prévu', 'plan de charge et capacité nette'],
  cra: ['Réalisé', 'ce qui a été saisi'],
};
const PROJETS = [
  { id: 'sap', nom: 'Bascule SAP S/4HANA — vague 1', owner: 'Direction industrielle', phase: 'Cutover', etat: 'Dérive', charge: 112, ecart: 14, budget: '5,4 M€', conso: '3,9 M€', consoPct: 72, valeur: 9, risque: 8, cout: 7 },
  { id: 'sirh', nom: 'Refonte SIRH — paie & temps', owner: 'DRH', phase: 'Recette', etat: 'Surveiller', charge: 94, ecart: 3, budget: '3,1 M€', conso: '2,2 M€', consoPct: 71, valeur: 7, risque: 5, cout: 6 },
  { id: 'dc', nom: 'Migration data centre', owner: 'DSI Infrastructure', phase: 'Cadrage', etat: 'Tenu', charge: 41, ecart: -2, budget: '4,2 M€', conso: '0,8 M€', consoPct: 19, valeur: 8, risque: 6, cout: 8 },
  { id: 'sdsi', nom: 'Schéma directeur SI 2027-2030', owner: 'COMEX', phase: 'Scénarios', etat: 'Surveiller', charge: 77, ecart: 6, budget: '0,6 M€', conso: '0,3 M€', consoPct: 50, valeur: 6, risque: 7, cout: 5 },
  { id: 'four', nom: 'Portail fournisseurs', owner: 'Achats', phase: 'Build', etat: 'Tenu', charge: 68, ecart: 0, budget: '1,8 M€', conso: '1,1 M€', consoPct: 61, valeur: 5, risque: 3, cout: 3 },
  { id: 'crm', nom: 'CRM commerce — phase 2', owner: 'Direction commerciale', phase: 'Build', etat: 'Tenu', charge: 55, ecart: -1, budget: '2,3 M€', conso: '1,4 M€', consoPct: 61, valeur: 7, risque: 6, cout: 6 },
  { id: 'data', nom: 'Socle données & reporting', owner: 'DSI Data', phase: 'Recette', etat: 'Surveiller', charge: 88, ecart: 4, budget: '1,2 M€', conso: '0,9 M€', consoPct: 75, valeur: 8, risque: 5, cout: 7 },
  { id: 'cyber', nom: 'Mise en conformité NIS2', owner: 'RSSI', phase: 'Cadrage', etat: 'Dérive', charge: 103, ecart: 9, budget: '0,9 M€', conso: '0,2 M€', consoPct: 22, valeur: 9, risque: 4, cout: 6 },
];

const JALONS_FICHE = {
  sap: [['Cadrage validé', 'Scoping approved', '12.02'], ['Recette métier', 'Business acceptance', '28.08'], ['Bascule en production', 'Go-live', '18.11'], ['Clôture et transfert', 'Closure and handover', '30.11']],
  sirh: [['Cadrage validé', 'Scoping approved', '20.03'], ['Recette métier', 'Business acceptance', '30.09'], ['Bascule en production', 'Go-live', '07.10'], ['Clôture et transfert', 'Closure and handover', '31.10']],
  dc: [['Cadrage validé', 'Scoping approved', '30.09'], ['Salle cible prête', 'Target room ready', '30.10'], ['Bascule en production', 'Go-live', '28.11'], ['Clôture et transfert', 'Closure and handover', '31.12']],
  sdsi: [['Diagnostic validé', 'Assessment approved', '26.06'], ['Scénarios chiffrés', 'Scenarios costed', '04.09'], ['Choix du scénario en comité', 'Scenario chosen in committee', '18.09'], ['Clôture et transfert', 'Closure and handover', '30.09']],
  four: [['Cadrage validé', 'Scoping approved', '15.01'], ['Pilote achats en service', 'Procurement pilot live', '30.04'], ['Lot 1 en production', 'Batch 1 live', '22.07'], ['Clôture et transfert', 'Closure and handover', '30.11']],
  crm: [['Cadrage validé', 'Scoping approved', '15.05'], ['Pilote trois régions en service', 'Three-region pilot live', '30.06'], ['Bascule en production', 'Go-live', '06.11'], ['Clôture et transfert', 'Closure and handover', '15.11']],
  data: [['Cadrage validé', 'Scoping approved', '24.04'], ['Recette métier', 'Business acceptance', '25.09'], ['Bascule en production', 'Go-live', '22.10'], ['Clôture et transfert', 'Closure and handover', '31.10']],
  cyber: [['Cadrage validé', 'Scoping approved', '30.09'], ['Audit de périmètre', 'Scope audit', '20.10'], ['Mise en conformité', 'Compliance reached', '22.12'], ['Clôture et transfert', 'Closure and handover', '31.12']],
};
const PROJET_RISQUE = { sap: 'Bascule SAP', sirh: 'Refonte SIRH', dc: 'Migration data centre', cyber: 'Conformité NIS2' };
const RISQUES = [
  { id: 'r1', nom: 'Reprise de données incomplète', projet: 'Bascule SAP', owner: 'M. Leroy', echeance: '24/09', niveau: 'Critique', retard: false, prob: 4, impact: 5, cibleProb: 2, cibleImpact: 5 },
  { id: 'r2', nom: 'Recette métier non staffée', projet: 'Refonte SIRH', owner: 'A. Diallo', echeance: '30/09', niveau: 'Élevé', retard: false, prob: 4, impact: 4, cibleProb: 2, cibleImpact: 4 },
  { id: 'r3', nom: 'Interface paie non gelée', projet: 'Refonte SIRH', owner: 'C. Meyer', echeance: '02/09', niveau: 'Élevé', retard: true, prob: 3, impact: 4, cibleProb: 1, cibleImpact: 4 },
  { id: 'r4', nom: 'Fenêtre de bascule week-end', projet: 'Bascule SAP', owner: 'M. Leroy', echeance: '12/10', niveau: 'Modéré', retard: false, prob: 2, impact: 3, cibleProb: 1, cibleImpact: 3 },
  { id: 'r5', nom: 'Dépendance opérateur réseau', projet: 'Migration data centre', owner: 'S. Bertin', echeance: '05/09', niveau: 'Modéré', retard: true, prob: 3, impact: 2, cibleProb: 2, cibleImpact: 2 },
  { id: 'r6', nom: 'Audit NIS2 sans périmètre validé', projet: 'Conformité NIS2', owner: 'RSSI', echeance: '20/10', niveau: 'Critique', retard: false, prob: 5, impact: 4, cibleProb: 2, cibleImpact: 4 },
];

const MITIGATIONS = [
  { risque: 'r1', action: 'Rejouer la reprise sur un jeu complet en préproduction', owner: 'M. Leroy', date: '18/09', etat: 'En cours' },
  { risque: 'r1', action: 'Geler le périmètre de données 15 jours avant bascule', owner: 'Direction industrielle', date: '01/10', etat: 'Planifiée' },
  { risque: 'r2', action: 'Ouvrir 2 ETP de renfort recette (externe)', owner: 'A. Diallo', date: '22/09', etat: 'À décider' },
  { risque: 'r2', action: 'Réduire le périmètre de recette aux flux critiques', owner: 'DRH', date: '25/09', etat: 'Planifiée' },
  { risque: 'r3', action: 'Faire signer le gel d\u2019interface par la paie', owner: 'C. Meyer', date: '04/09', etat: 'En retard' },
  { risque: 'r5', action: 'Obtenir un engagement de date écrit de l\u2019opérateur', owner: 'S. Bertin', date: '12/09', etat: 'En cours' },
  { risque: 'r6', action: 'Cadrer le périmètre NIS2 avec le RSSI groupe', owner: 'RSSI', date: '30/09', etat: 'Planifiée' },
  { risque: 'r4', action: 'Réserver la fenêtre d\u2019exploitation auprès de la production', owner: 'M. Leroy', date: '05/10', etat: 'Faite' },
];

const STRATEGIE = [
  { cle: 'budget', nom: 'Budget', objectif: 'Tenir l\u2019enveloppe IT 2026 à 18,0 M€', cible: 18.0, unite: ' M€', sens: 'max', detail: 'Enveloppe votée au COMEX de décembre : 11,0 M€ de CAPEX et 7,0 M€ d\u2019OPEX.' },
  { cle: 'qualite', nom: 'Qualité', objectif: 'Maintenir le SPI portefeuille au-dessus de 0,95', cible: 0.95, unite: '', sens: 'min', detail: 'Tenue des jalons engagés, mesurée sur la valeur acquise.' },
  { cle: 'ressources', nom: 'Ressources', objectif: 'Ne pas dépasser 95 % de la capacité nette', cible: 95, unite: ' %', sens: 'max', detail: 'Charge crête sur 14,4 ETP nets : 18 ETP déclarés, 80 % de disponibilité réelle.' },
];

const LEVIERS = [
  { id: 'l1', type: 'Projet', nom: 'Reporter « Portail fournisseurs » à 2027', capex: -1.1, opex: -0.7, budget: -1.8, qualite: 0, ressources: -14, delai: 'immédiat', note: 'Aucun impact réglementaire, sponsor à prévenir.' },
  { id: 'l2', type: 'Projet', nom: 'Réduire le périmètre de la vague 2 SAP', capex: -0.7, opex: -0.2, budget: -0.9, qualite: 0.02, ressources: -10, delai: '2 semaines', note: 'Deux sites basculent en vague 3, accord industriel requis.' },
  { id: 'l3', type: 'Projet', nom: 'Décaler le jalon de bascule de 4 semaines', capex: 0, opex: 0.1, budget: 0.1, qualite: 0.04, ressources: -6, delai: 'immédiat', note: 'Sort de la fenêtre de gel de fin d\u2019année : à arbitrer.' },
  { id: 'l4', type: 'Projet', nom: 'Sortir « Conformité NIS2 » du portefeuille 2026', capex: -0.3, opex: -0.6, budget: -0.9, qualite: -0.01, ressources: -10, delai: 'immédiat', note: 'Exposition réglementaire assumée : décision COMEX obligatoire.' },
  { id: 'l5', type: 'Ressource', nom: 'Renfort de 2 ETP business analyst (externe)', capex: 0, opex: 0.35, budget: 0.35, qualite: 0.03, ressources: -13, delai: '3 semaines', note: 'Coût externe immédiat, capacité brute portée à 20 ETP (16 nets).' },
  { id: 'l6', type: 'Ressource', nom: 'Réaffecter l\u2019architecte SI du CRM vers SAP', capex: 0, opex: 0, budget: 0, qualite: 0.02, ressources: -4, delai: 'immédiat', note: 'Le CRM glisse de 3 semaines : à valider avec le commerce.' },
  { id: 'l7', type: 'Ressource', nom: 'Internaliser 1 ETP d\u2019intégration', capex: 0.06, opex: -0.18, budget: -0.12, qualite: 0.01, ressources: 0, delai: '2 mois', note: 'Économie sur la durée, sans effet sur la crête de la semaine du 14/09.' },
];


const CHARGE = {
  36: [['Chef de projet A', 96], ['Business analyst', 88], ['Architecte SI', 71], ['PMO', 58], ['Recette métier', 44], ['Développeur intégration', 82]],
  37: [['Chef de projet A', 104], ['Business analyst', 92], ['Architecte SI', 76], ['PMO', 60], ['Recette métier', 51], ['Développeur intégration', 90]],
  38: [['Chef de projet A', 112], ['Business analyst', 96], ['Architecte SI', 74], ['PMO', 61], ['Recette métier', 38], ['Développeur intégration', 101]],
  39: [['Chef de projet A', 108], ['Business analyst', 84], ['Architecte SI', 69], ['PMO', 64], ['Recette métier', 72], ['Développeur intégration', 94]],
  40: [['Chef de projet A', 91], ['Business analyst', 77], ['Architecte SI', 63], ['PMO', 59], ['Recette métier', 86], ['Développeur intégration', 80]],
};

const SEM_DATES = { 36: ['31/08', '04/09'], 37: ['07/09', '11/09'], 38: ['14/09', '18/09'], 39: ['21/09', '25/09'], 40: ['28/09', '02/10'] };
const libSem = (n) => (SEM_DATES[n] ? SEM_DATES[n][0] + ' – ' + SEM_DATES[n][1] : String(n));
const libSemCourt = (n) => (SEM_DATES[n] ? SEM_DATES[n][0] + '–' + SEM_DATES[n][1] : String(n));
const CAPACITE = 18;
const DISPO = 0.80;
const CAPACITE_NETTE = CAPACITE * DISPO;
const RAF_ME = { sap: 2.10, sirh: 0.95, dc: 3.30, sdsi: 0.35, four: 0.62, crm: 0.95, data: 0.40, cyber: 0.85 };
const CRITERES_PORTE = {
  1: ['Un demandeur nommé, joignable et disponible pour l\u2019instruction', 'Le besoin décrit en une page, sans solution imposée', 'Un ordre de grandeur de valeur métier, même large'],
  2: ['Une estimation de charge à ±30 %', 'Les impacts SI, métier et réglementaires identifiés', 'Un sponsor qui accepte de porter le sujet en comité'],
  3: ['Un business case chiffré : bénéfice daté, propriétaire nommé', 'La capacité disponible vérifiée sur la période visée', 'Le coût ventilé en CAPEX et OPEX'],
  4: ['La décision de financement prise et tracée en comité', 'Un chef de projet affecté et informé', 'Le jalon de lancement inscrit à la feuille de route'],
};
const TJM = 650, HEURES_JOUR = 7, ATTENDU_SEMAINE = 35;
const JOURS = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven'];
// Tous les projets qui ont une ligne dans une feuille de temps : leur consommé compte les jours validés de toute l'équipe.
const CRA_PROJETS = ['sap', 'sirh', 'data', 'dc', 'sdsi', 'four', 'crm', 'cyber'];
// Les jours fériés viennent de FERIES_2026 ; « rempli » = mois ouvert à la saisie (pas de saisie sur un mois futur).
const MOIS_CRA = [
  { id: '2026-07', court: 'Juil.', nom: 'juillet 2026', nomEn: 'July 2026', n: 31, premier: 3, rempli: true },
  { id: '2026-08', court: 'Août', nom: 'août 2026', nomEn: 'August 2026', n: 31, premier: 6, rempli: true },
  { id: '2026-09', court: 'Sept.', nom: 'septembre 2026', nomEn: 'September 2026', n: 30, premier: 2, rempli: true, courant: true },
  { id: '2026-10', court: 'Oct.', nom: 'octobre 2026', nomEn: 'October 2026', n: 31, premier: 4, rempli: false },
  { id: '2026-11', court: 'Nov.', nom: 'novembre 2026', nomEn: 'November 2026', n: 30, premier: 7, rempli: false },
];
const CRA_LIGNES = [
  { id: 'sap', cat: 'Projet', nom: 'Bascule SAP S/4HANA — vague 1', imput: 'CAPEX projet' },
  { id: 'sirh', cat: 'Projet', nom: 'Refonte SIRH — paie & temps', imput: 'CAPEX projet' },
  { id: 'data', cat: 'Projet', nom: 'Socle données & reporting', imput: 'CAPEX projet' },
  { id: 'dc', cat: 'Projet', nom: 'Migration data centre', imput: 'CAPEX projet' },
  { id: 'sdsi', cat: 'Projet', nom: 'Schéma directeur SI 2027-2030', imput: 'OPEX projet' },
  { id: 'run', cat: 'Run', nom: 'Run & maintenance applicative', imput: 'OPEX récurrent' },
  { id: 'n3', cat: 'Run', nom: 'Support niveau 3 — incidents', imput: 'OPEX récurrent' },
  { id: 'form', cat: 'Hors production', nom: 'Formation', imput: 'non imputable' },
  { id: 'conges', cat: 'Hors production', nom: 'Congés, RTT, maladie', imput: 'non imputable' },
  { id: 'ferie', cat: 'Hors production', nom: 'Jour férié', imput: 'automatique', auto: true },
];
const CATS_CRA = ['Projet', 'Run', 'Hors production'];
const PROFILS_CRA = [
  { sap: 1 }, { sap: 0.75, run: 0.25 }, { sap: 0.5, sirh: 0.5 }, { sirh: 0.75, n3: 0.25 },
  { data: 0.5, run: 0.5 }, { sap: 0.5, run: 0.25, n3: 0.25 }, { dc: 0.75, sdsi: 0.25 },
  { sirh: 0.5, data: 0.25, run: 0.25 }, { form: 1 }, { conges: 1 },
  { sap: 0.25, sirh: 0.25, data: 0.25, run: 0.25 }, { sirh: 1 }, { data: 0.75, form: 0.25 },
  { run: 0.5, n3: 0.5 }, { dc: 1 }, { sap: 0.75, n3: 0.25 }, { conges: 1 }, { sirh: 0.5, run: 0.5 },
];
const MOTIFS_RENVOI = [
  'Deux jours déclarés sur SAP relèvent du run applicatif : reventilez sur la ligne Run.',
  'La formation n’est pas sur la ligne dédiée : un projet ne porte pas un jour de formation.',
  'Des jours sont imputés sur un projet clos depuis le 31 août.',
];
const CRA_EQUIPE = [
  { nom: 'Marc Leroy', role: 'PMO', jours: 22, etat: 'Validé' },
  { nom: 'Aïcha Diallo', role: 'Chef de projet SIRH', jours: 22, etat: 'Soumis' },
  { nom: 'Cédric Meyer', role: 'Architecte SI', jours: 19.5, etat: 'Renvoyé' },
  { nom: 'Sophie Bertin', role: 'Business analyst', jours: 0, etat: 'Non soumis' },
  { nom: 'Yanis Bouaziz', role: 'Prestataire intégration', jours: 21.75, etat: 'Soumis' },
];
// Historique de départ de la feuille d'Aïcha Diallo : les nombres de jours sont ceux que la feuille calcule
// (jours ouvrés hors fériés ; seuls les jours projet passent en consommé, le run reste à part).
const CRA_HISTO_BASE = {
  '2026-07': [
    { quand: '31.07 · 16:02', qui: 'Aïcha Diallo', quoi: 'Feuille de temps soumise — 22 jours', quoiEn: 'Timesheet submitted — 22 days', type: 'soumis' },
    { quand: '03.08 · 09:15', qui: 'Marc Leroy (manager)', quoi: 'Validée — 11,25 j projet passent en consommé · 4,75 j de run hors projets', quoiEn: 'Approved — 11.25 project days become actuals · 4.75 run days outside projects', type: 'valide' },
  ],
  '2026-08': [
    { quand: '28.08 · 17:12', qui: 'Aïcha Diallo', quoi: 'Feuille de temps soumise — 21 jours', quoiEn: 'Timesheet submitted — 21 days', type: 'soumis' },
    { quand: '29.08 · 09:40', qui: 'Marc Leroy (manager)', quoi: 'Renvoyée pour correction : deux jours SAP relèvent du run applicatif', quoiEn: 'Returned for correction: two SAP days belong to application run', type: 'renvoi' },
    { quand: '30.08 · 11:05', qui: 'Aïcha Diallo', quoi: 'Corrigée et resoumise — 21 jours', quoiEn: 'Corrected and resubmitted — 21 days', type: 'soumis' },
    { quand: '01.09 · 08:20', qui: 'Marc Leroy (manager)', quoi: 'Validée — 13,75 j projet passent en consommé · 4 j de run hors projets', quoiEn: 'Approved — 13.75 project days become actuals · 4 run days outside projects', type: 'valide' },
  ],
};
const RESSOURCES = ['Chef de projet A', 'Business analyst', 'Architecte SI', 'PMO', 'Recette métier', 'Développeur intégration'];
const PLAN_PROJETS = [
  { id: 'sap', court: 'SAP' }, { id: 'sirh', court: 'SIRH' }, { id: 'data', court: 'Data' },
  { id: 'dc', court: 'DC' }, { id: 'sdsi', court: 'SDSI' },
];
const PLAN_BASE = {
  'Chef de projet A': [70, 30, 12, 0, 0],
  'Business analyst': [40, 46, 10, 0, 0],
  'Architecte SI': [30, 14, 20, 10, 0],
  'PMO': [20, 15, 11, 5, 10],
  'Recette métier': [8, 30, 0, 0, 0],
  'Développeur intégration': [55, 26, 20, 0, 0],
};
const RAF_BASE = { sap: 42, sirh: 28, data: 18, dc: 55, sdsi: 12 };
const CONSO_BASE = { sap: 3.90, sirh: 2.20, dc: 0.80, sdsi: 0.30, four: 1.10, crm: 1.40, data: 0.90, cyber: 0.20 };
const PERMISSIONS = [
  { cle: 'lire', nom: 'Lire' }, { cle: 'cra', nom: 'Feuille de temps' }, { cle: 'validerCra', nom: 'Valider' },
  { cle: 'fiche', nom: 'Fiche' }, { cle: 'challenger', nom: 'Challenger' },
  { cle: 'saisir', nom: 'Projet' }, { cle: 'arbitrer', nom: 'Arbitrer' },
  { cle: 'porte', nom: 'Porte' }, { cle: 'deposer', nom: 'D\u00e9poser' }, { cle: 'param', nom: 'Admin' }, { cle: 'exporter', nom: 'Export' },
];
const CP_PROJET = {
  sap: 'C\u00e9dric Meyer', sirh: 'A\u00efcha Diallo', dc: 'Yanis Bouaziz', sdsi: 'Marc Leroy',
  four: 'Sophie Bertin', crm: 'Sophie Bertin', data: 'A\u00efcha Diallo', cyber: 'C\u00e9dric Meyer',
};
const MOI = { 'PMO': 'Marc Leroy', 'Contributeur': 'A\u00efcha Diallo', 'Direction': 'H\u00e9l\u00e8ne Roux', 'Demandeur': 'R\u00e9mi Fauvel' };
const ROLE_MOI = { 'PMO': 'PMO', 'Contributeur': 'Chef de projet / PO', 'Direction': 'Direction', 'Demandeur': 'Directeur des services terrain' };
const CHAMPS_FICHE = [
  { cle: 'sponsor', nom: 'Sponsor m\u00e9tier nomm\u00e9', pourquoi: 'sans sponsor, aucun arbitrage n\u2019est opposable' },
  { cle: 'perimetre', nom: 'P\u00e9rim\u00e8tre \u00e9crit \u2014 ce qui est dedans, ce qui est dehors', pourquoi: 'un p\u00e9rim\u00e8tre implicite se ren\u00e9gocie \u00e0 chaque comit\u00e9' },
  { cle: 'enjeu', nom: 'Enjeu du blueprint rattach\u00e9', pourquoi: 'sans lien, le projet sort de l\u2019\u00e9tat vis\u00e9' },
  { cle: 'benefice', nom: 'B\u00e9n\u00e9fice attendu, chiffr\u00e9 et dat\u00e9', pourquoi: 'un b\u00e9n\u00e9fice sans date de mesure ne sera jamais constat\u00e9' },
  { cle: 'jalons', nom: 'Jalons dat\u00e9s jusqu\u2019\u00e0 la mise en service', pourquoi: 'la feuille de route se construit dessus' },
  { cle: 'raf', nom: 'Reste \u00e0 faire r\u00e9estim\u00e9 ce mois', pourquoi: 'l\u2019atterrissage en d\u00e9pend directement' },
  { cle: 'risques', nom: 'Risques instruits, mitigation et date', pourquoi: 'un risque sans action est une opinion' },
  { cle: 'dependances', nom: 'D\u00e9pendances d\u00e9clar\u00e9es vers les autres projets', pourquoi: 'les d\u00e9pendances non dites font les retards' },
];
const FICHE_BASE = {
  sap: ['sponsor', 'perimetre', 'enjeu', 'jalons', 'risques'],
  sirh: ['sponsor', 'perimetre', 'enjeu', 'benefice', 'jalons', 'raf', 'risques'],
  data: ['sponsor', 'perimetre', 'enjeu', 'benefice', 'jalons', 'raf', 'risques', 'dependances'],
  dc: ['sponsor', 'perimetre', 'enjeu', 'jalons'],
  sdsi: ['sponsor', 'perimetre'],
  four: ['sponsor', 'perimetre', 'enjeu', 'benefice', 'jalons', 'risques'],
  crm: ['sponsor', 'perimetre', 'enjeu', 'jalons', 'risques', 'dependances'],
  cyber: ['sponsor', 'enjeu', 'jalons'],
};
const CHALLENGES_BASE = {
  sap: { jalons: 'Les jalons s\u2019arr\u00eatent \u00e0 la recette : la date de mise en service manque.' },
  sirh: { benefice: 'Le b\u00e9n\u00e9fice est chiffr\u00e9 mais sa date de mesure est pass\u00e9e sans mesure.' },
};
const MOTIFS_CHALLENGE = [
  'Renseign\u00e9 mais non dat\u00e9 : sans date, ce n\u2019est pas opposable en comit\u00e9.',
  'La valeur saisie n\u2019est pas justifi\u00e9e : d\u2019o\u00f9 vient-elle ?',
  'Incoh\u00e9rent avec la d\u00e9cision du dernier comit\u00e9 \u2014 \u00e0 reprendre.',
];
const UTILISATEURS = [
  { nom: 'Claire Van De Sype', role: 'Administrateur', perimetre: 'Tous portefeuilles', actif: true, vu: 'à l\u2019instant' },
  { nom: 'Marc Leroy', role: 'PMO', perimetre: 'Industrie · Pharma', actif: true, vu: 'il y a 2 h' },
  { nom: 'Aïcha Diallo', role: 'Contributeur projet', perimetre: 'Refonte SIRH · Socle données', actif: true, vu: 'hier' },
  { nom: 'Cédric Meyer', role: 'Contributeur projet', perimetre: 'Bascule SAP · NIS2', actif: true, vu: 'il y a 3 j' },
  { nom: 'Sophie Bertin', role: 'Contributeur projet', perimetre: 'Portail fournisseurs · CRM', actif: true, vu: 'il y a 5 h' },
  { nom: 'Direction financière', role: 'Lecteur', perimetre: 'Tous portefeuilles', actif: true, vu: 'il y a 1 j' },
  { nom: 'Hélène Roux', role: 'Direction', perimetre: 'Tous portefeuilles', actif: true, vu: 'il y a 2 j' },
  { nom: 'Rémi Fauvel', role: 'Demandeur métier', perimetre: 'Services terrain', actif: true, vu: 'il y a 6 h' },
  { nom: 'Yanis Bouaziz', role: 'Contributeur projet', perimetre: 'Migration data centre', actif: true, vu: 'il y a 4 h' },
  { nom: 'Prestataire intégrateur', role: 'Contributeur projet', perimetre: 'Bascule SAP', actif: false, vu: 'il y a 46 j' },
];
const AUDIT = [
  { quand: '09.09 · 11:42', quoi: 'Droit « Arbitrer » retiré au rôle Contributeur projet', qui: 'Claire V.' },
  { quand: '08.09 · 16:20', quoi: 'Compte « Prestataire intégrateur » suspendu (fin de mission)', qui: 'Claire V.' },
  { quand: '05.09 · 09:07', quoi: 'Délégation d\u2019arbitrage à Marc Leroy jusqu\u2019au 30.09', qui: 'Claire V.' },
  { quand: '02.09 · 14:55', quoi: 'Pondérations d\u2019arbitrage modifiées : valeur 35 % → 40 %', qui: 'Claire V.' },
];

const EXPO = {
  r1: { impact: 1.20, cout: 0.18 }, r2: { impact: 0.45, cout: 0.16 }, r3: { impact: 0.30, cout: 0.02 },
  r4: { impact: 0.25, cout: 0.09 }, r5: { impact: 0.15, cout: 0.03 }, r6: { impact: 0.90, cout: 0.12 },
};
const NATURE = { sap: 'Efficacité', sirh: 'Efficacité', dc: 'Dette technique', sdsi: 'Croissance', four: 'Croissance', crm: 'Croissance', data: 'Dette technique', cyber: 'Réglementaire' };
const CIBLE_MIX = { 'Réglementaire': 15, 'Dette technique': 25, 'Efficacité': 35, 'Croissance': 25 };
const MIX_COULEUR = { 'Réglementaire': RED, 'Dette technique': AMBER, 'Efficacité': CYAN, 'Croissance': GREEN };
const ATTENTE = { sap: 31, sirh: 24, dc: 12, sdsi: 47, four: 9 };

const ETP = { sap: 4.5, sirh: 3, dc: 2, sdsi: 1, four: 2, crm: 2, data: 1.5, cyber: 1.5 }; // 17,5 ETP demandés pour 14,4 nets : 122 %

const ROUTE = {
  sap:   { debut: 1,  duree: 10, jalon: 10.5, vague: 1 },
  sirh:  { debut: 2,  duree: 8, jalon: 9.2,  vague: 1 },
  dc:    { debut: 6,  duree: 6,  jalon: 10.9, vague: 2 },
  sdsi:  { debut: 5,  duree: 4, jalon: 8.6,  vague: 2 },
  four:  { debut: 0,  duree: 7,   jalon: 6.7,  vague: 1 },
  crm:   { debut: 4,  duree: 6.5, jalon: 10.2, vague: 2 },
  data:  { debut: 3,  duree: 7, jalon: 9.7,  vague: 1, dep: 'crm' }, // dep : projet amont (le socle reçoit les données du CRM) ; s'il glisse, le socle glisse d'autant
  cyber: { debut: 7,  duree: 5, jalon: 11.7, vague: 2 },
};

const EVM = {
  sap:   { pv: 4.0, ev: 3.4, ac: 3.9 }, sirh: { pv: 2.2, ev: 2.1, ac: 2.2 },
  dc:    { pv: 0.7, ev: 0.75, ac: 0.8 }, sdsi: { pv: 0.35, ev: 0.30, ac: 0.30 },
  four:  { pv: 1.1, ev: 1.1, ac: 1.1 }, crm:  { pv: 1.5, ev: 1.45, ac: 1.4 },
  data:  { pv: 0.95, ev: 0.85, ac: 0.90 }, cyber: { pv: 0.30, ev: 0.20, ac: 0.20 },
};

const SPONSORS_POSSIBLES = [['—', '—'], ['R. Fauvel — directeur des services terrain', 'R. Fauvel — director of field services'], ['L. Bruneau — directeur industriel', 'L. Bruneau — industrial director'], ['S. Kacem — directrice financière', 'S. Kacem — chief financial officer'], ['H. Roux — directrice générale adjointe', 'H. Roux — deputy chief executive']];
const CANAUX_POSSIBLES = [['—', '—'], ['Atelier terrain', 'Field workshop'], ['Comité métier services', 'Services business committee'], ['Note de service', 'Internal memo'], ['Revue qualité', 'Quality review'], ['Demande directe au PMO', 'Direct request to the PMO']];
const ENJEUX_POSSIBLES = [['—', '—'], ['Réduire le délai entre l\u2019acte et sa trace', 'Shorten the gap between the act and its record'], ['Maîtrise du risque industriel', 'Industrial risk under control'], ['Conformité réglementaire tenue sans dette', 'Regulatory compliance held without debt'], ['Autonomie des métiers sur leurs données', 'Business autonomy over their own data'], ['Tenir les engagements extra-financiers', 'Hold the non-financial commitments']];
const ORDRES_VALEUR = [['—', '—'], ['moins de 0,1 M€', 'less than €0.1M'], ['de 0,1 à 0,5 M€', 'from €0.1M to €0.5M'], ['de 0,5 à 2 M€', 'from €0.5M to €2M'], ['plus de 2 M€', 'more than €2M']];
const IMPACTS_POSSIBLES = [['SI', 'IT'], ['Métier', 'Business'], ['Réglementaire', 'Regulatory'], ['RH', 'HR'], ['Achats', 'Procurement']];
const CHAMPS_DEPOT = [
  { groupe: 0, cle: 'intitule', type: 'texte', nom: ['Intitulé de la demande', 'Request title'], aide: ['Ce que vous voulez obtenir, pas la solution technique.', 'What you want to obtain, not the technical solution.'], exemple: ['ex. Saisie des interventions sur le terrain', 'e.g. Job entry in the field'] },
  { groupe: 0, cle: 'canal', type: 'choix', options: 'CANAUX_POSSIBLES', nom: ['Par quel canal la demande arrive', 'Through which channel the request arrives'], aide: ['Le canal est tracé : il dit devant quelle instance la demande a déjà été évoquée.', 'The channel is recorded: it says which body has already discussed the request.'] },
  { groupe: 0, cle: 'probleme', type: 'long', nom: ['Le problème constaté', 'The problem observed'], aide: ['Une page maximum, des faits datés et chiffrés si vous en avez.', 'One page maximum, dated and quantified facts if you have them.'], exemple: ['ex. Les techniciens saisissent le soir, de mémoire, sur un poste partagé.', 'e.g. Technicians enter data in the evening, from memory, on a shared workstation.'] },
  { groupe: 0, cle: 'sansRien', type: 'long', nom: ['Ce qui se passe si on ne fait rien', 'What happens if nothing is done'], aide: ['C\u2019est ce qui décide de l\u2019ordre de passage, plus que le bénéfice annoncé.', 'This decides the order of play, more than the announced benefit.'], exemple: ['ex. La facturation reste décalée de deux jours et le stock n\u2019est jamais juste.', 'e.g. Invoicing stays two days behind and stock is never accurate.'] },
  { groupe: 1, cle: 'ordre', type: 'choix', options: 'ORDRES_VALEUR', nom: ['Ordre de grandeur de la valeur métier', 'Order of magnitude of the business value'], aide: ['Un ordre de grandeur large suffit : il sera repris et challengé à l\u2019instruction.', 'A broad order of magnitude is enough: it will be taken up and challenged at assessment.'] },
  { groupe: 1, cle: 'utilisateurs', type: 'nombre', nom: ['Utilisateurs touchés', 'Users affected'], aide: ['Le nombre de personnes qui changent de geste, pas le nombre de comptes ouverts.', 'The number of people whose work changes, not the number of accounts opened.'] },
  { groupe: 1, cle: 'enjeu', type: 'choix', options: 'ENJEUX_POSSIBLES', nom: ['Enjeu du blueprint visé', 'Blueprint stake targeted'], aide: ['Une demande qui ne rapproche d\u2019aucun état cible peut passer, mais ce sera un choix assumé.', 'A request that gets closer to no target state can pass, but it will be a deliberate choice.'] },
  { groupe: 2, cle: 'charge', type: 'texte', nom: ['Estimation de charge à ±30 %', 'Effort estimate at ±30%'], aide: ['En jours-homme, tous métiers confondus. L\u2019instruction affinera.', 'In person-days, all trades included. Assessment will refine it.'], exemple: ['ex. 150 j/h', 'e.g. 150 person-days'] },
  { groupe: 2, cle: 'impacts', type: 'multi', options: 'IMPACTS_POSSIBLES', nom: ['Impacts identifiés', 'Impacts identified'], aide: ['Cochez ce que la demande touche, même sans savoir comment.', 'Tick what the request touches, even without knowing how.'] },
  { groupe: 2, cle: 'sponsor', type: 'choix', options: 'SPONSORS_POSSIBLES', nom: ['Sponsor métier qui accepte de porter le sujet', 'Business sponsor who agrees to carry the topic'], aide: ['Sans sponsor nommé, aucune décision ne sera opposable six mois plus tard.', 'With no named sponsor, no decision will hold up six months later.'] },
];
const GROUPES_DEPOT = [
  { gate: 0, titre: ['Pour déposer la demande', 'To file the request'], sous: ['Quatre champs. En dessous, la demande n\u2019est pas recevable et n\u2019entre pas dans le circuit.', 'Four fields. Below that, the request is not admissible and does not enter the process.'] },
  { gate: 1, titre: ['Pour passer la porte G1 · Cadrage', 'To pass gate G1 · Framing'], sous: ['Vous pouvez déposer sans, et compléter ensuite : la demande attendra à G0.', 'You can file without them and complete later: the request will wait at G0.'] },
  { gate: 2, titre: ['Pour passer la porte G2 · Faisabilité', 'To pass gate G2 · Feasibility'], sous: ['Renseigné maintenant, cela évite un aller-retour de trois semaines avec le PMO.', 'Filled in now, this avoids a three-week round trip with the PMO.'] },
];
// nomEn : le nom de la porte dans une page anglaise, y compris au milieu d'une phrase (« Cross gate G2 — Feasibility »).
// G1 se dit « Framing », comme dans le dictionnaire anglais (phase « Cadrage ») et dans GROUPES_DEPOT.
const PORTES = [
  { code: 'G0', nom: 'Idée', nomEn: 'Idea' }, { code: 'G1', nom: 'Cadrage', nomEn: 'Framing' }, { code: 'G2', nom: 'Faisabilité', nomEn: 'Feasibility' },
  { code: 'G3', nom: 'Engagement', nomEn: 'Commitment' }, { code: 'G4', nom: 'Lancé', nomEn: 'Launched' },
];

// ---------- grilles de notation des demandes ----------
const GRILLE_VALEUR = [
  ['Bénéfice métier chiffré', 'Quantified business benefit', 40],
  ['Enjeu réglementaire ou risque évité', 'Regulatory stake or risk avoided', 25],
  ['Utilisateurs touchés', 'Users affected', 20],
  ['Contribution à un enjeu du blueprint', 'Contribution to a blueprint stake', 15],
];
const GRILLE_COUT = [
  ['Charge interne', 'Internal effort', 35],
  ['Achat externe et licences', 'External purchase and licences', 30],
  ['Run annuel ajouté', 'Added annual run', 20],
  ['Complexité d\u2019intégration', 'Integration complexity', 15],
];
const DEMANDE_DETAIL = {
  d1: {
    canal: ['Note de la direction financière', 'Note from the finance department'], date: '11.05.2026',
    sponsor: 'S. Kacem — directrice financière', instance: ['Comité financier du 19.05', 'Finance committee of 19.05'],
    probleme: ['Quarante mille factures fournisseurs traitées à la main chaque année, dans quatre entités qui ne saisissent pas de la même façon.', 'Forty thousand supplier invoices handled manually every year, across four entities that do not enter data the same way.'],
    sansRien: ['La facturation électronique devient obligatoire : sans projet, l\u2019entreprise est non conforme à l\u2019échéance légale.', 'Electronic invoicing becomes mandatory: with no project, the company is non-compliant at the legal deadline.'],
    enjeu: ['Conformité réglementaire tenue sans dette', 'Regulatory compliance held without debt'],
    budget: '1,2 M€', run: '0,10 M€/an', phase: ['Cadrage', 'Framing'],
    notesV: [9, 8, 6, 8],
    preuvesV: [['0,9 M€ de charge de saisie évitée par an, chiffrée par le contrôle de gestion', '€0.9M of data-entry effort avoided per year, costed by management control'], ['Échéance légale de facturation électronique', 'Legal e-invoicing deadline'], ['320 utilisateurs comptables et acheteurs', '320 accounting and purchasing users'], ['Porte l\u2019enjeu conformité du blueprint', 'Carries the blueprint compliance stake']],
    sourcesV: ['Contrôle de gestion — dossier du 04.05', 'Direction juridique', 'DRH — effectifs comptables', 'Blueprint · enjeu 3'],
    notesC: [3, 4, 2, 3],
    preuvesC: [['180 j/h internes, dont 60 de recette métier', '180 internal person-days, 60 of them business testing'], ['Éditeur retenu au catalogue groupe', 'Vendor already on the group catalogue'], ['Maintenance incluse trois ans', 'Maintenance included for three years'], ['Deux interfaces ERP, toutes deux documentées', 'Two ERP interfaces, both documented']],
    sourcesC: ['Chiffrage DSI applicatifs', 'Achats — grille catalogue', 'Contrat éditeur', 'Architecture SI'],
    etapes: [['11.05', ['Demande déposée', 'Request filed'], 'fait'], ['19.05', ['Recevabilité confirmée en comité financier', 'Admissibility confirmed in finance committee'], 'fait'], ['02.06', ['Cadrage et chiffrage rendus', 'Framing and costing delivered'], 'fait'], ['—', ['Faisabilité technique à instruire', 'Technical feasibility to assess'], 'attente']],
  },
  d2: {
    canal: ['Demande DRH via le formulaire interne', 'HR request through the internal form'], date: '24.06.2026',
    sponsor: 'A. Diallo — DRH adjointe', instance: ['Comité RH du 30.06', 'HR committee of 30.06'],
    probleme: ['Sept demandes RH sur dix passent par un mail au service paie, sans trace ni délai engagé.', 'Seven out of ten HR requests go through an email to payroll, with no trace and no committed lead time.'],
    sansRien: ['Le service paie reste le guichet unique de 2 400 salariés, et le SIRH livré en 2026 n\u2019est pas utilisé en libre-service.', 'Payroll remains the single desk for 2,400 employees, and the SIRH delivered in 2026 is not used in self-service.'],
    enjeu: ['Autonomie des métiers sur leurs données', 'Business autonomy over their own data'],
    budget: '0,7 M€', run: '0,06 M€/an', phase: ['Cadrage', 'Framing'],
    notesV: [6, 3, 9, 7],
    preuvesV: [['0,4 ETP paie libérés, estimation non encore validée', '0.4 payroll FTE freed, estimate not yet validated'], ['Aucune obligation, un simple engagement de service', 'No obligation, just a service commitment'], ['2 400 salariés, tous sites', '2,400 employees, all sites'], ['Prolonge le SIRH déjà livré', 'Extends the SIRH already delivered']],
    sourcesV: ['DRH — volumétrie des demandes', 'Direction juridique', 'DRH — effectifs', 'Blueprint · enjeu 5'],
    notesC: [5, 3, 3, 4],
    preuvesC: [['240 j/h, dont 90 de reprise de données', '240 person-days, 90 of them data migration'], ['Module éditeur du SIRH en place', 'Add-on module of the existing SIRH'], ['Hébergement mutualisé', 'Shared hosting'], ['Une interface paie, gelée pendant la bascule', 'One payroll interface, frozen during cutover']],
    sourcesC: ['Chiffrage DSI SIRH', 'Contrat éditeur SIRH', 'DSI Infrastructure', 'Architecture SI'],
    etapes: [['24.06', ['Demande déposée', 'Request filed'], 'fait'], ['30.06', ['Recevabilité confirmée', 'Admissibility confirmed'], 'fait'], ['—', ['Cadrage et chiffrage à produire', 'Framing and costing to produce'], 'attente']],
  },
  d3: {
    canal: ['Saisine DSI Data', 'Referral from IT Data'], date: '03.04.2026',
    sponsor: 'M. Okonjo — responsable données', instance: ['Comité d\u2019architecture du 14.04', 'Architecture committee of 14.04'],
    probleme: ['Onze reportings produits en parallèle sur trois bases qui ne donnent pas le même chiffre d\u2019affaires.', 'Eleven reports produced in parallel on three databases that do not give the same revenue figure.'],
    sansRien: ['Chaque comité continue d\u2019arbitrer sur des chiffres discutés en séance au lieu d\u2019être discutés avant.', 'Every committee keeps arbitrating on figures debated in session instead of before it.'],
    enjeu: ['Une donnée de pilotage unique et datée', 'A single, dated steering dataset'],
    budget: '2,4 M€', run: '0,22 M€/an', phase: ['Cadrage', 'Framing'],
    notesV: [9, 7, 9, 10],
    preuvesV: [['1,6 M€ de doublons de production de reporting', '€1.6M of duplicated reporting production'], ['Piste d\u2019audit exigée par les commissaires aux comptes', 'Audit trail required by the statutory auditors'], ['Tous les comités et 140 utilisateurs métier', 'All committees and 140 business users'], ['Socle de quatre enjeux du blueprint', 'Foundation for four blueprint stakes']],
    sourcesV: ['Contrôle de gestion', 'Commissaires aux comptes — lettre 2025', 'DSI Data — inventaire des usages', 'Blueprint · enjeux 1, 2, 4, 6'],
    notesC: [8, 6, 7, 8],
    preuvesC: [['620 j/h, dont 180 de qualité de données', '620 person-days, 180 of them data quality'], ['Plateforme cloud et deux intégrateurs', 'Cloud platform and two integrators'], ['Stockage et calcul facturés à l\u2019usage', 'Storage and compute billed on usage'], ['Neuf systèmes sources, quatre sans API', 'Nine source systems, four without an API']],
    sourcesC: ['Chiffrage DSI Data', 'Achats — appel d\u2019offres 2026', 'Devis fournisseur cloud', 'Architecture SI — cartographie'],
    etapes: [['03.04', ['Saisine déposée', 'Referral filed'], 'fait'], ['14.04', ['Recevabilité confirmée', 'Admissibility confirmed'], 'fait'], ['06.05', ['Cadrage et chiffrage rendus', 'Framing and costing delivered'], 'fait'], ['28.05', ['Faisabilité technique validée', 'Technical feasibility validated'], 'fait'], ['—', ['Décision d\u2019engagement attendue en comité', 'Commitment decision awaited in committee'], 'attente']],
  },
  d4: {
    canal: ['Demande de la direction industrielle', 'Request from industrial operations'], date: '19.05.2026',
    sponsor: 'L. Bruneau — directeur industriel', instance: ['Revue qualité du 27.05', 'Quality review of 27.05'],
    probleme: ['La traçabilité atelier tient sur des classeurs papier : un rappel client se reconstitue en trois jours.', 'Shop-floor traceability lives in paper binders: a customer recall takes three days to reconstruct.'],
    sansRien: ['Le risque n\u2019est pas le coût mais le délai de réponse en cas de non-conformité constatée.', 'The risk is not the cost but the response time if a non-conformity is found.'],
    enjeu: ['Maîtrise du risque industriel', 'Industrial risk under control'],
    budget: '1,1 M€', run: '0,09 M€/an', phase: ['Cadrage', 'Framing'],
    notesV: [7, 8, 5, 6],
    preuvesV: [['Délai de reconstitution ramené de trois jours à deux heures', 'Reconstruction time cut from three days to two hours'], ['Exigence client dans deux contrats majeurs', 'Customer requirement in two major contracts'], ['210 opérateurs et 12 responsables qualité', '210 operators and 12 quality managers'], ['Sert l\u2019enjeu risque industriel', 'Serves the industrial risk stake']],
    sourcesV: ['Direction qualité — mesure 2025', 'Contrats clients A et B', 'Direction industrielle — effectifs', 'Blueprint · enjeu 7'],
    notesC: [5, 5, 4, 6],
    preuvesC: [['260 j/h, dont 70 sur site', '260 person-days, 70 of them on site'], ['Terminaux durcis et licences atelier', 'Ruggedised terminals and shop-floor licences'], ['Maintenance des terminaux', 'Terminal maintenance'], ['Deux automates sans interface standard', 'Two PLCs with no standard interface']],
    sourcesC: ['Chiffrage DSI industrie', 'Achats — devis matériel', 'Services généraux', 'Architecture SI'],
    etapes: [['19.05', ['Demande déposée', 'Request filed'], 'fait'], ['27.05', ['Recevabilité confirmée en revue qualité', 'Admissibility confirmed in quality review'], 'fait'], ['12.06', ['Cadrage et chiffrage rendus', 'Framing and costing delivered'], 'fait'], ['—', ['Faisabilité technique à instruire', 'Technical feasibility to assess'], 'attente']],
  },
  d5: {
    canal: ['Atelier terrain du 02.07', 'Field workshop of 02.07'], date: '02.07.2026',
    sponsor: 'R. Fauvel — directeur des services terrain', instance: ['Comité métier services du 08.07', 'Services business committee of 08.07'],
    probleme: ['Les 140 techniciens saisissent leurs interventions le soir, de mémoire, sur un poste partagé à l\u2019agence. Un quart des comptes rendus arrive à plus de 48 heures, et les pièces posées sont ressaisies une seconde fois par l\u2019atelier.', 'The 140 technicians enter their jobs in the evening, from memory, on a shared workstation at the branch. A quarter of the reports arrive more than 48 hours late, and the parts fitted are re-entered a second time by the workshop.'],
    sansRien: ['La facturation client reste décalée de deux jours et le stock de pièces n\u2019est jamais juste : ce n\u2019est pas un risque, c\u2019est une perte de marge acceptée depuis quatre ans.', 'Customer invoicing stays two days behind and the parts stock is never accurate: this is not a risk, it is a margin loss accepted for four years.'],
    enjeu: ['Réduire le délai entre l\u2019acte et sa trace', 'Shorten the gap between the act and its record'],
    budget: '0,45 M€', run: '0,08 M€/an', phase: ['Cadrage', 'Framing'],
    notesV: [5, 1, 8, 7],
    preuvesV: [['0,4 ETP de ressaisie évitée et deux jours de facturation gagnés — gain estimé par les services terrain, pas encore validé par le contrôle de gestion', '0.4 FTE of re-entry avoided and two days of invoicing gained — benefit estimated by field services, not yet validated by management control'], ['Aucune obligation réglementaire ; la demande ne couvre aucun risque identifié au registre', 'No regulatory obligation; the request covers no risk listed in the register'], ['140 techniciens, soit la totalité des services terrain', '140 technicians, that is all of field services'], ['Alimente l\u2019enjeu « donnée à la source » du blueprint, sans le porter seul', 'Feeds the blueprint stake “data at source”, without carrying it alone']],
    sourcesV: ['Services terrain — relevé de tournées mai-juin', 'Registre des risques — aucune entrée', 'DRH — effectif technique', 'Blueprint · enjeu 4'],
    notesC: [4, 3, 5, 4],
    preuvesC: [['150 j/h, dont 40 de recette sur le terrain', '150 person-days, 40 of them field testing'], ['Développement mobile sous-traité, pas de licence éditeur', 'Mobile development subcontracted, no vendor licence'], ['Flotte à administrer, comptes stores et MDM : c\u2019est le poste qui pèse le plus dans la durée', 'A fleet to administer, store accounts and MDM: the heaviest line over time'], ['Une interface avec la GMAO, documentée mais non testée hors ligne', 'One interface with the maintenance system, documented but never tested offline']],
    sourcesC: ['Chiffrage DSI mobilité', 'Achats — trois devis comparés', 'DSI Infrastructure — coût MDM par poste', 'Architecture SI — fiche GMAO'],
    etapes: [['02.07', ['Demande déposée à l\u2019atelier terrain', 'Request filed at the field workshop'], 'fait'], ['08.07', ['Recevabilité confirmée en comité métier', 'Admissibility confirmed in business committee'], 'fait'], ['—', ['Cadrage et chiffrage à produire : c\u2019est ce qui manque pour passer la porte', 'Framing and costing to produce: this is what is missing to pass the gate'], 'attente']],
  },
  d6: {
    canal: ['Demande de la direction juridique', 'Request from the legal department'], date: '28.03.2026',
    sponsor: 'C. Vasseur — directrice juridique', instance: ['Comité juridique du 07.04', 'Legal committee of 07.04'],
    probleme: ['Douze cents contrats signés par an en circulation papier, avec une moyenne de onze jours entre l\u2019envoi et le retour signé.', 'Twelve hundred contracts signed a year circulating on paper, averaging eleven days between sending and signed return.'],
    sansRien: ['Le délai de signature reste le premier motif de retard sur les mises en service clients.', 'Signature lead time remains the top cause of delay on customer go-lives.'],
    enjeu: ['Raccourcir les cycles de décision', 'Shorten decision cycles'],
    budget: '0,3 M€', run: '0,04 M€/an', phase: ['Cadrage', 'Framing'],
    notesV: [6, 7, 5, 4],
    preuvesV: [['Onze jours ramenés à deux, mesurés sur un pilote de 40 contrats', 'Eleven days down to two, measured on a 40-contract pilot'], ['Valeur probante exigée par la direction juridique', 'Evidential value required by the legal department'], ['180 signataires internes', '180 internal signatories'], ['Contribue sans porter d\u2019enjeu à lui seul', 'Contributes without carrying a stake on its own']],
    sourcesV: ['Pilote juridique du 1er trimestre', 'Direction juridique', 'Direction juridique — habilitations', 'Blueprint · enjeu 2'],
    notesC: [2, 3, 1, 2],
    preuvesC: [['70 j/h, sans reprise de données', '70 person-days, no data migration'], ['Abonnement à l\u2019usage, prestataire qualifié', 'Usage-based subscription, qualified provider'], ['Aucun serveur ajouté', 'No server added'], ['Deux interfaces légères vers la GED', 'Two light interfaces to the document store']],
    sourcesC: ['Chiffrage DSI applicatifs', 'Achats — grille tarifaire', 'DSI Infrastructure', 'Architecture SI'],
    etapes: [['28.03', ['Demande déposée', 'Request filed'], 'fait'], ['07.04', ['Recevabilité confirmée', 'Admissibility confirmed'], 'fait'], ['21.04', ['Cadrage et chiffrage rendus', 'Framing and costing delivered'], 'fait'], ['15.05', ['Faisabilité technique validée', 'Technical feasibility validated'], 'fait'], ['—', ['Décision d\u2019engagement attendue en comité', 'Commitment decision awaited in committee'], 'attente']],
  },
  d7: {
    canal: ['Demande de la direction immobilière', 'Request from real estate management'], date: '16.06.2026',
    sponsor: 'H. Marchand — directeur immobilier', instance: ['Comité RSE du 24.06', 'CSR committee of 24.06'],
    probleme: ['Vingt-deux sites facturés au relevé annuel, sans aucune mesure intermédiaire exploitable.', 'Twenty-two sites billed on an annual meter reading, with no usable intermediate measurement.'],
    sansRien: ['L\u2019entreprise s\u2019engage sur une trajectoire carbone qu\u2019elle ne sait pas mesurer avant la fin de l\u2019exercice.', 'The company commits to a carbon trajectory it cannot measure before year end.'],
    enjeu: ['Tenir les engagements extra-financiers', 'Hold the non-financial commitments'],
    budget: '0,9 M€', run: '0,12 M€/an', phase: ['Cadrage', 'Framing'],
    notesV: [8, 6, 4, 9],
    preuvesV: [['0,6 M€ d\u2019économie d\u2019énergie sur trois ans, scénario prudent', '€0.6M of energy savings over three years, cautious scenario'], ['Obligation de reporting extra-financier', 'Non-financial reporting obligation'], ['22 sites, 30 gestionnaires', '22 sites, 30 managers'], ['Seul projet qui porte l\u2019enjeu carbone', 'The only project carrying the carbon stake']],
    sourcesV: ['Direction immobilière — étude 2026', 'Direction financière — CSRD', 'Direction immobilière', 'Blueprint · enjeu 6'],
    notesC: [6, 7, 5, 6],
    preuvesC: [['290 j/h, dont 90 de déploiement sur site', '290 person-days, 90 of them on-site rollout'], ['Capteurs, passerelles et plateforme', 'Sensors, gateways and platform'], ['Abonnement capteurs et supervision', 'Sensor subscription and monitoring'], ['Vingt-deux sites, quatre technologies de comptage', 'Twenty-two sites, four metering technologies']],
    sourcesC: ['Chiffrage DSI industrie', 'Achats — devis capteurs', 'Contrat de supervision', 'Architecture SI'],
    etapes: [['16.06', ['Demande déposée', 'Request filed'], 'fait'], ['24.06', ['Recevabilité confirmée en comité RSE', 'Admissibility confirmed in CSR committee'], 'fait'], ['—', ['Cadrage et chiffrage à produire', 'Framing and costing to produce'], 'attente']],
  },
};
const CHAMPS_REPRIS = [
  [['Nom de la demande', 'Request name'], ['repris tel quel', 'carried over as is']],
  [['Demandeur et sponsor métier', 'Requester and business sponsor'], ['deviennent le sponsor de la fiche projet', 'become the sponsor on the project sheet']],
  [['Budget estimé au cadrage', 'Budget estimated at framing'], ['devient le budget engagé, à confirmer en comité', 'becomes the committed budget, to be confirmed in committee']],
  [['Notes valeur et coût', 'Value and cost scores'], ['reprises comme référence d\u2019arbitrage', 'carried over as the arbitration reference']],
  [['Enjeu du blueprint visé', 'Blueprint stake targeted'], ['rattache le projet à un état cible', 'ties the project to a target state']],
];
const CHAMPS_A_COMPLETER = [
  [['Périmètre écrit — ce qui est dedans, ce qui est dehors', 'Written scope — what is in, what is out'], ['la demande ne le dit jamais assez précisément', 'the request never states it precisely enough']],
  [['Jalons engagés et dates', 'Committed milestones and dates'], ['une demande porte une intention, pas un calendrier', 'a request carries an intent, not a schedule']],
  [['Bénéfices datés avec un propriétaire nommé', 'Dated benefits with a named owner'], ['sans date de mesure, le bénéfice n\u2019est pas opposable', 'with no measurement date, a benefit does not hold up']],
  [['Registre des risques ouvert', 'Risk register opened'], ['un projet sans risque identifié n\u2019a pas été instruit', 'a project with no identified risk has not been assessed']],
];

const DEMANDES = [
  { id: 'd1', nom: 'Dématérialisation des factures fournisseurs', demandeur: 'Direction financière', valeur: 8, cout: 3, gate: 2 },
  { id: 'd2', nom: 'Portail self-service RH', demandeur: 'DRH', valeur: 6, cout: 4, gate: 1 },
  { id: 'd3', nom: 'Refonte de l\u2019entrepôt de données', demandeur: 'DSI Data', valeur: 9, cout: 7, gate: 3 },
  { id: 'd4', nom: 'Traçabilité qualité atelier', demandeur: 'Direction industrielle', valeur: 7, cout: 5, gate: 2 },
  { id: 'd5', nom: 'Application mobile technicien', demandeur: 'Services terrain', valeur: 5, cout: 4, gate: 0 },
  { id: 'd6', nom: 'Signature électronique des contrats', demandeur: 'Juridique', valeur: 6, cout: 2, gate: 3 },
  { id: 'd7', nom: 'Pilotage énergie des sites', demandeur: 'Direction immobilière', valeur: 7, cout: 6, gate: 0 },
  { id: 'd8', nom: 'Remplacement de l\u2019outil de ticketing', demandeur: 'DSI Support', valeur: 4, cout: 3, gate: 1 },
  { id: 'd9', nom: 'Consolidation des référentiels tiers', demandeur: 'Achats', valeur: 8, cout: 5, gate: 4 },
];
DEMANDE_DETAIL.d8 = {
  canal: ['Demande DSI Support', 'Request from IT Support'], date: '09.06.2026',
  sponsor: 'P. Ferrand — responsable support', instance: ['Comité DSI du 15.06', 'IT committee of 15.06'],
  probleme: ['L\u2019outil de ticketing n\u2019est plus maintenu par son éditeur depuis janvier.', 'The ticketing tool has not been maintained by its vendor since January.'],
  sansRien: ['Aucune correction de sécurité ne sera livrée : c\u2019est une dette qui grossit sans bénéfice.', 'No security fix will be delivered: a debt that grows with no benefit.'],
  enjeu: ['Réduire la dette technique', 'Reduce technical debt'],
  budget: '0,6 M€', run: '0,05 M€/an', phase: ['Cadrage', 'Framing'],
  notesV: [3, 6, 5, 3],
  preuvesV: [['Aucun gain métier, un maintien de service', 'No business gain, a service continuity'], ['Fin de support éditeur', 'End of vendor support'], ['90 agents de support', '90 support agents'], ['Sert la dette technique, pas un état cible', 'Serves technical debt, not a target state']],
  sourcesV: ['DSI Support', 'Contrat éditeur — avenant 2025', 'DSI Support — effectifs', 'Blueprint · hors enjeu'],
  notesC: [3, 3, 2, 3],
  preuvesC: [['160 j/h, reprise d\u2019historique incluse', '160 person-days, history migration included'], ['Solution SaaS au catalogue', 'SaaS solution on the catalogue'], ['Abonnement par agent', 'Per-agent subscription'], ['Trois interfaces annuaire et parc', 'Three directory and asset interfaces']],
  sourcesC: ['Chiffrage DSI Support', 'Achats — catalogue', 'Devis éditeur', 'Architecture SI'],
  etapes: [['09.06', ['Demande déposée', 'Request filed'], 'fait'], ['15.06', ['Recevabilité confirmée', 'Admissibility confirmed'], 'fait'], ['—', ['Cadrage et chiffrage à produire', 'Framing and costing to produce'], 'attente']],
};
DEMANDE_DETAIL.d9 = {
  canal: ['Saisine de la direction des achats', 'Referral from procurement'], date: '14.02.2026',
  sponsor: 'N. Aubert — directeur des achats', instance: ['Comité achats du 21.02', 'Procurement committee of 21.02'],
  probleme: ['Quatre référentiels tiers concurrents : le même fournisseur existe sous trois identités.', 'Four competing third-party registries: the same supplier exists under three identities.'],
  sansRien: ['Impossible de négocier au niveau groupe sur des volumes que personne ne sait consolider.', 'Impossible to negotiate at group level on volumes nobody can consolidate.'],
  enjeu: ['Une donnée tierce unique', 'A single third-party dataset'],
  budget: '1,4 M€', run: '0,30 M€/an', phase: ['Build', 'Build'],
  notesV: [9, 5, 7, 9],
  preuvesV: [['1,1 M€ de gains achats identifiés sur deux ans', '€1.1M of procurement gains identified over two years'], ['Exigence de connaissance fournisseur', 'Supplier due-diligence requirement'], ['Achats, finance et juridique', 'Procurement, finance and legal'], ['Porte l\u2019enjeu donnée tierce', 'Carries the third-party data stake']],
  sourcesV: ['Achats — étude de consolidation', 'Direction juridique', 'Achats — utilisateurs', 'Blueprint · enjeu 1'],
  notesC: [6, 4, 4, 6],
  preuvesC: [['380 j/h, dont 140 de dédoublonnage', '380 person-days, 140 of them de-duplication'], ['Outil de qualité de données', 'Data quality tool'], ['Licence annuelle et hébergement', 'Annual licence and hosting'], ['Quatre systèmes sources', 'Four source systems']],
  sourcesC: ['Chiffrage DSI Data', 'Achats — devis', 'Contrat éditeur', 'Architecture SI'],
  etapes: [['14.02', ['Saisine déposée', 'Referral filed'], 'fait'], ['21.02', ['Recevabilité confirmée', 'Admissibility confirmed'], 'fait'], ['06.03', ['Cadrage et chiffrage rendus', 'Framing and costing delivered'], 'fait'], ['19.03', ['Faisabilité technique validée', 'Technical feasibility validated'], 'fait'], ['02.04', ['Engagement voté — la demande devient un projet du portefeuille', 'Commitment voted — the request becomes a portfolio project'], 'fait']],
};
const NOTE_POND = (notes, grille) => notes.reduce((t, n, i) => t + n * grille[i][2], 0) / 100;
DEMANDES.forEach((d) => {
  const x = DEMANDE_DETAIL[d.id];
  if (!x) return;
  d.valeur = Math.round(NOTE_POND(x.notesV, GRILLE_VALEUR));
  d.cout = Math.round(NOTE_POND(x.notesC, GRILLE_COUT));
});

const SCENARIOS = [
  { id: 'ref', nom: 'Référence', nomEn: 'Baseline', exclus: [], resume: 'Le portefeuille tel qu\u2019il est engagé aujourd\u2019hui, sans arbitrage.', resumeEn: 'The portfolio as committed today, with no arbitration.' },
  { id: 'budget', nom: 'Budget −20 %', nomEn: 'Budget −20%', exclus: ['dc'], resume: 'La direction financière sort le plus gros budget non encore engagé : l\u2019enveloppe tient, mais 4,2 M€ ne libèrent que 2 ETP.', resumeEn: 'Finance drops the largest budget not yet committed: the envelope holds, but 4,2 M€ only frees 2 FTE.' },
  { id: 'capacite', nom: 'Capacité tenue', nomEn: 'Capacity held', exclus: ['four', 'dc'], resume: 'Le portail fournisseurs (valeur 5) et la migration data centre (encore en cadrage) glissent à 2027 : on ne garde que ce que les équipes peuvent réellement livrer.', resumeEn: 'The supplier portal (value 5) and the data centre migration (still in scoping) slip to 2027: only what the teams can really deliver is kept.' },
];

const BENEFICES = {
  sap:   { indicateur: 'Coût de possession ERP', attendu: 2.40, constate: null, echeance: 'T2 2027', owner: 'Direction industrielle' },
  sirh:  { indicateur: 'Heures de paie manuelles évitées', attendu: 1.10, constate: null, echeance: 'T4 2026', owner: 'DRH' },
  dc:    { indicateur: 'Coût d\u2019hébergement', attendu: 1.80, constate: null, echeance: 'T3 2027', owner: 'DSI Infrastructure' },
  sdsi:  { indicateur: 'Projets réorientés au bon scénario', attendu: 0.40, constate: null, echeance: 'T1 2027', owner: 'COMEX' },
  four:  { indicateur: 'Délai de traitement commande', attendu: 0.60, constate: 0.72, echeance: 'T2 2026', owner: 'Achats' },
  crm:   { indicateur: 'Taux de conversion commercial', attendu: 1.20, constate: 0.45, echeance: 'T2 2026', owner: 'Direction commerciale' },
  data:  { indicateur: 'Temps de production du reporting', attendu: 0.90, constate: 0.88, echeance: 'T1 2026', owner: 'DSI Data' },
  cyber: { indicateur: 'Exposition résiduelle NIS2', attendu: 0.30, constate: null, echeance: 'T4 2027', owner: 'RSSI' },
};

const REGLES_BASE = [
  { cle: 'spi', nom: 'SPI minimum', unite: '', seuil: 0.90, min: 0.5, max: 1.5, dec: 2, texte: 'Sous ce seuil, la valeur acquise propose « Replanifier », à porter au prochain comité.' },
  { cle: 'cpi', nom: 'CPI minimum', unite: '', seuil: 0.90, min: 0.5, max: 1.5, dec: 2, texte: 'Sous ce seuil, la valeur acquise propose « Arbitrer le budget », feuilles de temps de la période comprises.' },
  { cle: 'charge', nom: 'Charge maximale', unite: '%', seuil: 100, min: 50, max: 200, dec: 0, texte: 'Au-delà, le profil est signalé et les jalons qui en dépendent sont marqués non tenables.' },
  { cle: 'revue', nom: 'Revue de risque dépassée', unite: 'j', seuil: 0, min: 0, max: 30, dec: 0, texte: 'Un risque dont la date de revue est dépassée de plus de ce nombre de jours remonte sur « Ma journée ».' },
  { cle: 'raf', nom: 'RAF non mis à jour', unite: 'sem.', seuil: 2, min: 1, max: 8, dec: 0, texte: 'Passé ce nombre de semaines sans réestimation, le reste à faire du projet est compté ici comme périmé.' },
];

const ROLE_PERSONA = { 'PMO': 'PMO', 'Contributeur': 'Contributeur projet', 'Direction': 'Direction', 'Demandeur': 'Demandeur m\u00e9tier' };
const DEMANDEUR_MOI = { nom: 'R\u00e9mi Fauvel', service: 'Services terrain', role: 'Directeur des services terrain', mail: 'r.fauvel@groupe.example', tel: '06 39 98 12 40' };
// Qui dépose, selon le persona : le guichet n'est plus réservé au seul demandeur métier.
const IDENTITES = {
  'Demandeur': DEMANDEUR_MOI,
  'Contributeur': { nom: 'A\u00efcha Diallo', service: 'DSI \u2014 projets SIRH & Data', role: 'Chef de projet / PO', mail: 'a.diallo@groupe.example', tel: '06 39 98 44 17' },
  'PMO': { nom: 'Marc Leroy', service: 'PMO', role: 'PMO', mail: 'm.leroy@groupe.example', tel: '06 39 98 20 31' },
  'Direction': { nom: 'H\u00e9l\u00e8ne Roux', service: 'Direction g\u00e9n\u00e9rale', role: 'Directrice g\u00e9n\u00e9rale adjointe', mail: 'h.roux@groupe.example', tel: '06 39 98 08 71' },
};
const AUJOURDHUI = '09.09.2026';
const CP_POSSIBLES = ['—', 'A\u00efcha Diallo', 'C\u00e9dric Meyer', 'Yanis Bouaziz', 'Sophie Bertin', 'Marc Leroy'];
const CHAMPS_BC = [
  { gate: 3, cle: 'benefice', type: 'texte', nom: ['B\u00e9n\u00e9fice attendu, chiffr\u00e9', 'Expected benefit, quantified'], exemple: ['ex. 0,35 M\u20ac/an de ressaisie \u00e9vit\u00e9e', 'e.g. \u20ac0.35M/yr of re-entry avoided'] },
  { gate: 3, cle: 'dateMesure', type: 'texte', nom: ['Date de mesure du b\u00e9n\u00e9fice', 'Benefit measurement date'], exemple: ['ex. T3 2027', 'e.g. Q3 2027'] },
  { gate: 3, cle: 'proprietaire', type: 'texte', nom: ['Propri\u00e9taire du b\u00e9n\u00e9fice', 'Benefit owner'], exemple: ['ex. R. Fauvel \u2014 services terrain', 'e.g. R. Fauvel \u2014 field services'] },
  { gate: 3, cle: 'capacite', type: 'choix', options: [['—', '—'], ['V\u00e9rifi\u00e9e \u2014 capacit\u00e9 disponible sur la p\u00e9riode', 'Checked \u2014 capacity available over the period'], ['V\u00e9rifi\u00e9e \u2014 sous r\u00e9serve d\u2019un report', 'Checked \u2014 subject to a deferral'], ['Non v\u00e9rifi\u00e9e', 'Not checked']], nom: ['Capacit\u00e9 disponible sur la p\u00e9riode vis\u00e9e', 'Capacity available over the target period'] },
  { gate: 3, cle: 'capex', type: 'nombre', nom: ['CAPEX (M\u20ac)', 'CAPEX (\u20acM)'], exemple: ['ex. 0,45', 'e.g. 0.45'] },
  { gate: 3, cle: 'opex', type: 'nombre', nom: ['OPEX \u2014 run annuel (M\u20ac/an)', 'OPEX \u2014 annual run (\u20acM/yr)'], exemple: ['ex. 0,08', 'e.g. 0.08'] },
  { gate: 4, cle: 'decision', type: 'choix', options: [['—', '—'], ['Financ\u00e9 \u2014 d\u00e9cision du ' + AUJOURDHUI.slice(0, 5) + ', \u00e0 confirmer au comit\u00e9 du 18.09', 'Funded \u2014 decision of ' + AUJOURDHUI.slice(0, 5) + ', to be confirmed at the committee of 18.09'], ['Financ\u00e9 sous condition \u2014 d\u00e9cision du ' + AUJOURDHUI.slice(0, 5) + ', \u00e0 confirmer au comit\u00e9 du 18.09', 'Funded with conditions \u2014 decision of ' + AUJOURDHUI.slice(0, 5) + ', to be confirmed at the committee of 18.09'], ['Report\u00e9 \u2014 d\u00e9cision du ' + AUJOURDHUI.slice(0, 5) + ', \u00e0 repr\u00e9senter \u00e0 un prochain comit\u00e9', 'Deferred \u2014 decision of ' + AUJOURDHUI.slice(0, 5) + ', to be re-presented at a later committee'], ['\u00c0 pr\u00e9senter au prochain comit\u00e9', 'To present at the next committee']], nom: ['D\u00e9cision de financement', 'Funding decision'] },
  { gate: 4, cle: 'cp', type: 'choix', options: CP_POSSIBLES.map((c) => [c, c]), nom: ['Chef de projet affect\u00e9', 'Project manager assigned'] },
  { gate: 4, cle: 'jalon', type: 'texte', nom: ['Jalon de lancement', 'Launch milestone'], exemple: ['ex. 02.11.2026', 'e.g. 02.11.2026'] },
];
const GROUPES_BC = [
  { gate: 3, titre: ['Dossier d\u2019engagement \u00b7 porte G3', 'Commitment file \u00b7 gate G3'], sous: ['Business case dat\u00e9, capacit\u00e9 v\u00e9rifi\u00e9e, co\u00fbt ventil\u00e9. Sans ces trois \u00e9l\u00e9ments, le comit\u00e9 ne peut pas engager.', 'Dated business case, checked capacity, split cost. Without these three, the committee cannot commit.'] },
  { gate: 4, titre: ['Lancement \u00b7 porte G4', 'Launch \u00b7 gate G4'], sous: ['La d\u00e9cision, un chef de projet, un jalon. Au franchissement, la demande devient un projet du portefeuille, avec pour budget le CAPEX plus la premi\u00e8re ann\u00e9e d\u2019OPEX.', 'The decision, a project manager, a milestone. On crossing, the request becomes a portfolio project, with CAPEX plus the first year of OPEX as its budget.'] },
];
const TXT = (v) => (Array.isArray(v) ? String(v[0] || '') : String(v || ''));
// ---- lot demandes (ye3) : le business case de la porte G3 se contrôle (e2e-125) ----
// Bénéfice et date de mesure portent au moins un chiffre (« 0,3 M€/an », « T3 2027 ») ; le propriétaire est nommé :
// trois caractères au moins, dont une lettre. Une valeur tapée qui ne dit rien n'est pas « vérifiée dans la fiche ».
const aUnChiffreYe3 = (v) => /\d/.test(String(v || ''));
const BC_TEXTE_YE3 = {
  benefice: { ok: aUnChiffreYe3, faute: ['bénéfice sans chiffre', 'benefit without a figure'], regle: ['Bénéfice à chiffrer\u00a0: au moins un chiffre, ex. 0,35\u00a0M€/an ou\u00a03\u00a0jours gagnés', 'Benefit to quantify: at least one figure, e.g. €0.35M/yr or 3 days saved'] },
  dateMesure: { ok: aUnChiffreYe3, faute: ['date de mesure sans chiffre', 'measurement date without a figure'], regle: ['Date de mesure avec au moins un chiffre\u00a0: ex. T3 2027', 'Measurement date with at least one figure: e.g. Q3 2027'] },
  proprietaire: { ok: (v) => { const t = String(v || '').trim(); return t.length >= 3 && /\p{L}/u.test(t); }, faute: ['propriétaire non nommé', 'owner not named'], regle: ['Propriétaire à nommer\u00a0: trois caractères au moins, dont une lettre — ex. R. Fauvel', 'Owner to be named: at least three characters, including a letter — e.g. R. Fauvel'] },
};
const bcTexteOkYe3 = (cle, v) => !BC_TEXTE_YE3[cle] || BC_TEXTE_YE3[cle].ok(v);
// Valeur tapée mais fautive ; une case vide (ou « — ») n'est pas une faute : elle reste « à produire ».
const bcTexteFautifYe3 = (cle, v) => !!v && v !== '—' && !bcTexteOkYe3(cle, v);
// e2e-096 (ye3) : un nombre du dépôt (« Utilisateurs touchés ») vaut s'il est un entier de 1 à 9 999 999, la règle de depVide.
const nombreDepotOkYe3 = (v) => /^\d{1,7}$/.test(String(v === undefined || v === null ? '' : v).trim()) && Number(v) >= 1;
// e2e-110 (ye3) : ce qui empêche d'engager un dossier — coût absent ou invalide (MONTANT_OK), business case absent ou fautif (BC_TEXTE_YE3).
// Chaque faute est un couple [fr, en] qui cite la valeur tapée ; une liste vide = dossier engageable.
// Relecture (ye3) : une case du business case vide (ou « — ») après G3 bloque comme un coût vide : elle est « à produire ».
const BC_VIDE_YE3 = { benefice: ['bénéfice à produire', 'benefit missing'], dateMesure: ['date de mesure à produire', 'measurement date missing'], proprietaire: ['propriétaire du bénéfice à nommer', 'benefit owner to be named'] };
const fautesDossierYe3 = (bc) => {
  const b = bc || {}, tape = (v) => !!v && v !== '—';
  const cout = [['capex', 'CAPEX'], ['opex', 'OPEX']].filter((m) => !MONTANT_OK(b[m[0]])).map((m) => (tape(b[m[0]]) ? [m[1] + ' « ' + b[m[0]] + ' »', m[1] + ' “' + b[m[0]] + '”'] : [m[1] + ' à produire', m[1] + ' missing']));
  return cout.concat(Object.keys(BC_TEXTE_YE3).filter((k) => !bcTexteOkYe3(k, b[k])).map((k) => (tape(b[k]) ? [BC_TEXTE_YE3[k].faute[0] + ' « ' + b[k] + ' »', BC_TEXTE_YE3[k].faute[1] + ' “' + b[k] + '”'] : BC_VIDE_YE3[k])));
};
// e2e-110, passe 3 (ye3) : le coût financé est gardé avec la décision (capexFinanceYe3, opexFinanceYe3 dans le dossier). Un coût AU-DESSUS
// du montant financé contredit G4 : un projet ne part pas au-delà de ce que la Direction a financé. Un coût revu à la baisse passe :
// c'est ainsi que se lève une condition « ramener le CAPEX à… » d'un financement sous condition. Chaque dépassement est un couple [fr, en].
// Passe 4 : les deux montants s'affichent arrondis comme ailleurs (xinMontant) tant que l'écart se voit, sinon avec les décimales qu'il faut (3 au moins).
const montantsEcartYe3 = (a, b) => { let d = 2, fa = xinMontant(a), fb = xinMontant(b); while (fa === fb && d < 10) { d++; fa = fmtNombre(a, d); fb = fmtNombre(b, d); } return [fa, fb]; };
const depasseFinanceYe3 = (bc) => { const b = bc || {}; return [['capex', 'CAPEX'], ['opex', 'OPEX']].map((m) => [m[1], lireNombre(b[m[0]], 0.01, 500), lireNombre(b[m[0] + 'FinanceYe3'], 0.01, 500)]).filter((x) => x[1] !== null && x[2] !== null && x[1] - x[2] > 1e-9).map((x) => { const v = montantsEcartYe3(x[1], x[2]); return [x[0] + ' ' + v[0] + ' M€ pour ' + v[1] + ' M€ financés', x[0] + ' ' + v[0] + ' M€ for ' + v[1] + ' M€ funded']; }); };
// Ce que chaque critère de porte vérifie dans la fiche. Le PMO peut toujours cocher à la main : l'écart est alors visible.
const CRIT_AUTO = {
  1: [(x) => !!x.demandeur, (x) => TXT(x.probleme).length >= 20 && TXT(x.sansRien).length >= 20, (x) => !!x.saisie.ordre && x.saisie.ordre !== '—'],
  2: [(x) => !!x.saisie.charge, (x) => (x.saisie.impacts || []).length > 0, (x) => !!x.sponsor && String(x.sponsor).indexOf('non d') === -1 && String(x.sponsor).indexOf('not app') === -1],
  3: [(x) => Object.keys(BC_TEXTE_YE3).every((k) => bcTexteOkYe3(k, x.bc[k])), (x) => !!x.bc.capacite && String(x.bc.capacite).indexOf('V\u00e9rifi\u00e9e') === 0, (x) => MONTANT_OK(x.bc.capex) && MONTANT_OK(x.bc.opex)],
  4: [(x) => String(x.bc.decision || '').indexOf('Financ\u00e9 \u2014') === 0 && fautesDossierYe3(x.bc).length === 0 && depasseFinanceYe3(x.bc).length === 0, (x) => !!x.bc.cp && x.bc.cp !== '—', (x) => !!x.bc.jalon],
};
const SAISIE_SEED = {
  d1: { ordre: 'de 0,5 à 2 M€', utilisateurs: 320, impacts: ['SI', 'Métier', 'Réglementaire'], charge: '420 j/h' },
  d2: { ordre: 'de 0,1 à 0,5 M€', utilisateurs: 2400, impacts: ['SI', 'RH'], charge: '260 j/h' },
  d3: { ordre: 'plus de 2 M€', utilisateurs: 180, impacts: ['SI', 'Métier'], charge: '900 j/h' },
  d4: { ordre: 'de 0,5 à 2 M€', utilisateurs: 260, impacts: ['SI', 'Métier', 'Réglementaire'], charge: '380 j/h' },
  d5: { ordre: 'de 0,1 à 0,5 M€', utilisateurs: 140, impacts: ['SI', 'Métier'], charge: '' },
  d6: { ordre: 'de 0,1 à 0,5 M€', utilisateurs: 60, impacts: ['SI', 'Réglementaire'], charge: '90 j/h' },
  d7: { ordre: 'de 0,5 à 2 M€', utilisateurs: 25, impacts: ['SI', 'Achats'], charge: '' },
  d8: { ordre: 'moins de 0,1 M€', utilisateurs: 90, impacts: ['SI'], charge: '160 j/h' },
  d9: { ordre: 'de 0,5 à 2 M€', utilisateurs: 210, impacts: ['SI', 'Métier', 'Achats'], charge: '380 j/h' },
};
const BC_SEED = {
  d1: { benefice: '0,9 M€/an de charge de saisie évitée', dateMesure: 'T2 2028', proprietaire: 'S. Kacem — directrice financière', capacite: 'V\u00e9rifi\u00e9e \u2014 capacit\u00e9 disponible sur la p\u00e9riode', capex: '0,9', opex: '0,10' },
  d3: { benefice: '1,6 M€ de doublons de reporting supprimés', dateMesure: 'T4 2027', proprietaire: 'Contrôle de gestion — J. Marin', capacite: 'V\u00e9rifi\u00e9e \u2014 capacit\u00e9 disponible sur la p\u00e9riode', capex: '1,9', opex: '0,22', decision: 'Financ\u00e9 \u2014 d\u00e9cision du 09.09, \u00e0 confirmer au comit\u00e9 du 18.09', decisionPar: 'H\u00e9l\u00e8ne Roux', decisionDate: '09.09.2026', cp: 'A\u00efcha Diallo' },
  d4: { benefice: 'Reconstitution qualité ramenée de 3 jours à 2 heures' },
  // d9 a franchi G4 le 02.04 : même ventilation que son projet (PROJETS_CREES_DEPART), CAPEX 1,10 + OPEX 0,30 = 1,4 M€.
  d9: { benefice: '1,1 M€ de gains achats sur deux ans', dateMesure: 'T2 2028', proprietaire: 'Achats — N. Aubert', capacite: 'V\u00e9rifi\u00e9e \u2014 capacit\u00e9 disponible sur la p\u00e9riode', capex: '1,10', opex: '0,30', decision: 'Projet ouvert le 02.04.2026', decisionPar: 'H\u00e9l\u00e8ne Roux', decisionDate: '02.04.2026', cp: 'Sophie Bertin', jalon: '02.04.2026' },
  d6: { benefice: '11 jours de cycle contractuel ramenés à 2', dateMesure: 'T1 2027', proprietaire: 'Direction juridique — P. Nguyen', capacite: 'V\u00e9rifi\u00e9e \u2014 sous r\u00e9serve d\u2019un report', capex: '0,25', opex: '0,04' },
};
const PIECES_SEED = {
  d1: [{ nom: 'note-DAF-facturation-electronique.pdf', taille: '1,2 Mo' }, { nom: 'chiffrage-controle-gestion-04.05.xlsx', taille: '96 Ko' }],
  d5: [{ nom: 'releve-tournees-mai-juin.xlsx', taille: '184 Ko' }],
};
const FIL_SEED = {
  d5: [
    { qui: 'Marc Leroy', role: 'PMO', quand: '03.07 \u00b7 10:12', texte: 'Le relev\u00e9 de tourn\u00e9es mai-juin est-il disponible pour chiffrer la ressaisie ?' },
    { qui: 'R\u00e9mi Fauvel', role: 'Demandeur', quand: '03.07 \u00b7 16:40', texte: 'Oui, joint au dossier. 140 techniciens, 0,4 ETP de ressaisie estim\u00e9s par les chefs d\u2019agence \u2014 \u00e0 confirmer par le contr\u00f4le de gestion.' },
  ],
};

// Chaque écran déclare le droit qu'il exige. La matrice de l'écran Administration
// devient donc la source unique : y retirer un droit fait disparaître les écrans.
const DROIT_ECRAN = {
  journee: 'lire', portefeuille: 'lire', fiche: 'lire', route: 'lire', matrice: 'lire',
  risques: 'lire', charge: 'lire', evm: 'lire', benefices: 'lire', strategie: 'lire',
  comex: 'lire', retro: 'lire', cycle: 'lire', registre: 'lire', amorcage: 'lire', mobile: 'lire',
  depot: 'deposer', mesdemandes: 'deposer',
  cra: 'cra', arbitrage: 'arbitrer', scenarios: 'arbitrer', budget: 'arbitrer',
  demandes: 'lire', import: 'saisir', param: 'param',
};
const NOM_DROIT = { lire: 'Lire', cra: 'Feuille de temps', validerCra: 'Valider', fiche: 'Fiche', challenger: 'Challenger', saisir: 'Projet', arbitrer: 'Arbitrer', porte: 'Porte', deposer: 'D\u00e9poser', param: 'Admin', exporter: 'Export' };
const POURQUOI_DROIT = {
  lire: 'Consulter le portefeuille, les projets et les mesures.',
  cra: 'Saisir, soumettre et consulter une feuille de temps.',
  arbitrer: 'Préparer ou prendre une décision qui engage le portefeuille.',
  porte: 'Instruire les demandes entrantes et franchir les portes.',
  deposer: 'D\u00e9poser une demande de projet et suivre son instruction.',
  saisir: 'Créer ou importer des données de portefeuille.',
  param: 'Administrer les comptes, les rôles et les règles.',
};
// Le rôle dit ce qu'on peut faire, le périmètre dit sur quoi.
const PERIMETRE_PERSONA = { 'PMO': null, 'Direction': null, 'Contributeur': ['sirh', 'data'], 'Demandeur': null };
const ACCUEIL_PERSONA = { 'PMO': 'cycle', 'Contributeur': 'journee', 'Direction': 'comex', 'Demandeur': 'depot' };
// Un contributeur = une personne, un périmètre (les projets dont elle est CP), une feuille de temps.
const CONTRIBUTEURS = [
  { id: 'diallo', nom: 'A\u00efcha Diallo', init: 'AD', role: 'Chef de projet SIRH & Data', service: 'DSI \u2014 projets SIRH & Data', mail: 'a.diallo@groupe.example', tel: '06 39 98 44 17', profil: 'Chef de projet A', craProjets: ['sap', 'sirh', 'data', 'dc', 'sdsi'] },
  { id: 'meyer', nom: 'C\u00e9dric Meyer', init: 'CM', role: 'Chef de projet SAP & NIS2 \u00b7 architecte SI', service: 'DSI \u2014 ERP & s\u00e9curit\u00e9', mail: 'c.meyer@groupe.example', tel: '06 39 98 51 09', profil: 'Architecte SI', craProjets: ['sap', 'cyber', 'sirh'] },
  { id: 'bertin', nom: 'Sophie Bertin', init: 'SB', role: 'Chef de projet Achats & Commerce \u00b7 business analyst', service: 'DSI \u2014 applications m\u00e9tier', mail: 's.bertin@groupe.example', tel: '06 39 98 73 18', profil: 'Business analyst', craProjets: ['four', 'crm', 'sap'] },
  { id: 'bouaziz', nom: 'Yanis Bouaziz', init: 'YB', role: 'Chef de projet infrastructure \u00b7 prestataire int\u00e9gration', service: 'DSI \u2014 infrastructure', mail: 'y.bouaziz@ext.groupe.example', tel: '06 39 98 60 24', profil: 'D\u00e9veloppeur int\u00e9gration', craProjets: ['dc', 'sap'] },
];
const contribDe = (id) => CONTRIBUTEURS.filter((c) => c.id === id)[0] || CONTRIBUTEURS[0];
const perimetreDe = (persona, contrib) => (persona === 'Contributeur' ? Object.keys(CP_PROJET).filter((id) => CP_PROJET[id] === contribDe(contrib).nom) : (PERIMETRE_PERSONA[persona] || null));
const nomMoi = (persona, contrib) => (persona === 'Contributeur' ? contribDe(contrib).nom : (MOI[persona] || MOI.PMO));
const CRA_LIGNES_EXTRA = [
  { id: 'four', cat: 'Projet', nom: 'Portail fournisseurs', imput: 'CAPEX projet' },
  { id: 'crm', cat: 'Projet', nom: 'CRM commerce \u2014 phase 2', imput: 'CAPEX projet' },
  { id: 'cyber', cat: 'Projet', nom: 'Mise en conformit\u00e9 NIS2', imput: 'CAPEX projet' },
];
// Les profils de journée sont écrits pour la feuille d'Aïcha ; pour les autres, chaque ligne projet est reportée sur les leurs.
const CRA_MAPPE = {
  meyer: { sap: 'sap', sirh: 'cyber', data: 'sirh', dc: 'sap', sdsi: 'cyber' },
  bertin: { sap: 'four', sirh: 'crm', data: 'sap', dc: 'four', sdsi: 'crm' },
  bouaziz: { sap: 'dc', sirh: 'dc', data: 'sap', dc: 'dc', sdsi: 'sap' },
};
const CRA_STATUT_INIT = {
  meyer: { '2026-07': 'Valid\u00e9', '2026-08': 'Valid\u00e9', '2026-09': 'Renvoy\u00e9' },
  bertin: { '2026-07': 'Valid\u00e9', '2026-08': 'Soumis' },
  bouaziz: { '2026-07': 'Valid\u00e9', '2026-08': 'Valid\u00e9', '2026-09': 'Soumis' },
};
// Les feuilles soumises ou validées sont complètes (1 j par jour ouvré) : les nombres de jours suivent la feuille.
const CRA_HISTO_INIT = {
  meyer: { '2026-09': [
    { quand: '05.09 \u00b7 17:40', qui: 'C\u00e9dric Meyer', quoi: 'Feuille de temps soumise \u2014 22 jours', quoiEn: 'Timesheet submitted \u2014 22 days', type: 'soumis' },
    { quand: '08.09 \u00b7 09:20', qui: 'Marc Leroy (manager)', quoi: 'Renvoy\u00e9e pour correction : Deux jours d\u00e9clar\u00e9s sur SAP rel\u00e8vent du run applicatif : reventilez sur la ligne Run.', quoiEn: 'Returned for correction: Two days booked to SAP belong to application run: move them to the Run line.', type: 'renvoi' },
  ] },
  bertin: { '2026-08': [{ quand: '01.09 \u00b7 08:50', qui: 'Sophie Bertin', quoi: 'Feuille de temps soumise \u2014 21 jours', quoiEn: 'Timesheet submitted \u2014 21 days', type: 'soumis' }] },
  bouaziz: { '2026-09': [{ quand: '08.09 \u00b7 18:05', qui: 'Yanis Bouaziz', quoi: 'Feuille de temps soumise \u2014 22 jours', quoiEn: 'Timesheet submitted \u2014 22 days', type: 'soumis' }] },
};

const ETAT_COULEUR = { 'Tenu': GREEN, 'Surveiller': AMBER, 'Dérive': RED };
const NIVEAU_COULEUR = { 'Critique': RED, 'Élevé': AMBER, 'Modéré': 'rgba(255,255,255,0.6)' };

const NOTIFS_BASE = [
  { id: 'n1', quand: 'il y a 12 min', qui: 'Sophie Bertin', quoi: 'Feuille de temps de septembre non soumise', type: 'relance', cible: 'cra', extra: { craMois: '2026-09' }, action: 'Relancer maintenant', pour: 'Contributeur', relance: 'Relance : votre feuille de temps de septembre n’est pas soumise' },
  { id: 'n2', quand: 'il y a 40 min', qui: 'Marc Leroy', quoi: 'Mitigation « gel d\u2019interface paie » toujours en retard', type: 'risque', cible: 'risques', action: 'Ouvrir le registre' },
  { id: 'n3', quand: 'il y a 2 h', qui: 'Direction financière', quoi: 'Relevé budgétaire demandé avant le comité du 18', type: 'demande', cible: 'comex', action: 'Préparer le relevé' },
  { id: 'n4', quand: 'hier · 18:05', qui: 'Yanis Bouaziz', quoi: 'Feuille de temps de septembre soumise, en attente de votre validation', type: 'validation', cible: 'cra', extra: { craPersonne: 'bouaziz', craMois: '2026-09' }, action: 'Ouvrir la validation' },
];
const NOTIF_COULEUR = { relance: AMBER, risque: RED, demande: CYAN, validation: GREEN };

const DOUTEUSES = [
  { id: 'q1', ligne: 'L03', projet: 'Socle données & reporting', champ: 'Budget', valeur: '1 200 000', probleme: 'unité ambiguë : euros ou milliers d\u2019euros ?', propose: '1,2 M€' },
  { id: 'q2', ligne: 'L05', projet: 'Portail fournisseurs', champ: 'Responsable', valeur: 'A. Dupont', probleme: 'ce nom n\u2019existe pas dans l\u2019annuaire', propose: 'Achats — B. Rousseau' },
  { id: 'q3', ligne: 'L07', projet: 'Migration data centre', champ: 'Fin prévue', valeur: '31/02/2027', probleme: 'date impossible', propose: '28/02/2027' },
  { id: 'q4', ligne: 'L09', projet: 'Conformité NIS2', champ: 'Phase', valeur: 'En cours', probleme: 'valeur hors du référentiel de phases', propose: 'Cadrage' },
];

const ECRANS_MOBILE = [
  {
    id: 'm1', titre: 'Saisie du mercredi', sous: 'La feuille de temps du mois se remplit en trois gestes, dans le couloir.',
    entete: 'Ma feuille · septembre', valeur: '6,5 j', legende: 'saisis sur 7 jours ouvrés au 09.09',
    lignes: [ { nom: 'Bascule SAP', v: '4,5 j', c: CYAN }, { nom: 'Mise en conformité NIS2', v: '1,5 j', c: CYAN }, { nom: 'Support niveau 3', v: '0,5 j', c: 'rgba(255,255,255,0.5)' } ],
    cta: 'Enregistrer ma saisie', ctaFond: CYAN, ctaTexte: '#0C0618',
    pied: 'reste à faire SAP · 3\u202f280 j réestimés',
  },
  {
    id: 'm2', titre: 'Préparer la séance', sous: 'La veille du comité, on relit les dossiers depuis son téléphone.',
    entete: 'Comité du 18.09 · 1/5', valeur: '7,4', legende: 'score d\u2019arbitrage · rang 01',
    lignes: [ { nom: 'Valeur métier', v: '9/10', c: '#FFFFFF' }, { nom: 'Risque à ne pas faire', v: '8/10', c: '#FFFFFF' }, { nom: 'Coût maîtrisé', v: '4/10', c: '#FFFFFF' } ],
    cta: 'Lire le dossier', ctaFond: CYAN, ctaTexte: '#0C0618',
    pied: 'la décision, elle, se prend en séance',
  },
  {
    id: 'm3', titre: 'Alerte reçue', sous: 'La relance arrive là où la personne se trouve.',
    entete: 'Alerte · revue dépassée', valeur: 'J+7', legende: 'revue de risque dépassée depuis le 02/09',
    lignes: [ { nom: 'Interface paie non gelée', v: 'P3 × I4', c: AMBER }, { nom: 'Propriétaire', v: 'C. Meyer', c: '#FFFFFF' }, { nom: 'Mitigation', v: 'en retard', c: AMBER } ],
    cta: 'Prévenir le PMO', ctaFond: 'transparent', ctaTexte: '#FFFFFF',
    pied: 'inscrit au journal, à porter au comité',
  },
];

const LIGNES_CAPEX = [
  { nom: 'Matériel et infrastructure', montant: 3.20, projets: 'Data centre · SAP', regle: 'immobilisé à la mise en service, pas à la commande', duree: '5 ans' },
  { nom: 'Licences perpétuelles', montant: 2.40, projets: 'SAP · CRM', regle: 'immobilisable ; un abonnement, non', duree: '5 ans' },
  { nom: 'Développements immobilisés', montant: 3.10, projets: 'SIRH · Portail · Socle données', regle: 'à partir de la phase de développement — le cadrage reste en charge', duree: '5 ans' },
  { nom: 'Prestations d\u2019intégration', montant: 2.60, projets: 'SAP · SIRH', regle: 'immobilisable si rattachable à un actif identifiable', duree: '5 ans' },
  { nom: 'Outillage sécurité', montant: 0.30, projets: 'NIS2', regle: 'licence outillage, hors prestation d’audit', duree: '5 ans' },
  { nom: 'Reprise de données et paramétrage', montant: 0.40, projets: 'SAP', regle: 'immobilisable dans la limite du paramétrage initial', duree: '5 ans' },
];
const LIGNES_OPEX = [
  { nom: 'Abonnements SaaS', montant: 1.55, projets: 'SIRH · CRM', regle: 'charge de l\u2019exercice, jamais immobilisable', recurrent: true },
  { nom: 'Hébergement et consommation cloud', montant: 1.20, projets: 'Data centre · Socle données', regle: 'facturé à l\u2019usage, croît avec le volume', recurrent: true },
  { nom: 'Maintenance et support éditeur', montant: 1.05, projets: 'SAP', regle: '18 % de la valeur des licences, tous les ans', recurrent: true },
  { nom: 'Conseil et AMOA', montant: 1.45, projets: 'Schéma directeur · SAP · NIS2', regle: 'non immobilisable : aucun actif identifiable', recurrent: false },
  { nom: 'Formation et conduite du changement', montant: 0.85, projets: 'SAP · SIRH', regle: 'charge de la période, même avant mise en service', recurrent: false },
  { nom: 'Run réglementaire NIS2', montant: 0.60, projets: 'NIS2', regle: 'obligation permanente : ne s\u2019arrête pas à la fin du projet', recurrent: true },
  { nom: 'Frais de bascule et double run', montant: 0.80, projets: 'SAP · Data centre', regle: 'coût de transition, borné à la période de bascule', recurrent: false },
];

const BLUEPRINT = [
  { id: 'b1', dim: 'Processus', enjeu: 'Clôturer les comptes en 5 jours', actuel: '12 jours, 3 ressaisies manuelles', cible: '5 jours, flux unique de bout en bout', echeance: 'T4 2026', owner: 'Direction financière', livre: ['sap'], prepare: [] },
  { id: 'b2', dim: 'Processus', enjeu: 'Une seule chaîne paie et temps', actuel: '3 outils, 2 interfaces fragiles', cible: '1 chaîne unifiée, une seule saisie', echeance: 'T1 2027', owner: 'DRH', livre: ['sirh'], prepare: [] },
  { id: 'b3', dim: 'Organisation', enjeu: 'Passer la DSI en mode produit', actuel: '12 équipes projet dissoutes à la livraison', cible: '6 équipes produit pérennes, budget annuel', echeance: 'T2 2027', owner: 'DSI', livre: [], prepare: ['sdsi'] },
  { id: 'b4', dim: 'Technologie', enjeu: 'Sortir du data centre historique', actuel: '2 data centres, matériel en fin de support', cible: '1 socle hébergé, contrat unique', echeance: 'T3 2027', owner: 'DSI Infrastructure', livre: ['dc'], prepare: [] },
  { id: 'b5', dim: 'Technologie', enjeu: 'Conformité NIS2 démontrable', actuel: 'périmètre non défini, aucune preuve opposable', cible: '100 % du périmètre audité et prouvé', echeance: 'T4 2027', owner: 'RSSI', livre: ['cyber'], prepare: [] },
  { id: 'b6', dim: 'Information', enjeu: 'Un référentiel tiers unique', actuel: '4 référentiels fournisseurs divergents', cible: '1 référentiel maître, propriétaire nommé', echeance: 'T2 2027', owner: 'Achats', livre: ['four'], prepare: [] },
  { id: 'b7', dim: 'Information', enjeu: 'Donnée de pilotage à J+1', actuel: 'reporting produit à J+9', cible: 'indicateurs disponibles à J+1', echeance: 'T1 2027', owner: 'DSI Data', livre: ['data'], prepare: [] },
];
const DIMENSIONS = ['Processus', 'Organisation', 'Technologie', 'Information'];

const COLONNES_MODELE = [
  { col: 'Nom du projet', obl: true, format: 'texte', exemple: 'Bascule SAP S/4HANA — vague 1', regle: 'Un intitulé qui parle au COMEX, pas un code interne.', niveau: 'Socle' },
  { col: 'Propriétaire', obl: true, format: 'texte', exemple: 'Direction industrielle', regle: 'Une direction ou une personne. Un projet sans propriétaire ne s\u2019arbitre pas.', niveau: 'Socle' },
  { col: 'Phase', obl: true, format: 'liste', exemple: 'Cadrage · Build · Recette · Cutover · Clos', regle: 'Valeur hors liste = ligne rejetée, jamais devinée.', niveau: 'Socle' },
  { col: 'Budget engagé', obl: true, format: 'nombre', exemple: '5,4', regle: 'En M€, sans devise ni espace. Laissez vide plutôt qu\u2019un texte.', niveau: 'Socle' },
  { col: 'Date de fin engagée', obl: true, format: 'JJ/MM/AAAA', exemple: '18/11/2026', regle: 'La date du référentiel, pas la date espérée.', niveau: 'Socle' },
  { col: 'CAPEX', obl: false, format: 'nombre', exemple: '3,8', regle: 'Si la colonne est vide, tout le budget est traité en OPEX.', niveau: 'Pilotage' },
  { col: 'OPEX', obl: false, format: 'nombre', exemple: '1,6', regle: 'CAPEX + OPEX doit égaler le budget engagé, au centime.', niveau: 'Pilotage' },
  { col: 'Charge ETP', obl: false, format: 'nombre', exemple: '5,5', regle: 'Alimente le plan de charge et la faisabilité des scénarios.', niveau: 'Pilotage' },
  { col: 'Valeur métier', obl: false, format: 'entier 1-10', exemple: '9', regle: 'Sans elle, aucun classement d\u2019arbitrage n\u2019est possible.', niveau: 'Pilotage' },
  { col: 'Consommé à date', obl: false, format: 'nombre', exemple: '3,9', regle: 'Alimente le CPI. À défaut, il remontera des CRA.', niveau: 'Mesure' },
  { col: 'Bénéfice attendu', obl: false, format: 'nombre + trimestre', exemple: '2,4 · T2 2027', regle: 'Un bénéfice sans date de mesure ne sera jamais constaté.', niveau: 'Mesure' },
  { col: 'Enjeu blueprint', obl: false, format: 'liste', exemple: 'Sortir du data centre historique', regle: 'Rattache le projet à l\u2019état visé. Sans lien, le projet sort du blueprint.', niveau: 'Mesure' },
];
const NIVEAUX_MODELE = [
  { nom: 'Socle', nb: '5 colonnes', ouvre: 'Portefeuille, feuille de route, fiche projet, journal', duree: 'le fichier que tout PMO a déjà' },
  { nom: 'Pilotage', nb: '+ 4 colonnes', ouvre: 'Arbitrage, plan de charge, scénarios, CAPEX / OPEX', duree: 'une demi-journée avec les chefs de projet' },
  { nom: 'Mesure', nb: '+ 3 colonnes', ouvre: 'Valeur acquise, bénéfices, blueprint, rétrospective', duree: 'à instruire au fil des comités' },
];
const SOURCES_PPM = [
  { nom: 'Microsoft Project', duree: '≈ 20 min', droits: 'Accès Project Web App en lecture au Project Center (rôle Portfolio Viewer suffit)',
    etapes: ['Project Web App : dans le lancement rapide, cliquez sur Projets pour ouvrir le Project Center.', 'Onglet Projets, groupe Partager : cliquez sur « Exporter vers Excel ». C\u2019est la liste des projets qui sort, pas les tâches.', 'Avant d\u2019exporter, ajoutez au Project Center les colonnes Coût, Travail et Date de fin : l\u2019export reprend exactement les colonnes affichées.', 'Project for the web (project.microsoft.com) exporte un seul projet à la fois, via les « … » en haut à droite : pour un portefeuille, passez par le Project Center ou une requête Dataverse.'],
    verifs: ['La vue exportée est le Project Center, pas le plan d\u2019un projet', 'Les colonnes Coût, Travail et Fin sont affichées avant l\u2019export', 'Les projets clos et les modèles sont exclus du filtre', 'Le travail est en heures : nous le convertirons en ETP (1 540 h/an)'],
    champs: [['Nom du projet (Project Center)', 'Nom du projet'], ['Travail (heures)', 'Charge ETP — divisé par 1 540 h/an'], ['Coût', 'Budget engagé'], ['Fin', 'Date de fin engagée'], ['Propriétaire', 'Propriétaire']],
    piege: 'Le plan d\u2019un projet et la liste des projets sont deux exports différents. Exporter un plan donne 400 tâches, pas un portefeuille : partez toujours du Project Center.' },
  { nom: 'Clarity', duree: '≈ 30 min', droits: 'Droit « Investissement – Consulter » sur le périmètre à reprendre',
    etapes: ['Ouvrez la liste des investissements et configurez la vue avec les colonnes utiles (manager, coût planifié, phase, dates).', 'Sur le portlet, cliquez l\u2019icône engrenage en haut à droite : elle propose l\u2019export Excel et, depuis la 15.4, l\u2019export CSV.', 'Choisissez « Export to Excel (Data Only) » : la mise en forme du portlet ne sert à rien ici et ralentit le traitement.', 'Si l\u2019export tourne trop longtemps, découpez par OBS ou par manager : le traitement est plafonné à 600 secondes.'],
    verifs: ['Le filtre est bien sur Type = Project (les idées restent dans les demandes)', 'Les investissements inactifs sont exclus', 'Les colonnes financières sont dans la vue, pas seulement dans le détail', 'L\u2019export s\u2019est terminé sans troncature (comparez le nombre de lignes au compteur du portlet)'],
    champs: [['Investment ID', 'Code projet, conservé en référence'], ['Manager', 'Propriétaire'], ['Planned Cost', 'Budget engagé'], ['Stage', 'Phase — correspondance à valider une fois'], ['Finish Date', 'Date de fin engagée']],
    piege: 'Idées et projets cohabitent dans la même vue. Sans filtre sur le type, vous importez un pipeline entier dans le portefeuille — et le budget engagé devient faux.' },
  { nom: 'ServiceNow SPM', duree: '≈ 15 min', droits: 'Rôle pouvant lister la table Project (pm_project) — pas besoin d\u2019admin',
    etapes: ['Ouvrez la liste des projets, appliquez votre filtre et ajoutez les colonnes utiles avec le sélecteur de colonnes.', 'Clic droit sur l\u2019en-tête de la liste : Export > CSV. L\u2019export porte sur le filtre complet, pas sur la page affichée.', 'La liste n\u2019affiche que quelques centaines de lignes à l\u2019écran : ce n\u2019est pas une limite d\u2019export, ne découpez pas pour rien.', 'Au-delà de 10 000 lignes, l\u2019export est tronqué : c\u2019est la propriété glide.ui.export.limit, à faire relever par l\u2019administrateur.'],
    verifs: ['Le filtre exclut les projets annulés et les modèles', 'Les colonnes budget et dates sont ajoutées à la vue avant l\u2019export', 'Le nombre de lignes exportées correspond au compteur de la liste', 'La correspondance des états (Draft, Work in Progress, Closed) vers vos phases est décidée'],
    champs: [['Short description', 'Nom du projet'], ['Project manager', 'Propriétaire'], ['Budget cost', 'Budget engagé'], ['State', 'Phase'], ['Planned end date', 'Date de fin engagée']],
    piege: 'Les états ServiceNow ne sont pas des phases projet. Draft, Work in Progress et Closed Complete décrivent un cycle d\u2019enregistrement, pas l\u2019avancement métier : la table de correspondance se décide une fois, avec le PMO.' },
  { nom: 'Jira / Jira Align', duree: '≈ 25 min', droits: 'Accès au filtre partagé contenant les initiatives',
    etapes: ['Construisez un filtre JQL au niveau initiative ou epic parent — jamais au niveau story.', 'Ajoutez dans le navigateur d\u2019issues les colonnes que vous voulez récupérer : l\u2019export « champs affichés » ne prend que celles-là.', 'Export > CSV. Depuis mars 2025, Jira Cloud exporte jusqu\u2019à 10 000 issues par fichier au lieu de 1 000.', 'Sur Jira Server ou Data Center, la limite reste à 1 000 : découpez le filtre par date ou paginez avec l\u2019API REST.'],
    verifs: ['Le filtre est au niveau initiative, pas au niveau story', 'Les colonnes voulues sont affichées dans le navigateur avant l\u2019export', 'Le nombre d\u2019issues du filtre est inférieur à la limite d\u2019export', 'Un budget existe quelque part : Jira n\u2019en porte pas nativement'],
    champs: [['Initiative / Epic parent', 'Nom du projet'], ['Assignee ou Lead', 'Propriétaire'], ['Due date', 'Date de fin engagée'], ['Story points', 'non importé — aucune conversion automatique en charge'], ['Champ budget personnalisé', 'Budget engagé, si vous en avez un']],
    piege: 'Un epic n\u2019est pas un projet. Sans regroupement par initiative, le portefeuille passe de vingt lignes lisibles à deux cents lignes ingérables — et plus personne ne l\u2019ouvre.' },
  { nom: 'Primavera P6', duree: '≈ 20 min', droits: 'Accès en lecture à l\u2019EPS concerné',
    etapes: ['Menu Projects, puis EPS dans la barre de navigation.', 'Choisissez la vue EPS et configurez ses colonnes : l\u2019export reprend la vue telle qu\u2019elle est affichée.', 'Cliquez Download : le fichier sort en .xlsx.', 'Repliez les niveaux inférieurs de l\u2019EPS pour n\u2019exporter que les projets, sans les WBS.'],
    verifs: ['La vue EPS est configurée avec budget, dates et responsable', 'Les niveaux WBS sont repliés', 'Les projets clôturés sont hors du périmètre', 'Les unités de coût sont homogènes'],
    champs: [['Project name', 'Nom du projet'], ['Responsible manager', 'Propriétaire'], ['Budgeted total cost', 'Budget engagé'], ['Finish', 'Date de fin engagée'], ['Project status', 'Phase']],
    piege: 'Tout ce qui est exporté est ce qui est affiché dans la vue EPS : une colonne oubliée est une colonne perdue, et il faut refaire l\u2019export.' },
  { nom: 'Planview', duree: '≈ 30 min', droits: 'Accès au portefeuille et au paramétrage des jeux de colonnes',
    etapes: ['Ouvrez la vue portefeuille qui contient les travaux à reprendre.', 'Configurez un jeu de colonnes dédié à la reprise : nom, organisation propriétaire, coût approuvé, effort, date de fin.', 'Exportez la vue, puis vérifiez la devise de chaque ligne.', 'Convertissez les montants dans une devise unique avant de déposer le fichier.'],
    verifs: ['Un jeu de colonnes dédié à la reprise a été créé', 'Les montants sont dans une seule et même devise', 'Les travaux non projet (demandes, services) sont exclus', 'L\u2019effort est exprimé en ETP ou en heures, de façon homogène'],
    champs: [['Work name', 'Nom du projet'], ['Owning organization', 'Propriétaire'], ['Approved cost', 'Budget engagé'], ['Effort', 'Charge ETP'], ['Finish date', 'Date de fin engagée']],
    piege: 'Les montants sortent dans la devise de l\u2019entité qui porte le travail. L\u2019outil ne gère aucun taux de change et ne le devinera pas : convertissez avant, ou vous additionnerez des euros et des dollars.' },
  { nom: 'Tableur maison', duree: '≈ 5 min', droits: 'Aucun',
    etapes: ['Ouvrez votre fichier actuel, tel qu\u2019il est.', 'Supprimez les lignes de titre, de sous-total et les lignes vides : une ligne = un projet.', 'Enregistrez en .xlsx ou .csv et déposez-le.'],
    verifs: ['Une seule ligne d\u2019en-tête, en première ligne', 'Une ligne par projet, aucun sous-total', 'Les montants sont des nombres, pas du texte', 'Les cellules fusionnées sont supprimées'],
    champs: [['Vos colonnes', 'reconnues quand le nom est proche'], ['Le reste', 'ignoré plutôt que deviné']],
    piege: 'C\u2019est le cas le plus fréquent et le plus rapide. Le seul vrai piège : les cellules fusionnées et les lignes de sous-total, qui produisent des projets fantômes.' },
];

const CLIENTS_EX = [
  { nom: 'Noveria Industries', mono: 'NV', accent: '#E8613C', secteur: 'Industrie · 14 000 collaborateurs' },
  { nom: 'Groupe Halvard', mono: 'GH', accent: '#3CA37A', secteur: 'Distribution · 42 pays' },
  { nom: 'Cristalis Santé', mono: 'CS', accent: '#7A6CF0', secteur: 'Pharma · 9 sites de production' },
];
const GABARIT_LAYOUTS = [
  { nom: 'Diapositive de titre', usage: 'Couverture du compte rendu', etat: 'trouvé' },
  { nom: 'Titre et contenu', usage: 'Décisions, ordre du jour, synthèse', etat: 'trouvé' },
  { nom: 'Séparateur de section', usage: 'Ouverture de chaque partie', etat: 'trouvé' },
  { nom: 'Tableau pleine largeur', usage: 'Portefeuille, budget CAPEX / OPEX', etat: 'trouvé' },
  { nom: 'Graphique', usage: 'Valeur acquise, plan de charge', etat: 'absent' },
  { nom: 'Deux colonnes', usage: 'Risques et mitigations', etat: 'trouvé' },
];
const GABARIT_THEME = { polices: ['Titres — Corporate Sans Bold', 'Corps — Corporate Sans Regular'], couleurs: ['#1B2A4A', '#E8613C', '#5B7A9E', '#8FA5BC', '#C9D4DF', '#F2F5F8'], format: '16:9 · 33,87 × 19,05 cm', masques: 2 };
const METHO_FORMATS = [
  { cle: 'excel', nom: 'Excel', ext: '.xlsx', lit: 'Un onglet par objet : phases, portes, critères, livrables. C\u2019est le format le plus sûr — chaque ligne est déjà une donnée.', fiabilite: 'Lecture directe', couleur: '#10B981', suite: 'Rien à confirmer : le référentiel est structuré.' },
  { cle: 'pptx', nom: 'PowerPoint', ext: '.pptx', lit: 'Le schéma de cycle de vie et les diapositives de gouvernance. Les zones de texte des formes sont lues dans l\u2019ordre de lecture.', fiabilite: 'Lecture assistée', couleur: '#F59E0B', suite: 'Les enchaînements de phases sont lus sur les diapositives : relisez-les dans les tableaux ci-dessous avant d\u2019appliquer.' },
  { cle: 'pdf', nom: 'PDF', ext: '.pdf', lit: 'Le manuel de gestion de projet. Les titres numérotés et les tableaux sont extraits, le reste est ignoré.', fiabilite: 'Lecture à confirmer', couleur: '#F59E0B', suite: 'Les objets détectés s\u2019affichent dans les tableaux ci-dessous : relisez-les avant d\u2019appliquer. Comptez une heure.' },
];
const METHO_DETECTE = {
  phases: ['Opportunité', 'Faisabilité', 'Conception', 'Réalisation', 'Déploiement', 'Bilan'],
  portes: [
    { nom: 'J0 — Lancement d\u2019étude', crit: 3, instance: 'Comité de pilotage SI' },
    { nom: 'J1 — Décision d\u2019investir', crit: 5, instance: 'Comité d\u2019investissement' },
    { nom: 'J2 — Autorisation de construire', crit: 4, instance: 'Comité de pilotage SI' },
    { nom: 'J3 — Autorisation de déployer', crit: 6, instance: 'Comité de pilotage SI + RSSI' },
    { nom: 'J4 — Clôture et bilan', crit: 3, instance: 'Comité d\u2019investissement' },
  ],
  comites: [
    { nom: 'Comité de pilotage SI', rythme: 'mensuel · 3e mardi', tranche: 'jusqu\u2019à 2 M€', quorum: 'DSI + 2 directions métier' },
    { nom: 'Comité d\u2019investissement', rythme: 'trimestriel', tranche: 'au-delà de 2 M€', quorum: 'DAF + DSI + DG' },
    { nom: 'Revue de portefeuille', rythme: 'hebdomadaire · lundi', tranche: 'aucune décision d\u2019engagement', quorum: 'PMO' },
  ],
  livrables: [
    { nom: 'Note de cadrage', porte: 'J0', obligatoire: true },
    { nom: 'Business case chiffré', porte: 'J1', obligatoire: true },
    { nom: 'Analyse de risques', porte: 'J1', obligatoire: true },
    { nom: 'Dossier d\u2019architecture', porte: 'J2', obligatoire: true },
    { nom: 'Plan de recette', porte: 'J2', obligatoire: false },
    { nom: 'PV de recette', porte: 'J3', obligatoire: true },
    { nom: 'Homologation sécurité', porte: 'J3', obligatoire: true },
    { nom: 'Bilan de bénéfices', porte: 'J4', obligatoire: true },
  ],
};
const METHO_MIGRATION = [
  { projet: 'Bascule SAP S/4HANA — vague 1', avant: 'Cutover', apres: 'Déploiement', sur: true },
  { projet: 'Refonte SIRH — paie & temps', avant: 'Recette', apres: 'Réalisation', sur: true },
  { projet: 'Migration data centre', avant: 'Cadrage', apres: 'Faisabilité', sur: true },
  { projet: 'Schéma directeur SI 2027-2030', avant: 'Scénarios', apres: '—', sur: false },
  { projet: 'Portail fournisseurs', avant: 'Build', apres: 'Réalisation', sur: true },
  { projet: 'CRM commerce — phase 2', avant: 'Build', apres: 'Réalisation', sur: true },
  { projet: 'Socle données & reporting', avant: 'Recette', apres: 'Réalisation', sur: true },
  { projet: 'Mise en conformité NIS2', avant: 'Cadrage', apres: 'Faisabilité', sur: true },
];

const LECONS = [
  'La règle : une décision d\u2019engagement se prépare avant la séance. Ce qui arrive non instruit en comité repart non tranché.',
  'La règle : ce qui est saisi par ceux qui font vaut mieux que ce qui est reporté par ceux qui suivent. La feuille de temps n\u2019est pas du contrôle, c\u2019est la source du coût réel.',
  'La règle : un arbitrage se fait sous contrainte de capacité, jamais sur la seule valeur. Un portefeuille qui dépasse sa capacité ne livre pas plus, il livre plus tard.',
  'La règle : on ne démarre pas avec un fichier parfait. On démarre avec ce qui existe, et on dit ce qui est douteux plutôt que de le corriger en silence.',
  'La règle : un risque dont la date de revue est passée n\u2019est plus un risque, c\u2019est un problème. L\u2019escalade est un geste normal, pas un aveu d\u2019échec.',
  'La règle : un projet livré ne prouve rien. Le bénéfice se constate à sa date de mesure, par un propriétaire nommé.',
  'La règle : une décision contestée reste appliquée jusqu\u2019à ce qu\u2019une autre la remplace. Le désaccord se trace, il n\u2019arrête pas le projet.',
];

const MISSIONS = [
  { id: 'm1', titre: 'Lire le portefeuille en trente secondes',
    geste: 'Ouvrez « Portefeuille » et cliquez un projet en dérive pour ouvrir sa fiche.',
    pourquoi: 'Un portefeuille ne se lit pas ligne par ligne. On cherche d\u2019abord ce qui dérive, puis on va voir pourquoi — jamais l\u2019inverse.',
    regle: 'Le rouge n\u2019est pas une alerte à traiter plus tard : c\u2019est le seul endroit où votre attention crée de la valeur.',
    ecran: 'portefeuille' },
  { id: 'm2', titre: 'Trancher votre première décision',
    geste: 'Ouvrez « Décisions », onglet « En séance » : financez, conditionnez ou reportez un projet.',
    pourquoi: 'Un comité ne sert pas à commenter l\u2019avancement mais à trancher. Trois réponses suffisent — et ne rien dire n\u2019en est pas une.',
    regle: 'Toute décision est horodatée, attribuée et notifiée. C\u2019est ce qui la rend opposable six mois plus tard.',
    ecran: 'arbitrage' },
  { id: 'm3', titre: 'Vérifier qu\u2019une décision tient la capacité',
    geste: 'Ouvrez « Charge & temps », onglet « Prévu », et repérez les profils au-delà de 100 %.',
    pourquoi: 'Financer un projet sans regarder la capacité, c\u2019est promettre une date que personne ne peut tenir. La contrainte réelle est rarement l\u2019argent.',
    regle: 'Un profil en surcharge est une date de livraison qui glisse, pas une ligne de tableau.',
    ecran: 'charge' },
  { id: 'm4', titre: 'Traiter un risque avant qu\u2019il ne devienne un fait',
    geste: 'Écran Risques : clôturez un risque traité, ou escaladez-en un dont la revue est dépassée.',
    pourquoi: 'Un registre de risques qui ne bouge jamais ne sert à rien. Ce qui compte n\u2019est pas la liste, c\u2019est la date de la prochaine action.',
    regle: 'Une mitigation sans propriétaire ni échéance n\u2019est pas une mitigation : c\u2019est une intention.',
    ecran: 'risques' },
  { id: 'm5', titre: 'Emporter la séance',
    geste: 'Cliquez Exporter et composez le document du comité.',
    pourquoi: 'Le travail de pilotage ne vaut que s\u2019il sort de l\u2019outil. Ce qui n\u2019est pas diffusé n\u2019a pas été décidé.',
    regle: 'Le compte rendu se génère depuis les décisions prises, jamais ressaisi à la main : c\u2019est la même source.',
    ecran: 'comex' },
];

const LABELS = {
  dq1: "Relecture avant dépôt", dq2: "La demande telle que le PMO la lira. Cliquez une ligne pour la corriger.", dq3: "Précédent", dq4: "Suivant", dq5: "Passer pour l'instant",
  dq6: "Partir de cet exemple", dq7: "Amorces — un clic insère le début de phrase", dq8: "Ce qu'une bonne réponse contient", dq9: "Repères rapides", dq10: "Relecture & dépôt",
  dq11: "Recevabilité", dq12: "Entrée ↵ pour passer à la suite", dq13: "Dépôt", dq14: "Exemple",
  gq1: "Compléter la demande", gq2: "Enregistrer le brouillon", gq4: "Abandonner", gq5: "Pièces jointes", gq6: "Joindre un fichier",
  gq7: "Le relevé, la note ou le chiffrage qui appuie la demande. Rien n'est obligatoire, tout est tracé.",
  gq8: "Une demande proche existe déjà", gq9: "voir la fiche →", gq10: "Éléments fournis au dépôt", gq11: "Ordre de grandeur de valeur", gq12: "Utilisateurs touchés", gq13: "Impacts identifiés", gq14: "Charge estimée",
  gq15: "Noter la demande", gq16: "Les notes se posent sur la grille du comité, avec une preuve et une source par critère. Une note sans preuve n'est pas opposable — et c'est la note pondérée qui classe la demande au portefeuille.",
  gq17: "Enregistrer la notation", gq18: "Preuve", gq19: "Source",
  gq20: "Fil d'échanges — tracé avec la demande", gq21: "Envoyer", gq22: "Aucun échange pour l'instant. Une question posée ici reste attachée à la demande, pas perdue dans un mail.", gq23: "Votre message",
  gq25: "Renvoyer au demandeur", gq26: "Refuser", gq35: "Projet créé au portefeuille", gq36: "ouvrir le portefeuille →",
  gq44: "Dossier d'engagement et de lancement", gq48: "Lecture seule — produit par le PMO et le chef de projet", gq49: "retirer", gq50: "Supprimer le brouillon",
  gq53: "ouvrir la feuille", gq54: "feuille affichée", gq55: "Décision d'engagement — la porte G3 est franchie, la décision vous revient", gq56: "Le dossier d'engagement est complet côté PMO. Trois issues, tracées et notifiées ; sans financement, aucun lancement.", gq57: "Confirmer la décision",
  gq51: "ex. 0,4 ETP libérés, chiffrés par le contrôle de gestion", gq52: "ex. Contrôle de gestion — dossier du 04.05",
  cra29: "Qui tient quelle fiche projet",
  cra30: "Le rôle dit ce qu’on peut faire, le périmètre dit sur quoi. Un chef de projet ne peut renseigner que les fiches des projets qui lui sont attribués — cette règle-là n’est pas paramétrable. Le PMO renseigne les fiches des projets dont il est le chef de projet et challenge les autres.",
  cra31: "Chef de projet / PO",
  cra32: "Challenges",
  cra24: "fiche tenue par",
  cra25: "À qui appartient cette fiche",
  cra26: "complétude",
  cra27: "Ce que vous reprochez à la saisie",
  cra28: "La complétude n’est pas une formalité : un champ manquant est une décision qui ne pourra pas se prendre. Le chef de projet remplit, le PMO challenge, personne ne remplit à la place de l’autre.",
  cra20: "Charge et reste à faire",
  cra21: "Ouvrir les feuilles de temps →",
  cra22: "écart vs charge initiale",
  cra23: "Le reste à faire n’est pas une soustraction comptable : chaque mois validé en retire les jours consommés, et celui qui fait le travail peut le réestimer. L’écart entre les deux est le premier signal de dérive de charge — bien avant le dépassement budgétaire.",
  cra15: "Charge initiale",
  cra16: "Atterrissage",
  cra18: "Feuille validée par le manager : elle est verrouillée. Une correction après validation ne se fait pas en douce — elle passe par une réouverture demandée, tracée et accordée.",
  cra19: "Demander une réouverture",
  cra12: "Reste à faire par projet",
  cra13: "Le RAF est porté par le projet, pas par la personne. Chaque mois validé retire les jours consommés du reste à faire, sans que personne ait à le ressaisir. Le saisir à nouveau, c’est réestimer : l’écart avec la charge initiale devient visible.",
  cra14: "Consommé",
  cra1: "Activité",
  cra3: "Aller-retours de validation",
  cra4: "Motif du renvoi — il est tracé et notifié au collaborateur",
  cra5: "Correction demandée",
  cra6: "consommé validé",
  cra7: "en attente de validation",
  cra8: "run & maintenance du mois",
  cra9: "Relancer",
  cra10: "1 jour = 1 — un clic sur une case fait défiler 0,25 · 0,50 · 0,75 · 1 · vide",
  cra11: "Les jours fériés sont préremplis et verrouillés ; congés et formations sortent de la capacité sans jamais charger un projet. Le run et le support niveau 3 se déclarent ici mais s’imputent en OPEX récurrent, hors portefeuille projet.",
  p10: "Cinq gestes pour être autonome",
  p11: "Prise en main",
  p12: "Cinq missions à faire vous-même. Elles se cochent quand vous les avez réellement faites — pas quand vous les avez lues.",
  p13: "le geste",
  p14: "pourquoi ça compte",
  p15: "M'y emmener",
  p16: "Les cinq gestes sont acquis. Vous savez lire un portefeuille, trancher, vérifier la capacité, traiter un risque et emporter la séance — c'est tout ce qu'il faut pour tenir un comité.",
  p17: "Aucune de ces missions n'est simulée : elles se valident sur ce que vous faites vraiment dans l'outil.",
  c35: "propulsé par PMO Lab",
  c36: "Livrables attendus — référentiel client",
  c37: "Instance compétente pour ce montant",
  c1: "Le cadre du client — identité, gabarit, méthodologie",
  c2: "Un portefeuille ne se reprend pas seulement en données. Le logo, le gabarit de présentation du groupe et la méthodologie projet sont trois fichiers qui décident de ce que l'outil affiche, de ce qu'il exporte et de la façon dont il compte les phases. Importés ici, ils évitent trois mois de retraitement manuel.",
  c3: "Logo et identité",
  c4: "PNG · SVG · 2 Mo max",
  c5: "Où l'identité apparaît",
  c6: "Retirer",
  c7: "Dans l'outil, le logo PMO Lab reste en tête et le client apparaît en cobranding. Sur les documents produits — PowerPoint, PDF, relances — c'est l'inverse : le client prime, PMO Lab passe en pied.",
  c8: "Gabarit PowerPoint du groupe",
  c9: "potx · pptx · 30 Mo max",
  c10: "Déposez le modèle du groupe : les exports partiront sur vos masques, vos polices et vos couleurs. Plus personne ne remet en forme une présentation de comité la veille au soir.",
  c11: "Déposer le gabarit du groupe",
  c12: "Masques et format",
  c13: "Polices du thème",
  c14: "Couleurs du thème",
  c15: "Disposition du gabarit",
  c16: "Utilisée pour",
  c17: "État",
  c18: "Méthodologie projet",
  c19: "xlsx · pptx · pdf",
  c20: "Votre référentiel décide des phases, des portes, de la comitologie et des livrables attendus. Sans lui, l'outil impose son vocabulaire — et personne ne s'y retrouve en comité.",
  c21: "Ce qui vous sera demandé",
  c22: "Déposer le référentiel méthodologique",
  c23: "Cycle de vie détecté",
  c24: "Portes et instances de décision",
  c25: "Comitologie",
  c26: "Livrables attendus",
  c27: "Ce que le référentiel change dans l'outil",
  c28: "Reprise des projets en cours",
  c29: "Projet",
  c30: "Phase actuelle",
  c31: "Phase client",
  c32: "Appliquer le référentiel",
  c33: "Le changement de référentiel est daté au journal. Les décisions déjà prises restent lues avec l'ancien : on ne réécrit pas le passé.",
  c34: "Référentiel client appliqué. Les phases, les portes, la comitologie et les livrables de l'outil sont désormais les vôtres — et le changement est daté au journal, avec son auteur.",
  i20: "Quel outil utilisez-vous aujourd'hui ?",
  i14: "Outil de départ",
  i15: "Durée estimée",
  i16: "Droits nécessaires",
  i17: "La manipulation, pas à pas",
  i18: "À vérifier avant d'exporter",
  i19: "Cette liste évite les trois quarts des reprises ratées.",
  i1: "Point de départ — comment remplir le portefeuille",
  i2: "Cinq colonnes obligatoires suffisent pour que l'outil serve à quelque chose dès le premier comité. Les sept autres s'ajoutent au fil des semaines, et chacune ouvre un écran de plus.",
  i3: "Télécharger le modèle CSV",
  i4: "Colonne",
  i5: "Statut",
  i6: "Format",
  i7: "Exemple et règle",
  i8: "Vous avez déjà un outil ? Son export brut suffit. Voici, pour chacun, la manipulation exacte et la correspondance des champs — y compris le piège qui fait rater neuf reprises sur dix.",
  i9: "Manipulation d'export et correspondance",
  i10: "Le piège de cet outil",
  i11: "Cette correspondance est proposée à l'écran suivant : vous la corrigez une fois, elle est mémorisée pour les imports suivants.",
  i12: "Sous quinze projets, ne faites pas de fichier",
  i13: "La saisie directe prend trois minutes par projet et vous évite un aller-retour de mapping. Créez le premier projet depuis le portefeuille, les suivants se dupliquent. Au-delà de quinze lignes, repassez par le fichier : c'est plus rapide et surtout vérifiable.",
  p5: "Enjeu du blueprint",
  p6: "Couverture",
  p7: "le projet livre l'enjeu",
  p8: "le projet l'instruit sans le livrer",
  p9: "aucune contribution",
  p1: "Blueprint du portefeuille — l'état visé",
  p2: "Un portefeuille ne se juge pas à ses projets mais à l'écart qu'il referme. Quatre dimensions, sept enjeux structurants : pour chacun, l'état d'aujourd'hui, l'état visé, et le projet qui le porte. Un enjeu sans projet est une intention ; un projet sans enjeu est une dépense hors trajectoire.",
  p3: "aujourd'hui",
  p4: "état visé",
  d1: "Détail CAPEX — ce qui s'immobilise",
  d2: "total",
  d3: "amortissement annuel",
  d4: "Ligne de coût",
  d5: "Montant",
  d6: "Part",
  d7: "Durée",
  d8: "Amort./an",
  d9: "Détail OPEX — ce qui charge l'exercice",
  d10: "total",
  d11: "dont récurrent",
  d12: "Récurrence",
  n1: "PMO",
  n2: "LAB",
  etape: "étape",
  n3: "Réglages",
  n4: "CV",
  n5: "Claire V.",
  n6: "PORTEFEUILLE\u00a02026 /",
  n7: "relevé 09.09.2026 · 14:20",
  n8: "Rechercher",
  n9: "Alertes",
  n10: "Journal",
  n11: "Visite",
  rg1: "Réglages",
  rg2: "réglages de session",
  rg3: "copier le lien de cette vue",
  rg4: "périmètre",
  rg5: "revenir à tout le portefeuille",
  rg6: "Explications",
  fd0: "ouvrir la fiche",
  fd29: "Pas encore notée",
  fd30: "Une demande déposée n'arrive pas avec ses notes : la valeur et le coût sont établis par le PMO sur la grille du comité, à partir des éléments que vous avez fournis. C'est ce qui empêche chacun de noter sa propre demande.",
  fd31: "Ce qui reste à fournir pour les portes suivantes",
  dp1: "Demande de projet",
  dp2: "Ce que vous demandez, et pourquoi maintenant",
  dp3: "Une demande n'est pas un projet : elle décrit un problème, pas une solution. Quatre champs suffisent pour qu'elle soit recevable et entre dans le circuit — les suivants font gagner les portes d'après.",
  dp4: "Déposée par",
  dp5: "Service",
  dp6: "Joignable à",
  dp7: "Déposer la demande",
  dp8: "voir mes demandes →",
  dp9: "Suivi",
  dp10: "Mes demandes et où elles en sont",
  dp11: "Aucune demande déposée",
  dp12: "Votre première demande apparaîtra ici avec sa porte et son état. Vous serez notifié à chaque passage de porte, et le refus est toujours motivé.",
  fd1: "← Demandes & portes",
  fd2: "Fiche de demande",
  fd3: "Demandeur",
  fd4: "Sponsor métier",
  fd5: "Par quel canal",
  fd6: "Instance d'origine",
  fd7: "Le problème constaté",
  fd8: "Ce qui se passe si on ne fait rien",
  fd9: "Enjeu du blueprint visé",
  fd10: "Comment la valeur a été notée",
  fd11: "Critère",
  fd12: "Poids",
  fd13: "Note",
  fd14: "Pesée",
  fd15: "Sur quoi la note s'appuie",
  fd16: "Total",
  fd17: "note de valeur retenue au portefeuille",
  fd18: "Comment le coût a été noté",
  fd19: "budget estimé",
  fd20: "run",
  fd21: "note de coût retenue au portefeuille",
  fd22: "Vie de la demande",
  fd23: "Ce qui manque pour passer la porte",
  fd24: "Instruire la porte",
  fd25: "Ce qu'elle devient en fiche projet",
  fd26: "Une demande n'est pas une fiche projet : elle porte l'intention, pas l'engagement. Cinq champs sont repris tels quels, quatre restent à produire — et ce sont eux qui font la différence entre un dossier et un projet pilotable.",
  fd27: "Repris de la demande",
  fd28: "À produire pour la fiche projet",
  n12: "Exporter",
  n13: "Mercredi 9 septembre 2026",
  n14: "Rien ne bloque",
  n15: "Aucune décision en attente, aucun risque en revue dépassée, aucune surcharge. C'est l'état normal d'un portefeuille tenu — profitez-en pour instruire l'amont.",
  n16: "Ce qui a changé depuis le dernier comité",
  n17: "Les quinze prochains jours",
  n18: "Voir le contrôle →",
  n19: "équilibre par nature de dépense",
  n20: "À traiter en priorité",
  n21: "Ouvrir la fiche →",
  n22: "Phase",
  n23: "État",
  n24: "Budget",
  n25: "Aucun projet ne correspond",
  n26: "Réinitialiser les filtres",
  n27: "← retour au portefeuille",
  n28: "Jalons",
  n29: "engagé",
  n30: "consommé",
  n31: "écart",
  n32: "capex",
  n33: "opex",
  n34: "nature",
  n35: "Risques ouverts",
  n36: "Ouvrir le registre →",
  n37: "Deux versions de la même ligne",
  n38: "Conflit d'édition",
  n39: "Garder la mienne",
  n40: "votre saisie prime, l'autre est notifiée",
  n41: "Prendre la sienne",
  n42: "Fusionner",
  n43: "moyenne des deux, à revoir en point d'équipe",
  n44: "charge saisie par profil ÷ capacité déclarée de la semaine",
  n45: "le repère blanc marque la capacité déclarée (100 %)",
  n46: "Plan de charge — ressources × projets",
  n47: "Ressource",
  n48: "Charge",
  n49: "Charge par projet",
  n50: "Les cellules sont le plan, en pourcentage de temps par ressource et par projet : modifiez-en une et la charge de la ressource, les alertes de surcharge et le compteur du rail suivent immédiatement. C'est là qu'on réaffecte avant de promettre un jalon.",
  n51: "lignes du registre filtrées · une revue dépassée passe en rouge",
  n52: "Matrice probabilité × impact",
  n53: "↑ probabilité",
  n54: "impact →",
  n55: "Criticité et exposition — avant / après mitigation",
  n56: "Plan de mitigation",
  n57: "Action de mitigation",
  n58: "Risque couvert",
  n59: "Propriétaire",
  n60: "Échéance",
  n61: "Risque",
  n62: "Projet",
  n63: "Revue",
  n64: "Criticité",
  n65: "Action",
  n66: "Mode projection →",
  n67: "Valeur",
  n68: "Risque à ne pas faire",
  n69: "Coût maîtrisé",
  n70: "Val.",
  n71: "Risq.",
  n72: "Coût maît.",
  n73: "Score",
  n74: "Cumul ETP",
  n75: "Décision du comité",
  n76: "Financer",
  n77: "Conditionner",
  n78: "Reporter",
  n79: "Compte rendu du comité du 18 septembre",
  n80: "Compte rendu PDF ↓",
  n81: "une contestation ne s'efface pas : elle est datée, attribuée et conservée avec la décision qu'elle vise",
  n82: "Comité de direction · 18 septembre",
  n83: "Portefeuille 2026 — quatre décisions dues",
  n84: "Exporter le support",
  n85: "Avancement cumulé, en % — prévu contre réalisé",
  n86: "−16 pts",
  n87: "JAN",
  n88: "JUIL",
  n89: "DÉC",
  n90: "Décision 1",
  n91: "Bascule SAP : arbitrer 14 jours de retard ou décaler la vague 2.",
  n92: "Décision 2",
  n93: "Recette SIRH non staffée : ouvrir un renfort ou geler le périmètre.",
  n94: "Décision 3",
  n95: "Schéma directeur : valider le scénario 2 pour tenir le budget 2027.",
  n96: "Déposez votre fichier de portefeuille",
  n97: "Excel ou CSV, une ligne par projet. Vos colonnes actuelles suffisent — le mapping se fait à l'étape suivante.",
  n98: "Choisir un fichier",
  n99: "xlsx · xls · csv · 20 Mo maximum",
  n100: "portefeuille_dsi_2026.xlsx",
  n101: "10 lignes · 9 colonnes détectées",
  n102: "Colonne du fichier",
  n103: "Champ PMO Lab",
  n104: "Contrôler les données",
  n105: "Changer de fichier",
  n106: "8 lignes importables · 2 lignes rejetées",
  n107: "« Refonte intranet » — aucun responsable renseigné. Un projet sans propriétaire ne peut pas être arbitré.",
  n108: "« Migration Office » — budget « à définir » non numérique. Laissez vide plutôt qu'un texte.",
  n109: "Corriger",
  n110: "Telle quelle",
  n111: "Une ligne importée telle quelle n'est pas une erreur : c'est un choix, et il est tracé. Ce qui serait une faute, c'est de la corriger silencieusement à votre place.",
  n112: "Corriger le fichier",
  n113: "8 projets importés",
  n114: "Le portefeuille est à jour. Les deux lignes rejetées restent disponibles dans le journal d'import si vous corrigez le fichier.",
  n115: "Ouvrir le portefeuille",
  n116: "Votée au COMEX de décembre 2025",
  n117: "Trois engagements, suivis ici et nulle part ailleurs",
  n118: "Une stratégie qui vit dans un PowerPoint n'est pas suivie. Chaque axe est branché sur les données du portefeuille : dès qu'un axe sort de la cible, l'outil propose les leviers qui le ramènent — et dit ce qu'ils coûtent ailleurs.",
  n119: "cible",
  n120: "constaté",
  n121: "Leviers disponibles — actions sur les projets ou sur les ressources",
  n122: "cochez pour simuler · rien n'est appliqué sans décision de comité",
  n123: "Levier",
  n124: "Nature",
  n125: "Qualité",
  n126: "Ressources",
  n127: "Délai",
  n128: "Simulation",
  n129: "Un levier n'est jamais gratuit : reporter un projet libère du budget et de la capacité mais déçoit un sponsor ; un renfort externe coûte tout de suite. L'outil ne choisit pas à votre place — il chiffre les trois conséquences et garde la trace de ce qui a été retenu.",
  n130: "Critères d'arbitrage — ce que la DSI valorise",
  n131: "Ces trois pondérations décident du classement de tous les projets et de toutes les demandes. Les changer, c'est changer la stratégie : la modification est horodatée et attribuée, et le comité en séance travaille avec les valeurs affichées ici.",
  n132: "Valeur métier",
  n133: "Ce que le projet rapporte, noté sur 10 dans le dossier d'engagement.",
  n134: "Plus la note est haute, plus renoncer à ce projet expose l'entreprise.",
  n135: "Coût",
  n136: "Note d'efficience budgétaire : 10 = le meilleur rapport valeur / dépense.",
  n137: "Voir l'effet sur le classement →",
  n138: "dernière modification : 02.09 · 14:55 · Claire V.",
  n139: "Seuils d'alerte — ce que la DSI tolère",
  n140: "Un engagement sans seuil n'est pas suivi. Ce sont ces valeurs qui déclenchent les décisions inscrites d'office à l'ordre du jour du comité. Changez-en une : le nombre de déclenchements se recalcule sur les données réelles du portefeuille.",
  n141: "Valeur métier × charge engagée · surface = budget",
  n142: "tenu",
  n143: "à surveiller",
  n144: "en dérive",
  n145: "valeur →",
  n146: "faire maintenant",
  n147: "sécuriser la capacité",
  n148: "optimiser",
  n149: "sortir du portefeuille",
  n150: "charge engagée →",
  n151: "Valeur · charge · budget",
  n152: "Quadrant",
  n153: "Le quadrant n'est pas un avis : il tombe des données saisies. Un projet à forte valeur mais au-delà de 90 % de charge n'est pas « à faire », il est « à sécuriser » — c'est une demande de capacité, pas un encouragement.",
  n154: "Le projet est livré. Le bénéfice, lui, n'est pas encore prouvé.",
  n155: "Chaque bénéfice a un propriétaire nommé et une date de mesure. Passée cette date sans mesure, l'écran le signale : c'est la seule façon d'empêcher un portefeuille de promettre deux fois la même économie.",
  n156: "Indicateur",
  n157: "Attendu",
  n158: "Constaté",
  n159: "Écart",
  n160: "Mesure",
  n161: "unité de saisie : 1 jour = 1, décomposable en 0,25 / 0,50 / 0,75",
  n162: "contrôle de cohérence",
  n163: "période déclarée",
  n164: "Soumettre le mois",
  n165: "Valider le mois",
  n166: "Renvoyer pour correction",
  n167: "Rouvrir la feuille",
  n168: "Total",
  n169: "Coût",
  n170: "Total par jour",
  n171: "RAF",
  n172: "Ce que la saisie alimente",
  n173: "jours validés × 650 € (TJM moyen paramétré) · les jours soumis non validés n’entrent pas dans le consommé",
  n174: "Seuls les jours validés par le manager passent en consommé : ils remontent dans le budget de chaque fiche projet et dans le coût réel de la valeur acquise. Tant qu’une feuille est soumise ou renvoyée, rien ne bouge dans les chiffres du portefeuille.",
  n175: "jours × 650 € · RAF saisi par le contributeur, jamais recalculé à sa place",
  n176: "Ce qui ne se règle pas ici",
  n177: "Les ",
  n178: "critères d'arbitrage",
  n179: " et les ",
  n180: "seuils d'alerte",
  n181: " ne sont pas des paramètres techniques : ils disent ce que la DSI valorise et ce qu’elle tolère. Ils se définissent dans ",
  n182: "Stratégie DSI →",
  n183: ", avec les trois engagements qu'ils servent. Cet écran ne gère que les comptes, les rôles et les traces.",
  n184: "Matrice des droits",
  n185: "Un droit se donne à un ",
  n186: "rôle",
  n187: ", jamais à une personne : c'est la seule façon de savoir, six mois plus tard, pourquoi quelqu'un a pu arbitrer. Chaque changement ci-dessous est journalisé.",
  n188: "Rôle",
  n189: "Comptes",
  n190: "Personne",
  n191: "Périmètre",
  n192: "Vu",
  n193: "Délégation",
  n194: "Pendant une absence, le droit d'arbitrer se délègue à une personne nommée, avec une date de fin. Passée cette date, il revient tout seul : aucune délégation ne survit à l'oubli.",
  n195: "Journal des droits",
  n196: "chaque porte compte les demandes qui y stationnent · score = (valeur × pond. valeur − coût × pond. coût)",
  n197: "Demande",
  n198: "Demandeur",
  n199: "Passage",
  n200: "Aucune demande à cette porte",
  n201: "Faites passer une demande depuis la porte précédente, ou affichez toutes les portes.",
  n202: "Annuler",
  n203: "Une porte sans critère est un tampon. Ceux-ci sont ceux du référentiel : cocher engage le PMO, et la liste cochée part au journal avec le passage.",
  n204: "Score = (valeur × pondération valeur + coût maîtrisé × pondération coût) ÷ somme des pondérations — un projet cher pèse moins, jamais plus. Même formule que la grille d'arbitrage, pour qu'une demande et un projet restent comparables. Un passage de porte est horodaté, attribué, et conditionné à ses critères : une demande ne devient projet qu'à la dernière porte.",
  n205: "réel",
  n206: "référentiel",
  n207: "jalon",
  n208: "Ce que le décalage casse",
  n209: "Charge crête portée à 127 % sur la semaine du 26/10 au 30/10 sur l'architecte SI · le jalon « Bascule en production » sort de la fenêtre de gel de fin d'année · le socle données perd sa dépendance amont et glisse de 3 semaines.",
  n210: "FÉV",
  n211: "MAR",
  n212: "AVR",
  n213: "MAI",
  n214: "JUIN",
  n215: "AOÛ",
  n216: "SEP",
  n217: "OCT",
  n218: "NOV",
  n219: "le trait cyan vertical marque aujourd'hui · l'écart au référentiel est calculé, pas déclaré",
  n220: "écart = (début + durée réels) − (début + durée du référentiel), converti en semaines · le référentiel est figé à la validation du cadrage",
  n221: "budget",
  n222: "charge crête",
  n223: "valeur",
  n224: "Soumettre au comité",
  n225: "ETP",
  n226: "Scénario",
  n227: "Prévu",
  n228: "Acquis",
  n229: "Réel",
  n230: "SPI",
  n231: "CPI",
  n232: "EAC",
  n233: "VAC",
  n234: "TCPI",
  n235: "Décision déclenchée",
  n236: "Exercice 2026 · enveloppe votée au COMEX de décembre",
  n237: "Un euro d'investissement et un euro de charge ne se pilotent pas de la même façon.",
  n238: "Le CAPEX s'immobilise et s'amortit sur cinq ans ; l'OPEX frappe l'exercice en entier. Un portefeuille qui tient son enveloppe globale peut très bien faire exploser le compte de résultat — c'est ce que cette page rend visible avant le comité.",
  n239: "Répartition par projet",
  n240: "CAPEX",
  n241: "OPEX",
  n242: "Répartition",
  n243: "Consommé",
  n244: "RAE",
  n245: "Atterrissage",
  n246: "Dérive",
  n247: "CAPEX — immobilisé, amorti sur 5 ans",
  n248: "OPEX — charge de l'exercice",
  n249: "RAE — reste à engager réestimé par le chef de projet, pas budget moins consommé",
  n250: "Leviers de nature comptable",
  n251: "Mars → juin 2026 · échéances de mesure atteintes",
  n252: "Un outil qui trace les décisions peut aussi les juger.",
  n253: "Cinq décisions arrivées à échéance. Deux ont tenu leur promesse. C'est inconfortable à afficher — et c'est exactement pour ça que la plupart des outils ne le font pas.",
  n254: "promis",
  n255: "Ce que cette page change dans la séance suivante",
  n256: "Deux décisions sur cinq tenues, ce n'est pas un procès : c'est une base de pondération. Un sponsor dont les promesses ont tenu deux fois de suite ne s'arbitre pas comme un sponsor dont le dernier bénéfice a manqué 60 % de sa cible. La rétrospective n'existe pas pour punir — elle existe pour que le prochain comité soit moins naïf que le précédent.",
  n257: "Jour 1 · espace vierge",
  n258: "Il n'y a rien à afficher, et c'est normal : aucun tableau de bord ne peut encore mentir.",
  n259: "Un outil de portefeuille se juge à son premier quart d'heure. Trois entrées possibles selon ce que vous avez déjà sous la main — aucune ne demande de projet pilote ni de mois de paramétrage.",
  n260: "Ce qui doit être vrai avant le premier comité",
  n261: "Compagnon mobile",
  n262: "Trois gestes, et trois seulement : saisir, valider, alerter.",
  n263: "Le mobile ne rejoue pas l'application : il porte les trois moments où l'on n'est pas devant son écran. L'arbitrage, lui, reste une affaire de séance.",
  n264: "PMO LAB",
  n265: "Étape suivante",
  n266: "Exporter le relevé",
  n267: "relevé du 09.09.2026 · 14:20",
  n268: "Format",
  n269: "Sections à inclure",
  n270: "Télécharger",
  n271: "Envoyer au COMEX",
  n272: "Le fichier est figé au relevé indiqué : deux exports du même jour sont identiques, et la date apparaît sur chaque planche. Un support de comité doit pouvoir être opposé.",
  n273: "Aucun écran, projet ou demande ne correspond.",
  n274: "échap · fermer",
  n275: "J · journal",
  n276: "A · alertes",
  n277: "V · visite",
  n278: "espace · pause",
  n279: "Alertes & relances",
  n280: "ce que l'outil réclame à votre place",
  n281: "Une relance envoyée depuis cet écran est inscrite au journal : on sait qui a relancé, quand, et ce qui a été répondu.",
  n282: "Journal d'audit",
  n283: "Tout ce que vous venez de faire est là, dans l'ordre. C'est ce qui distingue un outil de pilotage d'un tableur : la trace n'est pas optionnelle.",
  n284: "Sept parcours, de bout en bout",
  n285: "Parcours",
  n286: "Quitter",
};


const LABELS_EN = {
dq1:"Review before filing",dq2:"The request as the PMO will read it. Click a line to fix it.",dq3:"Back",dq4:"Next",dq5:"Skip for now",dq6:"Start from this example",dq7:"Sentence starters — one click inserts the opening",dq8:"What a good answer contains",dq9:"Quick picks",dq10:"Review & file",dq11:"Admissibility",dq12:"Enter ↵ to move on",dq13:"Filing",dq14:"Example",
gq1:"Complete the request",gq2:"Save the draft",gq4:"Discard",gq5:"Attachments",gq6:"Attach a file",gq7:"The report, memo or costing that backs the request. Nothing is mandatory, everything is recorded.",
gq8:"A similar request already exists",gq9:"open the sheet →",gq10:"Provided at filing",gq11:"Order of magnitude of value",gq12:"Users affected",gq13:"Impacts identified",gq14:"Effort estimate",
gq15:"Score the request",gq16:"Scores go on the committee grid, with one proof and one source per criterion. A score with no proof does not hold up — and the weighted score is what ranks the request in the portfolio.",
gq17:"Save the scoring",gq18:"Proof",gq19:"Source",gq20:"Message thread — recorded with the request",gq21:"Send",gq22:"No exchange yet. A question asked here stays attached to the request, not lost in an email.",gq23:"Your message",
gq25:"Send back to the requester",gq26:"Refuse",gq35:"Project created in the portfolio",gq36:"open the portfolio →",gq44:"Commitment and launch file",gq48:"Read-only — produced by the PMO and the project manager",gq49:"remove",gq50:"Delete the draft",
gq53:"open the sheet",gq54:"sheet shown",gq55:"Commitment decision — gate G3 is crossed, the decision is yours",gq56:"The commitment file is complete on the PMO side. Three outcomes, recorded and notified; with no funding, no launch.",gq57:"Confirm the decision",
gq51:"e.g. 0.4 FTE freed, costed by management control",gq52:"e.g. Management control — file of 04.05",
cra29:"Who owns which project sheet",cra30:"The role says what you can do, the scope says on what. A project manager can only fill in the sheets of the projects assigned to them — that rule is not configurable. The PMO fills in the sheets of the projects it manages and challenges the others.",cra31:"Project manager / PO",cra32:"Challenges",
cra24:"sheet owned by",cra25:"Who owns this sheet",cra26:"completeness",cra27:"What you take issue with",cra28:"Completeness is not paperwork: a missing field is a decision that cannot be made. The project manager fills in, the PMO challenges, nobody fills in for anyone else.",
cra20:"Effort and remaining work",cra21:"Open the timesheets →",cra22:"gap vs initial effort",cra23:"Remaining effort is not a bookkeeping subtraction: every approved month removes the days consumed, and whoever does the work can re-estimate it. The gap between the two is the first signal of effort drift — long before the budget overrun.",
cra15:"Initial effort",cra16:"Landing point",cra18:"Sheet approved by the manager: it is locked. A correction after approval is never silent — it goes through a reopening that is requested, traced and granted.",cra19:"Request a reopening",
cra12:"Remaining effort by project",cra13:"Remaining effort belongs to the project, not to a person. Every approved month removes the days consumed from it, with nobody re-entering anything. Entering it again is a re-estimate: the gap against the initial effort becomes visible.",cra14:"Consumed",
cra1:"Activity",cra3:"Approval round-trips",cra4:"Reason for returning — it is traced and notified to the contributor",cra5:"Correction requested",cra6:"approved actuals",cra7:"awaiting approval",cra8:"run & maintenance this month",cra9:"Remind",cra10:"1 day = 1 — clicking a cell cycles 0.25 · 0.50 · 0.75 · 1 · empty",cra11:"Public holidays are pre-filled and locked; leave and training leave the capacity without ever charging a project. Run and level-3 support are declared here but charged to recurring OPEX, outside the project portfolio.",
p10:"Five moves to be self-sufficient",p11:"Getting started",p12:"Five missions to do yourself. They tick when you have actually done them — not when you have read them.",p13:"the move",p14:"why it matters",p15:"Take me there",p16:"All five moves are yours. You can read a portfolio, decide, check capacity, handle a risk and take the session away — that is all it takes to run a committee.",p17:"None of these missions are simulated: they validate on what you actually do in the tool.",
c35:"powered by PMO Lab",c36:"Expected deliverables — client framework",c37:"Decision body for this amount",c1:"The client frame — identity, template, methodology",c2:"A portfolio is not migrated on data alone. The logo, the group presentation template and the project methodology are three files that decide what the tool shows, what it exports and how it counts phases. Imported here, they save three months of manual rework.",c3:"Logo and identity",c4:"PNG · SVG · 2 MB max",c5:"Where the identity shows up",c6:"Remove",c7:"Inside the tool the PMO Lab mark stays at the top and the client shows as co-branding. On produced documents — PowerPoint, PDF, reminders — it is the other way round: the client comes first, PMO Lab moves to the footer.",c8:"Group PowerPoint template",c9:"potx · pptx · 30 MB max",c10:"Drop the group template: exports will use your masters, your fonts and your colours. Nobody reformats a committee deck the night before again.",c11:"Drop the group template",c12:"Masters and format",c13:"Theme fonts",c14:"Theme colours",c15:"Template layout",c16:"Used for",c17:"Status",c18:"Project methodology",c19:"xlsx · pptx · pdf",c20:"Your framework decides the phases, the gates, the governance bodies and the expected deliverables. Without it, the tool imposes its own vocabulary — and nobody follows in committee.",c21:"What you will be asked",c22:"Drop the methodology framework",c23:"Life cycle detected",c24:"Gates and decision bodies",c25:"Governance",c26:"Expected deliverables",c27:"What the framework changes in the tool",c28:"Migrating projects in flight",c29:"Project",c30:"Current phase",c31:"Client phase",c32:"Apply the framework",c33:"The framework change is dated in the log. Decisions already taken keep being read against the old one: the past is not rewritten.",c34:"Client framework applied. The tool's phases, gates, governance and deliverables are now yours — and the change is dated in the log, with its author.",
i20:"Which tool are you using today?",
i14:"Source tool",i15:"Estimated time",i16:"Access needed",i17:"Step by step",i18:"Check before exporting",i19:"This list prevents three out of four failed migrations.",
i1:"Starting point — how to fill the portfolio",i2:"Five mandatory columns are enough for the tool to be useful at the very first committee. The other seven come week by week, and each one unlocks another screen.",i3:"Download the CSV template",i4:"Column",i5:"Status",i6:"Format",i7:"Example and rule",i8:"Already have a tool? Its raw export is enough. Here is the exact operation and the field mapping for each one — including the trap that ruins nine migrations out of ten.",i9:"Export steps and field mapping",i10:"The trap with this tool",i11:"This mapping is proposed on the next screen: you correct it once, it is remembered for later imports.",i12:"Under fifteen projects, do not build a file",i13:"Direct entry takes three minutes per project and saves you a mapping round trip. Create the first project from the portfolio, the next ones duplicate it. Past fifteen rows, go back to the file: it is faster and, above all, verifiable.",
p5:"Blueprint stake",p6:"Coverage",p7:"the project delivers the stake",p8:"the project studies it without delivering",p9:"no contribution",
p1:"Portfolio blueprint — the target state",p2:"A portfolio is judged not on its projects but on the gap it closes. Four dimensions, seven structural stakes: for each one, today's state, the target state, and the project that delivers it. A stake without a project is an intention; a project without a stake is spend off the trajectory.",p3:"today",p4:"target state",
d1:"CAPEX detail — what gets capitalised",d2:"total",d3:"annual depreciation",d4:"Cost line",d5:"Amount",d6:"Share",d7:"Life",d8:"Depr./yr",d9:"OPEX detail — what hits the year",d10:"total",d11:"of which recurring",d12:"Recurrence",
etape:"step",n3:"Settings",n6:"PORTFOLIO\u00a02026 /",n7:"snapshot 09.09.2026 · 14:20",n8:"Search",n9:"Alerts",n10:"Log",n11:"Tour",n12:"Export",rg1:"Settings",rg2:"session settings",rg3:"copy the link to this view",rg4:"scope",rg5:"back to the whole portfolio",rg6:"Explanations",fd29:"Not scored yet",fd30:"A filed request does not arrive with its scores: value and cost are set by the PMO on the committee grid, from the elements you provided. That is what stops everyone from scoring their own request.",
fd31:"What is still to be provided for the next gates",dp1:"Project request",dp2:"What you are asking for, and why now",
dp3:"A request is not a project: it describes a problem, not a solution. Four fields are enough for it to be admissible and enter the process — the following ones win the later gates.",
dp4:"Filed by",dp5:"Department",dp6:"Reachable at",dp7:"File the request",dp8:"see my requests →",dp9:"Tracking",dp10:"My requests and where they stand",
dp11:"No request filed",dp12:"Your first request will appear here with its gate and status. You will be notified at every gate, and a refusal always comes with a reason.",fd0:"open the sheet",fd1:"← Demands & gates",fd2:"Request sheet",fd3:"Requester",fd4:"Business sponsor",fd5:"Through which channel",fd6:"Originating body",
fd7:"The problem observed",fd8:"What happens if nothing is done",fd9:"Blueprint stake targeted",fd10:"How the value was scored",fd11:"Criterion",fd12:"Weight",fd13:"Score",fd14:"Weighted",fd15:"What the score rests on",
fd16:"Total",fd17:"value score carried to the portfolio",fd18:"How the cost was scored",fd19:"estimated budget",fd20:"run",fd21:"cost score carried to the portfolio",fd22:"Life of the request",fd23:"What is missing to pass the gate",
fd24:"Assess the gate",fd25:"What it becomes as a project sheet",fd26:"A request is not a project sheet: it carries the intent, not the commitment. Five fields are carried over as is, four remain to be produced — and those are what separate a case from a steerable project.",
fd27:"Carried over from the request",fd28:"To produce for the project sheet",
n13:"Wednesday 9 September 2026",n14:"Nothing is blocked",n15:"No pending decision, no risk past its review date, no overload. This is what a portfolio under control looks like — use the time to work the front end of the pipeline.",
n16:"What changed since the last committee",n17:"The next fifteen days",n18:"See the data check →",n19:"balance by nature of spend",n20:"Priority of the day",n21:"Open the project sheet →",
n22:"Phase",n23:"Status",n24:"Budget",n25:"No project matches",n26:"Clear the filters",n27:"← back to the portfolio",n28:"Milestones",n29:"committed",n30:"spent",n31:"variance",
n32:"capex",n33:"opex",n34:"nature",n35:"Open risks",n36:"Open the register →",
n37:"Two versions of the same line",n38:"Edit conflict",n39:"Keep mine",n40:"your entry wins, the other person is notified",n41:"Take theirs",n42:"Merge",n43:"average of both, to be reviewed at the team meeting",
n44:"load entered per profile ÷ declared capacity for the week",n45:"the white marker shows declared capacity (100 %)",n46:"Capacity plan — resources × projects",n47:"Resource",n48:"Load",n49:"Load per project",
n50:"Cells are the plan, as a percentage of time per resource and per project: change one and the resource load, the overload alerts and the sidebar counter all follow immediately. This is where you reallocate before promising a milestone.",
n51:"register rows filtered · an overdue review turns red",n52:"Probability × impact matrix",n53:"↑ probability",n54:"impact →",n55:"Criticality and exposure — before / after mitigation",n56:"Mitigation plan",
n57:"Mitigation action",n58:"Risk covered",n59:"Owner",n60:"Due",n61:"Risk",n62:"Project",n63:"Review",n64:"Criticality",n65:"Action",n66:"Projection mode →",
n67:"Value",n68:"Risk of not doing",n69:"Cost efficiency",n70:"Val.",n71:"Risk",n72:"Cost eff.",n73:"Score",n74:"Cumul. FTE",n75:"Committee decision",n76:"Fund",n77:"Fund with conditions",n78:"Defer",
n79:"Minutes of the 18 September committee",n80:"Minutes as PDF ↓",n81:"a challenge is never erased: it is dated, attributed and kept alongside the decision it targets",
n82:"Executive committee · 18 September",n83:"Portfolio 2026 — four decisions due",n84:"Export the deck",n85:"Cumulative progress, in % — planned against actual",n86:"−16 pts",n87:"JAN",n88:"JUL",n89:"DEC",
n90:"Decision 1",n91:"SAP cutover: settle the 14-day delay or push wave 2.",n92:"Decision 2",n93:"HRIS testing is unstaffed: add resources or freeze the scope.",n94:"Decision 3",n95:"IT master plan: approve scenario 2 to hold the 2027 budget.",
n96:"Drop your portfolio file here",n97:"Excel or CSV, one row per project. Your current columns are enough — mapping happens at the next step.",n98:"Choose a file",n99:"xlsx · xls · csv · 20 MB maximum",
n101:"10 rows · 9 columns detected",n102:"File column",n103:"PMO Lab field",n104:"Check the data",n105:"Change file",n106:"8 rows importable · 2 rows rejected",
n107:"« Intranet redesign » — no owner filled in. A project without an owner cannot be arbitrated.",n108:"« Office migration » — budget « to be defined » is not a number. Leave it empty rather than write text.",
n109:"Correct",n110:"As is",n111:"A row imported as is is not a mistake: it is a choice, and it is traced. The mistake would be to silently correct it for you.",n112:"Fix the file",n113:"8 projects imported",
n114:"The portfolio is up to date. The two rejected rows stay available in the import log if you fix the file.",n115:"Open the portfolio",
n116:"Voted at the December 2025 executive committee",n117:"Three commitments, tracked here and nowhere else",
n118:"A strategy that lives in a slide deck is not tracked. Every axis is wired to portfolio data: as soon as an axis leaves its target, the tool proposes the levers that bring it back — and says what they cost elsewhere.",
n119:"target",n120:"actual",n121:"Available levers — actions on projects or on resources",n122:"tick to simulate · nothing is applied without a committee decision",
n123:"Lever",n124:"Nature",n125:"Quality",n126:"Resources",n127:"Lead time",n128:"Simulation",
n129:"A lever is never free: deferring a project frees budget and capacity but disappoints a sponsor; external reinforcement costs money immediately. The tool does not choose for you — it prices the three consequences and keeps a record of what was kept.",
n130:"Arbitration criteria — what the IT department values",n131:"These three weightings drive the ranking of every project and every demand. Changing them changes the strategy: the change is timestamped and attributed, and the committee works with the values shown here.",
n132:"Business value",n133:"What the project returns, scored out of 10 in the business case.",n134:"The higher the score, the more giving up this project exposes the company.",n135:"Cost",
n136:"Budget efficiency score: 10 = the best value for money.",n137:"See the effect on the ranking →",n138:"last change: 02.09 · 14:55 · Claire V.",
n139:"Alert thresholds — what the IT department tolerates",n140:"A commitment without a threshold is not tracked. These values trigger the decisions automatically added to the committee agenda. Change one: the number of triggers is recomputed on real portfolio data.",
n141:"Business value × committed load · area = budget",n142:"on track",n143:"to watch",n144:"drifting",n145:"value →",n146:"do it now",n147:"secure the capacity",n148:"optimise",n149:"drop from the portfolio",n150:"committed load →",
n151:"Value · load · budget",n152:"Quadrant",n153:"The quadrant is not an opinion: it falls out of the data entered. A high-value project above 90 % load is not « to do », it is « to secure » — that is a capacity request, not encouragement.",
n154:"The project is delivered. The benefit is not proven yet.",n155:"Every benefit has a named owner and a measurement date. Past that date without a measure, the screen flags it: it is the only way to stop a portfolio promising the same saving twice.",
n156:"Indicator",n157:"Expected",n158:"Actual",n159:"Variance",n160:"Measure",
n161:"entry unit: 1 day = 1, split into 0.25 / 0.50 / 0.75",n162:"consistency check",n163:"reporting period",n164:"Submit the month",n165:"Approve the month",n166:"Return for correction",n167:"Reopen the sheet",
n168:"Total",n169:"Cost",n170:"Daily total",n171:"ETC",n172:"What this entry feeds",n173:"approved days × €650 (average day rate set in settings) · submitted days that are not approved do not count as actuals",
n174:"Only days approved by the manager become actuals: they flow into each project sheet budget and into the actual cost of earned value. While a sheet is submitted or returned, nothing moves in the portfolio figures.",
n175:"days × €650 · ETC entered by the contributor, never recomputed for them",
n176:"What is not set here",n177:"The ",n178:"arbitration criteria",n179:" and the ",n180:"alert thresholds",n181:" are not technical parameters: they state what the IT department values and what it tolerates. They are defined in ",n182:"IT strategy →",
n183:", alongside the three commitments they serve. This screen only handles accounts, roles and traces.",
n184:"Rights matrix",n185:"A right is granted to a ",n186:"role",n187:", never to a person: that is the only way to know, six months later, why someone was able to arbitrate. Every change below is logged.",
n188:"Role",n189:"Accounts",n190:"Person",n191:"Scope",n192:"Last seen",n193:"Delegation",
n194:"During an absence, the right to arbitrate is delegated to a named person, with an end date. Past that date it returns on its own: no delegation survives forgetfulness.",n195:"Rights log",
n196:"each gate counts the demands parked there · score = (value × value weight + cost efficiency × cost weight)",n197:"Demand",n198:"Requested by",n199:"Gate crossing",n200:"No demand at this gate",
n201:"Move a demand up from the previous gate, or show all gates.",n202:"Cancel",n203:"A gate without criteria is a rubber stamp. These come from the framework: ticking them commits the PMO, and the ticked list goes to the log with the crossing.",
n204:"Score = (value × value weight + cost efficiency × cost weight) ÷ sum of weights — an expensive project weighs less, never more. Same formula as the arbitration grid, so a demand and a project stay comparable. A gate crossing is timestamped, attributed and conditional on its criteria: a demand only becomes a project at the last gate.",
n205:"actual",n206:"baseline",n207:"milestone",n208:"What the slip breaks",
n209:"Peak load pushed to 127 % in the week of 26/10 to 30/10 on the IT architect · the « Go live » milestone falls outside the year-end freeze window · the data platform loses its upstream dependency and slips 3 weeks.",
n210:"FEB",n211:"MAR",n212:"APR",n213:"MAY",n214:"JUN",n215:"AUG",n216:"SEP",n217:"OCT",n218:"NOV",
n219:"the vertical cyan line marks today · the variance to baseline is computed, not declared",n220:"variance = (actual start + duration) − (baseline start + duration), converted into weeks · the baseline is frozen when scoping is approved",
n221:"budget",n222:"peak load",n223:"value",n224:"Submit to the committee",n225:"FTE",n226:"Scenario",n227:"Planned",n228:"Earned",n229:"Actual",n230:"SPI",n231:"CPI",n232:"EAC",n233:"VAC",n234:"TCPI",n235:"Decision triggered",
n236:"Financial year 2026 · envelope voted at the December committee",n237:"A euro of investment and a euro of expense are not steered the same way.",
n238:"CAPEX is capitalised and depreciated over five years; OPEX hits the year in full. A portfolio that holds its overall envelope can still blow up the P&L — that is what this page makes visible before the committee.",
n239:"Split by project",n240:"CAPEX",n241:"OPEX",n242:"Split",n243:"Spent",n244:"ETC",n245:"Forecast at completion",n246:"Drift",
n247:"CAPEX — capitalised, depreciated over 5 years",n248:"OPEX — expense of the year",n249:"ETC — estimate to complete re-forecast by the project manager, not budget minus spend",n250:"Levers of accounting nature",
n251:"March → June 2026 · measurement dates reached",n252:"A tool that traces decisions can also judge them.",
n253:"Five decisions have reached their measurement date. Two kept their promise. It is uncomfortable to display — and that is exactly why most tools do not.",
n254:"promised",n255:"What this page changes in the next session",
n256:"Two decisions out of five kept is not a trial: it is a weighting baseline. A sponsor whose promises held twice in a row should not be arbitrated like a sponsor whose last benefit missed 60 % of its target. The retrospective does not exist to punish — it exists so the next committee is less naive than the last.",
n257:"Day 1 · empty workspace",n258:"There is nothing to show, and that is normal: no dashboard can lie yet.",
n259:"A portfolio tool is judged on its first fifteen minutes. Three ways in, depending on what you already have — none of them needs a pilot project or a month of configuration.",
n260:"What must be true before the first committee",n261:"Mobile companion",n262:"Three gestures, and only three: enter, approve, alert.",
n263:"Mobile does not replay the application: it carries the three moments when you are away from your screen. Arbitration stays a matter for the session.",
n265:"Next step",n266:"Export the snapshot",n267:"snapshot of 09.09.2026 · 14:20",n268:"Format",n269:"Sections to include",n270:"Download",n271:"Send to the executive committee",
n272:"The file is frozen at the stated snapshot: two exports on the same day are identical, and the date appears on every page. Committee material has to stand up to scrutiny.",
n273:"No screen, project or demand matches.",n274:"esc · close",n275:"J · log",n276:"A · alerts",n277:"V · tour",n278:"space · pause",
n279:"Alerts & follow-ups",n280:"what the tool chases on your behalf",n281:"A follow-up sent from this screen is written to the log: who chased, when, and what came back.",
n282:"Audit log",n283:"Everything you have just done is here, in order. That is what separates a steering tool from a spreadsheet: the trace is not optional.",
n284:"Seven journeys, end to end",n285:"Journeys",n286:"Exit"
};

const EN = {
'Ma journée':'My day','Stratégie DSI':'IT strategy','Demandes':'Demands','Vue d\u2019ensemble':'Overview','Feuille de route':'Roadmap','Matrice':'Matrix','Comité':'Committee','Scénarios':'Scenarios','Plan de charge':'Capacity plan','Risques':'Risks','Mon CRA':'My timesheet','Budget':'Budget','Valeur acquise':'Earned value','Bénéfices':'Benefits','Rétrospective':'Retrospective','Premier jour':'Day one','Import':'Import','En mobilité':'On the move','Administration':'Administration',
'Aujourd\u2019hui':'Today','Cadrer':'Frame','Le portefeuille':'The portfolio','Décider':'Decide','Exécuter':'Execute','Mesurer':'Measure','Réglages':'Settings',
'Portefeuille':'Portfolio','Fiche projet':'Project sheet','Charge & capacité':'Load & capacity','Registre des risques':'Risk register','Grille d\u2019arbitrage':'Arbitration grid','Vue COMEX':'Executive view','Import de fichier':'File import','Administration & droits':'Administration & rights','Demandes & portes':'Demands & gates','Scénarios de portefeuille':'Portfolio scenarios','Matrice de portefeuille':'Portfolio matrix','Bénéfices attendus':'Expected benefits','Compte rendu d\u2019activité':'Timesheet','Budget · CAPEX & OPEX':'Budget · CAPEX & OPEX','Décisions passées au crible':'Past decisions under scrutiny','En mobilité':'On the move',
'PMO':'PMO','Contributeur':'Contributor','Direction':'Executive','Administrateur':'Administrator','Lecteur':'Reader','Contributeur projet':'Project contributor',
'Tous':'All','Tenu':'On track','Surveiller':'Watch','Dérive':'Drifting','Clos':'Closed','Critique':'Critical','Élevé':'High','Modéré':'Moderate',
'Financer':'Fund','Conditionner':'Fund with conditions','Reporter':'Defer','Financé':'Funded','Conditionné':'Conditional','Reporté':'Deferred','À trancher':'To decide','Non tranché':'Not decided',
'Retenu':'Kept','Simuler':'Simulate','Sorti':'Dropped','Faisable':'Feasible','Infaisable':'Not feasible','Tient':'Holds','Tient · sans marge':'Holds · no margin','Ajustement léger':'Light adjustment','Un projet à sortir':'One project to drop','Deux projets à sortir':'Two projects to drop','Trois projets à sortir':'Three projects to drop','Hors de portée en l\u2019état':'Out of reach as is','aucun effort':'no effort','effort nul, marge faible':'no effort, thin margin','effort léger':'light effort','effort modéré':'moderate effort','effort lourd':'heavy effort','Dans la cible':'On target','En dérive':'Off target',
'Brouillon':'Draft','Soumis':'Submitted','Validé':'Approved','Manquant':'Missing','Actif':'Active','Suspendu':'Suspended',
'Corrigée':'Corrected','Importée telle quelle':'Imported as is','Tenue':'Kept','Non tenue':'Not kept','Coûteuse':'Costly','À refaire autrement':'Do differently next time',
'Idée':'Idea','Cadrage':'Scoping','Faisabilité':'Feasibility','Engagement':'Commitment','Lancé':'Launched','Projet ouvert':'Project open','Faire passer →':'Move up →',
'Replanifier':'Replan','Arbitrer le budget':'Arbitrate the budget','Replanifier + budget':'Replan + budget','Re-baseliner':'Re-baseline','Pause':'Pause','Reprendre':'Resume',
'Réglementaire':'Regulatory','Dette technique':'Technical debt','Efficacité':'Efficiency','Croissance':'Growth','Projet':'Project','Ressource':'Resource',
'exposition brute':'gross exposure','exposition résiduelle visée':'target residual exposure','coût des mitigations':'cost of mitigations','retour sur mitigation':'return on mitigation',
'CAPEX engagé':'CAPEX committed','OPEX engagé':'OPEX committed','enveloppe IT 2026':'2026 IT envelope','atterrissage prévu':'forecast at completion','impact compte de résultat 2026':'2026 P&L impact',
'projets':'projects','en dérive':'drifting','engagés':'committed','à arbitrer':'to arbitrate','projets au portefeuille':'projects in the portfolio','décisions dues':'decisions due',
'SPI portefeuille':'Portfolio SPI','CPI portefeuille':'Portfolio CPI','coût final prévu (EAC)':'forecast cost at completion (EAC)','écart à terminaison (VAC)':'variance at completion (VAC)','décisions déclenchées':'decisions triggered',
'bénéfices promis':'benefits promised','constatés à ce jour':'measured to date','jamais mesurés':'never measured','promesses non tenues':'promises not kept',
'décisions tenues':'decisions kept','taux de tenue':'hit rate','coût des décisions non tenues':'cost of decisions not kept','décalage causé par un refus':'delay caused by a refusal',
'PowerPoint':'PowerPoint','Excel':'Excel','PDF':'PDF','Lire':'Read','CRA':'Timesheet','Valider':'Approve','Arbitrer':'Arbitrate','Porte':'Gate','Admin':'Admin','Export':'Export',
'Préparer':'Prepare','En séance':'In session','Compte rendu':'Minutes','Fichier':'File','Mapping':'Mapping','Contrôle':'Check','écran':'screen','projet':'project','demande':'demand',
'Maintenir la décision':'Uphold the decision','Rouvrir le point':'Reopen the item','Escalader au COMEX':'Escalate to the executive committee','relance':'follow-up','risque':'risk','validation':'approval'
};

Object.assign(EN, {
'Pilotage du mois':'Monthly steering',
'Directeur des services terrain':'Director of field services','Demandeur métier':'Business requester','Demandeur':'Requester',
'Un demandeur nommé, joignable et disponible pour l\u2019instruction':'A named requester, reachable and available for the assessment',
'Le besoin décrit en une page, sans solution imposée':'The need described in one page, with no solution imposed',
'Un ordre de grandeur de valeur métier, même large':'An order of magnitude of business value, however broad',
'Une estimation de charge à ±30 %':'An effort estimate at ±30%',
'Les impacts SI, métier et réglementaires identifiés':'The IT, business and regulatory impacts identified',
'Un sponsor qui accepte de porter le sujet en comité':'A sponsor who agrees to carry the topic in committee',
'Un business case chiffré : bénéfice daté, propriétaire nommé':'A costed business case: dated benefit, named owner',
'La capacité disponible vérifiée sur la période visée':'Available capacity checked over the target period',
'Le coût ventilé en CAPEX et OPEX':'Cost split into CAPEX and OPEX',
'La décision de financement prise et tracée en comité':'The funding decision taken and recorded in committee',
'Un chef de projet affecté et informé':'A project manager assigned and informed',
'Le jalon de lancement inscrit à la feuille de route':'The launch milestone entered on the roadmap','Fiche de demande':'Request sheet','Décisions':'Decisions','affichées':'shown','repliées':'folded','station en cours':'current station','Soumettre la feuille':'Submit the sheet','Signaler ma surcharge':'Flag my overload','Demander un plan de rattrapage':'Ask for a recovery plan',
'Convoquer un arbitrage budgétaire':'Call a budget arbitration','Fixer une date limite':'Set a deadline','Inscrire à l\u2019ordre du jour':'Add to the agenda','Relancer les propriétaires':'Chase the owners',
'Escalader au comité':'Escalate to the committee','Signaler au comité':'Flag to the committee','Inscrire d\u2019office à l\u2019ordre du jour':'Add to the agenda automatically','Relancer les demandeurs':'Chase the requesters',
'fait · inscrit au journal':'done · written to the log','Portefeuille · table':'Portfolio · table','Portefeuille · matrice':'Portfolio · matrix','Portefeuille · calendrier':'Portfolio · calendar',
'Charge & temps · prévu':'Load & time · planned','Charge & temps · réalisé':'Load & time · actual','Décisions · à instruire':'Decisions · to assess','Décisions · en séance':'Decisions · in session','Décisions · passées au crible':'Decisions · put to the test',
'Économie · enveloppe':'Economics · envelope','Économie · prévision':'Economics · forecast','Économie · valeur constatée':'Economics · value observed','Pilotage · le mois':'Steering · the month','Pilotage · aujourd\u2019hui':'Steering · today','Mon pilotage':'My steering','Charge & temps':'Load & time','Ma charge & mon temps':'My load & my time',
'Économie du portefeuille':'Portfolio economics','Demandes & portes':'Demands & gates','Piloter':'Steer','Cadrer':'Frame','Conduire':'Run','Décider':'Decide','Rendre compte':'Account for it',
'Table':'Table','Calendrier':'Calendar','Passées au crible':'Put to the test','Prévu':'Planned','Réalisé':'Actual',
'tous les projets, ligne à ligne':'all projects, row by row','valeur × charge':'value × load','12 mois':'12 months','dossiers en préparation':'cases being prepared',
'la grille de décision':'the decision grid','ce que les décisions ont donné':'what the decisions produced','plan de charge et capacité nette':'capacity plan and net capacity','ce qui a été saisi':'what was entered',
'1 · Le mois':'1 · The month','2 · Aujourd\u2019hui':'2 · Today','1 · Enveloppe engagée et consommée':'1 · Envelope committed and spent','2 · Prévision à terminaison':'2 · Forecast at completion','3 · Valeur constatée':'3 · Value observed',
'Cycle du mois':'Monthly cycle','Registre des décisions':'Decision register','Cycle de septembre 2026 · séance du 18/09':'September 2026 cycle · 18/09 session',
'Le mois est le parcours':'The month is the journey','La décision est l\u2019objet':'The decision is the object',
'Préparer':'Prepare','Instruire':'Assess','Séance':'Session','Tracer':'Record','Mesurer':'Measure',
'Les règles remontent ce qui force une décision.':'Rules surface what forces a decision.',
'Des options chiffrées et une recommandation motivée.':'Costed options and a justified recommendation.',
'Un dossier, un temps, une décision tracée.':'One case, one slot, one recorded decision.',
'Le nouveau référentiel et les engagements datés.':'The new baseline and dated commitments.',
'Les décisions du cycle précédent, à l\u2019épreuve.':'Last cycle\u2019s decisions, put to the test.',
'livré':'delivered','à faire':'to do','en attente':'waiting','à compléter':'to complete','à tenir':'to hold','permanent':'ongoing',
'Ce que le mois impose':'What the month forces','saisines retenues':'referrals kept','en jeu ce mois':'at stake this month',
'Dérive':'Drift','Risque':'Risk','Charge':'Load','Bénéfice':'Benefit','Cadrage':'Framing','Budget':'Budget','Délai':'Lead time','Qualité':'Quality',
'Exposition':'Exposure','Conformité':'Compliance','Crédibilité':'Credibility','Échéance':'Due','Écart':'Gap','Durée':'Duration','Pic':'Peak',
'Promis':'Promised','Constaté':'Measured','Manque':'Shortfall','Estimé':'Estimated','Voté':'Approved','Consommé':'Consumed','Nature':'Nature',
'Mitigations':'Mitigations','Atterrissage':'Landing','Candidats':'Candidates','Valeur':'Value','Coût':'Cost','Fenêtres':'Windows','Surcoût':'Extra cost','Conflit':'Conflict','Réglementaire':'Regulatory',
'Instruire avant de débattre':'Assess before debating','Aucune saisine retenue':'No referral kept','Retour à Préparer':'Back to Prepare',
'prêt pour la séance':'ready for session','motif manquant':'reason missing','sans recommandation':'no recommendation',
'recommandée':'recommended','suggérée':'suggested','retenue':'selected',
'Motif de la recommandation — obligatoire':'Reason for the recommendation — required',
'Séance du 18 septembre':'Session of 18 September','minutes d\u2019ordre du jour':'minutes of agenda','dossiers tranchés':'cases decided','Présents':'Attending',
'Ordre du jour vide':'Empty agenda','Retour à Instruire':'Back to Assess','à trancher':'to decide','tranché':'decided','reporté':'deferred',
'Recommandation instruite':'Assessed recommendation','Motif porté au dossier':'Reason on file',
'Adopter la recommandation':'Adopt the recommendation','Retenir une autre option':'Choose another option','Reporter':'Defer',
'Adopté — recommandation suivie':'Adopted — recommendation followed','Adopté — option alternative retenue en séance':'Adopted — alternative chosen in session','Reporté au comité du 22 octobre':'Deferred to the 22 October committee',
'Pour':'For','Contre':'Against','Abstention':'Abstain','Réserve':'Reservation','Report':'Defer',
'Direction':'Executive','PMO':'PMO','DSI':'CIO','Métier':'Business',
'Ce que la séance a changé':'What the session changed','Aucune décision à tracer':'No decision to record','Retour à la séance':'Back to session',
'Enveloppe IT 2026':'2026 IT envelope','Charge du mois':'Load for the month','Bénéfices promis':'Promised benefits',
'Engagements ouverts par la séance':'Commitments opened by the session','Engagement':'Commitment','Porteur':'Owner',
'Procès-verbal figé et horodaté':'Minutes locked and timestamped',
'Le cycle se referme':'The cycle closes','Les décisions du cycle précédent, à l\u2019épreuve':'Last cycle\u2019s decisions, put to the test',
'Promis en séance':'Promised in session','Constaté à J+30':'Measured at D+30','Tenu':'Kept','Non tenu':'Not kept','Partiel':'Partial',
'Valeur acquise sur la nouvelle référence':'Earned value on the new baseline','Promesses arrivées à échéance':'Promises now due','Attendu · constaté':'Expected · measured',
'Porte ouverte':'Gate open','Porte fermée':'Gate closed','Station précédente':'Previous station','Station suivante':'Next station',
'Instruire les saisines':'Assess the referrals','Ouvrir la séance':'Open the session','Clore et tracer':'Close and record','Aller à la mesure':'Go to measurement','Ouvrir le cycle d\u2019octobre':'Open the October cycle',
'Registre des décisions · portefeuille DSI 2026':'Decision register · 2026 IT portfolio',
'en attente de décision':'awaiting decision','en jeu, tous dossiers':'at stake, all cases','promesses tenues':'promises kept',
'À instruire':'To assess','En séance':'In session','Décidé':'Decided','En mesure':'Being measured','Soldé':'Closed out','Tous':'All',
'Dossier de décision':'Decision case','Déclencheur':'Trigger','En jeu':'At stake','Chaîne':'Chain',
'étape franchie':'step completed','étape à venir':'step to come','dossier soldé':'case closed out',
'← Registre des décisions':'← Decision register','porteur du dossier':'case owner',
'Options':'Options','Décision':'Decision','Promesse':'Promise','Preuve':'Proof','fait':'done','à venir':'to come',
'pourquoi ce dossier existe':'why this case exists','comparées sur les mêmes axes':'compared on the same axes',
'Options instruites':'Assessed options','ce qui a été retenu, et ce qui a été refusé':'what was chosen, and what was refused','pas encore prise':'not yet taken',
'Option retenue':'Option chosen','Explicitement écarté — et pourquoi':'Explicitly ruled out — and why',
'ce que la décision engage, daté et porté':'what the decision commits to, dated and owned',
'Indicateur':'Indicator','Montant engagé':'Amount committed','Mesuré le':'Measured on','Qui porte la promesse':'Who owns the promise',
'À quoi on saura que c\u2019est tenu':'How we will know it was kept',
'la promesse a-t-elle été tenue':'was the promise kept','La chaîne repart':'The chain restarts',
'Dérive budgétaire':'Budget drift','Surcharge':'Overload','Dépendance':'Dependency','Contrainte budget':'Budget constraint','Sunk cost':'Sunk cost',
});

Object.assign(EN, {
'Le cycle':'The cycle','Instruments d\u2019arbitrage':'Arbitration tools','Mes projets':'My projects','Ma fiche projet':'My project sheet','Mon activité':'My activity',
'Ma feuille de temps':'My timesheet','Ma charge':'My load','Ce qui me concerne':'What concerns me','Décisions sur mes projets':'Decisions on my projects',
'Mes risques':'My risks','Bénéfices que je porte':'Benefits I own','Ma vue':'My view','Tableau COMEX':'Executive dashboard','Tenir les promesses':'Keep the promises','Promesses':'Promises',
'Accès refusé':'Access denied','Rôle endossé':'Role assumed','Droit exigé':'Right required','Ce qu\u2019il permet':'What it allows','Qui peut l\u2019ouvrir':'Who can grant it',
'Retour à mon accueil':'Back to my home','Ouvrir la matrice des droits':'Open the rights matrix',
'Ouvrir le budget du projet':'Open the project budget','Ouvrir le registre des risques':'Open the risk register','Ouvrir le plan de charge':'Open the capacity plan',
'Ouvrir le suivi des bénéfices':'Open benefit tracking','Ouvrir la fiche projet':'Open the project sheet',
'feuille de temps à soumettre':'timesheet to submit','Ouvrir ma feuille de temps':'Open my timesheet','Répondre au challenge':'Answer the challenge','Compléter ma fiche':'Complete my sheet',
'Lire le dossier':'Read the case','Voir la décision':'See the decision','Voir ma charge':'See my load','Ouvrir la séance':'Open the session','Voir les promesses':'See the promises',
'Ouvrir le budget':'Open the budget','Voir la stratégie':'See the strategy','Ouvrir la grille':'Open the grid','Ouvrir le cycle':'Open the cycle',
'saisine(s) prêtes pour la séance':'referral(s) ready for session','promesse(s) non tenue(s)':'promise(s) not kept','enveloppe 2026 dépassée':'2026 envelope exceeded',
'Direction':'Executive','COMEX, direction générale':'Executive committee, general management',
});

const FRAG = [
['décision(s) prise(s)','decision(s) taken'],['projet(s) affiché(s) sur','project(s) shown of'],['risque(s) ·','risk(s) ·'],['clos','closed'],
['demande(s) ·','demand(s) ·'],['encore en instruction','still under review'],['levier(s) simulé(s)','lever(s) simulated'],['critère(s) rempli(s)','criteria met'],
['tranchée(s)','settled'],['fait(s)','done'],['étapes','steps'],['étape','step'],['heures saisies en CRA sur la période','hours entered on timesheets over the period'],
['projets passés en dérive depuis le','projects that started drifting since'],['en dérive · ','drifting · '],['à surveiller · ','to watch · '],[' projets tenus',' projects on track'],[' projets',' projects'],['de budget engagé en plus','of extra committed budget'],
['nouveau risque critique ouvert','new critical risk opened'],['décisions que vous avez enregistrées','decisions you recorded'],['risques que vous avez clos','risks you closed'],
['décisions à prendre','decisions to take'],['risques en revue dépassée','risks past their review date'],['profils en surcharge','overloaded profiles'],
['écarts SPI ou CPI','SPI or CPI variances'],['demandes à instruire','demands to review'],['Ouvrir la séance','Open the session'],['Voir le registre','See the register'],
['Voir la charge','See the load'],['Voir la valeur acquise','See earned value'],['Ouvrir le pipeline','Open the pipeline'],['Ouvrir le portefeuille','Open the portfolio'],
['Préparer le comité','Prepare the committee'],['Voir le portefeuille','See the portfolio'],['Ouvrir le plan de charge','Open the capacity plan'],['Voir Mon CRA','Open my timesheet'],
['Voir les bénéfices','See the benefits'],['Revoir la stratégie','Revisit the strategy'],['Simuler un scénario','Simulate a scenario'],['Voir les leviers','See the levers'],
['Suivre les bénéfices','Track the benefits'],['Ouvrir la stratégie','Open the strategy'],['Ouvrir mon CRA','Open my timesheet'],['Revenir à ma journée','Back to my day'],
['Voir la matrice','See the matrix'],['Retour à la séance','Back to the session'],['Ouvrir le registre','Open the register'],['Importer un fichier','Import a file'],
['Voir le paramétrage','See the settings'],['Revoir les bénéfices','Revisit the benefits'],['Relancer maintenant','Chase now'],['Relance envoyée','Follow-up sent'],
['Ouvrir la validation','Open the approval'],['Préparer le relevé','Prepare the snapshot'],['Confirmer le passage en','Confirm the crossing to'],
['Tous les critères doivent être remplis','All criteria must be met'],['Importer les 8 lignes','Import the 8 rows'],['Tranchez les','Settle the'],
['ligne(s) douteuse(s)','questionable row(s)'],['Générer le fichier','Generate the file'],['Choisissez au moins une section','Choose at least one section'],
['Masquer les sources','Hide the sources'],['Afficher les sources','Show the sources'],['Déléguer l\u2019arbitrage','Delegate arbitration'],['Révoquer la délégation','Revoke the delegation'],
['Active jusqu\u2019au','Active until'],['Aucune délégation en cours','No delegation in force'],['cette session','this session'],['il y a','ago '],['hier','yesterday'],
['à l\u2019instant','just now'],['Cycle de septembre · J-9 avant le comité','September cycle · 9 days to the committee'],['sem.','wks'],['semaine complète','full week'],
['saisies ·','entered ·'],['h attendues','h expected'],['par rapport à l\u2019attendu','against expected'],['Aucune surcharge en','No overload in'],
['profil(s) au-delà de la capacité en','profile(s) beyond capacity in'],['ETP planifiés','FTE planned'],['ETP disponibles','FTE available'],
['capacité nette','net capacity'],['finançables','fundable'],['aucune saisie CRA sur ce projet','no timesheet entry on this project'],
['dont','of which'],['saisis en CRA sur la période','entered on timesheets over the period'],['du budget engagé','of the committed budget'],
['action(s) de mitigation en retard ou non décidée(s)','mitigation action(s) late or undecided'],['toutes les mitigations sont sous contrôle','all mitigations are under control'],
['mitigation rentable','mitigation pays off'],['gain à peine supérieur au coût','gain barely above the cost'],['la mitigation coûte plus que le risque évité','the mitigation costs more than the risk it avoids'],
['exposition','exposure'],['mitigation','mitigation'],['retour','return'],['cible','target'],['Faite','Done'],['En cours','In progress'],['Planifiée','Planned'],['En retard','Late'],['À décider','To decide'],
['nature(s) de dépense hors de la cible votée','nature(s) of spend outside the voted target'],['La composition du portefeuille tient la cible','The portfolio mix is on target'],
['décision(s) sur','decision(s) out of'],['financé(s)','funded'],['sous condition','conditional'],['reporté(s)','deferred'],
['section(s)','section(s)'],['planches','slides'],['feuilles','sheets'],['pages','pages'],['relevé du','snapshot of'],['geste(s) tracé(s) pendant cette session','action(s) traced during this session'],
['Porte','Gate'],['franchie','crossed'],['Décision enregistrée','Decision recorded']
];


Object.assign(EN, {
'Clair':'Light','Sombre':'Dark',
'pondérations et classement':'weightings and ranking','décision projet par projet':'project-by-project decision','trace et diffusion':'record and distribution',
'Qualité':'Quality','Ressources':'Resources','Valeur':'Value','Coût':'Cost','Coût maîtrisé':'Cost efficiency','Risque à ne pas faire':'Risk of not doing',
'Tenir l\u2019enveloppe IT 2026 à 18,0 M€':'Hold the 2026 IT envelope at 18.0 M€',
'Maintenir le SPI portefeuille au-dessus de 0,95':'Keep the portfolio SPI above 0.95',
'Ne pas dépasser 95 % de la capacité nette':'Stay below 95 % of net capacity',
'Enveloppe votée au COMEX de décembre : 11,0 M€ de CAPEX et 7,0 M€ d\u2019OPEX.':'Envelope voted at the December executive committee: 11.0 M€ of CAPEX and 7.0 M€ of OPEX.',
'Tenue des jalons engagés, mesurée sur la valeur acquise.':'Committed milestones held, measured through earned value.',
'Charge crête sur 14,4 ETP nets : 18 ETP déclarés, 80 % de disponibilité réelle.':'Peak load against 14.4 net FTE: 18 declared, 80 % real availability.',
'Rien ne bloque : le portefeuille est à jour et le comité est prêt.':'Nothing is blocked: the portfolio is up to date and the committee is ready.',
'Une mitigation dont la date est passée n\u2019est plus une mitigation, c\u2019est un problème.':'A mitigation past its date is no longer a mitigation, it is a problem.',
'Sous 0,90, la décision correspondante est inscrite d\u2019office à l\u2019ordre du jour.':'Below 0.90, the matching decision goes on the agenda automatically.',
'En attente de cadrage ou de faisabilité : une porte non franchie bloque le pipeline.':'Awaiting scoping or feasibility: an uncrossed gate blocks the pipeline.',
'L\u2019enveloppe 2026 est tenue':'The 2026 envelope holds',
'consommé + reste à engager réestimé':'spent + re-forecast estimate to complete',
'CAPEX amorti sur 5 ans + OPEX':'CAPEX depreciated over 5 years + OPEX',
'Administrateur':'Administrator'
});
FRAG.push(
['Une demande franchie en ','A demand cleared at '],[' devient un projet : elle rejoint le portefeuille et le plan de charge.',' becomes a project: it joins the portfolio and the capacity plan.'],
['Comité du 18 septembre','Committee of 18 September'],['projets soumis','projects submitted'],
['Capacité nette épuisée après le rang','Net capacity exhausted after rank'],['Capacité nette épuisée après','Net capacity exhausted after'],['projet(s) finançable(s)','fundable project(s)'],['restant à trancher','left to decide'],['le scénario arrêté a sorti','the settled scenario took out'],['ils ne pèsent plus','they no longer weigh'],['sorti(s) par scénario','out by scenario'],
['au-delà, financer revient à promettre sans capacité. Sortez un projet, obtenez des ETP, ou décalez — mais ne signez pas','beyond it, funding means promising without capacity. Drop a project, get more FTE, or push it out — but do not sign'],
['le dernier en l\u2019état','the last one as it stands'],['derniers en l\u2019état','last ones as they stand'],
['Les','The'],['projets soumis tiennent dans la capacité nette. Le classement peut être financé de bout en bout.','submitted projects fit within net capacity. The ranking can be funded end to end.'],
['enveloppe votée','envelope voted'],['plafond COMEX','executive ceiling'],['vs plafond','vs ceiling'],['d\u2019amortissement','of depreciation'],
['L\u2019enveloppe 2026 est dépassée de','The 2026 envelope is exceeded by'],
['Le dépassement porte sur les deux natures :','The overrun hits both natures:'],['de CAPEX et','of CAPEX and'],
['d\u2019OPEX. Un report d\u2019achat déplace la charge sur 2027, une immobilisation la lisse sur cinq ans, un passage en cloud la rend perpétuelle : ce ne sont pas des économies équivalentes.','of OPEX. Deferring a purchase moves the charge to 2027, capitalising it spreads it over five years, moving to cloud makes it perpetual: these are not equivalent savings.'],['Un report d\u2019achat déplace la charge sur 2027, une immobilisation la lisse sur cinq ans, un passage en cloud la rend perpétuelle : ce ne sont pas des économies équivalentes.','Deferring a purchase moves the charge to 2027, capitalising it spreads it over five years, moving to cloud makes it perpetual: these are not equivalent savings.'],
['sujet(s) demandent une décision de votre part aujourd\u2019hui.','item(s) need a decision from you today.'],
['En attente depuis','Waiting for'],['jours en moyenne,','days on average,'],['pour le plus ancien. Un sujet qui attend une décision consomme du budget sans produire de valeur.','for the oldest. An item waiting for a decision burns budget without producing value.'],
['Le comité du 18 septembre ne peut pas être clôturé tant que ces projets ne sont pas tranchés.','The 18 September committee cannot be closed until these projects are settled.'],
['Au-delà de la capacité déclarée en','Beyond declared capacity in'],[': un jalon va sauter si rien ne bouge.',': a milestone will slip if nothing moves.'],
['Comité du','Committee of'],['septembre','September'],['décision(s) prise(s)','decision(s) taken'],
['immobilisations : matériel, licences perpétuelles, développements immobilisés','capitalised: hardware, perpetual licences, capitalised development'],
['charges de l\u2019exercice : abonnements, conseil, hébergement, run','expenses of the year: subscriptions, consulting, hosting, run'],
['CAPEX + OPEX, tel que voté en décembre','CAPEX + OPEX, as voted in December'],
['consommé réel + reste à engager déclaré par les chefs de projet — pas la soustraction budget moins consommé','actual spend + estimate to complete declared by project managers — not budget minus spend'],
['ce que la DAF constatera réellement cette année','what finance will actually book this year'],
['Licences, intégration, matériel de bascule','Licences, integration, cutover hardware'],['Développements immobilisés · abonnement SaaS paie','Capitalised development · payroll SaaS subscription'],
['Matériel, baies, câblage · maintenance','Hardware, racks, cabling · maintenance'],['Conseil et animation — non immobilisable','Consulting and facilitation — cannot be capitalised'],
['Développement portail · hébergement','Portal development · hosting'],['Paramétrage immobilisé · licences par siège','Capitalised configuration · per-seat licences'],
['Socle technique · consommation cloud','Technical platform · cloud consumption'],['Outillage · audit et run réglementaire','Tooling · audit and regulatory run']
);

Object.assign(EN, {
'Faite':'Done','En cours':'In progress','Planifiée':'Planned','En retard':'Late','À décider':'To decide',
'La composition du portefeuille tient la cible':'The portfolio mix is on target',
'Tout part des engagements de la DSI : trois axes, trois cibles votées au COMEX.':'It all starts with the IT commitments: three axes, three targets voted by the executive committee.',
'Une demande arrive du métier : dématérialiser les factures fournisseurs.':'A demand comes in from the business: digitise supplier invoices.',
'Elle entre en G1, cadrage. À ce stade rien n\u2019est promis à personne.':'It enters G1, scoping. At this stage nothing is promised to anyone.',
'Instruite, elle franchit G2 : la faisabilité est établie, le coût est chiffré.':'Once reviewed it clears G2: feasibility is established, the cost is quantified.',
'G3, c\u2019est l\u2019engagement — et l\u2019engagement se demande au comité, pas à l\u2019outil.':'G3 is commitment — and commitment is asked of the committee, not of the tool.',
'La séance s\u2019ouvre sur les pondérations : valeur, risque à ne pas faire, coût.':'The session opens on the weightings: value, risk of not doing, cost.',
'Le classement se recalcule à chaque curseur : plus personne ne décide au doigt mouillé.':'The ranking recomputes with every slider: nobody decides on a hunch any more.',
'En séance, on tranche projet par projet, dans l\u2019ordre du classement.':'In session, decisions are taken project by project, in ranking order.',
'SAP est financé, sous réserve du plan de reprise de données.':'SAP is funded, subject to the data migration plan.',
'Le SIRH est conditionné : le renfort recette devra être trouvé avant décembre.':'The HRIS is conditional: testing reinforcement must be found before December.',
'Cinq décisions, cinq confirmations : chacune est horodatée et attribuée.':'Five decisions, five confirmations: each one timestamped and attributed.',
'Le compte rendu s\u2019écrit tout seul : c\u2019est la trace opposable de la séance.':'The minutes write themselves: this is the record that can be held up later.',
'La demande est devenue un projet : elle entre au portefeuille avec son propriétaire.':'The demand has become a project: it enters the portfolio with its owner.',
'Et un projet engagé coûte des ETP — c\u2019est la capacité qui arbitrera la suite.':'And a committed project costs FTE — capacity will arbitrate what comes next.',
'Rien ne se perd : chaque geste de la séance est inscrit au journal.':'Nothing is lost: every action of the session is written to the log.',
'Mercredi 17 h : le chef de projet déclare sa semaine, cinq colonnes, rien de plus.':'Wednesday 5pm: the project manager files their week, five columns, nothing more.',
'Il saisit aussi son reste à faire : c\u2019est lui qui sait, l\u2019outil ne l\u2019invente pas.':'They also enter their estimate to complete: they are the ones who know, the tool does not invent it.',
'Deux personnes ont modifié la même ligne du plan : l\u2019outil ne choisit pas à leur place.':'Two people edited the same plan line: the tool does not choose for them.',
'Le PMO fusionne les deux versions : l\u2019écart est tracé, personne n\u2019est écrasé.':'The PMO merges both versions: the gap is traced, nobody is overwritten.',
'Les heures saisies deviennent du coût réel : le CPI bouge le soir même.':'Hours entered become actual cost: the CPI moves the same evening.',
'Et ce qui doit remonter remonte, sans attendre une réunion pour le découvrir.':'And what must surface surfaces, without waiting for a meeting to find out.',
'Le COMEX ne veut pas un tableau de bord : il veut savoir ce qu\u2019il doit trancher.':'The executive committee does not want a dashboard: it wants to know what it must settle.',
'Deux axes sur trois sortent de la cible votée : le budget et la capacité.':'Two axes out of three are off the voted target: budget and capacity.',
'Chaque levier est chiffré sur les trois axes — et chacun a son prix politique.':'Every lever is quantified on all three axes — and each has its political price.',
'Trois leviers retenus ramènent les trois axes dans la cible. Le reste est un choix.':'Three levers bring all three axes back on target. The rest is a choice.',
'Le scénario correspondant se teste avant d\u2019être promis : faisable, ou pas.':'The matching scenario is tested before being promised: feasible, or not.',
'Un levier retenu n\u2019existe que lorsqu\u2019il devient une décision de comité.':'A lever only exists once it becomes a committee decision.',
'Jour 1 : l\u2019espace est vide. Aucun tableau de bord ne peut mentir encore.':'Day 1: the workspace is empty. No dashboard can lie yet.',
'On part de ce qui existe déjà : le fichier Excel que le PMO tient à la main.':'Start from what already exists: the spreadsheet the PMO keeps by hand.',
'Les colonnes sont reconnues, le reste est ignoré plutôt que deviné.':'Columns are recognised, the rest is ignored rather than guessed.',
'Deux lignes sont rejetées, quatre sont douteuses : l\u2019outil le dit avant d\u2019importer.':'Two rows are rejected, four are questionable: the tool says so before importing.',
'Chaque ligne douteuse se tranche : corriger, ou importer tel quel et l\u2019assumer.':'Every questionable row is settled: correct it, or import as is and own it.',
'Huit projets entrent. La fiabilité de la donnée est affichée, pas cachée.':'Eight projects come in. Data reliability is displayed, not hidden.',
'Le portefeuille est vivant en un quart d\u2019heure — et il est le vôtre.':'The portfolio is alive in a quarter of an hour — and it is yours.',
'Un risque dont la date de revue est passée n\u2019est plus un risque : c\u2019est un problème.':'A risk past its review date is no longer a risk: it is a problem.',
'La cotation avant/après montre ce que la mitigation est censée faire gagner.':'The before/after rating shows what the mitigation is supposed to buy.',
'Sur la fiche projet, le risque et le jalon qu\u2019il menace sont côte à côte.':'On the project sheet, the risk and the milestone it threatens sit side by side.',
'L\u2019escalade se termine toujours au même endroit : une décision, avec un nom dessus.':'Escalation always ends in the same place: a decision, with a name on it.',
'Livré dans les délais ne veut pas dire livré pour rien : la valeur acquise le dit.':'Delivered on time does not mean delivered for nothing: earned value says so.',
'Six mois après, on mesure la promesse. Deux bénéfices sur huit ne sont pas tenus.':'Six months on, the promise is measured. Two benefits out of eight are not kept.',
'Une promesse non tenue doit corriger la stratégie, pas seulement le projet.':'A promise not kept must correct the strategy, not just the project.',
'Et tout ce qui a été décidé reste lisible, un an après, dans le journal.':'And everything decided stays readable, a year later, in the log.',
'Le compte rendu est diffusé depuis douze minutes. La direction commerciale n\u2019est pas d\u2019accord.':'The minutes went out twelve minutes ago. Sales does not agree.',
'Contester n\u2019est pas un raté du processus : c\u2019est le processus. Trois réponses, aucune n\u2019est neutre.':'Challenging is not a failure of the process: it is the process. Three answers, none of them neutral.',
'Le point est rouvert pour le 02.10 — avec une pièce à produire et une date, pas une promesse.':'The item is reopened for 02.10 — with a document to produce and a date, not a promise.',
'La contestation et la réponse sont datées, attribuées et conservées avec la décision.':'The challenge and the answer are dated, attributed and kept with the decision.',
'Six mois plus tard, on saura qui avait raison. C\u2019est tout l\u2019intérêt d\u2019avoir tracé.':'Six months later we will know who was right. That is the whole point of having traced it.'
});
Object.assign(EN, {
'De la demande à l\u2019engagement':'From demand to commitment','le parcours central':'the core journey',
'La semaine du chef de projet':'The project manager\u2019s week','saisir, alerter, replanifier':'enter, alert, replan',
'Du COMEX à la décision budgétaire':'From the executive committee to the budget decision','la vue direction':'the executive view',
'Le premier jour d\u2019un nouveau client':'A new client\u2019s first day','de l\u2019espace vide au portefeuille vivant':'from empty workspace to living portfolio',
'L\u2019escalade d\u2019un risque':'Escalating a risk','jusqu\u2019à la décision':'all the way to the decision',
'De la clôture aux bénéfices':'From closure to benefits','ce que le projet a vraiment rapporté':'what the project actually returned',
'Quand la décision est contestée':'When the decision is challenged','le désaccord fait partie du processus':'disagreement is part of the process',
'Maintenir la décision':'Uphold the decision','la contestation est jointe au compte rendu, sans le rouvrir':'the challenge is attached to the minutes, without reopening them',
'Rouvrir le point':'Reopen the item','il repasse au comité du 02.10 avec le dossier commercial':'it goes back to the 02.10 committee with the sales file',
'Escalader au COMEX':'Escalate to the executive committee','arbitrage hors séance, sous 8 jours':'out-of-session arbitration, within 8 days'
});
FRAG.push(
['Une demande franchie en ','A demand cleared at '],[' devient un projet : elle rejoint le portefeuille et le plan de charge.',' becomes a project: it joins the portfolio and the capacity plan.'],
['Une nature de coût n\u2019est pas l\u2019autre : ce qui tient l\u2019enveloppe peut charger le compte de résultat.','One cost nature is not the other: what fits the envelope can still hit the P&L.'],
['ligne(s) douteuse(s) non tranchée(s) — le portefeuille affiche des chiffres qu\u2019il ne garantit pas','questionable row(s) unsettled — the portfolio shows figures it does not guarantee'],
['Données contrôlées · fiabilité','Data checked · reliability'],['ligne(s) assumée(s) telle(s) quelle(s)','row(s) accepted as they are'],
['sur le référentiel, charge à','against baseline, load at'],['en revue dépassée','past their review date'],
['C\u2019est le sujet qui coûte le plus cher si rien n\u2019est décidé au comité du 18.','This is the most expensive item if nothing is decided at the committee on the 18th.'],
['aucun risque en retard','no overdue risk'],['nature(s) de dépense hors de la cible votée','nature(s) of spend outside the voted target'],
['Un portefeuille ne se pilote pas projet par projet','A portfolio is not steered project by project'],
['c\u2019est sa composition qui engage la DSI. Un écart durable sur une nature de dépense se corrige à l\u2019entrée du pipeline, pas en séance d\u2019arbitrage.','it is its composition that commits the IT department. A lasting gap on one nature of spend is fixed at the entrance of the pipeline, not in an arbitration session.'],
['Réglementaire, dette technique, efficacité et croissance restent dans les proportions votées. La composition n\u2019appelle pas d\u2019arbitrage.','Regulatory, technical debt, efficiency and growth stay within the voted proportions. The mix needs no arbitration.']
);
var FRAGS2 = 1;

FRAG.push(
['Une demande franchie en ','A demand cleared at '],[' devient un projet : elle rejoint le portefeuille et le plan de charge.',' becomes a project: it joins the portfolio and the capacity plan.'],
['Les projets en dérive attendent une décision. Le comité du 18 est à J-9.','Projects off track are waiting on a decision. The committee sits in 9 days.'],
['Un écart de délai se traite par un levier : décaler, réduire le périmètre ou renforcer.','A schedule gap is closed with a lever: shift it, cut the scope, or add people.'],
['Un décalage se paie en charge : vérifiez le plan avant de l\u2019annoncer.','A slip is paid for in capacity: check the plan before you announce it.'],
['Les projets à sortir ou à sécuriser se testent en scénario avant d\u2019être proposés.','Projects to drop or protect are tested as a scenario before being proposed.'],
['Une fois les décisions prises, le compte rendu se diffuse et les bénéfices se suivent.','Once the decisions are made, the minutes go out and the benefits get tracked.'],
['Un scénario faisable se soumet au comité, avec la liste des projets qui sortent.','A feasible scenario goes to the committee with the list of projects being dropped.'],
['Le plan est une prévision : le consommé réel remonte des CRA de l\u2019équipe.','The plan is a forecast: actuals come up from the team timesheets.'],
['Les mitigations en retard ou non décidées remontent à l\u2019ordre du jour du comité.','Overdue or undecided mitigations go straight onto the committee agenda.'],
['Vos heures alimentent le coût réel : l\u2019écart de coût se lit dans la valeur acquise.','Your hours feed actual cost: the cost variance shows up in earned value.'],
['Un projet livré ne prouve rien : le bénéfice se mesure à son échéance.','A delivered project proves nothing: the benefit is measured at its due date.'],
['Une promesse non tenue doit corriger la stratégie, pas seulement le projet.','A broken promise must correct the strategy, not just the project.'],
['Le mode projection sert la séance : revenez à la grille pour trancher.','Projection mode serves the room: go back to the grid to decide.'],
['Une fois les projets importés, affectez les ressources dans le plan de charge.','Once projects are imported, assign resources in the capacity plan.'],
['Les critères et les seuils se règlent avec les engagements qu\u2019ils servent.','Criteria and thresholds are set together with the commitments they serve.'],
['Une décision se juge à ce qu\u2019elle a produit, pas à la qualité de la séance.','A decision is judged on what it produced, not on how good the meeting was.'],
['Un espace vide se remplit par le haut : le fichier d\u2019abord, les décisions ensuite.','An empty space fills from the top: the file first, the decisions after.'],
['Le mobile sert la saisie et l\u2019alerte ; l\u2019arbitrage se joue au bureau, en séance.','Mobile carries entry and alerts; arbitration happens at the desk, in session.'],
['Préparer le comité','Prepare the committee'],['Voir les leviers','See the levers'],['Simuler un scénario','Simulate a scenario'],
['Suivre les bénéfices','Track the benefits'],['Ouvrir la séance','Open the session'],['Voir Mon CRA','Open my timesheet'],
['Voir la valeur acquise','See earned value'],['Voir les bénéfices','See the benefits'],['Revoir la stratégie','Revisit the strategy'],
['Retour à la séance','Back to the session'],['Ouvrir le plan de charge','Open the capacity plan'],['Ouvrir la stratégie','Open the strategy'],
['Revoir les bénéfices','Revisit the benefits'],['Importer un fichier','Import a file']
);
var FRAGS = FRAG.filter(function (p) { return p[0].length >= 14; }).sort(function (x, y) { return y[0].length - x[0].length; });

Object.assign(EN, {
'Lire le portefeuille en trente secondes':'Read the portfolio in thirty seconds',
'Ouvrez Vue d\u2019ensemble et cliquez un projet en dérive pour ouvrir sa fiche.':'Open Overview and click a drifting project to open its sheet.',
'Un portefeuille ne se lit pas ligne par ligne. On cherche d\u2019abord ce qui dérive, puis on va voir pourquoi — jamais l\u2019inverse.':'A portfolio is not read line by line. You look first for what is drifting, then you go and see why — never the other way round.',
'Le rouge n\u2019est pas une alerte à traiter plus tard : c\u2019est le seul endroit où votre attention crée de la valeur.':'Red is not an alert for later: it is the only place where your attention creates value.',
'Trancher votre première décision':'Take your first decision',
'Écran Comité, onglet En séance : financez, conditionnez ou reportez un projet.':'Committee screen, In session tab: fund, condition or defer a project.',
'Un comité ne sert pas à commenter l\u2019avancement mais à trancher. Trois réponses suffisent — et ne rien dire n\u2019en est pas une.':'A committee is not there to comment on progress but to decide. Three answers are enough — and saying nothing is not one of them.',
'Toute décision est horodatée, attribuée et notifiée. C\u2019est ce qui la rend opposable six mois plus tard.':'Every decision is timestamped, attributed and notified. That is what makes it hold up six months later.',
'Vérifier qu\u2019une décision tient la capacité':'Check a decision against capacity',
'Ouvrez Plan de charge et repérez les profils au-delà de 100 %.':'Open the capacity plan and spot the profiles above 100%.',
'Financer un projet sans regarder la capacité, c\u2019est promettre une date que personne ne peut tenir. La contrainte réelle est rarement l\u2019argent.':'Funding a project without looking at capacity is promising a date nobody can hold. The real constraint is rarely money.',
'Un profil en surcharge est une date de livraison qui glisse, pas une ligne de tableau.':'An overloaded profile is a delivery date slipping, not a row in a table.',
'Traiter un risque avant qu\u2019il ne devienne un fait':'Handle a risk before it becomes a fact',
'Écran Risques : clôturez un risque traité, ou escaladez-en un dont la revue est dépassée.':'Risks screen: close a risk that has been handled, or escalate one past its review date.',
'Un registre de risques qui ne bouge jamais ne sert à rien. Ce qui compte n\u2019est pas la liste, c\u2019est la date de la prochaine action.':'A risk register that never moves is useless. What counts is not the list but the date of the next action.',
'Une mitigation sans propriétaire ni échéance n\u2019est pas une mitigation : c\u2019est une intention.':'A mitigation with no owner and no due date is not a mitigation: it is an intention.',
'Emporter la séance':'Take the session away',
'Cliquez Exporter et composez le document du comité.':'Click Export and compose the committee document.',
'Le travail de pilotage ne vaut que s\u2019il sort de l\u2019outil. Ce qui n\u2019est pas diffusé n\u2019a pas été décidé.':'Steering work only counts if it leaves the tool. What is not circulated was not decided.',
'Le compte rendu se génère depuis les décisions prises, jamais ressaisi à la main : c\u2019est la même source.':'The minutes are generated from the decisions taken, never retyped by hand: it is the same source.',
'La règle : une décision d\u2019engagement se prépare avant la séance. Ce qui arrive non instruit en comité repart non tranché.':'The rule: a commitment decision is prepared before the session. Whatever arrives unreviewed leaves undecided.',
'La règle : ce qui est saisi par ceux qui font vaut mieux que ce qui est reporté par ceux qui suivent. La feuille de temps n\u2019est pas du contrôle, c\u2019est la source du coût réel.':'The rule: what is entered by those who do the work beats what is reported by those who watch it. Timesheets are not control, they are the source of actual cost.',
'La règle : un arbitrage se fait sous contrainte de capacité, jamais sur la seule valeur. Un portefeuille qui dépasse sa capacité ne livre pas plus, il livre plus tard.':'The rule: arbitration happens under a capacity constraint, never on value alone. A portfolio beyond its capacity does not deliver more, it delivers later.',
'La règle : on ne démarre pas avec un fichier parfait. On démarre avec ce qui existe, et on dit ce qui est douteux plutôt que de le corriger en silence.':'The rule: you do not start with a perfect file. You start with what exists, and you flag what is doubtful rather than silently correcting it.',
'La règle : un risque dont la date de revue est passée n\u2019est plus un risque, c\u2019est un problème. L\u2019escalade est un geste normal, pas un aveu d\u2019échec.':'The rule: a risk past its review date is no longer a risk, it is a problem. Escalating is a normal move, not an admission of failure.',
'La règle : un projet livré ne prouve rien. Le bénéfice se constate à sa date de mesure, par un propriétaire nommé.':'The rule: a delivered project proves nothing. The benefit is measured at its due date, by a named owner.',
'La règle : une décision contestée reste appliquée jusqu\u2019à ce qu\u2019une autre la remplace. Le désaccord se trace, il n\u2019arrête pas le projet.':'The rule: a challenged decision stays in force until another replaces it. Disagreement is traced, it does not stop the project.'
});

Object.assign(EN, {
'Hors production':'Non-productive','OPEX r\u00e9current':'Recurring OPEX','CAPEX projet':'Project CAPEX','OPEX projet':'Project OPEX',
'non imputable':'not chargeable','automatique':'automatic','Jour f\u00e9ri\u00e9':'Public holiday','Formation':'Training',
'Cong\u00e9s, RTT, maladie':'Leave, RTT, sick leave','Run & maintenance applicative':'Application run & maintenance',
'Support niveau 3 \u2014 incidents':'Level-3 support \u2014 incidents','Renvoy\u00e9':'Returned','\u00c0 venir':'Not open','Non soumis':'Not submitted',
'Chef de projet SIRH':'HRIS project manager','Architecte SI':'IT architect','Business analyst':'Business analyst','Prestataire int\u00e9gration':'Integration contractor',
'Deux jours d\u00e9clar\u00e9s sur SAP rel\u00e8vent du run applicatif : reventilez sur la ligne Run.':'Two days booked to SAP belong to application run: move them to the Run line.',
'La formation n\u2019est pas sur la ligne d\u00e9di\u00e9e : un projet ne porte pas un jour de formation.':'Training is not on its own line: a project does not carry a training day.',
'Des jours sont imput\u00e9s sur un projet clos depuis le 31 ao\u00fbt.':'Days are booked to a project closed since 31 August.'
});

function tr(s) {
  if (typeof s !== 'string' || !s) return s;
  if (EN[s] !== undefined) return EN[s];
  if (/rgba|rgb\(|#[0-9A-Fa-f]{3}|px|em\)|^[\d\s.,%+×−–—:/-]*$|^(transparent|none|line-through|auto|paused|running|inherit)$/.test(s)) return s;
  var out = s;
  for (var i = 0; i < FRAGS.length; i++) { if (out.indexOf(FRAGS[i][0]) !== -1) out = out.split(FRAGS[i][0]).join(FRAGS[i][1]); }
  return out;
}
function trad(v) {
  if (typeof v === 'string') return tr(v);
  if (Array.isArray(v)) return v.map(trad);
  if (v && typeof v === 'object' && !v.$$typeof && !React.isValidElement(v) && Object.getPrototypeOf(v) === Object.prototype) {
    var o = {}; for (var k in v) o[k] = trad(v[k]); return o;
  }
  return v;
}

// ---- lot économie : aides et traductions (budget, valeur acquise, bénéfices, stratégie, règles d'alerte, export) ----
// projet porté par chaque levier : un levier dont le projet est sorti du portefeuille 2026 ne compte plus
const LEVIER_PROJET = { l1: 'four', l2: 'sap', l3: 'sap', l4: 'cyber', b1: 'dc', b2: 'sirh', b3: 'sap', b4: 'cyber' };
const NEUTRE_ECO = 'rgba(255,255,255,0.55)';
// arrondi au centime de million, avant toute comparaison à une enveloppe ou à un seuil
const arrondi2 = (v) => Math.round((Number(v) || 0) * 100) / 100;
const fmtMEur = (v, d) => fmtNombre(arrondi2(v), d == null ? 2 : d) + ' M€';
const fmtMEurSigne = (v, d) => fmtSigne(arrondi2(v), d == null ? 2 : d) + ' M€';
// jour de démonstration, lu dans AUJOURDHUI (« jj.mm.aaaa »), et dates « jj/mm » de son exercice
const jourUtcEco = (t) => { const m = /^(\d{1,2})\.(\d{1,2})\.(\d{4})$/.exec(String(t || '').trim()); return m ? Date.UTC(Number(m[3]), Number(m[2]) - 1, Number(m[1])) : NaN; };
const JOUR_DEMO_ECO = jourUtcEco(AUJOURDHUI);
const ANNEE_DEMO_ECO = new Date(JOUR_DEMO_ECO).getUTCFullYear();
const joursAvantDemo = (jjmm) => {
  const m = /^(\d{1,2})[/.](\d{1,2})$/.exec(String(jjmm || '').trim());
  if (!m) return null;
  return Math.round((JOUR_DEMO_ECO - Date.UTC(ANNEE_DEMO_ECO, Number(m[2]) - 1, Number(m[1]))) / 86400000);
};
// projets cités par une ligne de coût (« SAP · SIRH ») : la part d'un projet sorti ne se reconduit pas en 2027
const ID_COURT_ECO = { 'SAP': 'sap', 'SIRH': 'sirh', 'Data centre': 'dc', 'Schéma directeur': 'sdsi', 'Portail': 'four', 'CRM': 'crm', 'Socle données': 'data', 'NIS2': 'cyber' };
// accord anglais : le pluriel commence à 0 (« 0 triggers »), contrairement au français (pluriel() du bloc commun)
const plurielEn = (n, sing, plur) => (Math.abs(Number(n) || 0) === 1 ? sing : plur);
const idsLigneEco = (l) => String(l.projets || '').split(' · ').map((n) => ID_COURT_ECO[n.trim()]).filter((id) => !!id);
// semaines écoulées depuis la fin du mois « aaaa-mm » d'une réestimation (0 si ce mois n'est pas fini)
const semainesDepuisMois = (mid) => {
  const m = /^(\d{4})-(\d{2})$/.exec(String(mid || ''));
  if (!m) return 0;
  const fin = Math.min(Date.UTC(Number(m[1]), Number(m[2]), 0), JOUR_DEMO_ECO);
  return (JOUR_DEMO_ECO - fin) / (7 * 86400000);
};
Object.assign(LABELS, {
  xec2: "Sorti du portefeuille 2026",
  xec3: "Le fichier est figé au relevé indiqué : deux exports du même jour sont identiques, et la date figure en tête du fichier. Démonstration : le fichier téléchargé contient les données des sections cochées au format CSV ; la mise en page PowerPoint ou PDF n'est pas produite.",
  xec1: "Un engagement sans seuil n'est pas suivi. Ces valeurs pilotent les alertes de la valeur acquise, de Ma journée et de la charge, et les décisions proposées, à porter au comité. Changez-en une, puis quittez le champ ou appuyez sur Entrée : le nombre de déclenchements se recalcule sur les données réelles du portefeuille.",
});
Object.assign(LABELS_EN, {
  xec2: "Left the 2026 portfolio",
  xec3: "The file is frozen at the stated snapshot: two exports on the same day are identical, and the date heads the file. Demo: the downloaded file contains the data of the ticked sections in CSV format; the PowerPoint or PDF layout is not produced.",
  xec1: "A commitment without a threshold is not tracked. These values drive the earned value, My day and workload alerts, and the decisions proposed for the committee. Change one, then leave the field or press Enter: the number of triggers is recomputed on real portfolio data.",
});
Object.assign(EN, {
  'Sous ce seuil, la valeur acquise propose « Replanifier », à porter au prochain comité.': 'Below this threshold, earned value proposes “Replan”, to be taken to the next committee.',
  'Sous ce seuil, la valeur acquise propose « Arbitrer le budget », feuilles de temps de la période comprises.': 'Below this threshold, earned value proposes “Arbitrate the budget”, timesheets of the period included.',
  'Un risque dont la date de revue est dépassée de plus de ce nombre de jours remonte sur « Ma journée ».': 'A risk whose review date is overdue by more than this number of days comes up in “My day”.',
  'Passé ce nombre de semaines sans réestimation, le reste à faire du projet est compté ici comme périmé.': 'After this many weeks without re-estimation, the project\u2019s remaining work is counted here as out of date.',
  'SPI minimum': 'Minimum SPI', 'CPI minimum': 'Minimum CPI', 'Charge maximale': 'Maximum load', 'Revue de risque dépassée': 'Risk review overdue', 'RAF non mis à jour': 'Remaining work not updated',
  'Au-delà, le profil est signalé et les jalons qui en dépendent sont marqués non tenables.': 'Above it, the profile is flagged and the milestones depending on it are marked as not achievable.',
  'règle désactivée': 'rule disabled', 'À mesurer': 'To be measured',
  'immobilisé, amorti sur 5 ans': 'capitalised, depreciated over 5 years', 'charge de l\u2019exercice, reconduite chaque année': 'charge for the year, renewed every year',
  'mesures réalisées par les propriétaires de bénéfice': 'measurements made by the benefit owners', 'projets dont l\u2019échéance de mesure n\u2019est pas encore atteinte': 'projects whose measurement date has not yet come',
  'constaté inférieur à 90 % de l\u2019attendu': 'measured below 90% of the expected value',
  'budget à terminaison ÷ CPI portefeuille — ce que le portefeuille coûtera si rien ne change': 'budget at completion ÷ portfolio CPI — what the portfolio will cost if nothing changes',
  'budget initial − coût final prévu, à performance de coût constante': 'initial budget − forecast final cost, at constant cost performance',
  'support de comité, une planche par sujet': 'committee deck, one slide per topic',
  'données brutes, une feuille par module': 'raw data, one sheet per module',
  'relevé figé, prêt à diffuser': 'frozen snapshot, ready to share',
  'Vue COMEX et courbe d\u2019avancement': 'Executive view and progress curve',
  'Portefeuille détaillé': 'Detailed portfolio',
  'Grille d\u2019arbitrage et décisions': 'Arbitration grid and decisions',
  'Charge et capacité': 'Load and capacity',
  'Registre des risques et mitigations': 'Risk register and mitigations',
  'Stratégie DSI et leviers': 'IT strategy and levers',
  // détail CAPEX / OPEX (LIGNES_CAPEX, LIGNES_OPEX)
  'Matériel et infrastructure': 'Hardware and infrastructure', 'immobilisé à la mise en service, pas à la commande': 'capitalised at go-live, not at order',
  'Licences perpétuelles': 'Perpetual licences', 'immobilisable ; un abonnement, non': 'capitalisable; a subscription is not',
  'Développements immobilisés': 'Capitalised development', 'à partir de la phase de développement — le cadrage reste en charge': 'from the development phase on — scoping stays an expense',
  'Prestations d’intégration': 'Integration services', 'immobilisable si rattachable à un actif identifiable': 'capitalisable if attributable to an identifiable asset',
  'Outillage sécurité': 'Security tooling', 'licence outillage, hors prestation d’audit': 'tooling licence, excluding audit services',
  'Reprise de données et paramétrage': 'Data migration and configuration', 'immobilisable dans la limite du paramétrage initial': 'capitalisable up to the initial configuration',
  'Abonnements SaaS': 'SaaS subscriptions', 'charge de l’exercice, jamais immobilisable': 'expense of the year, never capitalisable',
  'Hébergement et consommation cloud': 'Hosting and cloud consumption', 'facturé à l’usage, croît avec le volume': 'billed on usage, grows with volume',
  'Maintenance et support éditeur': 'Vendor maintenance and support', '18 % de la valeur des licences, tous les ans': '18% of the licence value, every year',
  'Conseil et AMOA': 'Consulting and business analysis support', 'non immobilisable : aucun actif identifiable': 'not capitalisable: no identifiable asset',
  'Formation et conduite du changement': 'Training and change management', 'charge de la période, même avant mise en service': 'expense of the period, even before go-live',
  'Run réglementaire NIS2': 'NIS2 regulatory run', 'obligation permanente : ne s’arrête pas à la fin du projet': 'permanent obligation: does not stop at the end of the project',
  'Frais de bascule et double run': 'Cutover and double-run costs', 'coût de transition, borné à la période de bascule': 'transition cost, limited to the cutover period',
  'Récurrent': 'Recurring', 'Non récurrent': 'Non-recurring',
  'Cette part se reconduit en 2027 sans nouvelle décision : elle est déjà engagée. Le seul moyen de la réduire est de sortir un service, pas de reporter un projet.': 'This share carries over into 2027 without any new decision: it is already committed. The only way to reduce it is to retire a service, not to postpone a project.',
  // leviers comptables de l'Économie (LEVIERS_BUDGET)
  'Basculer l’hébergement du data centre en cloud': 'Move data centre hosting to the cloud',
  'Le CAPEX disparaît, une charge récurrente le remplace : 0,55 M€ par an, tous les ans, sans fin d’amortissement.': 'CAPEX disappears and a recurring charge replaces it: €0.55M a year, every year, with no end of depreciation.',
  'Immobiliser les développements SIRH éligibles': 'Capitalise eligible HRIS development',
  'Le coût ne bouge pas d’un euro : il change de ligne comptable et s’étale sur cinq exercices. À valider avec la DAF.': 'The cost does not move by a single euro: it changes accounting line and is spread over five financial years. To be validated with the CFO.',
  'Reporter l’achat des licences SAP au T1 2027': 'Defer the SAP licence purchase to Q1 2027',
  'Tient l’enveloppe 2026 et charge 2027. Un report n’est pas une économie — il faut le dire au COMEX.': 'Holds the 2026 envelope and loads 2027. A deferral is not a saving — the executive committee must be told.',
  'Sortir le run NIS2 du portefeuille projet': 'Take the NIS2 run out of the project portfolio',
  'Le coût passe au budget récurrent de la DSI : l’enveloppe projet tient, la facture reste.': 'The cost moves to the IT department’s recurring budget: the project envelope holds, the bill remains.',
  // leviers de la Stratégie (LEVIERS)
  'Reporter « Portail fournisseurs » à 2027': 'Postpone “Portail fournisseurs” to 2027', 'Aucun impact réglementaire, sponsor à prévenir.': 'No regulatory impact, sponsor to be informed.',
  'Réduire le périmètre de la vague 2 SAP': 'Reduce the scope of SAP wave 2', 'Deux sites basculent en vague 3, accord industriel requis.': 'Two sites move to wave 3, industrial agreement required.',
  'Décaler le jalon de bascule de 4 semaines': 'Shift the cutover milestone by 4 weeks', 'Sort de la fenêtre de gel de fin d’année : à arbitrer.': 'Falls outside the year-end freeze window: to be arbitrated.',
  'Sortir « Conformité NIS2 » du portefeuille 2026': 'Take “Conformité NIS2” out of the 2026 portfolio', 'Exposition réglementaire assumée : décision COMEX obligatoire.': 'Regulatory exposure accepted: executive committee decision mandatory.',
  'Renfort de 2 ETP business analyst (externe)': 'Add 2 FTE business analysts (external)', 'Coût externe immédiat, capacité brute portée à 20 ETP (16 nets).': 'Immediate external cost, gross capacity raised to 20 FTE (16 net).',
  'Réaffecter l’architecte SI du CRM vers SAP': 'Reassign the CRM IT architect to SAP', 'Le CRM glisse de 3 semaines : à valider avec le commerce.': 'CRM slips by 3 weeks: to be validated with sales.',
  'Internaliser 1 ETP d’intégration': 'Insource 1 integration FTE', 'Économie sur la durée, sans effet sur la crête de la semaine du 14/09.': 'Saving over time, with no effect on the peak in the week of 14/09.',
  'immédiat': 'immediate', '2 semaines': '2 weeks', '3 semaines': '3 weeks', '2 mois': '2 months',
  // indicateurs de bénéfice (BENEFICES)
  'Coût de possession ERP': 'ERP cost of ownership', 'Heures de paie manuelles évitées': 'Manual payroll hours avoided', 'Coût d’hébergement': 'Hosting cost',
  'Projets réorientés au bon scénario': 'Projects redirected to the right scenario', 'Délai de traitement commande': 'Order processing time',
  'Taux de conversion commercial': 'Sales conversion rate', 'Temps de production du reporting': 'Reporting production time', 'Exposition résiduelle NIS2': 'Residual NIS2 exposure',
  // états du blueprint
  'En trajectoire': 'On track', 'Instruit, non livré': 'Assessed, not delivered', 'Non couvert': 'Not covered',
  'Ces projets ne rapprochent d’aucun état cible. Ce n’est pas interdit — mais cela doit être un choix assumé en comité, pas un oubli de cadrage.': 'These projects bring no target state closer. It is not forbidden — but it must be a choice made in committee, not a scoping oversight.',
  // verdict de la Stratégie
  'Avec les leviers retenus, budget, qualité et ressources tiennent la stratégie votée. Reste à faire acter les décisions correspondantes au comité — elles ne sont pas gratuites : relisez les notes de chaque levier.': 'With the levers retained, budget, quality and resources hold the voted strategy. The matching decisions still have to be recorded at the committee — they are not free: reread the notes of each lever.',
  'Aucune combinaison de leviers retenue ne ramène encore les trois axes dans la cible. Cochez des leviers ci-dessous : l’écart se recalcule à chaque clic, et vous verrez lesquels suffisent.': 'No combination of retained levers brings all three axes back on target yet. Tick levers below: the gap is recomputed on each click, and you will see which ones are enough.',
});
// ---- lot chiffres (ych) : projets ouverts depuis une demande, comptés partout ----
// Un projet ouvert depuis une demande (d9 au départ, puis ceux créés en séance par confirmerPorte) compte partout :
// nombre de projets, budget engagé (CAPEX et OPEX), équilibre par nature, logo. Ces fonctions lisent sa forme sans la changer.
// Nature de dépense d'une demande devenue projet (équilibre par nature) ; un projet qui porte la sienne (d9) la garde.
const NATURE_DEMANDE_YCH = { d1: 'Efficacité', d2: 'Efficacité', d3: 'Dette technique', d4: 'Réglementaire', d5: 'Croissance', d6: 'Efficacité', d7: 'Réglementaire', d8: 'Dette technique', d9: 'Efficacité' };
// projets nés d'une demande passée en G4 : ceux du départ (sauf s'ils ont été recréés en séance), puis ceux créés en séance
const projetsCreesDeYch = (s) => PROJETS_CREES_DEPART.filter((p) => !(s.projetsCrees || []).some((x) => x.demande === p.demande)).concat(s.projetsCrees || []);
const montantCreeYch = (v) => (typeof v === 'number' && isFinite(v) ? v : 0);
// budget d'un projet créé : CAPEX plus la première année d'OPEX, comme confirmerPorte
const budgetCreeYch = (p) => montantCreeYch(p.capex) + montantCreeYch(p.opex);
const natureCreeYch = (p) => p.nature || NATURE_DEMANDE_YCH[p.demande] || 'Efficacité';
const aCpCreeYch = (p) => !!(p.cp && p.cp !== '—');
// sans chef de projet nommé, un projet créé est « à surveiller » : personne ne le pilote encore
const etatCreeYch = (p) => (aCpCreeYch(p) ? p.etat : 'Surveiller');
// unités des seuils, durée d'amortissement et échéances « T4 2026 », en anglais
const UNITE_EN_YCH = { 'j': 'd', 'sem.': 'wks', '%': '%', '': '' };
const echeanceEnYch = (e) => String(e || '').replace(/^T(\d)/, 'Q$1');
const dureeEnYch = (d) => String(d || '').replace(/ ans$/, ' years').replace(/ an$/, ' year');
// données du blueprint et services porteurs (les noms de projets et de personnes ne se traduisent pas)
Object.assign(EN, {
  'Clôturer les comptes en 5 jours': 'Close the books in 5 days', '12 jours, 3 ressaisies manuelles': '12 days, 3 manual re-entries',
  '5 jours, flux unique de bout en bout': '5 days, a single end-to-end flow',
  'Une seule chaîne paie et temps': 'A single payroll and time chain', '3 outils, 2 interfaces fragiles': '3 tools, 2 fragile interfaces',
  '1 chaîne unifiée, une seule saisie': '1 unified chain, a single entry',
  'Passer la DSI en mode produit': 'Move IT to a product model', '12 équipes projet dissoutes à la livraison': '12 project teams disbanded at delivery',
  '6 équipes produit pérennes, budget annuel': '6 lasting product teams, annual budget',
  'Sortir du data centre historique': 'Exit the legacy data centre', '2 data centres, matériel en fin de support': '2 data centres, hardware at end of support',
  '1 socle hébergé, contrat unique': '1 hosted platform, a single contract',
  'Conformité NIS2 démontrable': 'Demonstrable NIS2 compliance', 'périmètre non défini, aucune preuve opposable': 'scope not defined, no enforceable evidence',
  '100 % du périmètre audité et prouvé': '100% of the scope audited and proven',
  'Un référentiel tiers unique': 'A single third-party master file', '4 référentiels fournisseurs divergents': '4 diverging supplier master files',
  '1 référentiel maître, propriétaire nommé': '1 master file, named owner',
  'Donnée de pilotage à J+1': 'Steering data at D+1', 'reporting produit à J+9': 'reporting produced at D+9', 'indicateurs disponibles à J+1': 'indicators available at D+1',
  'Processus': 'Processes', 'Technologie': 'Technology',
  'Direction financière': 'Finance department', 'DRH': 'HR department', 'DSI Infrastructure': 'IT infrastructure', 'DSI Data': 'IT data',
  'RSSI': 'CISO', 'Achats': 'Procurement', 'Direction industrielle': 'Industrial department',
});
// ---- fin du lot chiffres (tête) ----
// ---- lot chiffres, vague e2e (ye1) : d9 partout (export, scénarios) ----
// ETP connus d'un projet ouvert depuis une demande : aucun aujourd'hui (charge 0, pas d'ETP au dossier) ; 0 = charge non estimée.
const etpCreeYe1 = (p) => (typeof p.etp === 'number' && isFinite(p.etp) && p.etp > 0 ? p.etp : (ETP[p.id] || 0));
// Calendrier (e2e-022) : une seule source pour les dates, les jalons de la fiche (JALONS_FICHE). La barre d'un projet se termine
// à sa « Clôture et transfert », son losange est le jalon clé de la fiche (le troisième) ; ROUTE garde le début, la vague et la
// dépendance, et ses durée et jalon ne servent plus que pour un projet sans jalons. « jj.mm » → mois (janvier = 0), comme le calendrier.
const moisJalonYe1 = (d) => { const m = String(d || '').match(/^(\d{1,2})\.(\d{1,2})/); return m ? (Number(m[2]) - 1) + (Number(m[1]) - 1) / 30.4 : null; };
const routeYe1 = (id) => {
  const r = ROUTE[id], j = JALONS_FICHE[id] || [];
  const fin = j.length ? moisJalonYe1(j[j.length - 1][2]) : null, cle = j.length >= 3 ? moisJalonYe1(j[2][2]) : null;
  return Object.assign({}, r, (fin !== null && fin > r.debut) ? { duree: fin - r.debut } : {}, cle !== null ? { jalon: cle } : {});
};
// Typographie (passe 4) : dans un texte français du lot, espace insécable entre le montant et « M€ » (fmtMEur met une espace ordinaire).
const mEurFrYe1 = (v, d) => fmtMEur(v, d).replace(/ M€$/, '\u00a0M€');
// ---- fin du lot chiffres, vague e2e (tête) ----
// ---- fin du lot économie ----

const ENVELOPPE = { capex: 11.0, opex: 7.0, amort: 5 };
const BUDGET = {
  sap:   { capex: 3.8, opex: 1.6, nature: 'Licences, intégration, matériel de bascule' },
  sirh:  { capex: 1.7, opex: 1.4, nature: 'Développements immobilisés · abonnement SaaS paie' },
  dc:    { capex: 3.4, opex: 0.8, nature: 'Matériel, baies, câblage · maintenance' },
  sdsi:  { capex: 0.0, opex: 0.6, nature: 'Conseil et animation — non immobilisable' },
  four:  { capex: 1.1, opex: 0.7, nature: 'Développement portail · hébergement' },
  crm:   { capex: 1.2, opex: 1.1, nature: 'Paramétrage immobilisé · licences par siège' },
  data:  { capex: 0.5, opex: 0.7, nature: 'Socle technique · consommation cloud' },
  cyber: { capex: 0.3, opex: 0.6, nature: 'Outillage · audit et run réglementaire' },
};
const LEVIERS_BUDGET = [
  { id: 'b1', nom: 'Basculer l\u2019hébergement du data centre en cloud', capex: -2.0, opex: 0.55, recurrent: true, note: 'Le CAPEX disparaît, une charge récurrente le remplace : 0,55 M€ par an, tous les ans, sans fin d\u2019amortissement.' },
  { id: 'b2', nom: 'Immobiliser les développements SIRH éligibles', capex: 0.6, opex: -0.6, note: 'Le coût ne bouge pas d\u2019un euro : il change de ligne comptable et s\u2019étale sur cinq exercices. À valider avec la DAF.' },
  { id: 'b3', nom: 'Reporter l\u2019achat des licences SAP au T1 2027', capex: -0.8, opex: 0, note: 'Tient l\u2019enveloppe 2026 et charge 2027. Un report n\u2019est pas une économie — il faut le dire au COMEX.' },
  { id: 'b4', nom: 'Sortir le run NIS2 du portefeuille projet', capex: 0, opex: -0.6, recurrent: true, note: 'Le coût passe au budget récurrent de la DSI : l\u2019enveloppe projet tient, la facture reste.' },
];

// ---- lot séance : aides, données dérivées et traductions (xse) ----
// Projet porté par chaque signal du cycle : périmètre du Contributeur et lien vers la fiche.
const PID_SIGNAL = { 'derive-sap': 'sap', 'risq-r1': 'sap', 'sur-ba': 'sirh', 'benef-crm': 'crm', 'nis2': 'cyber' };
// Risque du registre derrière un signal : le signal quitte le cycle quand le risque est clos.
const RISQUE_SIGNAL = { 'risq-r1': 'r1' };
// Exposition d'un risque, même calcul que le registre des risques : probabilité / 5 × impact.
const expoRisqueP = (id, prob) => { const r = RISQUES.filter((x) => x.id === id)[0]; return (r && EXPO[id]) ? ((prob == null ? r.prob : prob) / 5) * EXPO[id].impact : 0; };
const mEurP = (n) => fmtNombre(n, 2) + ' M€';
const R1_P = RISQUES.filter((x) => x.id === 'r1')[0];
const EXPO_R1 = { impact: EXPO.r1.impact, brute: expoRisqueP('r1'), apres: expoRisqueP('r1', R1_P.cibleProb), gel: expoRisqueP('r1', 3), report: expoRisqueP('r1', 1) };
const TEXTE_R1_P = 'Cotation P' + R1_P.prob + ' × I' + R1_P.impact + ' : le risque le plus exposé du portefeuille — impact ' + mEurP(EXPO_R1.impact) + ' · exposition pondérée ' + mEurP(EXPO_R1.brute) + ', puis ' + mEurP(EXPO_R1.apres) + ' après mitigation. Aucune mitigation n’est terminée à trois semaines de la bascule, et la fenêtre de rejeu se referme le 30/09.';
// Positions qu'un présent peut donner en séance : aucune n'est inventée, « non relevée » par défaut.
const POSITIONS_P = [['Pour', 'For', GREEN], ['Contre', 'Against', RED], ['Abstention', 'Abstain', AMBER], ['Absent', 'Absent', 'rgba(255,255,255,0.6)']];
// Cycles mensuels de la démonstration : septembre 2026 puis les suivants ; une séance non fixée reste « à fixer ».
const CYCLES_P = [
  { code: '2609', fr: 'septembre 2026', en: 'September 2026', de: 'de septembre', deEn: 'September', seance: '18/09', seanceFr: '18 septembre', seanceEn: '18 September', mesure: '18/10' },
  { code: '2610', fr: 'octobre 2026', en: 'October 2026', de: 'd’octobre', deEn: 'October', seance: '22/10', seanceFr: '22 octobre', seanceEn: '22 October', mesure: '22/11' },
  { code: '2611', fr: 'novembre 2026', en: 'November 2026', de: 'de novembre', deEn: 'November', seance: null, seanceFr: null, seanceEn: null },
  { code: '2612', fr: 'décembre 2026', en: 'December 2026', de: 'de décembre', deEn: 'December', seance: null, seanceFr: null, seanceEn: null },
];
const cycleP = (n) => CYCLES_P[Math.max(0, Math.min(CYCLES_P.length - 1, n || 0))];
Object.assign(LABELS, { xse1: 'Quelle option le comité retient-il ?', xse2: 'Aucun dossier en attente au registre des décisions.' });
Object.assign(LABELS_EN, { xse1: 'Which option does the committee choose?', xse2: 'No case is pending in the decision register.' });
Object.assign(EN, {
  [TEXTE_R1_P]: 'Rated P' + R1_P.prob + ' × I' + R1_P.impact + ': the most exposed risk in the portfolio — impact ' + mEurP(EXPO_R1.impact) + ' · weighted exposure ' + mEurP(EXPO_R1.brute) + ', then ' + mEurP(EXPO_R1.apres) + ' after mitigation. No mitigation is complete three weeks before go-live, and the replay window closes on 30/09.',
  'Le rejeu coûte deux semaines mais divise l’exposition par deux. La fenêtre technique existe encore jusqu’au 30/09.': 'The replay costs two weeks but halves the exposure. The technical window stays open until 30/09.',
  'Gratuit et immédiat, mais on bascule sans avoir vu la reprise tourner en vrai. Les trois quarts de l’exposition restent.': 'Free and immediate, but we go live without having seen the data migration run for real. Three quarters of the exposure remain.',
  'Comité du 18/06': 'Committee of 18/06', 'Refus du renfort externe sur la recette SIRH': 'External reinforcement for HRIS acceptance testing refused',
  '0,35 M€ de prestation externe économisés, recette tenue en interne': '0.35 M€ of external services saved, testing kept in-house',
  'Recette non staffée, jalon décalé de six semaines — le renfort revient en saisine ce mois-ci': 'Testing left unstaffed, milestone pushed back six weeks — the reinforcement comes back as a referral this month',
  'Procès-verbal daté, à signer': 'Dated minutes, to be signed',
  'ouvert depuis 7 j': 'open for 7 days', 'ouvert depuis 3 j': 'open for 3 days', 'décidé il y a 33 j': 'decided 33 days ago', 'soldé il y a 2 j': 'closed 2 days ago',
});

const RETRO = [
  { date: '12.03', sujet: 'Portail fournisseurs — financé', promesse: '0,60 M€ de délai de traitement gagné en T2', reel: '0,72 M€ constatés par les achats', verdict: 'Tenue', ecart: '+0,12 M€', qui: 'Comité du 12.03 · Claire V.' },
  { date: '12.03', sujet: 'CRM commerce phase 2 — financé', promesse: '1,20 M€ de conversion commerciale en T2', reel: '0,45 M€ constatés, adoption commerciale faible', verdict: 'Non tenue', ecart: '−0,75 M€', qui: 'Comité du 12.03 · Claire V.' },
  { date: '24.04', sujet: 'Migration data centre — reportée d\u2019un trimestre', promesse: '0,40 M€ d\u2019économie sur l\u2019exercice', reel: '0,18 M€ de surcoût d\u2019hébergement prolongé', verdict: 'Coûteuse', ecart: '−0,58 M€', qui: 'Comité du 24.04 · COMEX' },
  { date: '24.04', sujet: 'Socle données — périmètre réduit', promesse: 'reporting produit en 2 jours au lieu de 9', reel: '0,88 M€ constatés sur 0,90 promis', verdict: 'Tenue', ecart: '−0,02 M€', qui: 'Comité du 24.04 · Claire V.' },
  { date: '18.06', sujet: 'Renfort recette SIRH — refusé', promesse: '0,35 M€ de prestation externe économisés', reel: 'recette non staffée, jalon décalé de 6 semaines', verdict: 'À refaire autrement', ecart: 'jalon T4', qui: 'Comité du 18.06 · Claire V.' },
];
const VERDICT_COULEUR = { 'Tenue': GREEN, 'Non tenue': RED, 'Coûteuse': RED, 'À refaire autrement': AMBER };

// ---- lot arbitrage : séance, compte rendu, scénarios et gel du plan ----
// noms suffixés « Arb » : uniques à ce lot, pour qu'aucune déclaration d'un autre lot ne les masque à la fusion
// semaine du comité du 18.09 (14/09–18/09) : un projet sorti garde ses semaines jusqu'à celle-ci, son plan est gelé après
const SEMAINE_COMITE_ARB = 38;
// nom d'un scénario soumis ou arrêté : recalculé à l'affichage, dans la langue active (ef = EF, ou (fr) => fr pour le journal)
const nomScenarioArb = (sc, ef) => {
  if (!sc) return '';
  const x = SCENARIOS.filter((y) => y.id === sc.id)[0];
  if (!x) return sc.nom || '';
  // un ancien état sans « ajuste » : le nom enregistré dit s'il était ajusté
  const aj = sc.ajuste === undefined ? (!!sc.nom && sc.nom !== x.nom) : sc.ajuste;
  return ef(x.nom, x.nomEn || x.nom) + (aj ? ef(' (ajusté)', ' (adjusted)') : '');
};
// liste lisible : « A », « B » et « C » (et = ' et ' ou ' and ')
const listeNomsArb = (noms, et) => (noms.length > 1 ? noms.slice(0, -1).join(', ') + et + noms[noms.length - 1] : (noms[0] || ''));
// contestation du compte rendu : mots du gabarit et données traduits
Object.assign(LABELS, { xar1: 'conteste', xar2: 'reçu' });
Object.assign(LABELS_EN, { xar1: 'challenges', xar2: 'received' });
Object.assign(EN, {
'Direction commerciale': 'Sales department',
'à l\u2019instant': 'just now',
'conteste le report du schéma directeur : un engagement client signé en novembre en dépend. Le compte rendu est diffusé depuis douze minutes.': 'challenges the deferral of the IT master plan: a customer commitment signed in November depends on it. The minutes have been out for twelve minutes.',
});
// ---- lot decisions (vague 2a) : droit de trancher, refus, charge du mois, textes du cycle (préfixe yde, suffixe Yde) ----
// pied commun d'un refus de droit (règle 8) : nom du droit par NOM_DROIT en français, par REFUS_DROIT_EN en anglais
const piedDroitYde = (cle, ef) => ef('votre rôle n’a pas le droit « ' + NOM_DROIT[cle] + ' » — à demander à l’administrateur', 'your role lacks the “' + (REFUS_DROIT_EN[cle] || NOM_DROIT[cle]) + '” right — ask the administrator');
// refus de trancher (séance du cycle, comité, scénario) : formule commune quand c'est le droit « Arbitrer » qui manque
// à la Direction ou au PMO ; sinon la règle de délégation, dite par le geste. Rend [titre, détail, pied].
const refusTrancherYde = (s, ef, objet, regle) => (((s.persona === 'Direction' || s.persona === 'PMO') && !droitDe(s, 'arbitrer'))
  ? [ef('Action réservée', 'Action reserved'), objet, piedDroitYde('arbitrer', ef)]
  : [ef('Décision réservée', 'Decision reserved'), objet, regle]);
// verrou de la séance du cycle : le motif juste (droit manquant, délégation inactive, ou rôle qui ne tranche pas)
const verrouSeanceYde = (s, ef) => (((s.persona === 'Direction' || s.persona === 'PMO') && !droitDe(s, 'arbitrer'))
  ? ef('Lecture seule : ', 'Read-only: ') + piedDroitYde('arbitrer', ef) + '.'
  : (s.persona === 'PMO'
    ? ef('Sans délégation active, le PMO instruit et la Direction tranche : la délégation du droit « Arbitrer » à ' + DELEGATION.a + ' (jusqu’au ' + DELEGATION.jusquau + ') s’active dans Administration.', 'Without an active delegation, the PMO assesses and the Executive decides: the delegation of the “Arbitrate” right to ' + DELEGATION.a + ' (until ' + DELEGATION.jusquau + ') is switched on in Administration.')
    : ef('Seule la Direction tranche en séance. Vous pouvez lire les dossiers, pas les clore.', 'Only the Executive decides in session. You can read the cases, not close them.')));
// charge d'un profil au plan de charge, pour une semaine : même calcul que l'écran Charge (saisie du plan, sinon plan de
// départ arrondi ; colonne d'un projet sorti à 0 après sa semaine de gel, règle 10b). s = null : plan de départ.
const SEMAINES_MOIS_YDE = [36, 37, 38, 39, 40];
const chargePlanYde = (s, sem, ri) => PLAN_PROJETS.reduce((t, p, pi) => {
  const app = ((s && s.scenApplique) || {})[p.id];
  if (app && sem > (app.gel || SEMAINE_COMITE_ARB)) return t;
  const k = 'plan|' + sem + '|' + ri + '|' + pi;
  if (s && s.plan && s.plan[k] !== undefined) return t + s.plan[k];
  const base = PLAN_BASE[RESSOURCES[ri]].reduce((u, v) => u + v, 0);
  const cible = (CHARGE[sem] || CHARGE[38])[ri][1];
  return t + Math.round(PLAN_BASE[RESSOURCES[ri]][pi] * (base ? cible / base : 0));
}, 0);
// profil du signal de surcharge « sur-ba » : le chef de projet A ; son pic sur les semaines 36 à 40
const PROFIL_SURBA_YDE = RESSOURCES.indexOf('Chef de projet A');
const picChargeYde = (s) => Math.max.apply(null, SEMAINES_MOIS_YDE.map((n) => chargePlanYde(s, n, PROFIL_SURBA_YDE)));
// textes du signal et du dossier de surcharge : écrits depuis le plan de départ (mêmes valeurs que l'écran Charge)
const DEPART_SURBA_YDE = SEMAINES_MOIS_YDE.reduce((o, n) => { o[n] = chargePlanYde(null, n, PROFIL_SURBA_YDE); return o; }, {});
const PIC_SURBA_YDE = picChargeYde(null);
const TEXTE_SURBA_YDE = 'La recette SIRH et la reprise SAP tombent sur la même personne en S37, S38 et S39 : ' + DEPART_SURBA_YDE[37] + ' %, ' + DEPART_SURBA_YDE[38] + ' % puis ' + DEPART_SURBA_YDE[39] + ' % de sa capacité. Le pic redescend à ' + DEPART_SURBA_YDE[40] + ' % en S40.';
const SOURCE_SURBA_YDE = 'plan de charge · capacité 18 j × 80 % de disponibilité · feuilles de temps validées à fin août';
const DECL_D2_YDE = 'Le plan de charge projette ' + DEPART_SURBA_YDE[37] + ' % en S37, ' + DEPART_SURBA_YDE[38] + ' % en S38 et ' + DEPART_SURBA_YDE[39] + ' % en S39 sur le chef de projet A, partagé entre SAP (70 %), SIRH (30 %) et le socle données (12 %). La charge ne repasse sous la capacité qu’en S40.';
const SOURCE_D2_YDE = 'plan de charge · capacité 18 j × 80 % de disponibilité · consolidé sur les feuilles de temps validées à fin août';
// signal de dérive SAP : l'atterrissage est daté (le chiffre du jour vit sur l'écran Valeur acquise)
const TEXTE_SAP_YDE = 'Le projet a consommé 3,9 M€ sur 5,4 M€ engagés pour 63 % de valeur acquise. À ce rythme, au 02/09, l’atterrissage était projeté à 6,0 M€ — 0,6 M€ au-dessus de l’enveloppe votée.';
Object.assign(LABELS, { ydePoidsNote: 'lecture seule : droit « Arbitrer » requis' });
Object.assign(LABELS_EN, { ydePoidsNote: 'read-only: “Arbitrate” right required' });
Object.assign(EN, {
  [TEXTE_SURBA_YDE]: 'HRIS acceptance testing and the SAP data migration fall on the same person in W37, W38 and W39: ' + DEPART_SURBA_YDE[37] + '%, ' + DEPART_SURBA_YDE[38] + '% then ' + DEPART_SURBA_YDE[39] + '% of capacity. The peak drops back to ' + DEPART_SURBA_YDE[40] + '% in W40.',
  [SOURCE_SURBA_YDE]: 'workload plan · capacity 18 d × 80% availability · timesheets approved at end of August',
  [DECL_D2_YDE]: 'The workload plan projects ' + DEPART_SURBA_YDE[37] + '% in W37, ' + DEPART_SURBA_YDE[38] + '% in W38 and ' + DEPART_SURBA_YDE[39] + '% in W39 for project manager A, shared between SAP (70%), HRIS (30%) and the data platform (12%). The load only drops back under capacity in W40.',
  [SOURCE_D2_YDE]: 'workload plan · capacity 18 d × 80% availability · consolidated from the timesheets approved at end of August',
  [TEXTE_SAP_YDE]: 'The project has spent 3.9 M€ of the 5.4 M€ committed for 63% earned value. At this pace, on 02/09, the landing was projected at 6.0 M€ — 0.6 M€ above the voted envelope.',
});
// ---- fin du lot decisions ----
// ---- fin du lot arbitrage ----

const CONTESTE = { qui: 'Direction commerciale', quand: 'à l’instant', quoi: 'conteste le report du schéma directeur : un engagement client signé en novembre en dépend. Le compte rendu est diffusé depuis douze minutes.' };
const REPONSES = [
  { cle: 'maintenue', nom: 'Maintenir la décision', detail: 'la contestation est jointe au compte rendu, sans le rouvrir', suite: 'Décision maintenue. La contestation de la direction commerciale est annexée au compte rendu du comité du 18.09 — elle sera relue au prochain comité.' },
  { cle: 'rouverte', nom: 'Rouvrir le point', detail: 'il repasse au comité du 02.10 avec le dossier commercial', suite: 'Point rouvert. Le schéma directeur repasse au comité du 02.10 ; la direction commerciale doit produire l\u2019engagement client signé avant le 30.09.' },
  { cle: 'comex', nom: 'Escalader au COMEX', detail: 'arbitrage hors séance, sous 8 jours', suite: 'Escalade actée. Le COMEX du 25.09 tranchera\u00a0; d\u2019ici là la décision du ' + AUJOURDHUI.slice(0, 5) + ' (à confirmer au comité du 18.09) s\u2019applique — un projet ne s\u2019arrête pas parce qu\u2019il est contesté.' },
];

const R0 = { contrib: 'diallo', journal: [], contest: null, decisions: {}, decideurs: {}, pModif: null, scenSoumis: null, scenArrete: null, scenApplique: {}, gates: {}, etapeComite: 1, comiteClos: false, recu: null, journalOuvert: false, notifsOuvert: false, conflit: null, paletteOuverte: false, exportOuvert: false };

// ---- lot coquille : navigation, adresse, clavier, palette, visite guidée, changement de personne ----
// Changement de personne : ce qui appartient à la personne précédente repart de zéro.
// Un objet neuf à chaque appel : deux personnes ne partagent jamais le même tableau ou le même objet.
function razPersonne() {
  return { dep: {}, depEdit: null, depPieces: [], depEtape: null, depBrouillon: null, q: '', etatFiltre: 'Tous', porte: 'Toutes', focus: null, porteEnCours: null, critCoches: {}, porteIssue: null, porteMotif: '', engIssue: null, engMotif: '', challOuvert: null, craRenvoi: false, paletteQ: '', planSaisie: {}, rafSaisie: {}, saisieErreur: null, saisieAuteur: null, craConsultee: null, seuilsSaisie: {}, seuilsErreur: {}, ficheOuverte: null, ficheErreur: null, scenMotifYe2: null };
}
// Le formulaire de dépôt va être vidé ou remplacé (menu « Déposer une demande », reprise d'un brouillon,
// « compléter », changement de personne). Une saisie neuve non enregistrée devient un brouillon de son auteur ;
// un brouillon repris reçoit la saisie en cours. Rend : base (posée avant ce que demande l'appelant),
// garde (posée après), le brouillon écrit, et abandon (vrai si des compléments non enregistrés à une demande
// existante sont laissés de côté : la demande elle-même reste telle quelle).
function miseDeCote(st, extra) {
  const x = extra || {};
  const prepare = ('dep' in x) || ('depEdit' in x) || ('depBrouillon' in x);
  const vide = { dep: {}, depPieces: [], depEdit: null, depEtape: null, depBrouillon: null };
  const idB = st.depBrouillon || ((st.depEdit && String(st.depEdit).indexOf('b') === 0) ? st.depEdit : null);
  const avant = idB || st.depEdit || null;
  const apres = prepare ? (x.depBrouillon || x.depEdit || null) : null;
  const saisie = st.dep || {};
  const pieces = st.depPieces || [];
  const res = { base: vide, garde: {}, brouillon: null, abandon: false };
  // on rouvre ce qu'on est déjà en train de remplir : la saisie en cours reste à l'écran
  if (avant && apres === avant) { res.base = {}; res.garde = { dep: saisie, depPieces: pieces }; return res; }
  if (!Object.keys(saisie).length && !pieces.length) return res;
  if (st.depEdit && !idB) { res.abandon = true; return res; }
  const id = idB || ('b' + Date.now());
  const liste = st.brouillons || [];
  const ancien = liste.filter((b) => b.id === id)[0] || null;
  // brouillon repris sans rien changer : il reste tel quel, aucun reçu
  if (ancien && JSON.stringify(ancien.saisie || {}) === JSON.stringify(saisie) && JSON.stringify(ancien.pieces || []) === JSON.stringify(pieces)) return res;
  const b = Object.assign({}, ancien || {}, { id: id, saisie: Object.assign({}, saisie), pieces: pieces.slice(), date: AUJOURDHUI, nom: String(saisie.intitule || '').trim() || (ancien && ancien.nom) || 'Sans titre' });
  if (!ancien) b.par = nomMoi(st.persona, st.contrib);
  res.base = Object.assign({}, vide, { brouillons: liste.filter((y) => y.id !== id).concat([b]) });
  res.brouillon = b;
  return res;
}
// Ce que la personne tape n'est jamais traduit : en anglais, ces valeurs reviennent telles quelles après trad.
// Chemins relevés sur les value des champs du gabarit (« * » = chaque élément d'une liste). Les listes
// déroulantes et les champs préremplis par la démonstration gardent leur traduction.
const SAISIES_LIBRES = ['q', 'paletteQ', 'motifPorte', 'champDep.valeur', 'fd.message', 'fd.engMotif', 'fd.notesV.*.preuve', 'fd.notesV.*.source', 'fd.notesC.*.preuve', 'fd.notesC.*.source', 'P.dossiersInstr.*.motif', 'fd.bcGroupes.*.champs.*.valeur', 'champsFiche.*.saisieTexte', 'champsFiche.*.valeurTexte'];
function garderSaisies(out, v) {
  const copier = (o, src, parts) => {
    if (!o || !src || typeof o !== 'object' || typeof src !== 'object') return;
    const k = parts[0];
    if (k === '*') {
      if (Array.isArray(o) && Array.isArray(src)) for (let i = 0; i < o.length && i < src.length; i++) copier(o[i], src[i], parts.slice(1));
      return;
    }
    if (parts.length > 1) { copier(o[k], src[k], parts.slice(1)); return; }
    if (typeof src[k] === 'string' && !src.estChoix) o[k] = src[k];
  };
  SAISIES_LIBRES.forEach((c) => copier(out, v, c.split('.')));
}
// ---- lot e2e-decisions (ye2) : visite guidée, dates du comité, scénario retiré ou renvoyé (préfixe ye2, suffixe Ye2) ----
// visite guidée, chapitre 2 : le conflit joué porte sur une vraie case du plan (reçu et journal en anglais)
Object.assign(EN, {
  'Conflit résolu': 'Conflict settled',
  'Business analyst · SAP — version fusionnée à 40\u00a0%': 'Business analyst · SAP — merged version at 40%',
  'Cédric Meyer est notifié de l’arbitrage': 'Cédric Meyer is notified of the decision',
  'Conflit d’édition sur Business analyst · SAP — versions fusionnées à 40\u00a0%': 'Editing conflict on Business analyst · SAP — versions merged at 40%',
});
// e2e-146 : une décision prise le jour de la démonstration (09.09) se dit « du 09.09, à confirmer au comité du 18.09 » ;
// « comité du 18.09 » reste le nom de la séance à venir
const JOUR_YE2 = AUJOURDHUI.slice(0, 5);
// relecture : une liste de noms entre « » venue d'integration (nomsListe), glissée dans une phrase du lot, garde ses noms collés à leurs guillemets
const insecYe2 = (x) => String(x).replace(/« /g, '«\u00a0').replace(/ »/g, '\u00a0»');
// e2e-146 : la visite guidée date aussi ses décisions du jour (lignes de journal, avec leur anglais)
const VISITE_JOUR_YE2 = [
  ['Décision du ' + JOUR_YE2 + ', à confirmer au comité du 18.09 — Bascule SAP\u00a0: financé', 'Decision of ' + JOUR_YE2 + ', to be confirmed at the committee of 18.09 — Bascule SAP: funded'],
  ['Décision du ' + JOUR_YE2 + ', à confirmer au comité du 18.09 — Refonte SIRH\u00a0: conditionnée, 2\u00a0ETP recette à trouver', 'Decision of ' + JOUR_YE2 + ', to be confirmed at the committee of 18.09 — Refonte SIRH: conditional, 2 testing FTE to find'],
  ['Décisions du ' + JOUR_YE2 + ', à confirmer au comité du 18.09 — data centre financé, schéma directeur reporté, portail financé', 'Decisions of ' + JOUR_YE2 + ', to be confirmed at the committee of 18.09 — data centre funded, IT master plan deferred, portal funded'],
  ['Séance close le ' + JOUR_YE2 + ', à confirmer au comité du 18.09 — compte rendu horodaté et diffusé au COMEX', 'Session closed on ' + JOUR_YE2 + ', to be confirmed at the committee of 18.09 — minutes timestamped and sent to the COMEX'],
];
VISITE_JOUR_YE2.forEach((x) => { EN[x[0]] = x[1]; });
// e2e-146 (relecture) : les suites de la contestation du compte rendu, en anglais ; la décision contestée date du 09.09
const SUITES_CONTESTE_EN_YE2 = {
  maintenue: 'Decision upheld. The sales department’s challenge is attached to the minutes of the 18.09 committee — it will be reviewed at the next committee.',
  rouverte: 'Item reopened. The IT master plan goes back to the 02.10 committee; the sales department must produce the signed customer commitment before 30.09.',
  comex: 'Escalation recorded. The executive committee of 25.09 will decide; until then the decision of ' + JOUR_YE2 + ' (to be confirmed at the committee of 18.09) applies — a project does not stop because it is challenged.',
};
REPONSES.forEach((r) => { if (SUITES_CONTESTE_EN_YE2[r.cle]) EN[r.suite] = SUITES_CONTESTE_EN_YE2[r.cle]; });
// e2e-170 (décision n°7) : le motif d'un renvoi est une saisie libre, gardée telle quelle en anglais
SAISIES_LIBRES.push('SC.ye2RenvoiMotif', 'SC.ye2RetourMotif');
// e2e-158 : le scénario arrêté entre au registre des décisions (5e source de decisionsVivantes) : décidé, daté du jour, signé,
// projets sortis nommés. projetId : un projet sorti du périmètre de la personne (le chef de projet le voit dans « Décisions
// sur mes projets »), sinon le premier projet sorti.
const scenarioDecideYe2 = (s, EF, sortie) => {
  const sc = s.scenArrete;
  if (!sc) return [];
  const ex = sc.exclus || [];
  const noms = ex.map((id) => (PROJETS.filter((p) => p.id === id)[0] || {}).nom || id);
  const perim = perimetreDe(s.persona, s.contrib);
  const budget = ex.reduce((t, id) => t + (BUDGET[id] ? BUDGET[id].capex + BUDGET[id].opex : 0), 0);
  // e2e-158 (passe 3) : le montant reste le budget des projets sortis (comme les autres lignes d'arbitrage) ; la ligne dit ce qu'il
  // mesure et ce qui est rendu, calculé comme dans la séance (sortie : rendu et consommé de calculVals, consommé des feuilles de temps compris)
  const projetsSortisYe2 = ex.map((id) => PROJETS.filter((p) => p.id === id)[0]).filter(Boolean);
  const sommeYe2 = (f) => projetsSortisYe2.reduce((t, p) => t + f(p), 0);
  const meYe2 = (v, d) => fmtMEur(v, d).replace(' M€', '\u00a0M€');
  const mesureYe2 = !ex.length ? '' : ' · ' + meYe2(budget, 1) + EF(' de budget sorti', ' of budget taken out') + (!sortie ? ''
    : EF(', dont ', ', of which ') + meYe2(sommeYe2(sortie.rendu), 2) + EF(' non engagés rendus\u00a0; ', ' uncommitted returned; ') + meYe2(sommeYe2(sortie.conso), 2) + EF(' déjà consommés restent au réel', ' already spent stay in the actuals'));
  return [{
    id: 'scn-' + sc.id, ref: 'SCN-2609-' + String(sc.id).toUpperCase(), projet: noms.join(' · '), etat: 'decide',
    // titre court (la ligne du registre coupe un titre trop long) : la décision, puis le scénario dans la ligne de date
    titre: ex.length ? EF('Sortir de 2026\u00a0: ', 'Take out of 2026: ') + listeNomsArb(noms, EF(' et ', ' and ')) : EF('Garder tout le portefeuille 2026', 'Keep the whole 2026 portfolio'),
    montant: ex.length ? fmtMEur(budget, 1) : '—', montantCouleur: '#FFFFFF', porteur: sc.par || '—',
    age: EF('scénario «\u00a0', 'scenario “') + nomScenarioArb(sc, EF) + EF('\u00a0» arrêté le ', '” settled on ') + sc.arreteQuand + EF(' par ', ' by ') + sc.arretePar + EF(', à confirmer au comité du 18.09', ', to be confirmed at the committee of 18.09') + mesureYe2,
    declType: EF('Scénario', 'Scenario'), retenue: nomScenarioArb(sc, EF), decision: null, promesse: null, preuve: null,
    source: 'scenario', scenarioId: sc.id, projetId: (perim && ex.filter((id) => perim.indexOf(id) !== -1)[0]) || ex[0] || null,
    date: sc.arreteQuand, auteur: sc.arretePar, attente: false,
  }];
};
// relecture audit D1 et D2 : un projet sorti par le scénario arrêté est tranché par cet arrêt, qui remplace sa ligne d'arbitrage
// (reportée, financée ou sous condition) : plus en attente, et hors du total « en jeu » (son budget compte une fois, dans la ligne
// du scénario). Seul endroit qui le dit : rend la mention de la ligne (FR ou EN), '' si le projet n'est pas sorti.
const sortiParArretYe2 = (s, pid, EF) => {
  const sc = s.scenArrete;
  if (!sc || (sc.exclus || []).indexOf(pid) === -1) return '';
  return EF('sorti de 2026 par l’arrêt de «\u00a0', 'taken out of 2026 when “') + nomScenarioArb(sc, EF) + EF('\u00a0» le ', '” was settled on ') + String(sc.arreteQuand || '').split(' ')[0];
};
// dossier d5 (DEC-0506-01, intranet reporté) : son récit chiffré lit le portefeuille de départ, projets ouverts depuis une
// demande compris (décision n°1 : d9, ouvert le 02.04, compte partout), avec la règle d'« engagés » (engagesYch : budgets
// des projets actifs, chaque nature arrondie au centième). Ce sont les chiffres du contrôle du 07/09, avant tout geste de la
// démonstration : ils égalent « engagés » au départ et ne bougent plus ensuite (un arrêt de scénario du 09.09 vient après).
// Appelé par DOSSIERS_P à son évaluation (PROJETS_CREES_DEPART est alors déclaré) ; l'anglais est retenu dans EN.
const texteD5Ye2 = (cle) => {
  const crees = PROJETS_CREES_DEPART;
  const capex = PROJETS.reduce((t, p) => t + BUDGET[p.id].capex, 0) + crees.reduce((t, p) => t + montantCreeYch(p.capex), 0);
  const opex = PROJETS.reduce((t, p) => t + BUDGET[p.id].opex, 0) + crees.reduce((t, p) => t + montantCreeYch(p.opex), 0);
  const engage = arrondi2(capex) + arrondi2(opex), retrait = 1.8, env = ENVELOPPE.capex + ENVELOPPE.opex, reste = arrondi2(engage - env);
  const m = (v) => fmtNombre(arrondi2(v), 1) + ' M€';
  const mFrYe2 = (v) => fmtNombre(arrondi2(v), 1) + '\u00a0M€'; // relecture : le récit français, espace insécable avant M€
  const t = cle === 'decl'
    ? ['Le portefeuille 2026 demandait ' + mFrYe2(engage + retrait) + ' pour une enveloppe de ' + mFrYe2(env) + '. La direction financière a demandé un premier retrait de ' + mFrYe2(retrait) + ', sans toucher aux projets réglementaires ni au cutover SAP.',
      'The 2026 portfolio was asking for ' + m(engage + retrait) + ' against an envelope of ' + m(env) + '. Finance asked for a first cut of ' + m(retrait) + ', without touching the regulatory projects or the SAP cutover.']
    : ['Contrôle du 07/09\u00a0: zéro engagement comptable sur l’intranet, et le plan de charge ne montre aucun transfert des 11\u00a0ETP·mois libérés vers un autre projet. L’engagé 2026 est ramené à ' + mFrYe2(engage) + (reste > 0 ? '\u00a0: il reste ' + mFrYe2(reste) + ' à trouver pour rentrer dans l’enveloppe.' : '\u00a0: il tient dans l’enveloppe.'),
      'Check of 07/09: zero accounting commitment on the intranet, and the workload plan shows no transfer of the 11 FTE·months freed to another project. The 2026 committed amount is brought down to ' + m(engage) + (reste > 0 ? ': ' + m(reste) + ' still has to be found to fit the envelope.' : ': it fits the envelope.')];
  EN[t[0]] = t[1];
  return t[0];
};
// ---- fin du lot e2e-decisions (tête) ----
// Palette de recherche : mots-clés en plus du titre affiché et de la clé interne de l'écran.
const MOTS_PALETTE = {
  param: 'paramétrage réglages seuils règles droits utilisateurs settings',
  budget: 'enveloppe capex opex',
  evm: 'valeur acquise cpi spi atterrissage',
  benefices: 'bénéfices promesses',
  cra: 'feuille de temps timesheet',
  charge: 'plan de charge capacité',
  arbitrage: 'comité séance',
  registre: 'comité dossiers',
  journee: 'ma journée aujourd’hui',
  depot: 'nouvelle demande',
  mesdemandes: 'brouillons',
  route: 'feuille de route',
};
Object.assign(LABELS, { xco1: 'Raccourcis clavier', xco2: '↑ ↓ · choisir', xco3: 'entrée · ouvrir', xco4: 'hors recherche : J · journal · A · alertes · V · visite' });
Object.assign(LABELS_EN, { xco1: 'Keyboard shortcuts', xco2: '↑ ↓ · choose', xco3: 'enter · open', xco4: 'outside search: J · log · A · alerts · V · tour' });
Object.assign(EN, {
  'Ouvrez « Portefeuille » et cliquez un projet en dérive pour ouvrir sa fiche.': 'Open “Portfolio” and click a drifting project to open its sheet.',
  'Ouvrez « Décisions », onglet « En séance » : financez, conditionnez ou reportez un projet.': 'Open “Decisions”, “In session” tab: fund, condition or defer a project.',
  'Ouvrez « Charge & temps », onglet « Prévu », et repérez les profils au-delà de 100 %.': 'Open “Load & time”, “Planned” tab, and spot the profiles above 100%.',
  'Les jours saisis deviennent du coût réel : le CPI bouge le soir même.': 'Days entered become actual cost: the CPI moves the same evening.',
  'Les trois axes sortent de la cible votée : budget, qualité et ressources.': 'All three axes are off the voted target: budget, quality and resources.',
  'Six mois après, on mesure la promesse. Un bénéfice sur huit n’est pas tenu, cinq ne sont pas encore mesurés.': 'Six months on, the promise is measured. One benefit out of eight is not kept, five are not measured yet.',
  'Reste à faire « Bascule SAP » réestimé à 3 280 j par le chef de projet': 'Estimate to complete for “Bascule SAP” re-estimated at 3,280 d by the project manager',
  'Cible de valeur 2027 révisée après une promesse non tenue': '2027 value target revised after a promise not kept',
  'Sans titre': 'Untitled',
});
// Mot d'en-tête quand un lien mène à un écran refusé (refusTexte, phrase calculée sans EF) : sa version
// anglaise, droit par droit. Les noms de droit absents de EN sont traduits ici, dans la phrase seulement.
const DROIT_EN_XCO = { 'Fiche': 'Sheet', 'Challenger': 'Challenge', 'Saisir': 'Edit', 'Déposer': 'Submit' };
Object.assign(EN, Object.keys(NOM_DROIT).reduce((o, k) => {
  const n = NOM_DROIT[k];
  o['Droit manquant : cet écran exige « ' + n + ' ».'] = 'Missing right: this screen requires “' + (DROIT_EN_XCO[n] || EN[n] || n) + '”.';
  return o;
}, {}));
// Entrées anglaises nouvelles (vague 2) : libellés du menu (NAV n'est pas touchée), rôles affichés sous les noms,
// phrase de la visite qui dit la date fixe.
Object.assign(EN, {
  'Ma demande': 'My request',
  'Déposer une demande': 'File a request',
  'Mes demandes': 'My requests',
  'Demandes que je porte': 'Requests I own',
  'Demandes & engagements': 'Requests & commitments',
  'Chef de projet SIRH & Data': 'HRIS & Data project manager',
  'Chef de projet SAP & NIS2 \u00b7 architecte SI': 'SAP & NIS2 project manager \u00b7 IT architect',
  'Chef de projet Achats & Commerce \u00b7 business analyst': 'Procurement & Sales project manager \u00b7 business analyst',
  'Chef de projet infrastructure \u00b7 prestataire int\u00e9gration': 'Infrastructure project manager \u00b7 integration contractor',
  'Directrice g\u00e9n\u00e9rale adjointe': 'Deputy Managing Director',
  'Fin de mois : chacun déclare ses jours. Un jour = 1, décomposable au quart de jour. La démonstration reste au mercredi 09.09.2026 ; l’heure avance à chaque geste.': 'Month end: everyone declares their days. One day = 1, split into quarter days. The demo stays on Wednesday 09.09.2026; the time moves on with each action.',
});
// Visite guidée : une décision posée par la visite l'est au nom d'Hélène Roux (Direction), avec sa date, comme en séance.
const decisionsVisiteYco = (d) => ({ decisions: d, decideurs: Object.keys(d).reduce((o, k) => { o[k] = { nom: 'Hélène Roux', date: AUJOURDHUI, decision: d[k] }; return o; }, {}) });
// ---- fin du lot coquille ----

const CHAPITRES = [
  {
    titre: 'De la demande à l\u2019engagement', sous: 'le parcours central', persona: 'PMO',
    steps: [
      { e: 'strategie', t: 'Tout part des engagements de la DSI : trois axes, trois cibles votées au COMEX.', p: Object.assign({}, R0, { leviers: {}, sources: false }) },
      { e: 'demandes', t: 'Une demande arrive du métier : dématérialiser les factures fournisseurs.', p: { porte: 'Toutes' } },
      { e: 'demandes', t: 'Elle entre en G1, cadrage. À ce stade rien n\u2019est promis à personne.', p: { gates: { d1: 1 } }, j: 'Porte G1 franchie : Dématérialisation des factures fournisseurs (cadrage ouvert)' },
      { e: 'demandes', t: 'Instruite, elle franchit G2 : la faisabilité est établie, le coût est chiffré.', p: { gates: { d1: 2 } }, j: 'Porte G2 franchie : faisabilité établie, coût chiffré à 1,4 M€' },
      { e: 'demandes', t: 'G3, c\u2019est l\u2019engagement — et l\u2019engagement se demande au comité, pas à l\u2019outil.', p: { gates: { d1: 3 } }, j: 'Porte G3 : engagement soumis au comité du 18.09' },
      { e: 'arbitrage', t: 'La séance s\u2019ouvre sur les pondérations : valeur, risque à ne pas faire, coût.', p: { etapeComite: 1 } },
      { e: 'arbitrage', t: 'Le classement se recalcule à chaque curseur : plus personne ne décide au doigt mouillé.', p: { pValeur: 55, pRisque: 25, pCout: 20 } },
      { e: 'arbitrage', t: 'En séance, on tranche projet par projet, dans l\u2019ordre du classement.', p: { etapeComite: 2 } },
      { e: 'arbitrage', t: 'SAP est financé, sous réserve du plan de reprise de données.', p: Object.assign(decisionsVisiteYco({ sap: 'Financer' }), { recu: { titre: 'Décision enregistrée', detail: 'Bascule SAP — financé', pied: 'notifiée à 4 personnes · tracée au journal' } }), j: VISITE_JOUR_YE2[0][0] },
      { e: 'arbitrage', t: 'Le SIRH est conditionné : le renfort recette devra être trouvé avant décembre.', p: Object.assign(decisionsVisiteYco({ sap: 'Financer', sirh: 'Conditionner' }), { recu: { titre: 'Décision enregistrée', detail: 'Refonte SIRH — conditionnée', pied: 'condition à lever : 2 ETP recette' } }), j: VISITE_JOUR_YE2[1][0] },
      { e: 'arbitrage', t: 'Cinq décisions, cinq confirmations : chacune est horodatée et attribuée.', p: Object.assign(decisionsVisiteYco({ sap: 'Financer', sirh: 'Conditionner', dc: 'Financer', sdsi: 'Reporter', four: 'Financer' }), { recu: { titre: 'Séance complète', detail: '5 décisions sur 5', pied: 'le compte rendu peut être clos' } }), j: VISITE_JOUR_YE2[2][0] },
      { e: 'arbitrage', t: 'Le compte rendu s\u2019écrit tout seul : c\u2019est la trace opposable de la séance.', p: { etapeComite: 3, comiteClos: true }, j: VISITE_JOUR_YE2[3][0] },
      { e: 'portefeuille', t: 'La demande est devenue un projet : elle entre au portefeuille avec son propriétaire.', p: { gates: { d1: 4 }, etatFiltre: 'Tous' }, j: 'Dématérialisation des factures ouverte en projet (G4) et rattachée au portefeuille' },
      { e: 'charge', t: 'Et un projet engagé coûte des ETP — c\u2019est la capacité qui arbitrera la suite.', p: { semaine: 38 } },
      { e: 'charge', t: 'Rien ne se perd : chaque geste de la séance est inscrit au journal.', p: { journalOuvert: true }, d: 6200 },
    ],
  },
  {
    titre: 'La semaine du chef de projet', sous: 'saisir, alerter, replanifier',
    steps: [
      { e: 'cra', t: 'Fin de mois : chacun déclare ses jours. Un jour = 1, décomposable au quart de jour. La démonstration reste au mercredi 09.09.2026 ; l’heure avance à chaque geste.', p: Object.assign({}, R0, { persona: 'Contributeur', craMois: '2026-09', craStatuts: { '2026-07': 'Validé', '2026-08': 'Validé' }, craEdits: {}, craHisto: {} }) },
      { e: 'cra', t: 'Il saisit aussi son reste à faire : c\u2019est lui qui sait, l\u2019outil ne l\u2019invente pas.', p: { rafEdits: { 'raf|sap': 3280 } }, j: 'Reste à faire « Bascule SAP » réestimé à 3\u202f280 j par le chef de projet' },
      { e: 'charge', t: 'Deux personnes ont modifié la même ligne du plan : l\u2019outil ne choisit pas à leur place.', p: { persona: 'PMO', semaine: 38, plan: { 'plan|38|1|0': 36 }, conflit: { k: 'plan|38|1|0', ligne: 'Business analyst', col: 'SAP', mienne: 36, sienne: 44, qui: 'Cédric Meyer', quand: 'il y a 12 s' } } },
      { e: 'charge', t: 'Le PMO fusionne les deux versions : l\u2019écart est tracé, personne n\u2019est écrasé.', p: { conflit: null, plan: { 'plan|38|1|0': 40 }, recu: { titre: 'Conflit résolu', detail: 'Business analyst · SAP — version fusionnée à 40\u00a0%', pied: 'Cédric Meyer est notifié de l’arbitrage' } }, j: 'Conflit d\u2019édition sur Business analyst · SAP — versions fusionnées à 40\u00a0%' },
      { e: 'evm', t: 'Les jours saisis deviennent du coût réel : le CPI bouge le soir même.', p: {} },
      { e: 'journee', t: 'Et ce qui doit remonter remonte, sans attendre une réunion pour le découvrir.', p: {} },
    ],
  },
  {
    titre: 'Du COMEX à la décision budgétaire', sous: 'la vue direction',
    steps: [
      { e: 'comex', t: 'Le COMEX ne veut pas un tableau de bord : il veut savoir ce qu\u2019il doit trancher.', p: Object.assign({}, R0, { persona: 'Direction', leviers: {} }) },
      { e: 'strategie', t: 'Les trois axes sortent de la cible votée : budget, qualité et ressources.', p: {} },
      { e: 'strategie', t: 'Chaque levier est chiffré sur les trois axes — et chacun a son prix politique.', p: { leviers: { l1: true, l6: true } } },
      { e: 'strategie', t: 'Trois leviers retenus ramènent les trois axes dans la cible. Le reste est un choix.', p: { leviers: { l1: true, l6: true, l2: true } } },
      { e: 'scenarios', t: 'Le scénario correspondant se teste avant d\u2019être promis : faisable, ou pas.', p: { scenario: 'capacite' } },
      { e: 'arbitrage', t: 'Un levier retenu n\u2019existe que lorsqu\u2019il devient une décision de comité.', p: { etapeComite: 1 } },
    ],
  },
  {
    titre: 'Le premier jour d\u2019un nouveau client', sous: 'de l\u2019espace vide au portefeuille vivant', persona: 'PMO',
    steps: [
      { e: 'amorcage', t: 'Jour 1 : l\u2019espace est vide. Aucun tableau de bord ne peut mentir encore.', p: Object.assign({}, R0, { etapeImport: 1, douteuses: {}, qualiteCorrigee: false, importFait: false }) },
      { e: 'import', t: 'On part de ce qui existe déjà : le fichier Excel que le PMO tient à la main.', p: { etapeImport: 1 } },
      { e: 'import', t: 'Les colonnes sont reconnues, le reste est ignoré plutôt que deviné.', p: { etapeImport: 2 } },
      { e: 'import', t: 'Deux lignes sont rejetées, quatre sont douteuses : l\u2019outil le dit avant d\u2019importer.', p: { etapeImport: 3 } },
      { e: 'import', t: 'Chaque ligne douteuse se tranche : corriger, ou importer tel quel et l\u2019assumer.', p: { douteuses: { q1: 'corrige', q2: 'corrige', q3: 'corrige', q4: 'brut' }, qualiteCorrigee: true }, j: '3 lignes corrigées à l\u2019import, 1 importée telle quelle et assumée' },
      { e: 'import', t: 'Huit projets entrent. La fiabilité de la donnée est affichée, pas cachée.', p: { etapeImport: 4, importFait: true }, j: 'Import de portefeuille : 8 projets, 2 lignes rejetées, fiabilité 98 %' },
      { e: 'portefeuille', t: 'Le portefeuille est vivant en un quart d\u2019heure — et il est le vôtre.', p: {} },
    ],
  },
  {
    titre: 'L\u2019escalade d\u2019un risque', sous: 'jusqu\u2019à la décision', persona: 'PMO',
    steps: [
      { e: 'risques', t: 'Un risque dont la date de revue est passée n\u2019est plus un risque : c\u2019est un problème.', p: Object.assign({}, R0, { critFiltre: 'Tous', clos: {} }) },
      { e: 'risques', t: 'La cotation avant/après montre ce que la mitigation est censée faire gagner.', p: {} },
      { e: 'fiche', t: 'Sur la fiche projet, le risque et le jalon qu\u2019il menace sont côte à côte.', p: { fiche: 'sap' } },
      { e: 'arbitrage', t: 'L\u2019escalade se termine toujours au même endroit : une décision, avec un nom dessus.', p: { etapeComite: 2 } },
    ],
  },
  {
    titre: 'De la clôture aux bénéfices', sous: 'ce que le projet a vraiment rapporté', persona: 'PMO',
    steps: [
      { e: 'evm', t: 'Livré dans les délais ne veut pas dire livré pour rien : la valeur acquise le dit.', p: Object.assign({}, R0, {}) },
      { e: 'benefices', t: 'Six mois après, on mesure la promesse. Un bénéfice sur huit n\u2019est pas tenu, cinq ne sont pas encore mesurés.', p: {}, j: 'Bénéfice « Taux de conversion commercial » constaté à 0,45 M€ pour 1,20 M€ promis' },
      { e: 'strategie', t: 'Une promesse non tenue doit corriger la stratégie, pas seulement le projet.', p: {}, j: 'Cible de valeur 2027 révisée après une promesse non tenue' },
      { e: 'benefices', t: 'Et tout ce qui a été décidé reste lisible, un an après, dans le journal.', p: { journalOuvert: true }, d: 6200 },
    ],
  },
  {
    titre: 'Quand la décision est contestée', sous: 'le désaccord fait partie du processus', persona: 'PMO',
    steps: [
      { e: 'arbitrage', t: 'Le compte rendu est diffusé depuis douze minutes. La direction commerciale n\u2019est pas d\u2019accord.', p: Object.assign({}, R0, { etapeComite: 3, comiteClos: true }, decisionsVisiteYco({ sap: 'Financer', sirh: 'Conditionner', dc: 'Financer', sdsi: 'Reporter', four: 'Financer' })), d: 6000 },
      { e: 'arbitrage', t: 'Contester n\u2019est pas un raté du processus : c\u2019est le processus. Trois réponses, aucune n\u2019est neutre.', p: {} },
      { e: 'arbitrage', t: 'Le point est rouvert pour le 02.10 — avec une pièce à produire et une date, pas une promesse.', p: { contest: 'rouverte' }, j: 'Contestation de la direction commerciale — point rouvert au comité du 02.10' },
      { e: 'arbitrage', t: 'La contestation et la réponse sont datées, attribuées et conservées avec la décision.', p: { journalOuvert: true }, d: 6200 },
      { e: 'retro', t: 'Six mois plus tard, on saura qui avait raison. C\u2019est tout l\u2019intérêt d\u2019avoir tracé.', p: { journalOuvert: false }, d: 6500 },
    ],
  },
];

const VIOLET = '#A78BFA';
const GRIS_P = 'rgba(255,255,255,0.30)';

// ---- lot temps : jours fériés, « de / d’ » devant un nom ----
// Jours fériés 2026 (France), [libellé français, libellé anglais] : ils ne comptent pas comme jours ouvrés.
const FERIES_2026 = {
  '2026-01-01': ['Jour de l\u2019an', 'New Year\u2019s Day'],
  '2026-04-06': ['Lundi de Pâques', 'Easter Monday'],
  '2026-05-01': ['Fête du travail', 'Labour Day'],
  '2026-05-08': ['Victoire 1945', 'Victory in Europe Day'],
  '2026-05-14': ['Ascension', 'Ascension Day'],
  '2026-05-25': ['Lundi de Pentecôte', 'Whit Monday'],
  '2026-07-14': ['Fête nationale', 'Bastille Day'],
  '2026-08-15': ['Assomption', 'Assumption Day'],
  '2026-11-01': ['Toussaint', 'All Saints\u2019 Day'],
  '2026-11-11': ['Armistice', 'Armistice Day'],
  '2026-12-25': ['Noël', 'Christmas Day'],
};
// « Feuille de Yanis », « Feuille d’Aïcha », « d’Hélène » : d’ devant une voyelle ou un h muet, de sinon.
const deNom = (nom) => (/^([AEIOUÀÂÄÉÈÊËÎÏÔÖÛÜ]|H[aeéèêiîoôuy])/i.test(String(nom || '')) ? 'd\u2019' : 'de ') + nom;
// Saisie en cours du plan de charge et du reste à faire : elle appartient à la personne qui l'a tapée.
// Après un changement de rôle ou de contributeur, l'autre personne ne la voit pas et repart d'une saisie vide.
const auteurSaisieTemps = (s) => nomMoi(s.persona, s.contrib);
const saisieTempsDe = (s) => (s.saisieAuteur === auteurSaisieTemps(s)
  ? { plan: s.planSaisie || {}, raf: s.rafSaisie || {}, erreur: s.saisieErreur || null }
  : { plan: {}, raf: {}, erreur: null });
// Texte tapé dans un champ : on garde la saisie en cours de la même personne, sinon on repart de zéro.
const saisieTempsAvec = (s, champ, cle, texte) => {
  const m = saisieTempsDe(s);
  const o = { saisieAuteur: auteurSaisieTemps(s), planSaisie: m.plan, rafSaisie: m.raf, saisieErreur: m.erreur };
  o[champ] = Object.assign({}, o[champ], { [cle]: texte });
  return o;
};
// lot telephone-temps (ytt) : le droit « CRA » s'appelle « Feuille de temps » ; son nom anglais pour l'écran de refus.
if (EN['Feuille de temps'] === undefined) EN['Feuille de temps'] = 'Timesheet';

const MEMBRES_P = [
  { init: 'HR', nom: 'Hélène Roux', role: 'Direction', couleur: CYAN },
  { init: 'ML', nom: 'Marc Leroy', role: 'PMO', couleur: GREEN },
  { init: 'CM', nom: 'Cédric Meyer', role: 'DSI', couleur: AMBER },
  { init: 'SB', nom: 'Sophie Bertin', role: 'Métier', couleur: VIOLET },
];

const SIGNAUX_P = [
  { id: 'derive-sap', type: 'Dérive', typeCouleur: RED, quand: 'détecté le 02/09',
    titre: 'Bascule SAP S/4HANA — l\u2019avancement ne suit plus la dépense',
    texte: TEXTE_SAP_YDE,
    preuves: [{ nom: 'SPI', valeur: '0,85', couleur: RED }, { nom: 'CPI', valeur: '0,87', couleur: RED }, { nom: 'RAF', valeur: '2,10 M€', couleur: AMBER }],
    montant: '0,60 M€', montantCouleur: RED,
    source: 'règle « SPI < 0,90 » · valeur acquise au 31/08 · RAF déclaré par C. Meyer le 01/09' },
  { id: 'risq-r1', type: 'Risque', typeCouleur: RED, quand: 'relevé le 28/08',
    titre: 'Reprise de données incomplète avant le cutover SAP',
    texte: TEXTE_R1_P,
    preuves: [{ nom: 'Exposition', valeur: mEurP(EXPO_R1.brute), couleur: RED }, { nom: 'Mitigations', valeur: '0 / 2 faites', couleur: AMBER }, { nom: 'Échéance', valeur: '24/09', couleur: RED }],
    montant: mEurP(EXPO_R1.brute), montantCouleur: RED,
    source: 'registre des risques · propriétaire M. Leroy · dernière revue le 28/08' },
  { id: 'sur-ba', type: 'Charge', typeCouleur: AMBER, quand: 'projeté S38',
    titre: 'Chef de projet A au-delà de sa capacité trois semaines de suite',
    texte: TEXTE_SURBA_YDE,
    preuves: [{ nom: 'Pic', valeur: PIC_SURBA_YDE + ' %', couleur: RED }, { nom: 'Dépassement', valeur: '+' + (PIC_SURBA_YDE - 100) + ' pts', couleur: AMBER }, { nom: 'Durée', valeur: '3 semaines', couleur: AMBER }],
    montant: '0,18 M€', montantCouleur: AMBER,
    source: SOURCE_SURBA_YDE },
  { id: 'benef-crm', type: 'Bénéfice', typeCouleur: AMBER, quand: 'échéance T2 2026 dépassée',
    titre: 'CRM phase 2 — la promesse de conversion n\u2019est pas tenue',
    texte: 'Le dossier d\u2019engagement promettait 1,20 M€ de conversion supplémentaire à T2 2026. La mesure de la direction commerciale donne 0,45 M€, soit 38 % de la promesse.',
    preuves: [{ nom: 'Promis', valeur: '1,20 M€', couleur: 'rgba(255,255,255,0.6)' }, { nom: 'Constaté', valeur: '0,45 M€', couleur: RED }, { nom: 'Manque', valeur: '0,75 M€', couleur: RED }],
    montant: '0,75 M€', montantCouleur: AMBER,
    source: 'suivi des bénéfices · mesure S. Bertin du 05/09 · promesse tracée au comité du 12/03' },
  { id: 'nis2', type: 'Cadrage', typeCouleur: AMBER, quand: 'signalé le 06/09',
    titre: 'NIS2 — obligation réglementaire sans financement voté',
    texte: 'Le cadrage est ouvert depuis juillet avec 0,9 M€ estimés et 0,2 M€ consommés, mais aucune enveloppe n\u2019a été votée. L\u2019échéance de conformité est réglementaire, pas négociable.',
    preuves: [{ nom: 'Estimé', valeur: '0,90 M€', couleur: AMBER }, { nom: 'Voté', valeur: '0,00 M€', couleur: RED }, { nom: 'Nature', valeur: 'Réglementaire', couleur: RED }],
    montant: '0,90 M€', montantCouleur: AMBER,
    source: 'fiche projet NIS2 · champ « financement » manquant · challengé par le PMO le 06/09' },
];

const OPTIONS_P = {
  'derive-sap': [
    { id: 'a', nom: 'Replanifier sur une nouvelle référence', reco: true, axes: [['Budget', '+0,60 M€', RED], ['Charge', 'inchangée', 'rgba(255,255,255,0.7)'], ['Bénéfice', 'décalé T3 2027', AMBER]], note: 'On reconnaît la dérive et on remet une base tenable. Coûteux à afficher, mais le seul scénario où les chiffres redeviennent crédibles.', engagements: [['C. Meyer', 'Déposer la nouvelle référence coût-délai SAP', '30/09'], ['M. Leroy', 'Notifier le COMEX du dépassement de 0,60 M€', '26/09']], dBudget: 0.60, dCharge: 0, dBenefice: 0 },
    { id: 'b', nom: 'Réduire le périmètre de la vague 1', reco: false, axes: [['Budget', 'tenu', GREEN], ['Charge', '−22 j', GREEN], ['Bénéfice', '−0,35 M€', AMBER]], note: 'Deux sites basculent en vague 2. L\u2019enveloppe tient, la promesse baisse — et il faudra le dire aux directions de site.', engagements: [['C. Meyer', 'Notifier les deux sites du report en vague 2', '01/10'], ['S. Bertin', 'Réviser le bénéfice attendu à 2,05 M€', '30/09']], dBudget: 0, dCharge: -22, dBenefice: -0.35 },
    { id: 'c', nom: 'Maintenir l\u2019engagement, absorber en interne', reco: false, axes: [['Budget', 'affiché tenu', AMBER], ['Charge', '+31 j', RED], ['Bénéfice', 'inchangé', GREEN]], note: 'Rien ne change à l\u2019affichage. C\u2019est l\u2019option qui reproduit exactement la situation qui a créé la dérive.', engagements: [['C. Meyer', 'Trouver 31 j de capacité interne sans dérive de charge', '15/10']], dBudget: 0, dCharge: 31, dBenefice: 0 },
  ],
  'risq-r1': [
    { id: 'a', nom: 'Rejouer la reprise sur un jeu complet en préproduction', reco: true, axes: [['Budget', '+0,18 M€', AMBER], ['Délai', '+2 semaines', AMBER], ['Exposition', fmtNombre(EXPO_R1.brute, 2) + ' → ' + mEurP(EXPO_R1.apres), GREEN]], note: 'Le rejeu coûte deux semaines mais divise l\u2019exposition par deux. La fenêtre technique existe encore jusqu\u2019au 30/09.', engagements: [['M. Leroy', 'Lancer le rejeu complet en préproduction', '18/09'], ['C. Meyer', 'Geler le périmètre de données à J−15', '01/10']], dBudget: 0.18, dCharge: 0, dBenefice: 0 },
    { id: 'b', nom: 'Geler le périmètre de données sans rejeu', reco: false, axes: [['Budget', 'nul', GREEN], ['Délai', 'nul', GREEN], ['Exposition', fmtNombre(EXPO_R1.brute, 2) + ' → ' + mEurP(EXPO_R1.gel), AMBER]], note: 'Gratuit et immédiat, mais on bascule sans avoir vu la reprise tourner en vrai. Les trois quarts de l\u2019exposition restent.', engagements: [['C. Meyer', 'Geler le périmètre de données à J−15', '24/09']], dBudget: 0, dCharge: 0, dBenefice: 0 },
    { id: 'c', nom: 'Reporter le cutover d\u2019un mois', reco: false, axes: [['Budget', '+0,40 M€', RED], ['Délai', '+4 semaines', RED], ['Exposition', fmtNombre(EXPO_R1.brute, 2) + ' → ' + mEurP(EXPO_R1.report), GREEN]], note: 'La sécurité maximale, au prix d\u2019un mois d\u2019équipe mobilisée et d\u2019un bénéfice décalé d\u2019un trimestre.', engagements: [['C. Meyer', 'Replanifier le cutover au 24/10', '26/09'], ['S. Bertin', 'Prévenir les directions de site du report', '30/09']], dBudget: 0.40, dCharge: 0, dBenefice: 0 },
  ],
  'sur-ba': [
    { id: 'a', nom: 'Renfort externe : 2 chefs de projet sur six semaines', reco: true, axes: [['Budget', '+0,18 M€', AMBER], ['Charge', 'ramenée à 96 %', GREEN], ['Délai', 'tenu', GREEN]], note: 'On paie pour tenir les deux engagements. C\u2019est la seule option qui ne repousse ni la recette SIRH ni la reprise SAP.', engagements: [['M. Leroy', 'Contractualiser 2 chefs de projet sur six semaines', '19/09'], ['A. Diallo', 'Répartir la recette SIRH sur le renfort', '23/09']], dBudget: 0.18, dCharge: 0, pic: 96, dBenefice: 0 },
    { id: 'b', nom: 'Décaler la recette SIRH de trois semaines', reco: false, axes: [['Budget', 'nul', GREEN], ['Charge', 'ramenée à 88 %', GREEN], ['Délai', '+3 semaines', RED]], note: 'Gratuit, mais la paie de janvier devient tendue et la DRH n\u2019a pas été consultée sur ce décalage.', engagements: [['A. Diallo', 'Obtenir l\u2019accord DRH sur le décalage de recette', '22/09']], dBudget: 0, dCharge: 0, pic: 88, dBenefice: 0 },
    { id: 'c', nom: 'Réduire le périmètre de recette', reco: false, axes: [['Budget', 'nul', GREEN], ['Charge', '−22 j', GREEN], ['Qualité', 'risque en production', RED]], note: 'On sort les cas de paie complexes du périmètre testé. Ce sont exactement ceux qui cassent en production.', engagements: [['A. Diallo', 'Documenter les cas de test abandonnés', '25/09']], dBudget: 0, dCharge: -22, dBenefice: 0 },
  ],
  'benef-crm': [
    { id: 'a', nom: 'Plan de reprise d\u2019adoption commerciale', reco: true, axes: [['Budget', '+0,09 M€', AMBER], ['Bénéfice', '0,45 → 0,95 M€', GREEN], ['Échéance', 'T4 2026', AMBER]], note: 'L\u2019outil est livré, c\u2019est l\u2019usage qui manque. Six semaines d\u2019accompagnement terrain avant de conclure à l\u2019échec.', engagements: [['S. Bertin', 'Lancer l\u2019accompagnement terrain sur 3 régions', '05/10'], ['S. Bertin', 'Remesurer la conversion', '15/12']], dBudget: 0.09, dCharge: 0, dBenefice: 0 },
    { id: 'b', nom: 'Réviser la promesse à 0,60 M€ et l\u2019assumer', reco: false, axes: [['Budget', 'nul', GREEN], ['Bénéfice', '1,20 → 0,60 M€', RED], ['Crédibilité', 'entamée', AMBER]], note: 'Honnête et sans coût. Mais réviser une promesse plutôt que la tenir, deux fois de suite, abîme le dossier d\u2019engagement.', engagements: [['S. Bertin', 'Réviser le bénéfice au registre et notifier le COMEX', '30/09']], dBudget: 0, dCharge: 0, dBenefice: -0.60 },
    { id: 'c', nom: 'Arrêter avant la phase 3', reco: false, axes: [['Budget', '−0,50 M€', GREEN], ['Bénéfice', 'abandonné', RED], ['Sunk cost', '1,40 M€', RED]], note: 'Libère un demi-million pour NIS2. Acte que 1,40 M€ déjà dépensés ne produiront pas ce qu\u2019on attendait.', engagements: [['H. Roux', 'Acter l\u2019arrêt de la phase 3 au COMEX', '08/10']], dBudget: -0.50, dCharge: 0, dBenefice: -1.20 },
  ],
  'nis2': [
    { id: 'a', nom: 'Voter l\u2019enveloppe de 0,9 M€ sur le reliquat 2026', reco: true, axes: [['Budget', '+0,90 M€', AMBER], ['Charge', '+1,5 ETP', AMBER], ['Conformité', 'tenue', GREEN]], note: 'L\u2019obligation est réglementaire : elle sera financée, maintenant ou dans l\u2019urgence à un coût supérieur.', engagements: [['H. Roux', 'Voter l\u2019enveloppe NIS2 de 0,90 M€', '24/09'], ['C. Meyer', 'Affecter un chef de projet NIS2', '01/10']], dBudget: 0.90, dCharge: 0, etp: 1.5, dBenefice: 0 },
    { id: 'b', nom: 'Financer un cadrage seul, décider en janvier', reco: false, axes: [['Budget', '+0,15 M€', GREEN], ['Charge', '+0,4 ETP', GREEN], ['Conformité', 'repoussée', RED]], note: 'Coûte peu et repousse le sujet. Le calendrier réglementaire ne se déplace pas avec le nôtre.', engagements: [['C. Meyer', 'Produire un cadrage chiffré NIS2', '15/01']], dBudget: 0.15, dCharge: 0, etp: 0.4, dBenefice: 0 },
  ],
};

// ---- lot portefeuille : projets créés au départ et textes de l'écran ----
// La demande d9 a franchi la porte G4 le 02.04 (« Projet ouvert ») : son projet est au portefeuille dès le départ.
// Même forme que les projets créés par confirmerPorte, plus la date d'ouverture (depuis).
const PROJETS_CREES_DEPART = [
  { id: 'p_d9', demande: 'd9', nom: 'Consolidation des référentiels tiers', owner: 'Achats', phase: 'Build', etat: 'Tenu', charge: 0, ecart: 0, budget: '1,4 M€', cp: 'Sophie Bertin', jalon: '—', depuis: '02.04.2026', capex: 1.10, opex: 0.30, nature: 'Efficacité' },
];
Object.assign(LABELS, {
  xpf1: 'Annuler',
  xpf2: 'Écrivez d’abord le contenu du champ : un champ vide ne se valide pas.',
  xpf3: 'Retirer',
});
Object.assign(LABELS_EN, {
  xpf1: 'Cancel',
  xpf2: 'Write the field content first: an empty field cannot be validated.',
  xpf3: 'Remove',
});

const MOTIFS_TYPES_P = [
  'La règle a déclenché et le seuil est franchi depuis deux cycles.',
  'C\u2019est la seule option qui ne déplace pas la charge sur un autre projet.',
  'Le coût est réel mais inférieur à l\u2019exposition qu\u2019il supprime.',
];

const RETOURS_P = [
  { quand: 'Comité du 18/06', quoi: 'Refus du renfort externe sur la recette SIRH', promis: '0,35 M€ de prestation externe économisés, recette tenue en interne', constate: 'Recette non staffée, jalon décalé de six semaines — le renfort revient en saisine ce mois-ci', verdict: 'À refaire autrement', couleur: AMBER },
  { quand: 'Comité du 05/06', quoi: 'Report de la refonte de l’intranet groupe à 2027', promis: '1,8 M€ non engagés sur l\u2019exercice 2026', constate: '1,8 M€ effectivement non engagés, aucun report de charge caché', verdict: 'Tenu', couleur: GREEN },
  { quand: 'Comité du 12/03', quoi: 'Maintien du périmètre CRM phase 2', promis: 'Conversion commerciale +1,20 M€ à T2 2026', constate: '0,45 M€ constaté — la promesse qui revient en saisine ce mois-ci', verdict: 'Non tenu', couleur: RED },
];

// ---- lot dépôt : délégation nominative, garde du droit Admin, traces et traductions ----
// La délégation d'arbitrage a une bénéficiaire et une date de fin écrites une seule fois.
const DELEGATION = { a: 'Marc Leroy', jusquau: '30.09' };
// Les lignes de journal commencent par « Droit « » : l'écran Administration les range au journal des droits.
const TRACE_DELEGATION = {
  on: 'Droit « Arbitrer » délégué à ' + DELEGATION.a + ' jusqu’au ' + DELEGATION.jusquau,
  off: 'Droit « Arbitrer » : délégation à ' + DELEGATION.a + ' révoquée',
};
const TRACE_BROUILLON_SUPPRIME = 'Brouillon de demande supprimé par son auteur, jamais déposé';
// Textes des reçus écrits par les méthodes de la classe (sans EF) : l'anglais passe par EN.
const GARDE_ADMIN = {
  titre: 'Droit « Admin » conservé',
  propre: 'vous ne pouvez pas retirer ce droit à votre propre rôle : un autre administrateur doit le faire',
  dernier: 'c’est le dernier rôle qui le détient : sans lui, plus personne n’ouvrirait l’Administration',
  reserve: 'Action réservée',
  sansDroit: 'il faut le droit « Admin » pour modifier la matrice des droits ou la délégation',
};
Object.assign(EN, {
  [TRACE_DELEGATION.on]: 'Right “Arbitrate” delegated to ' + DELEGATION.a + ' until ' + DELEGATION.jusquau,
  [TRACE_DELEGATION.off]: 'Right “Arbitrate”: delegation to ' + DELEGATION.a + ' revoked',
  [TRACE_BROUILLON_SUPPRIME]: 'Draft request deleted by its author, never filed',
  [GARDE_ADMIN.titre]: 'Right “Admin” kept',
  [GARDE_ADMIN.propre]: 'you cannot remove this right from your own role: another administrator must do it',
  [GARDE_ADMIN.dernier]: 'it is the last role holding it: without it, nobody could open Administration any more',
  [GARDE_ADMIN.reserve]: 'Restricted action',
  [GARDE_ADMIN.sansDroit]: 'the “Admin” right is needed to change the rights matrix or the delegation',
});
// En-tête de l'écran de refus (refusTexte, chaîne calculée sans EF) : sa version anglaise, pour chaque droit.
const REFUS_DROIT_EN = { lire: 'Read', cra: 'Timesheet', validerCra: 'Approve', fiche: 'Sheet', challenger: 'Challenge', saisir: 'Project', arbitrer: 'Arbitrate', porte: 'Gate', deposer: 'File', param: 'Admin', exporter: 'Export' };
Object.assign(EN, Object.keys(NOM_DROIT).reduce((o, k) => { o['Droit manquant : cet écran exige « ' + NOM_DROIT[k] + ' ».'] = 'Missing right: this screen requires “' + (REFUS_DROIT_EN[k] || NOM_DROIT[k]) + '”.'; return o; }, {}));

const ETATS_DOSSIER = {
  instruire: { nom: 'À instruire', couleur: AMBER },
  seance: { nom: 'En séance', couleur: CYAN },
  reporte: { nom: 'Reporté', couleur: '#FB923C' },
  decide: { nom: 'Décidé', couleur: VIOLET },
  mesure: { nom: 'En mesure', couleur: 'rgba(0,217,255,0.55)' },
  solde: { nom: 'Soldé', couleur: GREEN },
};
const ETAPES_CHAINE = ['Déclencheur', 'Options', 'Décision', 'Promesse', 'Preuve'];
const PID_DOSSIER = { d1: 'sap', d2: 'sirh', d3: 'crm', d4: 'dc', d6: 'cyber' };
const SOURCE_SIGNAL = {
  'derive-sap': ['budget', 'Ouvrir le budget du projet'],
  'risq-r1': ['risques', 'Ouvrir le registre des risques'],
  'sur-ba': ['charge', 'Ouvrir le plan de charge'],
  'benef-crm': ['benefices', 'Ouvrir le suivi des bénéfices'],
  'nis2': ['portefeuille', 'Ouvrir la fiche projet'],
};

// ---------- lot instruction : demandes, portes, notation, dossier d'engagement ----------
// Montant du dossier d'engagement, en M€ : nombre strictement positif, virgule ou point, au plus 500 M€.
const MONTANT_OK = (v) => lireNombre(v, 0.01, 500) !== null;
// Montant en M€ à l'affichage : une décimale si elle suffit, sinon deux (0,9 · 0,25 · 1,0).
const xinMontant = (n) => { const r = Math.round(Number(n) * 100) / 100; return fmtNombre(r, Math.round(r * 100) % 10 === 0 ? 1 : 2); };
// Version anglaise d'un choix du formulaire de dépôt : la fiche garde la clé française.
const enDe = (table, valeur) => { const o = (table || []).filter((x) => x[0] === valeur)[0]; return o ? o[1] : valeur; };
// Notes de la grille : de 1 à 10. Le coût est inversé par (11 − coût) : une note de 0 donnerait 11.
const XIN_NOTE_MIN = 1;
const XIN_NOTE_MAX = 10;
// Décisions d'engagement : libellés repris des options du champ « Décision de financement ».
const XIN_DECISIONS = (() => { const o = CHAMPS_BC.filter((c) => c.cle === 'decision')[0].options; return { financer: o[1], condition: o[2], reporter: o[3] }; })();
const xinFinance = (dcn) => String(dcn || '').indexOf('Financ\u00e9') === 0;
const xinReporte = (dcn) => String(dcn || '').indexOf('Report\u00e9') === 0;
Object.assign(LABELS, {
  n196: 'chaque porte compte les demandes qui y stationnent · score = (valeur × pond. valeur + (11 − coût) × pond. coût) ÷ (pond. valeur + pond. coût)',
  n204: 'Score = (valeur × pondération valeur + (11 − coût) × pondération coût) ÷ (pondération valeur + pondération coût), notes de 1 à 10 — un projet cher pèse moins, jamais plus. Même logique que la grille d\u2019arbitrage, sans le risque, qui ne se juge qu\u2019en comité. Un passage de porte est horodaté, attribué, et conditionné à ses critères : une demande ne devient projet qu\u2019à la dernière porte.',
  xin1: 'Rien ne manque : la porte peut être instruite.',
  xin2: 'Demande reportée par la Direction',
  xin3: 'Représenter au prochain comité',
  xin4: 'Un report n\u2019est pas définitif. Représenter la demande prévient la Direction, qui pourra trancher de nouveau ; la demande est à porter au comité, aucun point d\u2019ordre du jour n\u2019est créé ici.',
});
Object.assign(LABELS_EN, {
  n196: 'each gate counts the demands parked there · score = (value × value weight + (11 − cost) × cost weight) ÷ (value weight + cost weight)',
  n204: 'Score = (value × value weight + (11 − cost) × cost weight) ÷ (value weight + cost weight), scores from 1 to 10 — an expensive project weighs less, never more. Same logic as the arbitration grid, without the risk, which is only judged in committee. A gate crossing is timestamped, attributed and conditional on its criteria: a demand only becomes a project at the last gate.',
  xin1: 'Nothing is missing: the gate can be assessed.',
  xin2: 'Request deferred by the Executive',
  xin3: 'Re-present at the next committee',
  xin4: 'A deferral is not final. Re-presenting the request alerts the Executive, who can decide again; the request is to be taken to the committee, no agenda item is created here.',
});
// ---------- lot demandes (vague 2a) : refus de droit, étapes bilingues, noms de portes, focus du dépôt ----------
// Choix de capacité du dossier d'engagement, [fr, en] : le résumé vu par la Direction lit la version anglaise.
const CAPACITES_YDM = CHAMPS_BC.filter((c) => c.cle === 'capacite')[0].options;
// Versions anglaises des textes du dossier d'engagement de départ (BC_SEED). Une valeur tapée reste telle quelle.
const BC_EN_YDM = {
  '0,9 M€/an de charge de saisie évitée': '€0.9M/yr of data-entry effort avoided', 'S. Kacem — directrice financière': 'S. Kacem — chief financial officer',
  '1,6 M€ de doublons de reporting supprimés': '€1.6M of duplicate reporting removed', 'Contrôle de gestion — J. Marin': 'Management control — J. Marin',
  'Reconstitution qualité ramenée de 3 jours à 2 heures': 'Quality reconstruction cut from 3 days to 2 hours',
  '11 jours de cycle contractuel ramenés à 2': 'Contract cycle cut from 11 days to 2', 'Direction juridique — P. Nguyen': 'Legal department — P. Nguyen',
  'T1 2027': 'Q1 2027', 'T4 2027': 'Q4 2027', 'T2 2028': 'Q2 2028',
  '1,1 M€ de gains achats sur deux ans': '€1.1M of procurement gains over two years', 'Achats — N. Aubert': 'Procurement — N. Aubert',
  'Projet ouvert le 02.04.2026': 'Project opened on 02.04.2026',
};
const enBcYdm = (v) => (BC_EN_YDM[v] !== undefined ? BC_EN_YDM[v] : v);
// Focus du dépôt : le premier champ de l'étape affichée porte data-depot-premier="1" ; il reçoit le focus après le rendu.
const focusDepotYdm = (essais) => {
  setTimeout(() => {
    let el = null;
    try { el = typeof document !== 'undefined' ? document.querySelector('[data-depot-premier="1"]') : null; } catch (e) { return; }
    if (el && typeof el.focus === 'function') { try { el.focus(); } catch (e) {} return; }
    if (essais > 0) focusDepotYdm(essais - 1);
  }, 60);
};
// Pied commun d'un refus de droit (règle 8), [français, anglais] : le nom du droit tel que l'écran Administration l'affiche.
const piedRefusYdm = (cle) => ['votre rôle n\u2019a pas le droit « ' + NOM_DROIT[cle] + ' » — à demander à l\u2019administrateur', 'your role lacks the \u201c' + (REFUS_DROIT_EN[cle] || NOM_DROIT[cle]) + '\u201d right — ask the administrator'];
// ---- lot demandes (ye3) : lever un refus de demande (mdo-06, décision n°9 de Claire) ----
Object.assign(LABELS, { ye31: 'Lever le refus', ye32: 'Motif de la levée — transmis au demandeur tel quel et inscrit au journal\u00a0; la demande revient à instruire à sa porte', ye33: 'Confirmer la levée du refus' });
// e2e-110, passe 3 (ye3) : un dossier financé au départ (d3) l'a été au montant de son dossier de départ.
Object.keys(BC_SEED).forEach((k) => { const b = BC_SEED[k]; if (xinFinance(b.decision)) Object.assign(b, { capexFinanceYe3: b.capex, opexFinanceYe3: b.opex }); });
Object.assign(LABELS_EN, { ye31: 'Lift the refusal', ye32: 'Reason for lifting — sent to the requester as is and recorded in the log; the request goes back for assessment at its gate', ye33: 'Confirm lifting the refusal' });

const DOSSIERS_P = [
  { id: 'd1', ref: 'DEC-2609-01', projet: 'Bascule SAP S/4HANA — vague 1', etat: 'seance',
    titre: 'Que fait-on de la dérive coût-délai de la vague 1 ?',
    resume: 'Le projet le plus lourd du portefeuille consomme plus vite qu\u2019il ne produit depuis deux cycles. Trois sorties possibles, une seule tient les chiffres.',
    montant: '0,60 M€', montantCouleur: RED, porteur: 'Cédric Meyer', age: 'ouvert depuis 7 j', declType: 'Dérive budgétaire',
    declQuand: 'Déclenché le 02/09', declRegle: 'règle automatique « SPI inférieur à 0,90 sur deux relevés »',
    declTexte: 'La valeur acquise au 31/08 donne 3,4 M€ produits pour 3,9 M€ dépensés sur un planifié de 4,0 M€. Le RAF déclaré par le chef de projet le 01/09 est de 2,10 M€, ce qui projette l’atterrissage à 6,0 M€ contre 5,4 M€ votés.',
    declSource: 'valeur acquise au 31/08 · RAF déclaré le 01/09 par C. Meyer · seuil SPI paramétré à 0,90',
    preuves: [{ nom: 'SPI', valeur: '0,85', couleur: RED, note: 'deuxième relevé consécutif sous le seuil' }, { nom: 'CPI', valeur: '0,87', couleur: RED, note: '0,87 € de valeur par euro dépensé' }, { nom: 'Atterrissage', valeur: '6,0 M€', couleur: RED, note: 'contre 5,4 M€ votés au COMEX de décembre' }],
    optsCle: 'derive-sap', decision: null,
    decAttenteTitre: 'Inscrit à l’ordre du jour du 18 septembre',
    decAttenteTexte: 'Le dossier est instruit et recommandé. Il attend la séance : tant qu\u2019aucune décision n\u2019est prise, le budget affiché reste celui de la référence actuelle et l\u2019écart continue de courir.',
    promesse: null, promVideTexte: 'Aucune promesse ne peut être posée avant la décision. C\u2019est la contrainte du registre : on n\u2019engage pas un bénéfice sur une option qu\u2019on n\u2019a pas retenue.',
    preuve: null, preuveAttenteTexte: 'Rien à prouver tant que rien n\u2019est promis. Cette case se remplira au J+30 de la décision.' },
  { id: 'd2', ref: 'DEC-2609-02', projet: 'Refonte SIRH — paie & temps', etat: 'instruire',
    titre: 'Comment absorber le pic de charge du chef de projet A ?',
    resume: 'Une même personne porte la recette SIRH et la reprise SAP sur trois semaines. Payer, décaler ou réduire : les trois coûtent, dans des monnaies différentes.',
    montant: '0,18 M€', montantCouleur: AMBER, porteur: 'Aïcha Diallo', age: 'ouvert depuis 3 j', declType: 'Surcharge',
    declQuand: 'Déclenché le 06/09', declRegle: 'règle automatique « charge projetée supérieure à 100 % sur deux semaines »',
    declTexte: DECL_D2_YDE,
    declSource: SOURCE_D2_YDE,
    preuves: [{ nom: 'Pic S38', valeur: DEPART_SURBA_YDE[38] + ' %', couleur: RED, note: 'recette SIRH et reprise SAP la même semaine' }, { nom: 'Dépassement', valeur: '+' + (DEPART_SURBA_YDE[38] - 100) + ' pts', couleur: AMBER, note: 'au-delà de la capacité de la semaine' }, { nom: 'Durée', valeur: '3 sem.', couleur: AMBER, note: 'le pic ne se résorbe pas seul' }],
    optsCle: 'sur-ba', decision: null,
    decAttenteTitre: 'Instruction en cours — pas encore d\u2019ordre du jour',
    decAttenteTexte: 'Les trois options sont chiffrées mais la recommandation n\u2019est pas arrêtée : la DRH doit dire si le décalage de recette est acceptable avant qu\u2019on puisse écarter l\u2019option gratuite.',
    promesse: null, promVideTexte: 'Pas de promesse avant décision.',
    preuve: null, preuveAttenteTexte: 'Pas de preuve avant promesse.' },
  { id: 'd3', ref: 'DEC-1203-04', projet: 'CRM commerce — phase 2', etat: 'mesure',
    titre: 'Maintenir le périmètre complet de la phase 2',
    resume: 'Décidé en mars contre l\u2019avis du PMO. La promesse arrive à échéance et n\u2019est pas tenue : le dossier ressort en saisine.',
    montant: '0,75 M€', montantCouleur: RED, porteur: 'Sophie Bertin', age: 'décidé il y a 181 j', declType: 'Promesse',
    declQuand: 'Déclenché le 12/02', declRegle: 'demande de la direction commerciale, instruite en comité',
    declTexte: 'La direction commerciale demandait le périmètre complet plutôt qu\u2019une livraison en deux temps, en argumentant qu\u2019un CRM partiel ne serait pas adopté par les équipes de vente.',
    declSource: 'demande D-0212 · instruite par le PMO le 20/02 · portée en comité du 12/03',
    preuves: [{ nom: 'Coût', valeur: '2,3 M€', couleur: 'rgba(255,255,255,0.7)', note: 'enveloppe votée pour la phase 2' }, { nom: 'Promis', valeur: '1,20 M€', couleur: CYAN, note: 'conversion commerciale supplémentaire' }, { nom: 'Écart', valeur: '−0,75 M€', couleur: RED, note: 'constaté à l\u2019échéance de mesure' }],
    optsCle: 'benef-crm',
    decision: { quand: 'Comité du 12/03', instance: 'Comité de portefeuille · 4 présents', retenue: 'Maintenir le périmètre complet de la phase 2',
      motif: 'La direction commerciale porte le bénéfice et s\u2019engage sur la mesure. Un CRM livré à moitié ne serait pas adopté — l\u2019argument a emporté la décision.',
      ecartees: [['Livrer en deux temps, mesurer après le premier', 'Jugé démobilisant pour les équipes de vente, sans preuve à l\u2019appui.'], ['Reporter la phase 2 à 2027', 'Aurait libéré 2,3 M€, refusé pour ne pas casser la dynamique commerciale.']],
      voix: [['HR', 'Pour'], ['ML', 'Réserve'], ['CM', 'Pour'], ['SB', 'Pour']] },
    promesse: { indic: 'Taux de conversion commercial', montant: '1,20 M€', date: '30/06/2026', porteur: 'Sophie Bertin — Direction commerciale', critere: 'Conversion mesurée sur les trois régions pilotes, comparée au trimestre équivalent de 2025, à périmètre d\u2019équipe constant.' },
    preuve: { chiffre: '0,45 M€', contre: 'contre 1,20 M€ promis — 38 % de la promesse', verdict: 'Non tenu', couleur: RED, barre: '38%',
      texte: 'La mesure du 05/09 donne 0,45 M€. L\u2019outil est livré et fonctionne : c\u2019est l\u2019adoption qui manque, avec 41 % des commerciaux qui l\u2019utilisent réellement. La réserve du PMO en séance portait exactement sur ce point.',
      relance: 'Le dossier repart en saisine au comité du 18/09 sous trois options : plan de reprise d\u2019adoption, révision de la promesse à 0,60 M€, ou arrêt avant la phase 3.' } },
  { id: 'd4', ref: 'DEC-0708-02', projet: 'Migration data centre', etat: 'decide',
    titre: 'Fixer la fenêtre de bascule du data centre',
    resume: 'Décidé en août. La promesse est posée et datée, la mesure n\u2019est pas encore due.',
    montant: '0,22 M€', montantCouleur: AMBER, porteur: 'Yanis Bouaziz', age: 'décidé il y a 33 j', declType: 'Dépendance',
    declQuand: 'Déclenché le 22/07', declRegle: 'dépendance déclarée par la fiche projet SAP',
    declTexte: 'La bascule du data centre ne peut pas se tenir pendant le cutover SAP : les deux mobilisent l\u2019architecte SI et l\u2019infrastructure de préproduction. Deux fenêtres restaient ouvertes sur l\u2019exercice.',
    declSource: 'fiche projet Migration data centre · dépendance vers SAP déclarée le 22/07',
    preuves: [{ nom: 'Fenêtres', valeur: '2', couleur: CYAN, note: 'novembre 2026 ou février 2027' }, { nom: 'Surcoût', valeur: '0,22 M€', couleur: AMBER, note: 'prolongation du contrat d\u2019hébergement' }, { nom: 'Conflit', valeur: 'Architecte SI', couleur: AMBER, note: 'ressource partagée avec le cutover SAP' }],
    optsCle: null,
    options: [
      { nom: 'Fenêtre de novembre 2026', reco: true, axes: [['Budget', 'tenu', GREEN], ['Risque', 'chevauchement SAP', AMBER], ['Bénéfice', 'T3 2027', GREEN]], note: 'Évite quatre mois de contrat d\u2019hébergement supplémentaires, au prix d\u2019une coordination serrée avec le cutover.' },
      { nom: 'Fenêtre de février 2027', reco: false, axes: [['Budget', '+0,22 M€', RED], ['Risque', 'aucun conflit', GREEN], ['Bénéfice', 'T4 2027', AMBER]], note: 'Confortable techniquement, mais on paie quatre mois d\u2019hébergement pour ce confort.' },
    ],
    decision: { quand: 'Comité du 07/08', instance: 'Comité de portefeuille · 4 présents', retenue: 'Fenêtre de novembre 2026',
      motif: 'Le surcoût de 0,22 M€ de la fenêtre de février n\u2019est pas justifiable pour éviter une coordination que le PMO sait tenir. L\u2019architecte SI est réservé sur les deux chantiers avec un séquencement écrit.',
      ecartees: [['Fenêtre de février 2027', 'Quatre mois d\u2019hébergement en plus pour un confort de planification.']],
      voix: [['HR', 'Pour'], ['ML', 'Pour'], ['CM', 'Pour'], ['SB', 'Abstention']] },
    promesse: { indic: 'Coût d\u2019hébergement annuel', montant: '1,80 M€', date: '30/09/2027', porteur: 'Yanis Bouaziz — DSI Infrastructure', critere: 'Facture d\u2019hébergement du T3 2027 comparée à la moyenne trimestrielle 2026, hors effet de volume.' },
    preuve: null, preuveAttenteTexte: 'La mesure est due au 30/09/2027. Le dossier reste ouvert jusque-là : une promesse sans date de mesure n\u2019aurait jamais dû être acceptée en séance.' },
  { id: 'd5', ref: 'DEC-0506-01', projet: 'Refonte de l’intranet groupe', etat: 'solde',
    titre: 'Reporter la refonte de l’intranet groupe à 2027',
    resume: 'La chaîne complète, du déclencheur à la preuve. Promesse tenue, dossier soldé.',
    montant: '1,80 M€', montantCouleur: GREEN, porteur: 'Marc Leroy', age: 'soldé il y a 2 j', declType: 'Contrainte budget',
    declQuand: 'Déclenché le 28/05', declRegle: 'arbitrage demandé par la direction financière — engagé 2026 au-dessus de l’enveloppe de 18,0 M€',
    declTexte: texteD5Ye2('decl'),
    declSource: 'lettre de cadrage budgétaire du 28/05 · portefeuille engagé au 31/05',
    preuves: [{ nom: 'À sortir', valeur: '1,80 M€', couleur: AMBER, note: 'premier retrait demandé sur l’engagé' }, { nom: 'Candidats', valeur: '3 projets', couleur: CYAN, note: 'ni réglementaires, ni sur le chemin critique' }, { nom: 'Valeur', valeur: '5 / 10', couleur: AMBER, note: 'l’intranet est le moins bien noté des trois' }],
    optsCle: null,
    options: [
      { nom: 'Reporter la refonte de l’intranet groupe à 2027', reco: true, axes: [['Budget', '−1,80 M€', GREEN], ['Charge', '−11 ETP·mois', GREEN], ['Bénéfice', 'décalé T2 2027', AMBER]], note: 'Aucun impact réglementaire, aucune dépendance sortante. Le projet le moins bien noté sur la valeur.' },
      { nom: 'Raboter 15 % sur cinq projets', reco: false, axes: [['Budget', '−1,80 M€', GREEN], ['Charge', '−9 ETP·mois', GREEN], ['Bénéfice', '5 promesses affaiblies', RED]], note: 'Étale la douleur, abîme cinq dossiers d\u2019engagement au lieu d\u2019un. Personne ne porte la baisse.' },
    ],
    decision: { quand: 'Comité du 05/06', instance: 'Comité de portefeuille · 4 présents', retenue: 'Reporter la refonte de l’intranet groupe à 2027',
      motif: 'Une coupe nette et assumée sur un projet plutôt que cinq promesses affaiblies. La direction de la communication a été entendue en séance et accepte le report contre un engagement de reprise au T1 2027.',
      ecartees: [['Raboter 15 % sur cinq projets', 'Aurait dégradé cinq dossiers d\u2019engagement sans que personne ne porte la baisse.'], ['Sortir la Migration data centre', 'Dépendance sortante vers SAP : le report aurait déplacé le problème.']],
      voix: [['HR', 'Pour'], ['ML', 'Pour'], ['CM', 'Abstention'], ['SB', 'Pour']] },
    promesse: { indic: 'Engagement budgétaire 2026 non consommé', montant: '1,80 M€', date: '31/08/2026', porteur: 'Marc Leroy — PMO', critere: 'Aucun engagement comptable sur la refonte de l’intranet au 31/08, et aucun report de charge masqué sur un autre projet du portefeuille.' },
    preuve: { chiffre: '1,80 M€', contre: 'conforme à la promesse — 100 %', verdict: 'Tenu', couleur: GREEN, barre: '100%',
      texte: texteD5Ye2('preuve'),
      relance: null } },
  { id: 'd6', ref: 'DEC-2609-03', projet: 'Mise en conformité NIS2', etat: 'instruire',
    titre: 'Financer la conformité NIS2, ou attendre janvier',
    resume: 'Obligation réglementaire ouverte depuis juillet, sans enveloppe votée. Le calendrier ne se négocie pas.',
    montant: '0,90 M€', montantCouleur: AMBER, porteur: 'Cédric Meyer', age: 'ouvert depuis 3 j', declType: 'Réglementaire',
    declQuand: 'Déclenché le 06/09', declRegle: 'champ « financement » manquant à la fiche projet, challengé par le PMO',
    declTexte: 'Le cadrage tourne depuis juillet et a déjà consommé 0,2 M€ sur une estimation de 0,9 M€, sans qu\u2019aucune enveloppe n\u2019ait été votée. La fiche projet porte un sponsor mais pas de financement, ce qui rend le projet inopposable en arbitrage.',
    declSource: 'fiche projet NIS2 · complétude 3/8 · challenge PMO du 06/09 non répondu',
    preuves: [{ nom: 'Estimé', valeur: '0,90 M€', couleur: AMBER, note: 'à ±30 % au stade de cadrage' }, { nom: 'Voté', valeur: '0,00 M€', couleur: RED, note: 'aucune ligne budgétaire ouverte' }, { nom: 'Consommé', valeur: '0,20 M€', couleur: RED, note: 'dépensé hors enveloppe depuis juillet' }],
    optsCle: 'nis2', decision: null,
    decAttenteTitre: 'Bloqué : la fiche projet n\u2019est pas opposable',
    decAttenteTexte: 'Le dossier ne peut pas être porté en séance tant que la fiche projet reste à 3 champs sur 8. Le challenge du PMO du 06/09 attend une réponse du chef de projet — c\u2019est lui qui débloque l\u2019instruction.',
    promesse: null, promVideTexte: 'Pas de promesse avant décision.',
    preuve: null, preuveAttenteTexte: 'Pas de preuve avant promesse.' },
];

// ---- lot journée : alertes, journal, gestes de Ma journée, premier jour, import, mobile ----
// Retient la version anglaise d'un texte calculé (nom, nombre), puis rend le texte français ;
// une entrée anglaise déjà écrite n'est jamais remplacée.
const ditEN = (fr, en) => { if (EN[fr] === undefined) EN[fr] = en; return fr; };
const EN_JOURNEE = {
  'Feuille de temps de septembre non soumise': 'September timesheet not submitted',
  'Feuille de temps de septembre soumise, en attente de votre validation': 'September timesheet submitted, awaiting your approval',
  'Relance : votre feuille de temps de septembre n’est pas soumise': 'Follow-up: your September timesheet is not submitted',
  'Ouvrir ma feuille': 'Open my timesheet',
  'Ouvrir la demande': 'Open the request',
  'Ouvrir la fiche': 'Open the project sheet',
  'Prendre connaissance': 'Acknowledge',
  'Relancer les chefs de projet': 'Chase the project managers',
  'Demander un arbitrage budgétaire': 'Request a budget arbitration',
  'Prévenir la Direction': 'Notify the Executive',
  'Escalader à la Direction': 'Escalate to the Executive',
  'Signaler à la Direction': 'Flag to the Executive',
  'Voir la charge': 'See the load',
  'Ouvrir le registre': 'Open the register',
  'Voir la valeur acquise': 'See earned value',
  'Les enchaînements de phases sont lus sur les diapositives : relisez-les dans les tableaux ci-dessous avant d\u2019appliquer.': 'Phase sequences are read from the slides: review them in the tables below before applying.',
  'Les objets détectés s\u2019affichent dans les tableaux ci-dessous : relisez-les avant d\u2019appliquer. Comptez une heure.': 'Detected objects appear in the tables below: review them before applying. Allow an hour.',
  'Saisie du mercredi': 'Wednesday entry',
  'La feuille de temps du mois se remplit en trois gestes, dans le couloir.': 'The month\u2019s timesheet is filled in with three taps, in the corridor.',
  'Ma feuille · septembre': 'My timesheet · September',
  'saisis sur 7 jours ouvrés au 09.09': 'entered out of 7 working days to 09.09',
  'Bascule SAP': 'SAP cutover',
  'Mise en conformité NIS2': 'NIS2 compliance',
  'Support niveau 3': 'Level-3 support',
  'Enregistrer ma saisie': 'Save my entry',
  'reste à faire SAP · 3\u202f280 j réestimés': 'SAP remaining work · 3\u202f280 d re-estimated',
  'Préparer la séance': 'Prepare the session',
  'La veille du comité, on relit les dossiers depuis son téléphone.': 'The day before the committee, you reread the files on your phone.',
  'Comité du 18.09 · 1/5': 'Committee of 18.09 · 1/5',
  'score d\u2019arbitrage · rang 01': 'arbitration score · rank 01',
  'Valeur métier': 'Business value',
  'la décision, elle, se prend en séance': 'the decision itself is taken in session',
  'Alerte reçue': 'Alert received',
  'La relance arrive là où la personne se trouve.': 'The follow-up reaches people wherever they are.',
  'Alerte · revue dépassée': 'Alert · review overdue',
  'revue de risque dépassée depuis le 02/09': 'risk review overdue since 02/09',
  'Interface paie non gelée': 'Payroll interface not frozen',
  'Mitigation': 'Mitigation',
  'en retard': 'late',
  'Prévenir le PMO': 'Notify the PMO',
  'inscrit au journal, à porter au comité': 'logged in the journal, to bring to the committee',
};
Object.keys(EN_JOURNEE).forEach((k) => ditEN(k, EN_JOURNEE[k]));
Object.assign(LABELS, {
  xjo1: 'Aucune alerte pour le moment.',
  xjo2: 'Démonstration : la date reste fixée au 09.09.2026 ; l’heure avance de 2 minutes à chaque geste tracé.',
  xjo3: 'Aucune ligne pour le moment. Sans le droit « Lire », vous ne voyez que les lignes de vos propres demandes.',
  xjo4: 'Sous quinze projets, remplissez le modèle à la main',
  xjo5: 'L\u2019outil ne crée pas de projet en dehors de l\u2019import : saisissez vos projets dans le modèle (les cinq colonnes obligatoires suffisent), puis déposez-le. Les projets suivants arriveront par les demandes, porte après porte.',
  xjo6: 'Partir du modèle',
  xjo7: 'Le cadre du client (identité, gabarit, méthodologie) engage tout l\u2019outil : il est réservé au droit « Admin ».',
  xjo8: 'Retirer le référentiel',
  xjo9: 'L\u2019outil revient à ses phases et à ses portes ; le retrait est daté au journal.',
  xjo10: 'Aperçu : l\u2019application mobile n\u2019est pas encore ouverte, ses boutons sont dessinés.',
});
Object.assign(LABELS_EN, {
  xjo1: 'No alerts for now.',
  xjo2: 'Demo: the date stays fixed at 09.09.2026; the time moves on 2 minutes with each logged action.',
  xjo3: 'Nothing here yet. Without the “Read” right, you only see the lines about your own requests.',
  xjo4: 'Under fifteen projects, fill in the template by hand',
  xjo5: 'The tool does not create projects outside the import: enter your projects in the template (the five required columns are enough), then drop it in. Later projects will come from requests, gate after gate.',
  xjo6: 'Start from the template',
  xjo7: 'The client framework (identity, template, methodology) affects the whole tool: it is reserved to the “Admin” right.',
  xjo8: 'Remove the framework',
  xjo9: 'The tool goes back to its own phases and gates; the removal is dated in the journal.',
  xjo10: 'Preview: the mobile app is not open yet; its buttons are only drawn.',
});
// ---- lot journée, vague 2 (yjo) : porte de la séance, date du prochain comité, textes des données affichées ----
// Porte de la séance du cycle : même règle que pv 7899-7909 et 8169 (règle 10c du plan), recopiée ici sans appeler this.pv.
// Signaux retenus : SIGNAUX_P, sans risque clos, sans signal décidé à un cycle antérieur (sauf report), et retenus (cySais).
// Signal prêt : option recommandée (cyReco) et motif d'au moins MOTIF_MIN caractères. Porte ouverte : au moins un retenu, tous prêts.
const porteSeanceYjo = (s) => {
  const cycle = s.cyCycle || 0;
  const decideAvant = (cle) => Object.keys(s.cyFige || {}).some((k) => { const f = s.cyFige[k]; return f && f.cle === cle && f.cycle < cycle && f.issue !== 'reporte'; });
  const SIG = SIGNAUX_P.filter((x) => !(RISQUE_SIGNAL[x.id] && (s.clos || {})[RISQUE_SIGNAL[x.id]]) && !decideAvant(x.id));
  const motifOk = (cle) => ((s.cyMotif || {})[cle] || '').trim().length >= MOTIF_MIN;
  const retenus = SIG.filter((x) => (s.cySais || {})[x.id]);
  const prets = retenus.filter((x) => (s.cyReco || {})[x.id] && motifOk(x.id));
  return { retenus: retenus, prets: prets, ouverte: retenus.length > 0 && prets.length === retenus.length };
};
// séance du cycle en cours (« 18/09 », puis « 22/10 » après l'ouverture d'octobre) ; null quand elle n'est pas fixée
const seanceYjo = (s) => cycleP(s.cyCycle || 0).seance || null;
// textes des données affichées sur Import, Premier jour et En mobilité ; une entrée anglaise déjà écrite n'est jamais remplacée
const EN_YJO = {
  'Propriétaire': 'Owner',
  'J+7': 'D+7',
  'Socle': 'Core',
  'Pilotage': 'Steering',
  'Mesure': 'Measurement',
  '5 colonnes': '5 columns',
  '+ 4 colonnes': '+ 4 columns',
  '+ 3 colonnes': '+ 3 columns',
  'Portefeuille, feuille de route, fiche projet, journal': 'Portfolio, roadmap, project sheet, journal',
  'le fichier que tout PMO a déjà': 'the file every PMO already has',
  'Arbitrage, plan de charge, scénarios, CAPEX / OPEX': 'Arbitration, load plan, scenarios, CAPEX / OPEX',
  'une demi-journée avec les chefs de projet': 'half a day with the project managers',
  'Valeur acquise, bénéfices, blueprint, rétrospective': 'Earned value, benefits, blueprint, retrospective',
  'à instruire au fil des comités': 'to build up committee after committee',
  'Un onglet par objet : phases, portes, critères, livrables. C’est le format le plus sûr — chaque ligne est déjà une donnée.': 'One tab per object: phases, gates, criteria, deliverables. It is the safest format — each row is already data.',
  'Lecture directe': 'Direct reading',
  'Rien à confirmer : le référentiel est structuré.': 'Nothing to confirm: the framework is structured.',
  'Le schéma de cycle de vie et les diapositives de gouvernance. Les zones de texte des formes sont lues dans l’ordre de lecture.': 'The lifecycle diagram and the governance slides. The text boxes of the shapes are read in reading order.',
  'Lecture assistée': 'Assisted reading',
  'Le manuel de gestion de projet. Les titres numérotés et les tableaux sont extraits, le reste est ignoré.': 'The project management handbook. Numbered headings and tables are extracted, the rest is ignored.',
  'Lecture à confirmer': 'Reading to confirm',
  'Industrie · 14 000 collaborateurs': 'Industry · 14 000 employees',
  'Distribution · 42 pays': 'Retail · 42 countries',
  'Pharma · 9 sites de production': 'Pharma · 9 production sites',
};
Object.keys(EN_YJO).forEach((k) => ditEN(k, EN_YJO[k]));
// lignes douteuses de l'import (données DOUTEUSES) : champ et problème en anglais, lus par la section « lignes douteuses »
const DOUTEUSES_EN_YJO = {
  q1: { champ: 'Budget', probleme: 'ambiguous unit: euros or thousands of euros?' },
  q2: { champ: 'Owner', probleme: 'this name is not in the directory' },
  q3: { champ: 'Planned end', probleme: 'impossible date' },
  q4: { champ: 'Phase', probleme: 'value outside the phase reference list' },
};

export {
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
};
