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

## Relecture des gares

Relecture neuve, le 2026-12-28, au commit `cc35d7c3` : `villages.json`, `sites.json`, la partie « Les villages d'abeilles » de la feuille de route et la partie « Les gares » du
rapport. Le reste de la route n'a pas été relu.

### Importants

Aucun.

### Mineurs

1. **Salanque-au-Nectar, km 15 : la gare est dans la commune de Claira, pas dans celle de Torreilles.** La BD TOPO met la limite à 163 m de la gare ; la ligne quitte Torreilles entre
   les km 14,7 et 14,85, et `lieux.json` dit la même chose (Claira à partir du km 14,83). La règle est tenue : la ligne passe au plus près du point de Torreilles au km 13,33, à 1,7 km.
   Écrire « Claira » dans `villages.json` et dans la feuille de route serait plus juste, et la règle l'accepterait : son point est au km 16,07, à 1 km. Le nom reste bon, Claira est aussi dans
   la Salanque. À faire avant la mise en production.
2. **Rapport, les écarts : « aucune de ces gares ne peut bouger de plus de 30 m sans déplacer une voisine » est faux pour Leucate.** Vers l'avant, elle a 1 640 m de jeu avant que l'écart avec
   Port-la-Nouvelle descende sous 15 km, et `--autour` y donne de bons endroits, aux km 45,1 et 45,32 par exemple. C'est vrai pour Torreilles et pour Salses.
3. **Moulin-à-Pollen, km 30 : la route est plus près que le rapport ne le dit.** Il écrit « une vingtaine de mètres des maisons ». Mesuré sur la vue, le milieu des maisons 7 et 5 est à 12,5 et
   13,6 m de la chaussée, les autres entre 16 et 21 m. C'est la D900, à deux chaussées. La feuille de route ne parle pas de cette route. À regarder dans le jeu.

### Ce qui a été vérifié

| Point | Résultat |
|---|---|
| `--controle` | Vert : « 5 villages, every check holds », code 0, sans aucune note |
| `check.mjs` | Relancé : vert, 5 313 fichiers |
| Les communes | Demandées à l'IGN au point de chaque gare : Perpignan, Salses-le-Château, Port-la-Nouvelle et Narbonne sont justes. À Leucate, le point est sur le rivage, juste hors du contour, à moins d'un mètre : juste aussi. Reste le mineur 1 |
| Les lieux cités | Le pont dels Molins est à 49 m de la gare de Salses, et le lieu-dit « Damunt dels Molins » à 435 m : le nom du pont est vrai. Le lieu-dit Juegues est à 420 m de la gare de l'Agly. À Port-la-Nouvelle, l'eau sous le village est bien un canal, l'étang commence à 138 m. Les kilomètres du tableau concordent avec ceux des lieux remarquables |
| Les écarts entre gares | 15 030, 15 010, 15 020, 16 640 et 20 432 m : tous entre 15 et 25 km |
| Les noms | Uniques parmi les 49 noms posés aujourd'hui sur toutes les routes. Perpignan et Narbonne ont le nom fixé pour leur nœud. Le moteur d'adresses de l'IGN ne connaît aucun lieu du même nom. Ni personne, ni marque |
| Ce qu'ils racontent | Le Castillet, la plaine de la Salanque, le pont des moulins, le cap Leucate, la passerelle du canal, la Robine : de vrais traits, un par village |
| Les sortes | Les cinq sont celles que propose `--options`, toutes différentes, donc jamais deux de suite. Aucune route n'arrive à Perpignan. `narbonne-montpellier` n'a pas encore de villages : son premier ne doit pas être `barge`, le rapport le dit |
| La fourchette | En bas 3, entre deux 1, en l'air 1, cinq sortes : dans la règle de quatre à sept villages. Aucune phrase « Écart … : » n'est due, et la feuille de route donne la répartition en face de la règle |

Les cinq vues `--image` ont été écrites de nouveau et regardées une à une :

| Village | Ce qu'on voit |
|---|---|
| Castillet-de-Miel | Tous les planchers sont sur le sol nu de la place, entre la rue et les immeubles : aucun sur un toit, une rue ou un arbre |
| Salanque-au-Nectar | Tout est sur l'Agly, près de la rive, 2,4 m au moins au-dessus : c'est voulu pour des pilotis. Aucun arbre dessous. Les maisons 6 et 7 touchent l'aplomb du tube, 17 m plus bas |
| Moulin-à-Pollen | Dans la pente, sur le sol nu, ni bois, ni toit, ni eau. La passerelle fait 19 m. Reste le mineur 3 |
| Cap-des-Essaims | L'auberge et trois maisons, à plus de 21 m au-dessus du pied de la falaise, sans arbre dessous. La mer est à droite, juste après le tube |
| Passerelle-de-Propolis | Tout flotte sur le canal, l'auberge à deux ou trois mètres de la rive. La maison 6 est sous le tube, 20 m plus bas |

### Ce qui n'est pas vérifié

- Les villages n'ont pas été vus dans le jeu : ni les planchers, ni la vue au repos, ni ce qu'on y voit du Castillet, du phare ou de la passerelle.
- Le sens de « Molins » en catalan et l'étendue de la Salanque n'ont été jugés que de mémoire. L'IGN ne dit pas s'il reste un moulin au pont dels Molins.
- L'existence d'un lieu réel du même nom hors du moteur d'adresses de l'IGN, et celle d'une marque, n'ont été jugées que de mémoire.
- L'unicité des noms et la suite des sortes valent pour les routes qui ont leurs villages aujourd'hui.

**Approuvée.**
