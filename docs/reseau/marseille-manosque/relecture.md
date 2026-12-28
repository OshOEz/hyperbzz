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
