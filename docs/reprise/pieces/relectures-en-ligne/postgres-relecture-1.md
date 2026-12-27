# Relecture 1 : les données du jeu dans PostgreSQL (`7acfe2e` → `793a990`)

### Conformité au brief

- ✅ **Conforme**, points 1 à 9. Seul manque : la procédure de reprise ne dit rien d'un retour à l'ancienne version (Important 1).
- **En plus du brief, acceptable** : `@types/pg` (nécessaire à `tsc`), `three` en dépendance de développement (vérifié : ni `serveur/` ni `commun/` ne l'importe), `StartLimitIntervalSec=0` dans l'unité systemd (cohérent avec un serveur qui s'arrête quand la base tombe).

| Contrainte | Constat |
|---|---|
| Un seul magasin, pas de repli | ✅ `serveur/main.ts:24` refuse sans l'adresse en production. PGlite est `dev: true` dans `package-lock.json`, donc absent de l'image. `HYPERBZZ_DB` ne reste que dans l'ancien plan. |
| Second serveur refusé | ✅ `serveur/database.ts:36-41` : verrou de session, pris avant toute migration (`main.ts:44` puis `:46`). |
| Session perdue = arrêt | ✅ `database.ts:32` (événement `error`) et `:42` (sonde) mènent à `process.exit(1)` par `main.ts:43`. Lu dans `pg` 8.23.1 : une fin de connexion inattendue émet bien `error`. |
| Import unique, tout ou rien | ✅ `importer.ts:23`, `:24`, `:31`, `:32-44` ; refus au démarrage `main.ts:50` ; import avant la lecture de la météo et avant l'écoute. |
| Secrets | ✅ dans tous les cas ordinaires ; deux écarts mineurs (Mineurs 1 et 2). `http.ts` et `world.ts` n'écrivent que `message` ou `stack`, jamais le `detail` de PostgreSQL. |
| Dépôt public, textes | ✅ aucun hôte, domaine ni identifiant réel ; documents en français accentué ; aucun texte de joueur en dur. |
| Workflows | ✅ aucun changement sous `.github`. |
| Licences | ✅ `pg` MIT ; ses 13 dépendances MIT ou ISC, sans script d'installation ; PGlite Apache-2.0. `Dockerfile:15` et `deployer.mjs` : `npm ci --omit=dev`. |

### Points forts

- `withHive` (`store.ts:147`) prend la ligne par une instruction **à part**, avant toute lecture : sous READ COMMITTED, les lectures suivantes voient l'état d'après l'attente. L'heure est lue après la prise.
- Les écritures à plusieurs tables tiennent en une instruction (CTE) : elles restent entières même hors de `withHive`.
- `database.ts:57` détecte le `COMMIT` que PostgreSQL transforme en `ROLLBACK` sans erreur. Une connexion en échec est fermée, pas rendue au pool (`:62`).
- La feuille d'étape passe sous `SAVEPOINT` : son échec n'annule pas l'atterrissage.
- L'importeur compare toutes les tables ligne à ligne, et couvre le `-wal` laissé par un serveur tué.

### Lectures suivies d'écritures : ce qui les garde

| Séquence | Où | Garde |
|---|---|---|
| Naissance d'une ruchée et de son abeille | `store.ts:63` | Une instruction (CTE) + `UNIQUE (secret_hash)` |
| « A déjà une ruchée ? » puis création | `http.ts:125-130` | **Rien** : deux demandes simultanées avec `replace` absent et sans cookie font deux ruchées. Déjà vrai avant (la lecture du corps attendait) ; aucune donnée abîmée |
| Rattrapage : lire l'abeille, avancer, écrire trajet, événements et vol | `world.ts:77` | Ligne tenue ; `save` en une instruction ; clés `(bee, t)` et `(bee, t, kind)` |
| Feuille d'étape : absente, puis écrite | `world.ts:88` | Ligne tenue ; clé `(bee, stage)` ; `SAVEPOINT` à l'atterrissage |
| Tour des abeilles en vol | `world.ts:130-136` | Liste lue sans verrou, puis chaque abeille **relue** sous sa ligne tenue |
| Réveil | `world.ts:144` | Ligne tenue |
| Départ d'une sœur | `world.ts:152` | Ligne tenue + `UNIQUE (hive, sister)`. L'état rendu vient d'une seconde transaction : sans effet sur les données |
| Première sortie | `world.ts:162` | Ligne tenue + `WHERE out_at IS NULL` |
| Signal et tirage | `world.ts:183` | Ligne tenue ; tirage et rencontre en une instruction |
| Toucher un objet, manger | `world.ts:202` | Ligne tenue ; clé `(hive, item)` ; objet et énergie en une instruction (`energy + $9`, calculé en base) |
| Tenue : lire les objets, écrire la tenue | `world.ts:214-219` | **Pas de verrou, sans danger** : un objet trouvé n'est jamais retiré. Deux demandes : la dernière gagne |
| `ready` : lire l'abeille, attendre la météo, puis agir | `world.ts:67` | Hors verrou, voulu : tout est relu sous la ligne tenue |
| Météo d'une maille | `weather.ts:54-59` | File en mémoire + `ON CONFLICT DO UPDATE` |
| Ouverture d'une session de joueur | `http.ts:132-138` | Lecture seule ; compteur en mémoire, incrémenté avant l'attente |
| Panneau (`admin.ts`) | rapport, sessions | Lecture seule en base ; sessions et compteurs en mémoire, sans attente entre lecture et écriture |
| Migration | `store.ts:39-49` | Transaction + `pg_advisory_xact_lock`, sous le verrou du monde |
| Import | `importer.ts:32-44` | Transaction ; « aucune ruchée » revérifié dedans ; sous le verrou du monde |

Aucune séquence qui dépendait de la connexion unique de SQLite n'a perdu sa garde.

### Problèmes

#### Critique

Aucun.

#### Important

1. **`docs/exploitation.md:144-162` (et `:488-490`) : revenir à l'ancienne version après l'import, puis repasser à la nouvelle, perd en silence ce qui a été joué entre les deux.**
   - **Scénario** : l'import réussit. Un défaut apparaît ensuite, et l'exploitant suit la consigne écrite : « Rollback, et choisir l'image d'avant ». Cette image ignore `HYPERBZZ_DATABASE_URL` et rouvre `/donnees/hyperbzz.sqlite`, toujours monté : le jeu marche. Des joueurs volent, trouvent des objets, créent des ruchées. La version corrigée est déployée : PostgreSQL a déjà des ruchées, donc rien n'est copié et **le jeu démarre** (`main.ts:53`) sur l'état du premier import.
   - **Résultat** : les trajets et les objets de la période disparaissent ; les numéros des ruchées nées pendant ce temps n'ouvrent plus rien. Seule trace : une ligne du journal. Le cas inverse existe aussi : ce qui a été joué sur PostgreSQL avant le retour n'est pas dans SQLite.
   - **Pourquoi c'est important** : c'est la seule fenêtre où deux bases vivantes coexistent, avec de vrais joueurs. Le comportement du code est celui demandé ; c'est la procédure qui manque.
   - **Correction** : dans « Reprendre les données de SQLite », dire (a) qu'un retour à l'ancienne version abandonne ce qui a été joué sur PostgreSQL ; (b) qu'avant de repasser à la nouvelle, il faut une base PostgreSQL **neuve et vide**, pour que l'import reparte du fichier à jour ; (c) de garder le volume jusqu'à ce qu'un retour soit exclu, pas seulement jusqu'à la première sauvegarde (`:155`). Renvoyer à ce passage depuis `:488`.

#### Mineur

1. **`serveur/main.ts:26` : certains mots de passe mal encodés passent le contrôle, et un morceau part dans le journal.** Essayé avec l'expression du code : `postgres://player:p@s/x?y@db.example:5432/game` est accepté, et `where` vaut `s/x`. Le journal, donc le panneau, écrit alors `the database s/x does not open`. Il faut un `@`, puis un `/`, puis un `?` ou un `#` dans le mot de passe. Correction : refuser une adresse qui contient plus d'un `@`.
2. **`docs/exploitation.md:49` : « Le journal n'écrit que la machine et le nom de la base » n'est pas exact.** Avec un mauvais mot de passe, `main.ts:44` recopie le message de PostgreSQL, `password authentication failed for user "<utilisateur>"`. Le mot de passe n'y est pas. Le test (`http.test.ts`, `assert.doesNotMatch(nobody, /a-password|a-user/)`) n'essaie qu'une connexion refusée. Corriger la phrase, ou retirer le nom.
3. **`serveur/database.ts:21` et `store.ts:45` : le délai de 10 s par requête vaut aussi pour les migrations.** Scénario : une version 2 ajoute un index sur `sample` devenue grande, en 12 s. Le client abandonne, tout est annulé, la plateforme relance, et cela recommence sans fin. Rien n'est perdu, mais le jeu reste éteint. Donner un délai propre aux migrations, ou l'écrire à côté de `VERSIONS`.
4. **`serveur/database.ts:44` : le pool garde la taille par défaut (10), et une demande qui attend sa ruchée occupe une connexion.** Scénario : la base bloque quelques secondes sur une ruchée dont la page envoie dix demandes ; toutes les autres ruchées reçoivent 500 au bout de 5 s. Peu probable à cette échelle. Au moins l'écrire dans un commentaire `shortcut:`.
5. **`serveur/weather.ts:55-65` : une panne d'écriture en base est annoncée comme une panne d'Open-Meteo.** `saveWeather` est dans le même `try` que l'appel : le panneau dit « échoue depuis » et les appels s'arrêtent cinq minutes, alors que la prévision a été reçue. Le défaut existait, mais une base à distance le rend plus probable.
6. **`serveur/database.test.ts:51` : `< 8000` ms est une borne de temps réel**, sur une machine partagée dont la charge a dépassé 10. Le test peut échouer sans défaut. La borne basse suffit.
7. **`serveur/store.ts:47` : « the database goes from version 1 to version 2 » est écrit avant le `COMMIT`.** Si la validation échoue, le journal annonce une migration qui n'a pas eu lieu, alors que le document s'appuie sur cette ligne.

### ⚠️ Impossible à vérifier d'après le diff

1. **Le blocage réel entre deux sessions.** PGlite n'en a qu'une : le refus du second serveur est testé avec une fonction de remplacement, et `FOR UPDATE` seulement par le texte de la requête (`store.test.ts:107`). La file d'attente des essais met en série **toute** la base : elle ne montrerait pas une ligne mal tenue. La lecture du code est bonne, mais c'est le risque central de la tâche. **À faire avant la mise en production**, sur un PostgreSQL 17 vide : démarrer deux serveurs ; envoyer trois touchers simultanés du même objet ; couper la session du verrou avec `pg_terminate_backend`.
2. **La version du serveur SQLite en production.** `verrou.sqlite` date de `5986828` (09 h 19) ; le `Dockerfile` existe depuis 08 h 54 et la version 4 du fichier depuis 02 h 05, le même jour. Si l'image en service est d'avant `5986828`, elle ne prend pas ce verrou : l'importeur croirait l'ancien serveur arrêté et copierait un fichier encore écrit. Contrôler le commit en service, et arrêter l'ancien serveur à la main dans tous les cas.
3. **L'importeur sur le vrai fichier.** Le lancer d'abord sur une copie (avec son `-wal`), vers une base jetable, et comparer les nombres de lignes.
4. **Sauvegarde et restauration** (`pg_dump`, `pg_restore`), TLS, construction par Docker, champs de Coolify : jamais essayés, le rapport et le document le disent.
5. **Les essais.** Le rapport donne les totaux (524 réussis, `check.mjs` et `tsc` propres) et les mutations tentées, sans sortie brute : je n'ai pas pu juger du bruit. Je n'ai pas relancé la suite.
6. **`package-lock.json` manque dans le paquet de relecture** (diff et résumé), alors que la branche le change (+170 lignes). Je l'ai lu à part, pour les versions et les licences.

### Contrôles faits hors du diff

- `package-lock.json` : dépendances de production, licences, scripts d'installation.
- `serveur/http.ts` et `log.ts` entiers : ce qui part dans le journal et dans les réponses. Le contrôle du pseudo refuse déjà le caractère nul, que PostgreSQL n'accepte pas.
- `pg/lib/client.js` et `pg-pool/index.js` : perte de connexion, délai dépassé, remise au pool.
- `outils/capture.mjs` : aucun appel resté sans `await`.
- `commun/flight.ts`, `advance` : rejouer au même instant n'écrit rien en double.

### Bilan

**Qualité : à corriger (Needs fixes)**, pour un seul point, dans la documentation.

Le code est sûr à la lecture : chaque séquence qui comptait sur SQLite a sa garde, et l'import est tout ou rien. Il manque la marche à suivre si l'on revient en arrière après l'import, et un essai sur un vrai PostgreSQL avant la production.
