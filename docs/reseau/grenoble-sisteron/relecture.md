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
