#!/usr/bin/env node
/*
 * Gère les comptes de connexion à l'outil (page /connexion du site).
 *
 *   node outils/compte.mjs <nom>                        crée un compte : identifiant « <nom>-xxxxxxxx »
 *   node outils/compte.mjs <identifiant>               donne un nouveau mot de passe à un compte existant
 *   node outils/compte.mjs --retirer <identifiant>      supprime le compte
 *   node outils/compte.mjs --liste                      nombre de comptes enregistrés
 *
 * Le dépôt est public : seules des empreintes vont dans web/components/connexion/comptes.ts.
 * Le mot de passe est toujours tiré au hasard (16 caractères) : un mot de passe choisi
 * se casserait hors ligne contre l'empreinte publiée, et resterait dans l'historique du terminal.
 * Un nouvel identifiant reçoit aussi un suffixe tiré au hasard : sans lui, on retrouverait en
 * quelques secondes, depuis l'empreinte publiée, un identifiant au nom d'un client.
 * Identifiants : lettres minuscules, chiffres, point, tiret, soulignement (2 à 64 caractères).
 * Les identifiants et mots de passe en clair sont notés dans acces.local.txt, à la racine,
 * fichier ignoré par git : il ne quitte pas cet ordinateur.
 * Après un changement, publier le site pour qu'il prenne effet en ligne.
 */
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const RACINE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const FICHIER = path.join(RACINE, "web/components/connexion/comptes.ts");
const NOTES = path.join(RACINE, "acces.local.txt");
const ITERATIONS = 210000;

const normaliser = (id) => id.trim().toLowerCase();
const MOTIF = /^[a-z0-9][a-z0-9._-]{1,63}$/;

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
const empreinte = (id) => crypto.createHash("sha256").update("pmo-lab:id:" + normaliser(id)).digest("hex");

function lire() {
  if (!fs.existsSync(FICHIER)) return [];
  const m = fs.readFileSync(FICHIER, "utf8").match(/COMPTES: Compte\[\] = (\[[\s\S]*?\]);/);
  return m ? JSON.parse(m[1].replace(/,(\s*\])$/, "$1")) : []; // virgule finale du fichier TS
}

function ecrire(comptes) {
  const lignes = comptes.map((c) => "  " + JSON.stringify(c) + ",").join("\n");
  fs.writeFileSync(
    FICHIER,
    "// Comptes de connexion à l'outil — empreintes seulement, jamais de mot de passe (voir session.ts).\n" +
      "// Fichier tenu par outils/compte.mjs : ne pas modifier à la main.\n\n" +
      "export type Compte = { empreinte: string; sel: string; iterations: number; verif: string };\n\n" +
      "export const COMPTES: Compte[] = [\n" + lignes + (lignes ? "\n" : "") + "];\n",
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

function noter(identifiant, motDePasse) {
  const avant = fs.existsSync(NOTES) ? fs.readFileSync(NOTES, "utf8") : "Accès à l'outil PMO Lab (pmo-laboratory.com/connexion)\nFichier local, ignoré par git : ne pas le partager.\n\n";
  // on compare l'identifiant exact (premier champ) : « acme » ne doit pas effacer la ligne de « acme-pmo »
  const sans = avant.split("\n").filter((l) => l.split(" · ")[0] !== identifiant).join("\n").replace(/\n*$/, "\n");
  const date = new Date().toISOString().slice(0, 10);
  fs.writeFileSync(NOTES, sans + (motDePasse ? `${identifiant} · mot de passe : ${motDePasse} · ${date}\n` : ""));
}

const [a, b] = process.argv.slice(2);
const comptes = lire();

if (!a || (a.startsWith("-") && a !== "--liste" && a !== "--retirer")) {
  if (a) console.error(`Option inconnue : « ${a} ».`);
  console.error("Usage : node outils/compte.mjs <nom> | <identifiant> | --retirer <identifiant> | --liste");
  process.exit(1);
} else if (a === "--liste") {
  console.log(`${comptes.length} compte(s) enregistré(s). Les identifiants en clair sont dans acces.local.txt.`);
} else if (a === "--retirer") {
  const id = identifiantValide(b);
  const e = empreinte(id);
  const reste = comptes.filter((c) => c.empreinte !== e);
  if (reste.length === comptes.length) { console.error("Aucun compte pour cet identifiant."); process.exit(1); }
  ecrire(reste);
  noter(id, null);
  console.log(`Compte « ${id} » retiré.`);
} else {
  if (b) { console.error("Le mot de passe est tiré au hasard : ne pas le passer en argument."); process.exit(1); }
  const motDePasse = motDePasseAleatoire();
  const sel = crypto.randomBytes(16);
  const verif = crypto.pbkdf2Sync(motDePasse, sel, ITERATIONS, 32, "sha256").toString("base64");
  const saisi = identifiantValide(a);
  // compte existant : nouveau mot de passe ; sinon nouveau compte, avec un suffixe tiré au hasard
  const existe = comptes.some((c) => c.empreinte === empreinte(saisi));
  const id = existe ? saisi : identifiantValide(saisi.slice(0, 55) + "-" + suffixeAleatoire());
  const compte = { empreinte: empreinte(id), sel: sel.toString("base64"), iterations: ITERATIONS, verif };
  ecrire(existe ? comptes.map((c) => (c.empreinte === compte.empreinte ? compte : c)) : [...comptes, compte]);
  noter(id, motDePasse);
  console.log(`Compte « ${id} » ${existe ? "mis à jour" : "créé"}. Identifiant et mot de passe notés dans acces.local.txt.`);
}
