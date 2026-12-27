### Spec Compliance

- ✅ Conforme au brief et à l'addendum. Rien ne manque, rien de trop. Fichier par fichier :
  - workflow à deux travaux, `packages: write` sur `image` seul (`.github/workflows/deploiement.yml:24-56`), déclencheurs `push` sur `main` et `workflow_dispatch` (`:7-10`), actions figées par SHA ;
  - script : quatre secrets sans valeur par défaut (`.github/scripts/coolify-deploy.sh:12-14`), un seul départ (`:25`), suivi (`:29-39`), attente du commit (`:43-50`) ;
  - `docker-compose.yml` : ni `build:`, ni `ports:`, ni `pull_policy`, volume externe (`:19-22`) ;
  - `HYPERBZZ_COMMIT` dans le `Dockerfile`, `/api/version` (`serveur/http.ts:131`), liste `HYPERBZZ_FRONT` (`serveur/http.ts:57-60`) ;
  - `docs/exploitation.md` et `docs/passation.md` à jour ; ce qui n'est pas essayé y est dit.
- ⚠️ Impossible à vérifier depuis le diff :
  1. **L'étape `docker compose build --pull` de Coolify voit-elle `SOURCE_COMMIT`, `HYPERBZZ_PEPPER` et `HYPERBZZ_VOLUME` ?** Voir Important 1. À lire dans `ApplicationDeploymentJob.php`, v4.7.13, branche `dockercompose`, juste avant J:1028.
  2. **Un volume externe dont le nom est une variable** (`name: ${HYPERBZZ_VOLUME:?}`). La recherche (7.1 c) dit qu'un volume externe est « used as written », mais son exemple porte un nom littéral. À lire en P:816-840 et P:1953-1958.
  3. La forme `:?` nue dans l'analyseur de Coolify : le rapport (tour 1, point 4) la dit écrite « de mémoire ». La recherche n'en parle pas ; elle recommande `sha-${SOURCE_COMMIT}` sans `:?`.
  4. Les SHA des actions : vérifiés par le coordinateur selon l'addendum, pas revérifiés ici (aucun appel réseau).
  5. L'architecture du serveur : seule `linux/amd64` est construite.
  6. Aucune valeur de la cible dans le dépôt : j'ai cherché le domaine qui figure dans le script modèle (absent de l'arbre et de l'historique), les noms des autres projets et toute adresse ajoutée. Je ne connais pas le domaine du jeu ni l'identifiant de l'application : au coordinateur de chercher ces deux valeurs dans `7acfe2e..3ed773d`, messages compris.

### Strengths

- Le vert repose sur ce que sert le site, pas sur l'état de Coolify, qui arrive en retard (`coolify-deploy.sh:43-50`).
- Le jeton ne part jamais vers le jeu, et le faux serveur du test refuse la demande s'il y est (`outils/deploiement.test.mjs`, `wanted`).
- `curl` sans `-S`, avec un code et un état HTTP à la place : utile sans nommer l'hôte (`coolify-deploy.sh:17-21`). Chaque test vérifie l'absence du jeton, de l'identifiant, de l'adresse et d'un champ privé.
- La liste réutilise l'ancien contrôle tel quel ; `,`, une valeur vide ou une seule mauvaise valeur refusent tout.
- Le volume externe empêche de lancer un jeu vide par erreur.

**Risques nommés, contrôlés**

| Risque | Constat |
|---|---|
| Fork ou pull request | Aucun déclencheur `pull_request*`, `workflow_run` ni `issue_comment` (`deploiement.yml:7-10`). Un test le fige. Un lancement manuel hors de `main` saute `image`, donc `deploiement` (`needs`) |
| Injection par `${{ }}` | Aucune expression dans un `run:` (`:60`). Les secrets passent par `env:` ; `github.actor` et `github.sha` ne vont que dans des `with:` |
| Fuite par le journal | Ni `set -x`, ni `-v`, ni corps affiché. Sans `-L`, le jeton ne suit pas une redirection. Avec `bash -x`, le jeton s'écrirait et seul le masquage de GitHub le cacherait ; rien n'active ce mode |
| Permissions | `contents: read` par défaut, `packages: write` sur `image` seul. `deploiement` n'écrit rien |
| Fini, mais l'ancien commit servi | Rouge après 180 s, avec le commit servi |
| Variable manquante | Avec `:?`, l'échec vient à la lecture du fichier, donc avant l'arrêt de l'ancien conteneur. Un nom de volume **faux** n'échoue qu'au `up`, après l'arrêt : c'est écrit (`docs/exploitation.md:282`) |
| `/api/version` | Ne donne que le commit, d'un dépôt public. Aucun accès au stockage, `Cache-Control: no-store` (`serveur/http.ts:230`) |
| `HYPERBZZ_FRONT` | Voir Minor 3 |

### Issues

#### Critical (Must Fix)

Aucun.

#### Important (Should Fix)

1. **Les variables en `:?` peuvent faire échouer chaque déploiement à l'étape `build` de Coolify** — `docker-compose.yml:8`, `:12`, `:22` ; `docs/exploitation.md:290`. *En partie imposé par l'addendum (`${SOURCE_COMMIT:?}`).*
   - **Le mécanisme.** Avant de tirer l'image, Coolify lance `docker compose build --pull` (recherche, 7.1 e), même sans rien à construire. Docker Compose remplace les variables de tout le fichier dès sa lecture : un `:?` sans valeur arrête la commande.
   - **Ce qui manquerait.** De mémoire du code de Coolify, cette étape lit un fichier de variables de construction, à part du `.env`. `SOURCE_COMMIT` n'y est que si `include_source_commit_in_build` est vrai ; la recherche le dit faux par défaut (section 1). Les réglages n'y sont que s'ils sont disponibles à la construction. Or le document demande **Not available during build** pour le poivre.
   - **L'effet.** Tout déploiement finirait `failed`. L'ancien conteneur continuerait de servir, mais aucune mise à jour ne passerait.
   - **Le degré de certitude.** Non vérifié : je n'ai pas le code ici. La recherche établit seulement que le `.env` d'exécution contient `SOURCE_COMMIT`, et classe cette étape `build` en « [inferred] ».
   - **Correction.** Lire le code (⚠️ 1) avant la fusion. Si c'est confirmé : écrire `sha-${SOURCE_COMMIT}` (sans valeur, l'image `sha-` n'existe pas et le tirage échoue, toujours avant l'arrêt) ; garder `:?` pour le poivre et le volume, mais les rendre disponibles à la construction, et corriger la ligne 290. Rien n'étant construit, le poivre n'entre dans aucune image.

2. **La bascule unique n'a pas de retour arrière, et celui du document la casserait** — `docs/exploitation.md:411-413` et `:419-433`.
   - Une fois l'application passée en **Docker Compose**, défaire la fusion retire `docker-compose.yml` de `main`, alors que Coolify le demande : le déploiement échoue. Le revert retire aussi le workflow.
   - C'est le moment le plus risqué : premier déploiement jamais essayé, sur le jeu en production. Une panne après l'arrêt de l'ancien conteneur laisse le jeu absent, et la ligne `:408` envoie vers ce retour arrière.
   - **Correction** : ajouter à la procédure les étapes inverses : **Build pack** remis à **Dockerfile** avec son emplacement, le domaine et l'ancienne valeur de `HYPERBZZ_FRONT`, le volume d'origine vérifié, puis **Deploy**. Et relever ces valeurs à l'étape 2, avant de changer quoi que ce soit.

#### Minor (Nice to Have)

1. **Une exécution en attente peut être annulée** — `deploiement.yml:12-15`, `docs/exploitation.md:371`. `cancel-in-progress: false` protège celle qui tourne, pas celle qui attend : GitHub n'en garde qu'une par groupe. Trois fusions rapprochées : la deuxième est annulée, sans image, malgré « each one needs its own » ; la troisième rattrape. Plus gênant : un lancement manuel sur une autre branche prend la place d'une mise en production en attente, puis ne fait rien. Correction : `group: deploiement-${{ github.ref }}`, et une phrase dans le document.
2. **La raison donnée contre le retour à un ancien commit est fausse** — `docs/exploitation.md:411-412`. « Son jeton n'en a pas le droit » : la recherche (section 5) décrit `POST /applications/{uuid}/rollback`, qui ne demande que `deploy`, pour un commit déjà déployé avec succès. Ne pas l'offrir reste la décision de l'addendum ; écrire que c'est un choix. Vérifier aussi si ce retour marche en compose : quand le jeu est absent, il serait plus rapide que deux fusions.
3. **Deux moitiés font confiance à tout l'IPv4** — `serveur/http.ts:57-60`. `0.0.0.0/1,128.0.0.0/1` est accepté et croit toute adresse IPv4 (essayé), alors que le commentaire dit refuser `/0` parce qu'il croirait tout le monde. La règle « mêmes refus que la valeur seule » est respectée, et il faut l'écrire exprès. Une phrase dans le commentaire suffit.
4. **Vert après une seule réponse** — `coolify-deploy.sh:46`. Un conteneur qui répond une fois puis meurt donne un vert. Le risque est réduit, puisque Coolify a arrêté l'ancien avant `finished` : un redéploiement du même commit ne peut pas lire l'ancien. Demander deux ou trois réponses de suite le fermerait ; sinon, l'écrire dans le document.
5. **L'identifiant et l'état viennent de la réponse sans contrôle** — `coolify-deploy.sh:27`, `:35`. Le commit servi est filtré (`:47`), eux non. Une valeur de plusieurs lignes serait affichée telle quelle, commandes `::…::` comprises, contre la promesse de l'en-tête. La source est de confiance : `[[ $id =~ ^[a-z0-9]+$ ]]`, et le même filtre pour l'état.
6. **« The tag never moves » est inexact** — `docker-compose.yml:6`. **Run workflow** sur le même commit reconstruit et repousse la même étiquette, sur une image `node` dont l'étiquette peut avoir changé. Sans danger, puisque Coolify tire avant d'arrêter ; corriger le commentaire. Relancer une vieille exécution fait aussi reculer l'étiquette `main`, que rien ne lit.
7. **Secrets lisibles depuis toute branche du dépôt** — `deploiement.yml:53-65`. Des secrets de dépôt sont accessibles à un workflow poussé sur n'importe quelle branche par quelqu'un qui a le droit d'écrire. Pas un fork. Un environnement GitHub limité à `main` (`environment: production`) fermerait cela ; l'addendum demande des secrets de dépôt, donc à décider par le mainteneur.
8. **Cas non testés** — `outils/deploiement.test.mjs`. Le 404 sur un déploiement (file pleine), que l'en-tête du script documente, n'a été essayé qu'à la main ; `cancelled-by-user` non plus n'a pas de test.

### Assessment

**Task quality:** Needs fixes

**Reasoning:** Le script, le workflow et le serveur sont solides, sans fuite ni accès trouvé pour un fork. Mais le compose repose sur une étape de Coolify que personne n'a lue, et qui peut bloquer chaque déploiement ; et la bascule en production n'a pas de retour arrière qui marche.

Contrôles faits hors du diff : la recherche sur Coolify, le script et le workflow modèles, le traitement des réponses dans `serveur/http.ts:213-240` (cache et stockage de `/api/version`), `.dockerignore` (pas de `.git` dans l'image), et un essai de `frontOf` sur huit valeurs. La suite de tests n'a pas été relancée.
