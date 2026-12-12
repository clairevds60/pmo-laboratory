#!/usr/bin/env node
/*
 * Gère les comptes de connexion à l'outil (page /connexion du site).
 *
 *   node outils/compte.mjs <nom>                        crée un compte : identifiant « <nom>-xxxxxxxx »
 *   node outils/compte.mjs <identifiant>               donne un nouveau mot de passe à un compte existant
 *   node outils/compte.mjs --nouveau <nom>              crée un compte même si <nom> ressemble à un identifiant complet
 *   node outils/compte.mjs --demo <nom>                 crée un accès de démonstration (voir plus bas)
 *   node outils/compte.mjs --demo <identifiant>         rouvre un accès de démonstration : même mot de passe, nouvelle date
 *   node outils/compte.mjs --retirer <identifiant>      supprime le compte
 *   node outils/compte.mjs --liste                      nombre de comptes enregistrés
 *
 * Accès de démonstration : il s'ouvre jusqu'à une date butoir (« limite », ce jour compris), fixée à sa création.
 * Il dure JOURS_DEMO jours (web/components/connexion/demo.ts), le jour de la création compris, jamais plus :
 * créé le 12, il s'ouvre jusqu'au 25 au soir pour 14 jours. Les jours se comptent donc à partir de la création,
 * pas de la première connexion : le site n'a pas de serveur, un navigateur ne peut pas savoir quand la personne
 * s'est connectée ailleurs, et seule une date publiée vaut dans tous les navigateurs. Créer l'accès le jour où
 * on le donne, de préférence le matin, et publier aussitôt. Rouvrir un accès repart d'aujourd'hui, avec le
 * même mot de passe.
 * Un compte sans « demo » est permanent. Un compte permanent ne devient jamais un accès de démonstration,
 * et l'inverse non plus : retirer le compte, puis en créer un autre.
 *
 * Le dépôt est public : seules des empreintes vont dans web/components/connexion/comptes.ts.
 * Le mot de passe est toujours tiré au hasard (16 caractères) : un mot de passe choisi
 * se casserait hors ligne contre l'empreinte publiée, et resterait dans l'historique du terminal.
 * Un nouvel identifiant reçoit aussi un suffixe tiré au hasard (environ 40 bits) : sans lui,
 * on retrouverait vite, depuis l'empreinte publiée, un identifiant au nom d'un client (en quelques
 * secondes avec l'ancien format, en SHA-256). L'empreinte de l'identifiant se calcule avec PBKDF2 (lent), ce qui rend la recherche
 * très longue sans la rendre impossible : ne jamais mettre le nom d'un client dans <nom>.
 * Identifiants : lettres minuscules, chiffres, point, tiret, soulignement (2 à 64 caractères).
 *
 * Deux formats de compte (voir session.ts) : « version 2 » (écrit par ce script) et l'ancien
 * format, sans « version », que le site accepte encore. Un compte ancien passe en version 2
 * quand on lui donne un nouveau mot de passe ; c'est la seule façon de fermer sa faille
 * (son empreinte publiée suffisait à fabriquer une session).
 *
 * Les identifiants et mots de passe en clair sont notés dans acces.local.txt, à la racine du
 * DOSSIER PRINCIPAL du dépôt (même quand le script tourne dans une copie de travail
 * « git worktree », effacée en fin de session), fichier ignoré par git : il ne quitte pas
 * cet ordinateur.
 * Après un changement, publier le site pour qu'il prenne effet en ligne. Un nouveau mot de passe
 * remplace tout de suite l'ancien dans les notes, alors que le site en ligne ne reconnaît que
 * l'ancien jusqu'à la publication : le renouveler juste avant de publier.
 */
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const RACINE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const FICHIER = path.join(RACINE, "web/components/connexion/comptes.ts");

/**
 * Dossier principal du dépôt. Dans une copie de travail (git worktree), acces.local.txt
 * n'existerait que dans la copie, et s'effacerait avec elle : on remonte au dossier qui
 * porte le « .git » commun à toutes les copies.
 */
function dossierPrincipal() {
  try {
    // chemin relatif (« .git ») dans le dossier principal, absolu dans une copie de travail
    const commun = execFileSync("git", ["rev-parse", "--git-common-dir"], {
      cwd: RACINE,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    const dossierGit = path.resolve(RACINE, commun);
    if (path.basename(dossierGit) === ".git") return path.dirname(dossierGit);
  } catch {
    // pas de git, ou pas un dépôt : on reste à côté du script
  }
  return RACINE;
}
const PRINCIPAL = dossierPrincipal();
const NOTES = path.join(PRINCIPAL, "acces.local.txt");
const ITERATIONS = 210000;
const FICHIER_DEMO = path.join(RACINE, "web/components/connexion/demo.ts");

/** Durée d'un accès de démonstration, lue dans le site : les pages et les comptes disent ainsi la même chose. */
function joursDemo() {
  const m = fs.existsSync(FICHIER_DEMO) ? fs.readFileSync(FICHIER_DEMO, "utf8").match(/^export const JOURS_DEMO = (\d+);/m) : null;
  const jours = m ? Number(m[1]) : NaN;
  if (!Number.isInteger(jours) || jours < 1 || jours > 366) {
    console.error("Durée de l'accès de démonstration illisible dans web/components/connexion/demo.ts (attendu : une ligne « export const JOURS_DEMO = 14; ») : rien n'a été modifié.");
    process.exit(1);
  }
  return jours;
}

/** Le jour « AAAA-MM-JJ » dans n jours, à l'heure de ce poste. */
function dansJours(n, depuis = new Date()) {
  const d = new Date(depuis.getFullYear(), depuis.getMonth(), depuis.getDate() + n);
  const deux = (x) => String(x).padStart(2, "0");
  return `${d.getFullYear()}-${deux(d.getMonth() + 1)}-${deux(d.getDate())}`;
}
/** Vrai si « demo » a la forme attendue par session.ts : une date butoir « AAAA-MM-JJ » qui existe. */
function demoValide(d) {
  if (!d || typeof d !== "object" || typeof d.limite !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(d.limite)) return false;
  const [annee, mois, jour] = d.limite.split("-").map(Number);
  return dansJours(0, new Date(annee, mois - 1, jour)) === d.limite;
}
/** Une période neuve : aujourd'hui est le premier jour, la date butoir (comprise) le dernier. Jamais plus que la durée. */
function nouvelleDemo() {
  const jours = joursDemo();
  return { jours, demo: { limite: dansJours(jours - 1) } };
}
/** Ce que les notes disent d'un accès de démonstration, pour pouvoir l'annoncer à la personne. */
const mentionDemo = (demo) => `démonstration : ouvert jusqu'au ${demo.limite} inclus`;

const normaliser = (id) => id.trim().toLowerCase();
const MOTIF = /^[a-z0-9][a-z0-9._-]{1,63}$/;
/** Fin d'un identifiant complet : le tiret et les 8 caractères tirés par suffixeAleatoire. */
const SUFFIXE = /-[a-hjkmnp-z2-9]{8}$/;

/** L'identifiant normalisé, ou arrêt si sa forme n'est pas admise. */
function identifiantValide(id) {
  const n = normaliser(id || "");
  if (!MOTIF.test(n)) {
    console.error(`Identifiant refusé : « ${n} ». Lettres minuscules, chiffres, point, tiret ou soulignement, 2 à 64 caractères.`);
    process.exit(1);
  }
  return n;
}

/** 8 caractères sans ambiguïté de lecture (environ 40 bits). */
function suffixeAleatoire() {
  const alphabet = "abcdefghjkmnpqrstuvwxyz23456789";
  let s = "";
  for (let i = 0; i < 8; i++) s += alphabet[crypto.randomInt(alphabet.length)];
  return s;
}

/** Ancien format (sans « version ») : SHA-256 de l'identifiant. Ne sert plus qu'à retrouver un ancien compte. */
const empreinteAncienne = (id) => crypto.createHash("sha256").update("pmo-lab:id:" + normaliser(id)).digest("hex");
/** Version 2 : PBKDF2 de l'identifiant, lent à deviner. Même calcul que empreinteLente() de session.ts. */
const empreinteLente = (id) => crypto.pbkdf2Sync(normaliser(id), "pmo-lab:id", ITERATIONS, 32, "sha256").toString("hex");
/** Version 2 : ce que le site publie du mot de passe. La « preuve » (sortie de PBKDF2) n'est jamais écrite nulle part. */
const sceller = (preuve) => crypto.createHash("sha256").update("pmo-lab:verif:" + preuve).digest("hex");

/** Le compte déjà enregistré pour cet identifiant, quel que soit son format. */
function trouver(comptes, id) {
  const ancienne = empreinteAncienne(id);
  const lente = comptes.some((c) => c.version === 2) ? empreinteLente(id) : null;
  return comptes.find((c) => (c.version === 2 ? c.empreinte === lente : c.empreinte === ancienne));
}

function lire() {
  if (!fs.existsSync(FICHIER)) return [];
  try {
    const m = fs.readFileSync(FICHIER, "utf8").match(/COMPTES: Compte\[\] = (\[[\s\S]*?\]);/);
    const comptes = JSON.parse(m[1].replace(/,(\s*\])$/, "$1")); // virgule finale du fichier TS
    const complet = (c) =>
      c && typeof c.empreinte === "string" && typeof c.sel === "string" && typeof c.verif === "string" &&
      Number.isInteger(c.iterations) && (c.version === undefined || Number.isInteger(c.version)) &&
      (c.demo === undefined || demoValide(c.demo));
    if (!Array.isArray(comptes) || !comptes.every(complet)) throw new Error("forme inattendue");
    return comptes;
  } catch {
    // surtout ne pas repartir d'une liste vide : la prochaine écriture effacerait tous les comptes
    console.error(
      "web/components/connexion/comptes.ts est illisible (fichier abîmé, ou conflit de fusion) : rien n'a été modifié.\n" +
        "Le rétablir d'abord, par exemple avec « git checkout -- web/components/connexion/comptes.ts » (annule les changements non enregistrés de ce fichier).",
    );
    process.exit(1);
  }
}

function contenuComptes(comptes) {
  const lignes = comptes.map((c) => "  " + JSON.stringify(c) + ",").join("\n");
  return (
    "// Comptes de connexion à l'outil — empreintes seulement, jamais de mot de passe (voir session.ts).\n" +
    "// Fichier tenu par outils/compte.mjs : ne pas modifier à la main.\n\n" +
    "// « demo » : accès de démonstration, qui ne s'ouvre plus après « limite » (AAAA-MM-JJ, ce jour compris).\n" +
    "export type Compte = { empreinte: string; sel: string; iterations: number; verif: string; version?: number; demo?: { limite: string } };\n\n" +
    "export const COMPTES: Compte[] = [\n" + lignes + (lignes ? "\n" : "") + "];\n"
  );
}

function motDePasseAleatoire() {
  const alphabet = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const groupes = [];
  for (let g = 0; g < 4; g++) {
    let s = "";
    for (let i = 0; i < 4; i++) s += alphabet[crypto.randomInt(alphabet.length)];
    groupes.push(s);
  }
  return groupes.join("-");
}

/** Pour contenuNotes : l'accès de démonstration est rouvert, sa ligne garde le mot de passe déjà noté. */
const GARDER = Symbol("mot de passe inchangé");

/**
 * Les notes après le changement. « motDePasse » : le nouveau mot de passe, null si le compte est retiré,
 * ou GARDER. « demo » : la date butoir à noter au bout de la ligne, pour un accès de démonstration.
 */
function contenuNotes(identifiant, motDePasse, demo) {
  const avant = fs.existsSync(NOTES) ? fs.readFileSync(NOTES, "utf8") : "Accès à l'outil PMO Lab (pmo-laboratory.com/connexion)\nFichier local, ignoré par git : ne pas le partager.\n\n";
  // on compare l'identifiant exact (premier champ) : « acme » ne doit pas effacer la ligne de « acme-pmo »
  const lignes = avant.split(/\r?\n/);
  const sans = lignes.filter((l) => l.split(" · ")[0] !== identifiant).join("\n").replace(/\n*$/, "\n");
  const date = dansJours(0); // à l'heure de ce poste, comme la date butoir
  const fin = demo ? " · " + mentionDemo(demo) : "";
  if (motDePasse === GARDER) {
    // la dernière ligne de ce compte, sans son ancienne date butoir (ce qui aurait été noté à la main après reste)
    const ancienne = lignes.filter((l) => l.split(" · ")[0] === identifiant).at(-1);
    const debut = ancienne ? ancienne.replace(/ · démonstration : ouvert jusqu'au \d{4}-\d{2}-\d{2} inclus/g, "") : `${identifiant} · mot de passe : inchangé (non retrouvé dans ces notes) · ${date}`;
    return sans + debut + fin + "\n";
  }
  return sans + (motDePasse ? `${identifiant} · mot de passe : ${motDePasse} · ${date}${fin}\n` : "");
}

/**
 * Enregistre les notes puis les comptes. Chaque fichier est d'abord écrit à côté, sous un nom
 * provisoire, puis renommé : un arrêt en route ne laisse ni fichier tronqué, ni compte publié
 * dont le mot de passe ne serait noté nulle part. Si le second renommage échoue, les notes
 * reprennent leur contenu d'avant.
 */
function enregistrer(comptes, identifiant, motDePasse, demo) {
  // le nom provisoire finit par « .local.txt » : ignoré par git comme acces.local.txt, même par l'ancien
  // .gitignore d'un dossier principal resté sur une branche plus ancienne
  const provisoire = (f) => path.join(path.dirname(f), "." + path.basename(f) + ".provisoire.local.txt");
  let notesAvant = null;
  let notesRemplacees = false;
  try {
    if (fs.existsSync(NOTES)) notesAvant = fs.readFileSync(NOTES);
    const taches = [[NOTES, contenuNotes(identifiant, motDePasse, demo)], [FICHIER, contenuComptes(comptes)]];
    for (const [f, contenu] of taches) fs.writeFileSync(provisoire(f), contenu);
    for (const [f] of taches) {
      fs.renameSync(provisoire(f), f);
      if (f === NOTES) notesRemplacees = true;
    }
  } catch (e) {
    for (const f of [NOTES, FICHIER]) {
      try {
        fs.rmSync(provisoire(f), { force: true });
      } catch {
        // un fichier provisoire resté en place est sans effet (ignoré par git) : le rétablissement des notes continue
      }
    }
    let retablies = true;
    if (notesRemplacees) {
      try {
        if (notesAvant) fs.writeFileSync(NOTES, notesAvant);
        else fs.rmSync(NOTES, { force: true });
      } catch {
        retablies = false;
        console.error(`Attention : ${NOTES} a été modifié et n'a pas pu être rétabli.`);
      }
    }
    console.error(
      `Enregistrement impossible (${e.code ?? e.message}) : ${e.path ?? ""}\n` +
        (retablies ? "Rien n'a été modifié. " : "comptes.ts n'a pas été modifié, mais acces.local.txt l'a été (voir plus haut). ") +
        "Fermer acces.local.txt et comptes.ts s'ils sont ouverts dans un autre programme, puis relancer la commande.",
    );
    process.exit(1);
  }
}

/** Copie de travail : les notes (dossier principal) changent tout de suite, comptes.ts seulement dans la copie. */
function rappelCopieDeTravail() {
  if (path.relative(PRINCIPAL, RACINE) === "") return;
  console.log(
    `Copie de travail : comptes.ts n'est modifié que dans ${RACINE}. Le changement ne vaudra en ligne qu'après ` +
      "fusion et publication de cette branche. Si elle est abandonnée, relancer la même commande depuis le dossier principal.",
  );
}

const args = process.argv.slice(2);
// « --nouveau » : création voulue, même si le nom ressemble à un identifiant complet ; « --demo » : accès de démonstration
const modes = new Set();
while (["--nouveau", "--demo"].includes(args[0])) modes.add(args.shift());
const nouveau = modes.has("--nouveau");
const demo = modes.has("--demo");
const [a, b] = args;

const SEULES = ["--liste", "--retirer"];
if (!a || (a.startsWith("-") && (modes.size || !SEULES.includes(a)))) {
  if (a && modes.size && SEULES.includes(a)) console.error(`« ${a} » s'emploie seul, sans ${[...modes].join(" ni ")}.`);
  else if (a) console.error(`Option inconnue : « ${a} ».`);
  console.error("Usage : node outils/compte.mjs <nom> | <identifiant> | --nouveau <nom> | --demo <nom> | --demo <identifiant> | --retirer <identifiant> | --liste");
  process.exit(1);
}
const comptes = lire();

if (a === "--liste") {
  const demos = comptes.filter((c) => c.demo);
  const fermes = demos.filter((c) => c.demo.limite < dansJours(0)).length;
  const detail = demos.length
    ? `, dont ${demos.length} accès de démonstration (${fermes} fermé(s)${fermes ? " : leur date est dans les notes ; une fois retiré avec --retirer, un accès n'est plus reconnu par la page de connexion, qui ne propose alors plus d'effacer les saisies" : ""})`
    : "";
  console.log(`${comptes.length} compte(s) enregistré(s)${detail}. Les identifiants en clair sont dans ${NOTES}.`);
} else if (a === "--retirer") {
  const id = identifiantValide(b);
  const compte = trouver(comptes, id);
  if (!compte) { console.error("Aucun compte pour cet identifiant."); process.exit(1); }
  enregistrer(comptes.filter((c) => c !== compte), id, null);
  console.log(`Compte « ${id} » retiré.`);
  rappelCopieDeTravail();
} else {
  if (b) {
    // on ne répète jamais « b » tel quel : ce pourrait être un mot de passe. La commande proposée reprend
    // toutes les options de la ligne : « --demo essai --nouveau » ne doit pas mener à un compte permanent.
    const voulues = ["--demo", "--nouveau"].filter((o) => modes.has(o) || args.slice(1).includes(o)).join(" ");
    if (["--demo", "--nouveau"].includes(b)) console.error(`Option mal placée : « ${b} » s'écrit avant le nom (node outils/compte.mjs ${voulues} <nom>).`);
    else if (b === "--retirer") console.error("Option mal placée : « --retirer » s'écrit avant l'identifiant (node outils/compte.mjs --retirer <identifiant>).");
    else if (b === "--liste") console.error("« --liste » s'emploie seul.");
    else console.error("Le mot de passe est tiré au hasard : ne pas le passer en argument.");
    process.exit(1);
  }
  const saisi = identifiantValide(a);
  // compte existant : nouveau mot de passe ; sinon nouveau compte, avec un suffixe tiré au hasard
  const existant = nouveau ? undefined : trouver(comptes, saisi);
  if (!existant && !nouveau && SUFFIXE.test(saisi)) {
    // un nom qui a la forme d'un identifiant complet mais n'existe pas : sans doute une faute de frappe
    console.error(
      `Aucun compte « ${saisi} ». Pour changer un mot de passe ou rouvrir un accès, recopier l'identifiant exact noté dans acces.local.txt.\n` +
        `Pour créer un compte qui porte vraiment ce nom : node outils/compte.mjs ${demo ? "--demo " : ""}--nouveau ${saisi}`,
    );
    process.exit(1);
  }
  if (demo && existant) {
    // rouvrir un accès de démonstration : mêmes identifiant et mot de passe, la durée repart d'aujourd'hui
    if (!existant.demo) {
      console.error(
        `Le compte « ${saisi} » est permanent : il ne devient pas un accès de démonstration. Rien n'a été modifié.\n` +
          "Pour un accès de démonstration, en créer un : node outils/compte.mjs --demo <nom>",
      );
      process.exit(1);
    }
    const periode = nouvelleDemo();
    enregistrer(comptes.map((c) => (c === existant ? { ...existant, demo: periode.demo } : c)), saisi, GARDER, periode.demo);
    console.log(
      `Accès de démonstration « ${saisi} » rouvert, avec le même mot de passe : ouvert jusqu'au ${periode.demo.limite} inclus ` +
        `(${periode.jours} jours, aujourd'hui compris). Noté dans ${NOTES}.`,
    );
    console.log("À publier aujourd'hui : en ligne, l'accès reste fermé (ou à son ancienne date) jusqu'à la publication.");
    rappelCopieDeTravail();
    process.exit(0);
  }
  let id = saisi;
  if (!existant) do id = identifiantValide(saisi.slice(0, 55) + "-" + suffixeAleatoire()); while (trouver(comptes, id));
  const motDePasse = motDePasseAleatoire();
  const sel = crypto.randomBytes(16);
  const preuve = crypto.pbkdf2Sync(motDePasse, sel, ITERATIONS, 32, "sha256").toString("base64");
  // un nouveau mot de passe ne change pas la nature du compte : un accès de démonstration garde sa date butoir
  const periode = !existant && demo ? nouvelleDemo() : null;
  const butoir = existant ? existant.demo : periode?.demo;
  const compte = {
    empreinte: empreinteLente(id), sel: sel.toString("base64"), iterations: ITERATIONS, verif: sceller(preuve), version: 2,
    ...(butoir ? { demo: butoir } : {}),
  };
  enregistrer(existant ? comptes.map((c) => (c === existant ? compte : c)) : [...comptes, compte], id, motDePasse, butoir);
  console.log(`${butoir ? "Accès de démonstration" : "Compte"} « ${id} » ${existant ? "mis à jour" : "créé"}. Identifiant et mot de passe notés dans ${NOTES}.`);
  if (periode) {
    console.log(
      `Il est ouvert jusqu'au ${butoir.limite} inclus : ${periode.jours} jours, aujourd'hui compris (et non à partir de la première connexion). ` +
        "À publier aujourd'hui, avant de donner l'accès : il ne fonctionne en ligne qu'une fois le site publié.",
    );
  } else if (butoir && butoir.limite < dansJours(0)) {
    console.log(`Attention : cet accès est fermé (son dernier jour était le ${butoir.limite}) : ce nouveau mot de passe n'ouvre rien. Pour le rouvrir : node outils/compte.mjs --demo ${id}`);
  } else if (butoir) {
    console.log(`Sa date ne change pas : ouvert jusqu'au ${butoir.limite} inclus. Pour la repousser : node outils/compte.mjs --demo ${id}`);
  }
  if (existant) {
    console.log(
      "Attention : jusqu'à la publication, le site en ligne ne reconnaît que l'ancien mot de passe, qui n'est plus noté. " +
        "Publier sans tarder ; la prochaine fois, lancer cette commande juste avant de publier.",
    );
  }
  if (existant && existant.version !== 2 && !SUFFIXE.test(id)) {
    console.log("Attention : cet identifiant n'a pas de suffixe tiré au hasard, donc il se devine. Pour un identifiant sûr, retirer ce compte (--retirer) puis en créer un nouveau.");
  }
  rappelCopieDeTravail();
}
