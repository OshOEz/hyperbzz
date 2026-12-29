# Relecture de `reims-troyes`

**Approuvée.** Aucun défaut critique, aucun défaut important, neuf mineurs. Trois se corrigent en une ligne dans les documents : Notre-Dame-en-Vaux passée sous silence,
le compte des carrés lointains, et une date de l'IGN que les crédits du jeu ne couvrent pas.

Relue le 2026-12-29, sur le diff `origin/dev...HEAD`, au commit `61f6d59c`.

## Ce qui a été vérifié

| Point | Résultat |
|---|---|
| `make.py trace` | Relancé, aucun reproche, mêmes nombres que le rapport : 169,2 km ; 1 950 m tout droit au plus ; 64 % sur un fil ; 3,5 km de ville, 2,1 % ; 48 lieux en 46 endroits ; 14,4 km sans lieu au plus |
| Le tracé sur la carte de l'IGN | Regardé en entier, en sept morceaux. Ce n'est pas une règle posée sur la carte : il monte dans les vignes, traverse la forêt de Verzy, serpente avec la Marne, longe le Der, traverse l'étang de la Horre, puis va de presqu'île en presqu'île. La part la moins tenue est la fin, du km 157 au km 163 : des champs et l'autoroute, mais courte |
| Dix lieux tirés au hasard | Cathédrale de Reims, phare de Verzenay, château d'Isle-sur-Marne, églises de Maizières et de Sillery, abbaye de Toussaint, château de Mairy, Faux de Verzy, fontaine de Trépail, étang du Bois Nolin : nom, nature et distance de l'IGN sont ceux de la feuille de route, et ce qu'elle en dit tient avec la carte |
| Le nœud | `raccords.py` : **25°** à Troyes (248° puis 223°), sous les 30° voulus. Le rapport le dit. Aucune route n'arrive à Reims. Les deux bouts sont ceux de `noeuds.json` |
| Le vol | Recalculé tous les 10 m contre le relief des carreaux : 81 à 321 m, 2 052 m de montée, 15 % de pente au plus, 5,5 m du sol au moins, 26,8 m en médiane, 86,8 m au plus (km 16,4). Plus de 48 m du sol en trois endroits, ceux du rapport. Ni trou, ni marche |
| Toits et arbres | `toits.mjs` : **0 toit traversé**. Un seul passage dans des arbres sur l'axe de la ligne, celui que dit le rapport |
| Les images | Les six du dossier et quatre autres du traceur : ni trou, ni bâtiment flottant, ni sol qui manque |
| Le budget | Km 82 à 92 recomptés au pas de 100 m, avec les deux pires vues : **0 vue au-dessus**. 389 599 triangles au km 83,7 et 146 appels au km 90,7, exactement comme dans le rapport |
| Les villages | `--controle` : « 8 villages, every check holds », code 0. `planchers.mjs` : tous « free ». Sept sortes, jamais deux de suite, `canopy` puis `clearing` au passage vers `troyes-auxerre`. Noms uniques dans tous les arbres en cours, sans nom de personne ni de marque. Communes vraies |
| Les huit vues de dessus | Refaites et regardées une à une : aucun plancher dans l'eau, un toit ou un arbre par erreur. Celle de Châlons est la moins bonne, voir le mineur 7 |
| Le diff | 661 fichiers, que des ajouts, tous dans les dossiers permis : 557 carreaux, 85 carrés lointains, la route et son dossier. 1,2 Mo d'images et de rapport. Aucun nom de personne vivante, chemin personnel ni nom de machine |
| Les sources | Éditions et dates de `sources.md` conformes à `bilan.py`. Les trous du LiDAR HD et les trois altitudes corrigées sont dits |
| `node outils/check.mjs` | Relancé sur l'arbre : vert |

## Critiques

Aucun.

## Importants

Aucun.

## Mineurs

1. **Km 46,4, Châlons : Notre-Dame-en-Vaux est manquée, et rien ne le dit.** L'église, inscrite au patrimoine mondial, est à 352 m de la ligne : 52 m de trop pour compter comme lieu.
   Ni la feuille de route ni le rapport ne la citent. Un crochet par l'église coûterait au moins 0,3 km, alors qu'il en reste 0,5 sous la limite de 1,6. Au moins une phrase dans
   « Ce qui n'a pas trouvé place ».

2. **Km 8,5 : le fort de la Pompelle, manqué à 1,07 km**, sans un mot non plus. C'est le seul autre grand lieu trouvé à moins de 5 km de la ligne et absent de la feuille
   de route, avec l'île de Chantecoq (2,2 km, au milieu du Der). Saint-Urbain de Troyes est à 360 m du nœud : à la route suivante de la montrer.

3. **La feuille de route donne 3 km pour le détour par l'église de Champaubert ; il en faut au moins 3,7**, mesurés en lignes droites. L'église est à 5,7 km de la ligne. Le choix de ne pas y aller reste bon.

4. **Une date hors des crédits du jeu.** Le relief lointain cite le RGE ALTI du département 55, du 2018-12-07 ; les crédits disent « 2019 à 2024 ». `sources.md` donne la date, mais
   le rapport ne signale pas l'écart. À dire dans la PR et à ajouter à « À reporter dans les fichiers communs ».

5. **Le compte des carrés lointains a vieilli.** Rapport et `sources.md` disent 92 faits et 18 déjà dans `dev`. Depuis la dernière reprise de `dev`, c'est 85 et 25, donc 29,5 Mo ajoutés et non 29,6.

6. **Km 83,09 à 83,21 : l'abeille passe dans les cimes d'une peupleraie**, 120 m durant. Le rapport le dit. Recalculé : bois écrit à 32 m, vol de 26 à 29 m du sol, donc 3 à
   6 m sous la hauteur écrite ; le rapport compte 9,4 m avec les arbres dessinés. L'image au km 83,1 montre l'abeille entre de grandes cimes, sans que la vue soit bouchée. Cause : la fabrique, qui donne une
   seule hauteur à tout le bois, comme sur d'autres routes déjà acceptées.

7. **Km 46,7, le village de Châlons : une passerelle de 28 m passe au-dessus d'une rue et l'auberge dépasse de sa cime** (12,5 m de vide dessous). Le rapport le dit. C'est permis, mais c'est la vue la moins convaincante des huit.

8. **Trois villages sur huit finissent en « Nectar », les deux premiers de suite** : Bulles-de-Nectar, Cuvée-de-Nectar, puis Anse-au-Nectar. Reims est fixé ; les deux autres peuvent changer
   avant la production (alvéole, cire, dard ne servent pas avant l'arrivée).

9. **Déjà dits par le rapport, et confirmés** : la marche de 21,6 m au nœud de Troyes (153,8 m contre 132,2 m) ; le virage de 52° au km 84,4, dans un méandre ; aucun arbre du km 122,7 au km 125,5,
   faute de donnée ; le bois découpé au-dessus du lac d'Orient, à droite dans `km-149.jpg` ; les deux gares à 24 980 m et 24 920 m de la suivante, pour 25 000 permis.

Le rapport ne dit pas que `node outils/check.mjs` est vert. Il l'est.

## Pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un téléphone. Les images sont celles du traceur, regardées mais pas refaites.
- Le budget hors des km 82 à 92 est repris du rapport.
- Les arbres ont été comparés à l'axe de la ligne, avec la hauteur écrite dans le carreau. Les cimes frôlées sur le côté (km 90,5, 108,2 et 108,3) sont reprises du rapport.
- Les villages n'ont pas été vus dans le jeu. Un lieu réel du même nom n'a pas été cherché.
- Les beaux lieux manqués ont été cherchés dans l'IGN autour de Reims, de la Pompelle, de Châlons, du Der et de Troyes ; ailleurs, sur la carte seulement.
- Les carreaux communs avec `troyes-auxerre` n'ont pas été comparés.

**Approuvée.**
