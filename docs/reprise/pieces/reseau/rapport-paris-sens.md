# Rapport : paris-sens (route 2)

**Statut : ARRÊTÉ PROPREMENT, PAS FINI.** Le tracé est dessiné et passe le contrôle ; la ligne est fabriquée. Il manque 296 carreaux sur 511,
47 carrés lointains sur 93, le budget de triangles et les captures.

## État à l'arrêt

Branche `feat/reseau`, tête `58ff6f4`, `git status` vide, rien de poussé. `node outils/check.mjs` verte sur cette tête (2 490 fichiers, essais compris).

### Fait et commité

- `bbc5a7d` : `fabrique/line.py` lit entre ses voisines une altitude manquante, sur deux points au plus (`mend`), avec son essai. Sans lui, la fabrique
  s'arrêtait sur « relief: no data in 705000_6806000 ».
- `0cfa702` : la route. `referentiel/lignes/paris-sens/` (`trace.json`, `fils.json`, `ligne.json`, `lieux.json`, `feuille-de-route.md`), le nœud de Sens
  dans `noeuds.json`, la dérivation de Courlon dans `ALLOWED` de `fabrique/tests/test_route.py`.
- `58ff6f4` (« En cours : ») : 207 carreaux finis dans `fabrique/en-cours/paris-sens/carreaux/`, leur `LISEZMOI.md`, `SOURCES.md` et `passation.md`.

Les 207 carreaux ne sont pas dans `referentiel/carreaux/` : les essais refusent un carreau qu'aucune ligne complète ne demande, et `check.mjs` bloquerait
le push. Contrôlés à part : format bon, 660 bords lus avec les voisins, aucun écart. Rien n'a été jeté.

### Mesures du contrôle (`python3 fabrique/make.py trace paris-sens`, code 0)

| Règle | Seuil | Mesure |
|---|---|---|
| Longueur / vol d'oiseau | 1,15 à 1,6 | 156,5 km, 1,56 |
| Plus long vol droit | 2 000 m, ou 4 000 m le long d'un fil droit | 2 000 m ; 3 850 m le long de la dérivation de Courlon |
| À moins de 400 m d'un fil | 60 % | 68 % hors villes |
| Villes | 20 %, 15 km chacune | 14,1 % ; la plus longue fait 12,2 km |
| Lieux remarquables | un tous les 15 km, 30 km au plus | 54 en 52 endroits, un tous les 3,0 km, 9,7 km au plus |
| Distance d'un lieu | 300 m | 272 m au plus (Grand Barbeau) |

Vol de 34 à 158 m d'altitude, 24 m au-dessus du sol en moyenne ; le plus haut est à 75 m du sol, au km 21.

### Où cela s'arrête

`make.py ligne paris-sens --controle` a été arrêté à 16:31 UTC, après 40 min. `ligne.json` et `lieux.json` étaient écrits (16:19) : le programme ne les écrit
qu'après son contrôle des hauteurs et des pentes. Il restait à imprimer d'où vient la hauteur des arbres et à dessiner `controle.svg`.
Aucun carreau n'a été fait depuis 15:17 UTC. Aucun carré lointain n'est fait.

### La suite, dans l'ordre

1. `git mv fabrique/en-cours/paris-sens/carreaux/*.json referentiel/carreaux/`, puis `git rm fabrique/en-cours/paris-sens/LISEZMOI.md`.
2. `export TMPDIR=$PWD/fabrique/bruts/tmp` (créer le dossier), puis `python3 fabrique/make.py carreaux paris-sens` en arrière-plan. Les carreaux présents
   sont gardés : relancer la même commande après une coupure. Elle écrit à la fin `carreaux.json` et `emplacements.json`. Noter les trous du
   LiDAR et le plus grand écart entre emplacements, qu'elle imprime.
3. `npm test`. Si deux bords ne se joignent pas, l'IGN a donné deux altitudes pour un même point : corriger le carreau de l'ouest ou du sud, relancer
   la commande 2 et le noter dans `SOURCES.md`, comme pour les cinq points déjà corrigés.
4. `python3 fabrique/make.py ligne paris-sens --controle` pour l'image `fabrique/bruts/controle.svg` (la regarder). `git diff` ne doit rien montrer dans `ligne.json`.
5. Budget : `outils-paris-sens/views.ts`, à côté de ce rapport (**jamais lancé**). Remplacer d'abord `/data/Hyperbzz-reseau` par le chemin du dépôt, puis
   `node views.ts 1000 0 156490 tiles`, puis au pas de 100 m autour du pire endroit. Donner le pire carreau et la pire vue ; ne cacher aucun arbre.
6. `npm run build`, puis six captures, une seule à la fois sur la machine : `node outils/capture.mjs --page mesure --ligne paris-sens --km 0.5,26,62,84.5,118.5,147`
   (Notre-Dame, étangs de Viry, Vaux-le-Vicomte, Grand Canal, confluent, aqueduc de la Vanne). Les regarder. Un code 1 pour le seul budget est connu.
7. `SOURCES.md` : retirer « Route en cours », ajouter les nombres (511 et 93, 8 carreaux communs avec `chartres-paris` : « sans carreau commun » devient faux),
   le RGE ALTI de l'Yonne (89) et du lointain. `passation.md` : retirer « est en cours », ajouter le budget et le poids total des trois lignes.
8. `node outils/check.mjs`, puis les commits : carreaux d'abord, documents ensuite.

### Pièges rencontrés

- **Une longue fabrication est coupée** au bout de 2 h par l'outil qui la lance : la relancer, rien n'est perdu.
- **Deux grues du chantier de Notre-Dame**, 70 à 87 m au LiDAR, faisaient partir le vol à 124 m. Le départ passe maintenant par le petit bras : 59 m.
- **Le LiDAR HD est vide de Moret à Sens** (km 99,9 à 103,9 et 105,3 à 156,5, un tiers de la route) : le MNS corrélé le remplace, sans trou.
- **`capture.mjs --page ciels`** est tombée une fois (« Target crashed », charge de 10) ; le second essai a passé.
- `trace.json` a été dessiné par `outils-paris-sens/guide.py` et `fils.json` par `declare.py`. Ils ne servent qu'à redessiner.

### Pas vérifié

- Le budget, les captures, l'image de contrôle du tracé actuel : celle du disque est celle du départ d'avant les grues.
- Les 296 carreaux et 47 lointains manquants, donc leurs bords et les trous éventuels.
- Le tracé a été regardé sur les cartes de l'IGN sur toute sa longueur, par le traceur seul ; aucun regard neuf.
- Dans le tiers sans LiDAR, un pont ou les arcades de l'aqueduc peuvent être pris pour des arbres.

### Doutes à trancher par l'agent principal

- Le rapport 1,56 est proche de la limite de 1,6 : ce sont les détours par Vaux-le-Vicomte et Fontainebleau (choix de l'agent).
- Au nœud de Paris, `chartres-paris` finit à 72,2 m et cette route part à 58,9 m : une marche de 13 m si l'on enchaîne les deux.
- La banlieue de Choisy à Corbeil (km 12 à 36) n'est pas déclarée comme ville. Le budget y sera sans doute dépassé, comme à Paris.
- Aucun seuil du cahier n'a été touché, et aucun n'est à changer pour cette route.

### Contrôle qui restait sur la fusion du tronc

Fait. Page `mesure` (`chartres-paris`, km 19,8) : 346 869 triangles, 128 appels, aucune erreur de console. Page `ciels` : dix ciels, aucune erreur au second
essai. Images regardées.

## Temps mesurés sur ce serveur

4 cœurs, 7,6 Go de mémoire, pas de carte graphique utilisée. **Charge de 5 à 11 pendant toute la journée** (d'autres agents travaillaient), et la fabrication
tournait en `nice -n 10` : ces temps sont ceux d'une machine occupée. Pour comparer, noter la charge de l'autre.

| Tâche | Commande | Durée |
|---|---|---|
| Contrôle du tracé, géométries en cache | `make.py trace paris-sens` | 0,8 s |
| Ligne, 156,5 km, premier passage complet après la panne de la fissure | `make.py ligne paris-sens --controle` | environ 57 min : 31 jusqu'à `ligne.json`, 26 pour l'origine des arbres et l'image |
| Ligne, second passage, presque tout en cache | la même | 28 min jusqu'à `ligne.json`, puis arrêtée à 40 min |
| Carreaux, téléchargement compris | `make.py carreaux paris-sens` | 207 en 62 min : **18 s par carreau, 3,3 par minute** |
| Carrés lointains | la même | non mesuré ici |
| Essais de la fabrique (118) | `python3 -m unittest discover -s fabrique/tests -t .` | 59 s |
| Contrôle du dépôt, tous les essais compris | `node outils/check.mjs` | 4 min 38, puis 2 min 34 (fabrication arrêtée les deux fois ; l'écart vient sans doute de la charge des autres agents) |
| Construction du jeu | `npm run build` | 0,95 s annoncé par Vite |
| Captures | `mesure` (1 vue), `ciels` (10 vues) | non mesuré |
| Attente du verrou des captures, `npm ci`, `npm test` seul | | non mesuré |

- Reprises : ligne, trois échecs sur la même fissure, puis une coupure de session et une limite de 2 h ; `ciels`, une.
- Le second passage de la ligne ne gagne presque rien au cache : le temps est surtout du calcul, un processeur plus rapide devrait donc compter plus que le réseau.
- Il reste ici environ **1 h 30 de carreaux** (296 × 18 s), les lointains en plus.

## Le cache, hors du dépôt

`/data/Hyperbzz-reseau/fabrique/bruts/` : 5,4 Go, 7 185 fichiers téléchargés de l'IGN, pour `chartres-paris` et `paris-sens` ensemble (105 Mo d'essais dans `tmp/` et
25 Mo de captures en plus). Les plus gros :

| Fichiers | Nombre | Poids |
|---|---|---|
| `canopy-*` (LiDAR HD des carreaux) | 565 | 2,3 Go |
| `mnh-*` (LiDAR HD de la ligne) | 274 | 1,1 Go |
| `buildings-*` | 564 | 0,5 Go |
| `mns-mnh-*` et `mns-canopy-*` (MNS corrélé) | 192 | 0,8 Go |
| `roads-*`, `relief-*`, `woods-*` | 1 834 | 0,6 Go |

2 527 fichiers et 2,25 Go ont été écrits depuis 12:18 UTC pour cette route.

**Sur une machine neuve** :

- finir les carreaux ne demande que ce qui manque : 296 carreaux et 47 lointains, téléchargés par la commande elle-même. Rien à copier ;
- refaire la ligne (étape 4) retélécharge son LiDAR et son relief : environ 1,5 Go pour les deux routes, un peu moins pour celle-ci seule (estimation) ;
- `make.py carreaux` dit les trous du LiDAR d'après les fichiers bruts : sans le cache, il annoncera « tiles not looked at: no raw file » pour les 215 carreaux
  déjà faits. Ce n'est pas une erreur ;
- copier le dossier évite tout cela, si 5,4 Go passent plus vite que le réseau de l'IGN.
