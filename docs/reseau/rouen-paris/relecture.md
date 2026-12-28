# Relecture de `rouen-paris`

**À corriger.** Aucun défaut critique, deux importants, tous deux aux bouts de la route : l'abeille traverse un toit de l'Hôtel-Dieu juste avant l'arrivée, et
elle part 125 m au-dessus de Rouen. Le tracé lui-même est beau, et les mesures du rapport se retrouvent.

## Les défauts

**Critiques** : aucun.

**Importants** :

1. **Six toits traversés, 132 m en tout ; le pire est l'arrivée.** Mesuré mètre par mètre avec les toits que dessine le moteur (`shapeOf`,
   `moteur/src/build/buildings.ts`). Le rapport dit « aucune plongée dans le décor » : c'est vrai de la surface du LiDAR, pas de ce que le joueur voit.

   | Km | Longueur | Sous le toit | Où |
   |---|---|---|---|
   | **174,04 et 174,15** | **64 m et 11 m** | **9,6 m et 9,3 m** | l'Hôtel-Dieu, dans les 200 derniers mètres |
   | 159,76 | 42 m | 3,0 m | Rueil-Malmaison |
   | 171,56 | 10 m | 3,0 m | près de l'Opéra |
   | 149,08 | 3 m | 0,4 m | avant Le Port-Marly |
   | 166,90 | 2 m | 0,3 m | avenue Foch |

   Un faîte plafonné à 5 m dans le moteur les dégagerait tous les six, mais ce n'est pas décidé, et la route ne peut pas compter dessus. À l'altitude d'aujourd'hui, un
   écart du tracé suffit : au km 174, de 45 à 60 m à l'ouest (2,0 à 7,3 m de vide) avant de revenir au nœud ; au km 159,76, 45 m à droite (6,6 m) ou 25 m à
   gauche (5,2 m) ; au km 171,56, 5 à 10 m à gauche, où il n'y a plus de toit dessous. Refaire ensuite la mesure et le cap d'arrivée à Paris.
2. **Le départ, trop haut, km 0 à 1,35.** L'abeille est à plus de 60 m du sol sur toute cette longueur, à 125 m au nœud et à 132 m au km 0,2. Elle passe à 11 m de
   l'axe de la cathédrale, donc par-dessus la flèche. Le rapport le dit, avec une correction qu'il n'a pas essayée. Il faut la faire maintenant : c'est la première
   image de la route, une abeille vole bas, et `dieppe-rouen` et `le-havre-rouen` devront finir à cette hauteur. Contourner la flèche par le nord rapproche aussi
   de l'abbatiale Saint-Ouen, le grand monument manqué de Rouen, à 394 m du km 0,3. Écrire le nouveau cap de départ dans le rapport.

**Mineurs** :

1. **Au ras des bois** : l'abeille passe sous la hauteur médiane du bois inscrite dans le carreau, de 2,7 m au km 23,78 (50 m de long, au pied des Deux Amants), de
   1,6 m au km 161,25 (15 m) et de 0,2 m au km 12,23 (10 m). Aucun arbre isolé n'est traversé.
2. **Marche au nœud de Paris** : 68,8 m d'altitude à l'arrivée, 58,9 m au départ de `paris-sens`, soit 10 m. Le rapport le dit ; `chartres-paris` finit à 72,2 m et
   a la même marche.
3. **Autres passages hauts**, à plus de 60 m du sol : km 2,14 à 2,48 (88 m), 3,63 à 4,08 (116 m), 11,52 à 11,81 (90 m), 154,07 à 154,44 (92 m). Ils
   tiennent à la pente limitée à 15 %. Dits dans le rapport.
4. **Virages** : 12 dépassent 30 degrés d'un point au suivant, à 100 m, dont 45 au km 140,4 et 49 au km 152,6. Le rapport donne ces deux-là. À regarder en vol.
5. **Butte du Hutrel, km 102,3** : la feuille de route la dit « entre deux bras de la Seine ». Ce sont les deux côtés d'une même boucle, pas deux bras.
6. **Île de Pampou, km 29,3** : la feuille de route la met « au milieu des grands étangs de la boucle ». Elle est dans la Seine ; les étangs sont à l'ouest, sur la rive.
7. **Pont de Bougival, km 155,3** : l'IGN lui donne un autre nom, celui d'un maréchal. L'emplacement et la nature sont justes ; la feuille de route devrait dire
   que ce nom-ci est un choix de l'agent.
8. **Gares** : `outils/villages.mjs` est dans l'arbre, la route n'a pas de `villages.json` (7 à 11 villages attendus), et le rapport n'en dit rien. Écrire
   « Gares : à venir », ou les poser après les corrections.
9. **Lieu manqué à dire** : le château de Gaillon, à 2,5 km du km 61,2, dans la partie la plus monotone du fleuve. La route est à 1,55 et la limite à 1,6 :
   il reste 5,6 km, l'aller-retour y tient à peine. À écrire comme choix de l'agent.

## Ce qui a été vérifié

1. **Le contrôle.** `make.py trace` ne reproche rien : 174,2 km, 1,55 fois le vol d'oiseau, 1 950 m de droite au plus, 80 % le long d'un fil (72 % avec les villes),
   10,7 % de villes, 82 lieux en 76 endroits, 7,7 km au plus sans lieu. Tout est comme dans le rapport.
2. **La carte**, en sept morceaux. Ce n'est pas une règle posée sur la carte : la route suit la Seine dans ses boucles et la quitte pour des hauteurs qui le
   valent. Les kilomètres 24 à 51 et 53 à 75 sont les plus uniformes, le rapport le dit. L'entrée par l'Arc de Triomphe laisse la tour Eiffel, le Louvre et les quais à
   `chartres-paris`, qui les longe déjà : bon choix. Le confluent de l'Oise est à 5,3 km, au-delà du rayon demandé.
3. **Dix lieux tirés au hasard** : collégiale de Poissy, maison Zola, moulin de Longchamp, église du Manoir, Malmaison, Mont-Valérien, pont de Bougival, vestiges
   de la forêt de Saint-Germain, moulin d'Andé, pont de Saint-Pierre-du-Vauvray. La nature et la distance sont justes pour les dix ; le nom aussi, sauf le mineur 7.
   Les descriptions s'accordent avec la carte. Les mineurs 5 et 6 viennent d'une lecture du reste de la feuille.
4. **Le vol**, relu tous les 2 m contre les carreaux : 5,6 m du sol au plus bas (km 115), pente de 15 % au plus, aucun carreau absent. Dans les 580 carreaux,
   les ressauts du relief de plus de 25 m regardés sont des falaises ou des fronts de carrière, tous à 114 m au moins de la ligne : ni trou ni marche dessous.
5. **Les images** : les six du dossier. Ni trou ni marche au sol. On y voit les défauts du moteur que dit le rapport : du ciel au travers des collines
   (km 0,5 et 52,2), des arbres dans l'eau (km 123,7), Château-Gaillard et l'Arc de Triomphe en immeubles.
6. **Le budget**, recompté au pas de 100 m sur les kilomètres 0 à 5, 153 à 163 et 168 à 174,2 : aucune vue au-dessus. 419 074 triangles au km 158, 121 appels au
   km 2,1 (et au km 159,3), 366 424 triangles pendant un changement de niveau au km 158,4 : les nombres du rapport. Le centre de Paris monte à 393 698 (km 172,5).
7. **Le diff** ne fait qu'ajouter : le dossier de la route, le dossier de ses documents, des carreaux et des carrés lointains. Aucun fichier commun, aucun chemin
   personnel. Les dates de `sources.md` sont celles des carreaux et tiennent dans les crédits du jeu. Le dossier `docs/` fait 1,3 Mo.
8. **`node outils/check.mjs`** : vert.
9. **Les nœuds**, caps mesurés à 100 m : à Paris, arrivée à 184°, `paris-sens` repart à 166°, soit **18°**, sous les 30° voulus. Le rapport le dit. À Rouen, rien à
   mesurer encore : aucune route n'y arrive ; celle-ci repart à 110°.

## Ce qui n'est pas vérifié

- Les écarts proposés au tracé sont calculés à l'altitude d'aujourd'hui, pas refabriqués. Le contournement de la flèche n'est pas essayé.
- L'arrivée n'a pas été vue à l'image : la traversée de l'Hôtel-Dieu est mesurée, pas photographiée. Aucune capture n'a été refaite.
- Le budget du reste de la route, le compte des arbres dans l'eau et les fausses cimes du km 112 sont repris du rapport.
- La route n'a pas été volée. Le détour par Gaillon est estimé, pas dessiné.

**À corriger.**
