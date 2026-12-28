# Relecture de `perpignan-narbonne`

**Approuvée.** Aucun défaut critique, aucun important, huit mineurs. Rien n'oblige à redessiner le tracé. Avant la PR, il reste à poser les gares et les villages.

Relue le 2026-12-28, sur le diff `origin/dev...HEAD`, au commit `3a60ff86`.

## Ce qui a été vérifié

| Point | Résultat |
|---|---|
| `make.py trace` | Relancé, code 0, aucun reproche. Mêmes nombres que le rapport : 82,1 km, 1,51 fois le vol d'oiseau, 1 900 m tout droit au plus, 69 % sur un fil (68 % avec les villes), 4,1 km de ville, 36 lieux en 32 endroits, 15,6 km sans lieu au plus |
| Le tracé sur la carte de l'IGN | Regardé en entier, en quatre morceaux. Ce n'est pas une règle posée sur la carte : il contourne la vieille ville de Perpignan, descend la Têt, longe l'étang de Leucate, saute d'île en île, fait le tour du cap par la falaise, puis prend la rive de la Palme et la Robine. L'idée des étangs se lit d'un bout à l'autre |
| Dix lieux tirés au hasard | Nom, nature et kilomètre relus dans l'IGN par leur clé (sortie de `make.py trace`), et ce qu'en dit la feuille de route comparé à la carte : rien de faux. Pont Alfred Sauvy, tour de Château Roussillon, Font Estremera, îles des Sidrières et de l'Hortel, Cap Romarin, pont du Roussillon, passerelle Charles le Goux de la Berchère, pont de l'Avenir, église Saint-Sébastien |
| Le vol | Recompté tous les mètres sur les carreaux : aucun carreau manquant sous la ligne ; de 5,5 à 51 m au-dessus du sol ; pente de 15 m pour 100 m au plus. Aucun arbre isolé touché : le plus proche est à 5,1 m sous l'abeille (km 61,3) |
| Les toits, tels que le moteur les dessine | Aucun n'est touché sur l'axe du vol : 3,2 m au moins (km 0,68 et 60,6). À côté de l'axe, voir le mineur 1 |
| Les images | Les six du dossier et les neuf autres du traceur : ni trou, ni marche, ni vol dans les arbres. Le phare, la falaise et l'île des Sidrières se reconnaissent |
| Le budget | Dix kilomètres recomptés au pas de 100 m, autour des pires vues : km 0 à 3, 14 à 17 et 78 à 82,1. Au plus 355 470 triangles (km 80,9) et 128 appels (km 1,5), comme dans le rapport ; aucune vue au-dessus |
| Les nœuds | `raccords.py` : à Narbonne, arrivée au cap 276°, départ de `narbonne-montpellier` au cap 268°, soit **8°**, sous les 30° voulus. Le rapport le dit. Aucune route n'arrive à Perpignan. Les deux bouts sont les points de `noeuds.json`, au chiffre près |
| Le diff | Que des ajouts, tous dans les dossiers permis : 259 carreaux, 66 carrés lointains, les fichiers de la ligne et ceux de `docs/reseau/perpignan-narbonne/` (1,3 Mo pour 1,5). Aucun nom de personne hors des noms de lieux de l'IGN, aucun chemin personnel, aucun nom de machine trouvé |
| Les sources | Éditions et dates de `sources.md` conformes au bilan du traceur ; 17,3 Mo ajoutés, 0,21 Mo par km |
| `check.mjs` | Relancé avant d'écrire cette page : vert |

## Critiques

Aucun.

## Importants

Aucun.

## Mineurs

1. **Km 0,93 à 0,95, le palais des Rois de Majorque : l'abeille frôle un toit dessiné.** Un bâtiment sans hauteur dans l'IGN reçoit du moteur un faîte de 14,5 m
   au-dessus de ses murs. L'axe du vol passe à plus de 4,5 m au-dessus de lui, mais il n'en reste que 2,4 m à 3 m sur la gauche, et le toit dépasse le vol de 0,2 m à
   6 m sur la gauche. L'abeille elle-même ne le touche pas. Le rapport ne le dit pas : ses marges sont celles du LiDAR. À regarder en vol. La cause est dans le moteur, qui
   monte le faîte avec la largeur du bâtiment, comme à Chambéry sur `annecy-grenoble`.
2. **Les gares ne sont pas posées, et le rapport n'en parle pas.** L'outil `outils/villages.mjs` est dans l'arbre depuis la reprise de `dev`. Selon les consignes du chef, une
   route qui n'est pas en PR pose ses gares avant : au moins quatre villages pour 82,1 km.
3. **Km 0, la cathédrale Saint-Jean-Baptiste de Perpignan manque à la feuille de route.** Elle est à 250 m du départ, donc assez près pour compter. Notre-Dame-la-Real aussi, à 174 m
   au km 1,2, et l'église de Port-la-Nouvelle, à 283 m au km 61,5. Des lignes à ajouter, rien à redessiner.
4. **Km 65,2 à 80,8 : 15,6 km sans lieu remarquable**, soit 37 minutes de vol le long de la Robine. La première moitié, entre deux étangs, se suffit ; la seconde (km 72,8 à 80,8) est
   une plaine de champs. C'est la partie la moins forte, et le rapport le dit. La limite est de 30 km.
5. **Beaux lieux laissés à moins de 5 km** : le village et l'église de Gruissan (4,3 km du km 71,8), le village de Bages au bord de son étang (2,9 km du km 73,5), le château de
   Fitou (2 km du km 37,7). Gruissan est le plus regrettable, mais un aller-retour ajouterait plus de 8 km et mènerait à 1,66 fois le vol d'oiseau environ, pour 1,6 permis. Choix raisonnable.
6. **Deux virages serrés au pas de 100 m** : 52° au km 24,3 et 49° au km 15,5 ; ailleurs 33° au plus. Le rapport les dit. À regarder en vol.
7. **Km 66 à 71,6 : le nom de la commune change 33 fois**, entre Narbonne et Gruissan. Le rapport le dit (34 fois). À corriger dans le jeu ou dans la fabrique, pas dans la route.
8. **Des défauts du moteur ou de la fabrique, revus sur les images et déjà dans le rapport** : rubans clairs sur l'Agly (km 14,6) et la Robine (km 68,5 et 80,9), plus gênants ici
   puisque la Robine est suivie sur 15 km ; arbres dans l'eau de l'Agly (km 14,6) ; fort de Salses qui a l'air d'un immeuble (km 27,9). À reporter.

## Ce qui n'est pas vérifié

- La route n'a pas été volée en continu, ni sur un téléphone.
- Le dernier kilomètre, la place et la cathédrale de Narbonne n'ont été vus sur aucune image. Seuls les calculs disent que l'abeille n'y touche ni arbre ni toit.
- Les captures ont été regardées, pas refaites. Le budget, hors des dix kilomètres recomptés, vient du journal du traceur.
- Les arbres des bois et des haies, que le moteur place lui-même, n'ont pas été comparés au vol ; seuls les arbres isolés l'ont été.
- Les beaux lieux manqués ont été cherchés dans l'IGN à Perpignan, autour de Fitou et Leucate, et autour de Sigean et Port-la-Nouvelle ; ailleurs, sur la carte seulement. Près de
  Narbonne, l'IGN n'a pas répondu jusqu'au bout.
- Vingt-six lieux sur 36 n'ont été contrôlés que par la sortie de `make.py trace`.
- Les 5 436 arbres dans l'eau, les 14 carreaux de mer et l'horizon côté Espagne : chiffres du rapport et des sources, pas recomptés.

**Approuvée.**
