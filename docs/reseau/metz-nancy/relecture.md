# Relecture de `metz-nancy`

**Approuvée.** Aucun défaut critique, aucun important, sept mineurs. Ni la ligne, ni les carreaux, ni les gares n'ont à bouger. Le seul texte faux est une ligne de la feuille de route, sur
le pont Vayringe : à corriger au passage.

Relue le 2026-12-29, sur le diff `origin/dev...HEAD`, au commit `c74f9fb4`.

## Critiques

Aucun.

## Importants

Aucun.

## Mineurs

1. **Km 72,6, le pont Vayringe n'est pas « sur le canal ».** Dans la BD TOPO, son milieu est à 11 m de l'axe de la Meurthe et à 490 m du canal de la Marne au Rhin. Écrire « le pont sur la
   Meurthe, à l'entrée de Nancy ».
2. **Km 6,53, 16 m de vol sous une cime**, jusqu'à 3,8 m : retrouvé, c'est le seul endroit de la ligne. Dit dans le rapport.
3. **Km 15,72, Gloriette-de-Cire : la maison 5 dépasse du toit.** Sur la vue de dessus, un bord de son plancher est au-dessus du vide, 4,87 m sous elle. Le rapport dit « tous sont sur le même
   grand toit » et ne cite que les maisons 6 et 7 (5,46 m). Aucun contrôle ne le refuse. La photo aérienne montre un immeuble au toit en pente, avec des lucarnes : à regarder dans le jeu.
4. **Trois lieux proches ne sont pas dits dans la feuille de route** : la porte de la Craffe, à environ 160 m du km 73,6, que l'IGN ne donne que comme une tour sans nom, donc hors du
   contrôle ; le château de Clévant, à 750 m du km 65,2 ; l'ancienne abbaye Sainte-Marie-aux-Bois, à 3,5 km du km 24,3. Ne pas se détourner se défend, car il ne reste que 1,5 km avant la limite
   de longueur. La porte de la Craffe, elle, est déjà sur le chemin : elle mérite sa ligne, à côté des ruines de Prény et de l'Avant-Garde.
5. **Une date de source sort des crédits du jeu.** Huit des 22 carrés lointains ajoutés viennent du RGE ALTI de la Meuse, daté du 2018-12-07 ; les crédits disent « 2019 à 2024 ».
   `sources.md` donne la date, le rapport ne signale pas l'écart. À dire dans la PR. Des carrés de cette date sont déjà dans `dev` : le défaut n'est pas né ici.
6. **Au raccord de Nancy, 2,8 m de marche en hauteur** : 229,9 m à l'arrivée, 227,1 m au départ de `nancy-dijon`. Dit dans le rapport.
7. **La centrale de Blénod est à 2,7 km de la ligne**, mesurés depuis le milieu du site, et non 2,9.

## Ce qui a été vérifié

| Point | Résultat |
|---|---|
| `make.py trace` | Relancé, code 0, aucun reproche. Mêmes nombres que le rapport : 74,3 km, 1,57 fois le vol d'oiseau, 1 950 m tout droit au plus, 66 % sur un fil, 3,1 km de ville, 40 lieux en 32 endroits, 7 km sans lieu au plus |
| Le nœud | `raccords.py` : 17° à Nancy (158° puis 174°), sous les 30°. Aucune route n'arrive à Metz |
| Le tracé sur la carte de l'IGN | Regardé en trois morceaux. Ce n'est pas une règle posée sur la carte : la ligne passe d'une rive à l'autre, monte à Prény et à Mousson, suit les méandres de l'Esch, puis la boucle de Liverdun. Le plus beau : Prény, Mousson, l'Esch, Liverdun. Le moins fort : km 48 à 56, le plateau, et km 64 à 67, les zones d'activité de Frouard |
| Les beaux lieux manqués | Cherchés à l'IGN autour de sept points de la route. Gorze, à 4,6 km, est le seul grand ; la feuille de route dit pourquoi il est laissé |
| Dix lieux tirés au hasard | Redemandés à l'IGN par leur clé : nom et nature sont bons, tous à moins de 300 m. Gloriette de Corny, jardin des Prémontrés, arches de Jouy, arches d'Ars, château de la Garenne, château Corbin, église Saint-Quentin, cathédrale de Metz, palais du Gouvernement, église de Prény. Ce qu'en dit la feuille de route s'accorde avec la carte. Les ponts et les moulins ont été vus en plus : d'où le mineur 1 |
| Le vol | De 182 à 337 m, 1 091 m de montée, 15 m pour 100 m au plus : ni trou, ni marche, ni pic étroit. Deux virages de plus de 35° en 100 m, 35° puis 41°, aux km 43,6 et 43,7, dans un méandre de l'Esch |
| Les images du moteur | Douze des treize du traceur regardées : ni trou dans le sol, ni marche, ni bâtiment en l'air, ni arbre au milieu de l'eau. Le pointillé blanc de la Moselle se voit aux km 16,4 et 35,9 : défaut du moteur, dit dans le rapport. Au km 0,4, le toit de 27 m remplit le bas de l'image, sans être traversé |
| Le budget | Recompté au pas de 100 m du km 64,3 au bout, puis du km 0 au km 7 : aucune vue au-dessus. 362 580 triangles au km 71,6 et 129 appels au km 5,9, comme dans le rapport |
| Les villages | `--controle` : « 4 villages, every check holds », code 0. Chaque gare est dans la commune citée, d'après l'IGN. Quatre sortes différentes. Noms uniques parmi les routes présentes sur cette machine ; `Grilles-d’Alvéoles` est bien celui de `nancy-dijon`. Aucun nom de personne ni de marque |
| Les quatre vues de dessus | Toutes regardées. `planchers.mjs` : tous les planchers sont libres. Rien à redire, sauf Corny. Aucune voie ferrée à moins de 600 m ; aucune route importante à moins de 150 m, sauf à Metz, en ville |
| Le diff | 272 fichiers, tous ajoutés, tous dans les dossiers permis. 1,4 Mo de documents pour 1,5. Aucun nom de personne vivante, aucun chemin personnel, aucun nom de machine dans les textes |
| Les sources | Éditions, dates et nombres de `sources.md` conformes à `bilan.py` : 240 carreaux dont 231 nouveaux, 66 carrés lointains dont 22 nouveaux |
| `node outils/check.mjs` | Relancé en entier : vert |

## Pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone. Aucune image nouvelle n'a été prise.
- Le dernier kilomètre, de la vieille ville à la place Stanislas, n'a pas été vu dans le jeu : l'outil des captures s'arrête avant.
- Aucun village n'a été vu dans le jeu.
- Le budget du km 7 au km 64,3 n'a pas été recompté : les nombres sont ceux du traceur.
- Les distances aux pylônes, aux antennes et aux cheminées n'ont pas été remesurées.
- Les faits dits de mémoire, listés à la fin de la feuille de route.
- Qu'aucun lieu réel ne porte déjà le nom d'un des villages.
