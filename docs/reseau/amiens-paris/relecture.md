# Relecture de `amiens-paris`

**À corriger.** Aucun défaut critique, un défaut important, huit mineurs. L'idée, le tracé et les lieux sont bons : la correction ne touche que cinq passages
courts, de 160 à 360 m, tous après le km 164.

Relue le 2026-12-28, sur le diff `origin/dev...HEAD`, au commit `10368ce0`.

## Ce qui a été vérifié

| Point | Résultat |
|---|---|
| `make.py trace` | Relancé, code 0, aucun reproche. Mêmes nombres que le rapport : 177,3 km, 1,53 fois le vol d'oiseau, 1 900 m tout droit au plus, 76 % sur un fil, 19,4 km de ville, 89 lieux en 81 endroits, 5,6 km sans lieu au plus |
| Le tracé sur la carte de l'IGN | Regardé en sept morceaux de 25 km, et Paris à part. Ce n'est pas une règle posée sur la carte : il épouse la Selle, le Thérain, la Nonette, la Thève, l'Ysieux et les canaux. Les passages les plus nus : km 37 à 49 (plateau picard) et km 143 à 150 (Le Mesnil-Aubry), deux passages sans fil que le rapport annonce |
| Dix lieux tirés au hasard | Redemandés à l'IGN par leur clé : nom et nature sont ceux de la feuille de route, et tous sont à moins de 300 m. Château de Wailly, église Saint-Vincent de Hermes, moulin de Catheux, collégiale de Mello, pont des Grands Hommes, église Saint-Léger de Mouy, étang Chaperon, église de Renancourt, Notre-Dame-des-Victoires, parc de la Hotoie. Les « à droite » et « à gauche » d'Amiens et de Paris, vérifiés sur sept lieux, sont justes |
| Le vol | Recompté tous les 5 m, avec le relief du jeu : ligne couverte de bout en bout, pente de 15 m pour 100 m au plus, de 5,6 m (km 43,8) à 74 m (km 69,4) au-dessus du sol. Aucun arbre isolé touché. **Les toits, eux, sont traversés** : voir plus bas |
| Les images | Les vingt-quatre du traceur, sauf deux (km 166,70 et 166,73), et trois nouvelles (km 164,40, 164,46 et 166,65) : ni trou dans le sol, ni marche, ni vol dans les arbres |
| Le budget | Dix kilomètres recomptés au pas de 100 m : 7, 69, 93, 97, 104, 151, 166, 170, 172 et 176. Aucune vue au-dessus. Mêmes pires vues que le rapport : 399 584 triangles au km 172,4 et 130 appels au km 97,7 |
| Les nœuds | `raccords.py` : 4° à Amiens, 0° à Paris, comme dans le rapport. Les deux bouts sont ceux de `noeuds.json`, au chiffre près |
| Le diff | 633 fichiers, tous ajoutés, tous dans les dossiers permis. 1,3 Mo de documents pour 1,5. Aucun nom de personne vivante, aucun chemin personnel, aucun nom de machine trouvé |
| Les sources | Éditions, dates et nombres de carreaux de `sources.md` conformes à `bilan.py` |

## Critiques

Aucun.

## Importants

1. **L'abeille traverse sept toits, pas un seul.** Le rapport dit du km 166,75 : « c'est le seul toit percé de la route ». C'est faux. Le moteur ne s'arrête pas à la
   hauteur de la BD TOPO : il pose dessus un toit à deux pentes, dont le faîte monte avec la largeur du bâtiment (`shapeOf`,
   `moteur/src/build/buildings.ts`). Recalculé avec cette fonction, mètre par mètre :

   | Km | Bâtiment | Hauteur BD TOPO | Faîte dessiné | L'abeille passe sous le toit de | Pendant |
   |---|---|---|---|---|---|
   | 162,772 à 162,775 | Un immeuble de Saint-Denis | 17 m | 22 m | 1,1 m | 4 m |
   | **164,513 à 164,594** | **La Maison d'éducation de la Légion d'honneur, contre la basilique de Saint-Denis** | 17,5 m | 43 m | **11,2 m** | 62 m, en deux fois : 9 s |
   | 166,735 à 166,766 | Le bâtiment industriel d'Aubervilliers, celui du rapport | 23,5 m | 25,5 m | 4,6 m (le rapport dit 3,6) | 32 m |
   | 174,473 à 174,484 | Le Conservatoire des Arts et Métiers | 20,5 m | 42 m | 5,5 m | 12 m |
   | 176,173 à 176,185 | Le Louvre, côté Cour carrée | 30 m | 57 m | 2,2 m | 13 m |
   | 176,959 à 176,973 | Le tribunal de commerce, dans l'île de la Cité | 26,5 m | 36 m | 3,4 m | 13 m |
   | **177,153 à 177,191** | **L'Hôtel-Dieu, 70 m avant l'arrivée** | 23,5 m | 45 m | **7,0 m** | 26 m |

   Ce n'est pas qu'un calcul : sur l'image prise au km 164,40, un mur brun haut comme deux immeubles barre toute la vue, droit devant l'abeille. C'est
   l'étape de Saint-Denis, puis l'arrivée devant Notre-Dame : les deux moments qui portent l'idée de la route. `annecy-grenoble` a été renvoyée pour le même
   défaut à Chambéry.

   **Correction proposée** : décaler la ligne en douceur sur cinq passages. Calculé sur les bâtiments des carreaux, à l'altitude de vol d'aujourd'hui, le toit
   le plus proche est alors sous l'abeille de :

   | Passage | Décalage, dans le sens du vol | Toit le plus proche |
   |---|---|---|
   | km 164,40 à 164,70 | 80 m à gauche (au sud). La basilique reste à moins de 200 m | 9,6 m dessous |
   | km 166,60 à 166,85 | 25 m à droite | aucun toit survolé |
   | km 174,38 à 174,58 | 50 m à gauche | 8,4 m dessous |
   | km 176,10 à 176,26 | 30 m à gauche | aucun toit survolé |
   | km 176,90 à 177,26 | un S : 20 m à gauche du km 176,95 au km 176,99, puis 40 m à droite du km 177,12 au km 177,195, et retour au nœud | 6,6 m dessous |

   Le S de la fin fait arriver au cap 144° environ au lieu de 166° : 22° d'écart avec `paris-sens`, sous les 30° de la règle. À vérifier par `raccords.py`.
   Il faut ensuite refaire la ligne, puis les carreaux manquants s'il y en a, recalculer les toits **avec le faîte**, reprendre une image vers les km 164,45
   et 166,70, et corriger le rapport : la liste des toits, et la phrase sur le « seul toit percé ». Le km 162,77 (1,1 m sur 4 m) peut rester, s'il est dit.

   **À TRANCHER, pour tout le réseau** : plafonner le faîte à 5 m au-dessus du mur, dans le moteur. Ici, cela suffirait partout sauf aux km 162,77 et 166,75.
   `chartres-paris`, déjà en production, a le même défaut : 80 m sous le toit d'un château au km 92,4, et 14 m au km 110,4. Si ce plafond est
   décidé avant la reprise de la route, seul le décalage du km 166,75 reste à faire.

## Mineurs

1. **Des virages serrés au pas de 100 m** : 60° au km 71,9, comme le rapport le dit, mais aussi 51° au km 1,7, 48° au km 114,9 et 46° au km 124,2. Sur 300 m, 90° au
   km 116,8, pour le crochet du château des Fontaines, que le rapport ne cite pas. À regarder en vol.
2. **Km 24,2, l'église Saint-Antoine de Conty** est à 370 m de la ligne. C'est une église gothique flamboyante (de mémoire), donc en plein dans l'idée de la route, et la
   feuille de route n'en parle pas. Un décalage de 100 m vers l'ouest suffirait à la compter.
3. **Beaux lieux laissés à moins de 5 km** : les Hortillonnages d'Amiens (environ 1,7 km du départ), Montmartre (environ 1,9 km du km 172,4), les Buttes-Chaumont (environ 0,9 km du
   km 171,3). La route est déjà à 1,53 pour 1,6 : choix raisonnable. Senlis, l'autre cathédrale gothique du pays, est au-delà de 5 km.
4. **Des lieux déjà sous le vol ou presque, mais absents de la feuille de route** : la chapelle Notre-Dame des Victoires de Monsures (km 28,2, 77 m), le château
   d'Enghien à Chantilly (km 119,9, 56 m), le viaduc de Comelle (vers le km 126, environ 150 m), la rotonde de la Villette (km 171,7, environ 135 m), le Stade de
   France (km 165,6, environ 340 m). Des lignes à ajouter, rien à redessiner.
5. **Km 105 à 109, Montataire** : usines, triage et voies ferrées avant l'Oise. C'est le passage le moins beau de la vallée ; il suit le Thérain jusqu'au bout, et la
   carte ne montre pas mieux.
6. **Les chiffres du poids ont bougé** : `dev` a reçu des routes depuis. `bilan.py` donne maintenant 38,6 Mo ajoutés (0,22 Mo par km) et 17 carrés lointains nouveaux, au
   lieu de 41,5 Mo et 59. À remettre à jour dans le rapport et dans `sources.md` quand la branche reprendra `dev`. La fusion d'essai ne donne aucun conflit.
7. **Les monuments écrasés, les arbres dans l'eau et les rubans clairs**, dits dans le rapport : revus sur les images. Ils viennent du moteur et de la fabrique, pas de
   la route.
8. **Les gares ne sont pas posées**, et le rapport n'en dit rien, alors que `outils/villages.mjs` est dans la branche. Elles se posent après la relecture : le
   rapport devrait porter la ligne « Gares : à venir ». À faire après la correction des toits, puisque la ligne change.

## Ce qui n'est pas vérifié

- `node outils/check.mjs` n'a pas été relancé. Le journal laissé par le traceur dit vert.
- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone, ni de nuit, ni sous la pluie.
- Les toits après le km 176,2 sont calculés, pas vus : la page de mesure ne part pas plus loin.
- Les décalages proposés supposent la même altitude de vol ; la fabrique la recalculera. Les virages et le tout droit du nouveau tracé ne sont pas contrôlés.
- Le budget n'est recompté que sur dix kilomètres, choisis d'après les pires vues du rapport.
- Les distances données avec « environ » partent de positions de mémoire, pas de l'IGN.

# Seconde relecture

**Approuvée.** Aucun défaut critique, aucun important, cinq mineurs. Le défaut important de la première relecture est corrigé, mesure à l'appui. Les dix villages sont bons.

Relue le 2026-12-29, sur le diff `origin/dev...HEAD`, au commit `3c558f97`.

## Le défaut important : corrigé

Toits recomptés mètre par mètre sur toute la route, avec `shapeOf` du moteur, dont le faîte est maintenant plafonné à 5 m au-dessus des murs :

| Km | Avant | Maintenant |
|---|---|---|
| 162,77, un immeuble de Saint-Denis | 1,1 m sous le toit | 0,9 m sous le toit, pendant 3 m : gardé, et le rapport le dit. La première relecture l'acceptait |
| 164,5, la Maison d'éducation de la Légion d'honneur | 11,2 m | dégagé, de 0,4 m au plus près (km 164,597) |
| 166,75, le bâtiment d'Aubervilliers | 4,6 m | dégagé : la ligne passe 26 m plus à droite |
| 174,48, les Arts et Métiers ; 176,18, le Louvre ; 177,17, l'Hôtel-Dieu | 5,5 m ; 2,2 m ; 7,0 m | dégagés de 2 m au moins |
| 176,96, le tribunal de commerce | 3,4 m | dégagé, de 0,1 m au plus près |

**Le passage refait, km 166,2 à 167,2** : 26,5 m d'écart au plus avec l'ancienne ligne, 1,5 m en altitude au plus. Aucun carreau absent, aucune marche (6 cm par mètre au plus), 5,7 m au-dessus
du décor au moins, 4,3 m au-dessus des toits jusqu'à 4 m de part et d'autre. Images des km 166,7 et 166,9 regardées : ni trou, ni mur. Ailleurs, la ligne n'a pas bougé, et aucun lieu n'est perdu.

## Les gares et les villages, lus en entier

- `villages.mjs --controle` : « 10 villages, every check holds ». Jamais deux fois la même sorte de suite, ni avec `lille-amiens`, qui finit sur pilotis.
- **Les noms** sont uniques dans toutes les branches présentes sur cette machine, sans personne vivante ni marque. Amiens est identique au bout de `lille-amiens`, Paris au bout de `rouen-paris`.
- **Les communes**, demandées à l'API des communes au point exact de chaque gare : dix sur onze sont justes, arrivée comprise. Reste Catheux, au mineur 2.
- **Les dix vues de dessus**, refaites et regardées : aucun plancher dans un autre, ni dans un mur. Les trois remarques du rapport (Amiens, Beauvais, Luzarches) sont justes. Reste Mello, au mineur 3.

## Le reste

- **Les nœuds** (`raccords.py`) : 4° à Amiens (230 puis 233), 0° à Paris (166 puis 166). Sous 30°, et le rapport les dit.
- **`make.py trace`** : code 0, aucun reproche, sortie identique à celle du traceur, et les nombres du rapport sont les siens.
- **Les images** : les sept captures, `carte.jpg` et `controle.jpg` sont postérieures à la ligne refaite, et leurs panneaux portent les bons kilomètres. 1,4 Mo de documents pour 1,5.
- **Le budget** : le journal du traceur, postérieur à la ligne et aux villages, donne bien 399 540 triangles (km 172,4) et 138 appels (km 69,5), sans dépassement.
- **Le poids** : 548 carreaux et 17 carrés lointains ajoutés, 38,6 Mo. Aucun carreau de la route ne manque, aucun n'est en trop.
- **Le diff** : 586 fichiers, tous ajoutés, tous dans les dossiers permis. Ni moteur, ni fabrique, ni fichier commun. Aucun chemin personnel ni nom de machine dans les textes.

## Critiques

Aucun.

## Importants

Aucun.

## Mineurs

1. **L'abeille entre dans des arbres dessinés à six endroits, environ 160 m en tout**, et ni le rapport ni la première relecture ne le disent : seuls les arbres isolés y étaient comptés. Les images des km 59,52
   et 71,74 le montrent : le feuillage remplit la vue.

   | Km | Sous la cime de | Pendant |
   |---|---|---|
   | 26,79 | 1,3 m | 9 m |
   | **59,56 à 59,62**, avant les étangs de Milly | **8,7 m** | 69 m, 10 s |
   | 71,75 | 3,7 m | 7 m |
   | **71,77 à 71,81**, à la sortie de Beauvais | **8,1 m** | 38 m, 5 s |
   | 98,05 à 98,09 | 0,7 m | 31 m |
   | 113,63 | 3,8 m | 9 m |

   Ce sont des arbres de bois, que le moteur sème à des places tirées au sort, et non les arbres relevés. Même défaut, classé mineur, sur `grenoble-sisteron` (336 m) et `annecy-grenoble` (92 m). Rien à redessiner ici :
   l'écrire dans le rapport, et le régler dans le moteur pour tout le réseau. La hauteur est comptée comme un cylindre : la cime réelle, arrondie, est un peu plus basse au bord.
2. **Km 35,06, Meule-de-Cire : la gare est dans la commune de Fontaine-Bonneleau**, pas dans celle de Catheux, où la ligne entre 117 m plus loin (km 35,177). La règle des 3 km est tenue, et le moulin de Catheux est à côté.
   À dire dans la feuille de route. À Mello, la gare est bien dans la commune, mais à moins de 35 m de Cires-lès-Mello.
3. **Km 101,14, Collégiale-de-Propolis** : « chacun a son arbre » (rapport) et « un plancher par couronne » (feuille de route) sont inexacts. Sur la vue de dessus, les maisons 5, 6 et 7 partagent une même couronne, et la maison 4 est
   au bord de la sienne, à 6,5 m au-dessus du point le plus bas. Le village tient ; c'est la phrase à corriger.
4. **Deux toits sont dégagés de justesse** : 0,1 m au km 176,96 et 0,4 m au km 164,597. « Plus traversés » est vrai pour la ligne, mais le corps de l'abeille peut les effleurer. À ajouter au rapport, et à regarder en vol.
5. **Les mineurs de la première relecture restent**, et le rapport les dit : les virages serrés, Montataire, les monuments écrasés, les arbres dans l'eau et les rubans clairs.

## Ce qui n'est pas vérifié

- `node outils/check.mjs` n'a pas été relancé : le journal du traceur, du 2026-12-29, dit vert. Il est lancé de toute façon avant la poussée.
- Le budget n'a pas été recompté : seul le journal a été lu.
- La hauteur de la ligne au-dessus du LiDAR n'a pas été remesurée aux six endroits du mineur 1.
- « Aucune meilleure place à 80 m » pour le toit du km 162,77 : c'est le traceur qui le dit.
- Les villages n'ont pas été vus dans le jeu, ni l'arrivée après le km 176,4. Aucun lieu réel du même nom n'a été cherché.
