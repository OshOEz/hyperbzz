# Relecture de `saint-etienne-vienne`

**Verdict : à corriger**, pour deux défauts importants : la route finit par un demi-tour à Vienne, et l'abeille vole dans les arbres au crêt du Maure sans que
le rapport le dise. Aucun défaut critique. Le choix du Pilat, les lieux, les carreaux et le budget sont bons. Relu sur `8f6f71e`, le 2026-12-28.

## Critique

Aucun.

## Important

1. **La route arrive à Vienne à contresens de la suite du voyage** (km 61 à 62,1). Elle finit au cap 32 degrés, vers le nord-est. `lyon-valensole` repart du même
   nœud au cap 206 : un demi-tour de 174 degrés. De plus, le dernier kilomètre longe cette ligne à l'envers : 143 m d'écart au km 61, 44 m au km 61,5,
   25 m au km 61,9. La joueuse ou le joueur survole Saint-Maurice et le temple, se retourne, et refait le même kilomètre. Le rapport dit seulement que la route
   évite « de refaire la descente de `lyon-valensole` » ; il ne donne ni le demi-tour ni le kilomètre doublé.
   - Remède proposé : après le bas de la Vézérance, remonter la rive droite par Sainte-Colombe (la tour des Valois) et Saint-Romain-en-Gal (le musée
     gallo-romain), puis passer le Rhône au pont de Lattre de Tassigny. On arrive alors au nœud par le nord-ouest, vers le cap 140, soit un virage
     d'environ 65 degrés. Estimation au crayon : 61,7 km, 1,57 fois le vol d'oiseau. La part des fils (63 %) reste à recontrôler.
   - Si le tracé est gardé, le rapport doit dire le demi-tour, avec ces mesures et la raison.
2. **L'abeille vole dans les arbres au crêt du Maure, et le rapport ne le dit pas** (km 14,79 à 14,87, puis km 15,02 à 15,17). Elle passe jusqu'à 4 m, puis 7 m sous
   la hauteur que le carreau donne au bois (27 m au km 15,1, pour un vol à 20 m du sol). La capture du traceur au km 14,7 le montre : des houppiers plus hauts
   qu'elle, droit devant. Le rapport dit que les vingt-quatre images ont toutes été regardées, et sa liste de défauts omet celui-ci, sur un lieu déclaré.
   - Cause : le vol suit la hauteur mesurée sous la ligne, le moteur plante partout la hauteur médiane du bois. Ce n'est pas propre à la route : par la même
     mesure, 320 m sur 62 km ici, 930 m sur 318 km pour `lyon-valensole`, 140 m sur 157 km pour `paris-sens`.
   - Remède : écarter le tracé de ces deux bouts de bois si quelques dizaines de mètres suffisent ; sinon l'écrire au rapport, avec les kilomètres, comme un
     défaut de la fabrique ou du moteur à trancher. Une troisième place, km 44,92 à 44,98, ne manque que de 2 m.

## Mineur

1. **« Le plus fort tourne maintenant de 28 degrés »** est l'angle entre deux segments du tracé. Sur la ligne, le cap tourne de 55 degrés en 100 m et de
   113 degrés en 300 m, au km 41,1, devant la chartreuse. Six points dépassent 30 degrés en 100 m : km 11, 21,8, 21,9, 41,1, 41,2 et 42,2. `lyon-valensole` et
   `paris-sens` n'en ont aucun. Acceptable à 25 km/h, mais à dire.
2. **« Le Rhône, traversé de biais vers l'amont »** (feuille de route, km 60,3 à 61,3) est inexact. Le fleuve est passé en travers et un peu vers l'aval (cap 153 au
   km 60,3, 111 au km 60,6) ; la ligne ne remonte qu'ensuite, au-dessus des quartiers sud. De même, « on y arrive par l'ouest » : le dernier
   kilomètre vient du sud.
3. **La Pyramide de Vienne n'est pas citée**, alors que la route la passe à 138 m, au km 60,9. L'IGN a l'objet (un monument et un vestige archéologique sans nom,
   au quartier « la Pyramide ») : il ne peut pas compter comme lieu, mais la feuille de route peut le dire, comme pour le château de Rochetaillée.
4. **Le crêt de l'Œillon n'est pas mentionné.** Il est à 800 m de la ligne, au km 24,7. C'est le grand belvédère du Pilat sur le Rhône. Y passer
   coûterait de la longueur, qui est déjà à 1,58 : le rapport devrait dire qu'il est laissé, comme il le dit du Saut du Gier (1,4 km de la ligne, km 21,8).
5. **Du km 47,4 au km 54,9, le tracé est pauvre** : 1,06 fois la distance entre ses deux bouts, sept kilomètres sans lieu, une droite de 1 950 m pour 2 000 permis. Le
   rapport le dit. C'est le seul passage qui ressemble à une règle posée sur la carte.

Les défauts du moteur et de la fabrique que le rapport signale sont réels et bien décrits, et la route n'a pas le droit de les corriger : l'eau en pente du Gouffre
d'Enfer (km 8,9 à 9,5), les arbres dans l'eau (659 sur 144 026, recompté), les rubans clairs (km 9,1 et 30,5), le barrage en dents de scie (km 10,8). Le premier est laid, au plus beau lieu du
Furan : à trancher en priorité par l'agent principal.

## Ce qui a été vérifié

**Le contrôle.** `make.py trace` relancé : mêmes nombres que le rapport (62,1 km, 1,58, 1 950 m, 63 %, 5,8 % de ville, 32 lieux en 27 endroits, 7 km au plus). Les
50 tests de `line`, `referentiel` et `tile` passent.

**Le tracé**, regardé en trois morceaux sur la carte de l'IGN. Ce n'est pas une règle posée sur la carte : la gorge du Furan, l'arête du Pilat, le Dorlay, la Mornante et
le Couzon se lisent bien, et l'idée des deux mers est juste. Rapport de la longueur à la distance entre les bouts : 1,38 du km 5 au km 11, 1,45 du km 31,6 au km 41, mais 1,07 du
km 44 au km 54. À moins de 5 km, tous les lieux nommés de l'IGN ont été listés : les seuls beaux lieux laissés sont ceux cités plus haut et le théâtre antique de Vienne,
à 331 m de l'arrivée.

**Dix lieux tirés au hasard** : la Grand'Église, Notre-Dame de Saint-Étienne, l'église de Rochetaillée, le crêt du Maure, l'église du Bessat, la croix de Chaubouret, le barrage du
Dorlay, la croix de Montvieux, le crêt de la Magdeleine, la Peaume. Noms, natures, distances et kilomètres sont ceux de l'IGN, et ce qu'en dit la feuille de route tient sur la
carte. Les deux églises sans nom dans l'IGN sont bien signalées. Le Furan est bien sous terre au km 2,3 et à l'air libre au km 3,7.

**Le vol**, recalculé tous les 5 m sur les carreaux : aucun trou, aucune marche, pente de 15 % au plus, 2 174 m de montée, 41 m de hauteur médiane. Aucun arbre isolé ni bâtiment touché ;
seuls les bois du défaut 2. La grande descente est confirmée : plus de 60 m du sol du km 24,4 au km 29, 272 m au plus haut.

**Les images** : les six du dossier, et six autres du traceur (km 0,4, 14,7, 24,3, 46,5 et deux au km 61,1). Aucun trou, aucun bâtiment flottant.

**Le budget**, recompté du km 5 au km 10, du km 27 au km 29 et du km 57 au km 62,1, au pas de 100 m : 0 vue au-dessus. Au plus 417 881 triangles (km 59,5) et 138 appels
(km 6), exactement les nombres du rapport.

**Le diff** : que des ajouts, tous dans `referentiel/lignes/saint-etienne-vienne/`, `docs/reseau/saint-etienne-vienne/`, `referentiel/carreaux/` et `referentiel/lointain/`. Aucun
conflit avec `dev`. Aucun nom de personne vivante, aucun chemin personnel. Les sources, leurs éditions et leurs dates sont dites. Les documents pèsent 1,3 Mo.

## Ce qui n'est pas vérifié

- La route n'a pas été volée, ni sur un ordinateur ni sur un téléphone ; aucune capture nouvelle n'a été prise.
- Le budget hors des douze kilomètres recomptés : les nombres du traceur, relus dans son journal.
- L'arrivée par le pont de Lattre de Tassigny : une estimation de longueur et de cap, pas un tracé passé au contrôle.
- Les dates des sources n'ont pas été comparées une à une aux 202 carreaux.
- La mesure des bois compare le vol à la hauteur médiane du carreau. Le moteur la fait varier de 0,75 à 1,15 : des arbres peuvent dépasser un peu ailleurs.
- `check.mjs` n'a pas été relancé ; le journal du traceur le dit vert.

**À corriger.**

# Seconde relecture

**Verdict : approuvée.** Les deux défauts importants sont corrigés, mesure à l'appui. Aucun défaut critique ni important. Relu sur `bdd5777`, le 2026-12-28 : les deux passages refaits
(km 14,2 à 15,4, et km 59,6 à 62,2), les nombres, les images et le diff.

## Les défauts de la première relecture

1. **L'arrivée à Vienne : corrigée.** `raccords.py` donne 196 degrés à l'arrivée pour un départ de `lyon-valensole` à 206 : **10 degrés** de virage, au lieu de 174. À Saint-Étienne, 14 degrés. Les
   deux sont sous les 30 degrés de la règle, et le rapport les dit. Le dernier kilomètre n'est plus volé à l'envers : la route rejoint `lyon-valensole` dans le même sens, à 84 m d'elle au
   km 61,7, à 26 m au km 61,8, à 4 m au nœud. Sur la carte de l'IGN, la courbe est belle : l'éperon de Sainte-Colombe, le musée, le Rhône en amont du pont, le pied de la Bâtie.
2. **Le crêt du Maure : corrigé.** L'abeille n'y passe plus sous la hauteur des bois. La plus petite marge est de 1 m, au km 14,78, là où il manquait 7 m. Les images des km 14,3, 14,8 et
   15,2 montrent le passage libre devant elle.
3. **Les mineurs** : tous écrits au rapport, et les deux phrases inexactes de la feuille de route sont récrites.

## Critique

Aucun.

## Important

Aucun.

## Mineur

1. **« Elle passe maintenant au-dessus partout »**, au crêt du Maure, est vrai de la hauteur médiane du bois. Le moteur plante des arbres jusqu'à 1,15 fois cette hauteur : au km 14,78, sur une vingtaine
   de mètres, un arbre peut encore la dépasser de 3 m. De même aux km 9,64 (2 m), 15,56 (4 m), 32,16 (3 m) et 44,98 (4 m). Ce sont des places de quelques mètres à 80 m : rien à refaire sur le tracé.
2. **Deux lisières de plus, non dites** : aux km 23,08 et 23,23, la ligne longe à moins de 6 m un bois plus haut que l'abeille de 1,5 m et de 2,6 m, sur 20 m et moins de 5 m. Un houppier peut la frôler.
3. **Les gares ne sont pas posées, et le rapport ne le dit pas.** `outils/villages.mjs` est maintenant dans l'arbre, et la section 10 de `CHEF.md` les demande à toute route qui n'est pas encore en PR. À 62,2 km,
   il en faut trois. Au chef de dire si elles entrent dans cette PR ou dans une PR à part ; elles ne changent pas le tracé.
4. **`reseau.json`** porte encore 41,2 km et l'état `todo`. La section 7 de `CHEF.md` permet maintenant à la route d'écrire sa propre ligne ; le rapport la laisse aux fichiers communs. À faire par le chef.
5. **Au nœud de Vienne, 11 m d'écart de hauteur** : cette route finit à 195 m, `lyon-valensole` y passe à 206 m. Le rapport le dit ; c'est au jeu de lisser la jonction.

L'eau en pente du Gouffre d'Enfer (km 8,9 à 9,5) reste le défaut le plus visible. Il est hors de ce qu'une route peut corriger, et le rapport le met en tête : à trancher par l'agent principal.

## Ce qui a été vérifié

- **Le contrôle**, relancé : 62,2 km, 1,58, 1 950 m tout droit, 61 % de fils (60 % avec les villes), 6,8 % de ville, 37 lieux en 28 endroits, 7 km au plus sans lieu. Rien n'est refusé. Ce sont les nombres du
  rapport. La part des fils est juste au-dessus du seuil de 60 %.
- **Le vol**, recalculé tous les 5 m sur toute la ligne par un programme écrit pour cette relecture, à partir des carreaux : aucun carreau manquant, aucun trou, aucune marche (15 % de pente au plus), 2 231 m de
  montée. Aucun bâtiment ni arbre isolé touché. Sous la hauteur médiane d'un bois : 0,4 m au km 15,56 et 1,9 m au km 44,98, comme le rapport le dit. Sur l'arrivée, la plus petite marge est de 10 m au-dessus d'un bâtiment du
  carreau et de 5,7 m au-dessus de ce que voit le LiDAR, au nœud.
- **Les lieux** des passages refaits : les neuf de Vienne et le crêt du Maure sont acceptés par le contrôle, tous à moins de 300 m. La tour des Valois, à 440 m, et le théâtre antique sont dits
  laissés de côté.
- **Les images** : `carte.jpg`, `controle.jpg`, `km-015.jpg`, `km-058.jpg` et `km-061.jpg` sont celles de la ligne de 62,2 km. Cinq autres captures du traceur (km 14,3, 15,2, 59,7, 60,3 et 60,9) ont été
  regardées : ni trou, ni bâtiment flottant, ni vol dans les arbres.
- **Les nombres** : 200 carreaux dont 187 nouveaux, 61 carrés lointains dont 10 nouveaux, 13,7 Mo, 177 emplacements, le plus grand écart de 4 300 m, 142 657 arbres dont 623 dans l'eau et 81 au Gouffre d'Enfer : tous
  recomptés, tous exacts. Ceux du budget (429 268 triangles, 138 appels, 0 vue au-dessus) sont ceux du journal du traceur, mesurés sur la route corrigée.
- **Le diff** avec `origin/dev` : que des ajouts, 12 fichiers dans `docs/reseau/saint-etienne-vienne/`, 8 dans `referentiel/lignes/saint-etienne-vienne/`, 187 carreaux et 10 carrés lointains. Le carreau `818_6477`, que la ligne ne
  demande plus, est parti. Aucun conflit avec `dev`, qui a avancé depuis. Aucun chemin personnel ni nom de personne vivante.

## Ce qui n'est pas vérifié

- Les 800 derniers mètres n'ont pas été vus en image. Une capture de `lyon-valensole` au même endroit a été demandée, puis abandonnée : la file des commandes lourdes était trop longue.
- Le budget n'a pas été recompté cette fois, et `check.mjs` n'a pas été relancé : les journaux du traceur les disent verts, `check.mjs` sur `bdd5777`.
- La route n'a été volée ni sur un ordinateur ni sur un téléphone.
- Le raccord de Saint-Étienne vaut pour le tracé actuel de `clermont-saint-etienne`, qui n'est pas dans `dev`.

**Approuvée.**

# Relecture des gares

Quatre villages et l'arrivée, relus sur `8d7faced`. Seules les gares sont relues ici. Les noms, les sortes et la répartition sont bons. Deux phrases de la feuille de route sont fausses, et une
maison du dernier village est dans les arbres.

## Critique

Aucun.

## Important

1. **Lacets-de-Miel est bien à La Terrasse-sur-Dorlay, pas à Doizieux.** La feuille de route dit : « La place est sur la commune de Doizieux, La Terrasse commence 230 m plus loin ». C'est l'inverse. Dans la
   BD TOPO, la ligne est à La Terrasse aux km 31,3, 31,4, 31,5 et 31,63 ; c'est Doizieux qui reprend 230 m après la gare (km 31,63, comme dans `lieux.json`). `villages.json` est juste : retirer la phrase suffit.
2. **Crêt-du-Pollen n'est pas sur la pente du crêt de la Magdeleine, mais sur celle de Montchard.** Ce sommet de l'IGN (609 m) est à 100 m à droite de la ligne, au km 47,12. En montant tout droit depuis le village
   (591 m), on arrive à lui. Le crêt de la Magdeleine (588 m) est 340 m plus loin, de l'autre côté d'un creux à 580 m, et plus bas que le village. Le nom peut rester : Montchard est aussi un sommet
   de cette crête. La phrase du tableau est à récrire.
3. **La maison 6 de Crêt-du-Pollen est dans une haie.** Le rapport dit qu'elle la « touche » : les arbres couvrent 91 % de son plancher, et montent 4,7 m plus haut que lui. La sorte `ledge` ne l'interdit pas, donc le
   contrôle ne dit rien. À 47120, tous les contrôles du lieu passent, `ledge` tient encore, et la part couverte tombe à 22 % pour la maison 6 (3 % pour la 5) ; les écarts deviennent 15,7 et 15,1 km. À 47100, elle est de 36 %.
   Déplacer la gare à 47120, relancer l'outil et regarder la vue ; sinon, dire dans le rapport que la maison est dans la haie. À trancher avant la production : ensuite, une gare ne bouge plus.

## Mineur

1. **« 300 m avant l'église »**, au Bessat : 355 m le long de la ligne, 374 m à vol d'oiseau. Écrire 350 m.
2. **Au Bessat, l'auberge** dépasse du toit sur un sixième de son plancher, à son coin avant droit. C'est dit au rapport, et la sorte le permet.
3. **Les écarts** (16 ; 15,4 ; 15,7 ; 15,1 km) sont au bas de la règle. C'est dit et expliqué.
4. **La neige du Bessat et les lacets du Dorlay**, que le rapport dit sans source, sont confirmés par les articles de Wikipédia sur les deux communes : l'Espace nordique du Pilat et ses chutes de neige régulières ; les tresses et lacets,
   principale industrie de La Terrasse dans la seconde moitié du XIXe siècle, et leur musée. Le rapport peut le dire.

## Ce qui a été vérifié

- **`--controle`** : « 4 villages, every check holds », code 0. `sites.json` est à jour.
- **Les communes**, demandées à l'IGN ou à l'API des communes au point de chaque gare : Saint-Étienne, Le Bessat, La Terrasse-sur-Dorlay, Longes et Vienne. Les cinq sont justes.
- **Les lieux** : la cathédrale à 109 m ; le barrage du Dorlay à 114 m de la gare, pour 100 m écrits ; le crêt de la Magdeleine au km 47,42.
- **Les noms** : comparés aux quatre autres routes qui ont des villages dans les arbres de travail. Aucun doublon ; Puits-de-Propolis et Gradins-Dorés sont ceux des nœuds, et l'arrivée est identique au village de `lyon-valensole`. Ni personne, ni
  marque ; aucun lieu du même nom dans la recherche de l'IGN. Chacun dit un vrai trait : les mines, la neige, les lacets, la crête, le théâtre romain.
- **Les sortes** : `clearing`, `roofs`, `barge`, `ledge`, puis `air` à Vienne : jamais deux de suite. Un seul écart à la proposition de l'outil (`barge` pour `air`), expliqué. Deux en bas, deux entre deux, aucun en l'air : dans la
  fourchette, donc aucune phrase « Écart … » n'est due.
- **Les quatre vues**, regardées, et ce qu'il y a sous chaque plancher, compté tous les 50 cm. Saint-Étienne : sol nu, un houppier effleure le coin de la maison 5. Le Bessat : tout est sur les deux toits, sauf le coin de l'auberge.
  Dorlay : que de l'eau, et aucun ruban de cours d'eau sous le radeau. Longes : sol nu, sauf la maison 6.

## Ce qui n'est pas vérifié

- Aucun village n'a été vu dans le jeu : seulement de dessus, et en chiffres.
- `clermont-saint-etienne` n'a pas encore de villages : son dernier ne devra pas être `clearing`. Le rapport le dit.
- L'unicité des noms ne vaut que pour les villages déjà écrits.
- `check.mjs` n'a pas été relancé.

**À corriger.**
