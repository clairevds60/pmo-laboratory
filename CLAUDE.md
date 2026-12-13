# PMO Laboratory : consignes du projet

Ces consignes complètent celles de Claire (répondre en français, simplement, être proactif).

## Ce que contient le dépôt
- Le site **pmo-laboratory.com** : Next.js en export statique, dans `web/`.
  Pages : accueil, `/outil` (présentation), `/tarifs`, `/ressources`, `/atelier`,
  `/mentions-legales`, `/confidentialite`. `web/app/not-found.tsx` donne `404.html`, que
  GitHub Pages sert pour toute adresse inconnue.
- L'outil PPM **PMO Lab**, accessible après connexion : `/connexion` puis `/app`.
- Publication : à chaque envoi sur `main` (ou lancement manuel sur GitHub), GitHub Actions
  (`.github/workflows/deploy.yml`) fait `npm ci` puis `npm run build` dans `web/` (version de
  Node écrite dans `web/.nvmrc`), lance le contrôle `outils/verifier-site.mjs`, et ne publie le dossier `web/out` sur GitHub
  Pages que si ce contrôle passe : sinon rien n'est publié et le site en ligne reste tel quel
  (un simple avertissement ne bloque pas). Les droits sont donnés tâche par tâche : la
  construction peut seulement lire le dépôt, seule la mise en ligne peut publier.
- Le domaine est réglé sur GitHub (Settings > Pages > Custom domain) : avec une publication
  par GitHub Actions, GitHub ignore les fichiers `CNAME` du dépôt, et le contrôle
  `outils/verifier-site.mjs` ne l'exige donc pas.
- Une adresse terminée par « / » (par exemple `/tarifs/`) n'existe pas sur GitHub Pages : la
  page 404 renvoie vers la même adresse sans la barre (`web/components/SansBarreFinale.tsx`).
  Sans JavaScript, la 404 reste affichée.
- Les chiffres et les logos de référence (accueil et `/atelier`) vivent dans un seul fichier,
  `web/components/reperes.ts` ; le champ `accueil` d'un logo dit s'il figure aussi sur l'accueil.
- Petits textes clairs (sur-titres) posés sur un fond violet : utiliser `--cyan-clair`
  (`web/app/globals.css`) ou la classe `eyebrowSurViolet` (`web/components/section.module.css`) ;
  sur le violet clair du dégradé, le cyan pur n'atteint pas le contraste de 4,5:1.
- Le site impose une politique de sécurité du contenu (balise `meta` dans
  `web/app/layout.tsx`, écrite à la construction seulement, donc absente avec `npm run dev`).
  Tout nouveau chargement venant d'un autre site (image, script, police, cadre, appel réseau)
  doit y être ajouté, sinon le navigateur le bloque. Si les logos sont copiés dans le site,
  retirer `https://clairevandesype.com` de la ligne `img-src`.
- `outils/` : trois scripts (conversion de la maquette, gestion des comptes, contrôle du site).
- `LICENSE.md` : tous droits réservés, aucune licence libre. Ne pas la remplacer.

## Dépôt public : rien de secret
Le dépôt GitHub est **PUBLIC**. Jamais de mot de passe, de clé, de jeton, de donnée client
ni de document confidentiel : ni dans le code, ni dans un message de commit, ni dans une
pull request. Dans le doute, ne pas l'ajouter et demander à Claire.
Les données affichées dans l'outil sont fictives (démonstration).
`.gitignore` écarte aussi toute variante de `acces.local.txt` (copies, sauvegardes), les fichiers
`.env*` (sauf `.env.example`), `*.pem`, `*.key`, la maquette `*.dc.html` et `.claude/worktrees/`.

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
  `outils/verifier-site.mjs` : pages indispensables, liens et ancres (majuscules comprises,
  comme sur GitHub Pages), fichiers appelés par les pages ou chargés à la demande par le code
  (scripts, styles, polices, images, image de partage), titres, adresse officielle de chaque page, `robots.txt`, plan du site,
  aucun fichier privé ou inattendu publié (un nouveau type de fichier voulu s'ajoute à
  `EXTENSIONS` dans le script). Une mention « à compléter » n'est qu'un avertissement.
  Avant de proposer une pull request : `npm run build` puis `npm run verifier` dans `web/`,
  et vérifier le changement dans l'aperçu local. Ne pas relancer toute une suite de contrôles
  « pour voir ».
- Avant une publication, à la main : `npm --prefix web run verifier -- --liens-externes`
  vérifie en plus que les liens vers d'autres sites (logos et pages de clairevandesype.com,
  Calendly, CNIL…) répondent encore ; LinkedIn refuse les programmes et sort en « non
  vérifiable ». Il ne fait que prévenir et n'est jamais lancé sur les pull requests.
- Nouvelle page publique : l'ajouter à `web/components/site.ts` (plan du site), avec un seul
  `h1` et un `<main id="contenu">`. Le contrôle refuse l'oubli.
- Ne pas commiter `web/AGENTS.md` : `next dev` le réécrit à chaque lancement (consignes en
  anglais pour les assistants de code). Git l'ignore : ne pas l'ajouter de force.
- Écrire tout en français (voir « Langue » en bas).

## Lancer en local
- Aperçu **« site »** de `.claude/launch.json` (port 3000), ou `npm --prefix web run dev`.
- Première fois sur un poste : `npm --prefix web ci`.
- Contrôler les types sans construire : `node web/node_modules/typescript/bin/tsc --noEmit -p web`
  depuis la racine du dépôt (`npx tsc` n'y trouve pas TypeScript, installé seulement dans `web/`).
- La publication et le contrôle des pull requests utilisent la version de Node écrite dans
  `web/.nvmrc` (22, maintenue jusqu'au 30 avril 2027) : avant cette date, y mettre une version
  maintenue (et accorder `@types/node` dans `web/package.json`).
  Le poste local peut avoir une version plus récente : c'est le contrôle de la pull request
  qui fait foi.
- Pour voir l'outil, se connecter sur `/connexion` avec un compte (voir « Connexion »).
- `web/out`, `web/.next` et `web/node_modules` sont ignorés par git.

## L'outil PMO Lab : écrans générés
Les écrans viennent de la maquette « PMO Lab App v7 » **corrigée** : branche `integration` du
dépôt local `.claude/worktrees/maquette-git` (sur le poste de Claire, hors GitHub). Dernier commit
converti : **9e62eb6** (vagues 1 et 2a, puis lot de logique des tests de bout en bout). Copie propre à convertir :
`.claude/worktrees/maquette-integration/PMO Lab App v7.dc.html`.
**Ne plus convertir depuis l'artefact Claude Design d'origine**
(https://claude.ai/code/artifact/504a1c84-eaa5-427c-b9b9-bfb16934f769) : il est plus ancien, une
conversion depuis lui effacerait toutes les corrections (décision de Claire du 12/12/2026 : les
corrections vont directement sur le site). Un script convertit la maquette en composants React :

    node outils/convertir-maquette.mjs "<chemin>/PMO Lab App v7.dc.html"

- Fichiers **GÉNÉRÉS** (commentaire en tête ; `reglages.json` n'en a pas, il porte le nom de la
  maquette dans son champ `maquette`) dans `web/components/app/` : `Coquille.tsx`,
  `coquille/`, `ecrans/`, `moteur/donnees.js`, `moteur/moteur.js`, `moteur/reglages.json`,
  `maquette.css`. **Ne pas les retoucher à la main** : la prochaine conversion effacerait
  la retouche. Pour changer un écran : faire évoluer la maquette, la récupérer, relancer.
- Fichiers **écrits à la main**, que la conversion ne touche pas : `OutilPmoLab.tsx`,
  `enregistrement.ts`, `outils.ts`, `outil.css`, `moteur/base.js` (et, côté site, `web/app/app/`,
  `web/app/connexion/`, `web/components/connexion/session.ts` ; `comptes.ts`, dans le même
  dossier, est tenu par `outils/compte.mjs`).
- `outil.css` recrée l'environnement du moteur d'origine : le site impose `box-sizing:
  border-box` partout, la maquette suppose le réglage du navigateur. Il porte aussi le contour
  de focus au clavier, le sélecteur de fichier « Joindre » rendu atteignable, la règle « réduire
  les animations » et les retouches pour téléphone.
- Si le calcul d'un écran échoue une fois, `OutilPmoLab` garde le dernier affichage. Si rien
  n'a pu s'afficher, ou si la même panne revient à l'état suivant, `web/app/app/error.tsx`
  montre un message (« Réessayer » repart d'un outil neuf). `OutilPmoLab` remonte aussi la
  page en haut à chaque changement d'écran, et d'une fiche projet ou de demande à une autre.
- **Enregistrement des données** (`enregistrement.ts`, branché dans `OutilPmoLab`,
  `web/app/app/EspaceOutil.tsx` et, pour le bouton « Effacer ce que j'ai saisi » de la fin d'un
  accès de démonstration, `web/app/connexion/FormulaireConnexion.tsx`) : l'état du moteur (tout ce que l'utilisatrice change
  par-dessus la démonstration) est enregistré une demi-seconde après chaque modification, et
  quand on quitte la page, sauf ce qui relève de la navigation (liste `NAVIGATION` : écran,
  panneaux, filtres, visite guidée). Il est remis en place à l'ouverture suivante, sur l'écran
  d'accueil du rôle repris (fonction `arrivee` de `OutilPmoLab`, qui déduit aussi de l'état
  repris ce que la navigation doit montrer, par exemple un import déjà fait) ; quelqu'un
  qui revient ne voit plus la visite guidée démarrer seule. Rangement : le navigateur
  (`localStorage`, clé `pmolab.donnees.v1.<identifiant>`), rien n'est envoyé. Un enregistrement
  illisible, d'un autre format, ou qui empêche l'écran de se calculer, est mis de côté
  (`….ecarte`) et l'outil repart de la démonstration. En bas du menu, « Repartir de la
  démonstration » efface l'enregistrement du compte et sa copie mise de côté, après confirmation.
  Limites voulues à ce stade : le portefeuille de base reste la démonstration (seuls les
  changements sont gardés) ; rien n'est partagé entre postes ni entre collègues ; deux onglets
  du même compte, le dernier qui écrit l'emporte. Le jour où l'outil a son serveur, un autre
  `Magasin` (même contrat : `lire`, `ecrire`, `effacer`, `ecarter`) remplace
  `magasinNavigateur` dans `EspaceOutil` et dans `FormulaireConnexion`.
  Pendant la visite guidée, c'est l'état mis de côté par le moteur (`_avantVisite`) qui est
  enregistré, jamais la copie de démonstration.
  Une nouvelle clé d'état venue d'une maquette est enregistrée d'office : si elle ne relève que
  de l'affichage, l'ajouter à `NAVIGATION`. Règle : les brouillons et ce qui est validé sont
  gardés ; un panneau ouvert, une sélection, un message d'erreur ou une case en cours de frappe
  (pas encore validée) ne le sont pas. Avant de ranger une case de frappe en `NAVIGATION`,
  vérifier dans le moteur que la valeur validée est copiée ailleurs : sinon (cas de
  `ficheSaisie`), la clé est gardée. Une clé dont la valeur change de forme (liste devenue
  objet…) est laissée de côté à la reprise ; si son sens change, monter `FORMAT`.
- **Tests de bout en bout** : gardés hors du dépôt, sur le poste de Claire (`.claude/banc/`,
  banc Playwright, et `.claude/workflows/e2e-pmo-lab.js`, parcours confiés à des agents, dont
  un sur l'enregistrement), exclus de git par `.git/info/exclude`. Les relancer après un
  changement de l'outil ou de son enregistrement.
- Récupérer la maquette : la copie `maquette-integration`, au commit de `integration` à publier
  (la conversation d'audit coordonne les fusions dans `integration`). Garder le nom d'origine
  du fichier (l'en-tête des fichiers générés le reprend) et écrire le commit de `integration`
  dans le message du commit de conversion. La source (`*.dc.html` et historique de
  maquette-git) n'existe que sur ce poste, sans sauvegarde : les `*.dc.html` sont exclus du
  dépôt public, seul le résultat de la conversion y est gardé.
- **Avant de reconvertir** : vérifier que la source vient bien de `integration` (pas de
  l'artefact, pas d'une copie téléchargée), puis comparer les clés d'état de l'ancien et du
  nouveau moteur avec `.claude/banc/agents/verif-enregistrement/cles-etat.cjs` (voir
  « Enregistrement des données ») ; après la conversion, construire et repasser les contrôles
  de l'enregistrement sur l'export.
- La conversion s'arrête avec un message clair, sans rien écrire, sur ce qu'elle ne sait pas
  traiter : fichier qui n'est pas une maquette, nom qui ne finit pas par `.dc.html` (copie
  « (1) » du navigateur), gabarit mal formé (avec le numéro de ligne), réglages illisibles,
  donnée du script réaffectée par la logique, dépendances du site non installées.
- La conversion rend utilisables au clavier les éléments cliquables de la maquette :
  `role="button"`, `tabIndex`, Entrée et Espace (aide `clavier` de `outils.ts`). Elle liste à
  la fin ceux qu'elle laisse de côté (fonds de fenêtre, enveloppes) et signale un élément
  cliquable qui contiendrait un champ ou un lien, ou un bouton placé dans un autre bouton.
- Les polices (Montserrat, IBM Plex Mono) passent par les variables `next/font` du site
  (`--font-montserrat`, `--font-plex-mono`, définies dans `web/app/layout.tsx`).
- Après une conversion : `npm run build` dans `web/`, puis regarder `/app`.

## Connexion
- `/connexion` ouvre une session, puis envoie vers `/app`. Sans session, `/app` renvoie
  vers `/connexion`. Les deux pages sont en `noindex`.
- Comptes gérés par `outils/compte.mjs` :
  - `node outils/compte.mjs <nom>` : crée un compte. L'identifiant reçoit un suffixe tiré au
    hasard (`<nom>-xxxxxxxx`), qui rend la recherche à partir de son empreinte publiée bien plus
    longue ; l'empreinte lente (PBKDF2) des comptes « version 2 » la ralentit encore, sans la
    rendre impossible : ne jamais mettre le nom d'un client dans `<nom>` ;
  - `node outils/compte.mjs <identifiant>` (identifiant existant, complet) : nouveau mot de
    passe. Un nom qui a la forme d'un identifiant complet (`…-xxxxxxxx`) mais n'existe pas est
    refusé : c'est sans doute une faute de frappe. `node outils/compte.mjs --nouveau <nom>`
    crée alors le compte quand même (il reçoit lui aussi son suffixe tiré au hasard) ;
  - le mot de passe est toujours tiré au hasard (16 caractères, écrits en quatre groupes
    séparés par des tirets) et écrit dans `acces.local.txt` du **dossier principal**. Depuis une
    copie de travail (`.claude/worktrees/…`, effacée en fin de session), le script retrouve seul
    le dossier principal et affiche le chemin complet. Il rappelle aussi que `comptes.ts` n'a
    changé que dans la copie : si la branche est abandonnée, relancer la commande depuis le
    dossier principal.
    Le script refuse un mot de passe passé dans la commande : il resterait dans l'historique du
    terminal. Identifiants admis : lettres minuscules, chiffres, `.`, `-`, `_` (2 à 64) ;
  - `node outils/compte.mjs --retirer <identifiant>` : supprime le compte ;
  - `node outils/compte.mjs --liste` : nombre de comptes, dont les accès de démonstration et ceux
    qui sont fermés.
- **Accès de démonstration** (demande de Claire du 12/12/2026 : chaque prospect reçoit un accès
  de 14 jours ; plusieurs navigateurs permis, jamais plus de 14 jours en tout) :
  - `node outils/compte.mjs --demo <nom>` crée un compte « version 2 » qui porte en plus
    `demo: { limite: "AAAA-MM-JJ" }` dans `comptes.ts` : la date butoir, ce jour compris. L'accès
    dure `JOURS_DEMO` jours (`web/components/connexion/demo.ts`, seule source du chiffre : les
    pages du site l'affichent, le script le lit), le jour de la création compris, jamais plus :
    créé le 12, il s'ouvre jusqu'au 25 au soir. Un compte sans `demo` est permanent ;
  - les jours se comptent **à partir de la création de l'accès, pas de la première connexion** :
    sans serveur, un navigateur ne peut pas savoir quand la personne s'est connectée ailleurs, et
    seule une date publiée vaut dans tous les navigateurs. Créer l'accès le jour où on le donne,
    de préférence le matin, et publier aussitôt (il ne fonctionne en ligne qu'une fois le site
    publié). Le décompte à partir de la première connexion viendra avec le serveur ;
  - `node outils/compte.mjs --demo <identifiant>` (accès de démonstration existant) le **rouvre** :
    même mot de passe, nouvelle date (`JOURS_DEMO` jours, aujourd'hui compris), à publier. Un nouveau mot de
    passe (`node outils/compte.mjs <identifiant>`) ne change pas la date. Un compte permanent ne
    devient jamais un accès de démonstration, ni l'inverse : le retirer, puis en créer un autre.
    Rouvrir un accès est une exception que Claire décide (accès donné trop tard, personne
    empêchée) : le site, lui, n'invite pas à prolonger (« Pour parler de la suite, écrivez-nous ») ;
  - passé la date, `/connexion` l'explique, propose d'écrire pour la suite et d'effacer ce qui a
    été saisi dans ce navigateur (rien n'est effacé d'office : si l'accès est rouvert, la personne
    retrouve son travail ; les saisies faites dans un autre navigateur y restent, le bouton
    s'y retrouve en saisissant l'accès sur `/connexion`). La session reste alors dans le navigateur, sans rien ouvrir, le temps
    prévu pour toute session : elle reprend d'elle-même si l'accès est rouvert. Dans l'outil,
    l'entrée « Accès jusqu'au … » en bas du menu ouvre une fenêtre qui rappelle la date (styles
    dans `outil.css`), et `/app` revérifie la session quand l'onglet revient au premier plan et
    une fois par heure ;
  - un accès fermé reste dans `comptes.ts` tant qu'on ne le retire pas (`--retirer`). Une fois
    retiré, `/connexion` ne le reconnaît plus (« Identifiant ou mot de passe incorrect ») et ne
    propose plus d'effacer les saisies : le laisser quelque temps après sa date ;
  - comme le reste de la connexion, la date se lit à l'horloge de l'appareil : elle écarte, elle
    ne protège pas.
- Les **empreintes** (jamais les mots de passe) sont dans `web/components/connexion/comptes.ts`,
  tenu par le script : ne pas le modifier à la main. Ce fichier, lui, est publié.
- Deux formats de compte coexistent (voir `web/components/connexion/session.ts`). Un compte
  « version 2 » (écrit par le script) garde dans la session une preuve tirée du mot de passe :
  on ne peut pas fabriquer une session avec les seules valeurs publiées. Un compte de l'**ancien
  format** (sans `version`) reste accepté tel quel, mais ses valeurs publiées suffisent à
  fabriquer une session. Lui donner un nouveau mot de passe (`node outils/compte.mjs
  <identifiant>`) le passe en version 2 : le faire pour chaque ancien compte, en prévenant son
  titulaire (le mot de passe change). Le faire juste avant de publier : jusqu'à la publication,
  le site en ligne ne reconnaît que l'ancien mot de passe, que le script retire des notes. Une
  version inconnue est refusée.
- Les identifiants et mots de passe **en clair** vivent UNIQUEMENT dans `acces.local.txt`, à la
  racine du **dossier principal** (même quand on travaille dans une copie). Il est ignoré par
  git : ne jamais le commiter, ne jamais l'afficher ni en recopier le contenu (réponse, commit,
  pull request).
- Un changement de comptes ne prend effet en ligne qu'après publication (voir règles de travail).
- **Limite à rappeler** : la vérification se fait dans le navigateur (le site est statique, il
  n'y a pas de serveur). C'est une **porte d'entrée, pas une protection de données** : le code
  de l'outil reste téléchargeable. Ce qu'on saisit dans l'outil est enregistré en clair dans le
  navigateur (voir « Enregistrement des données ») : lisible par quiconque utilise le même poste.
  Passer à une authentification et à un enregistrement côté serveur **avant** toute vraie
  donnée client.

## Mentions légales et promesses commerciales
- L'éditeur du site est la société **PMO BI**, présidée par Claire (sa réponse du 12/12/2026).
  Son identité vit dans un seul fichier, `web/components/editeur.ts`, et reprend l'article 1
  des conditions de vente de clairevandesype.com (`cgv.html`) et le téléphone affiché sur ce
  site : si la société change (siège, capital, présidence, téléphone), corriger les deux sites
  ensemble. Un champ `null` s'affiche « à compléter ». Ne jamais inventer une valeur : la
  demander à Claire.
- Dans ce fichier, `nom` est la société (éditeur, responsable des données sur
  `/confidentialite`) et `dirigeante` la personne (présidente, directrice de la publication,
  autrice des contenus) : ne pas les confondre dans un texte.
- `/confidentialite` décrit ce que le code fait vraiment (stockage du navigateur, logos
  chargés depuis clairevandesype.com, formulaire de démo). La relire dès que cela change.
- Les prix du guide et du parcours, repris de clairevandesype.com, s'affichent en TTC comme à
  leur source ; ceux de l'abonnement et de la formation, en HT. Ne pas convertir l'un en l'autre :
  c'est à Claire de donner le prix dans l'autre base (PMO BI a un numéro de TVA, mais le taux
  dépend de l'offre).
- Les modèles PDF ne sont plus téléchargeables : `/ressources` les fait demander par e-mail, en
  attendant la décision de Claire (gratuit ou sous licence).
- Ne rien promettre que l'outil ou l'hébergement ne tient pas. Le site et l'outil sont
  servis par GitHub Pages, aux États-Unis : ne pas écrire « hébergé en France ».
- **Ce que le site a le droit de dire de l'offre** (décisions de Claire du 12/12/2026, après
  l'inventaire des promesses du site) :
  - l'outil en ligne est une **démonstration**, sur un portefeuille d'exemple, et l'**abonnement
    est à venir**. Formule des sur-titres : « démonstration en ligne · abonnement à venir ». Les
    prix restent affichés comme « tarifs prévus » ; ne pas les changer sans Claire ;
  - pas d'essai, pas de « sans engagement », de résiliation, de remboursement, de remise ni de
    « pas de frais de mise en service » : aucun contrat d'abonnement n'existe. Ces conditions
    s'écriront quand Claire les aura fixées ;
  - la démo se fait à notre écran, sur un portefeuille d'exemple : aucun fichier demandé au
    prospect. Après l'appel, il reçoit un **accès à la démonstration pendant 14 jours** (voir
    « Accès de démonstration » dans « Connexion » : créer l'accès, puis publier le site). Écrire
    ce chiffre avec `JOURS_DEMO` (`web/components/connexion/demo.ts`). Les jours partent du jour
    où l'accès est créé : ne pas écrire « à partir de votre première connexion », ni « essai »,
    ni « gratuit » ;
  - une fonction annoncée que la démonstration n'a pas encore (import Excel, export PDF,
    plusieurs utilisateurs, rôles et droits, toute la formule Entreprise) reste visible, suivie
    de l'étiquette « à venir » : classe `aVenir` de `web/components/section.module.css` ; dans
    `web/app/tarifs/Formules.tsx`, champ `aVenir` d'une ligne. Retirer l'étiquette le jour où
    une conversion de la maquette apporte la fonction ; en ajouter une avant d'annoncer une
    fonction qui n'y est pas ;
  - les faux écrans de l'accueil et de `/outil` sont des illustrations : chacun porte
    « Illustration · chiffres d'exemple ». Ils reprennent les mots de l'outil (états « Tenu »,
    « Surveiller », « Dérive ») ;
  - la formation (890 € HT) se fait sur un portefeuille d'exemple. Elle n'est pas finançable par
    un OPCO pour le moment : ne pas l'écrire ;
  - sous les logos, partout où ils figurent, la précision `PRECISION_REFERENCES` de
    `web/components/reperes.ts` (missions de conseil, ni partenariat ni recommandation de
    l'outil).
  Les textes à l'intérieur de l'outil viennent de la maquette : certains annoncent encore un
  import ou un export PDF. Ils se corrigent dans la maquette, pas dans les fichiers générés.

## Indexation (à vérifier au lancement)
- `index.html` et `CNAME` (racine) sont les restes de l'ancienne page « Site en préparation ».
  Ils ne sont **pas publiés** (`deploy.yml` ne publie que `web/out`) et n'ont aucun effet sur
  le site en ligne : inutile d'y toucher pour l'indexation ou le domaine. Le `noindex` de
  cette ancienne page ne concerne pas le vrai site, qui n'en a pas sur ses pages publiques
  (seules `/connexion` et `/app` en ont un, voir plus bas) ; `outils/verifier-site.mjs` refuse
  tout `noindex` sur une page publique. Garder le réglage GitHub Pages sur « GitHub
  Actions » (Settings > Pages > Source) : sur « Deploy from a branch », GitHub publierait la
  racine du dépôt, donc cette ancienne page et son `noindex`, à la place du site.
- Le site Next (`web/app/layout.tsx`) n'a **pas** de noindex général : seules `/connexion` et
  `/app` en ont un. `robots.txt` et `sitemap.xml` sont produits par `web/app/robots.ts` et
  `web/app/sitemap.ts`. Ne pas interdire `/connexion` ni `/app` dans `robots.txt` : un moteur
  qui ne peut pas lire la page n'y verrait pas le noindex.
- Au lancement : ouvrir le code source de la page d'accueil en ligne et chercher « robots »,
  puis regarder Search Console (message « exclue par une balise noindex »).
- L'ancien site a déménagé vers clairevandesype.com ; ses pages en 404 se désindexent
  d'elles-mêmes, c'est voulu. Ne pas utiliser l'outil de suppression de Search Console sur ce
  domaine : il le masquerait six mois, le nouveau site avec lui.

## Langue
Tout en français, comme le reste du dépôt : commentaires, noms de fichiers et de composants
(`Coquille`, `EcranBudget`…), textes de l'interface, messages de commit, descriptions de
pull request. Expliquer simplement, sans jargon inutile.

Typographie des textes affichés : « e-mail » (jamais « email » ni « courriel »). Espace insécable
(`\u00a0` dans une chaîne, `&nbsp;` dans le JSX) avant `:` `;` `?` `!`, à l'intérieur des « »,
entre les milliers, entre un nombre et son unité (`€`, `%`, `h`…) et devant `HT` et `TTC`. Jamais
dans une URL, un attribut technique (`href`, `className`, `id`), les `metadata` ni l'objet ou le
corps d'un courriel préparé. Un texte lu par les lecteurs d'écran (`aria-label`, `aria-valuetext`)
peut en avoir. Apostrophe courbe (’) dans tous les textes affichés et les textes alternatifs ;
jamais dans le code (chaînes techniques, clés, classes, adresses), ni dans l'objet ou le corps
d'un courriel préparé.
