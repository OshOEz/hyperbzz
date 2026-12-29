# Les nœuds du réseau : relecture du premier lot

Relu le 2026-12-28 : les 23 nœuds du premier lot. L'absence des 27 autres n'est pas un défaut. Tout a été remesuré avec un programme à part ; les objets
de l'IGN ont été redemandés par leur clé.

## Critique

Aucun.

## Important

Aucun de ces deux points n'est une erreur de position, mais ils arrêtent 5 routes à la fabrication.

1. **La mer : `dieppe`, `le-havre`, `nice`.** Connu, en attente du mainteneur ; je ne demande pas de déplacer ces nœuds. `ground_tile` refuse 4 carreaux
   sur 9 à Dieppe, 5 sur 7 au Havre, 5 sur 8 à Nice : les mêmes que dans le rapport. Trois routes attendent : `dieppe-rouen`, `le-havre-rouen`,
   `nice-valensole`. Les repérages du Havre et de Nice partent d'ailleurs (Jardin japonais, à 1,3 km ; Cimiez, à 2,6 km) pour éviter ce blocage. Si la mer
   n'est pas traitée, ces deux nœuds ne serviront pas : la décision est à prendre **avant** de les figer.
2. **`montpellier` : 2 carreaux refusés sur 9**, `770_6279` et `771_6279`. Deux routes attendent : `montpellier-avignon` et `narbonne-montpellier`.
   - C'est une seule fissure, près de la Comédie, à cheval sur les deux carreaux : 3 points de large sur 6 de haut (15 m sur 30 m). Après `mend`, il reste
     6 points vides dans le premier et 18 dans le second, que le rapport n'avait pas regardé.
   - Coudre les deux carreaux avant de réparer **ne suffit pas** (essayé : les 18 points restent). Il faut aussi accepter 3 points de suite
     (`CRACK`, aujourd'hui 2) ; ce second réglage n'a pas été essayé.
   - Un point voisin qui évite le trou : **le bassin Jacques-Cœur, à Port Marianne, 3.89983, 43.59941** (`PLANDEAU0000000330170284`, couche
     `plan_d_eau`). Il est dans la surface du bassin, à 92 m du premier bâtiment, à 146 m du Lez, à 2,7 km du Peyrou ; 8 carreaux, aucun refusé. Mais il
     n'est qu'à 1 025 m du carreau troué : la route devrait en partir vers le sud ou l'est.
   - Il convient aux deux routes, mais il a **moins de sens** que le Peyrou : un bassin de quartier contre le monument de la ville. Autour du Peyrou, à moins
     de 3,5 km et hors de la zone refusée, je n'ai trouvé aucun lieu nommé qui le vaille. **Conseil : garder le Peyrou et corriger la fabrique.**

## Mineur

Des textes, à corriger avant de pousser. Aucun point à bouger.

1. **`dieppe`**, `place` : « à l'entrée de l'avant-port » semble faux. Le pont Colbert franchit le passage entre l'avant-port et l'arrière-port. Proposé :
   « le pont Colbert, entre l'avant-port et l'arrière-port ». C'est de mémoire : l'IGN ne nomme pas ces bassins.
2. **`nice`**, `place` : « entre la vieille ville et la mer » est inexact. La mer est au sud de la place, la vieille ville à l'est. Proposé : « la place
   Masséna, au bord de la vieille ville, à 230 m de la mer ».
3. **`le-havre`** : la clé donnée est celle du musée, à 40 m. L'IGN a plus près l'« Esplanade Jacques Chirac », à 5 m du point ; c'est elle que le
   rapport devrait citer.
4. **`vienne` et `manosque`** tombent sur un bâtiment de l'IGN, leur mairie : 1 403 m² et 14,7 m de haut à Vienne, 195 m² et 14,9 m à Manosque. Ils sont
   recopiés et ne peuvent pas bouger ; le rapport devrait le dire au lieu d'un tiret dans la colonne « Bâti ».
5. **Rapport, Montpellier** : ajouter les 18 points de `771_6279` et la largeur de la fissure.

## Ce qui est vérifié

- **Clés** : les 23 attendues, aucune en trop, écrites comme dans `file.md` ; mêmes champs que les anciennes lignes. Les anciennes lignes sont identiques à
  l'octet.
- **Points recopiés** : `vienne`, `manosque` et `avignon` sont au chiffre près dans `trace.json`. `avignon` est bien le plus proche du palais des Papes :
  11 151 m, puis 11 240 et 11 263 m.
- **Les 20 autres** : les 20 clés existent, dans la couche dite, et portent le nom dit, sauf le pont Neuf de Toulouse, nommé par sa rue (le rapport le
  dit). Point sur l'objet à 1 m près, sauf `le-havre` (40 m) et `narbonne` (13 m), annoncés. Aucun n'est sur un bâtiment ; le plus serré est `toulon`, à 12 m
  d'un immeuble de 26 m.
- **Relief à moins de 1 km**, lu par `ground_tile` pour les 23 nœuds : aucun refus hors des quatre cités plus haut. Le rapport n'en avait mesuré que six.
- **Distances du rapport** : Somme 247 m, Seine 388 m, canal du Midi 1 389 m, rivage de Nice 233 m : justes.

## Les nœuds et les repérages

Le lieu convient aux routes de `file.md` dans les 23 cas. L'écart est la distance entre le bout supposé par le repérage et le nœud.

| Nœud | Écart | Remarque |
|---|---|---|
| `nice` | 2 578 m de Cimiez | le tracé E2, prévu pour le jour où la mer sera lue, part à 107 m du nœud |
| `le-havre` | 1 346 m | mer, voir plus haut |
| `toulouse` | 742 m | le repérage partait du point de `reseau.json` |
| `dieppe` | 557 m | le tracé A part vers l'ouest, depuis Saint-Jacques : début à redessiner |
| `sisteron` | 474 m (Gap, Grenoble), 42 m (Valensole) | le pont est déjà essayé depuis Gap : rien à reprocher |
| `marseille` | 393 m | |
| `annecy` | 365 m | |
| `roanne` | 319 m | |
| `grenoble` | 294 m (Sisteron), 44 m (Annecy) | |
| `saint-etienne` | 163 m | |
| les autres | 86 m au plus | |

En ajoutant ces écarts à la longueur des essais (E2 pour Nice), aucune route ne dépasse 1,6 fois le vol d'oiseau. Les plus justes :
`saint-etienne-vienne` (1,58, il reste 1,0 km), `sisteron-valensole` (1,57, 1,2 km), `roanne-lyon` (1,58, 1,8 km).

## Ce qui n'est pas vérifié

- Aucune image regardée, ni carte ni photo aérienne : le jugement sur les lieux vient des noms et des distances de l'IGN.
- Les communes, et les hauteurs du LiDAR HD au point, n'ont pas été relues.
- Aucun tracé n'a été refait avec les vrais nœuds : les rapports ci-dessus sont une estimation haute, et le suivi des fils n'est pas recalculé.
- Le bassin Jacques-Cœur n'a été essayé avec aucune des deux routes. Un repérage a fini à 290 m de là, sans reproche.

## Verdict

Les 23 points sont bons. Avant de pousser : corriger les textes, et faire confirmer que la fabrique saura lire la mer et la fissure de Montpellier.

**approuvée**

# Second lot

Relu le 2026-12-28 : les 27 nœuds du second lot, d'`agen` à `troyes`. Objets de l'IGN redemandés par leur clé, distances refaites par un programme à
part, puis carte et photo aérienne de l'IGN regardées pour les 27 (300 m de côté).

## Critique

Aucun.

## Important

1. **`bourges` : le point est dans un bosquet, pas sur la partie ouverte de la place.** Le LiDAR lit 11,0 m au point, 14,8 m à 5 m, 18,9 m à 15 m ; la
   photo montre des arbres tout autour. La règle « le plus loin de tout bâtiment » ne voit pas les arbres. Trois routes s'y joignent, et les arbres sont
   entre le point et la cathédrale, à 72 m.
   - **Proposé : 2.39878, 47.08162**, à 47 m au nord-est, sur l'esplanade dégagée au sud de la cathédrale. Même objet (`SURFACTI0000000016699579`), dans sa
     surface, à 8 m du bord ; cathédrale à 37 m ; premier bâtiment à 17 m ; rien de plus haut que 2,5 m à moins de 16 m.
   - Le texte `place` reste juste. Dans le rapport : le point, « Bâti » 17 m, une exception de plus, et le doute sur Bourges à retirer.
   - Ce n'est pas un blocage : le vol passe au-dessus des arbres. Mais après l'envoi, le point ne bougera plus.

## Mineur

Des textes ; aucun point à bouger.

1. **`metz`**, `place` : « Temple protestant » est l'étiquette de l'IGN. Le nom d'usage est « Temple Neuf », et l'IGN nomme elle-même la rue voisine, à 28 m,
   « quai du Temple Neuf ». Proposé : « le Moyen Pont, sur un bras de la Moselle, en vue du Temple Neuf ». À reprendre dans le rapport.
2. **`orleans`**, `place` : le nom d'usage devrait venir en premier ; c'est aussi celui de la rue dans l'IGN. Proposé : « le pont George-V (pont Royal), sur
   la Loire ».
3. **`bayonne`**, `place` : le pont n'est pas au confluent même ; la Nive rejoint l'Adour environ 150 m plus au nord. Proposé : « le pont Mayou, sur la Nive,
   près de son confluent avec l'Adour ».
4. **`caen`**, `place`, au choix : le point est au milieu d'une enceinte carrée en ruine, à quatre tours rondes. « les ruines du donjon, dans l'enceinte du
   château ducal » serait plus précis. Le mot « donjon » est de mémoire : l'IGN ne le donne pas.
5. **Rapport, `bordeaux`** : le point n'est pas « le plus loin de tout bâtiment ». Il en est à 39 m ; 22 m plus à l'est, dans la même surface, on en est à
   57 m. Le point est bon ; c'est une exception à ajouter à la liste.
6. **Rapport, doutes** : le sol et la hauteur se lisent à `ajaccio` et `bastia` si l'on ne demande que 50 m autour du point. Sol à 6,0 m et 4,7 m ; rien au
   point ; 10,1 m au plus à 15 m à Ajaccio, rien à Bastia.

## Ce qui est vérifié

- **Clés** : 55 dans le fichier, exactement les 50 de `file.md` et les 5 déjà posées, sans doublon ; ni `auxerre` ni `chalon`. Mêmes champs que les
  anciennes lignes, au plus 5 décimales. Les lignes d'`origin/dev` sont identiques à l'octet.
- **Objets** : les 27 clés existent, dans la couche dite, avec le nom dit. Les distances « Objet » et « Bâti » du rapport sont justes au mètre près pour les
  27. Hors de leur objet : `bastia` (35,0 m), `nantes` (13,4 m), `la-rochelle` (10,9 m), annoncés ; l'IGN n'y dessine qu'un petit repère, et la photo montre le
  point sur la place, ou à son bord.
- **Bâti** : aucun point dans un bâtiment. Les plus serrés : `mulhouse` 17,9 m, `poitiers` 19,7 m, `brest` 20,0 m, `nantes` 21,9 m, `troyes` 24,3 m.
- **Communes** : les 27 sont justes.
- **Textes** : hors des remarques plus haut, orientation et voisinage sont justes. Mesuré : mer à 141 m à Ajaccio et 98 m à Bastia, bassin à 17 m à
  La Rochelle, château à 373 m à Angers, boulevard des Pyrénées à 95 m à Pau, cathédrale à 262 m à Limoges.
- **Relief à moins de 1 km**, lu par `ground_tile` pour les 27 : refusés, 7 carreaux sur 8 à Ajaccio, 6 sur 9 à Bastia, 3 sur 9 à Brest, 1 sur 9 à
  La Rochelle, les mêmes que dans le rapport ; aucun ailleurs. Ces nœuds attendent la correction de la mer.
- **Diff `origin/dev...HEAD`** : `noeuds.json`, `rapport.md` et `relecture.md` seulement. Aucun nom de personne privée, aucun chemin personnel, aucun nom de
  machine.

## Les nœuds et leurs routes

Le lieu convient à toutes les routes de `file.md` dans les 27 cas. À savoir pour les traceurs :

- `angers` : l'arrivée de Nantes et le départ vers Tours peuvent suivre la même Maine, à 8,2 km du confluent avec la Loire à vol d'oiseau. L'une des deux
  devra passer ailleurs, ou le voyage fera deux fois le même chemin.
- `brest`, `mulhouse`, `pau` : le point est au bord d'arbres de 7 à 13 m. Aucun endroit de la place n'est nettement meilleur sans se rapprocher des immeubles.
- `caen`, `nancy`, `dijon`, `reims`, `poitiers` : pas d'eau au nœud. La première rivière ou le premier canal est à 600 m ou plus ; la route commence par la
  ville.

## Ce qui n'est pas vérifié

- Aucun tracé ni aucun vol n'a été essayé, au pied des cathédrales non plus : que le lieu convienne aux routes est un jugement sur carte.
- Les noms d'usage (Temple Neuf, pont George-V, donjon de Caen) viennent en partie de la mémoire, pas d'une source hors de l'IGN.
- Les statues et fontaines (Ajaccio, Bordeaux) : le LiDAR n'en montre aucune au point, la carte en marque une à moins de 10 m.
- Le point proposé à Bourges n'a été regardé que sur la photo et dans le LiDAR.

## Verdict

26 points sur 27 sont bons. Avant de pousser : déplacer `bourges`, corriger les textes de `metz`, `orleans` et `bayonne`.

**à corriger**

## Reprise après corrections

Relu le 2026-12-28 : seulement ce qui a changé entre `851f4f0` et `2358311`.

- **`bourges`** : le point est bien 2.39878, 47.08162, à 47 m de l'ancien. Remesuré : dans la surface de la place, à 7,8 m du bord ; premier bâtiment à
  16,9 m ; cathédrale à 37 m ; commune de Bourges. LiDAR : 0 m au point, 2,2 m au plus à moins de 16 m, comme le dit le rapport. Les 9 carreaux de relief à
  moins de 1 km sont lus.
- **Textes** : `metz`, `orleans` et `bayonne` sont corrigés comme proposé, pareils dans `noeuds.json` et dans le rapport. `caen` est resté tel quel : son
  texte était juste, la remarque était au choix.
- **Reste du fichier** : quatre lignes changées, aucun autre point déplacé ; 55 clés, celles de `file.md` ; lignes d'`origin/dev` identiques à l'octet.
- **Rapport** : les huit exceptions y sont. Les 17 carreaux d'Ajaccio, de Bastia, de Brest et de La Rochelle, refusés aujourd'hui, sont tous acceptés par le
  code de la PR 42 (essayé sur `0f4d2c5`). Elle n'est pas encore fusionnée : d'ici là, ces quatre nœuds restent bloqués à la fabrication.
- **Mineur, sans effet sur les points** : à `mulhouse`, le rapport dit 7 m au point ; je lis 1,4 m au point et 10,2 m à moins de 5 m. C'est le bord d'un arbre.

Toujours pas vérifié : aucun tracé ni aucun vol n'a été essayé depuis ces nœuds.

**Verdict final du second lot : approuvée**

# Les deux nœuds de la Saône

Relu le 2026-12-28 : `auxerre` et `chalon`, posés par le commit `9a51e71`. Objets de l'IGN redemandés par leur clé, distances refaites par un programme à
part, LiDAR HD et relief relus, puis plan et photo aérienne de l'IGN regardés (440 m de côté).

## Critique

Aucun.

## Important

Aucun.

## Mineur

Aucun point à bouger, aucun texte `place` à changer.

1. **Rapport, doutes** : les distances aux cathédrales (460 m et 220 m) et à la statue (15 m) sont comptées jusqu'au centre de l'objet, alors que les
   colonnes « Objet » et « Bâti » le sont jusqu'au bord. Jusqu'au bord : 418 m, 184 m et 13 m. À préciser, au choix.

## Ce que l'IGN dit

| | `auxerre` | `chalon` |
|---|---|---|
| Point | 3.57819, 47.79574 | 4.85877, 46.78052 |
| Objet | `CONSLINE0000000041795770`, « Pont Paul Bert », en service | `CONSLINE0000000034999887`, « Pont Saint-Laurent », en service |
| Distance à la ligne du pont | 0,3 m | 0,1 m |
| Distance aux deux bouts du pont | 49,3 m et 48,9 m | 52,6 m et 53,2 m |
| Commune | Auxerre | Chalon-sur-Saône |
| Bâtiment le plus proche | 57,0 m | 71,6 m |
| Axe de la rivière | l'Yonne, 0,2 m | la Saône, 14,2 m |
| LiDAR HD, hauteur au point | 5,1 m | 10,7 m |
| LiDAR HD, le plus haut à moins de 16 m | 5,4 m | 11,3 m |
| LiDAR HD, le plus haut à moins de 30 m | 5,4 m | 11,3 m |
| Altitude du tablier, puis de l'eau (LiDAR HD) | 102,1 m, puis 97,0 m | 183,8 m, puis 173,0 m |
| Végétation la plus proche (BD TOPO) | 66 m | 175 m |
| Relief, 9 carreaux autour | 9 acceptés | 9 acceptés |

- **Hauteur au point** : c'est le tablier du pont, rien d'autre. À moins de 30 m, ni arbre, ni toit, ni mât. La statue de Paul Bert ne dépasse pas le tablier dans le
  LiDAR. Aucun pylône à moins de 300 m, aucune ligne électrique à moins de 1 km.
- **Photo et plan** : les deux points sont sur la chaussée, au milieu de la rivière.

## Les textes `place`

- **`auxerre`**, juste. Le pont est sur l'Yonne. L'Yonne coule du sud-est au nord-ouest (sens et altitudes des tronçons de l'IGN : 96,8 m au pont, 96,3 m 760 m
  plus bas), et la cathédrale est au nord-ouest : le pont est bien en amont.
- **`chalon`**, juste. Le pont va du quai des Messageries, au bout de la rue du Pont et du quartier de la cathédrale, au quartier Saint-Laurent. Celui-ci est
  bien une île, entre la Saône et le bras de la Genise. L'IGN écrit « Saint-Laurent » ; « île » vient de la forme des eaux.

## Les nœuds et leurs routes

- **`sens-auxerre`** : l'Yonne mène au point, en passant d'abord sous la cathédrale, qui domine la rive gauche.
- **`troyes-auxerre`** : arrive du nord-est, par la rive droite ; le pont en part. Rien à contourner.
- **`auxerre-chalon`** : l'Yonne et le canal du Nivernais (à 236 m) ouvrent le sud. À l'arrivée, le pont touche la rive droite, d'où viennent le Morvan et
  le canal du Centre, qui passe à 2,5 km.
- **`chalon-lyon`** : la Saône part du point, vers l'aval. Le bras de la Genise la rejoint 330 m plus bas : le début du tracé doit suivre la Saône.
- **`dijon-chalon`** : arrive du nord, par la rive droite.
- **`besancon-chalon`** : arrive de l'est, par la Saône d'amont ou la rive gauche, sans reprendre le chemin de la route de Lyon.

Les deux lieux conviennent donc aux six routes.

## Le fichier et le diff

- Sans les deux lignes nouvelles, `noeuds.json` est identique à l'octet à celui d'`origin/dev` (`de49706`). 57 clés, sans doublon. Les deux lignes sont en
  tête, après l'accolade ; mêmes champs que les autres, 5 décimales.
- Le diff ne touche que `noeuds.json` et `rapport.md`. Le rapport donne les mêmes points, clés, textes et mesures que ci-dessus, à 0,1 m près pour le LiDAR.
  Aucun nom de personne vivante, aucun chemin personnel, aucun nom de machine.

## Ce qui n'est pas vérifié

- Aucun tracé ni aucun vol n'a été essayé depuis ces deux nœuds : que le lieu convienne aux routes est un jugement sur carte.
- `outils/check.mjs` n'a pas été lancé.

## Verdict

Les deux points sont bons et peuvent être poussés tels quels.

**approuvée**
