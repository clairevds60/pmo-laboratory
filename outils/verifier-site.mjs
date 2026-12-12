/*
 * Contrôle le site construit (web/out) avant de le publier :
 *
 *     npm --prefix web run build
 *     node outils/verifier-site.mjs
 *
 * Arrête avec une erreur sur ce qu'un visiteur ou un moteur de recherche verrait
 * cassé : page indispensable absente, lien ou ancre interne sans destination (liens
 * relatifs, liens complets vers le site et liens du code de l'outil compris), fichier
 * appelé par une page ou chargé à la demande par le code, mais absent (script, style,
 * police, image, image de partage),
 * page sans titre, description, titre principal ou adresse officielle, image sans
 * texte, robots.txt qui ferme le site, plan du site faux, fichier privé ou inattendu.
 * Une mention « à compléter » n'est qu'un avertissement.
 *
 * Les noms sont comparés à la lettre près, majuscules comprises : GitHub Pages les
 * distingue, Windows non. Le contrôle donne donc le même résultat sur les deux.
 *
 * Option à part, à lancer à la main avant une publication (jamais sur les pull requests :
 * un autre site peut être en panne quelques minutes sans que le nôtre soit fautif) :
 *
 *     node outils/verifier-site.mjs --liens-externes
 *     (ou : npm --prefix web run verifier -- --liens-externes)
 *
 * Elle demande en plus aux AUTRES sites (logos et pages de clairevandesype.com, Calendly, CNIL…)
 * si les adresses appelées par les pages répondent encore. Elle ne fait que prévenir
 * (avertissements) : elle ne change jamais le résultat du contrôle. Elle ne télécharge rien
 * (demande d'en-tête, puis demande normale sans en lire le contenu si le serveur refuse la
 * première) et n'envoie aucune donnée du site ni de ses utilisateurs.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SORTIE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../web/out");
const SITE = "https://pmo-laboratory.com";
/** Adresses qui désignent le site lui-même, quand un lien est écrit en entier. */
const HOTES = new Set(["pmo-laboratory.com", "www.pmo-laboratory.com"]);
/** Pages sans contenu public : leurs liens sont contrôlés, pas leur référencement. */
const HORS_REFERENCEMENT = new Set(["404.html", "_not-found.html", "app.html", "connexion.html"]);
/** Sans eux le site est cassé, même si chaque page présente est correcte. */
const INDISPENSABLES = ["index.html", "404.html", "app.html", "connexion.html", "robots.txt", "sitemap.xml"];
/** Ce qu'un export du site contient normalement. Tout autre fichier est signalé : l'ajouter ici s'il est voulu. */
const EXTENSIONS = new Set(["html", "txt", "js", "css", "xml", "ico", "png", "jpg", "jpeg", "svg", "webp", "avif", "gif", "woff2", "pdf"]);
const SANS_EXTENSION = new Set(["CNAME", ".nojekyll"]);
const LIENS_EXTERNES = process.argv.includes("--liens-externes");

const inconnues = process.argv.slice(2).filter((a) => a !== "--liens-externes");
if (inconnues.length) {
  console.error(`Option inconnue : ${inconnues.join(" ")}. La seule option est --liens-externes.`);
  process.exit(1);
}

if (!fs.existsSync(SORTIE)) {
  console.error("Le dossier web/out n'existe pas : lancez d'abord « npm --prefix web run build ».");
  process.exit(1);
}

const erreurs = new Set(); // un même message (par exemple un lien du code, répété dans plusieurs fichiers JavaScript) n'est écrit qu'une fois
const avertissements = new Set();
const erreur = (texte) => erreurs.add(texte);

const fichiers = fs
  .readdirSync(SORTIE, { recursive: true })
  .map((f) => String(f).replaceAll("\\", "/"))
  .filter((f) => fs.statSync(path.join(SORTIE, f)).isFile());
/** Noms exacts des fichiers publiés (on n'interroge pas le disque : sous Windows il ignore les majuscules). */
const publies = new Set(fichiers);
const lire = (f) => fs.readFileSync(path.join(SORTIE, f), "utf8");
const pages = fichiers.filter((f) => f.endsWith(".html"));
const html = new Map(pages.map((f) => [f, lire(f)]));
/** La page sans le code embarqué par Next, qui n'est pas du contenu. */
const corpsDe = new Map([...html].map(([f, source]) => [f, source.replace(/<script\b[\s\S]*?<\/script>/g, "")]));
/** L'en-tête de la page : titre, description, adresse officielle et noindex y sont lus, et nulle part ailleurs. */
const tete = (f) => (html.get(f) ?? "").split("</head>")[0];
const noindex = (f) => /<meta name="robots" content="[^"]*noindex/.test(tete(f));

const compter = (texte, motif) => (texte.match(motif) ?? []).length;
/** Adresse publique d'une page : tarifs.html → /tarifs, index.html → /, dossier/index.html → /dossier/. */
const adresseDe = (page) => `${SITE}/${page.replace(/(^|\/)index\.html$/, "$1").replace(/\.html$/, "")}`;
const sansBarre = (adresse) => adresse.replace(/\/$/, "");
const decoder = (texte) => {
  try {
    return decodeURIComponent(texte);
  } catch {
    return null; // « % » mal placé : aucun fichier ne répondra
  }
};

for (const f of INDISPENSABLES) if (!publies.has(f)) erreur(`${f} absent du site construit`);

/** Fichier servi par GitHub Pages pour un chemin du site, ou null. */
function destination(chemin) {
  const p = decoder(chemin)?.replace(/^\/+/, "");
  if (p == null) return null;
  // une adresse finie par « / » ne sert que l'index du dossier (en ligne, /tarifs/ répond 404)
  if (p === "" || p.endsWith("/")) return publies.has(`${p}index.html`) ? `${p}index.html` : null;
  return [p, `${p}.html`, `${p}/index.html`].find((f) => publies.has(f)) ?? null;
}

/** Adresses d'autres sites appelées par les pages (pour l'option --liens-externes) : adresse → pages. */
const externes = new Map();

/**
 * Lit une adresse trouvée dans une page (lien, image, script…) : null si elle sort du site
 * (autre site, mailto…), sinon son chemin et son ancre. Les adresses relatives partent de la page.
 */
function interne(adresse, page) {
  let u;
  try {
    u = new URL(adresse.replace(/&amp;/g, "&"), adresseDe(page));
  } catch {
    return { illisible: true };
  }
  if (!/^https?:$/.test(u.protocol)) return null; // mailto:, tel:, data:…
  if (!HOTES.has(u.hostname)) {
    u.hash = "";
    if (!externes.has(u.href)) externes.set(u.href, new Set());
    externes.get(u.href).add(page);
    return null;
  }
  const ancre = u.hash.slice(1);
  return { chemin: u.pathname, ancre: decoder(ancre) ?? ancre };
}

/** Contrôle un lien : la page existe, et l'ancre aussi quand la destination est une page du site. */
function controlerLien(lien, page, ou = page) {
  const cible = interne(lien, page);
  if (!cible) return;
  const fichier = cible.illisible ? null : destination(cible.chemin);
  if (!fichier) return erreur(`${ou} : lien sans destination, ${lien}`);
  // « #:~:text=… » désigne un passage de texte, pas un élément : seul ce qui précède « :~: » est une ancre
  const ancre = cible.ancre.split(":~:")[0];
  // « #top » remonte en haut de la page même sans élément de ce nom (règle du HTML)
  if (!ancre || /^top$/i.test(ancre)) return;
  // /app dessine ses écrans dans le navigateur : ses ancres (#portefeuille…) ne sont pas dans le fichier
  if (!fichier.endsWith(".html") || fichier === "app.html") return;
  const id = ancre.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  if (!new RegExp(`\\sid="${id}"`).test(corpsDe.get(fichier))) erreur(`${ou} : ancre introuvable, ${lien}`);
}

/** Contrôle un fichier appelé par une page (script, style, image…) : il doit être publié, à la lettre près. */
function controlerFichier(adresse, page, quoi) {
  const cible = interne(adresse, page);
  if (!cible) return;
  const f = cible.illisible ? null : decoder(cible.chemin)?.replace(/^\/+/, "");
  if (!f || !publies.has(f)) erreur(`${page} : ${quoi} introuvable, ${adresse}`);
}

for (const [page, source] of html) {
  const corps = corpsDe.get(page);

  for (const [, lien] of corps.matchAll(/<(?:a|area)\b[^>]*?\shref="([^"]*)"/g)) controlerLien(lien, page);

  for (const [image] of corps.matchAll(/<img\b[^>]*>/g)) {
    if (!/\salt="/.test(image)) erreur(`${page} : image sans texte de remplacement, ${image.slice(0, 90)}`);
  }

  // fichiers appelés par la page : s'il en manque un, la page s'affiche mal ou pas du tout
  for (const [, src] of source.matchAll(/<(?:script|img|source|video|audio|iframe|embed|track)\b[^>]*?\ssrc="([^"]*)"/g)) {
    controlerFichier(src, page, "fichier");
  }
  for (const [, liste] of source.matchAll(/\s(?:srcset|imagesrcset)="([^"]*)"/gi)) {
    // une virgule ne sépare deux images que précédée ou suivie d'un espace, ou placée après « 2x » ou « 640w » : une image « data:…;base64,… » en contient une aussi
    for (const morceau of liste.split(/(?<=\s[\d.]+[wxh])\s*,|\s+,|,\s+/)) if (morceau.trim()) controlerFichier(morceau.trim().split(/\s+/)[0], page, "image");
  }
  for (const [, href] of source.matchAll(/<link\b(?=[^>]*\srel="(?:stylesheet|preload|modulepreload|icon|shortcut icon|apple-touch-icon|manifest)")[^>]*?\shref="([^"]*)"/g)) {
    controlerFichier(href, page, "fichier");
  }
  for (const [, image] of source.matchAll(/<meta\b(?=[^>]*\s(?:property|name)="(?:og:image|twitter:image)")[^>]*?\scontent="([^"]*)"/g)) {
    controlerFichier(image, page, "image de partage");
  }
  // morceaux de code que Next charge plus tard : ils ne sont cités que dans le code embarqué
  for (const [f] of source.matchAll(/\/_next\/static\/[\w./~%-]+\.(?:js|css|woff2)\b/g)) controlerFichier(f, page, "fichier");

  if (corps.includes("à compléter")) avertissements.add(`${page} : il reste une mention « à compléter »`);
  if (HORS_REFERENCEMENT.has(page)) continue;

  const entete = tete(page);
  const h1 = compter(corps, /<h1\b/g);
  if (h1 !== 1) erreur(`${page} : ${h1} titre principal (h1), il en faut un seul`);
  // au moins un caractère visible : un titre ou une description vide ou fait d'espaces ne compte pas
  if (!/<title>[^<]*[^<\s][^<]*<\/title>/.test(entete)) erreur(`${page} : pas de titre`);
  if (!/<meta name="description" content="[^"]*[^"\s][^"]*"/.test(entete)) erreur(`${page} : pas de description`);
  if (!/<meta property="og:image" content="[^"]+"/.test(entete)) erreur(`${page} : pas d'image de partage (og:image)`);
  if (!corps.includes('id="contenu"')) erreur(`${page} : pas de zone principale (id="contenu")`);
  if (noindex(page)) erreur(`${page} : noindex, la page sortirait des moteurs de recherche`);

  const attendu = sansBarre(adresseDe(page));
  const officielle = entete.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (!officielle || sansBarre(officielle) !== attendu) erreur(`${page} : adresse officielle ${officielle ?? "absente"}, attendu ${attendu}`);
}

for (const page of ["connexion.html", "app.html"]) {
  if (publies.has(page) && !noindex(page)) erreur(`${page} : doit rester en noindex`);
}

// Liens écrits dans le code (outil /app, menus) : ils n'apparaissent pas dans les pages, on les lit dans le JavaScript publié.
for (const f of fichiers.filter((x) => x.startsWith("_next/static/") && x.endsWith(".js"))) {
  const code = lire(f);
  for (const [, , lien] of code.matchAll(/(href:|location\.href=|location\.(?:replace|assign)\()"(\/[^"]*)"/g)) {
    controlerLien(lien, "index.html", "code du site");
  }
  // morceaux que le code charge à la demande (tout l'outil /app et son style) : cités sans « /_next/ » devant, et dans aucune page
  for (const [, morceau] of code.matchAll(/"(static\/[\w./~%-]+\.(?:js|css))"/g)) {
    if (!publies.has(`_next/${decoder(morceau) ?? morceau}`)) erreur(`code du site : fichier introuvable, /_next/${morceau}`);
  }
}

// Polices et images appelées depuis les feuilles de style.
for (const f of fichiers.filter((x) => x.endsWith(".css"))) {
  // une image intégrée entre guillemets (« url("data:image/svg+xml,…") ») peut contenir ses propres url(…) : on l'écarte d'abord
  const feuille = lire(f).replace(/url\(\s*(["'])\s*data:[\s\S]*?\1\s*\)/gi, "");
  for (const [, ref] of feuille.matchAll(/url\(\s*["']?([^"')]+?)["']?\s*\)/g)) {
    if (/^([a-z][a-z\d+.-]*:|\/\/|#|%23)/i.test(ref)) continue; // data:, https:, autre site, filtre SVG (#… ou %23…)
    const chemin = decoder(ref.split(/[?#]/)[0]);
    const cible = chemin == null ? null : chemin.startsWith("/") ? chemin.slice(1) : path.posix.normalize(path.posix.join(path.posix.dirname(f), chemin));
    if (!cible || !publies.has(cible)) erreur(`${f} : fichier introuvable, ${ref}`);
  }
}

// Plan du site : chaque adresse mène à une page publique, et chaque page publique y figure.
const plan = publies.has("sitemap.xml") ? lire("sitemap.xml") : "";
const adressesDuPlan = new Set();
for (const [, adresse] of plan.matchAll(/<loc>([^<]+)<\/loc>/g)) {
  let u;
  try {
    u = new URL(adresse.trim());
  } catch {
    erreur(`sitemap.xml : adresse illisible, ${adresse.trim()}`);
    continue;
  }
  adressesDuPlan.add(sansBarre(u.href));
  const cible = destination(u.pathname);
  if (u.origin !== SITE) erreur(`sitemap.xml : adresse hors du site, ${adresse.trim()}`);
  else if (!cible) erreur(`sitemap.xml : page inexistante, ${adresse.trim()}`);
  else if (HORS_REFERENCEMENT.has(cible) || noindex(cible)) erreur(`sitemap.xml : page exclue du référencement (noindex), ${adresse.trim()}`);
}
for (const page of pages) {
  if (HORS_REFERENCEMENT.has(page)) continue;
  if (publies.has("sitemap.xml") && !adressesDuPlan.has(sansBarre(adresseDe(page)))) erreur(`sitemap.xml : il manque ${adresseDe(page)}`);
}

// robots.txt : il ne doit pas fermer le site aux moteurs, et doit annoncer le plan du site.
// Les règles vont par groupes : une ou plusieurs lignes User-agent, puis leurs Allow/Disallow.
// Écarter un robot précis (GPTBot…) reste permis ; seuls « tous les robots », Google et Bing comptent.
if (publies.has("robots.txt")) {
  const robots = lire("robots.txt");
  let robotsVises = [];
  let reglesCommencees = false;
  for (const ligne of robots.split(/\r?\n/)) {
    const m = ligne.replace(/#.*$/, "").match(/^\s*([A-Za-z-]+)\s*:\s*(.*?)\s*$/);
    if (!m) continue;
    const cle = m[1].toLowerCase();
    if (cle === "user-agent") {
      if (reglesCommencees) [robotsVises, reglesCommencees] = [[], false];
      robotsVises.push(m[2].toLowerCase());
    } else if (cle === "allow" || cle === "disallow") {
      reglesCommencees = true;
      const moteur = robotsVises.find((r) => r === "*" || /googlebot|bingbot/.test(r));
      if (cle === "disallow" && (m[2] === "/" || m[2] === "/*") && moteur) {
        erreur(`robots.txt : « Disallow: ${m[2]} » pour ${moteur}, le site entier sortirait des moteurs de recherche`);
      }
    }
  }
  if (!new RegExp(`^sitemap:\\s*${SITE}/sitemap\\.xml\\s*$`, "im").test(robots)) erreur(`robots.txt : il manque la ligne « Sitemap: ${SITE}/sitemap.xml »`);
}

// Rien de privé ni d'inattendu dans ce qui part en ligne (le dépôt et le site sont publics).
for (const f of fichiers) {
  const nom = f.split("/").pop();
  const extension = nom.startsWith(".") || !nom.includes(".") ? null : nom.split(".").pop().toLowerCase();
  if (/\.local\.|(^|\/)\.env|(^|[/._-])(secret|password|credentials?|token|id_rsa)([._-]|$)|\.(pem|key|p12|pfx)$/i.test(f)) erreur(`fichier privé dans le site publié : ${f}`);
  else if (extension ? !EXTENSIONS.has(extension) : !SANS_EXTENSION.has(nom)) {
    erreur(`fichier inattendu dans le site publié : ${f} (s'il est voulu, l'ajouter à EXTENSIONS dans outils/verifier-site.mjs)`);
  }
}

const github = process.env.GITHUB_ACTIONS === "true";
/** GitHub lit « % » et les retours à la ligne comme des commandes : on les protège. */
const pourGithub = (texte) => texte.replace(/%/g, "%25").replace(/\r/g, "%0D").replace(/\n/g, "%0A");

// Option --liens-externes : les autres sites répondent-ils encore ? Ne fait que prévenir.
const infos = [];
let bilanExternes = "";
if (LIENS_EXTERNES) {
  const DELAI_MS = 15_000;
  const EN_PARALLELE = 4;
  /** Réponses données aux programmes même quand la page existe : on ne peut rien en conclure. */
  const NON_VERIFIABLE = new Set([401, 403, 429, 999]);
  const repond = async (adresse) => {
    const essai = async (methode) => {
      const reponse = await fetch(adresse, {
        method: methode,
        redirect: "follow",
        headers: { "user-agent": "Mozilla/5.0 (compatible; controle-des-liens)", accept: "*/*" },
        signal: AbortSignal.timeout(DELAI_MS),
      });
      await reponse.body?.cancel().catch(() => {}); // on ne lit pas le contenu
      return reponse.status;
    };
    try {
      const statut = await essai("HEAD");
      if (statut >= 200 && statut < 400) return { statut };
    } catch {
      // certains serveurs coupent la connexion sur une demande d'en-tête : on réessaie normalement
    }
    try {
      return { statut: await essai("GET") };
    } catch (e) {
      return { panne: e?.name === "TimeoutError" ? `pas de réponse en ${DELAI_MS / 1000} s` : "serveur injoignable" };
    }
  };
  const resultats = new Map();
  const file = [...externes.keys()];
  await Promise.all(
    Array.from({ length: Math.min(EN_PARALLELE, file.length) }, async () => {
      while (file.length) {
        const adresse = file.shift();
        resultats.set(adresse, await repond(adresse));
      }
    }),
  );
  let bons = 0;
  let morts = 0;
  for (const [adresse, r] of [...resultats].sort(([a], [b]) => a.localeCompare(b))) {
    const ou = [...externes.get(adresse)].sort().join(", ");
    if (r.statut >= 200 && r.statut < 400) bons++;
    else if (NON_VERIFIABLE.has(r.statut)) infos.push(`non vérifiable (ce site répond ${r.statut} aux programmes), ${adresse}`);
    else {
      morts++;
      avertissements.add(`${ou} : lien vers un autre site qui ne répond pas (${r.statut ?? r.panne}), ${adresse}`);
    }
  }
  bilanExternes = `${resultats.size} adresse(s) d'autres sites : ${bons} répondent, ${morts} ne répondent pas, ${infos.length} non vérifiable(s).`;
}

for (const i of infos) console.log(github ? `::notice::${pourGithub(i)}` : `Info : ${i}`);
for (const a of avertissements) console.warn(github ? `::warning::${pourGithub(a)}` : `Attention : ${a}`);
for (const e of erreurs) console.error(github ? `::error::${pourGithub(e)}` : `Erreur : ${e}`);
if (bilanExternes) console.log(bilanExternes);
console.log(`${pages.length} pages contrôlées, ${erreurs.size} erreur(s), ${avertissements.size} avertissement(s).`);
process.exitCode = erreurs.size ? 1 : 0; // sans process.exit : tout le texte est écrit avant la fin
