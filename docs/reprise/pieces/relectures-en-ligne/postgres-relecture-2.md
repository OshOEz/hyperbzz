# Relecture 2, ciblée : `793a990` → `dcdf89f`

**Verdict : APPROUVÉ.** Critique 0, Important 0, Mineur 2 (documents).

## 1. Important 1 du tour précédent : corrigé ✅

`docs/exploitation.md`, « Reprendre les données de SQLite » :

- le retour à SQLite abandonne ce qui a été joué sur PostgreSQL, ruchées nées depuis comprises : dit ;
- repasser en avant demande une base PostgreSQL neuve et vide, avec la marche à suivre et la raison : dit ;
- le volume reste tant qu'un retour n'est pas exclu, et jusqu'à une sauvegarde restaurée pour de vrai : dit (étape 5) ;
- le renvoi existe depuis « Revenir en arrière », réécrit pour GitHub Actions par la fusion ;
- en plus : garder la première base PostgreSQL, et arrêter l'ancien serveur à la main avant la reprise (il manquait au tour 1, à cause des images d'avant `5986828`).

## 2. La fusion : rien de perdu ni de cassé ✅

| Point | Constat |
|---|---|
| Fichiers du tronc | `coolify-deploy.sh`, `deploiement.yml` et `check.mjs` identiques au tronc. Les dix autres ne diffèrent que par ce que la branche apporte. La liste d'adresses de `HYPERBZZ_FRONT` et ses tests sont intacts |
| Fichiers de la branche | Ne diffèrent que là où le tronc a aussi écrit. Aucun reste de `HYPERBZZ_DB`, `sauvegardes/` ni `avant-migration` |
| Lecture de l'ancien fichier par `node` | ✅ L'ancienne image créait `/donnees` pour `node` (700) et son serveur tournait sous `node` ; la nouvelle garde la même image de base et le même utilisateur. Un volume déjà rempli garde ses droits, que l'image déclare `/donnees` ou non. Le montage est en écriture |
| Base et `-wal` | ✅ Rejoué hors dépôt : dossier 700, fichiers 600, écrivain tué par SIGKILL, lignes encore dans le `-wal`. Le même utilisateur prend `verrou.sqlite` et lit tout. Dans un dossier sans droit d'écriture, l'ouverture **échoue** : le serveur refuserait donc de démarrer, sans monde vide |
| Volume neuf | `/donnees` y appartient à `root`, puisque l'image ne le crée plus. Sans effet : rien n'y est écrit hors d'une reprise |
| `HYPERBZZ_DATABASE_URL: ${…:?}` | ✅ Même forme et même place (`environment`) que `HYPERBZZ_PEPPER` et `HYPERBZZ_VOLUME`. La note du tronc le dit : « `:?` stops a deployment that lacks a value, while the old container still runs ». Le fichier est lu en entier pour tirer l'image, avant l'arrêt. `deploiement.test.mjs` le vérifie. Pas essayé sur Coolify, comme le reste du fichier |
| `HYPERBZZ_IMPORT_SQLITE: ${…:-}` | ✅ Vide sans réglage, donc pas de reprise |
| `/api/version` | ✅ `serveur/http.ts:131` : réponse immédiate, sans magasin ni cookie. Le serveur n'écoute qu'une fois la base ouverte : une base injoignable laisse le workflow rouge (« no commit »), et le document dit alors où regarder |

## 3. Les sorties brutes soutiennent le rapport ✅

- **(a)** Second serveur : code 1 après 5,4 s, message attendu, le premier répond toujours. Tué net, il libère la place (342 ms).
- **(b)** 94 tests sur 94 sur de vraies sessions. **La contre-épreuve est la preuve qui manquait** : sans `FOR UPDATE`, les quatre tests de courses échouent. L'échec du premier passage (`too many clients`) vient du montage, qui ouvre une base par test ; le rapport le dit.
- **(c)** `pg_terminate_backend` sur la session du verrou : sortie avec code 1 en 23 ms, cause écrite, sans mot de passe.
- **(d)** Mêmes nombres dans les huit tables, mêmes empreintes, trois numéros ouverts, un faux refusé, rien de recopié au second démarrage, fichier et `-wal` inchangés. Le fichier vient de l'ancien code, avec 4,1 Mo de `-wal`.
- **(e)** Base restaurée : mêmes nombres, un numéro ouvre, une ruchée neuve reçoit le numéro 4, donc les séquences sont revenues.

Limites, sans effet sur le verdict : (d) compare les nombres, les empreintes et les pseudos, pas chaque colonne (`importer.test.ts` le fait, sur PGlite) ; (e) ne montre pas les options exactes de `pg_restore`. Le vrai fichier de production reste à essayer sur une copie.

Deux des points « impossibles à vérifier » du tour 1 sont donc levés : le blocage entre deux sessions, et une restauration hors plateforme.

## 4. Aucune valeur de production ✅

Cherché dans les lignes ajoutées depuis `793a990` : adresses IP, URL, chaînes `postgres://`, identifiants longs, UUID. Seulement des adresses locales ou réservées à la documentation (`192.0.2.0/24`, `198.51.100.0/24`, `203.0.113.0/24`) et `coolify.io/docs`. Le nom du volume, le domaine et la chaîne de connexion restent des réglages. Les messages de commit n'en contiennent pas non plus.

## Mineurs de ce tour

1. **« Reprendre les données de SQLite » ne dit pas ce qui arrive si `HYPERBZZ_IMPORT_SQLITE` est oublié.** `docker-compose.yml` arrête un déploiement sans adresse de base, mais laisse passer l'oubli de la reprise (`:-`, normal après la bascule). Le jeu s'ouvre alors **vide**, les numéros des joueurs répondent 401, et la première ruchée créée ferme la porte à la reprise. Rien n'est perdu : le fichier est intact, il faut repartir d'une base vide. **Pour la bascule** : poser les deux réglages avant de fusionner dans `main`, puisque la fusion déploie seule, et chercher `is copied` dans le journal avant toute autre chose.
2. **`docs/exploitation.md:637-638`, « Revenir de la bascule », étape 3** : après l'ajout de « si les données sont encore dans le fichier SQLite », le « Sinon, ne pas déployer » se lit aussi comme « si les données sont dans PostgreSQL, ne pas déployer ». Préciser : « Si l'entrée manque ».

## Hors tour

- Les sept mineurs du tour 1 sont toujours ouverts, comme le rapport l'annonce.
