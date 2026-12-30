# Relecture de `agen-toulouse`

**À corriger.** Aucun défaut critique, un important, neuf mineurs. L'important est un nom de lieu faux : il se corrige dans deux fichiers de texte, sans toucher au tracé, à la ligne, aux carreaux ni aux gares.

Relue le 2026-12-30, sur le diff `origin/dev...HEAD`, au commit `2f3fb2a4`, qui contient `origin/dev`.

## Ce qui a été vérifié

| Point | Résultat |
|---|---|
| `make.py trace` | Relancé, aucun reproche. Mêmes nombres que le rapport : 148,1 km, 1,56 fois le vol d'oiseau, 1 900 m tout droit au plus, 76 % sur un fil (75 % avec les villes), 12,3 km de ville (8,3 %), 52 lieux en 47 endroits, 16,2 km sans lieu au plus |
| Le tracé sur la carte | Regardé en entier, en six morceaux. Ce n'est pas une règle posée sur la carte : la Garonne, le coteau d'Agre, Auvillar, le confluent, le Tarn, la boucle de Montauban, le canal, puis la Garonne. Le morceau le plus sage est la plaine de Montech à la Garonne, du km 97 au km 100 |
| Dix lieux au hasard | Relus par leur clé : château Saint-Philippe, abbatiale de Moissac, cathédrale de Montauban, château de Scorbiac, abbaye de Mas-Grenier, église de Verdun, Ursulines de Grenade, église de Gagnac, pont de Blagnac, chapelle de la Grave. Nom, nature, commune, distance et phrase de la feuille de route : rien de faux |
| La commune des 52 lieux | Recherchée pour tous dans l'IGN. Les lieux nommés d'après une commune sont dans la bonne, sauf un : important 1 |
| Le vol | Recompté : 1 551 m de montée, 15 m pour 100 m au plus (km 29,2 à 29,4 et 96,0), aucun trou, aucune marche, aucun toit traversé. 162 m sous des cimes, aux cinq endroits et aux profondeurs du rapport : mineur 1 |
| Les images | Les six du dossier et six autres du traceur (km 0,4, 28,6, 95,3, 105,2, 111,2 et 147) : ni trou dans le sol, ni marche, ni bâtiment flottant. Celle du km 105,2 montre l'abeille face à une couronne plus haute qu'elle |
| Le budget | Dix kilomètres recomptés au pas de 100 m : 0 à 1, 29 à 30, 66 à 67, 81 à 83, 107 à 108 et 144 à 148,1. Au plus 387 536 triangles (km 145,8) et 153 appels (km 107,25) ; 100 vues au-dessus de 150 appels. Exactement les nombres du rapport : mineur 2 |
| Les nœuds | `raccords.py` : 7° à Agen, 6° à Toulouse, sous les 30° voulus. Le rapport les dit. Les marches de hauteur aussi se retrouvent : 4,3 m et 14,1 m |
| Le diff | 546 fichiers, que des ajouts, tous permis : 476 carreaux, 51 carrés lointains, la ligne et `docs/reseau/agen-toulouse/` (1,4 Mo pour 1,5). Aucun chemin personnel, aucun nom de machine, aucun nom de personne vivante trouvé dans les documents de la route |
| Les sources | Dites dans `sources.md`, avec leurs dates, les dix carreaux comblés par le MNS corrélé et les trois carreaux sans hauteur d'arbres sur une petite part |
| Les villages | `villages.mjs --controle` vert : « 9 villages, every check holds ». Écarts de 15,0 à 20,2 km, cinq sortes, jamais deux de suite, ni avec les pilotis de `toulouse-carcassonne`. Noms uniques parmi tous les `villages.json` des arbres de travail, sans nom de personne ni marque. L'arrivée recopie bien le premier village de la route suivante. Pour les communes : mineur 3 |
| Les vues de dessus | Les neuf refaites et regardées. `planchers.mjs` : aucun plancher dans une cime ni dans un toit. À Montauban, l'auberge déborde sur la chaussée, comme le dit le rapport |
| `check.mjs` | Relancé : vert, 18 552 fichiers |

## Critiques

Aucun.

## Importants

1. **Km 72,5 : le « Temple de Villemade » n'est pas à Villemade, mais à Barry-d'Islemade.** L'IGN ne donne aucun nom à ce temple (`SURFACTI0000000113413461`) ; celui-ci a été inventé d'après la commune d'en face. Le temple est à
   l'ouest du Tarn, à 122 m de son axe, dans la commune de Barry-d'Islemade ; Villemade est sur la rive est. La ligne suivante de la feuille de route se trompe donc aussi : l'église d'Albefeuille-Lagarde (km 72,9) n'est pas
   « sur l'autre rive », elle est sur la même rive que le temple, à droite de la ligne.
   - À corriger : `fils.json`, ligne 31, et `feuille-de-route.md`, lignes 71 et 72. Par exemple « Temple de Barry-d'Islemade », puis « L'église et le hameau, sur la même rive ». Relancer ensuite `make.py trace`.

## Mineurs

1. **L'abeille traverse des arbres sur 162 m, en cinq endroits.** Le pire : km 105,21 à 105,24, 28 m, jusqu'à 7,5 m sous la cime, soit quatre secondes de vol, et cela se voit sur l'image. Les autres : 3,3 m au plus, aux km 47,9,
   75,8, 75,9 et 106,8. Le rapport le dit en tête ; à rappeler dans la PR.
2. **153 appels de dessin pour 150**, km 107,249 à 107,269, et 152 du km 29,235 au km 29,265 : 50 m en tout. Aucune vue ne dépasse les triangles. Tout près de la limite aussi : 149 appels au km 66,27, à la gare de Lafrançaise, que le
   rapport ne cite que pour le téléphone debout (137).
3. **Km 127,9 : Labyrinthe-au-Nectar n'est pas « dans les bois de la rive gauche ».** Son auberge est à 43 m à gauche de la ligne, qui remonte le fleuve : c'est la rive droite, commune de Saint-Jory, en face du château Valentine. Citer
   Merville reste permis (la commune passe à moins de 3 km le long de la ligne), et le contrôle est vert. La phrase de la feuille de route est à corriger, dans la même passe que l'important.
4. **Le poste électrique de Donzac n'est pas vraiment « contourné »** : la ligne passe à 117 m de son enceinte, au km 26,56. Donner la distance, comme pour la centrale de Golfech (1,0 km de son enceinte, au km 28,4).
5. **De beaux lieux manqués, que « Laissés de côté » ne dit pas** : la cathédrale Saint-Caprais d'Agen, à 659 m de la ligne (km 0,9) ; le prieuré de Moirax, à 2,3 km (km 6,6) ; le château de Clermont, à 3,0 km (km 22,7) ; le château de
   Merville, à 2,6 km (km 127,8), dont le labyrinthe donne son nom à un village ; le château de Pompignan, à 4,1 km (km 117,2). Il reste environ 3,8 km avant la limite de 1,6 : seule la cathédrale tenait sans rien couper. Une ligne dans la feuille de
   route suffit.
6. **Toulouse sans son centre** : la ligne finit au pont Neuf, à 475 m des Jacobins et à 1,0 km de Saint-Sernin. Le nœud l'impose, et la feuille de route l'explique pour Saint-Sernin et le Capitole, pas pour les Jacobins. À la route suivante de les
   montrer, si elle le peut.
7. **14,1 m de marche en hauteur à Toulouse**, entre l'arrivée (160,3 m) et le départ de `toulouse-carcassonne` (174,4 m). Dit dans le rapport. La règle des nœuds ne porte que sur les caps : à juger en volant.
8. **Le vol en dents de scie**, de bois en rivière, sur presque toute la route, et deux virages serrés de suite, 33° puis 28° en 100 m, aux km 40,4 et 40,5. Dits dans le rapport, à juger en volant.
9. **Le rapport ne dit pas le résultat de `check.mjs`**, que la section 6 du cahier demande de finir au vert. Il l'est : à écrire.

## Ce qui n'est pas vérifié

- La route n'a pas été volée. Entre les douze images, seuls les chiffres ont été contrôlés. L'arrivée au pont Neuf et les villages n'ont été vus dans aucune image du moteur.
- Aucune image du moteur n'a été refaite : celles du traceur ont été relues.
- Le budget des 138 autres kilomètres est celui du rapport.
- Les distances aux pylônes et aux immeubles hauts, hors du passage de Donzac et de Golfech.
- Les arbres de 45 à 46 m à Verdun (km 111,4) et la pointe du vol sous Blagnac (km 143,7), dont les causes restent celles que propose le rapport.
- Que les noms des villages ne soient pas ceux de vrais lieux.
- Les faits que la feuille de route dit de mémoire : la brique, la bastide de Grenade, le pruneau, le chasselas, le labyrinthe, la violette.

**À corriger.**
