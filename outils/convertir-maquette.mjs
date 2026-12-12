#!/usr/bin/env node
/*
 * Convertit la maquette Claude Design « PMO Lab App » (fichier .dc.html) en
 * composants React pour le site Next.js (web/components/app/).
 *
 *   node outils/convertir-maquette.mjs "<chemin>/PMO Lab App v7.dc.html"
 *
 * Ce qui est produit :
 *   web/components/app/Coquille.tsx         la page entière (grille rail + contenu)
 *   web/components/app/coquille/*.tsx       rail, contenu, tiroirs, reçu, visite guidée
 *   web/components/app/ecrans/*.tsx         un composant par écran de la maquette
 *   web/components/app/moteur/donnees.js    les données et fonctions de la maquette
 *   web/components/app/moteur/moteur.js     la logique (état, actions, valeurs d'affichage)
 *   web/components/app/moteur/reglages.json le nom de la maquette, son aperçu et ses réglages
 *   web/components/app/maquette.css         styles globaux, thème clair, survols
 *
 * La conversion reproduit le comportement du moteur de Claude Design (support.js) :
 *   - {{ chemin }} est une lecture de valeur : vm.chemin, ou la variable d'une boucle ;
 *   - <sc-if value> affiche si la valeur est vraie, <sc-for list as> répète ;
 *   - style="…" devient un objet de style, les « trous » restant des valeurs dynamiques ;
 *   - style-hover / style-focus / style-after deviennent des classes CSS (!important) ;
 *   - un trou dans un texte mêlé, sous un parent flex ou grille, garde son <span> :
 *     la mise en page (gap entre éléments) reste celle de la maquette.
 * Ajouté par la conversion (la maquette ne le prévoit pas) : un élément cliquable qui n'est pas un contrôle
 * natif et dont le style donne un curseur main (pointer ou calculé) devient un bouton pour le clavier et les lecteurs d'écran
 * (role, tabIndex, Entrée et Espace) ; ceux qu'elle laisse de côté sont listés à la fin de la conversion.
 * Les polices Montserrat et IBM Plex Mono passent par les variables de next/font du site.
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const RACINE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

/** Arrêt net, avec un message lisible plutôt qu'une pile d'appels. Rien n'a encore été écrit. */
function arreter(message) {
  console.error("Conversion arrêtée, aucun fichier modifié.\n" + message);
  process.exit(1);
}

const source = process.argv[2];
if (!source || !fs.existsSync(source) || !fs.statSync(source).isFile()) {
  console.error('Usage : node outils/convertir-maquette.mjs "<chemin>/PMO Lab App vN.dc.html"');
  process.exit(1);
}
// TypeScript vient de web/node_modules : sans « npm --prefix web ci », message clair au lieu d'une pile d'appels
let ts;
try {
  ts = createRequire(path.join(RACINE, "web/package.json"))("typescript");
} catch (e) {
  if (e?.code !== "MODULE_NOT_FOUND") throw e;
  arreter("Les dépendances du site ne sont pas installées dans ce dossier : lancer d'abord « npm --prefix web ci ».");
}
// le nom du fichier est repris dans l'en-tête de tous les fichiers générés : une copie renommée par le navigateur
// (« … .dc (1).html ») les changerait tous
if (!/\.dc\.html$/.test(path.basename(source))) {
  arreter(`« ${path.basename(source)} » : le nom doit finir par « .dc.html ». Redonner à la maquette son nom d'origine.`);
}
const SORTIE = path.join(RACINE, "web/components/app");
const NOM_MAQUETTE = path.basename(source).replace(/\.dc\.html$/, "");
const brut = fs.readFileSync(source, "utf8");

const ENTETE = (quoi) =>
  `// Généré par outils/convertir-maquette.mjs depuis la maquette « ${NOM_MAQUETTE} » — ${quoi}.\n` +
  `// Pour changer l'écran : modifier la maquette puis relancer la conversion (voir CLAUDE.md).\n`;

/* ------------------------------------------------------------------ *
 * 1. Découpage du fichier : styles du <helmet>, gabarit, script.      *
 * ------------------------------------------------------------------ */
const debutHelmet = brut.indexOf("<helmet>");
const finHelmet = brut.indexOf("</helmet>");
const debutStyle = brut.indexOf("<style>", debutHelmet);
const ouvertureScript = brut.match(/<script type="text\/x-dc" data-dc-script[^>]*>/);
for (const [repere, trouve] of [
  ["<helmet>", debutHelmet >= 0],
  ["</helmet>", finHelmet > debutHelmet],
  ["<style> … </style> dans le <helmet>", debutStyle > debutHelmet && debutStyle < finHelmet && brut.lastIndexOf("</style>", finHelmet) > debutStyle],
  ["</x-dc>", brut.lastIndexOf("</x-dc>") > finHelmet],
  ['<script type="text/x-dc" data-dc-script …>', ouvertureScript !== null],
  ["</script>", ouvertureScript !== null && brut.lastIndexOf("</script>") > ouvertureScript.index],
]) {
  if (!trouve) arreter(`« ${path.basename(source)} » n'a pas la forme d'une maquette Claude Design (.dc.html) : repère ${repere} introuvable ou mal placé.`);
}
const helmet = brut.slice(debutHelmet, finHelmet);
const cssHelmet = helmet.slice(helmet.indexOf("<style>") + 7, helmet.lastIndexOf("</style>"));
const gabarit = brut.slice(finHelmet + "</helmet>".length, brut.lastIndexOf("</x-dc>"));
const script = brut.slice(ouvertureScript.index + ouvertureScript[0].length, brut.lastIndexOf("</script>"));
const texteProps = (ouvertureScript[0].match(/data-props="([^"]*)"/) || [, "{}"])[1]; // décodé plus bas, avec decoder

/* ------------------------------------------------------------------ *
 * 2. Lecture du gabarit en arbre (sans les corrections d'un parseur   *
 *    HTML : on garde la structure telle que la maquette l'a écrite).  *
 * ------------------------------------------------------------------ */
const ENTITES = {
  amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: "\u00a0", thinsp: "\u2009", ensp: "\u2002", emsp: "\u2003", shy: "\u00ad",
  middot: "·", bull: "•", mdash: "—", ndash: "–", minus: "−", hellip: "…", laquo: "«", raquo: "»", lsaquo: "‹", rsaquo: "›",
  rsquo: "’", lsquo: "‘", rdquo: "”", ldquo: "“", sbquo: "‚", bdquo: "„", prime: "′", Prime: "″",
  times: "×", divide: "÷", plusmn: "±", le: "≤", ge: "≥", ne: "≠", asymp: "≈", infin: "∞", deg: "°", permil: "‰", micro: "µ",
  rarr: "→", larr: "←", uarr: "↑", darr: "↓", harr: "↔", rArr: "⇒", lArr: "⇐", check: "✓", cross: "✗",
  euro: "€", pound: "£", yen: "¥", cent: "¢", copy: "©", reg: "®", trade: "™", sect: "§", para: "¶", dagger: "†", Dagger: "‡",
  frac12: "½", frac14: "¼", frac34: "¾", sup1: "¹", sup2: "²", sup3: "³", ordf: "ª", ordm: "º", iexcl: "¡", iquest: "¿",
  agrave: "à", aacute: "á", acirc: "â", auml: "ä", atilde: "ã", aring: "å", aelig: "æ", ccedil: "ç",
  egrave: "è", eacute: "é", ecirc: "ê", euml: "ë", igrave: "ì", iacute: "í", icirc: "î", iuml: "ï",
  ograve: "ò", oacute: "ó", ocirc: "ô", ouml: "ö", otilde: "õ", oslash: "ø", oelig: "œ", ntilde: "ñ",
  ugrave: "ù", uacute: "ú", ucirc: "û", uuml: "ü", yacute: "ý", yuml: "ÿ", szlig: "ß",
  Agrave: "À", Aacute: "Á", Acirc: "Â", Auml: "Ä", AElig: "Æ", Ccedil: "Ç", Egrave: "È", Eacute: "É", Ecirc: "Ê", Euml: "Ë",
  Icirc: "Î", Iuml: "Ï", Ocirc: "Ô", Ouml: "Ö", OElig: "Œ", Ugrave: "Ù", Ucirc: "Û", Uuml: "Ü", Yuml: "Ÿ", Ntilde: "Ñ",
};
const entitesInconnues = new Set();
const decoder = (s) =>
  s.replace(/&(#x[0-9a-f]+|#\d+|[a-z][a-z0-9]*);/gi, (m, e) => {
    if (e[0] === "#") return String.fromCodePoint(e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10));
    if (ENTITES[e] === undefined) entitesInconnues.add(m);
    return ENTITES[e] ?? m;
  });

let dataProps;
try {
  dataProps = JSON.parse(decoder(texteProps));
} catch (e) {
  arreter("Réglages de la maquette illisibles (attribut data-props du script) : " + e.message);
}

const VIDES = new Set(["input", "br", "img", "hr", "meta", "link", "area", "col", "source", "wbr"]);

function lireArbre(html) {
  const racine = { type: "el", tag: "#racine", attrs: [], enfants: [] };
  const pile = [racine];
  let i = 0;
  const haut = () => pile[pile.length - 1];
  const ligne = (pos) => brut.slice(0, brut.indexOf(html) + pos).split("\n").length;
  const malForme = (pos, quoi) => arreter(`Gabarit mal formé, ligne ${ligne(pos)} de la maquette : ${quoi}.`);
  while (i < html.length) {
    if (html.startsWith("<!--", i)) {
      const f = html.indexOf("-->", i);
      if (f < 0) malForme(i, "commentaire <!-- jamais fermé");
      haut().enfants.push({ type: "commentaire", texte: html.slice(i + 4, f).trim() });
      i = f + 3;
      continue;
    }
    if (html[i] === "<" && html[i + 1] === "/") {
      const f = html.indexOf(">", i);
      if (f < 0) malForme(i, "balise fermante sans « > »");
      const nom = html.slice(i + 2, f).trim();
      if (!pile.some((p, rang) => rang > 0 && p.tag === nom)) malForme(i, `</${nom}> ne ferme aucune balise ouverte`);
      if (haut().tag !== nom) malForme(i, `<${haut().tag}> n'est pas fermée avant </${nom}>`);
      pile.pop();
      i = f + 1;
      continue;
    }
    if (html[i] === "<" && /[a-zA-Z]/.test(html[i + 1] || "")) {
      let j = i + 1;
      while (j < html.length && /[^\s/>]/.test(html[j])) j++;
      const el = { type: "el", tag: html.slice(i + 1, j), attrs: [], enfants: [] };
      let autoFerme = false;
      for (;;) {
        while (/\s/.test(html[j] ?? "")) j++;
        if (j >= html.length) malForme(i, `balise <${el.tag}> jamais fermée par « > »`);
        if (html[j] === ">") { j++; break; }
        if (html[j] === "/" && html[j + 1] === ">") { autoFerme = true; j += 2; break; }
        let k = j;
        while (k < html.length && /[^\s=/>]/.test(html[k])) k++;
        if (k === j) malForme(j, `caractère « ${html[j]} » inattendu dans la balise <${el.tag}>`);
        const nom = html.slice(j, k);
        j = k;
        while (/\s/.test(html[j])) j++;
        let valeur = null;
        if (html[j] === "=") {
          j++;
          while (/\s/.test(html[j])) j++;
          const q = html[j];
          if (q === '"' || q === "'") {
            const f = html.indexOf(q, j + 1);
            if (f < 0) malForme(j, `valeur de l'attribut ${nom} sans guillemet fermant`);
            valeur = html.slice(j + 1, f);
            j = f + 1;
          } else {
            let f = j;
            while (f < html.length && /[^\s>]/.test(html[f])) f++;
            valeur = html.slice(j, f);
            j = f;
          }
        }
        el.attrs.push({ nom, valeur: valeur === null ? null : decoder(valeur) });
      }
      haut().enfants.push(el);
      if (!autoFerme && !VIDES.has(el.tag.toLowerCase())) pile.push(el);
      i = j;
      continue;
    }
    let f = i + 1;
    while (f < html.length && !(html[f] === "<" && /[a-zA-Z/!]/.test(html[f + 1] || ""))) f++;
    haut().enfants.push({ type: "texte", texte: decoder(html.slice(i, f)) });
    i = f;
  }
  if (pile.length > 1) malForme(html.length, `${pile.length - 1} balise(s) jamais fermée(s), dont <${haut().tag}>`);
  return racine;
}

const arbre = lireArbre(gabarit);

/* ------------------------------------------------------------------ *
 * 3. Sections : chaque commentaire « ---- NOM ---- » ouvre un         *
 *    composant qui court jusqu'au commentaire suivant (pour un écran, *
 *    seulement jusqu'à la fin de son premier bloc).                   *
 * ------------------------------------------------------------------ */
const NOMS = {
  "RAIL": ["coquille", "Rail"],
  "CONTENU": ["coquille", "Contenu"],
  "CYCLE DU MOIS": ["ecrans", "EcranCycle"],
  "MA JOURNÉE": ["ecrans", "EcranJournee"],
  "PORTEFEUILLE": ["ecrans", "EcranPortefeuille"],
  "FICHE PROJET": ["ecrans", "EcranFicheProjet"],
  "CHARGE": ["ecrans", "EcranCharge"],
  "RISQUES": ["ecrans", "EcranRisques"],
  "ARBITRAGE": ["ecrans", "EcranArbitrage"],
  "VUE COMEX": ["ecrans", "EcranComex"],
  "IMPORT": ["ecrans", "EcranImport"],
  "STRATÉGIE DSI": ["ecrans", "EcranStrategie"],
  "MATRICE": ["ecrans", "EcranMatrice"],
  "CRA": ["ecrans", "EcranCra"],
  "PARAMÉTRAGE": ["ecrans", "EcranParametrage"],
  "DEMANDES · STAGE-GATE": ["ecrans", "EcranDemandes"],
  "DÉPÔT D'UNE DEMANDE": ["ecrans", "EcranDepot"],
  "MES DEMANDES": ["ecrans", "EcranMesDemandes"],
  "FICHE DE DEMANDE": ["ecrans", "EcranFicheDemande"],
  "FEUILLE DE ROUTE": ["ecrans", "EcranFeuilleDeRoute"],
  "ACCÈS REFUSÉ": ["ecrans", "EcranAccesRefuse"],
  "REGISTRE DES DÉCISIONS": ["ecrans", "EcranRegistreDecisions"],
  "DOSSIER DE DÉCISION": ["ecrans", "EcranDossierDecision"],
  "SCÉNARIOS": ["ecrans", "EcranScenarios"],
  "BUDGET · CAPEX / OPEX": ["ecrans", "EcranBudget"],
  "VALEUR ACQUISE": ["ecrans", "EcranValeurAcquise"],
  "BÉNÉFICES": ["ecrans", "EcranBenefices"],
  "RÉTROSPECTIVE": ["ecrans", "EcranRetrospective"],
  "PREMIER JOUR": ["ecrans", "EcranPremierJour"],
  "EN MOBILITÉ": ["ecrans", "EcranMobilite"],
  "REÇU DE CONFIRMATION": ["coquille", "RecuConfirmation"],
  "TIROIR ALERTES": ["coquille", "TiroirAlertes"],
  "TIROIR JOURNAL": ["coquille", "TiroirJournal"],
  "CHOIX DE CHAPITRE": ["coquille", "ChoixChapitre"],
  "VISITE GUIDÉE": ["coquille", "VisiteGuidee"],
};
const nomAuto = (t) =>
  "Section" + t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").split(/[^A-Za-z0-9]+/).filter(Boolean)
    .map((m) => m[0].toUpperCase() + m.slice(1).toLowerCase()).join("");

const composants = []; // { dossier, nom, titre, noeuds }
const fichiersSections = new Map(); // « dossier/Nom » → titre : deux sections ne doivent pas viser le même fichier
function extraireSections(noeud) {
  if (noeud.type !== "el") return;
  const sortie = [];
  let courant = null;
  for (const n of noeud.enfants) {
    const m = n.type === "commentaire" && n.texte.match(/^[=-]{3,}\s*(.+?)\s*[=-]{3,}$/);
    if (m && /[\p{L}\p{N}]/u.test(m[1])) { // un filet décoratif (« ====== ») n'est pas une section
      const [dossier, nom] = NOMS[m[1]] || ["ecrans", nomAuto(m[1])];
      const cle = dossier + "/" + nom;
      if (fichiersSections.has(cle)) {
        arreter(`Deux sections produiraient le même fichier ${cle}.tsx : « ${fichiersSections.get(cle)} » et « ${m[1]} ». Renommer l'une des deux dans la maquette (ou ajuster NOMS).`);
      }
      fichiersSections.set(cle, m[1]);
      courant = { dossier, nom, titre: m[1], noeuds: [] };
      composants.push(courant);
      sortie.push({ type: "composant", ref: courant });
      continue;
    }
    if (n.type === "commentaire") continue;
    if (!courant) { sortie.push(n); continue; }
    courant.noeuds.push(n);
    // un écran tient en un seul bloc : ce qui le suit (bandeau « et ensuite ? », cale de la visite guidée
    // après le dernier écran) revient au parent. L'affichage est le même, le code est là où on le cherche.
    if (courant.dossier === "ecrans" && !(n.type === "texte" && !n.texte.trim())) courant = null;
  }
  noeud.enfants = sortie;
  for (const n of sortie) if (n.type === "el") extraireSections(n);
  for (const c of composants) if (!c.vu) { c.vu = true; for (const n of c.noeuds) extraireSections(n); }
}
extraireSections(arbre);

/* ------------------------------------------------------------------ *
 * 4. Génération JSX.                                                  *
 * ------------------------------------------------------------------ */
// mots réservés du langage, et noms que le code généré utilise lui-même (une variable de boucle les masquerait)
const RESERVES = new Set(("do in if for new var let try case else enum void with break catch class const super throw while yield delete export import return switch typeof default extends finally package private continue debugger function arguments interface protected implements instanceof static public" +
  " vm liste sx cssDe clavier Fragment React undefined").split(" "));
const POLICES = [
  [/'Montserrat',\s*sans-serif/g, "var(--font-montserrat), sans-serif"],
  [/'IBM Plex Mono',\s*monospace/g, "var(--font-plex-mono), monospace"],
  [/^IBM Plex Mono,\s*monospace$/g, "var(--font-plex-mono), monospace"],
];
const polices = (s) => POLICES.reduce((acc, [re, r]) => acc.replace(re, r), s);

let pseudoN = 0;
const pseudos = new Map(); // "hover|css" -> classe
function classePseudo(pseudo, css) {
  const k = pseudo + "|" + css;
  if (!pseudos.has(k)) pseudos.set(k, "pl-" + pseudo[0] + (pseudoN++).toString(36));
  return pseudos.get(k);
}

/** Traduit un trou {{ … }} en expression JS, selon les variables de boucle en portée. */
function expr(src, portee) {
  const e = src.trim();
  if (/^(true|false|null|undefined)$/.test(e) || /^-?\d+(\.\d+)?$/.test(e)) return e;
  if (/^(['"]).*\1$/.test(e)) return JSON.stringify(e.slice(1, -1));
  if (e[0] === "!") return "!(" + expr(e.slice(1), portee) + ")";
  if (!/^[A-Za-z_$][\w$]*(\.[\w$]+)*$/.test(e)) arreter("Trou non pris en charge : {{ " + e + " }}");
  const [tete, ...suite] = e.split(".");
  let base, sur;
  if (tete === "$index") { base = portee.index; sur = 0; }
  else if (portee.vars.has(tete)) { base = portee.vars.get(tete); sur = 1; }
  else { base = "vm." + tete; sur = tete === "L" ? 99 : 0; }
  return suite.reduce((acc, seg, i) => {
    const num = /^\d+$/.test(seg);
    const sur_ = i < sur;
    if (num) return acc + (sur_ ? "[" + seg + "]" : "?.[" + seg + "]");
    return acc + (sur_ ? "." : "?.") + seg;
  }, base);
}

const morceaux = (s) => s.split(/\{\{([\s\S]+?)\}\}/g); // pairs = texte, impairs = trous
const entier = (s) => s.match(/^\s*\{\{([\s\S]+?)\}\}\s*$/);
const gabaritLitteral = (s, portee) =>
  "`" + morceaux(s).map((p, i) => (i & 1 ? "${" + expr(p, portee) + ' ?? ""}' : p.replace(/[`\\]/g, "\\$&").replace(/\$\{/g, "\\${"))).join("") + "`";

const camel = (s) => s.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
/** Découpe une déclaration CSS sur « ; », sauf entre parenthèses, guillemets ou {{ }}. */
function declarations(src) {
  const out = [];
  let cur = "", prof = 0, guill = null;
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (guill) { if (c === guill && src[i - 1] !== "\\") guill = null; }
    else if (c === '"' || c === "'") guill = c;
    else if (c === "(" || (c === "{" && src[i + 1] === "{")) prof++;
    else if ((c === ")" || (c === "}" && src[i + 1] === "}")) && prof > 0) prof--;
    else if (c === ";" && prof === 0) { out.push(cur); cur = ""; continue; }
    cur += c;
  }
  out.push(cur);
  return out.map((d) => d.trim()).filter(Boolean);
}
function style(src, portee, svgPolice) {
  const decls = declarations(src);
  const dynamique = src.includes("{{");
  if (decls.some((d) => d.indexOf(":") < 0 || d.slice(0, d.indexOf(":")).includes("{{"))) {
    return { code: "cssDe(" + gabaritLitteral(polices(src), portee) + ")", aide: "cssDe" };
  }
  const props = decls.map((d) => {
    const i = d.indexOf(":");
    const p = d.slice(0, i).trim();
    const cle = p.startsWith("--") ? JSON.stringify(p) : /^[a-z][a-zA-Z]*$/.test(camel(p)) ? camel(p) : JSON.stringify(camel(p));
    const v = polices(d.slice(i + 1).trim());
    return cle + ": " + (v.includes("{{") ? gabaritLitteral(v, portee) : JSON.stringify(v));
  });
  if (svgPolice) props.push("fontFamily: " + JSON.stringify(polices(svgPolice)));
  const objet = "{ " + props.join(", ") + " }";
  return dynamique ? { code: "sx(" + objet + ")", aide: "sx" } : { code: objet };
}

const ATTR_SVG = new Set(["stroke-width", "stroke-dasharray", "stroke-linejoin", "stroke-linecap", "text-anchor", "font-size", "font-weight", "fill-opacity", "stroke-opacity", "dominant-baseline"]);
const NOMBRES = new Set(["rows", "cols", "tabIndex", "colSpan", "rowSpan", "maxLength", "minLength", "size", "span"]);
/** Attributs HTML dont React attend un autre nom. */
const ATTR_REACT = {
  class: "className", for: "htmlFor", readonly: "readOnly", autofocus: "autoFocus", maxlength: "maxLength", minlength: "minLength",
  tabindex: "tabIndex", colspan: "colSpan", rowspan: "rowSpan", autocomplete: "autoComplete", spellcheck: "spellCheck",
  contenteditable: "contentEditable", crossorigin: "crossOrigin", novalidate: "noValidate", enterkeyhint: "enterKeyHint",
  inputmode: "inputMode", srcset: "srcSet", accesskey: "accessKey", datetime: "dateTime", formaction: "formAction",
  autoplay: "autoPlay", playsinline: "playsInline", referrerpolicy: "referrerPolicy", "accept-charset": "acceptCharset",
  "http-equiv": "httpEquiv", usemap: "useMap", frameborder: "frameBorder", allowfullscreen: "allowFullScreen",
};
/**
 * Clavier. Une balise qui n'est pas déjà un contrôle natif, qui réagit au clic et qui se présente comme cliquable
 * (curseur dans son style) devient un bouton pour le clavier et les lecteurs d'écran : role="button", tabIndex
 * (0, ou -1 quand le geste est vide), Entrée et Espace font le même clic que la souris (aide « clavier » de
 * outils.ts). Sans curseur main (fonds de fenêtre, enveloppes qui arrêtent le clic, curseur default ou
 * not-allowed), l'élément reste tel quel.
 */
const NATIFS = new Set(["button", "input", "select", "textarea", "summary", "option"]);
const CHAMPS = new Set(["button", "input", "select", "textarea", "summary", "a", "label"]);
/** Le nœud, ou l'un de ses descendants, est un champ ou un lien (un bouton ne doit pas en contenir). */
const contientChamp = (n) => n.type === "el" && (CHAMPS.has(n.tag.toLowerCase()) || n.enfants.some(contientChamp));
/** Éléments cliquables laissés sans clavier : listés à la fin de la conversion. */
const sansClavier = [];
/** Événements DOM (en minuscules) → props React. */
const EVENEMENTS = Object.fromEntries([
  "Click", "DoubleClick", "ContextMenu", "MouseDown", "MouseUp", "MouseEnter", "MouseLeave", "MouseOver", "MouseOut", "MouseMove",
  "PointerDown", "PointerUp", "PointerMove", "PointerEnter", "PointerLeave", "PointerOver", "PointerOut", "PointerCancel",
  "KeyDown", "KeyUp", "KeyPress", "Focus", "Blur", "Change", "Input", "Submit", "Reset", "Invalid", "Select",
  "DragStart", "Drag", "DragEnd", "DragEnter", "DragLeave", "DragOver", "Drop", "Wheel", "Scroll",
  "TouchStart", "TouchMove", "TouchEnd", "TouchCancel", "Copy", "Cut", "Paste", "Load", "Error",
  "AnimationStart", "AnimationEnd", "AnimationIteration", "TransitionEnd",
].map((e) => ["on" + e.toLowerCase(), "on" + e]).concat([["ondblclick", "onDoubleClick"], ["onfocusin", "onFocus"], ["onfocusout", "onBlur"]]));
// Balises qui ne s'écoulent pas dans la ligne. Toutes les autres (span, a, del, cite, svg, tspan,
// balises inconnues…) sont en ligne, comme dans le navigateur : les espaces autour comptent.
const BLOCS = new Set([
  "div", "p", "ul", "ol", "li", "dl", "dt", "dd", "table", "thead", "tbody", "tfoot", "tr", "td", "th", "caption", "colgroup", "col",
  "section", "article", "header", "footer", "nav", "main", "aside", "h1", "h2", "h3", "h4", "h5", "h6", "hgroup", "form", "fieldset",
  "legend", "hr", "pre", "blockquote", "figure", "figcaption", "address", "details", "summary", "dialog", "menu", "search",
  "option", "optgroup", "datalist", "template", "style", "script", "noscript",
  // dans un SVG, seuls tspan et textPath s'écoulent dans une ligne de texte
  "g", "defs", "rect", "path", "circle", "ellipse", "line", "polyline", "polygon", "text", "use", "symbol", "image", "clippath",
  "mask", "pattern", "lineargradient", "radialgradient", "stop", "filter", "marker", "foreignobject", "title", "desc",
]);
/** Display écrit en dur dans le style de l'élément (null s'il est absent ou calculé). */
function displayEcrit(el) {
  const s = (el.attrs.find((a) => a.nom === "style") || {}).valeur || "";
  const m = s.match(/(?:^|;)\s*display\s*:\s*([^;]+)/);
  return m && !m[1].includes("{{") ? m[1].trim() : null;
}
/** Un élément s'écoule-t-il dans la ligne (les espaces autour comptent) ? */
function enLigneEl(el) {
  const d = displayEcrit(el);
  if (d && d !== "contents") return /^inline/.test(d);
  return !BLOCS.has(el.tag.toLowerCase());
}
/** white-space de l'élément : vrai s'il garde les blancs (pre…), sinon ce qu'il hérite. */
function preDe(el, herite) {
  const s = (el.attrs.find((a) => a.nom === "style") || {}).valeur || "";
  const m = s.match(/(?:^|;)\s*white-space\s*:\s*([^;]+)/);
  if (!m || m[1].includes("{{")) return !!herite;
  return /^(pre|pre-wrap|pre-line|break-spaces)\b/.test(m[1].trim());
}

function displayDe(el) {
  const s = (el.attrs.find((a) => a.nom === "style") || {}).valeur || "";
  const m = s.match(/(?:^|;)\s*display\s*:\s*([^;]+)/);
  if (!m) return el.tag === "#racine" ? "flex" : "block";
  return m[1].includes("{{") ? "flex" : m[1].trim(); // inconnu : on suppose flex (cas le plus sûr)
}
const flexOuGrille = (d) => /flex|grid/.test(d);

/** Premier / dernier élément réel d'un nœud (à travers sc-if / sc-for / composants). */
function bordElement(n, fin) {
  if (!n) return null;
  if (n.type === "texte") return n.texte.trim() ? "texte" : null;
  if (n.type === "composant") return "bloc";
  if (n.type !== "el") return null;
  if (n.tag === "sc-if" || n.tag === "sc-for") {
    const ks = n.enfants.filter((k) => k.type !== "commentaire" && !(k.type === "texte" && !k.texte.trim()));
    return bordElement(fin ? ks[ks.length - 1] : ks[0], fin);
  }
  return enLigneEl(n) ? "inline" : "bloc";
}

/** Nœud qui compte pour les espaces voisins (ni commentaire, ni blanc seul). */
const significatif = (k) => k.type !== "commentaire" && !(k.type === "texte" && !k.texte.trim());
const enLigneB = (b) => b === "inline" || b === "texte" || b === "inconnu";

/**
 * bords : pour le contenu d'un sc-if ou d'un sc-for, ce qui touche ses bords de l'extérieur
 * ({ prec, suiv } : "inline", "texte", "bloc" ou "inconnu"). Sans bords, les bords sont ceux du
 * parent : bord d'un bloc (le navigateur efface l'espace), ou d'une balise en ligne (voisin inconnu :
 * on garde l'espace, le navigateur l'effacera lui-même s'il tombe en début ou fin de ligne).
 */
function jsxEnfants(enfants, portee, parentEl, ind, besoins, bords = null) {
  const flex = flexOuGrille(displayDe(parentEl));
  const preWrap = preDe(parentEl, portee.pre);
  const bordParent = parentEl.tag !== "#racine" && enLigneEl(parentEl) ? "inconnu" : "bloc";
  const avant = (idx) => bordElement(enfants.slice(0, idx).reverse().find(significatif), true) ?? (bords ? bords.prec : bordParent);
  const apres = (idx) => bordElement(enfants.slice(idx + 1).find(significatif), false) ?? (bords ? bords.suiv : bordParent);
  const items = []; // un tableau de lignes par enfant rendu
  const lignes = { push: (...l) => items.push(l) };
  enfants.forEach((n, idx) => {
    if (n.type === "commentaire") return;
    if (n.type === "texte") {
      const prec = avant(idx);
      const suiv = apres(idx);
      let t = preWrap ? n.texte : n.texte.replace(/[\t\n\r ]+/g, " ");
      const enLigne = (b) => !flex && enLigneB(b);
      if (!t.trim()) {
        if (preWrap) return;
        if (enLigne(prec) && enLigne(suiv)) lignes.push(ind + '{" "}');
        return;
      }
      if (!enLigne(prec)) t = t.replace(/^ /, "");
      if (!enLigne(suiv)) t = t.replace(/ $/, "");
      const parts = morceaux(t);
      const mele = parts.length > 3 || parts[0].trim() || (parts[2] || "").trim();
      const sortie = parts.map((p, i) => {
        if (i & 1) {
          const e = expr(p, portee);
          return flex && mele ? "<span>{" + e + "}</span>" : "{" + e + "}";
        }
        if (!p) return "";
        // texte brut seulement s'il n'a ni caractère spécial ni blanc à garder (JSX replierait un retour à la ligne)
        return /^[^{}<>&"'\n\r\t]*$/.test(p) && !/^ | $|  /.test(p) ? p : "{" + JSON.stringify(p) + "}";
      }).join("");
      if (sortie) lignes.push(ind + sortie);
      return;
    }
    if (n.type === "composant") {
      besoins.composants.add(n.ref);
      lignes.push(ind + "<" + n.ref.nom + " vm={vm} />");
      return;
    }
    items.push(jsxElement(n, portee, parentEl, ind, besoins, { prec: avant(idx), suiv: apres(idx) }));
  });
  return items;
}

/** Contenu d'un sc-if ou d'un composant : un seul élément tel quel, sinon un fragment. */
function bloc(enfants, portee, parentEl, ind, besoins, bords = null) {
  const items = jsxEnfants(enfants, portee, parentEl, ind + "  ", besoins, bords);
  if (items.length === 1 && /^\s*</.test(items[0][0])) return items[0].map((l) => l.replace(/^ {2}/, ""));
  return [ind + "<>", ...items.flat(), ind + "</>"];
}

function jsxElement(el, portee, parentEl, ind, besoins, bordsExt = null) {
  const attr = (nom) => (el.attrs.find((a) => a.nom === nom) || {}).valeur;
  if (el.tag === "sc-if") {
    const v = attr("value") || "";
    const cond = entier(v) ? expr(entier(v)[1], portee) : JSON.stringify(v);
    const corps = bloc(el.enfants, portee, parentEl, ind + "  ", besoins, bordsExt);
    return [ind + "{" + cond + " ? (", ...corps, ind + ") : null}"];
  }
  if (el.tag === "sc-for") {
    const liste = expr(entier(attr("list") || "{{ undefined }}")[1], portee);
    const as = attr("as") || "item";
    const nomVar = RESERVES.has(as) ? as + "_" : as;
    const idx = "i_" + nomVar;
    const sous = { ...portee, vars: new Map(portee.vars).set(as, nomVar), index: idx };
    besoins.aides.add("liste");
    besoins.fragment = true;
    // d'un tour à l'autre, le début du corps touche la fin du tour précédent (et inversement)
    const ks = el.enfants.filter(significatif);
    const debut = bordElement(ks[0], false), fin = bordElement(ks[ks.length - 1], true);
    const ext = bordsExt || { prec: "inconnu", suiv: "inconnu" };
    const bordsTour = {
      prec: enLigneB(ext.prec) || enLigneB(fin) ? "inconnu" : "bloc",
      suiv: enLigneB(ext.suiv) || enLigneB(debut) ? "inconnu" : "bloc",
    };
    const corps = jsxEnfants(el.enfants, sous, parentEl, ind + "    ", besoins, bordsTour).flat();
    return [
      ind + "{liste(" + liste + ").map((" + nomVar + ", " + idx + ") => (",
      ind + "  <Fragment key={" + idx + "}>",
      ...corps,
      ind + "  </Fragment>",
      ind + "))}",
    ];
  }

  const tag = el.tag;
  const dansSvg = portee.svg || tag === "svg";
  const props = [];
  const classes = [];
  let svgPolice = null;
  for (const { nom, valeur } of el.attrs) {
    if (nom.startsWith("hint-")) continue;
    if (nom.startsWith("style-")) {
      if ((valeur || "").includes("{{")) {
        arreter(`Attribut ${nom} calculé ({{ … }}) sur <${tag}> : une classe CSS ne peut pas dépendre d'une valeur. Le remplacer dans la maquette par un style en ligne calculé.`);
      }
      classes.push(classePseudo(nom.slice(6), valeur));
      continue;
    }
    if (nom === "class") { classes.unshift(valeur); continue; }
    if (nom === "style") continue;
    if (dansSvg && nom === "font-family" && !valeur.includes("{{")) { svgPolice = valeur; continue; }
    let cle = ATTR_REACT[nom.toLowerCase()] ?? nom;
    if (dansSvg && ATTR_SVG.has(nom)) cle = camel(nom);
    if (/^on[a-z]/i.test(cle)) cle = EVENEMENTS[cle.toLowerCase()] ?? "on" + cle[2].toUpperCase() + cle.slice(3);
    if ((tag === "input" || tag === "textarea") && cle === "onInput") cle = "onChange"; // React : onChange = événement input
    if (valeur === null) { props.push(cle.startsWith("data-") || cle.startsWith("aria-") ? cle + '=""' : cle); continue; }
    const e = entier(valeur);
    if (e) {
      let code = expr(e[1], portee);
      if (cle === "value") code += ' ?? ""';
      if (cle === "checked") code += " ?? false";
      props.push(cle + "={" + code + "}");
    } else if (valeur.includes("{{")) {
      props.push(cle + "={" + gabaritLitteral(valeur, portee) + "}");
    } else if (NOMBRES.has(cle) && /^\d+$/.test(valeur)) {
      props.push(cle + "={" + valeur + "}");
    } else {
      props.push(/["\\{}]/.test(valeur) ? cle + "={" + JSON.stringify(valeur) + "}" : cle + '="' + valeur + '"');
    }
  }
  const clic = props.find((p) => p.startsWith("onClick={"));
  const lien = tag === "a" && el.attrs.some((a) => a.nom === "href");
  // déjà prévu par la maquette (rôle, tabulation ou touches) : on n'y touche pas
  if (clic && !NATIFS.has(tag) && !lien && !props.some((p) => /^(role|tabIndex|onKeyDown)=/.test(p))) {
    const gestionnaire = clic.slice("onClick={".length, -1);
    // seul un curseur « pointer » (ou calculé) désigne un élément cliquable : « default » ou « not-allowed » non
    if (dansSvg || !/(^|;)\s*cursor\s*:\s*(pointer|\{\{)/.test(attr("style") || "")) {
      sansClavier.push(`<${tag} onClick={${gestionnaire}}>`); // fond de fenêtre, enveloppe qui arrête le clic, dessin
    } else if (tag === "label" || el.enfants.some(contientChamp)) {
      // role="button" serait faux : un bouton ne contient ni champ ni lien
      console.warn(`! <${tag} onClick={${gestionnaire}}> contient un champ ou un lien : laissé sans rôle de bouton, à revoir dans la maquette.`);
      sansClavier.push(`<${tag} onClick={${gestionnaire}}>`);
    } else {
      // geste vide (case verrouillée, action indisponible) : pas d'arrêt de tabulation, et l'élément se dit désactivé
      const simple = /^[\w$.?]+$/.test(gestionnaire);
      props.push('role="button"', simple ? `tabIndex={${gestionnaire} ? 0 : -1}` : "tabIndex={0}");
      if (simple) props.push(`aria-disabled={${gestionnaire} ? undefined : true}`);
      props.push("onKeyDown={clavier}");
      besoins.aides.add("clavier");
    }
  }
  if (classes.length) {
    const c = classes.join(" ");
    props.unshift(c.includes("{{") ? "className={" + gabaritLitteral(c, portee) + "}" : 'className="' + c + '"');
  }
  const st = attr("style");
  if (st != null || svgPolice) {
    const s = style(st || "", portee, svgPolice);
    if (s.aide) besoins.aides.add(s.aide);
    props.push("style={" + s.code + "}");
  }
  const ouverture = "<" + tag + (props.length ? " " + props.join(" ") : "");
  // bouton natif, prévu par la maquette ou ajouté ci-dessus : ce qu'il contient ne devrait pas devenir un bouton à son tour
  const estBouton = tag.toLowerCase() === "button" || props.includes('role="button"');
  // un bouton dans un bouton : le clavier marche, mais un lecteur d'écran peut ne pas annoncer celui du dedans
  if (estBouton && portee.bouton) {
    console.warn(`! <${tag}${clic ? " " + clic : ""}> est placé dans un autre bouton, ${portee.bouton} : deux boutons imbriqués, à revoir dans la maquette (par exemple, porter le clic de la carte sur son titre plutôt que sur toute la carte).`);
  }
  const bouton = estBouton ? `<${tag}${clic ? " " + clic : ""}>` : portee.bouton;
  const sousPortee = { ...portee, svg: dansSvg, pre: preDe(el, portee.pre), bouton };
  const enfants = jsxEnfants(el.enfants, sousPortee, el, ind + "  ", besoins).flat();
  if (!enfants.length) return [ind + ouverture + " />"];
  if (enfants.length === 1 && ind.length + ouverture.length + enfants[0].trim().length < 150 && !/^\s*</.test(enfants[0]) && !/^\s*\{(liste|.*\? \()/.test(enfants[0])) {
    return [ind + ouverture + ">" + enfants[0].trim() + "</" + tag + ">"];
  }
  return [ind + ouverture + ">", ...enfants, ind + "</" + tag + ">"];
}

function fichierComposant(nom, noeuds, parentEl, dossier, titre) {
  const besoins = { aides: new Set(), composants: new Set(), fragment: false };
  const portee = { vars: new Map(), index: "$index" };
  const corps = bloc(noeuds, portee, parentEl, "    ", besoins);
  const relatif = (c) => (c.dossier === dossier ? "./" : dossier === "." ? "./" + c.dossier + "/" : "../" + c.dossier + "/") + c.nom;
  const imports = [];
  if (besoins.fragment) imports.push('import { Fragment } from "react";');
  const aides = ["type Vals", ...[...besoins.aides].sort()].join(", ");
  imports.push(`import { ${aides} } from "${dossier === "." ? "./" : "../"}outils";`);
  for (const c of [...besoins.composants].sort((a, b) => a.nom.localeCompare(b.nom))) imports.push(`import ${c.nom} from "${relatif(c)}";`);
  return (
    ENTETE(titre ? `section « ${titre} »` : "page entière") +
    "\n" + imports.join("\n") + "\n\n" +
    `export default function ${nom}({ vm }: { vm: Vals }) {\n  return (\n` +
    corps.join("\n") + "\n  );\n}\n"
  );
}

/* Parent DOM réel de chaque section (pour savoir s'il est flex/grille). */
function trouverParents(noeud, parentEl, acc) {
  if (noeud.type === "composant") { acc.set(noeud.ref, parentEl); for (const n of noeud.ref.noeuds) trouverParents(n, parentEl, acc); return acc; }
  if (noeud.type !== "el") return acc;
  const p = noeud.tag === "sc-if" || noeud.tag === "sc-for" || noeud.tag === "#racine" ? parentEl : noeud;
  for (const n of noeud.enfants) trouverParents(n, p, acc);
  return acc;
}
const parents = trouverParents(arbre, arbre, new Map());

// Tout est préparé en mémoire ; rien n'est écrit tant qu'un contrôle peut encore arrêter la conversion.
const aEcrire = new Map(); // chemin relatif à SORTIE → contenu
const preparer = (relatif, contenu) => aEcrire.set(relatif, contenu);

preparer("Coquille.tsx", fichierComposant("Coquille", arbre.enfants, arbre, ".", null));
for (const c of composants) {
  preparer(path.join(c.dossier, c.nom + ".tsx"), fichierComposant(c.nom, c.noeuds, parents.get(c) || arbre, c.dossier, c.titre));
}

/* ------------------------------------------------------------------ *
 * 5. Styles : <helmet> + classes de survol / focus / ::after.         *
 * ------------------------------------------------------------------ */
// même découpage que les styles en ligne (parenthèses et guillemets respectés : « url(data:…;base64,…) »)
const important = (css) =>
  declarations(css).map((d) => (/!\s*important$/i.test(d) ? d : d + " !important")).join("; ");
let css = "/* " + ENTETE("styles").replace(/^\/\/ /gm, "").trim().replace(/\n/g, "\n   ") + " */\n\n";
// La règle « body { … } » de la maquette ne doit pas s'appliquer au <body> du site : on la retire, quelle que soit son écriture
// (fins de ligne Windows, espaces, plusieurs lignes). Si elle n'est plus celle de la v7, on le dit.
const REGLE_BODY = /^body\s*\{([^}]*)\}[ \t]*\r?\n?/m;
let cssMaquette = polices(cssHelmet.trim());
const regleBody = cssMaquette.match(REGLE_BODY);
if (regleBody) {
  if (regleBody[1].replace(/\s+/g, "").replace(/;$/, "").toLowerCase() !== "margin:0;background:#0c0618") {
    console.warn(`Attention : la règle « body { ${regleBody[1].trim()} } » de la maquette a changé ; elle n'est pas reprise (le site gère son propre <body>). Voir si outil.css doit en reprendre une partie.`);
  }
  cssMaquette = cssMaquette.replace(REGLE_BODY, "");
}
css += cssMaquette + "\n\n";
css += "/* Survols, focus et filets (attributs style-hover / style-focus / style-after de la maquette) */\n";
for (const [k, cls] of pseudos) {
  const [pseudo, decl] = [k.slice(0, k.indexOf("|")), k.slice(k.indexOf("|") + 1)];
  const element = pseudo === "before" || pseudo === "after";
  css += `.${cls}${element ? "::" : ":"}${pseudo} { ${element ? polices(decl) : important(polices(decl))} }\n`;
}
preparer("maquette.css", css);

/* ------------------------------------------------------------------ *
 * 6. Script : données d'un côté, logique de l'autre.                  *
 * ------------------------------------------------------------------ */
const sf = ts.createSourceFile("maquette.js", script, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS);
const noms = [];
let classe = null;
for (const st of sf.statements) {
  if (ts.isClassDeclaration(st) && st.name?.text === "Component") { classe = st; continue; }
  if (ts.isClassDeclaration(st) && st.name) noms.push(st.name.text); // classe d'aide : exportée comme une donnée
  if (ts.isVariableStatement(st)) for (const d of st.declarationList.declarations) {
    if (!ts.isIdentifier(d.name)) arreter("Déclaration par décomposition non prise en charge en tête du script (ligne " + (sf.getLineAndCharacterOfPosition(d.getStart()).line + 1) + ") : la réécrire en déclarations simples dans la maquette.");
    noms.push(d.name.text);
  }
  if (ts.isFunctionDeclaration(st) && st.name) noms.push(st.name.text);
}
if (!classe) arreter("Classe Component introuvable dans le script de la maquette");
// Les données deviennent des imports, en lecture seule : la logique ne doit pas les réaffecter.
{
  const exportes = new Set(noms);
  const affectees = new Set();
  const OPS = new Set([ts.SyntaxKind.EqualsToken, ts.SyntaxKind.PlusEqualsToken, ts.SyntaxKind.MinusEqualsToken, ts.SyntaxKind.AsteriskEqualsToken,
    ts.SyntaxKind.SlashEqualsToken, ts.SyntaxKind.PercentEqualsToken, ts.SyntaxKind.BarBarEqualsToken, ts.SyntaxKind.AmpersandAmpersandEqualsToken,
    ts.SyntaxKind.QuestionQuestionEqualsToken, ts.SyntaxKind.BarEqualsToken, ts.SyntaxKind.AmpersandEqualsToken,
    ts.SyntaxKind.CaretEqualsToken, ts.SyntaxKind.AsteriskAsteriskEqualsToken, ts.SyntaxKind.LessThanLessThanEqualsToken,
    ts.SyntaxKind.GreaterThanGreaterThanEqualsToken, ts.SyntaxKind.GreaterThanGreaterThanGreaterThanEqualsToken]);
  /** Noms déclarés par une déclaration (y compris par décomposition). */
  const nomsDe = (nom, acc = []) => {
    if (ts.isIdentifier(nom)) acc.push(nom.text);
    else for (const e of nom.elements) if (!ts.isOmittedExpression(e)) nomsDe(e.name, acc);
    return acc;
  };
  const declare = (liste, nom) => liste.some((d) => nomsDe(d.name).includes(nom));
  const blocLexical = (liste) => (liste.flags & ts.NodeFlags.BlockScoped) !== 0; // let ou const (sinon var)
  /** Ce bloc, cette fonction, ce catch ou cette boucle déclare-t-il « nom » pour lui-même ? */
  const declareIci = (p, nom) => {
    if (ts.isFunctionLike(p) && p.parameters.some((q) => nomsDe(q.name).includes(nom))) return true;
    if (ts.isCatchClause(p) && p.variableDeclaration && nomsDe(p.variableDeclaration.name).includes(nom)) return true;
    if ((ts.isForStatement(p) || ts.isForOfStatement(p) || ts.isForInStatement(p)) && p.initializer && ts.isVariableDeclarationList(p.initializer) &&
      declare(p.initializer.declarations, nom)) return true;
    // let, const, class et function écrits directement dans ce bloc (pas dans un bloc plus profond)
    const lots = ts.isBlock(p) ? [p.statements] : ts.isCaseBlock(p) ? p.clauses.map((c) => c.statements) : [];
    for (const st of lots.flat()) {
      if (ts.isVariableStatement(st) && blocLexical(st.declarationList) && declare(st.declarationList.declarations, nom)) return true;
      if ((ts.isFunctionDeclaration(st) || ts.isClassDeclaration(st)) && st.name?.text === nom) return true;
    }
    if (ts.isFunctionLike(p)) { // var : visible dans toute la fonction, blocs compris (pas dans les fonctions imbriquées)
      let trouve = false;
      const chercher = (n) => {
        if (trouve || (n !== p && ts.isFunctionLike(n))) return;
        if (ts.isVariableDeclarationList(n) && !blocLexical(n) && declare(n.declarations, nom)) { trouve = true; return; }
        ts.forEachChild(n, chercher);
      };
      chercher(p);
      if (trouve) return true;
    }
    return false;
  };
  /** Le nom est-il déclaré dans la logique elle-même, autour de l'endroit où il est modifié (variable locale, paramètre) ? */
  const local = (noeud, nom) => {
    for (let p = noeud.parent; p && p !== classe.parent; p = p.parent) if (declareIci(p, nom)) return true;
    return false;
  };
  /** Note les données du script visées par une affectation (nom seul, décomposition, valeur par défaut). */
  const noter = (cible) => {
    if (ts.isIdentifier(cible)) { if (exportes.has(cible.text) && !local(cible, cible.text)) affectees.add(cible.text); }
    else if (ts.isArrayLiteralExpression(cible)) cible.elements.forEach(noter);
    else if (ts.isObjectLiteralExpression(cible)) cible.properties.forEach((p) => noter(ts.isShorthandPropertyAssignment(p) ? p.name : p.initializer ?? p.expression));
    else if (ts.isSpreadElement(cible) || ts.isParenthesizedExpression(cible)) noter(cible.expression);
    else if (ts.isBinaryExpression(cible) && cible.operatorToken.kind === ts.SyntaxKind.EqualsToken) noter(cible.left); // valeur par défaut
  };
  const visiter = (n) => {
    if (ts.isBinaryExpression(n) && OPS.has(n.operatorToken.kind)) noter(n.left);
    if ((ts.isPrefixUnaryExpression(n) || ts.isPostfixUnaryExpression(n)) &&
      (n.operator === ts.SyntaxKind.PlusPlusToken || n.operator === ts.SyntaxKind.MinusMinusToken)) noter(n.operand);
    if ((ts.isForOfStatement(n) || ts.isForInStatement(n)) && !ts.isVariableDeclarationList(n.initializer)) noter(n.initializer);
    ts.forEachChild(n, visiter);
  };
  visiter(classe);
  if (affectees.size) arreter("La logique réaffecte des données du script (" + [...affectees].join(", ") + ") : impossible une fois en import. Les ranger dans l'état ou dans un objet.");
}
const debutClasse = classe.getFullStart();
const donnees = script.slice(0, debutClasse).trim();
const suiteClasse = script.slice(classe.getEnd()).trim();
if (suiteClasse) arreter("Code inattendu après la classe Component : " + suiteClasse.slice(0, 80));
const coupe = (liste, n) => liste.reduce((acc, x, i) => (i % n ? acc[acc.length - 1].push(x) : acc.push([x]), acc), []);
const listeNoms = coupe(noms, 8).map((l) => "  " + l.join(", ") + ",").join("\n");

// La maquette s'appuyait sur window.React (fourni par son moteur) : on l'importe là où il sert.
const importReact = (code) => (/\bReact\./.test(code) ? 'import * as React from "react";\n' : "");
preparer(
  "moteur/donnees.js",
  ENTETE("données et fonctions") + "/* eslint-disable */\n\n" + importReact(donnees) + (importReact(donnees) ? "\n" : "") +
    donnees + "\n\nexport {\n" + listeNoms + "\n};\n",
);
// l'en-tête de la classe est réécrit d'après l'arbre du script, pas d'après son écriture exacte (espaces, retours à la ligne)
const parente = classe.heritageClauses?.find((h) => h.token === ts.SyntaxKind.ExtendsKeyword)?.types[0]?.expression;
if (!parente || !ts.isIdentifier(parente) || parente.text !== "DCLogic") {
  arreter("La classe Component du script doit hériter de DCLogic (« class Component extends DCLogic { »).");
}
const accolade = classe.members.pos - 1; // l'accolade ouvrante du corps de la classe
if (script[accolade] !== "{") arreter("En-tête de la classe Component illisible : accolade ouvrante introuvable.");
const corpsClasse = "export class Moteur extends LogiqueBase {" + script.slice(accolade + 1, classe.getEnd());
preparer(
  "moteur/moteur.js",
  ENTETE("logique : état, actions, valeurs d'affichage") + "/* eslint-disable */\n\n" + importReact(corpsClasse) +
    'import { LogiqueBase } from "./base";\nimport {\n' + listeNoms + '\n} from "./donnees";\n\n' +
    corpsClasse + "\n",
);
const reglages = Object.fromEntries(Object.entries(dataProps).filter(([k]) => !k.startsWith("$")).map(([k, v]) => [k, v.default]));
preparer(
  "moteur/reglages.json",
  JSON.stringify({ maquette: NOM_MAQUETTE, apercu: dataProps.$preview || null, reglages }, null, 2) + "\n",
);

/* ------------------------------------------------------------------ *
 * 7. Écriture, seulement si tout a réussi.                            *
 * ------------------------------------------------------------------ */
fs.rmSync(path.join(SORTIE, "ecrans"), { recursive: true, force: true });
fs.rmSync(path.join(SORTIE, "coquille"), { recursive: true, force: true });
for (const [relatif, contenu] of aEcrire) {
  fs.mkdirSync(path.dirname(path.join(SORTIE, relatif)), { recursive: true });
  fs.writeFileSync(path.join(SORTIE, relatif), contenu);
}
if (entitesInconnues.size) {
  console.warn(`Attention : entité(s) HTML inconnue(s), laissée(s) telle(s) quelle(s) : ${[...entitesInconnues].join(" ")}. Les ajouter à ENTITES.`);
}
if (sansClavier.length) {
  const fois = new Map();
  for (const s of sansClavier) fois.set(s, (fois.get(s) || 0) + 1);
  const detail = [...fois].map(([s, n]) => (n > 1 ? `${s} x${n}` : s)).join(" ; ");
  console.log(`Clavier : ${sansClavier.length} élément(s) cliquable(s) laissé(s) sans rôle de bouton (sans curseur main : fonds de fenêtre, enveloppes, curseur default ou not-allowed ; ou signalé(s) plus haut) : ${detail}`);
}
console.log(`Maquette « ${NOM_MAQUETTE} » convertie : ${composants.length + 1} composants, ${pseudos.size} classes de survol, ${noms.length} données.`);
