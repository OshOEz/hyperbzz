# Relecture de `caen-le-mans`

**Approuvée.** Aucun défaut critique, aucun défaut important, six mineurs. Relue le 2026-12-30 par un autre agent que le traceur, sur le commit `740fdf87`. Les mesures du rapport refaites ici sont justes.

## Critiques

Aucun.

## Importants

Aucun.

## Mineurs

1. **Km 211,7 : une marche de 19,7 m au nœud du Mans.** Cette ligne arrive à 71,2 m d'altitude, `le-mans-tours` repart à 90,9 m, au même point. Le rapport ne le dit pas. Le réseau a déjà des marches semblables (33,7 m à Sens, 18,4 m à Tours) :
   ce n'est pas propre à cette route. À écrire dans le rapport.
2. **Trois lieux proches ne sont nommés nulle part.** Le prieuré de Vivoin, monument historique ouvert à la visite, est à 1,9 km du km 179,1 : c'est le seul oubli qui compte. Le château de Rabodanges est à 1,7 km du km 67,9. Le château de Serans, à 203 m du km 88,0, pourrait entrer
   dans la liste des lieux. Une ligne chacun dans la feuille de route suffit ; le tracé n'a pas à changer.
3. **2,6 km de vol à moins de 8 m du sol**, en tout, et 5,5 m au plus bas (km 154,76). À l'inverse, 113 m au-dessus du sol au km 59,73, au moment de franchir le bord du plateau d'Oëtre. Le rapport ne donne pas ces hauteurs. À juger en volant.
4. **Km 159,1 : passage serré entre des arbres**, non cité parmi les passages étroits du rapport. La ligne garde 3,9 m au-dessus des cimes sur 12 m de chaque côté, mais une cime la dépasse de 5,3 m, à 12 m à droite, au km 159,12.
   À l'image du km 159, des arbres plus hauts que l'abeille occupent l'écran devant elle ; elle reste entière et n'en touche aucun.
5. **Marges faibles sous l'abeille** aux km 185,9 (1,3 m dans l'axe, 0,8 m avec les ailes selon le rapport), 103,0 (1,4 m) et 46,4. Dites par le rapport. Aux images des km 46,4 et 185,9, la cime passe sous ses pieds sans la cacher.
6. **Des bandes blanches sur l'eau**, revues aux km 3,1, 42,9 et 185,9. Défaut connu du moteur, dit par le rapport.

Pour le chef : `referentiel/reseau.json` n'est pas modifié. Le cahier l'interdit au traceur, la section 7 du chef le permet pour la ligne du tronçon : il reste à y porter 211,7 km et l'état.

## Ce qui a été vérifié

| Point | Résultat |
|---|---|
| `make.py trace` | Sans reproche ; les mêmes nombres que le rapport : 211,7 km, 1,54 fois le vol d'oiseau, 1 950 m tout droit au plus, 95 % le long des fils, 1,1 % en ville, 58 lieux en 54 endroits, 14,8 km sans lieu au plus |
| Nœuds (`raccords.py`) | Le Mans : arrivée au cap 150°, départ au cap 160°, **10°**, sous les 30° voulus et dit par le rapport. Aucune route n'arrive à Caen |
| Le tracé sur la carte | Regardé en entier, en neuf morceaux. Ce n'est pas une règle posée sur la carte : l'Orne et ses méandres, le crochet de la Rouvre sous Oëtre, le lac de Rabodanges en longueur, le tour de Saint-Céneri, les boucles de la Sarthe. Le plus calme est l'Udon, du km 90 au km 108 |
| Beaux lieux à moins de 5 km | Cherchés dans la BD TOPO autour de Clécy, de Rabodanges, d'Écouché, de Beaumont et de Montbizot, et sur la carte ailleurs. Voir le mineur 2 |
| Dix lieux tirés au hasard | La chapelle de Saint-Céneri, la Merci-Dieu, Notre-Dame de Fresnay, l'église de Vieux-Pont, l'abbaye de Fontenay, Notre-Dame du Pré, l'église de Saint-Léonard, le pont du Château, le moulin de Serans, l'enceinte du Mans : nom, nature IGN et distance justes, rien de faux trouvé dans la feuille de route. Le départ des sœurs de la Merci-Dieu, annoncé en février 2026, est confirmé par des sources publiques |
| Le vol | De 11 à 328 m. 15,0 m pour 100 m au plus (km 59,3 à 59,6, 135,3, 136,8 et 158,8). Quatre sommets étroits, aux km 29, 60, 80,5 et 159, tous dits par le rapport et tous de vrais reliefs. `cimes.mjs` : 0 m sous les cimes ; aucune cime plus haute que la ligne à 3 m de chaque côté, tous les 5 m. `toits.mjs` : aucun toit traversé |
| Les images | Les six du traceur, et six neuves après reconstruction : km 3,1, 46,4, 60,1, 95,6, 159 et 185,9. Aucun trou, aucun bâtiment flottant, aucune erreur de console |
| Le budget | Refait au pas de 100 m du km 202 au bout, du km 74 au km 78 et du km 0 au km 3. Au pire 391 257 triangles (km 210,8) et 134 appels (km 75,9), comme le rapport. **0 vue au-dessus** |
| Les villages | `--controle` : « 11 villages, every check holds », sans note. Six sortes, jamais deux de suite, ni avec `le-mans-tours`, qui commence en l'air. Écarts de 15,02 à 24,77 km. `planchers.mjs` : libre partout, 278 boîtes au plus. Les onze vues de dessus regardées : rien de mal posé |
| Les noms | Aucun des onze n'est dans un autre `villages.json` des arbres voisins ; le bout, `Plantagenêt-de-Cire`, est identique au premier village de `le-mans-tours`. Ni personne vivante, ni marque. Communes acceptées par le contrôle, et présentes près de chaque gare dans les données |
| Le diff | 688 fichiers, tous ajoutés, aucun modifié : 628 carreaux, 41 carrés lointains, le reste dans les deux dossiers de la route. Aucun chemin personnel ni nom de machine trouvé. Images et rapport : 1,4 Mo |
| Les sources | Éditions, dates et nombres de carreaux égaux à ceux de `bilan.py`. La correction à la main de 0,1 m du carreau `473_6806` est dite |
| La branche | Elle contient tout `origin/dev` |

## Pas vérifié

- `node outils/check.mjs` n'a pas été relancé : le journal du traceur, écrit après le dernier commit, dit « all good ». Il repassera à la poussée.
- La route en vol continu, sur un vrai téléphone, de nuit ou sous la pluie ; les villages dans le jeu, vus ici seulement de dessus.
- L'arrivée, du km 210,7 au bout : aucune image de vol, comme le dit le rapport.
- Le budget des km 3 à 74 et 78 à 202, non refait : les plus lourds ont été choisis d'après le journal du traceur. Les vues tournées par le joueur.
- Les huit hauteurs douteuses, la correction du carreau `473_6806` à la source, les distances aux lignes électriques, aux antennes et aux routes.
- Qu'aucun lieu réel ne porte déjà le nom d'un des villages, et les faits que la feuille de route dit de mémoire.

**Verdict : approuvée.**
