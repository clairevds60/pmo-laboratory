# PMO Laboratory : consignes du projet

Ces consignes complètent celles de Claire (répondre en français, simplement, être proactif).

## Ce que contient le dépôt
- Le site **pmo-laboratory.com** : Next.js en export statique, dans `web/`.
  Pages : accueil, `/outil` (présentation), `/tarifs`, `/ressources`, `/atelier`,
  `/mentions-legales`, `/confidentialite`. `web/app/not-found.tsx` donne `404.html`, que
  GitHub Pages sert pour toute adresse inconnue.
- L'outil PPM **PMO Lab**, accessible après connexion : `/connexion` puis `/app`.
- Publication : à chaque envoi sur `main` (ou lancement manuel sur GitHub), GitHub Actions
  (`.github/workflows/deploy.yml`) fait `npm ci` puis `npm run build` dans `web/` (Node 22),
  lance le contrôle `outils/verifier-site.mjs`, et ne publie le dossier `web/out` sur GitHub
  Pages que si ce contrôle passe : sinon rien n'est publié et le site en ligne reste tel quel
  (un simple avertissement ne bloque pas). Les droits sont donnés tâche par tâche : la
  construction peut seulement lire le dépôt, seule la mise en ligne peut publier.
- Le domaine est réglé sur GitHub (Settings > Pages > Custom domain) : avec une publication
  par GitHub Actions, GitHub ignore les fichiers `CNAME` du dépôt.
- `outils/` : trois scripts (conversion de la maquette, gestion des comptes, contrôle du site).
- `LICENSE.md` : tous droits réservés, aucune licence libre. Ne pas la remplacer.

## Dépôt public : rien de secret
Le dépôt GitHub est **PUBLIC**. Jamais de mot de passe, de clé, de jeton, de donnée client
ni de document confidentiel : ni dans le code, ni dans un message de commit, ni dans une
pull request. Dans le doute, ne pas l'ajouter et demander à Claire.
Les données affichées dans l'outil sont fictives (démonstration).

## Règles de travail
- Toute modification passe par une **branche + pull request**. Jamais directement sur `main`.
- Envoyer sur `main` (donc aussi fusionner une pull request) = **publier en production**.
  Demander à Claire avant.
- Dependabot propose chaque mois, en une seule pull request, la mise à jour des actions
  GitHub (`.github/dependabot.yml`) ; les correctifs de sécurité npm passent par le réglage
  du dépôt. Leurs titres sont en anglais (écrits par GitHub). Comme toute pull request,
  fusionner une de ces propositions publie le site.
- Le dépôt n'a pas de suite de tests. Sur chaque pull request, GitHub Actions
  (`.github/workflows/verification.yml`) construit le site puis lance
  `outils/verifier-site.mjs` : liens et ancres, titres, adresse officielle de chaque page,
  plan du site, aucun fichier privé publié. Une mention « à compléter » n'est qu'un
  avertissement. Avant de proposer une pull request : `npm run build` puis
  `npm run verifier` dans `web/`, et vérifier le changement dans l'aperçu local. Ne pas
  relancer toute une suite de contrôles « pour voir ».
- Nouvelle page publique : l'ajouter à `web/components/site.ts` (plan du site), avec un seul
  `h1` et un `<main id="contenu">`. Le contrôle refuse l'oubli.
- Écrire tout en français (voir « Langue » en bas).

## Lancer en local
- Aperçu **« site »** de `.claude/launch.json` (port 3000), ou `npm --prefix web run dev`.
- Première fois sur un poste : `npm --prefix web ci`.
- La publication et le contrôle des pull requests utilisent Node 22 (écrit dans les deux
  fichiers de `.github/workflows/`), maintenu jusqu'au 30 avril 2027 : avant cette date,
  passer ces deux lignes à une version maintenue (et `@types/node` dans `web/package.json`).
  Le poste local peut avoir une version plus récente : c'est le contrôle de la pull request
  qui fait foi.
- Pour voir l'outil, se connecter sur `/connexion` avec un compte (voir « Connexion »).
- `web/out`, `web/.next` et `web/node_modules` sont ignorés par git.

## L'outil PMO Lab : écrans générés
Les écrans viennent de la maquette Claude Design « PMO Lab App » (artefact claude.ai
https://claude.ai/code/artifact/504a1c84-eaa5-427c-b9b9-bfb16934f769, version actuelle : **v7**).
Un script la convertit en composants React :

    node outils/convertir-maquette.mjs "<chemin>/PMO Lab App vN.dc.html"

- Fichiers **GÉNÉRÉS** (commentaire en tête ; `reglages.json` n'en a pas, il porte le nom de la
  maquette dans son champ `maquette`) dans `web/components/app/` : `Coquille.tsx`,
  `coquille/`, `ecrans/`, `moteur/donnees.js`, `moteur/moteur.js`, `moteur/reglages.json`,
  `maquette.css`. **Ne pas les retoucher à la main** : la prochaine conversion effacerait
  la retouche. Pour changer un écran : faire évoluer la maquette, la récupérer, relancer.
- Fichiers **écrits à la main**, que la conversion ne touche pas : `OutilPmoLab.tsx`,
  `outils.ts`, `outil.css`, `moteur/base.js` (et, côté site, `web/app/app/`,
  `web/app/connexion/`, `web/components/connexion/session.ts` ; `comptes.ts`, dans le même
  dossier, est tenu par `outils/compte.mjs`).
- `outil.css` recrée l'environnement du moteur d'origine : le site impose `box-sizing:
  border-box` partout, la maquette suppose le réglage du navigateur.
- Si le calcul d'un écran échoue, `OutilPmoLab` garde le dernier affichage ; si rien n'a pu
  s'afficher, `web/app/app/error.tsx` montre un message.
- Récupérer la maquette : avec l'outil `claude-artifacts`, `list_files` puis `read_file`
  (avec `paths`) sur le lien ci-dessus. Prendre le fichier placé directement dans `project/`
  (`project/PMO Lab App vN.dc.html`), pas une copie du même nom rangée dans un sous-dossier
  (par exemple `project/uploads/`) : ce n'est pas forcément le même contenu, et l'en-tête des
  fichiers générés dirait « vN » dans les deux cas, l'erreur ne se verrait pas. Toujours
  repartir de l'artefact : une copie locale du même nom peut être plus ancienne. Enregistrer
  le fichier `.dc.html` où l'on veut (inutile de l'ajouter au dépôt), sous son nom
  d'origine : l'en-tête des fichiers générés le reprend.
- **Avant de reconvertir** : les corrections de chiffres du commit « Corriger les chiffres de
  l'outil et son affichage sur téléphone » ont été faites dans une copie corrigée de la
  maquette. Tant qu'elles ne sont pas reportées dans la maquette Claude Design elle-même,
  une conversion depuis l'artefact les efface.
- La conversion s'arrête avec un message clair sur ce qu'elle ne sait pas traiter (par
  exemple une donnée du script réaffectée par la logique).
- Les polices (Montserrat, IBM Plex Mono) passent par les variables `next/font` du site
  (`--font-montserrat`, `--font-plex-mono`, définies dans `web/app/layout.tsx`).
- Après une conversion : `npm run build` dans `web/`, puis regarder `/app`.

## Connexion
- `/connexion` ouvre une session, puis envoie vers `/app`. Sans session, `/app` renvoie
  vers `/connexion`. Les deux pages sont en `noindex`.
- Comptes gérés par `outils/compte.mjs` :
  - `node outils/compte.mjs <nom>` : crée un compte. L'identifiant reçoit un suffixe tiré au
    hasard (`<nom>-xxxxxxxx`) : sans lui, un identifiant au nom d'un client se retrouverait en
    quelques secondes à partir de son empreinte publiée. Ne jamais mettre le nom d'un client
    dans `<nom>` pour autant ;
  - `node outils/compte.mjs <identifiant>` (identifiant existant, complet) : nouveau mot de passe ;
  - le mot de passe est toujours tiré au hasard (16 caractères, écrits en quatre groupes
    séparés par des tirets) et écrit dans `acces.local.txt`.
    Le script refuse un mot de passe passé dans la commande : il resterait dans l'historique du
    terminal. Identifiants admis : lettres minuscules, chiffres, `.`, `-`, `_` (2 à 64) ;
  - `node outils/compte.mjs --retirer <identifiant>` : supprime le compte ;
  - `node outils/compte.mjs --liste` : nombre de comptes.
- Les **empreintes** (jamais les mots de passe) sont dans `web/components/connexion/comptes.ts`,
  tenu par le script : ne pas le modifier à la main. Ce fichier, lui, est publié.
- Les identifiants et mots de passe **en clair** vivent UNIQUEMENT dans `acces.local.txt`, à la
  racine. Il est ignoré par git : ne jamais le commiter, ne jamais l'afficher ni en recopier
  le contenu (réponse, commit, pull request).
- Un changement de comptes ne prend effet en ligne qu'après publication (voir règles de travail).
- **Limite à rappeler** : la vérification se fait dans le navigateur (le site est statique, il
  n'y a pas de serveur). C'est une **porte d'entrée, pas une protection de données** : le code
  de l'outil reste téléchargeable. Passer à une authentification côté serveur **avant** toute
  vraie donnée client.

## Mentions légales et promesses commerciales
- L'identité de l'éditrice vit dans un seul fichier, `web/components/editeur.ts`. Un champ
  `null` s'affiche « à compléter ». Ne jamais inventer une valeur : la demander à Claire.
- `/confidentialite` décrit ce que le code fait vraiment (stockage du navigateur, logos
  chargés depuis clairevandesype.com, formulaire de démo). La relire dès que cela change.
- Ne rien promettre que l'outil ou l'hébergement ne tient pas. Le site et l'outil sont
  servis par GitHub Pages, aux États-Unis : ne pas écrire « hébergé en France ».

## Indexation (à vérifier au lancement)
- `index.html` et `CNAME` (racine) sont les restes de l'ancienne page « Site en préparation ».
  Ils ne sont **pas publiés** (`deploy.yml` ne publie que `web/out`) et n'ont aucun effet sur
  le site en ligne : inutile d'y toucher pour l'indexation ou le domaine. Le `noindex` de
  cette ancienne page ne concerne pas le vrai site, qui n'en a pas ; `outils/verifier-site.mjs`
  refuse tout `noindex` sur une page publique. Garder le réglage GitHub Pages sur « GitHub
  Actions » (Settings > Pages > Source) : sur « Deploy from a branch », GitHub publierait la
  racine du dépôt, donc cette ancienne page et son `noindex`, à la place du site.
- Le site Next (`web/app/layout.tsx`) n'a **pas** de noindex général : seules `/connexion` et
  `/app` en ont un. `robots.txt` et `sitemap.xml` sont produits par `web/app/robots.ts` et
  `web/app/sitemap.ts`. Ne pas interdire `/connexion` ni `/app` dans `robots.txt` : un moteur
  qui ne peut pas lire la page n'y verrait pas le noindex.
- Au lancement : ouvrir le code source de la page d'accueil en ligne et chercher « robots »,
  puis regarder Search Console (message « exclue par une balise noindex »).
- L'ancien site a déménagé vers clairevandesype.com ; ses pages en 404 se désindexent d'elles-mêmes,
  c'est voulu. Ne pas utiliser l'outil de suppression de Search Console sur ce domaine : il
  le masquerait six mois, le nouveau site avec lui.

## Langue
Tout en français, comme le reste du dépôt : commentaires, noms de fichiers et de composants
(`Coquille`, `EcranBudget`…), textes de l'interface, messages de commit, descriptions de
pull request. Expliquer simplement, sans jargon inutile.
