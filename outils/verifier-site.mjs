/*
 * Contrôle le site construit (web/out) avant de le publier :
 *
 *     npm --prefix web run build
 *     node outils/verifier-site.mjs
 *
 * Arrête avec une erreur sur ce qu'un visiteur ou un moteur de recherche verrait
 * cassé : lien ou ancre interne sans destination, page sans titre, description,
 * titre principal ou adresse officielle, image sans texte, fichier privé publié.
 * Une mention « à compléter » n'est qu'un avertissement.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SORTIE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../web/out");
const SITE = "https://pmo-laboratory.com";
/** Pages sans contenu public : leurs liens sont contrôlés, pas leur référencement. */
const HORS_REFERENCEMENT = new Set(["404.html", "_not-found.html", "app.html", "connexion.html"]);

if (!fs.existsSync(SORTIE)) {
  console.error("Le dossier web/out n'existe pas : lancez d'abord « npm --prefix web run build ».");
  process.exit(1);
}

const erreurs = [];
const avertissements = [];
const fichiers = fs.readdirSync(SORTIE, { recursive: true }).map((f) => String(f).replaceAll("\\", "/"));
const pages = fichiers.filter((f) => f.endsWith(".html"));
const html = new Map(pages.map((f) => [f, fs.readFileSync(path.join(SORTIE, f), "utf8")]));

const compter = (texte, motif) => (texte.match(motif) ?? []).length;
const estFichier = (f) => fs.existsSync(path.join(SORTIE, f)) && fs.statSync(path.join(SORTIE, f)).isFile();

/** Fichier servi par GitHub Pages pour une adresse du site, ou null. */
function destination(adresse) {
  const p = decodeURIComponent(adresse).replace(/^\//, "");
  if (p === "") return "index.html";
  return [p, `${p}.html`, `${p}/index.html`].find(estFichier) ?? null;
}

for (const [page, source] of html) {
  // le code embarqué par Next n'est pas du contenu
  const corps = source.replace(/<script\b[\s\S]*?<\/script>/g, "");

  for (const [, href] of corps.matchAll(/<a\b[^>]*?\shref="([^"]*)"/g)) {
    const lien = href.startsWith(SITE + "/") ? href.slice(SITE.length) : href;
    if (!/^[/#]/.test(lien)) continue; // autre site, mailto…
    const [adresse, ancre] = lien.replace(/&amp;/g, "&").split("#");
    const cible = adresse ? destination(adresse.split("?")[0]) : page;
    if (!cible) erreurs.push(`${page} : lien sans destination, ${lien}`);
    else if (ancre && !html.get(cible)?.includes(`id="${ancre}"`)) erreurs.push(`${page} : ancre introuvable, ${lien}`);
  }

  for (const [image] of corps.matchAll(/<img\b[^>]*>/g)) {
    if (!/\salt="/.test(image)) erreurs.push(`${page} : image sans texte de remplacement, ${image.slice(0, 90)}`);
  }

  // feuilles de style, scripts et image de partage que la page appelle
  const appeles = [
    ...source.matchAll(/(?:src|href)="(\/_next\/[^"?]+)/g),
    ...source.matchAll(/content="https:\/\/pmo-laboratory\.com(\/[^"?]+\.(?:jpe?g|png))/g),
  ];
  for (const f of new Set(appeles.map((m) => m[1]))) {
    if (!destination(f)) erreurs.push(`${page} : fichier appelé mais absent, ${f}`);
  }

  if (corps.includes("à compléter")) avertissements.push(`${page} : il reste une mention « à compléter »`);
  if (HORS_REFERENCEMENT.has(page)) continue;

  const h1 = compter(corps, /<h1\b/g);
  if (h1 !== 1) erreurs.push(`${page} : ${h1} titre principal (h1), il en faut un seul`);
  if (!/<title>[^<]+<\/title>/.test(source)) erreurs.push(`${page} : pas de titre`);
  if (!/<meta name="description" content="[^"]+"/.test(source)) erreurs.push(`${page} : pas de description`);
  if (!corps.includes('id="contenu"')) erreurs.push(`${page} : pas de zone principale (id="contenu")`);
  if (/<meta name="robots" content="[^"]*noindex/.test(source)) erreurs.push(`${page} : noindex, la page sortirait des moteurs de recherche`);

  const attendu = SITE + (page === "index.html" ? "" : "/" + page.replace(/\.html$/, ""));
  const officielle = source.match(/<link rel="canonical" href="([^"]+)"/)?.[1]?.replace(/\/$/, "");
  if (officielle !== attendu) erreurs.push(`${page} : adresse officielle ${officielle ?? "absente"}, attendu ${attendu}`);
}

for (const page of ["connexion.html", "app.html"]) {
  if (!/<meta name="robots" content="noindex/.test(html.get(page) ?? "")) erreurs.push(`${page} : doit rester en noindex`);
}

const robots = estFichier("robots.txt") ? fs.readFileSync(path.join(SORTIE, "robots.txt"), "utf8") : "";
if (!robots) erreurs.push("robots.txt absent");
if (/^Disallow:\s*\/\s*$/im.test(robots)) erreurs.push("robots.txt : « Disallow: / » fermerait tout le site aux moteurs de recherche");

const plan = fs.existsSync(path.join(SORTIE, "sitemap.xml")) ? fs.readFileSync(path.join(SORTIE, "sitemap.xml"), "utf8") : "";
if (!plan) erreurs.push("sitemap.xml absent");
for (const [, adresse] of plan.matchAll(/<loc>([^<]+)<\/loc>/g)) {
  if (!destination(new URL(adresse).pathname)) erreurs.push(`sitemap.xml : page inexistante, ${adresse}`);
}
for (const page of pages) {
  if (HORS_REFERENCEMENT.has(page)) continue;
  const adresse = `${SITE}/${page === "index.html" ? "" : page.replace(/\.html$/, "")}`;
  if (!plan.includes(`<loc>${adresse}</loc>`)) erreurs.push(`sitemap.xml : il manque ${adresse}`);
}

for (const f of fichiers) if (/\.local\.|(^|\/)\.env/.test(f)) erreurs.push(`fichier privé dans le site publié : ${f}`);

const github = process.env.GITHUB_ACTIONS === "true";
for (const a of avertissements) console.warn(github ? `::warning::${a}` : `Attention : ${a}`);
for (const e of erreurs) console.error(github ? `::error::${e}` : `Erreur : ${e}`);
console.log(`${pages.length} pages contrôlées, ${erreurs.length} erreur(s), ${avertissements.length} avertissement(s).`);
process.exit(erreurs.length ? 1 : 0);
