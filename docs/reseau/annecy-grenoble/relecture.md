# Relecture de `annecy-grenoble`

**À corriger.** Aucun défaut critique, un défaut important, neuf mineurs. L'important : à Chambéry, l'abeille entre dans le château des ducs. Un décalage
d'environ 80 m sur un peu plus d'un kilomètre suffit, d'après le calcul.

Relue le 2026-12-28, sur le diff `origin/dev...HEAD`, au commit `0251740`.

## Ce qui a été vérifié

| Point | Résultat |
|---|---|
| `make.py trace` | Relancé, code 0, aucun reproche. Mêmes nombres que le rapport : 129,2 km, 1,53 fois le vol d'oiseau, 1 900 m tout droit au plus, 81 % sur un fil, 6,1 km de ville, 63 lieux en 55 endroits, 7,4 km sans lieu au plus |
| Le tracé sur la carte de l'IGN | Regardé en entier, en six morceaux. Ce n'est pas une règle posée sur la carte : il suit les rives des deux lacs, le Laudon, le Chéran, le Sierroz, l'Hyères, les deux Guiers, puis passe trois cols. La plus belle part : la boucle du monastère et les gorges du Guiers Mort |
| Dix lieux tirés au hasard | Redemandés à l'IGN par leur clé : nom, nature et kilomètre sont ceux de la feuille de route, à 0,1 km près, et rien de faux n'est dit d'eux. Pont de l'Île Verte, Grand Goulet, pont de Prérouge, pont de l'Eau Morte, Pont Vieux de Cognin, pont de Cherlieu, pont des Corbeillers, château Thomas II, église Saint-Pierre de Maché, col de Leschaux |
| Le vol | Recompté tous les 5 m sur les carreaux : aucun trou, pente de 15 m pour 100 m au plus, 5,5 m au moins au-dessus du sol. Aucun arbre isolé touché : le plus proche est à 5,2 m sous l'abeille (km 48,56). Les toits, eux, sont touchés : voir plus bas |
| Les images | Les six du dossier et six autres, prises par le traceur (km 33, 69,3, 69,36, 69,4, 113,5 et 128) : ni trou, ni marche, ni vol dans les arbres. Au km 69,4, la caméra est dans un mur |
| Le budget | Km 20 à 30 recomptés au pas de 100 m, autour de la vue la plus lourde : 383 660 triangles au km 24,4, comme dans le rapport ; 129 appels au plus ; aucune vue au-dessus |
| Les nœuds | `raccords.py` : à Grenoble, arrivée au cap 226°, départ de `grenoble-sisteron` au cap 253°, soit **27°**, sous les 30° voulus. Le rapport le dit. Aucune route n'arrive encore à Annecy |
| Le diff | Que des ajouts, tous dans les dossiers permis : 412 carreaux, 53 carrés lointains, les fichiers de la ligne et ceux de `docs/reseau/annecy-grenoble/` (1,4 Mo pour 1,5). Aucun nom de personne vivante, aucun chemin personnel, aucun nom de machine trouvé |
| Les sources | Éditions et dates de `sources.md` conformes à `bilan.py` ; 40,3 Mo ajoutés, 0,31 Mo par km. Les trous du LiDAR HD et la correction de `919_6475` sont dits |

## Critiques

Aucun.

## Importants

1. **Km 69,36 à 69,48 et km 69,90 à 69,97, Chambéry : l'abeille traverse deux toits.** Recalculé : le toit dessiné du château des ducs dépasse le vol de 2,4 m,
   puis de 4,6 m ; celui du grand bâtiment avant Cognin, de 8,3 m. Au km 69,3, un mur barre la vue ; au km 69,4, l'image est toute brune. C'est l'étape de la
   route, et son plus grand monument de ville.

   Le rapport le dit honnêtement, et la cause est bien dans le moteur (le faîte monte avec la largeur du bâtiment). Mais il conclut que « déplacer cette
   route ne corrigerait donc pas le défaut » : c'est vrai pour `chartres-paris`, faux ici. Calcul fait sur les bâtiments des carreaux, en décalant la ligne
   du km 69,0 au km 70,3 :

   | Décalage | Ce que le toit dessiné ajoute, au plus, au château (km 69,3 à 69,5) | Au grand bâtiment (km 69,8 à 70) |
   |---|---|---|
   | Aucun | 10,2 m | 18,8 m |
   | 80 m au sud | 4,3 m | 0,1 m |
   | 100 m au nord | 4,2 m | 2,8 m |

   L'abeille garde 5,5 m au-dessus des toits mesurés : au-delà, elle entre dans le toit dessiné. **Correction proposée** : passer à environ 80 m au sud du km 69,2 au
   km 70,1, en rejoignant le tracé en douceur de part et d'autre (au km 69,0, un décalage de 80 m ajouterait 6,9 m). Le château et l'église de Maché restent à
   moins de 300 m, et le château se verrait enfin de côté. Il faut ensuite refaire la ligne, puis les carreaux manquants s'il y en a, recalculer les
   toits et reprendre une image vers le km 69,4. Le plafond du faîte dans le moteur reste une bonne idée pour tout le réseau.

## Mineurs

1. **Des passages très hauts.** 6,6 % de la route est à plus de 100 m du sol : 187 m au km 87,4, 184 m au km 107,8, 162 m entre les km 112 et 114, 217 m au km 125,7. C'est
   la limite de pente de la fabrique, et le rapport le dit. Le château d'Arvillers (km 125) se voit donc de très haut.
2. **Des virages serrés au pas de 100 m** : 59° au km 69,0, 56° au km 17,4, 50° au km 105,9, 46° au km 0,4, 45° au km 88,7. Le rapport dit « aucun virage ne dépasse
   28 degrés » : c'est vrai d'un point du tracé au suivant, pas de ce que l'abeille fait en 100 m. À préciser, et à regarder en vol.
3. **Km 129,2, la Bastille de Grenoble** est à 520 m de la ligne : le lieu le plus connu de la ville n'est vu que d'en bas. La feuille de route la cite, sans la
   compter. Acceptable, puisque la route finit au pied.
4. **Des lieux déjà sous le vol, mais absents de la feuille de route** : la porte Saint-Laurent (km 128,8, 99 m), le Musée dauphinois (171 m) et la cathédrale
   Notre-Dame de Grenoble (292 m) au km 129,2, le musée Hébert (km 127, 293 m). Des lignes à ajouter, rien à redessiner.
5. **Beaux lieux laissés à moins de 5 km** : le château de Menthon (3,3 km du km 8,4) et le château de Bourdeau (2,5 km du km 51,2), chacun sur l'autre rive de son lac. Les
   atteindre coûterait plus de 4 km ; la route est déjà à 1,53 pour 1,6. Choix raisonnable.
6. **Km 58 à 67, la Leysse** : aéroport, échangeur, zone d'ateliers. C'est le passage le moins beau, et le rapport le dit. Rien de mieux n'a été vu sur la carte entre
   le lac et Chambéry.
7. **Km 56 à 58, des arbres et des buissons dans l'eau** au bout du lac du Bourget, revus sur `km-058.jpg`. Défaut général, déjà vu sur `gap-sisteron`. À reporter.
8. **Km 124,6, la vue sur Grenoble** : la ville s'arrête au bord des carreaux, puis vient une plaine nue, couleur de sable. C'est le grand moment de l'arrivée. Km 128 :
   ruban clair au milieu de l'Isère. Km 105,8 : le monastère a l'air d'un immeuble. Tous viennent du moteur ou de la fabrique, et tous sont dans le rapport. À reporter.
9. **La feuille de route dit encore** que « ce qu'on voit » ne vient « pas encore du moteur ». Vingt-cinq images ont été regardées depuis : au moins le monastère, le
   Grand Goulet et les gorges qui « se devinent » (km 33 et 46,9) peuvent être décrits tels qu'on les voit.

## Ce qui n'est pas vérifié

- La route n'a pas été volée en continu, ni sur un téléphone.
- Le décalage proposé à Chambéry est un calcul sur les bâtiments des carreaux : ni le vol, ni les virages, ni le contrôle du tracé n'ont été refaits avec lui.
- Le budget hors des km 20 à 30, dont les 132 appels du km 103,8 : lus dans le journal du traceur, pas recomptés.
- Les captures ont été regardées, pas refaites. `check.mjs` n'a pas été relancé.
- Les beaux lieux manqués ont été cherchés dans les données de l'IGN autour des deux lacs, du Chéran, de Chambéry, du monastère et de Grenoble. Autour des Échelles, l'IGN n'a
  pas répondu : sur la carte seulement.
- Dix lieux sur 63 ont été repris par leur clé ; les autres, par la seule sortie de `make.py trace`.

**À corriger.**

---

# Seconde relecture

**Approuvée.** Le défaut important est corrigé, mesure à l'appui. Aucun critique, aucun important, cinq mineurs, dont aucun ne demande de redessiner la route.

Relue le 2026-12-28, sur le diff `origin/dev...HEAD`, au commit `b6cc716d`. N'est revu que ce qui a bougé : le passage de Chambéry, ce qui en découle, et les documents.

## Le défaut important : corrigé

**Km 69,1 à 70,2, Chambéry : l'abeille ne traverse plus aucun toit.** Recalculé par un programme à part, avec `shapeOf` du moteur, à chaque mètre de la route et sur 20 m de
large, bâtiments des carreaux voisins compris. Le même programme retrouve bien le défaut sur l'ancienne ligne :

| Où | Ancienne ligne | Ligne actuelle |
|---|---|---|
| Km 69,3 à 69,5, le château des ducs | 5,9 m **dans** le toit | 9,1 m au-dessus, au moins |
| Km 69,8 à 70, le grand bâtiment avant Cognin | 9,9 m **dans** le toit | 16,7 m au-dessus, au moins |
| Km 70,5 | 3,0 m au-dessus | 3,0 m au-dessus |
| Km 70,7 | 3,3 m au-dessus | 3,7 m au-dessus |

Sur toute la route, les seules marges sous 6 m sont au km 0,1 (4,0 m), au km 70,5 et au km 70,7 : les valeurs du rapport. Les dix images prises entre les km 69,1 et 70,7
sur la ligne corrigée ont été regardées : ni mur dans la caméra, ni trou, ni marche.

## Ce qui a été vérifié

| Point | Résultat |
|---|---|
| `make.py trace` | Relancé, code 0, aucun reproche : 129,2 km, 1,53 fois le vol d'oiseau, 1 900 m tout droit au plus, 81 % sur un fil, 6,1 km de ville, 67 lieux en 55 endroits, 7,4 km sans lieu au plus. Ce sont les nombres du rapport |
| Le passage refait | Aucun carreau ne manque. Pente de 15 m pour 100 m au plus, sur toute la route. À Chambéry, 13 m de montée au plus pour 100 m (km 69,1 à 69,2), sans marche. Le virage de l'étape passe de 59° à 53° |
| Les lieux de Chambéry | Aucun perdu : château à 73 m, cathédrale à 89 m, église de Maché à 130 m, Pont Vieux à 48 m. Les quatre lieux de Grenoble et de La Tronche sont ajoutés et acceptés par le contrôle, à 95, 170, 292 et 292 m |
| Le budget | Km 69 à 73 recomptés au pas de 100 m : 394 497 triangles au km 72,5 sur téléphone couché, 392 370 sur ordinateur, comme dans le rapport ; 121 appels au plus ; aucune vue au-dessus |
| Les nœuds | `raccords.py` : à Grenoble, arrivée au cap 226°, départ de `grenoble-sisteron` au cap 253°, soit **27°**, sous les 30° voulus. Le rapport le dit. Aucun défaut |
| Les nombres du rapport | `bilan.py` : 412 carreaux et 53 carrés lointains nouveaux, 40,3 Mo, 0,31 Mo par km. 450 emplacements (331, 73 et 46), 2 980 m sans emplacement à partir du km 112,7, vol de 218 à 1 350 m, 2 790 m de montée : tous justes |
| Les images | `km-069.jpg`, `km-072.jpg`, `km-087.jpg`, `km-106.jpg` et `km-125.jpg` sont prises sur la ligne actuelle ; `km-005.jpg` et `km-058.jpg` datent d'avant, sur une partie qui n'a pas bougé. La carte et l'image de contrôle montrent la ligne actuelle. Ce que le rapport en dit est vrai |
| Le diff | 484 fichiers, tous ajoutés, tous permis par la section 7 : 412 carreaux, 53 carrés lointains, 8 fichiers de la ligne, 11 de `docs/reseau/annecy-grenoble/` (1,4 Mo). Aucun chemin personnel, aucun nom de machine |
| `check.mjs` | Relancé après la reprise de `dev` : vert |

## Critiques

Aucun.

## Importants

Aucun.

## Mineurs

1. **Km 116,0, juste après le col de Porte : l'abeille traverse la cime d'un ou deux sapins dessinés, sur 16 m.** Leur pointe monte jusqu'à 3,2 m au-dessus du vol ; l'un est
   à 3,2 m de l'axe, avec 6,2 m de rayon à cette hauteur. Au km 85,4, elle en frôle un autre, sur 1 m. La route n'a pas bougé là, et la première relecture n'avait compté que
   les arbres isolés. La cause est dans le moteur : il replante les arbres d'un bois à des places tirées au sort, jusqu'à 15 % plus hauts que la hauteur médiane. Le même calcul
   en trouve sur des lignes de `dev` : 27 m en trois endroits sur `paris-sens` (km 85), 26 m d'un coup sur `lyon-valensole` (km 54,3). À corriger dans le moteur, pour tout
   le réseau, en écartant les arbres du vol. Le rapport ne le dit pas : à reporter.
2. **Km 69,2 à 69,5, le château se voit peu** : il est à droite, et la caméra regarde à gauche. Le rapport le dit, avec sa raison. Choix acceptable : le passage par le nord laisse
   moins de marge au grand bâtiment.
3. **Les hauteurs maximales sont lues tous les 100 m** : au pas de 5 m, on trouve 186 m au km 87,4 (181 dans le rapport), 187 m au km 107,8 (177) et 217 m au km 125,7 (213).
   L'écart ne change rien au jugement.
4. **Quatre virages de plus de 45° en 100 m** : 56° au km 17,4, 53° au km 69,0, 50° au km 105,9, 46° au km 0,4. Le rapport les dit maintenant, avec les bonnes valeurs. À regarder
   en vol.
5. **Aucune gare n'est posée, et le rapport n'en parle pas.** `outils/villages.mjs` est dans l'arbre depuis la reprise de `dev` : selon `CHEF.md`, une route qui n'est pas encore en
   PR pose ses gares, et la PR porte une ligne `Gares : posées` ou `Gares : à venir`. C'est l'étape suivante, pas un défaut du tracé ; au chef de la lancer ou de l'écrire.

Les autres mineurs de la première relecture sont corrigés (feuille de route, lieux ajoutés, virages dits) ou gardés avec une raison, dans un tableau du rapport.

## Ce qui n'est pas vérifié

- La route n'a pas été volée en continu, ni sur un téléphone.
- Le budget hors des km 69 à 73, dont les 133 appels du km 103,6 : lus dans le journal du traceur, pas recomptés.
- Les captures ont été regardées, pas refaites.
- Le calcul des toits et des cimes vaut pour l'abeille, pas pour la caméra derrière elle.
- Les 304 539 arbres et les 4 577 dans l'eau, et les toits de `chartres-paris`, n'ont pas été recomptés.

**Approuvée.**
