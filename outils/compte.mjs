#!/usr/bin/env node
/*
 * Gère les comptes de connexion à l'outil (page /connexion du site).
 *
 *   node outils/compte.mjs <nom>                        crée un compte : identifiant « <nom>-xxxxxxxx »
 *   node outils/compte.mjs <identifiant>               donne un nouveau mot de passe à un compte existant
 *   node outils/compte.mjs --nouveau <nom>              crée un compte même si <nom> ressemble à un identifiant complet
 *   node outils/compte.mjs --retirer <identifiant>      supprime le compte
 *   node outils/compte.mjs --liste                      nombre de comptes enregistrés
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
      Number.isInteger(c.iterations) && (c.version === undefined || Number.isInteger(c.version));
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
    "export type Compte = { empreinte: string; sel: string; iterations: number; verif: string; version?: number };\n\n" +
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

function contenuNotes(identifiant, motDePasse) {
  const avant = fs.existsSync(NOTES) ? fs.readFileSync(NOTES, "utf8") : "Accès à l'outil PMO Lab (pmo-laboratory.com/connexion)\nFichier local, ignoré par git : ne pas le partager.\n\n";
  // on compare l'identifiant exact (premier champ) : « acme » ne doit pas effacer la ligne de « acme-pmo »
  const sans = avant.split(/\r?\n/).filter((l) => l.split(" · ")[0] !== identifiant).join("\n").replace(/\n*$/, "\n");
  const date = new Date().toISOString().slice(0, 10);
  return sans + (motDePasse ? `${identifiant} · mot de passe : ${motDePasse} · ${date}\n` : "");
}

/**
 * Enregistre les notes puis les comptes. Chaque fichier est d'abord écrit à côté, sous un nom
 * provisoire, puis renommé : un arrêt en route ne laisse ni fichier tronqué, ni compte publié
 * dont le mot de passe ne serait noté nulle part. Si le second renommage échoue, les notes
 * reprennent leur contenu d'avant.
 */
function enregistrer(comptes, identifiant, motDePasse) {
  // le nom provisoire finit par « .local.txt » : ignoré par git comme acces.local.txt, même par l'ancien
  // .gitignore d'un dossier principal resté sur une branche plus ancienne
  const provisoire = (f) => path.join(path.dirname(f), "." + path.basename(f) + ".provisoire.local.txt");
  let notesAvant = null;
  let notesRemplacees = false;
  try {
    if (fs.existsSync(NOTES)) notesAvant = fs.readFileSync(NOTES);
    const taches = [[NOTES, contenuNotes(identifiant, motDePasse)], [FICHIER, contenuComptes(comptes)]];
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
const nouveau = args[0] === "--nouveau"; // création voulue, même si le nom ressemble à un identifiant complet
if (nouveau) args.shift();
const [a, b] = args;

if (!a || (a.startsWith("-") && !(nouveau ? [] : ["--liste", "--retirer"]).includes(a))) {
  if (a) console.error(`Option inconnue : « ${a} ».`);
  console.error("Usage : node outils/compte.mjs <nom> | <identifiant> | --nouveau <nom> | --retirer <identifiant> | --liste");
  process.exit(1);
}
const comptes = lire();

if (a === "--liste") {
  console.log(`${comptes.length} compte(s) enregistré(s). Les identifiants en clair sont dans ${NOTES}.`);
} else if (a === "--retirer") {
  const id = identifiantValide(b);
  const compte = trouver(comptes, id);
  if (!compte) { console.error("Aucun compte pour cet identifiant."); process.exit(1); }
  enregistrer(comptes.filter((c) => c !== compte), id, null);
  console.log(`Compte « ${id} » retiré.`);
  rappelCopieDeTravail();
} else {
  if (b) { console.error("Le mot de passe est tiré au hasard : ne pas le passer en argument."); process.exit(1); }
  const saisi = identifiantValide(a);
  // compte existant : nouveau mot de passe ; sinon nouveau compte, avec un suffixe tiré au hasard
  const existant = nouveau ? undefined : trouver(comptes, saisi);
  if (!existant && !nouveau && SUFFIXE.test(saisi)) {
    // un nom qui a la forme d'un identifiant complet mais n'existe pas : sans doute une faute de frappe
    console.error(
      `Aucun compte « ${saisi} ». Pour changer un mot de passe, recopier l'identifiant exact noté dans acces.local.txt.\n` +
        `Pour créer un compte qui porte vraiment ce nom : node outils/compte.mjs --nouveau ${saisi}`,
    );
    process.exit(1);
  }
  let id = saisi;
  if (!existant) do id = identifiantValide(saisi.slice(0, 55) + "-" + suffixeAleatoire()); while (trouver(comptes, id));
  const motDePasse = motDePasseAleatoire();
  const sel = crypto.randomBytes(16);
  const preuve = crypto.pbkdf2Sync(motDePasse, sel, ITERATIONS, 32, "sha256").toString("base64");
  const compte = { empreinte: empreinteLente(id), sel: sel.toString("base64"), iterations: ITERATIONS, verif: sceller(preuve), version: 2 };
  enregistrer(existant ? comptes.map((c) => (c === existant ? compte : c)) : [...comptes, compte], id, motDePasse);
  console.log(`Compte « ${id} » ${existant ? "mis à jour" : "créé"}. Identifiant et mot de passe notés dans ${NOTES}.`);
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
