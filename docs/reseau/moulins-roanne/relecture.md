# Relecture de `moulins-roanne`

Faite le 2026-12-30, sur la branche telle qu'elle est après « les sources, le tableau des villages, le rapport et les images ». Aucun défaut critique, un défaut important, six mineurs.

**Verdict : à corriger**, pour un seul arbre, au km 105,76. Le reste de la route est bon.

## Ce qui a été vérifié

| Point | Résultat |
|---|---|
| `make.py trace` | Relancé, aucun reproche, et les mêmes nombres que le rapport : 132,1 km, 1,59 fois le vol d'oiseau, 1 900 m tout droit au plus, 64 % le long d'un fil, aucune ville, 39 lieux en 36 endroits, 10,0 km au plus sans lieu |
| Les nœuds | `raccords.py` : 5° à Moulins, 3° à Roanne. Sous 30° aux deux bouts, et le rapport le dit |
| Le tracé sur la carte | Regardé en entier, par morceaux de 25 km. Ce n'est pas une règle : bancs de l'Allier, étangs de la Sologne bourbonnaise, méandres de la Besbre, canaux, Loire, Arconce, collines du Brionnais |
| Le vol | Recalculé sur les carreaux, tous les 10 m : aucun trou, aucune marche, 15 m pour 100 m au plus. Aucun toit traversé (`toits.mjs`). 28 m sous des cimes, aux trois endroits et aux profondeurs du rapport : important 1 et mineur 1 |
| Les images du moteur | Les six images de la branche et le profil, puis quinze images de l'atelier, reprises telles quelles. Aucun trou, aucun bâtiment flottant, aucun arbre dans l'eau. Les rubans clairs sur l'eau, les églises en immeubles et le pont-canal sans eau viennent du moteur ; le rapport les dit |
| Le budget | Recompté au pas de 100 m du km 12 au km 22 et du km 129 au bout : 347 558 triangles au plus (km 130) et 135 appels (km 18,3), aucune vue au-dessus. Pareil que le rapport |
| Les villages | `--controle` : « 8 villages, every check holds ». Les huit vues de dessus refaites et regardées. `planchers.mjs` : « free » partout. Jamais deux fois la même sorte de suite, ni avec les deux routes voisines. Noms uniques parmi toutes les routes en cours, sans personne ni marque ; ceux des deux bouts sont ceux des routes voisines |
| Le diff | 437 fichiers, tous ajoutés, tous permis : 418 carreaux, 10 fichiers de la ligne, 9 documents (1,4 Mo). Ni nom de personne vivante, ni chemin personnel, ni nom de machine. Les sources et leurs dates sont dites |
| `node outils/check.mjs` | Relancé : vert. La branche a tout `dev` du jour |

## Dix lieux tirés au hasard

Nom, nature et distance relus dans la BD TOPO ; ce qu'en dit la feuille de route, sur la carte et par la distance aux cours d'eau.

| Km | Lieu | Résultat |
|---|---|---|
| 16,1 | Étang des Barreaux | Juste. Il est à Chapeau (mineur 3) |
| 20,2 | Château de la Cour | Juste ; trois tours dans l'IGN, l'église derrière |
| 28,6 | Étang Migeoux | Juste |
| 30,8 | Château de Beauvoir | Nom et nature justes ; « au-dessus de la Besbre » est large (mineur 5) |
| 32,3 | Château de Thoury | Juste |
| 37,8 | Aire des Percières | Juste, à 36 m de la Besbre, le bourg à gauche |
| 62,7 | Pont-canal sur la Vouzance | Juste, le canal passe sur la rivière |
| 79,3 | Pont Saint-Roch | Juste, sur le canal du Centre |
| 96,1 | Moulin des Deux Ponts | Juste, à 18 m de l'Arconce |
| 117,6 | Péniche-musée de Briennon | Juste, à 32 m de l'axe du canal |

## Les défauts

**Critiques** : aucun.

**Importants** :

1. **Km 105,75 à 105,76 : l'abeille traverse un arbre.** 12 m, 5,5 m sous la cime. À l'image, le feuillage remplit les deux tiers de l'écran au km 105,76, et cache la moitié de l'abeille au km 105,77. Le rapport le dit « à corriger »
   et ne le corrige pas.
   - **La correction du rapport marche.** Recalculée ici avec la hauteur de vol que la fabrique donnerait au nouveau tracé, et non avec celle d'aujourd'hui : décalé de 32 m à droite, plus rien sous les cimes du km 104,3 au km 107,6,
     4,6 m de marge au moins à l'abeille et à 4 m de chaque côté (le plus juste est au km 107,12, et il y est déjà). Virages de 8° au plus entre deux points. La ligne s'allonge de 6,9 m, à 132 095 m.
   - 16 m suffisent aussi, avec la même marge et 2,7 m de plus. Au choix du traceur.
   - À refaire ensuite : `make.py trace`, la ligne, les carreaux, `cimes.mjs` et `toits.mjs`, le `s` du village de Pouilly et du bout dans `villages.json`, `sites.json`, le contrôle des villages, `check.mjs`, et les nombres du rapport.
     Regarder l'image aux km 105,7 à 105,8.

**Mineurs** :

1. **Km 91,75 et 83,09 : deux autres cimes.** 4 m à 1,9 m de profondeur, et 12 m à 0,1 m. Au km 91,75, l'arbre couvre un quart de l'écran, à droite ; l'abeille reste entière. À laisser.
2. **Km 67,4 : la feuille de route se contredit sur le clocher de Digoin.** Le tableau met l'église à 285 m, « Ce que le tracé évite » met le clocher à 61 m. L'IGN a bien un clocher sans nom à 61 m, mais ce n'est pas celui de cette église. Le dire, ou retirer le mot.
3. **Km 16,0 : Barreaux-de-Cire est à Chapeau, pas à Neuilly-le-Réal.** La gare et le bord de l'étang sont dans la commune de Chapeau. Neuilly-le-Réal est la seule commune que l'outil accepte ici, à 2,4 km : c'est permis. De même au km 116,1, la gare de Pouilly-sous-Charlieu est à
   Saint-Nizier-sous-Charlieu. À dire dans la feuille de route.
4. **Km 41,2 : un beau lieu survolé et non dit.** Le canal latéral à la Loire passe la Besbre sur un pont-canal, à 57 m de la ligne. L'IGN ne lui donne pas de nom, donc il ne compte pas comme lieu ; mais c'est le premier pont-canal de la route, et c'est son idée.
   À ajouter à la ligne « La Besbre » de la feuille de route.
5. **Km 30,8 : le château de Beauvoir n'est pas « au-dessus de la Besbre ».** La rivière est à 704 m, le Charnay à 443 m. Écrire « entre le Charnay et la Besbre ».
6. **Km 16,0 et 62,6 : deux villages ont une maison près du tube ou dessous.** La maison 7 de Barreaux-de-Cire déborde sous le tube d'un demi-mètre ; la maison 6 de Vouzance-au-Nectar est seule de l'autre côté de la ligne. Rien ne se touche : à dire dans le rapport.

## Beaux lieux à moins de 5 km, non survolés

Rien qui justifie de redessiner : la longueur est presque au plafond, et la feuille de route dit déjà pourquoi elle laisse la cathédrale de Moulins, Marcigny, Montceaux-l'Étoile et la Bénisson-Dieu.

- **Le Centre national du costume de scène**, à 343 m à droite du départ, à Moulins : la feuille de route n'en dit rien. `bourges-moulins` le compte parmi ses lieux.
- **Le château des ducs de Bourbon et la tour Jacquemart**, à 790 et 860 m à gauche du départ, non dits non plus : c'est la tour qui donne son nom au premier village.
- **Le château d'Arcy**, à 3,3 km à l'ouest du km 93,6 : trop loin pour le prix.

## Ce qui n'est pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone. Les images de l'atelier ont été relues, pas reprises.
- La correction du km 105,76 est calculée, pas fabriquée. Les villages d'après n'ont pas été recalculés.
- Le budget n'a été recompté que sur 13 km, et au pas de 100 m.
- Les faits que la feuille de route dit écrits de mémoire : elle en donne la liste.

## Corrigé après la relecture

Fait le 2026-12-30, par un autre agent que le relecteur. Le texte au-dessus n'a pas été changé.

| Point | Ce qui a été fait | Mesuré |
|---|---|---|
| Important 1, km 105,76 | Points 720 à 723 de `trace.json` décalés vers l'ouest, jusqu'à 32 m | Plus rien sous les cimes du km 104,3 au km 107,6, 4,6 m de marge au moins, au km 107,12 ; 5,7 m au contournement. Huit images reprises au moteur du km 105,70 au km 105,80 : l'abeille est entière partout |
| Cimes (`cimes.mjs`) | Les deux passages des km 83,09 et 91,75 sont laissés | 16 m en deux endroits, contre 28 m en trois |
| Ligne | Refaite, avec `lieux.json` et `emplacements.json` | 132 095 m, contre 132 088,1 ; toujours 1,59 fois le vol d'oiseau ; 487 emplacements. Les mêmes 435 carreaux et 89 carrés lointains : aucun refait |
| Villages | `s` de Pouilly-sous-Charlieu (116 160) et de l'arrivée (132 095) ; `sites.json` refait | À 116 147, le même endroit qu'avant, un coin de maison entrait dans un arbre : la gare avance de 13 m. Contrôle vert, planchers « free » ; écarts de 15,4 à 19,6 km |
| Budget | Recompté partout au pas de 100 m, et au pas de 20 m du km 104,5 au km 107, autour de Pouilly et du km 129 au bout | 0 vue au-dessus. Au pire, au pas de 100 m : 345 840 triangles (km 130), contre 347 558, et 135 appels (km 18,3), inchangé. Au contournement : 261 436 et 128 |
| Mineurs 2 à 6 | Feuille de route et rapport corrigés, après avoir relu chaque point dans la BD TOPO | L'église de Digoin a son propre clocher, à 256 m. Le milieu du pont-canal de la Besbre est à une soixantaine de mètres de la ligne, son bout le plus proche à 29 m. Les villages 2 et 8 sont en entier à Chapeau et à Saint-Nizier-sous-Charlieu |
| Nœuds (`raccords.py`) et toits (`toits.mjs`) | Rien à changer | 5° et 3°, comme avant ; aucun toit traversé |

Laissé tel quel : le mineur 1. Les beaux lieux de Moulins que la feuille de route ne dit pas n'ont pas été ajoutés.
