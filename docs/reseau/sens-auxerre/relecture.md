# Relecture de `sens-auxerre`

**Approuvée.** Aucun défaut critique, aucun défaut important, huit mineurs. Le premier mérite d'être lu : près de Villecien, l'abeille passe dans de grands
peupliers dessinés que le relevé ne voit plus.

Relue le 2026-12-29, sur le diff `origin/dev...HEAD`, au commit `f7312b96`.

## Ce qui a été vérifié

| Point | Résultat |
|---|---|
| `make.py trace` | Relancé, aucun reproche. Mêmes nombres que le rapport : 79,5 km ; 1 700 m tout droit au plus ; 65 % sur un fil (Yonne 46 %, Serein 19 %, dérivation 6 %) ; 4,0 km de ville ; 40 lieux en 33 endroits ; 10,4 km sans lieu au plus |
| Le tracé sur la carte de l'IGN | Regardé en entier, en trois morceaux. Ce n'est pas une règle posée sur la carte : il suit les boucles de l'Yonne, monte à Vauguillain et au Fey, remonte le Serein, tourne autour de Pontigny et descend sur Auxerre. La part la moins tenue est le plateau, du km 62 au km 68 |
| Dix lieux tirés au hasard | Redemandés à l'IGN par leur clé : nom, nature, kilomètre et distance sont ceux de la feuille de route. Parc du Moulin à Tan, tour Rousson, Notre-Dame de Villeneuve, tour Bonneville, collégiale Saint-Pierre, Saint-Thibault de Joigny, château de la Poëste, pont de Charmoy, moulin d'Héry, pont de la Tournelle. En plus : la chapelle de Vauguillain et le château de Pressureau, sans nom dans l'objet mais nommé sur la carte de l'IGN |
| Les nœuds | `raccords.py` : **28°** à Sens (81° puis 110°), **14°** à Auxerre (131° puis 117°), sous les 30° voulus. Le rapport le dit. Les deux bouts sont ceux de `noeuds.json` |
| Le vol | Relu tous les 100 m : 73 à 239 m, 1 215 m de montée, 15 m pour 100 m au plus. Ni trou, ni marche. Aucun toit traversé, aucun arbre isolé touché ; trois passages dans des arbres de bois, voir le mineur 1 |
| Les images | Les six du dossier, six autres du traceur et quatre nouvelles (km 5,2, 13,06, 26,42 et 64,6). Ni trou, ni bâtiment flottant, aucune erreur de console |
| Le budget | Km 0 à 5 et 38 à 43 recomptés au pas de 100 m, les deux secteurs les plus lourds selon le rapport : **aucune vue au-dessus**. 348 713 triangles au km 41,3, comme dans le rapport ; 127 appels au km 0 |
| Les villages | `--controle` : « 4 villages, every check holds », code 0. Les 37 essais de `villages.test.mjs` passent. Quatre sortes différentes, jamais deux de suite, noms uniques dans tous les arbres en cours, communes vraies et proches. Écarts 21,7 ; 23,4 ; 15,6 ; 18,9 km |
| Les quatre vues de dessus | Regardées, et chaque plancher recalculé contre les toits et les cimes : aucun n'est dedans. Vue au repos entière à Bonnard et à Pontigny ; de −40° à 80° à Sens, de 0° à 180° à Saint-Julien-du-Sault |
| Le diff | 302 fichiers, que des ajouts, tous dans les dossiers permis. `docs/reseau/sens-auxerre/` : 1,2 Mo. Aucun nom de personne vivante, chemin personnel ou nom de machine |
| Les sources | Éditions et dates de `sources.md` conformes à `bilan.py` ; 13,9 Mo ajoutés, 0,18 Mo par km. Le trou du LiDAR HD, du km 0 au km 6,3, est dit |
| `node outils/check.mjs` | Relancé sur l'arbre : vert |

## Critiques

Aucun.

## Importants

Aucun.

## Mineurs

1. **Km 26,37 à 26,53, et deux endroits plus courts : l'abeille passe dans des arbres dessinés.** Le rapport n'en parle pas.

   | Km | Au plus sous la cime | Mètres dans les cimes | Ce que disent les données |
   |---|---|---|---|
   | 13,09 à 13,13 | 14,9 m | 42 m | Un petit bois au bord de l'Yonne, écrit à 34,5 m de haut. Le relevé donne 9,4 m au plus à cet endroit : sans doute la ligne électrique du km 13,1 (non vérifié) |
   | 26,37 à 26,53 | 9,3 m | 56 m | Deux peupleraies écrites à 29,5 et 20,5 m. Le relevé donne 0 à 2 m sous la ligne : elles y semblent coupées |
   | 57,23 à 57,24 | 1,9 m | 12 m | La lisière d'un bois de 23 m |

   L'image au km 26,42 le montre : une cime géante remplit la moitié de la vue, l'abeille contre elle. La cause est dans la fabrique et le moteur, qui plantent la
   hauteur médiane partout dans le bois. Le même défaut existe sur `lyon-valensole` (9,8 m au km 54,3) et `paris-sens` (7,4 m au km 85,2). Le filtre des
   faux arbres en préparation n'y changera rien : il ne touche que les arbres isolés. La hauteur est comptée comme un cylindre, la cime dessinée est plus basse au bord.
   Si la ligne est refaite un jour : 20 à 30 m à gauche suffisent au km 13,1, 60 m à droite au km 26,4, 10 m à droite au km 57,2. À écrire dans le rapport.

2. **Km 0 : le rapport donne 124 appels de dessin au plus, le nouveau compte en trouve 127** (carreau `721_6788`, téléphone couché et ordinateur). Sous les 150. Le chiffre est à corriger.

3. **Km 53,7 à 53,9 : la ligne tourne de 30° puis de 42° en 200 m**, près du moulin Baudoin. Le rapport n'annonce que 27,5° entre deux segments du tracé, ce qui
   ne montre pas ce virage. Autre endroit : 31° au km 61,1, autour de Pontigny. À sentir en volant.

4. **Les noms des villages se répètent de proche en proche** : Pollen-sur-Yonne puis Chapelle-au-Pollen, Vaisseau-de-Cire puis Horloge-de-Cire. Sens et Auxerre sont
   fixés pour tout le réseau ; les deux autres peuvent encore changer (miel, alvéole, essaim, propolis…).

5. **Les faux arbres isolés** : le rapport dit ne pas les avoir comptés. Avec la règle du filtre en préparation, 1 842 arbres isolés sur 76 670 sont faux dans les
   carreaux proches de la ligne (dans l'eau, sur un pont, ou plus hauts que 42 m). Les `emplacements.json` seront à refaire quand le filtre sera dans `dev`.

6. **Le canal de Bourgogne, manqué de peu** : il s'ouvre sur l'Yonne à Migennes, à environ 1 km de la ligne vers le km 40 (lu sur la carte). La feuille de route n'en dit rien.
   Longueur presque au plafond (1,595 pour 1,6) : une phrase dans « Ce qui a été écarté » suffit. Aucun autre grand lieu manqué à moins de 5 km parmi les objets
   nommés de l'IGN que le traceur avait demandés ; la tour de l'Horloge d'Auxerre est à 453 m, trop loin pour compter.

7. **Km 71,7 à 74,9 : 3,1 km de forêt sans emplacement d'objet**, et aucun fil du km 59,8 au km 77,4. Le rapport le dit. L'image au km 68,6 le confirme : une mer de cimes
   jusqu'à l'horizon. Rien à corriger sans perdre l'arrivée par les hauteurs.

8. **Le rapport ne dit pas si `node outils/check.mjs` est vert.** Il l'est ; à écrire.

Déjà dits par le rapport et confirmés à l'image, hors de la route : les monuments en blocs gris (Pontigny, Auxerre), les trois arbres dans l'eau au pont de Joigny,
les rubans clairs sur l'Yonne, le bois en bloc vert sous l'abbaye d'Auxerre.

## Pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un téléphone.
- Le budget hors des km 0 à 5 et 38 à 43 est repris du rapport.
- Le passage dans le bois du km 13,1 est calculé ; l'image prise là montre une cime toute proche, pas l'abeille dedans.
- Les villages n'ont pas été vus dans le jeu. Un lieu réel du même nom n'a pas été cherché.
- Les carreaux communs avec `troyes-auxerre` n'ont pas été comparés.
- Le cap de départ d'`auxerre-chalon` est lu dans son arbre, encore en fabrication.

**Approuvée.**
