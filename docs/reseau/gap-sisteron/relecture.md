# Relecture de `gap-sisteron`

**Approuvée.** Aucun défaut critique, aucun important, cinq mineurs. Relu sur `2dd90af`, le 2026-12-28. Les mineurs sont des phrases à préciser : ni le
tracé ni les carreaux ne sont à refaire.

## Ce qui a été vérifié

**1. Le contrôle.** `make.py trace gap-sisteron`, relancé, ne reproche rien et redonne les chiffres du rapport : 61,9 km, 1,50 fois le vol d'oiseau, 1 450 m
de tout droit au plus, 85 % le long des fils, 17 lieux en 16 endroits, 13,0 km au plus sans lieu. Les deux bouts sont ceux de `noeuds.json`. Le plus fort virage
du tracé est de 27,95 degrés. Les 46 tests de `test_route.py` passent.

**2. Le tracé sur la carte**, regardé en entier (0 à 25, 25 à 50, 50 à 62). Ce n'est pas une règle posée sur la carte : la gorge de la Luye, le lac de
Curbans, le passage derrière la montagne par Melve, les graviers du Sasse, le crochet de Valernes, puis Sisteron par l'eau. Quitter la Durance au km 27,9 évite
l'autoroute et le canal. Aucun beau lieu manqué ne justifie un détour :

| Lieu, à moins de 5 km | Pourquoi le laisser |
|---|---|
| Défilé et inscription de Pierre Écrite, 4 à 5 km à l'est du bas Sasse | Le plus beau des absents. Le traceur l'a pesé : montagnes raides, jusqu'à 253 m au-dessus du sol |
| Cascade du Saut de l'Établas, environ 4,5 km au sud-est du lac de Curbans | En pleine montagne, à l'écart de l'eau suivie : un aller-retour raide pour un seul lieu |
| Ventavon, village perché, environ 4 km à l'ouest du km 28 | De l'autre côté de l'autoroute et du canal |
| Église des Dominicains et chapelle Saint-Marcel, à la Baume | Déjà à 272 et 211 m de la ligne, au km 61,7 : voir le mineur 2 |

**3. Les lieux.** Les 17 ont été repris dans la BD TOPO par leur clé : nature, nom, rive, altitude. Tous existent, tous ont une nature acceptée, et les rives
dites dans la feuille de route sont justes. Le lac de Curbans est bien pris dans sa longueur : 1,7 km au-dessus de l'eau, du km 18,4 au km 20,1. Pour neuf
lieux, la vue depuis la ligne a été calculée, relief et arbres compris. Vus de face avant d'y arriver : Tallard, Le Monêtier-Allemont, Claret, Melve, Saint-Didier,
Hauterive, le donjon de la citadelle (du km 60,9 au km 61,6) et la Casette. Châteaufort est l'exception (mineur 1).

**4. Le vol**, recalculé tous les 10 m sur le relief et le LiDAR.

- L'abeille reste partout à 5,5 m au moins au-dessus du plus haut point d'une bande de 20 m : elle ne vole jamais dans les arbres.
- Aucune marche : la pente ne dépasse pas 15 %. Aucun trou du relief.
- Hauteur médiane 25,8 m ; plus de 45 m sur 6 % de la route, plus de 60 m sur 2,3 %.
- Les six images et trois autres captures (km 0, 22,9 et 36) ont été regardées. Pas de trou dans le sol proche. Les arbres dans l'eau, les rubans clairs, le bord
  du relief lointain (km 36) et la pointe verte (km 52,4) sont bien ceux que dit le rapport. Ils viennent du moteur.

**5. Le budget**, recompté sur toute la ligne au pas de 100 m, donc sur ses dix kilomètres les plus lourds : 0 vue au-dessus sur 619 lieux, puis sur 145 pendant un
changement de détail. Pires vues : 390 192 triangles au km 52,4 et 141 appels de dessin au km 36. Ce sont les chiffres du rapport.

**6. Le diff** ne contient que des ajouts permis : 204 carreaux, 30 carrés lointains, `referentiel/lignes/gap-sisteron/`, `docs/reseau/gap-sisteron/` (1,3 Mo).
Aucun nom de personne, aucun chemin personnel. Les dates de `sources.md` sont celles inscrites dans les carreaux (05 dans 87, 04 dans 150, LiDAR 27 et 177). Le poids,
20,6 Mo, le carreau le plus lourd, 246 Ko, et les 230 emplacements sont exacts.

## Les défauts

### Critiques

Aucun.

### Importants

Aucun.

### Mineurs

1. **Km 45,4, Châteaufort ne se voit presque pas en passant.** La ligne passe à 173 m de l'église, mais 49 m plus bas que son sol en altitude de vol (596 m contre 645 m), au
   pied d'un versant boisé. Avec les arbres, l'église n'est visible que de loin, du km 43,5 au km 44 (1,8 à 1,4 km), puis derrière l'abeille au km 45,9 ; au passage,
   1 ou 2 des 30 bâtiments du village dépassent. La feuille de route dit « le village au-dessus de la cluse du Sasse ». Écrire qu'on le devine de loin, et que
   c'est la cluse qu'on voit. Sans ce lieu, le rythme tient toujours : 14,5 km de La Motte-du-Caire à Valernes.
2. **Km 61,7, deux lieux de la Baume absents de la feuille de route** : l'église des Dominicains (272 m) et la chapelle Saint-Marcel (211 m), toutes deux acceptées
   par l'outil. L'arrivée y gagnerait une ligne. Le compte ne changerait pas : elles sont à moins de 300 m de la citadelle le long de la ligne.
3. **Km 51,2, la hauteur de Valernes** : la feuille de route dit « 90 m au-dessus de l'eau ». L'église est à 619 m et le Sasse, au plus près, à 513 m : 106 m.
4. **Km 32,3 à 32,8, une bosse que le rapport ne cite pas** : une crête de 856 m avec des arbres de 17 à 24 m, au km 32,4, fait descendre le vol de 885 à 854 m puis
   remonter aussitôt, juste avant Melve. C'est la cassure de pente la plus forte de la route (de −9 à +11 m d'un point de 100 m au suivant). Elle tient la règle ;
   à sentir en vol.
5. **Km 34,8, le plus haut du vol** : 93 m au-dessus du sol au km 34,84, et non 90 m au km 34,9. La plongée au-dessus de 60 m va du km 34,25 au km 35,2.

## Ce qui n'est pas vérifié

- La route n'a pas été volée. Aucune capture n'a été refaite : les images regardées sont celles du traceur.
- La vue sur les lieux est un calcul sur le LiDAR ; les arbres du jeu sont plus simples et peuvent cacher plus, ou moins.
- Le compte des arbres dans l'eau, refait à ma façon sur les mêmes carreaux, donne 5 901 arbres isolés sur 101 935, dont 3 870 dans une eau intermittente, contre 5 715
  et 3 932 au rapport : même ordre, règles de compte un peu différentes.
- `node outils/check.mjs` n'a pas été relancé : le journal du traceur le dit vert après le dernier commit.
- Ni photo aérienne, ni nuit, ni pluie, ni vrai téléphone.

Verdict : **approuvée**.
