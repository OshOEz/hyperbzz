# Rapport de `sisteron-valensole`

**La route est prête, avec un défaut du moteur à trancher aux Mées** (premier défaut de la liste). Tracé, ligne, 191 carreaux, 60 carrés
lointains et documents sont faits ; `make.py trace` ne reproche rien, `node outils/check.mjs` est vert et aucune vue ne dépasse le budget du moteur.

L'idée : descendre la Durance jusqu'aux Pénitents des Mées, puis passer derrière eux et finir de plateau en plateau, par les ravins, jusqu'à la lavande.

## Les mesures du contrôle (`make.py trace`)

| Mesure | Valeur | Limite |
|---|---|---|
| Longueur | 62,4 km, 1,56 fois le vol d'oiseau | 1,15 à 1,6 |
| Plus long passage tout droit | 1 700 m | 2 000 m |
| Part qui suit un fil | 79 % | 60 % au moins |
| Traversées de ville | aucune | 20 % |
| Lieux remarquables | 20, en 16 endroits : un tous les 3,9 km | un tous les 15 km |
| Plus long passage sans lieu | 10,1 km, de la chapelle Saint-Roch des Mées (km 28) à Puimichel (km 38,1) | 30 km |
| Plus fort virage du tracé | 27,9 degrés, au km 35,6 | 30 degrés (`commun/line.test.ts`) |

Ce dernier nombre est l'angle entre deux segments du tracé, que des points rapprochés rendent petit. **Le demi-tour des Mées est plus serré** (km 27,4 à
27,6) : sur la ligne, le cap y tourne de 52 degrés en 100 m et de 133 degrés en 300 m, contre 33 et 77 au plus sur les lignes déjà faites (mesures de la
relecture). À 25 km/h, cela fait moins de 4 degrés par seconde.

Les fils : la Durance 27 %, le ravin de la Combe 9 %, le canal E.D.F. 8 %, le torrent de Puimichel 8 %, le ravin du Vaudonnier 8 %, le ruisseau
Notre-Dame 7 %, la Bléone 5 %, le Rancure 5 %, le ravin de l'Algérie 4 %, le ravin des Allemands 3 %.

La route couvre un seul tronçon de `reseau.json`, Sisteron → Valensole : du km 0 au km 62,4.

## Les virages, corrigés

Le premier tracé avait 39 coudes de plus de 30 degrés, jusqu'à 65 degrés avant le Vaudonnier, et un test du dépôt le refusait. Ils ont été adoucis par
programme. Le nouveau tracé a 496 points au lieu de 441 et passe à 16,4 m au plus des anciens. La route est la même : elle perd 0,2 km, garde ses fils, ses
lieux et ses carreaux. Le lieu qui s'éloigne le plus est le château de Malijai, de 146 à 160 m. La ligne a été refaite ; les kilomètres, le budget et les
images de ce rapport sont ceux du nouveau tracé.

## Le profil du vol

Regardé sur `controle.jpg` et relu point par point. Le vol va de 410 à 846 m, 1 421 m de montée en tout.

- **Aucun pic isolé** qui ferait penser à une grue ou à une antenne. Les bosses suivent le relief : le rocher de la tour de Volonne (km 13,3), le bord
  du plateau de Puimichel et son point haut (km 32,1), la crête de Puimichel (km 37,4), l'éperon d'Entrevennes (km 46), le col vers le Vaudonnier (km 47,8),
  le bord du plateau de Valensole (km 55).
- **Aucune marche** : la pente du vol ne dépasse jamais 15 m pour 100 m, la limite de la fabrique.
- **Des passages hauts**, là où le sol monte ou descend plus vite que cette pente. Au-dessus du sol, des arbres et des toits, la hauteur médiane est de
  16 m ; elle atteint 107 m au km 45,5, avant Entrevennes, 90 m au km 54,6, avant le bord du plateau, 85 m au km 32,7, où elle franchit un ravin, et
  76 m au km 13,4, après la tour de Volonne.
- **Aucune plongée dans le décor** : le vol reste partout au-dessus de ce que la fabrique a relevé, 5,5 m au moins (km 9,2).
- **Des cimes frôlées** : les arbres que le moteur sème dans un bois montent plus haut que ce relevé. Du km 18,31 au km 18,33, elle vole à 9 m du sol dans un
  bois dessiné jusqu'à 9,2 m ; au km 34,3, il reste 2,3 m. Rien ne la traverse sur les images de la relecture.

## Ce qui est fabriqué

| | |
|---|---|
| Ligne | 625 points ; 64 communes, 63 reliefs, 52 bâtiments, 24 eaux |
| Emplacements d'objets | 210 (68 berges, 18 toits, 124 arbres), au moins 101 demandés |
| Carreaux | 191 : 177 faits, 14 partagés avec `lyon-valensole`, autour de Valensole |
| Carrés lointains | 60 : 14 faits, 46 partagés avec `lyon-valensole` |
| Poids ajouté | 14,8 Mo (14,6 de carreaux, 0,2 de lointain), soit **0,24 Mo par km** |
| Carreau le plus lourd | `935_6348`, à Sisteron : 200 Ko |
| Durées | carreaux : 53 min en deux essais, le premier arrêté par une erreur 400 passagère de l'IGN ; ligne : 4 min au premier tracé |

- **Le plus grand écart sans emplacement d'objet est de 4 125 m, à partir du km 47,7** : la descente du Vaudonnier, dans la forêt. Elle n'a ni maison, ni
  berge retenue, et presque aucun arbre isolé : ceux d'un bois ne sont pas listés un par un. Un second écart, de 2 957 m, commence au km 29, pour la même
  raison, dans le ravin de la Combe.
- **LiDAR HD** : un seul carreau, `936_6346`, tient des hauteurs du MNS corrélé, sur 737 m² (0,07 %), à 300 m du km 2,5.
- **Arbres inconnus** : aucun dans les 177 carreaux faits. Les 14 carreaux déjà dans `dev` n'ont pas été regardés par la fabrique, faute de fichier brut ;
  ils citent tous le LiDAR HD et portent tous des arbres.

## Les gares

Trois villages pour 62,4 km, tous les 16,6 à 24,5 km ; le tableau est dans la feuille de route. `node outils/villages.mjs sisteron-valensole --controle` : « 3 villages, every check holds ».

| | En bas | Entre deux | En l'air | Une même sorte | Sortes différentes |
|---|---|---|---|---|---|
| Obtenu | 33 % (1) | 67 % (2) | 0 % (0) | une fois | 3 |
| Règle, 2 ou 3 villages | — | — | aucun, sauf si rien d'autre ne tient | une fois | toutes différentes |

- **Les sortes** : une s'écarte de la proposition de l'outil. À Entrevennes, le grand mât aurait été le onzième du réseau, pour dix permis ; le village est dans les arbres, au km 45,8. Place choisie après la relecture.
- **Les voisins** : les deux routes qui arrivent à Sisteron finissent dans les arbres (`canopy`) ; le premier village d'ici est sur pilotis. À Valensole, les quatre arrivées finissent chacune par une autre
  sorte : `lyon-valensole` sur les toits, `nice-valensole` en clairière, `toulon-valensole` sur pilotis, celle-ci dans les arbres.
- **Ce qui n'a pas tenu** : une gare au pied même des Pénitents. Du km 24,6 au km 24,8 aucune place libre n'a été trouvée, puis il n'y a qu'une clairière de quatre ou cinq maisons, et au-delà du km 25 l'écart avec Sisteron serait trop long. Aux Mées, il n'y a pas
  de place en l'air.
- **Vues de dessus, toutes regardées** : aux Mées, la passerelle fait 16 m, au-dessus du canal.
- **Les arbres** : un outil d'atelier, hors du dépôt, qui compare chaque plancher aux cimes et aux toits tels que le moteur les dessine, ne trouve aucun plancher dedans. L'outil du dépôt, seul, ne le voit pas pour une clairière ou une corniche.
- **Pas vérifié** : les villages n'ont été vus que de dessus, pas dans le jeu. L'absence d'un lieu réel du même nom n'a pas été cherchée.
- **Aucune sorte neuve** proposée, aucun emblème.
- **La ligne pour `SOURCES.md`** : « `sisteron-valensole/villages.json`, `sites.json` : villages inventés pour Hyperbzz ; places calculées depuis les carreaux par `outils/villages.mjs` ».
- **Pour `reseau.json`** : Sisteron → Valensole, état et kilomètres inchangés, 62,4 km.

## Le budget du moteur

Remesuré par `budget-ligne.mjs` au pas de 100 m, sur la nouvelle ligne et le moteur de `dev` repris : 624 lieux, sur cinq tailles d'écran, puis 159 lieux
pendant qu'un niveau de détail en remplace un autre. **0 vue au-dessus** de 450 000 triangles ou de 150 appels.

| Pire vue | Valeur | Où |
|---|---|---|
| Triangles | 406 170 | km 49,6, carreau `943_6318`, ordinateur : la forêt du Vaudonnier |
| Appels de dessin | 134 | km 13,4, carreau `941_6339`, ordinateur et téléphone couché : Volonne |

## Ce qui se voit dans le jeu

Douze images reprises sur la nouvelle ligne, toutes regardées ; six sont ici. Aucun trou dans le relief proche, aucun bâtiment flottant, aucune erreur de
console.

| Image | Ce qu'on voit |
|---|---|
| `km-000.jpg` (km 0,3) | Le départ sur la Durance, sous la montagne de la Baume ; la citadelle est dans le dos ; un ruban clair sur l'eau |
| `km-021.jpg` (km 21,2) | La Bléone avant Malijai ; des arbres dans l'eau et un ruban clair |
| `km-026.jpg` (km 26,3) | Les Pénitents des Mées, à gauche ; image reprise après la correction : plus rien ne dépasse la crête, il reste une colonne étroite tout au bout de la barre |
| `km-038.jpg` (km 37,9) | Puimichel, le village perché, et les premières lavandes au loin |
| `km-050.jpg` (km 49,6) | L'endroit le plus lourd : la descente du Vaudonnier dans la forêt |
| `km-053.jpg` (km 53) | Brunet, étagé au-dessus de l'Asse |

Les six autres : le lac de Saint-Lazare (km 2,9), Volonne (km 13,4), l'entrée de Château-Arnoux (km 14,5), Entrevennes (km 45,9), les lavandes du plateau de
Valensole (km 56) et le vallon avant Valensole (km 61,3).

Les défauts. Le premier était en partie à la portée de la route, et c'est corrigé ; les autres viennent du moteur ou des données :

1. **De fausses tours aux Mées, corrigées en partie** (km 27 à 27,1). La BD TOPO donnait 31,5 à 58 m à sept petits bâtiments au pied de la falaise. Ce rapport
   disait ce défaut hors de portée : c'était faux, le carreau `938_6330` est propre à la route. Les sept ont maintenant la hauteur que mesure le LiDAR, 3 à
   5,5 m (tableau dans `sources.md`). Leurs toits descendent de 9 à 37 m.
   **À TRANCHER : des colonnes restent collées à la falaise**, regardées au km 26,9 : un mur lisse qui sort par le haut de l'image, et une tour d'une huitaine
   d'étages. Les hauteurs n'y sont plus pour rien. Le moteur descend les murs jusqu'au coin de sol le plus bas et pose le toit au moins 2 m au-dessus du plus
   haut (`shapeOf`, `moteur/src/build/buildings.ts`). Or le sol, au pas de 5 m, monte de 16 à 56 m sous ces emprises de 6 à 11 m : les murs font encore 19 à
   58 m, contre 45 à 74 avant. Six voisins sont dans le même cas, avec 16 à 24 m de sol. Une route ne peut pas y toucher ; une piste, non
   essayée : ne plus suivre le coin le plus haut quand le sol monte bien plus que le bâtiment.
2. **Des rubans clairs sur la Durance et la Bléone** : le moteur dessine l'axe du cours d'eau à la même hauteur que la surface d'eau qui le contient, et les
   deux se mélangent (lu dans `moteur/src/build/ground.ts`, non essayé).
3. **Des arbres dans l'eau** : 2 531 arbres isolés sur 71 373 (3,5 %) sont dans une surface d'eau de la BD TOPO, dont 1 810 dans une eau intermittente, des
   graviers et des îles boisées que le moteur remplit d'eau.
4. **Le barrage de Saint-Lazare n'a pas de forme** (km 2,9) : on voit une route sur un talus, et deux petits pans d'eau en pente le long du talus.
5. **Un carré de forêt sans arbres au loin**, vu au km 32,5 sur l'ancienne ligne : le moteur ne garde les arbres que dans les trois carreaux les plus proches.

## Choix de l'agent

- Tout le tracé, et d'abord le passage derrière les Pénitents, puis par Puimichel, Entrevennes et Brunet, au lieu de suivre la Durance jusqu'à Manosque.
- L'adoucissement des virages, plutôt qu'un nouveau dessin.
- Aucune traversée de ville déclarée.
- La hauteur de sept bâtiments des Mées, corrigée à la main dans `938_6330` ; aucun arbre ni bâtiment enlevé, aucun autre carreau retouché.
- `lieux.json` garde les sept fausses hauteurs : la fabrique le tire du service de l'IGN, pas des carreaux, et une correction à la main serait perdue à la
  prochaine ligne. Le jeu y lit des bâtiments de plus de 30 m : un instant du journal peut donc y gagner une note de 5 à tort (`commun/moments.ts`).
- Les captures : trois montrent aussi un défaut (km 0,3, 21,2 et 26,3), pour qu'il soit jugé sur image.

Aucune droite n'a eu besoin d'une ligne dans `ALLOWED`.

## Doutes

- La longueur, 1,56 fois le vol d'oiseau, est près de la limite de 1,6.
- Les Pénitents, le plus beau lieu de la route, gardent des colonnes au km 26,9, tant que le moteur n'est pas changé.
- D'autres hauteurs y semblent trop grandes (km 27,1 à 28,1) : 10,7 à 19,5 m pour 4,6 à 9,5 m mesurés par la relecture. Elles ne sont pas corrigées.
- L'usine de Saint-Auban (km 17,5 à 19,5) a des bâtiments de 30 et 35 m à moins de 300 m de la ligne : la Durance oblige à passer là.
- Le prieuré de Ganagobie est à plus de 5 km : la route le perd.
- La citadelle de Sisteron, le premier lieu de la route, est derrière l'abeille au départ : `gap-sisteron` et `grenoble-sisteron`, qui y arrivent, la montreront mieux.
- Aux km 45,5 et 54,6, elle vole à près de 100 m du décor : on perd le ras des arbres. C'est l'effet de la limite de pente de la fabrique.
- L'église de Puimichel et le château d'Entrevennes sont à 4 m de la ligne : elle les survole, et les verra surtout avant et peu après.

## Ce qui n'est pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone. Entre les images, seuls les chiffres ont été contrôlés.
- L'arrivée à Valensole, l'église et la chapelle n'ont pas été vues : la page de mesure ne part pas plus près du bout que le km 61,3.
- Les images sont de jour, sans nuit ni pluie, prises sur une machine chargée : leurs temps d'image ne disent rien d'un téléphone.
- Le budget n'a pas été remesuré sur toute la route après la correction des sept hauteurs. Au km 26,3, la vue passe de 239 621 à 239 558 triangles.
- Aucune photo aérienne n'a été comparée au jeu, et le parc solaire des Mées (vers le km 33) n'a pas été cherché dans les images.

## À reporter dans les fichiers communs

- `referentiel/SOURCES.md` : le paragraphe `sisteron-valensole/`, depuis `referentiel/lignes/sisteron-valensole/sources.md` ; les totaux de `carreaux/` et
  `lointain/` (+ 177 et + 14, moins ce que les routes voisines auront déjà apporté).
- `referentiel/reseau.json` : Sisteron → Valensole, à passer à l'état fait ; 62,4 km tracés pour 41,9 inscrits.
- `docs/passation.md` : l'état de la route, les bâtiments étirés au pied des falaises, et les deux défauts de l'eau.
- Les traductions : les noms des lieux, si le jeu les affiche.
- `gap-sisteron` apporte aussi 8 des nouveaux carreaux et 12 des nouveaux carrés lointains : ils sont identiques dans les deux branches.
