# Relecture de `grenoble-sisteron`

**À corriger**, pour un seul défaut important : le vol au-dessus du barrage du Sautet (km 57 à 59,5). Tout le reste tient, et la route est belle.

## Critiques

Aucun.

## Importants

1. **Km 56,9 à 59,4 : elle survole de trop haut les gorges du Drac et le barrage du Sautet.** Le vol monte de 672 à 881 m, et l'écart au décor atteint
   environ 160 m au km 58,5 (médiane de la route : 18 m). La cause est bien celle du rapport : un faux sommet de 876 m au barrage. Sur les images des km 58,4 et
   58,8, on ne voit ni la gorge ni le barrage, alors que la feuille de route en fait deux lieux remarquables. Le cahier (§ 6) demande de
   déplacer le tracé devant un faux pic ; le traceur a mesuré la correction sans la faire.
   - **Correction essayée par le calcul**, avec le profil de vol de la fabrique : les points des km 58,6 à 58,9 décalés de 50 m vers le nord.

     | Décalage | Plus haut du vol, km 57 à 60 | Plus grand écart au décor | Longueur à plus de 45 m du décor, km 55,5 à 61,5 |
     |---|---|---|---|
     | Aucun | 881 m | 161 m | 2 560 m |
     | 30 m au nord | 812 m | 92 m | 1 200 m |
     | **50 m au nord** | **790 m** | **85 m** | **970 m** |
     | 70 m au nord | 806 m | 103 m | 1 270 m |
     | 50 m au sud | 813 m | 92 m | 1 220 m |

   - Les 85 m qui restent viennent de la vraie marche du barrage, prise à 15 % de pente. C'est du même ordre que Laffrey ou Ponsonnas.
   - À refaire ensuite : `trace`, la ligne, les carreaux, le budget et les images des km 56 à 60, la feuille de route et le rapport.

## Mineurs

1. **Km 21,8 à 24,8 et km 45,1 à 46,6 : passages hauts**, jusqu'à 111 m et 125 m du décor dans mon calcul (107 m aux deux endroits dans le rapport, qui mesure un
   peu autrement). Le vrai relief y est plus raide que les 15 % du vol. À noter seulement.
2. **Km 76,2 et 146,4 : deux quasi-demi-tours.** Aux Étroits, le cap de corde en corde tourne de 90° puis 79° en 200 m ; au pont roman de la Méouge, le cap de la ligne
   tourne de 70° puis 77° en 200 m. Le rapport ne donne que le plus grand virage de chaque paire. À regarder en mouvement.
3. **Km 163 à 164,1 : l'arrivée n'a pas été vue dans le moteur.** Le rapport le dit : la page de mesure ne part pas plus près du bout. La citadelle et la cluse sont pourtant la
   fin de la route.
4. **Feuille de route : « ce qu'on voit » est en partie de mémoire.** C'est dit dans le document. Après la correction du Sautet, retirer la réserve « vu de plus de 100 m trop haut ».
5. **Défauts du moteur ou de la fabrique, hors de la route**, revus sur les images : l'eau qui monte sur les pentes (km 46,4 et 91,6), des arbres dans l'eau (km 0,3
   et 91,6), le Buëch qui a l'air d'un lac (km 155), une maison en forme de tour (km 53,4), des barrages sans forme (km 46,4). À transmettre, pas à corriger ici.

## Ce que j'ai vérifié

1. **Le contrôle du tracé**, relancé : aucun reproche, mêmes nombres que le rapport (164,1 km ; 1,47 ; droite de 1 900 m ; 84 % et 83 % ; ville 3,4 % ; 55 lieux en
   52 endroits ; 13,9 km au plus sans lieu).
2. **Le tracé sur la carte**, en sept morceaux. Rien d'une règle posée : il suit le Drac, les trois lacs, la Souloise, le Béoux, puis le Buëch, et ses écarts (Vizille,
   Montmaur, Veynes, la Méouge) ont chacun un but. Lieux manqués à moins de 5 km, aucun n'oblige à changer la route :
   - la Pierre Percée, grande arche de rocher, à 1,4 km de la ligne au km 33,3 : le plus beau, au prix d'une montée ;
   - le fort de la Bastille, à 506 m au km 0,1 : visible depuis le départ, trop loin pour compter ;
   - la chapelle Saint-Firmin, à 870 m au km 20,4 ; le lac Mort, à 1,3 km au km 26 ;
   - la suite des gorges de la Méouge, à 700 m au-delà du demi-tour du km 146,4.
3. **Dix lieux repris** : la Porte de France, le pont Lesdiguières, le pont de Mésage, le belvédère Olivier Messiaen, le barrage de Saint-Pierre-Cognet, la Mère
   Église, le col du Festre, la chapelle Sainte-Philomène, le poste-musée d'Eyguians, le pont roman de la Méouge. Nom et nature conformes à l'IGN, distance de 0 à
   264 m, et la place décrite (rive, versant, bourg) est celle de la carte. Aucune erreur trouvée.
4. **Le vol**, recalculé tous les 5 m : entre 219 et 1 457 m, pente de 15 % au plus, 3 156 m de montée, jamais à moins de 5,4 m du décor sur 20 m de large. Elle ne vole donc pas
   dans les arbres ; à 20 m sur le côté, des cimes la dépassent de 12 m au plus, sur 1 % de la route. Aucune marche. Pas d'autre faux pic trouvé. Les six images
   rendues et huit autres regardées : aucun trou.
5. **Le budget**, recompté sur dix kilomètres (0 à 2, 52 à 57, 92 à 95) : 0 vue au-dessus. Les deux pires vues sont celles du rapport : 384 662 triangles au km 56,1 et
   139 appels au km 93,6.
6. **Le diff** : des ajouts seulement, dans les dossiers permis (501 carreaux, 19 carrés lointains, les dossiers de la route). Aucun fichier commun touché, aucun carreau
   de `dev` modifié, aucun conflit avec `dev` d'aujourd'hui. Les 8 carreaux communs avec `annecy-grenoble` sont identiques. Aucun nom de personne vivante, aucun
   chemin personnel. Les sources, leurs dates et les deux corrections à la main sont dites. `docs/reseau/` pèse 1,3 Mo.
7. **Les nœuds** : les deux bouts sont ceux de `noeuds.json`. Grenoble : 226° puis 253°, soit 27°. Sisteron : 148° puis 152°, soit 4°. Les deux sont sous 30°, et le rapport
   les dit.

## Ce que je n'ai pas vérifié

- La correction du Sautet n'est que calculée : ni ligne refaite, ni image.
- `check.mjs` n'a pas été relancé ; le journal du traceur le donne vert.
- Le budget des autres kilomètres, dont les vues lourdes des km 67 à 69 et 109, est repris du rapport.
- La route n'a pas été vue en mouvement, ni sur un téléphone.
- Le compte des arbres dans l'eau et celui des bâtiments trop hauts n'ont pas été refaits.

**À corriger.**

## Seconde relecture

**À corriger**, pour un seul défaut important, et neuf : à Serres (km 120,74), deux maisons du village sont dans des arbres. Il suffit de déplacer la gare de 30 m. Le défaut du Sautet est corrigé.

### Critiques

Aucun.

### Importants

1. **Km 120,74, Roche-en-Alvéoles (Serres) : deux maisons sont dans des couronnes d'arbres, et le rapport dit « aucun plancher mal posé ».** La maison 6 y est à 100 %, sous une cime 4,6 m plus haute que son plancher ;
   la maison 5 à 56 %, sous une cime 5,3 m plus haute. La vue de dessus le montre. La vue au repos ne tourne que de 0° à 20°. La sorte `ledge` ne regarde pas les arbres : le contrôle reste donc vert. Les sept autres
   villages n'ont pas ce défaut (à Ponsonnas, une couronne effleure un coin de la maison 7).
   - **Correction calculée : `"s": 120770`.** Aucun plancher n'y touche un arbre, `ledge` garde ses sept maisons, et la vue tourne de −180° à 10°. Les écarts deviennent 23,35 et 23,79 km. Les contrôles du lieu passent à
     120760 et à 120780 (virage 0,9° et 2,1°, vide 15,1 et 24,5 m, zone 1 081 et 1 093 m). Entre 120690 et 120770, essayé tous les 5 m, c'est la seule place sans arbre.
   - À refaire ensuite : `sites.json`, le contrôle, la vue de Serres, le kilomètre dans la feuille de route et la phrase du rapport. Avant la production : après, une gare ne bouge plus.

### Mineurs

1. **Km 12,75 à 13,06, et treize endroits plus courts : l'abeille vole dans des arbres dessinés**, alors que le rapport dit « aucun vol dans les arbres ». L'axe de la ligne est sous une cime sur 336 m en tout, dont environ 210 m
   sur ces 310 m du Drac, jusqu'à 13,5 m trop bas (km 12,95). Deux images prises aux km 12,8 et 12,94 le montrent : elle passe entre des arbres debout dans l'eau. Les autres : km 89,6, 108,8,
   115,3, 129,6 à 129,8, 142,7 à 142,8 et 158 à 158,1. Seize des dix-sept endroits sont dans l'eau. La ligne est juste : au LiDAR HD, elle garde 5,5 m partout. C'est le moteur qui sème les arbres d'un bois dans tout son
   contour, rivière comprise ; `annecy-grenoble` a le même défaut sur 92 m et `roanne-lyon` sur 58 m. Rien à redessiner : l'écrire dans le rapport, avec la mesure, au même passage que la correction de Serres.
2. **Km 60,6, Retenue-de-Nectar : la gare est dans la commune d'Ambel**, pas dans celle de Pellafol, que la ligne ne retrouve qu'au km 61,3. La règle des 3 km le permet, et le contrôle l'accepte. « Ambel » serait plus juste ;
   à défaut, le dire dans la feuille de route.
3. **Km 58,4 : il reste 94 m au-dessus du décor**, et 695 m de vol à plus de 45 m entre les km 57,6 et 58,6. C'est la marche du barrage, prise à 15 % de pente. À noter seulement.
4. **Les mineurs de la première relecture restent**, et le rapport les dit : Laffrey et Ponsonnas (118 et 120 m dans mon calcul), les deux quasi-demi-tours, l'arrivée jamais vue, les défauts du moteur.

### Ce que j'ai vérifié

1. **Le barrage du Sautet, corrigé.** Le vol culmine à 791 m, au lieu de 881 ; l'écart au décor est de 94 m au plus, au lieu de 161. Entre les km 57 et 59,5, la marge au LiDAR HD est de 5,5 m au moins. Les images des km 58,1, 58,4,
   58,5 et 58,8 montrent la gorge, puis le versant, puis le lac : ni trou, ni marche, ni arbre traversé. Le mur ne se voit pas, et c'est dit.
2. **Saint-Disdier (km 70,2 à 70,8).** Ligne écartée de 17 m au plus, vol relevé de 5,7 m au plus. Aucun toit touché, marge de 5,5 m au moins, images des km 70,4 et 70,6 regardées.
3. **La ligne entière**, relue tous les 5 m dans les carreaux : aucun carreau absent, aucun toit traversé, pente de 15 % au plus, vol de 219 à 1 457 m, 3 084 m de montée. Hors des deux passages refaits, elle n'a pas bougé de plus de
   0,1 m sur la carte ; en hauteur, de 2,5 m au plus, au km 155.
4. **Les images et les nombres.** `make.py trace` : aucun reproche, mêmes nombres. Les images gardées de la première version (km 28,4, 56,1, 69 et 146,2) sont à des endroits où la ligne est la même à 0,4 m près.
   Emplacements, carreaux, poids et lieux recomptés : justes. Le budget est celui du journal du traceur, fait après la dernière ligne : 0 vue au-dessus, 384 662 triangles et 139 appels.
5. **Les villages.** Contrôle vert : « every check holds », et une note, les 743 m de Grenoble, que le rapport dit. Huit sortes, une fois chacune, celles que l'outil propose ; répartition 50, 38 et 13 %. Aucune sorte deux fois de suite,
   ni après `annecy-grenoble`, qui finit en corniche. `sisteron-valensole` n'a pas encore de villages. Les communes sont vraies : relues à l'IGN au point de chaque gare, une seule diffère, celle du mineur 2.
   Les noms sont uniques parmi tous les `villages.json` des routes en cours, sans nom de personne ni de marque. Les huit vues de dessus sont regardées.
6. **Les nœuds**, par `raccords.py` : 27° à Grenoble, 4° à Sisteron. Les deux sont sous 30°, et le rapport les dit.
7. **Le diff avec `dev`** : des ajouts seulement, 515 fichiers, tous dans les dossiers permis (493 carreaux, un carré lointain, les deux dossiers de la route). Aucun conflit avec `dev`. Ni chemin personnel, ni nom de personne vivante.

### Ce que je n'ai pas vérifié

- `check.mjs` et le budget n'ont pas été relancés : je n'ai lu que leurs journaux.
- La gare à 120770 n'est que calculée : ni `sites.json` refait, ni vue de dessus.
- Les villages n'ont pas été vus dans le jeu, ni la route en mouvement, ni l'arrivée à Sisteron.
- Les six lieux ajoutés n'ont été relus que par le contrôle du tracé, qui les retrouve à l'IGN.

**À corriger.**
