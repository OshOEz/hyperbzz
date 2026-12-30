# Relecture de `nantes-angers`

**À corriger**, pour un seul défaut important, que le rapport dit lui-même : au km 21,96, l'abeille traverse le toit d'une grande serre sur 63 m. Le reste tient : le tracé est beau, les contrôles sont verts,
les villages sont bien posés. Relu le 2026-12-30, au commit `b576b565`.

## Critiques

Aucun.

## Importants

1. **Km 21,96 : 63 m dans le toit d'une serre, jusqu'à 2,2 m sous le toit.** Retrouvé par `toits.mjs`, c'est le seul toit traversé de la route. La serre fait 10 790 m², haute de 8,2 m dans la BD TOPO ; la ligne vole
   à 29,7 m d'altitude, 2,6 m au-dessus du haut du mur. L'image du km 21,86 montre l'abeille le long du mur, plus bas que le faîte. D'après le journal, les autres routes ont été
   écartées de leurs toits, sauf un passage de 3 m à 0,6 m sous un toit (`amiens-paris`).
   - **La correction du rapport marche**, recalculée sur les bâtiments de la BD TOPO : les points 149 à 152 de `trace.json` décalés vers l'ouest passent à 23 m du mur, et ne touchent aucune autre serre. La
     suivante est à 13 m de la ligne brisée, et non à 17 m comme l'écrit le rapport. Le tracé s'allonge de 18 m, soit toujours 1,58 fois le vol d'oiseau ; le plus fort virage entre deux points est de 15°, comme avant.
   - À refaire ensuite : `make.py trace`, la ligne, les carreaux, `toits.mjs`, le `s` des quatre villages situés après Goulaine et celui du bout, `sites.json`, le contrôle des villages, les
     kilomètres de la feuille de route et le rapport.

## Mineurs

1. **Km 13,5 à 18,3 et 19,7 à 20,6 : le marais de Goulaine est peint en lac**, 5,6 km sous la ligne, mesurés tous les 20 m. Aux km 16,7 et 16,9, les images ne montrent que de l'eau, avec des toits posés dessus. C'est l'un des
   quatre détours qui font l'idée de la route, et il se lit mal ; le village du km 17,4 est une barge sur cette eau. Le tracé n'y est pour rien : à trancher pour tout le réseau, comme le rapport le propose.
2. **Budget, km 0 : 134 appels de dessin, et non 126 au km 26,4.** Le compte du rapport date d'avant les villages : celui de Nantes ajoute des appels à la première vue. La limite de 150 tient. Les
   triangles sont ceux du rapport.
3. **Km 61,2, Courossé : la feuille de route promet un « amphithéâtre de rochers »**, alors que le rapport et `km-061.jpg` montrent une pente boisée sans rochers. Écrire ce qu'on voit. De même pour l'étang
   Saint-Nicolas « entre ses rochers » (km 123,9) : `km-124.jpg` montre des pentes et des arbres.
4. **Km 1,75 environ, Nantes : un bâtiment de quatre étages posé dans la Loire**, à droite de la ligne. Dit par le rapport ; défaut de la donnée.
5. **Km 117 et 124,4 : des éclats blancs en ligne brisée sur l'eau.** Dits par le rapport ; défaut du moteur, bien visible dans `km-124.jpg`.
6. **La cathédrale de Nantes manque à la feuille de route** : elle est à 219 m du départ, donc sous les 300 m. L'ajouter à `fils.json` et au tableau, ou dire pourquoi non.
7. **Le bout, à Angers, est à 83 m d'une voie de type autoroutier**, selon le rapport. Rien à faire ici : c'est à `angers-tours`, qui y posera sa première gare, et à l'agent principal.

## Ce que j'ai vérifié

| Point | Résultat |
|---|---|
| `make.py trace` | Sans erreur ; les mêmes nombres que le rapport : 127,0 km, 1,58 fois le vol d'oiseau, 1 700 m tout droit au plus, 65 % le long des fils, 10,4 % en ville, 66 lieux en 62 endroits |
| Nœuds | Arrivée à Angers au cap 96°, départ d'`angers-tours` au cap 103° : 7°. Aucun tronçon de `reseau.json` n'arrive à Nantes |
| Le tracé sur la carte | Regardé en entier, en cinq morceaux. Rien d'une règle posée sur la carte : la Loire d'une berge à l'autre, les méandres de l'Èvre suivis de près, le crochet du Layon, l'étang. Les passages les plus simples sont les vignes du km 20 au km 32 et le plateau du km 56 au km 59 ; ils courbent et vont d'un lieu à l'autre |
| Beaux lieux à moins de 5 km | Cherchés dans la BD TOPO (châteaux, culture, religion). Aucun ne justifie un détour : à 1,58, il ne reste que 0,02 de marge. Le château d'Ancenis (2,9 km) et celui de Clermont (490 m, vu du fleuve) sont expliqués dans la feuille de route ; la Baronnière est à 308 m de l'Èvre (km 64,7), le château d'Angers à 367 m de l'arrivée |
| Dix lieux tirés au hasard | L'île Neuve, la Bourgonnière, la tour d'Oudon, le pont de Bouchemaine, les Malécots, l'île de Chalonnes, le Moulin Maudire, l'abbatiale de Saint-Florent, Notre-Dame de Béhuard, la butte de la Roche : clé, nom, nature et distance justes, à 10 m près. L'abbatiale n'a pas de nom dans l'IGN, et le contrôle le dit |
| Le vol | De 4,9 à 118,1 m, 1 589 m de montée, 15 m pour 100 m au plus. Ni trou, ni marche. Zéro mètre sous les cimes, un seul toit traversé (important 1) |
| Les images | Les six du dossier et huit autres du traceur : ni trou dans le sol, ni arbre dans l'eau |
| Le budget | Refait sur **toute** la ligne au pas de 100 m, donc sur les dix kilomètres les plus lourds : 0 vue au-dessus. Au pire 390 924 triangles (km 126,1) et 134 appels (km 0) ; 364 306 triangles pendant un changement de niveau |
| Les villages | `--controle` : « 6 villages, every check holds ». Écarts de 17,0 à 24,9 km ; cinq sortes, jamais deux de suite ; un seul écart à la proposition, expliqué. `planchers.mjs` : « free » partout, 158 à 271 boîtes. Les six vues de dessus regardées : aucun plancher mal posé |
| Les noms | Sept noms absents des `villages.json` et des fichiers de nœuds de tous les arbres voisins ; ni personne, ni marque |
| Le diff | 407 carreaux et 81 carrés lointains, tous ajoutés ; le reste est dans les deux dossiers de la route. Aucun chemin personnel, aucun nom de machine. Images et rapport : 1,4 Mo |
| Les sources | Éditions, dates et nombres de carreaux égaux à ceux de `bilan.py` ; trous du LiDAR et correction à la main dits |
| `node outils/check.mjs` | Vert ; la branche contient tout `origin/dev` tel qu'il est dans cet arbre |

## Pas vérifié

- La route en vol continu, sur un vrai téléphone, de nuit ou sous la pluie ; les villages dans le jeu, vus seulement de dessus.
- La correction de la serre n'est pas fabriquée : seule sa géométrie est recalculée, sur la ligne brisée.
- L'absence d'un lieu réel qui porterait déjà le nom d'un des villages.
- La distance de 83 m entre le nœud d'Angers et la voie, et les faits que la feuille de route dit de mémoire.
- La correction du bord du carreau `369_6692` n'a pas été reprise à la source ; les bords se joignent, le contrôle du dépôt le dit.

**Verdict : à corriger.**
