# Cahier du traceur — réseau des abeilles

« L'agent principal » est celui qui fusionne les PR, sur l'autre machine : on lui parle par le rapport, donc par la PR. **N'attends pas sa réponse** :
prends la solution la plus sûre qui tient les règles, écris « choix de l'agent », continue.

Règles permanentes pour tracer et fabriquer UNE route du réseau. Elles valent pour chaque route,
la première comme la quarantième. Dans ce document, `<kit>` est la racine du clone de `reprise-carto`, et « ton arbre » est
`<kit>/arbres/<id>`, sur la branche `feat/reseau-<id>`. Toutes tes commandes partent de ton arbre. Décidées par l'agent principal (game design), validées par OshOEz
dans leur esprit : « pas de tout droit, suis des fleuves, des vallées de montagne, passe par des
monuments ».

## 1. Ce qu'est une route

- Une route relie deux nœuds du réseau, dans le sens du voyage : vers Valensole.
- Un nœud est un point précis (lon, lat) partagé par toutes les routes qui y passent : le dernier
  point d'une route est exactement le premier point de la suivante. Les nœuds sont dans
  `referentiel/lignes/noeuds.json`. **Une route ne modifie pas ce fichier** : il lui est donné avant qu'elle commence (seule la branche
  `feat/reseau-noeuds` l'écrit). S'il te manque un nœud, arrête-toi et dis-le. Un nœud est un lieu qui a du
  sens, pas le centre géométrique de la commune. Paris : le point zéro des routes de France, sur le
  parvis de Notre-Dame (posé dans l'axe de la nef, à 60 m des tours : il ne bouge plus). Lyon : le premier point de la ligne
  `lyon-valensole` (ne pas le bouger). Vienne, Avignon et Manosque sont au milieu de cette ligne : leur nœud est l'un des points de son
  `trace.json`, recopié tel quel (Vienne et Manosque y portent leur nom ; pour Avignon, voir plus bas).
  **Avignon est un raccord** : la ligne jouée passe à 11 km à l'est de la ville. Le nœud `avignon` est donc son point le plus proche du palais des
  Papes, en pleine campagne ; la route qui y mène passe d'abord par le palais et le pont, en étape nommée, puis rejoint ce point (choix de l'agent).
- Une vallée se déclare par son cours d'eau. La BD TOPO n'a pas de ligne pour les crêtes ni pour les côtes : à la
  première route qui en a besoin, dis-le dans ton rapport avec ce que l'IGN offre, l'agent principal tranchera.
  Pour une côte, l'outil accepte la couche `limite_terre_mer` (nature `coast`), en morceaux sans nom : aucune route ne l'a encore essayée.
- Une route = un dossier `referentiel/lignes/<depart>-<arrivee>/` avec `trace.json` au format de
  `lyon-valensole` (`id`, `version`, `points: [lon, lat, nom|null]`), puis ce que la fabrique en tire. L'`<id>` est fait de lettres minuscules sans accent et
  de tirets, et se compose des clés des deux nœuds : `dieppe` et `rouen` donnent `dieppe-rouen`.
- Une route peut couvrir plusieurs tronçons de `referentiel/reseau.json` (`file.md` le dit). Chaque ville d'étape est alors un point nommé de
  `trace.json`, près d'un lieu qui a du sens, et ton rapport donne les kilomètres de chaque tronçon.

## 2. Un tracé intéressant (le cœur du travail)

1. Jamais de tout droit. Chaque tronçon suit un fil réel et le nomme : un fleuve, une rivière, une
   vallée, un canal, une côte, une grande allée de forêt, un aqueduc bâti (un bois n'est pas un fil, voir § 4 ;
   crêtes : à trancher à la première route concernée).
2. Le tracé passe par des lieux qu'on reconnaît d'en haut : cathédrales, châteaux, ponts, aqueducs,
   confluences, gorges, cols, lacs, belvédères, grands monuments des villes. Une abeille vole bas :
   on passe AU-DESSUS ou LE LONG, assez près pour le voir (moins de 300 m pour un monument).
3. Dans une grande ville, on entre par son fleuve et on enchaîne ses monuments.
4. On préfère la vallée à l'autoroute, la rivière à la zone industrielle, le village au lotissement.
5. Le détour a un prix : une abeille vole 25 km/h. Longueur du tracé entre 1,15 et 1,6 fois la
   distance à vol d'oiseau entre les deux nœuds (Lyon → Valensole fait 1,38). Au-delà de 1,6 :
   couper le détour le moins beau.
6. Rythme : en moyenne un lieu remarquable tous les 15 km, jamais plus de 30 km sans rien.
7. Chaque route a UNE idée qui la distingue des autres (son fleuve, son relief, sa lumière) :
   l'écrire en une phrase en tête de la feuille de route.

## 3. Les données

- Positions et géométries : uniquement les données IGN déjà utilisées par la fabrique
  (`fabrique/ign.py`, `referentiel/SOURCES.md`), sous Licence Ouverte. Suivre un cours d'eau, c'est
  suivre sa géométrie IGN, pas un dessin de mémoire.
- Ta mémoire sert à choisir où passer (quels monuments, quelle vallée), jamais à donner une
  coordonnée : chaque lieu est retrouvé dans les données IGN avant d'entrer dans le tracé.
- Aucune autre source de données. Aucune donnée dont
  la licence interdit la republication. Pas d'OpenStreetMap tant que ce n'est pas décidé.
- Les sources de ta route (éditions et dates par département, trous du LiDAR HD, corrections) vont dans `referentiel/lignes/<id>/sources.md`, sur
  le modèle des paragraphes « paris-sens » de `referentiel/SOURCES.md`, que tu ne modifies pas. `bilan.py <id>` (§ 6) te donne les dates.
- Le dépôt est public : aucun nom de personne, aucun nom de jeu, de film, de marque.

## 4. Les contrôles (un tracé paresseux ne passe pas)

L'outil de contrôle du tracé vit dans la fabrique (`fabrique/route.py`, `python3 fabrique/make.py trace <id>`).
`make.py ligne` et `make.py carreaux` refusent de fabriquer une route du réseau qui ne le passe pas. Il refuse une
route si (définitions précisées le 2026-12-27, après la relecture de la route 1) :

- **Tout droit.** Sur la ligne rééchantillonnée tous les 50 m (segments nuls ignorés), un tronçon de plus de 2 km
  tient dans un couloir de 30 m de part et d'autre de la droite qui joint ses deux bouts. Un zigzag de quelques
  mètres, des points doublés ou un arrondi des coordonnées ne changent donc rien à la mesure.
  Exception : un tronçon droit qui longe d'un bout à l'autre UN MÊME fil déclaré, à moins de 100 m, peut atteindre
  4 km, si ce fil est lui-même droit sur ce tronçon (il tient dans le même couloir de 30 m). C'est alors le fil qui
  est droit (un canal, une grande allée, un aqueduc), pas le tracé. Une rivière qui serpente autour d'une ligne
  droite, des ruisseaux qui la croisent ou deux fils mis bout à bout ne donnent pas cette exception.
  À savoir en dessinant : au bout d'un canal droit, tourne une centaine de mètres avant son extrémité ; un virage
  pris exactement au bout déborde du couloir et fait refuser le tronçon.
- **Longueur.** Le rapport longueur / vol d'oiseau sort de 1,15–1,6.
- **Les fils.** Moins de 60 % de la longueur est à moins de 400 m d'un fil déclaré, hors traversées de ville.
  Un fil ne compte que là où le tracé le suit d'une traite sur 2 km au moins : croiser cent ruisseaux et longer
  cent bosquets n'est pas suivre un fil. Les morceaux d'un même objet de l'IGN (un cours d'eau en plusieurs
  tronçons du même nom) font un seul fil ; deux objets différents n'en font jamais un. Un fil est un objet de l'IGN
  désigné par sa clé, et sa nature IGN doit être de celles du § 2.1 (cours d'eau, canal, plan d'eau, côte, allée,
  aqueduc visible) : une autoroute, une voie ferrée ou une ligne électrique ne sont pas des fils. L'outil
  affiche la nature et le nom IGN à côté du nom déclaré.
  Depuis le 2026-12-27 (4e relecture) : **un bois n'est plus un fil.** Une forêt est une surface, pas une ligne :
  la traverser suffisait à « suivre » sa lisière et celle de chaque clairière. Une forêt qui porte un nom reste
  un endroit où passer, pas un fil. **Un aqueduc enterré n'est pas un fil** non plus : un cours d'eau que l'IGN
  nomme « Aqueduc … » ne se déclare pas (celui de la Vanne fait 157 km sous terre de Paris à Sens) ; seul un
  aqueduc bâti, visible du ciel, se suit. **Une courte coupure ne casse pas la traite** : jusqu'à 100 m de suite
  à plus de 400 m du fil (un méandre coupé, un pont) ne séparent pas deux parties suivies du même fil ; ces 100 m
  ne comptent pas comme suivis. Si une route honnête de forêt ou de crête ne passe plus, dis-le dans le rapport
  avec la mesure : c'est à l'agent principal de trancher, pas à toi de contourner.
- **Les villes.** Une traversée de ville est déclarée entre deux lieux remarquables. Elle compte au plus 15 km,
  porte au moins un lieu remarquable déclaré tous les 3 km, et l'ensemble des traversées de ville ne dépasse pas
  20 % de la longueur de la route.
- **Le rythme.** Deux lieux remarquables consécutifs sont à plus de 30 km, ou la moyenne dépasse 15 km. Un lieu
  est un objet de l'IGN désigné par sa clé, dont la nature IGN est de celles du § 2.2 : édifice religieux, château,
  fort, tour, monument, arc, moulin, phare ; pont, viaduc, aqueduc ou barrage qui porte un nom ; lac, étang, cascade,
  confluence, source qui porte un nom ; col, gorge, sommet, cirque, falaise, belvédère qui porte un nom ; parc, jardin
  ou site classé comme lieu de culture ou de visite ; île qui porte un nom. Un nom ne suffit pas : une école, un
  lieu-dit, un bâtiment ordinaire ou un pont sans nom ne sont pas des lieux remarquables ; un monument aux morts,
  une stèle, une croix ou un calvaire non plus, même si l'IGN les range parmi les monuments. Une clé ne compte
  qu'une fois, et des lieux à moins de 300 m les uns des autres le long de la ligne comptent pour un seul : un
  château, sa chapelle et son parc sont un lieu.
  Depuis le 2026-12-27 (4e relecture) : un monument, un mégalithe ou un vestige doit porter un nom dans l'IGN
  (82 monuments sans nom ni détail passaient autour de la route 1), et une borne n'est pas un lieu remarquable.
- **La distance.** Un lieu remarquable déclaré est à plus de 300 m du tracé.
- **Les nœuds.** Les extrémités ne sont pas exactement les nœuds de `noeuds.json`. Un nœud écrit ne bouge plus :
  aucun outil ne réécrit `noeuds.json` à partir d'un tracé.

Chaque seuil est tenu par un test qui échoue si on le déplace, même de peu.

Les seuils sont des choix de l'agent principal : si un seuil est faux pour une route (plaine sans
rivière, par exemple), ne le contourne pas : dis-le dans le rapport, avec la mesure, et propose la
valeur. Ne baisse jamais un seuil toi-même pour faire passer une route.

Puis les contrôles qui existent déjà : `make.py ligne <id> --controle`, `make.py carreaux <id>`, les tests du dépôt et de la fabrique, tous lancés
par `node outils/check.mjs`. Celui-ci refuse une ligne sans tous ses carreaux, un carreau qu'aucune ligne ne demande, et moins de 101 emplacements
d'objets sur une ligne (il y en a 3 à 4 par km : une route de moins de 35 km risque d'être refusée ; dis-le, ne le contourne pas).

**Le budget du moteur** : 450 000 triangles et 150 appels de dessin par image. Tu le mesures et tu l'écris, **même s'il est dépassé** : un carreau trop
lourd se signale, il ne se cache pas, et tu n'enlèves ni un arbre ni une maison pour passer. Repère, refait le 2026-12-28 au pas de 100 m avec le moteur
allégé : Paris → Sens monte à 380 301 triangles et 133 appels, Chartres → Paris à 408 198 et 129, aucune vue au-dessus. (Avant cet allègement,
Paris dépassait : 875 591.) Une grande ville qui dépasse n'arrête pas la route : donne le kilomètre, la vue et le carreau.

## 5. Ce que tu rends pour chaque route

Tout est commité sur `feat/reseau-<id>`, un commit par changement cohérent, messages en français, jamais `--no-verify`. **Tu ne pousses rien et n'ouvres
aucune PR** : le chef le fait après la relecture. La branche part de `origin/dev`, une route par branche.

1. **Dans `referentiel/lignes/<id>/`** : `trace.json`, `fils.json`, `ligne.json`, `lieux.json`, `carreaux.json`, `emplacements.json`, `sources.md`, et les
   nouveaux carreaux dans `referentiel/carreaux/` et `referentiel/lointain/`.
2. **`feuille-de-route.md`**, au même endroit : l'idée de la route en une phrase, puis la liste des tronçons (km de début, km de fin, le fil suivi) et des
   lieux remarquables (km, nom, distance, ce qu'on voit), en français avec accents. Modèle : celle de `paris-sens`.
3. **Dans `docs/reseau/<id>/`**, pour voyager avec la PR (Git ne suit ni `fabrique/bruts/` ni `.superpowers/`), 1,5 Mo en tout au plus :
   - `rapport.md` : ce qui est fait, les mesures du contrôle, les nombres (km, km de chaque tronçon, carreaux faits et partagés, octets, durées), le
     budget, ce qui n'est pas vérifié, les doutes, ce qu'il faudra reporter dans les fichiers communs ;
   - `controle.jpg` : l'image de contrôle de `--controle` ;
   - `carte.jpg` : le tracé sur la carte de l'IGN ;
   - six captures du moteur réparties sur la route, `km-026.jpg` : ses plus beaux lieux, et l'endroit le plus lourd.
   Le relecteur y ajoutera `relecture.md`.

Tu ne modifies aucun autre fichier. Une exception : une droite de plus de 2 km le long d'un canal se déclare dans `ALLOWED` de
`fabrique/tests/test_route.py`, une ligne de plus pour ta route, dite dans ton rapport. Ni `noeuds.json`, ni `reseau.json`, ni `SOURCES.md`, ni les
traductions, ni `docs/passation.md` (malgré `AGENTS.md`), ni le code.

## 6. Comment travailler

Chaque commande que tu lances repart d'un terminal neuf : redéfinis `TMPDIR` et les raccourcis (`D`, `jpg`) dans la même commande que ce qui s'en sert.

### Dessiner

`<kit>/docs/carto/outils/dessin.py` (son en-tête dit tout) lit les données de l'IGN par `fabrique/ign.py` :

```sh
export TMPDIR=$PWD/fabrique/bruts/tmp
python3 <kit>/docs/carto/outils/dessin.py autour 1.078 49.923 5    # fils et lieux acceptés à moins de 5 km d'un point, avec leurs clés
python3 <kit>/docs/carto/outils/dessin.py lieux <id>               # lieux à moins de 300 m du tracé, prêts pour fils.json
python3 <kit>/docs/carto/outils/dessin.py carte <id> 0 25          # le tracé sur la carte de l'IGN, du km 0 au km 25, en PNG
```

1. Choisis l'idée, les fils et les lieux ; retrouve-les par `autour` (longitude d'abord, 10 km au plus à la fois ; les coordonnées des villes sont dans
   `referentiel/reseau.json`). Le nom officiel d'une rivière est celui de l'IGN.
2. Écris le tracé dans un petit programme à toi, `fabrique/bruts/tmp/trace.py` : une suite de points et de rivières, que `write()` adoucit et range
   dans `trace.json` (exemple en tête de `dessin.py`). Lance-le par `PYTHONPATH=<kit>/docs/carto/outils python3 fabrique/bruts/tmp/trace.py`. Les deux bouts sont ceux de `noeuds.json`, au chiffre près.
3. Écris `fils.json` (format en tête de `fabrique/route.py`, exemple dans `paris-sens`) : `threads`, `landmarks`, `towns`.
4. `python3 fabrique/make.py trace <id>` : corrige jusqu'à ce qu'il ne reproche plus rien.
5. Regarde tout le tracé, par morceaux de 25 km. S'il a l'air d'une règle posée sur la carte, recommence.

### Fabriquer

La fabrication est longue : environ 45 s par km pour les carreaux, 12 à 20 s par km pour la ligne. Elle attend surtout l'IGN, exprès. Lance-la en
arrière-plan, l'une après l'autre ; une commande coupée se relance telle quelle, les carreaux finis sont gardés :

```sh
sh <kit>/docs/carto/outils/fabriquer.sh <id> ligne --controle    # journal : fabrique/bruts/tmp/ligne.log
sh <kit>/docs/carto/outils/fabriquer.sh <id> carreaux            # journal : fabrique/bruts/tmp/carreaux.log
```

- Regarde l'image de contrôle entre les deux : un pic du vol est souvent une grue ou une antenne vue par le LiDAR. Déplace alors le tracé.
- Une « HTTP Error 502 » est une panne passagère du service : `fabriquer.sh` relance seul, cinq fois. Tout autre échec l'arrête : lis la fin de son
  journal. Une « 429 » : attends dix minutes, relance, et écris-le dans ton rapport.
- `relief: no data` : un trou du relief de l'IGN (ou la mer). Déplace le tracé, ou arrête-toi et dis-le.
- LiDAR HD vide : la fabrique le comble seule par le MNS corrélé et l'annonce. Recopie ces kilomètres dans `sources.md`.
- Jamais `--refaire` : il écraserait des carreaux déjà dans `dev`.
- Deux bords qui ne se joignent pas (`npm test` donne les deux carreaux) : l'IGN a rendu deux altitudes pour un même point. Corrige à la main un
  carreau **de ta route**, jamais un carreau de `dev`, relance `make.py carreaux` et note-le dans `sources.md`, sur le modèle du tableau de `SOURCES.md`.
- Tu modifies `trace.json` après la ligne : refais la ligne, puis les carreaux, et supprime les carreaux que plus aucune ligne ne demande
  (`npm test` les nomme).

### Mesurer et photographier

```sh
python3 <kit>/docs/carto/outils/bilan.py <id>                       # poids, carreaux partagés, sources et dates
node <kit>/docs/carto/outils/budget-ligne.mjs <id> 100              # toutes les vues, un lieu tous les 100 m : quelques minutes, tous les cœurs
npm run build && node outils/capture.mjs --page mesure --ligne <id> --km 0.5,26,62
D=docs/reseau/<id>; mkdir -p $D; jpg() { sips -s format jpeg -s formatOptions 60 -Z $3 $1 --out $2; }
jpg fabrique/bruts/captures/reseau-<id>-bureau-026.png $D/km-026.jpg 1000    # une par capture
jpg fabrique/bruts/controle.svg $D/controle.jpg 1600
python3 <kit>/docs/carto/outils/dessin.py carte <id> && jpg fabrique/bruts/carte-<id>.png $D/carte.jpg 1600
```

- `node outils/budget.mjs` ne sert pas ici : il compte toutes les lignes et s'arrête en erreur sur `noeuds.json`.
- Une capture qui tombe sur « Target crashed » : relance-la une fois, la machine était chargée. Regarde chaque image toi-même.
- Un code 1 du budget ou des captures pour le seul dépassement est un résultat, pas une panne.

### Le reste

- Tu peux lancer tes propres sous-agents (modèle Opus) : un par recherche de lieux, un pour un regard neuf sur le tracé avant la fabrication. Tu
  restes responsable du résultat.
- Commite le tracé dès qu'il passe le contrôle, la ligne quand elle est faite, puis les carreaux, puis les documents.
- Finis par `node outils/check.mjs`, vert, sur un arbre sans rien en attente. Il est rouge tant que les carreaux ne sont pas tous là : c'est normal.
- `/tmp` ne sert jamais : `TMPDIR` dans ton arbre, comme plus haut.
- Ne touche à aucun autre arbre de travail que le tien. N'arrête que les programmes que tu as lancés.
- Un doute de game design (où passer, quoi montrer) : tranche, note « choix de l'agent », continue.

## 7. Les gares et les villages d'une route

**Il te faut l'outil** : `outils/villages.mjs`, dans ton arbre, avec `npm ci` déjà fait. S'il n'y est pas, ne pose **aucune** gare, n'écris aucun `villages.json`, et dis-le dans ton rapport. Les routes déjà fabriquées sans gares sont reprises par
**un seul** traceur, que l'agent principal désigne : si ce n'est pas toi, n'y touche pas.

L'ordre du travail, en cinq commandes, lancées depuis la racine de ton arbre (il ne lit que des fichiers, aucun réseau) :

```sh
node outils/villages.mjs <id> --autour 60000    # une par gare à poser : ce qu'il y a dessous, 1 km de part et d'autre. 25 à 40 s
node outils/villages.mjs <id> --options         # villages.json écrit sans les sortes : il les propose toutes, avec la répartition. 10 s
node outils/villages.mjs <id>                   # les sortes recopiées : il écrit sites.json
node outils/villages.mjs <id> --image           # une vue de dessus par village, à regarder
node outils/villages.mjs <id> --controle        # refuse, une phrase par faute, code 1 ; ou « every check holds », code 0
```

L'outil parle anglais, comme le code. Il ne modifie jamais `villages.json` ni la feuille de route : c'est toi.

Une gare est un point de la ligne ; un village abeille est posé dessous, sur ce que le terrain offre. Tu dis ce qu'il y a et où ; jamais comment le dessiner. Mot d'OshOEz : « garder un ensemble cohérent (pas trop en l'air, pas trop à terre, des innovations, des
nouveautés). Une réflexion globale et non locale ».

### 7.1 Poser les gares

1. La ligne et ses carreaux d'abord, contrôlés. Les gares ne changent jamais le tracé.
2. **La première gare est au premier point de la route**, `s` = 0. Ce point est un nœud, il ne bouge pas. Si le contrôle y trouve un virage trop fort ou une zone trop petite, il le signale sans refuser : écris-le dans ton rapport et continue.
3. **Combien de gares** : divise la longueur par 25 km et arrondis au-dessus ; c'est le nombre d'écarts, donc de villages, le premier compris. Exception : une route de 25 à 30 km n'a qu'un écart, d'un seul tenant. Une route de 28 km a un village ; de 44 km, deux ; de 114 km, cinq au moins. Tu peux en mettre plus, tant qu'aucun
   écart ne descend sous 15 km. `--options`, sur une route sans `villages.json`, donne les deux bornes : « chartres-paris has no villages.json yet. 114.2 km: 5 to 7 villages, the first at 0 ».
4. Chaque gare est près d'un lieu qui vaut le détour, choisi parmi tes lieux remarquables : confluence, pont, château, relief, bord d'une ville. À côté du monument, jamais au-dessus : on doit le voir. La commune citée passe à moins de 3 km le long de la ligne.

   **Découpe d'abord, cherche ensuite.** Pose des repères au crayon avant de lancer `--autour`. Exemple, 114,2 km : cinq villages, donc cinq écarts de 22,8 km en moyenne, soit des repères à 0 ; 22,8 ; 45,7 ; 68,5 ; 91,4, et le bout à 114,2. Tire chaque repère vers ton lieu remarquable le plus proche : Maintenon (22), Rambouillet (45),
   Chevreuse (68), Versailles (92). Vérifie les écarts, dernier compris : 22 ; 23 ; 23 ; 24 ; 22,2, tous entre 15 et 25. Alors seulement, lance `--autour` à chacun. Plus la moyenne est près de 25, moins tu as de jeu : prends un village de plus si une gare te bloque.
5. **Choisis la gare en regardant ce qu'il y a dessous** : `node outils/villages.mjs <id> --autour <s>` essaie tous les 20 m, jusqu'à 1 km de part et d'autre, et donne pour chaque endroit les sortes permises et les contrôles qui passent. Préfère celui qui en permet plusieurs, et celle qui manque à ta route. Le long d'un fleuve, écarte-toi parfois
   de l'eau : sinon toute la route est sur pilotis. Ce qu'il répond :

   ```text
   Named near 60.0 km: Melun (commune, 57446), Maincy (commune, 60753).
   *    59180  void  12.7  turn  4.6  zone 1194  drop  14  clearing, canopy, air
        59200  void  39.1  turn  5.1  zone 1190  drop  13  clearing, canopy, air
   ```

   Le nombre après l'étoile est `s`, à recopier dans `villages.json`. `air`, à la fin d'une ligne, dit qu'un village en l'air y a la place. **`*`** : tous les contrôles du lieu passent et le sol porte autre chose que l'air ; ici, à 59200, la ligne tourne trop. `void` : le vide sous la gare, en mètres. `turn` : le virage, en degrés. `zone` : mètres jusqu'au bord des carreaux. `drop` : de combien le sol
   tombe autour, à 150 m ; un grand nombre fait un beau village en l'air. En tête, ce qui porte un nom à côté, avec le `s` où la ligne en passe le plus près : pour une commune, c'est ce nombre qui doit être à moins de 3 km de ta gare. **Une commune n'a parfois qu'un seul point**, même très étendue : Versailles n'a que 93001, alors que la ligne y entre dès 86592. Une gare à 88000, pourtant dans la commune, est donc refusée : rapproche-la de ce point, ou cite une
   autre commune de la liste. L'écart entre deux gares n'est pas contrôlé ici.
6. **Une fois la route en production, une gare ne bouge plus** : des abeilles y dorment.

### 7.2 Choisir la sorte de chaque village

| Étage | Sorte | Il faut dessous |
|---|---|---|
| En bas | `clearing` | un sol sec et dégagé, presque plat |
| | `mast` | la même chose, plus de 60 m plus bas |
| | `stilts` | une rivière, un lac, un étang |
| | `barge` | un plan d'eau d'au moins 60 m de large |
| Entre deux | `roofs` | des toits |
| | `canopy` | des arbres serrés |
| | `ledge` | une pente raide |
| En haut | `air` | rien de ce qui précède, ou une grande vue |

1. Écris `villages.json` sans les sortes, puis lance `node outils/villages.mjs <id> --options` : il mesure chaque gare et propose une sorte pour toutes (deuxième colonne ; ensuite, ce que le terrain permet : la passerelle, le trajet, les maisons qui tiendraient). Il tient compte des lignes déjà faites, de toutes les routes qui finissent à ton premier nœud et de celle qui part du dernier.

   ```text
   vienne          air       drop 114 m   canopy (gangway 9, ride 14.3, 8 homes)  ledge (gangway 0, ride 32.0, 31 homes)
   The rule: 16 villages, low 44 %, between 44 %, in the air 13 %. In range.
   The network with this line: low 44 %, between 44 %, in the air 13 %. In range.
   Emblems still free: nothing.
   ```

   « the rule gave way at … » : le terrain n'a pas permis de tenir la règle à cette gare. Déplace-la, ou sa voisine.

   **Quand l'air n'a pas de place** (« no room in the air », ou pas de `air` dans `--autour`) : un arbre ou un toit monte jusqu'aux planchers suspendus. Prends une sorte du sol s'il y en a une ; l'outil n'y propose jamais `air`. S'il n'y en a pas non plus (« nothing holds there, not even in the air »), ou si tu tiens à un
   village en l'air, glisse la gare de 20 à 100 m : le plus souvent cela suffit (à 66040 sur `chartres-paris`, 20 m).
2. Recopie sa proposition. Tu peux t'en écarter **une fois par route**, pour une autre sorte permise, si le lieu ou le nom l'appelle : écris pourquoi dans la feuille de route. L'outil ne compte pas ces écarts : `--options` les montre (« villages.json says … »), à toi de n'en faire qu'un.
3. Regarde la répartition qu'il affiche. Vise la fourchette. Entre la fourchette et la limite, cela passe si une phrase de la feuille de route dit pourquoi. Au-delà de la limite (« OVER THE LIMIT »), déplace une gare (7.1, point 5), jamais le seuil.
   **La phrase a une forme fixe**, sinon le contrôle ne la voit pas : une ligne de `feuille-de-route.md` qui commence par `Écart <mot> :`, suivi de la raison, en trois mots au moins (le gras et la minuscule sont acceptés). Le contrôle te donne le mot : `low` (en bas), `middle` (entre deux), `high` (en l'air), une sorte, ou `kinds` (sortes différentes). Exemple : `Écart low : la vallée est nue du
   km 60 au km 110, il n'y a ni bois ni toits sous la ligne.` La ligne du réseau (« The network with this line ») est pour information.

| Villages sur la route | En bas | Entre deux | En l'air | Une même sorte | Sortes différentes |
|---|---|---|---|---|---|
| 8 et plus | 35 à 50 % ; limite 60 % | 35 à 55 % ; limite 25 % | 5 à 15 % | 30 % au plus | cinq au moins |
| 4 à 7 | un au moins | un au moins | un au plus | deux fois au plus | trois au moins |
| 2 ou 3 | — | — | aucun, sauf si rien d'autre ne tient | une fois | toutes différentes |
| 1 | — | — | idem | — | — |

Jamais deux fois la même sorte de suite, ni d'une route à la suivante. Et un seul grand mât (`mast`) par route. Si le terrain ne le permet nulle part, ne force rien et ne change pas le seuil : écris-le dans le rapport, avec la mesure ; le contrôle reste rouge et l'agent principal tranche.

**Une sorte neuve ?** Si ta route a un terrain qu'aucune sorte ne raconte (une dune, un col, une écluse, un grand pont), propose-en **une**, pas plus : le terrain en termes mesurables dans les données de l'IGN, et ce qu'elle apporte de neuf au joueur en une phrase. En attendant, donne au village une
sorte existante. L'agent principal tranche.

### 7.3 Le nom, et l'emblème s'il y en a un

- **Le nom** est inventé : un trait du vrai lieu et un mot d'abeille (miel, cire, nectar, pollen, alvéole, essaim, propolis, dard). Unique sur tout le réseau. Pas de « Le », « La » ni « Les » en tête. Ni nom de personne, ni marque, ni nom de jeu ou de film. Si un lieu réel porte déjà ce nom, changes-en.
- **L'emblème est facultatif.** Sans lui, le village a la ruche en paille de tous les villages, et rien ne manque. Si une idée s'impose, note-la dans la feuille de route : un objet de 2 à 3 m qui fait comprendre le nom sans le lire. N'écris une clé dans `villages.json` que si elle est dans la liste « Emblems still free » de `--options`. Aujourd'hui cette liste est vide : Lyon → Valensole a pris les seize. N'écris donc pas `emblem`.

### 7.4 Ce que tu écris

`referentiel/lignes/<id>/villages.json`, dans l'ordre du voyage (deux entrées inventées pour l'exemple) :

```json
[
  { "id": "fontainebleau", "s": 78300, "name": "Cire-la-Forêt", "place": "Fontainebleau", "kind": "canopy" },
  { "id": "sens", "s": 156490.2, "name": "Pollen-sur-Yonne", "place": "Sens", "end": true }
]
```

- `id` : lettres minuscules et tirets. `s` : mètres le long de la ligne ; `0` pour la première, et pour la dernière le `length` de `ligne.json`, au chiffre près. `place` : la commune, telle que l'IGN l'écrit.
- **La dernière entrée est le bout de la route** (`"end": true`, sans `kind` ni `emblem`) : on y arrive, on n'y dort pas. Elle recopie `id`, `name` et `place` du premier village de la route suivante. Elle seule échappe à la règle « unique sur le réseau », et le contrôle vérifie qu'elle est identique à ce premier village dès qu'il existe. Si
  la route suivante n'est pas encore faite, invente ces trois valeurs : elle les reprendra.
- `sites.json`, à côté, est écrit par `node outils/villages.mjs <id>`. Il porte les places des planchers et, là où un arbre bouche la vue au repos derrière elle, `turn` : de combien de degrés le joueur peut la tourner. Ne le modifie jamais à la main. Relance la commande dès que tu changes une gare, une sorte, la ligne ou un carreau.
- Dans `feuille-de-route.md`, un tableau : km, nom, commune, sorte, autres sortes possibles, pourquoi. Et la répartition obtenue, en face de la fourchette.

### 7.5 Les contrôles

`node outils/villages.mjs <id> --controle` refuse, pour chaque gare, et dit laquelle (« twice in a row, at valence: move the station, or take another kind that holds there ») :

| Contrôle | Seuil |
|---|---|
| Première gare et bout | à `s` = 0 ; à la longueur exacte de la ligne ; `"end"` sur la dernière entrée, et elle seule |
| Écart avec la suivante | 15 à 25 km ; jusqu'à 30 si la route n'a qu'un écart |
| Commune citée | à moins de 3 km le long de la ligne |
| Vide sous la gare, de 2 m à droite à 10,5 m à gauche | 5,5 m au moins |
| Virage, sur les 40 m autour | 5° au plus (signalé seulement à la première gare) |
| Zone de vol libre : du village au bord des carreaux présents | 900 m au moins (signalé seulement à la première gare) |
| Sorte | permise par le terrain ; jamais deux de suite ; plafonds et limites tenus ; hors de la fourchette, une phrase « Écart … : » dans la feuille de route |
| `id`, nom, emblème | un nom à chaque entrée ; uniques sur le réseau, sauf la dernière entrée ; emblème connu |
| `sites.json` | à jour |

« note, not refused » : à recopier dans le rapport, sans plus. Puis `node outils/check.mjs`.

Regarde aussi chaque village : `node outils/villages.mjs <id> --image` écrit `fabrique/bruts/villages/<village>.svg`, une vue de dessus par gare, 80 m de côté (ajoute l'`id` d'un village pour n'avoir que lui ; `sips -s format png x.svg --out x.png` en fait une image sur Mac), avec ce que disent les carreaux (bâti, routes, eau, arbres, pente) et, par-dessus, la ligne, la passerelle et les planchers. Le sens du voyage est vers le haut ; le nombre écrit dans un plancher est le vide dessous, jusqu'au point le plus bas. Un plancher qui a l'air mal
posé se signale dans le rapport.

### 7.6 Ce que tu rends, et ce que tu ne touches pas

- Commits sur `feat/reseau-<id>`, comme au § 5 : `villages.json`, `sites.json` et la feuille de route.
- Tu ne modifies pas `referentiel/SOURCES.md` (§ 5) : donne la ligne dans ton rapport (« villages inventés pour Hyperbzz ; places calculées depuis les carreaux par `outils/villages.mjs` »).
- Dans le rapport : le nombre de villages, la répartition, ce qui n'a pas tenu, la sorte proposée s'il y en a une.
- **Tu ne touches pas à `referentiel/reseau.json`.** L'agent principal met à jour l'état et les kilomètres du tronçon quand il fusionne ta route ; la carte du panneau le lit toute seule. Donne-lui dans le rapport les deux valeurs : l'état et les kilomètres.
