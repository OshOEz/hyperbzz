# Relecture de `le-mans-tours`

**Approuvée.** Aucun défaut critique, aucun défaut important, sept mineurs. Relue le 2026-12-30 par un autre agent que le traceur, sur le commit `cb2a0e19`. Les mesures du rapport refaites ici retombent toutes juste.

Un seul point mérite d'être repris si la ligne est refaite un jour : le gros arbre du km 110,75 (mineur 1). La correction écrite dans le rapport marche, je l'ai recalculée.

## Critiques

Aucun.

## Importants

Aucun.

## Mineurs

1. **80 m sous des cimes, en six endroits**, 1,9 m au plus. Le pire est au km 110,74 à 110,77 : 28 m, soit environ 4 s de vol. À l'image du km 110,74, deux cimes prennent le bas de l'écran, de la gauche de l'abeille au bord droit,
   et touchent l'horizon ; l'abeille reste entière et visible. À l'image du km 110,76, c'est fini. Aux cinq autres endroits, l'abeille et l'horizon sont libres.
   Les décalages du rapport, recalculés à hauteur de vol égale, 3 m de chaque côté : 16 m à droite au km 110,76 laissent 7,5 m de marge au moins ; 24 m à gauche au km 91,67 en laissent 3,2.
2. **Km 36,447 à 36,454 : 151 appels de dessin pour 150**, carreau `503_6747`, sur ordinateur et téléphone couché. 14 vues, toutes d'un seul appel. Retrouvé à l'identique. Le cahier demande de le dire, pas de l'effacer.
3. **Un beau lieu à moins de 5 km n'est pas nommé dans « Laissés de côté »** : le château du Plessis-lès-Tours, présent dans la BD TOPO, à 994 m à droite au km 118,2. Il est derrière Saint-Cosme, dans la ville. Une ligne dans la feuille de
   route suffit ; le tracé n'a pas à changer. Plus loin de la ligne, et moins forts : le dolmen de la Grotte aux Fées, à Mettray, et le menhir de la Serpinière, à 739 m au km 73,3.
4. **Km 115,1 et 115,3 : deux câbles de 90 000 V croisés de 7 à 19 m du sol**, sans savoir si l'on passe dessous ou à travers. Le jeu ne les dessine pas : rien ne se voit. Repris du rapport, non remesuré.
5. **Km 119,6 : un arbre est planté dans la Loire**, à 4,5 m de la rive, 22 m de haut, 16 m à gauche de la ligne (carreau `524_6702`). Il se voit au bas de l'image. Le rapport dit « aucun arbre dans l'eau ». Le moteur accepte exprès les arbres
   jusqu'à 4 m de la rive, au carré près : la route n'y peut rien, c'est la phrase qui est à corriger.
6. **970 m de vol à moins de 8 m du sol**, sur des champs nus, et 5,9 m au plus bas (km 78,14). Aux images des km 78,1, 115,0 et 115,3, un champ remplit la moitié de l'écran. À juger en volant, comme les dents de scie que le rapport signale.
7. **La liste des faits dits de mémoire est incomplète** : la feuille de route donne aussi de mémoire la longue ligne droite des Hunaudières (km 14,1). À ajouter à la phrase « Dits de mémoire ».

À savoir, sans que ce soit un défaut de cette route : `Plantagenêt-de-Cire` porte le nom d'une dynastie. Ce nom est fixé pour tout le réseau, et le quartier s'appelle ainsi sur la carte de l'IGN (« Cité Plantagenêt »).

## Ce qui a été vérifié

| Point | Résultat |
|---|---|
| `make.py trace` | Sans reproche ; les mêmes nombres que le rapport : 120,8 km, 1,57 fois le vol d'oiseau, 1 800 m tout droit au plus, 64 % le long des fils, 2 % en ville, 49 lieux en 45 endroits, 9,1 km sans lieu au plus |
| Nœuds (`raccords.py`) | Le Mans : arrivée au cap 150, départ au cap 160, **10°**. Tours : arrivée au cap 109, départ au cap 110, **1°**. Tous deux sous 30°, et dits par le rapport |
| Le tracé sur la carte | Regardé en entier, en cinq morceaux de 25 km. Ce n'est pas une règle posée sur la carte : l'Huisne jusqu'à l'Épau, la traversée de Bercé, la boucle de la Chartre qui met dans le sens du Loir, le lac des Varennes en longueur, l'éperon de Sainte-Cécile, le crochet de la Clarté-Dieu, puis les Choisilles de moulin en moulin. Les passages les moins riches sont les km 28 à 34 et 94 à 99, et ils sont courts |
| Beaux lieux à moins de 5 km | Cherchés dans la BD TOPO autour de Bercé, du Loir, des Choisilles et de Tours. Château-du-Loir est à 4,4 km et la feuille de route dit pourquoi il est laissé. Le seul oubli qui compte est au mineur 3 |
| Dix lieux tirés au hasard | Le pont Napoléon, Segrais, la Source, Saint-Martin de Semblançay, Saint-Cosme, Crouaslin, l'église de Teloché, la Clarté-Dieu, l'église de Saint-Cyr, l'île Simon : clé, nature IGN et distance justes ; sur la carte, rien de faux dans ce qu'en dit la feuille de route. L'église de Teloché n'a pas de nom dans l'IGN : le nom écrit est celui de la commune |
| Le vol | De 53 à 201 m, 1 503 m de montée, 15 m pour 100 m au plus (km 50,8 et 70,2). De 5,9 à 67 m du sol, 31 m au milieu. Ni trou, ni marche. Le seul pic étroit est l'éperon de Sainte-Cécile, voulu, et beau à l'image. Aucun toit traversé |
| Les images | Les quarante-six du traceur, et seize neuves après reconstruction : km 9, 22,8, 37,34, 37,55, 42,1, 57,1, 64,8, 73, 80,3, 94,8, 99,9, 107,2, 110,76, 112,91, 115,0 et 118,6. Aucun trou, aucun bâtiment flottant, aucune erreur de console. Les rubans clairs sur l'eau, les châteaux en immeubles, le ciel à travers les bois lointains et la fente du pont de la Membrolle viennent du moteur ; le rapport les dit |
| Le budget | Refait au pas de 100 m du km 111 au bout, du km 35 au km 38 et du km 0 au km 3. Au pire 409 448 triangles (km 118,1) et 151 appels (km 36,45), comme le rapport ; 387 768 triangles pendant un changement de niveau (km 0,9). Les 14 vues au-dessus sont celles du mineur 2 |
| Les villages | `--controle` : « 6 villages, every check holds », avec la note des 888 m au Mans, dite par le rapport. Cinq sortes, jamais deux de suite, ni avec la fin d'`angers-tours`. Un seul écart à la proposition de l'outil, permis et motivé. Écarts de 15,4 à 24,6 km. `planchers.mjs` : « free » partout, 180 à 286 pièces. Les six vues de dessus regardées : aucun plancher mal posé ; à Saint-Paterne-Racan, quatre maisons serrent un bâtiment sans le toucher |
| Les noms | Aucun des six noms n'est dans un autre `villages.json` des arbres voisins ; `Tuffeau-au-Miel` est aussi le bout d'`angers-tours`, comme il se doit. Ni personne, ni marque. Communes acceptées par le contrôle |
| Le diff | 407 fichiers, tous ajoutés, aucun modifié : 360 carreaux, 28 carrés lointains, le reste dans les deux dossiers de la route. Aucun chemin personnel, aucun nom de machine, aucune personne vivante. Images et rapport : 1,3 Mo |
| Les sources | Éditions, dates et nombres de carreaux égaux à ceux de `bilan.py`, et dans les bornes des crédits. La correction à la main de 0,1 m est dite |
| `node outils/check.mjs` | Vert ; la branche contient tout `origin/dev` |

## Pas vérifié

- La route en vol continu, sur un vrai téléphone, de nuit ou sous la pluie ; les villages dans le jeu, vus seulement de dessus.
- L'arrivée, du km 119,7 au km 120,8 : la page de mesure ne va pas plus loin.
- Le budget des km 3 à 35 et 38 à 111, non refait ; les vues tournées par le joueur.
- Les décalages du mineur 1 : calculés sur les carreaux d'aujourd'hui, pas fabriqués.
- La liste des câbles et leur hauteur, les distances à la voie rapide M37, les autres arbres dans l'eau.
- La marche en hauteur aux deux nœuds : `caen-le-mans` et `tours-bourges` ne sont pas encore fabriquées.
- Qu'aucun lieu réel ne porte déjà le nom d'un des villages, et les faits que la feuille de route dit de mémoire.

**Verdict : approuvée.**

## Corrigé après la relecture

Ajouté le 2026-12-30 par l'agent qui a repris la ligne. Le texte du relecteur, au-dessus, n'a pas changé. Le détail est dans le rapport, à « La correction du tracé ».

- **Mineur 1, en partie** : la ligne passe 28 m plus à gauche au km 91,67 et 20 m plus à droite au km 110,76 ; plus rien dans les arbres à ces deux endroits. Avec 24 et 16 m, la ligne refaite vole plus bas que dans le calcul, et
  une cime restait trop près sur le côté. En tout, 46 m sous des cimes au lieu de 80, en quatre endroits, 1,9 m au plus.
- **Mineur 2** : 145 appels de dessin au lieu de 151, par un écart de 45 m vers la droite au km 36,55. Aucune vue au-dessus du budget sur toute la route.
- **Mineur 3** : le château du Plessis-lès-Tours est dans « Laissés de côté ».
- **Mineur 5** : la phrase du rapport sur les arbres dans l'eau est corrigée.
- **Mineur 7** : la ligne droite des Hunaudières est dans les faits dits de mémoire.
- **Laissés tels quels** : les câbles (mineur 4) et les 970 m de vol à moins de 8 m du sol (mineur 6).

La longueur, les villages et leurs places, les carreaux et les virages aux nœuds n'ont pas changé.

Mesuré plus finement cette fois : 421 098 triangles au km 118,098, là où le pas de 100 m en donnait 409 448, et 405 600 pendant un changement de niveau au km 0,879. Ces deux endroits n'ont pas bougé, et restent sous les 450 000.
