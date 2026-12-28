# Relecture de `marseille-manosque`

**Verdict : à corriger.** Aucun défaut critique, un important, neuf mineurs. La route est belle, variée, et passe tous les contrôles. L'important tient à son
clou : la feuille de route dit que l'abeille passe par-dessus l'aqueduc de Roquefavour, et la ligne ne le survole nulle part.

Relu le 2026-12-28 sur `c94a301`, par un relecteur qui n'a pas dessiné la route.

## Critiques

Aucun.

## Importants

1. **Km 33,0 à 33,4 : la route ne passe pas par-dessus l'aqueduc de Roquefavour.** Dans la BD TOPO, l'ouvrage est une ligne de 402 m, presque sud-nord. L'abeille
   le longe par l'est, à **55 m au plus près** (km 33,1), plonge dès le km 33,1 et s'en écarte avant le milieu : 57 m au km 33,2, 105 m au km 33,3, 195 m au
   km 33,4. Elle ne le croise jamais, et n'atteint pas son bout nord (186 m). La règle des 300 m est tenue ; c'est le texte qui est faux, trois fois, dans
   `feuille-de-route.md` : « par-dessus l'aqueduc de Roquefavour » (l'idée), « jusque sur l'aqueduc » (tronçon 27,6 à 33,6), « on arrive dessus, on
   repart à ses pieds » (tableau des lieux). Deux façons de corriger :
   - **la meilleure** : suivre l'axe de l'ouvrage jusqu'à son bout nord, puis descendre sur l'Arc. Quelques centaines de mètres de plus, et la route peut en
     prendre 3,4 km avant la limite de 1,6. La ligne est alors à refaire, et l'ouvrage sera sous l'abeille le jour où le jeu le dessinera ;
   - **la moins chère, suffisante** : écrire ce que fait la ligne, « le long de l'aqueduc, à une soixantaine de mètres », aux trois endroits.

## Mineurs

1. **Km 93,31 à 93,53 : l'abeille vole sous les cimes, dans un bois dessiné.** Elle est à 6,5 m du sol pendant 220 m, dans une lande boisée dont le carreau
   `922_6297` donne 12 m de hauteur médiane : 5,5 m trop bas. Une image prise au km 93,38 le montre : elle passe entre des arbres debout dans la Durance. En
   tout, 350 m de la route sont ainsi sous la hauteur médiane d'un bois (aussi vers les km 18,4, 18,6 et 60,6). La cause est commune : la hauteur de vol vient du
   LiDAR, les arbres d'un bois sont semés par le moteur à la hauteur médiane. `lyon-valensole` a le même défaut sur 660 m. Le carreau est déjà dans
   `dev` : il ne se corrige pas ici. À écrire dans le rapport, qui n'en parle pas.
2. **Km 0 : le palais Longchamp est manqué, à 1,9 km du départ** (le musée des Beaux-Arts et le parc Longchamp, dans la BD TOPO). C'est le monument de
   l'arrivée du canal de Marseille (savoir général) : l'idée même de la route. L'aller-retour coûterait environ 3,8 km et ferait passer juste au-dessus de 1,6 :
   il faudrait gagner ailleurs. À dire dans les doutes.
3. **Km 45,2 et 3,2 : deux lieux survolés sans être dits.** La fondation Vasarely est à 236 m de la ligne, la Vieille Charité à 151 m. Rien à redessiner.
4. **Km 5 à 11 : le passage le moins beau.** La route suit l'autoroute A55 et les voies du port, et ses lieux sont trois parcs de quartier. Depuis que la mer
   compte comme 0 m, elle pourrait longer la digue. Le rapport le dit pour les km 2 à 5 seulement.
5. **Km 64,8 à 78 : 13,2 km sans fil**, et le sol jusqu'à 205 m sous l'abeille (km 70,6), plus de 60 m du km 69,4 au km 72,1. Mesures égales à celles du
   rapport, qui le dit déjà. La montagne justifie le passage.
6. **« Aucun virage ne dépasse 30 degrés » ne vaut que pour les points de `trace.json`** (27,6 degrés au plus). Entre deux points de la ligne, à 100 m l'un de
   l'autre, elle tourne de 87 degrés au km 1,2, au-dessus de Notre-Dame de la Garde, et de 43 au km 101,8. C'est un demi-tour de 150 degrés en 300 m environ.
   À préciser dans le rapport.
7. **Des arbres dans l'eau, des grues en arbres, des rubans clairs, l'aqueduc et le pont de Mirabeau absents** : vus sur les images, bien décrits dans le
   rapport. Ils viennent des carreaux et du moteur, pas du tracé.
8. **Km 3,8 : l'abeille rase un toit à 1,8 m** (bâtiment de 36 m). Elle ne le touche pas.
9. **La branche est en retard sur `dev`**, qui a avancé pendant la relecture. À reprendre avant de pousser.

## Ce qui a été vérifié

**1. Le contrôle.** `make.py trace` relancé : 106,0 km, 1,55 fois le vol d'oiseau, plus long passage droit 1 550 m, 73 % le long des fils (66 % avec les villes),
villes 14,5 %, 40 lieux en 38 endroits, 9,5 km au plus sans lieu. Aucun reproche. Tout est égal au rapport.

**2. Le tracé sur la carte.** Regardé en quatre morceaux. Ce n'est pas une règle posée sur la carte : le port, la Nerthe, l'Arbois, l'Arc, la gorge des deux
barrages, Concors, la Durance et le canal de Manosque font huit paysages. Autres lieux à moins de 5 km, qui ne valent pas le détour : le château d'If (3,5 km),
l'oppidum d'Entremont (2,3 km), la tour de César (2,5 km), le château de Peyrolles (4,0 km).

**3. Dix lieux tirés au hasard**, relus dans la BD TOPO par leur clé. Nom et nature justes pour les dix ; les distances sont celles de la feuille à 10 m près.

| Km | Lieu | Nature IGN | Distance au milieu | Ce qu'en dit la feuille |
|---|---|---|---|---|
| 5,7 | Pont de la Grande Bigue | Pont | 176 m | Juste |
| 7,7 | Parc de la Calade | Parc | 142 m | Juste |
| 12 | Église de l'Estaque | Église | 18 m | Juste |
| 55,6 | Barrage Zola | Barrage | 16 m | Juste ; ne se reconnaît pas dans le jeu |
| 64,1 | Château de Vauvenargues | Château | 34 m | Juste |
| 69,2 | Concors | Sommet | 131 m | Juste |
| 74,7 | Église Saint-Pierre de Jouques | Église | 76 m | Juste |
| 76,9 | Notre-Dame de Consolation | Chapelle | 29 m | Juste |
| 81,9 | Pont de Mirabeau | Pont | 19 m | Juste ; dans le jeu, une route posée sur l'eau |
| 106 | Église Notre-Dame de Romigier | Église | 69 m | Juste |

Relus en plus : le Bimont, la source de la Marthe, le Grand Sambuc (bien un sommet), la Sainte-Victoire (1 950 m, à droite), justes ; Roquefavour, voir plus haut.

**4. Le vol et les images.** Vol de 12 à 772 m, 2 226 m de montée, pente de 15 m pour 100 m au plus : ni trou, ni marche. Au plus bas, 5,9 m du sol
(km 82,2). Au-dessus des arbres isolés, 3,9 m au moins. Les six images du dossier, dix-huit autres prises par le traceur et quatre nouvelles (km 18,42, 33,15,
60,55 et 93,38) ont été regardées : ni trou dans le sol, ni bâtiment flottant.

**5. Le budget.** Recompté au pas de 100 m sur dix kilomètres : 0 à 4, 8 à 9, 48 à 49, 75 à 78, 98,5 à 99,5. **Aucune vue au-dessus.** Les deux pires vues du
rapport se retrouvent au chiffre près.

| Kilomètres | Triangles, au plus | Appels, au plus |
|---|---|---|
| 0 à 4 | 368 895 (km 0,5) | 123 (km 1,8) |
| 8 à 9 | 280 579 (km 8) | 106 (km 8,4) |
| 48 à 49 | 338 135 (km 48,6) | 125 (km 48,2) |
| 75 à 78 | 375 269 (km 76,7) | 126 (km 76,7) |
| 98,5 à 99,5 | 312 599 (km 98,8) | 132 (km 99) |

**6. Les fichiers.** Le diff n'a que des ajouts : 258 carreaux, 19 carrés lointains, les deux dossiers de la route. Rien d'interdit par la section 7, aucun
nom de personne vivante, aucun chemin personnel. Les sources, les dates par département et le carreau corrigé sont dits ; `bilan.py` donne les mêmes dates et le
même poids, 27,3 Mo.

**7. Le raccord.** À Manosque, la route arrive au cap 62 degrés et `lyon-valensole` repart au cap 56 : **6 degrés**, règle tenue, et le rapport le dit. À
Marseille, `raccords.py` ne donne aucun raccord. Les deux bouts sont exactement ceux de `noeuds.json`.

## Ce qui n'est pas vérifié

- Le budget hors de ces dix kilomètres. Ils ont été choisis d'après le poids des carreaux et les pires vues du rapport, pas d'après un compte complet.
- Les comptes d'arbres dans l'eau (4 038 et 2 738) ; ceux des arbres de 40 m et plus (83, dont 52 à Marseille) sont justes.
- Le vol d'un bout à l'autre, un vrai téléphone, la nuit et la pluie.
- `node outils/check.mjs`, non relancé : le chef le lance en poussant.

# Seconde relecture

**Verdict : approuvée.** Aucun défaut critique, aucun important, trois mineurs nouveaux. L'abeille passe maintenant par-dessus l'aqueduc de Roquefavour.

Relu le 2026-12-28 sur `6d6c9af4`, seulement ce qui a bougé. Les kilomètres sont ceux de la ligne actuelle : 0,4 de plus qu'au-dessus, après le km 34.

## Critiques

Aucun.

## Importants

Aucun. **L'important de la première relecture est corrigé.** Distance de la ligne à l'axe de l'ouvrage (402 m dans la BD TOPO), et hauteur au-dessus de lui :

| Km | Distance à l'axe | Au-dessus de l'ouvrage | Au-dessus du sol |
|---|---|---|---|
| 33,1 | 3,8 m | 17,0 m | 40 m |
| 33,15 | 2,0 m | 15,1 m | 96 m |
| 33,2 | 0,2 m | 13,1 m | 89 m |
| 33,3 | 0,0 m | 12,1 m | 80 m |
| 33,4 | 1,3 m | 13,4 m | 50 m |
| 33,45 | 16 m | 13,2 m | 24 m |

## Mineurs

1. **Km 33,41 à 33,5 : « à 4 m près » et « d'un bout à l'autre » sont un peu trop forts** (`rapport.md`, `feuille-de-route.md`). C'est vrai du km 33,1 au km 33,4. La
   ligne tourne ensuite avant la fin : elle est à 7 m de l'axe au km 33,42, passe à 22 m du bout nord et à 19 m du bout sud. Toute la partie haute de
   l'ouvrage est bien survolée. Rien à redessiner ; à écrire « du km 33,1 au km 33,4 ».
2. **Km 33,4 à 33,8 : un virage de 138 degrés en 400 m**, 41 degrés en 100 m au plus. C'est moins serré que Notre-Dame de la Garde (87 degrés en 100 m), et le
   rapport le dit. C'est le prix du survol.
3. **Le rapport laisse `reseau.json` « à reporter ».** Depuis le 2026-12-28, la section 7 permet à la route d'y écrire ses propres tronçons (47,9 et 58,5 km). À faire
   par qui ouvre la PR.

Les mineurs de la première relecture : le vol sous les cimes, le palais Longchamp, les km 5 à 11 et la portée de la limite de 30 degrés sont maintenant dits dans le
rapport ; la Vieille Charité (147 m) et la fondation Vasarely (234 m) sont dans la feuille de route ; la branche contient tout `dev`. Restent, connus et dits : le
passage sans fil du km 65,2 au km 78,4, le toit rasé à 1,9 m (km 3,8), et ce qui vient des carreaux et du moteur.

## Ce qui a été vérifié

- **Le contrôle.** `make.py trace` relancé : aucun reproche, et tous les nombres du rapport (106,4 km, 1,56 fois, 1 550 m, 74 et 66 %, 15,4 km de villes, 42 lieux
  en 39 endroits, 9,5 km). Plus fort virage de `trace.json` : 27,6 degrés.
- **Le passage refait, km 32,7 à 34,2.** Recalculé tous les 10 m : ni trou, ni marche, 15 m pour 100 m au plus. L'abeille n'y est jamais sous les cimes d'un
  bois ; l'arbre isolé le plus proche est à 12,6 m sous elle (km 34,14), et elle ne survole aucun bâtiment. Avant le km 32,6, la ligne est inchangée ; après
  le km 34, le tracé est le même.
- **La route entière.** Sol à 5,7 m au plus près (km 93,35), arbre isolé à 5,3 m, 340 m sous les cimes aux quatre endroits dits, 206 m de haut au km 71 : égal
  au rapport.
- **Le budget**, recompté au pas de 100 m, aucune vue au-dessus. Les pires vues du rapport se retrouvent au chiffre près.

| Kilomètres | Triangles, au plus | Appels, au plus |
|---|---|---|
| 32 à 35 | 299 278 (km 34,1) | 121 (km 34,1) |
| 76,8 à 77,4 | 371 772 (km 77,1) | 124 (km 77,1) |
| 99 à 99,8 | 322 755 (km 99,2) | 134 (km 99,4) |
| 104 à 105 | 374 468 (km 104,3) | 116 (km 104,8) |

- **Les images.** `km-033`, `km-060`, `km-064` et `km-104` montrent « sur 106,4 » : elles sont de la ligne actuelle. `km-002` et `km-005` sont de l'ancienne, à un
  endroit qui n'a pas bougé ; le rapport le dit. La carte et l'image de contrôle sont à jour. Cinq autres images ont été regardées (km 33,1, 33,4, 33,7, 34,2 et
  93,8) : ni trou, ni bâtiment flottant. Au km 33,4, le canal en dents de scie est bien tel que le rapport le décrit.
- **Le raccord.** À Manosque, 62 degrés contre 56 : **6 degrés**, sous 30. Aucun raccord à Marseille.
- **Les fichiers.** Des ajouts seulement : 258 carreaux, 8 carrés lointains, les deux dossiers de la route. Rien d'interdit par la section 7, aucun chemin
  personnel. `bilan.py` donne les mêmes dates et le même poids, 27,2 Mo.
- **Les tests** `commun/line.test.ts` et `commun/referentiel.test.ts` : 81 sur 81, dont le cap ramené de 360 à 0 (km 88,1).

## Ce qui n'est pas vérifié

- Le budget hors de ces kilomètres, les comptes d'arbres dans l'eau, le vol d'un bout à l'autre, un vrai téléphone, la nuit et la pluie.
- `node outils/check.mjs`, non relancé : il passe au moment de pousser.
- Aucune image nouvelle n'a été prise : celles du traceur ont été relues.

## Relecture des gares

Relu le 2026-12-29 sur `cfe64d42`, par un relecteur qui n'a pas posé les gares. Seuls les gares et les villages sont relus ici, selon la section 7 du cahier du traceur.
Aucun défaut critique, aucun important, quatre mineurs.

### Importants

Aucun.

### Mineurs

1. **Digue-de-Propolis, km 90,4 : le village est à cheval sur deux communes.** La gare est bien à Saint-Paul-lès-Durance, mais à 7 m de la limite, qui suit la Durance. Les planchers sont à
   gauche de la ligne : l'auberge et quatre maisons sur sept (1, 2, 4 et 6) sont à Beaumont-de-Pertuis. La règle est tenue et la commune citée reste juste. Une phrase dans la feuille de route
   suffirait, comme celle qui dit la limite de Ventabren à Roquefavour.
2. **Savon-de-Cire, km 0 : la place est plus serrée que le rapport ne le dit.** Il parle d'une maison au bord de la chaussée. Mesuré sur la vue, la maison 2 touche la chaussée ; l'auberge et les
   maisons 3, 6 et 7 en sont à 0,3 m au plus. La maison 1 est à 0,2 m d'un immeuble, ce que le rapport ne dit pas. Aucun plancher n'est sur un toit ni sur la chaussée. La première gare ne
   bouge pas : à dire dans le rapport, et à regarder dans le jeu.
3. **Victoire-des-Essaims, km 65,7 : « face à la Sainte-Victoire » trompe un peu.** La montagne est bien au sud, à 2,6 km. Mais la ligne va au nord-nord-est (cap 33°) et la vue au repos
   regarde dans ce sens : la Sainte-Victoire est derrière le joueur, qui doit tourner la vue pour la voir. Écrire « la Sainte-Victoire dans le dos, au sud » serait plus juste.
4. **Perchoir-au-Pollen, km 18,2 : l'auberge n'est qu'à moitié sur la cime**, avec 13 m de vide sous le bord qui dépasse, et la vue au repos est limitée. Le rapport dit les deux. L'outil
   l'accepte ; à regarder dans le jeu.

### Ce qui a été vérifié

| Point | Résultat |
|---|---|
| `--controle` | Vert : « 6 villages, every check holds », code 0, sans aucune note |
| `outils/villages.test.mjs` | Relancé : 33 tests sur 33 |
| `check.mjs` | Relancé : vert, 6 188 fichiers |
| Les communes | Demandées à l'IGN au point de chaque gare : les sept sont justes. La limite de Ventabren est à 59 m de la gare de Roquefavour |
| Les lieux cités | L'aqueduc de Roquefavour est à 294 m, à l'ouest de la gare ; l'église Saint-Blaise à 111 m, 17 m plus haut que le sol sous la gare, donc bien un village perché ; le Montauron à 121 m ; le barrage de Cadarache à 154 m, en amont ; l'église Saint-Jean-de-Malte est au km 48,6, 300 m avant la gare d'Aix |
| Les écarts entre gares | 18 160, 15 680, 15 040, 16 820, 24 720 et 16 007,5 m : tous entre 15 et 25 km |
| Les noms | Uniques parmi les 117 noms posés aujourd'hui sur quinze routes, sauf Mont-Nectar, repris à l'identique de `lyon-valensole`, comme il se doit. Marseille et Manosque ont le nom fixé pour leur nœud. Le moteur d'adresses de l'IGN ne connaît aucun lieu du même nom. Ni personne, ni marque |
| Ce qu'ils racontent | Le savon, le village perché, l'aqueduc, le calisson, la Sainte-Victoire, le barrage : un vrai trait par village |
| Les sortes | Les six sont celles que propose `--options`, toutes différentes, avec un seul grand mât. À Manosque, `stilts` est suivi de `roofs` : pas de répétition. Aucune route n'arrive à Marseille. Le village de `lyon-valensole` le plus proche, à Mirabeau, est à 7,5 km de Cadarache, et d'une autre sorte |
| La fourchette | En bas 3, entre deux 2, en l'air 1, six sortes : dans la règle de quatre à sept villages. Aucune phrase « Écart … : » n'est due, et la feuille de route donne la répartition en face de la règle |

Les six vues `--image` ont été écrites de nouveau et regardées une à une :

| Village | Ce qu'on voit |
|---|---|
| Savon-de-Cire | Tout est sur le sol nu, entre un immeuble et les voies du quai. Reste le mineur 2 |
| Perchoir-au-Pollen | Les sept maisons sont sur des cimes : c'est voulu. Ni toit ni eau dessous. Reste le mineur 4 |
| Aqueduc-au-Nectar | Un pré nu et presque plat, sans toit ni eau. L'arbre le plus proche est à 11 m de l'auberge |
| Calisson-de-Miel | L'auberge sur un toit, les cinq maisons sur le toit voisin : c'est voulu. La maison 4 effleure une cime, 0,75 m plus bas au moins |
| Victoire-des-Essaims | L'auberge et trois maisons, à plus de 17 m au-dessus du versant. De petits arbres loin dessous |
| Digue-de-Propolis | Tout est sur l'eau, 2,2 m au-dessus, à plus de 15 m de la rive : c'est voulu pour des pilotis |

### Ce qui n'est pas vérifié

- Les villages n'ont pas été vus dans le jeu : ni les planchers, ni la vue au repos. Trois images prises juste avant les gares (km 18,1, 48,8 et 65,6) et celle du km 90,3 ont été regardées ;
  elles ne montrent pas les villages.
- Le savon de Marseille, le calisson d'Aix et la propolis qui bouche les fuites n'ont été jugés que de mémoire.
- L'existence d'un lieu réel du même nom hors du moteur d'adresses de l'IGN, et celle d'une marque, n'ont été jugées que de mémoire.
- L'unicité des noms et la suite des sortes valent pour les routes qui ont leurs villages aujourd'hui.

**Approuvée.**
