# Relecture de `bourges-moulins`

Faite le 2026-12-30 sur la branche telle qu'elle est après « Joint les bords de deux carreaux ». Aucun défaut critique, aucun défaut important, six mineurs.

**Verdict : approuvée.**

## Ce qui a été vérifié

| Point | Résultat |
|---|---|
| `make.py trace` | Relancé, aucun reproche, et les mêmes nombres que le rapport : 144,6 km, 1,59 fois le vol d'oiseau, 1 800 m tout droit au plus, 63 % le long d'un fil, 6,7 km de ville (4,7 %), 37 lieux en 34 endroits, 13,2 km au plus sans lieu |
| Les nœuds | `raccords.py` : 8° et 11° à Bourges, 5° à Moulins. Sous 30° partout, et le rapport les dit |
| Le tracé sur la carte | Regardé en entier, par morceaux de 25 km. Rien d'une règle : méandres de l'Auron, clairière de l'Anguillerie, descente sur Noirlac, étangs de Tronçais, boucle de Souvigny, Queune, Allier |
| Le vol | Recalculé sur les carreaux : de 6,0 à 70,2 m du sol, 27,1 m au milieu, 1 774 m de montée, 15 m pour 100 m au plus (km 55,9, 56,0 et 72,1). Ni trou, ni marche. Aucun toit traversé. 146 m sous des cimes, aux cinq endroits et aux profondeurs du rapport : mineur 1 |
| Les images du moteur | Les six images et la carte de la branche, et 26 des images de l'atelier. Aucun trou, aucun bâtiment flottant, aucun arbre dans l'eau. Les rubans clairs sur l'eau et les monuments en immeubles viennent du moteur ; le rapport les dit |
| Le budget | Recompté au pas de 100 m sur les dix kilomètres les plus lourds : km 0 à 6 et km 58 à 62. Au plus 364 124 triangles (km 58,9) et 137 appels (km 5,2), aucune vue au-dessus. Pareil que le rapport |
| Les villages | `--controle` : « 9 villages, every check holds ». Les neuf vues de dessus refaites et regardées : rien de mal posé. Jamais deux fois la même sorte de suite. Noms uniques parmi toutes les routes en cours, sans personne ni marque ; ceux des deux bouts sont ceux fixés pour le réseau |
| Le diff | 546 fichiers, tous ajoutés, tous permis : 467 carreaux, 60 carrés lointains, 10 fichiers de la ligne, 9 documents (1,3 Mo). Ni nom de personne vivante, ni chemin personnel, ni nom de machine. Sources dites, sauf mineur 4 |
| `node outils/check.mjs` | Relancé : vert. La branche a tout `dev` du jour |

## Dix lieux tirés au hasard

Nom et nature relus dans la BD TOPO, et ce qu'en dit la feuille de route sur la carte de l'IGN.

| Km | Lieu | Résultat |
|---|---|---|
| 3,8 | Plan d'eau du Val d'Auron | Juste, suivi dans sa longueur |
| 20,7 | Chapelle de Feularde | Nature juste ; sans nom dans l'IGN (mineur 3) |
| 22,6 | Église d'Annoix | Juste, un bras passe bien derrière le village |
| 32,0 | Collégiale de Dun-sur-Auron | Juste |
| 32,2 | Tour de l'Horloge de Dun-sur-Auron | Juste, un beffroi pour l'IGN |
| 58,4 | Lac de Virlay | Juste, dans une boucle du Cher ; la ligne passe au bord de son île |
| 92,2 | Étang du Breux | Juste, contre un bois, survolé dans sa longueur |
| 107,7 | Château de Pont Lung | Nom et chapelle justes ; il n'est pas au bord du ruisseau (mineur 2) |
| 114,9 | Étang de Bourbon-l'Archambault | Juste, traversé |
| 144,5 | Centre national du costume et de la scène | Nom, nature et rive justes |

## Les défauts

**Critiques** : aucun.

**Importants** : aucun.

**Mineurs** :

1. **Km 5,31 à 5,39 : l'abeille vole dans les arbres.** 64 m, 3,7 m sous la cime au plus. À l'image, le feuillage couvre la moitié droite et le bas de l'écran ; l'abeille et l'horizon restent visibles. Quatre endroits plus courts : km 13,27 (20 m, 2,4 m),
   15,36 (32 m, 1,3 m), 73,56 (4 m, 2,4 m) et 84,14 (26 m, 2,8 m). Le rapport les dit et donne le décalage. À faire si la ligne est refaite pour une autre raison.
2. **Km 107,7 : le château de Pont Lung n'est pas « au bord du ruisseau ».** Le cours d'eau le plus proche, le ruisseau de Pont Lung, est à 624 m, et le château est sur une hauteur. Il n'y a près de lui qu'une petite retenue, à 168 m. Phrase à corriger dans la feuille de route.
3. **Km 20,0 et 20,7 : le château de Chambon et la chapelle de Feularde n'ont pas de nom dans l'IGN.** Leur nature est acceptée, et leur nom vient du lieu-dit habité, à 67 m et à 35 m. La feuille de route devrait le dire.
4. **Les faits « vérifiés auprès de plusieurs sites du patrimoine et du tourisme » ne citent aucun site.** On ne peut pas les recontrôler. Les nommer dans la feuille de route ou dans `sources.md`.
5. **Km 97,8 : un troisième village a une maison sous le tube.** Le rapport n'en compte que deux, Dun et Meillant. À Theneuille, la maison 5 et la ruche débordent aussi sous le tube, 28 m plus bas. Rien ne se touche : c'est le rapport qui est à compléter.
6. **Km 129,6 : Prieurale-de-Cire est à 1,9 km de la prieurale**, avec quatre maisons dans des arbres isolés. Son nom promet un monument qu'on ne voit pas de près. Le rapport le dit : plus près, le dernier écart passerait sous 15 km.

## Beaux lieux à moins de 5 km, non survolés

Rien qui justifie de redessiner, d'autant que la longueur est presque au plafond.

- **Le palais Jacques-Cœur**, à 495 m du départ, à Bourges : les feuilles de route d'`orleans-bourges` et de `tours-bourges` le citent. La feuille de route d'ici ne le dit pas.
- **Le château des ducs, le Jacquemart et la cathédrale de Moulins**, de 790 à 860 m de l'arrivée : laissés à `moulins-roanne`, c'est dit.
- **La butte de Montrond**, à 430 m au km 60,2 : vue de la ligne, pas survolée.
- **L'étang de Pirot**, le plus grand de Tronçais : 4,8 km, mesure retrouvée. Écarté pour la longueur, c'est dit.
- **Les châteaux de Thaumiers** (3,2 km, km 39), **de Bigny** (3,7 km, km 54) et **l'Augère** (3,8 km, km 123,5) : trop de détour.

## Ce qui n'a pas été vérifié

- La route n'a pas été volée d'un bout à l'autre, ni vue sur un téléphone. L'arrivée, du km 143,6 au km 144,6, n'est sur aucune image.
- Aucun village n'a été vu dans le jeu : seulement les vues de dessus.
- La hauteur des câbles, dont ceux du km 127,8 : absente des données.
- Le budget des 134 autres kilomètres : repris du rapport, dont les dix recomptés sont identiques.
- Les faits d'histoire et d'architecture, au-delà de ce que dit l'IGN.
- Les autres sortes de village : aucune des trois routes voisines n'a encore ses villages, l'alternance aux deux nœuds reste à contrôler.
- Que les noms de villages ne soient pas ceux de vrais lieux.

**approuvée**
