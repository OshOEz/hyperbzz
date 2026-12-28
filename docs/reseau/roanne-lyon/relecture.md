# Relecture de `roanne-lyon`

**Verdict : à corriger**, pour un seul défaut important : le pic du vol au km 12, que 30 à 60 m d'écart suffisent à effacer. Le reste tient. La route a une
vraie idée, et les mesures du rapport sont justes.

## Les défauts

### Critique

Aucun.

### Important

1. **Km 11,6 à 12,5 : l'abeille monte de 34 m au-dessus du lac pour rien** (de 319 à 353 m, puis retour à 322 m). Le cahier (section 6) demande de déplacer
   le tracé devant un tel pic ; le rapport le décrit et le laisse. La fausse surface ne touche la bande de vol que sur 15 m environ, du km 12,025 au
   km 12,040 : 23 mailles de 1 m, toutes dans l'eau et toutes tirées du MNS corrélé. Le couvert le plus haut, relu du km 11,6 au km 12,6 :

   | Écart de la ligne, dans le sens du vol | Couvert le plus haut | Sol |
   |---|---|---|
   | 60 m à droite | 4 m | 312 m, le lac |
   | 30 m à droite | 3 m | 312 m, le lac |
   | 0, la ligne actuelle | 36 m | 312 m |
   | 30 m à gauche | 37 m | 312 m |

   À faire : décaler la ligne de 30 à 60 m vers la droite (la rive ouest) autour du km 12, refaire `ligne`, puis `carreaux`, et mettre à jour le rapport et
   `sources.md`. On reste sur le lac, donc sur le fil de la Loire.

### Mineur

1. **Km 102,9, nœud de Lyon : 45°** entre l'arrivée (125°) et le départ de `lyon-valensole` (170°), caps à 100 m. Au-dessus des 30° visés, sous la limite de
   60°. Le rapport le dit. La ligne étant à refaire pour le km 12, c'est le moment d'essayer d'arriver plus au sud. L'écart de hauteur est de 9 m
   (207,7 m contre 198,7 m).
2. **Km 95 et 96,4 : l'aqueduc romain, qui porte l'idée de l'arrivée, ne se voit pas dans le jeu.** Vu sur les images des km 94,8, 95,6 et 96,2 : un pré,
   des entrepôts, des immeubles. Le rapport et la feuille de route le disent. Ce n'est pas à la route de le dessiner.
3. **Km 94,7 à 95,3 : presque un demi-tour**, du cap 201° au cap 79°, soit 122° en 600 m, dont 53° en 100 m au km 94,9. C'est le prix du détour par le Plat
   de l'Air, dont on ne voit rien (point 2). À juger en volant.
4. **Km 39,4 à 43,5 : quatre kilomètres à moins de 200 m de l'autoroute A89**, dans le même vallon que le ruisseau de Bernand. Le cahier préfère la vallée à
   l'autoroute ; ici les deux vont ensemble. La feuille de route parle de deux viaducs, pas de cette longueur. Sur toute la route, au moins 7 km sont dans ce cas.
5. **Km 26,8 : la « petite bosse » dont le rapport n'a pas cherché la cause est un vrai pont**, la route qui franchit le lac 22 m au-dessus de l'eau.
   La bosse est donc juste. En revanche, le carreau `786_6531` porte neuf faux arbres de 22,5 m alignés sur ce pont, donc dans le lac : même défaut que le point 2
   du rapport. À écrire dans le rapport.
6. **Km 102,2 à 102,8 : le vol passe à plus de 60 m du sol**, 125 m au plus au km 102,3 (le rapport dit 119 m), au moment où passe la cathédrale Saint-Jean. Même
   chose dans la montagne : 84 m au km 47,8 et 90 m au km 50,5. Le total au-dessus de 60 m fait 3,4 km. C'est la pente limite de la fabrique.
7. **Les défauts du moteur que le rapport signale** se voient bien sur les images : arbres dans la Loire (km 0,5), pont de Presle qui plonge dans le lac
   (km 16,5), rubans clairs sur l'eau, eau qui remonte autour du château de la Roche (km 24,7). Hors de la route.

## Ce qui a été vérifié

1. **`make.py trace`**, relancé : aucun reproche, et les mêmes nombres que le rapport (102,9 km, 1,57 fois le vol d'oiseau, 1 750 m de droite au plus, 77 % de
   fils, 41 lieux en 37 endroits, 10,5 km au plus sans lieu). Les 41 lieux de la feuille de route ont le même kilomètre et la même distance que l'outil.
   Les deux bouts sont les nœuds, au chiffre près.
2. **La carte**, en quatre morceaux. Ce n'est pas une règle posée sur la carte : les méandres de la Loire sont suivis de bout en bout, puis le Bernand, la
   Turdine et le ruisseau de Charbonnières. Les passages les plus plats sont le plateau (km 31 à 37,7) et les coteaux de Lentilly (km 77 à 82).
   **Lieux manqués à moins de 5 km** : aucun grand monument. Ce qui aurait pu servir, sans obligation :
   - le point de vue du Pêt de l'Âne (km 19,9, à 431 m) et la Muraille de Porphyre (km 10, à 331 m), dans les gorges ;
   - le château de Joux (km 52,6, à 322 m) et le château d'Avauges (km 66, à 291 m), tous deux au bord de la ligne ;
   - le col du Pin Bouchain (2,3 km), le mont Boussuivre et la tour Matagrin (4,3 km), dans la montagne sans fil. Mais la longueur est déjà à 1,57 pour 1,6 au plus.
3. **Dix lieux tirés au hasard** : église de Saint-Maurice-sur-Loire, pont de Pinay, château de Saint-Marcel-de-Félines, château de la Tourette, église de
   Lentilly, pont d'Alaï, église de Francheville, Plat de l'Air, Beaunant, pont Bonaparte. Clé, nature et place concordent avec l'IGN et la carte. Les trois
   églises n'ont pas de nom dans l'IGN : le nom donné est celui de la commune, et la feuille de route prévient. Rien d'inventé dans ce qu'on en dit.
4. **Le vol**, relu tous les 5 m contre les carreaux : aucun trou de relief, aucun arbre au-dessus du vol à moins de 8 m de la ligne, aucun toit
   touché. Jamais moins de 5,5 m au-dessus du sol ou de l'eau, 29 m en médiane, 15 m pour 100 m de pente au plus. La marche du km 6,4 est le barrage.
   **Les images** : dix-huit du traceur, et cinq nouvelles aux km 34, 44, 63,2, 95,6 et 101,9. Aucun trou, aucune abeille dans les arbres, aucune erreur de console.
5. **Le budget**, relancé au pas de 100 m du km 92,9 au km 102,9 (la pire vue en triangles), puis du km 50 au km 51,5 (la pire en appels) : 376 742 triangles
   au km 98,7 et 129 appels au km 50,7, exactement ceux du rapport. **Aucune vue au-dessus** de 450 000 et 150.
6. **Les fichiers** : le diff n'ajoute que `docs/reseau/roanne-lyon/`, `referentiel/lignes/roanne-lyon/`, 318 carreaux et 35 carrés lointains. Rien de modifié,
   rien dans `ALLOWED`, `noeuds.json` inchangé, aucun carreau de la liste ne manque. Aucun chemin personnel ni nom de personne vivante trouvé. Les sources sont dites, avec leurs
   dates, toutes dans les bornes des crédits.
7. **Les nœuds** : `raccords.py` donne 45° à Lyon, comme le rapport. À Roanne, aucune route n'arrive encore.

## Ce qui n'est pas vérifié

- L'arrivée, du km 102 au km 102,9 : l'outil de capture ne part pas plus loin que le km 101,9. Seuls les chiffres du vol y sont contrôlés.
- Le budget des autres kilomètres : pris dans le journal du traceur, pas recompté.
- `node outils/check.mjs` n'a pas été relancé.
- La route n'a pas été volée en continu, ni sur un téléphone.
- L'effet du décalage du km 12 est lu dans les données de hauteur ; la ligne n'a pas été refaite.

**À corriger.**

# Seconde relecture

**Verdict : approuvée.** Le défaut important est corrigé, le nœud de Lyon aussi, et aucun passage refait n'a de défaut nouveau qui bloque. Seul ce qui a bougé a été revu.

## Ce qui a bougé

Comparée à l'ancienne, la ligne s'écarte de plus de 10 m en deux endroits seulement : du km 11,9 au km 12,3 (43 m au plus, au km 12,1) et du km 102,3 au km 102,9
(154 m au plus, au km 102,7). Ailleurs, l'écart ne dépasse pas 8 m.

| Défaut de la première relecture | Mesure sur la route actuelle | État |
|---|---|---|
| Important 1 : le vol montait de 34 m au km 12 | Vol de 318,1 à 320,1 m du km 11,6 au km 12,3, et 325,4 m au plus jusqu'au km 13,5 ; l'eau est à 312 m. Les deux faux arbres de 37,5 m sont à 125 et 129 m de la ligne | **Corrigé** |
| Mineur 1 : 45° au nœud de Lyon | `raccords.py` : arrivée à 173°, départ de `lyon-valensole` à 170°, soit **2°**. Le vol finit à 199,4 m, l'autre ligne part de 198,7 m | **Corrigé** |
| Mineurs 2 à 7 | Inchangés, tous dits dans le rapport avec leur mesure | Restent mineurs |

## Les défauts

### Critique

Aucun.

### Important

Aucun.

### Mineur

1. **Km 102,2 à 102,8 : le survol de Lyon reste haut**, 124 m au plus au km 102,3 (le rapport dit 123 m). La colline tombe de 100 m en 200 m, et la fabrique limite la
   pente du vol à 15 m pour 100 m. À juger en volant.
2. **Km 100,4 : l'abeille n'a que 10,5 m de marge sur un grand bâtiment** de 126 m de long, posé sur une pente, si le jeu le pose au plus bas de son sol ; 2,4 m
   s'il le pose au sol sous la ligne. Ce n'est pas un choc, et le passage n'a pas été refait. Le « jamais à moins de 5,5 m d'un toit » du rapport vaut pour la
   hauteur mesurée par le LiDAR, pas pour le toit dessiné. À regarder en volant.
3. **Les gares et les villages** : il n'y a pas de `villages.json`, et le rapport n'en parle pas, alors que `outils/villages.mjs` est maintenant dans l'arbre. Le cahier
   (section 7) confie cette reprise à un seul traceur, pour les routes déjà fabriquées : ce n'est pas un défaut du tracé, mais il reste à les poser.
4. **Restent de la première relecture**, sans changement : l'aqueduc romain invisible (km 95 et 96,4), le presque demi-tour (km 94,7 à 95,3, 122° en 600 m), l'A89 à moins
   de 200 m (km 39,4 à 43,5), les 27 faux arbres sur le pont du km 26,8, les défauts du moteur.

## Ce qui a été vérifié

1. **Le vol**, relu tous les 5 m sur toute la route contre les carreaux. Aucun trou du relief, 5,5 m au moins au-dessus du sol ou de l'eau, 29 m en médiane, 15 m
   pour 100 m de pente au plus. Une seule marche du sol, au km 6,5 : le barrage. Aucun arbre à moins de 8 m de la ligne ne monte à moins de 4,8 m du vol (km 36,8).
   Le vol dépasse 60 m sur 3,45 km : le rapport dit 3,5.
2. **La carte** des deux passages refaits. Au km 12, la ligne reste au milieu du lac. À Lyon, elle passe sur la cathédrale Saint-Jean, franchit la Saône en amont du
   pont Bonaparte, puis tourne vers Bellecour sans virage de plus de 23° en 100 m. Aucun grand lieu manqué : à côté de la nouvelle
   ligne, l'IGN ne nomme en plus que des lieux secondaires, dont la passerelle Pierre Truche, sur la Saône, et le musée des Hospices civils, près de Bellecour.
3. **`make.py trace`**, relancé : aucun reproche, et tous les nombres du rapport (103,0 km, 1,57 fois le vol d'oiseau, 1 800 m de droite, 77 % de fils, 3,5 % de ville,
   42 lieux en 38 endroits, 8,3 km au plus sans lieu). La feuille de route donne les mêmes 42 lieux. Les deux bouts sont les nœuds, au chiffre près.
4. **Le budget**, relancé au pas de 100 m du km 91 au km 103 et du km 11,5 au km 12,6 : aucune vue au-dessus de 450 000 triangles ou de 150 appels. Le pire,
   379 357 triangles au km 91,9, est celui du rapport. Le moteur n'a pas changé depuis la mesure du traceur, dont le journal donne aussi les 129 appels du km 50,7.
5. **Les images** : `km-012`, `km-092`, `km-102`, `carte` et `controle` sont celles de la ligne actuelle (103,0 km affichés, plus de pic au km 12). Deux
   captures du traceur, hors du dépôt, aux km 12,1 et 101,9, ne montrent ni trou, ni arbre ni toit traversé.
6. **Les fichiers** : `origin/dev` est contenu dans la branche ; 372 fichiers, tous ajoutés, aucun modifié : `docs/reseau/roanne-lyon/`,
   `referentiel/lignes/roanne-lyon/`, 318 carreaux et 35 carrés lointains. Rien d'interdit par la section 7. Les 330 carreaux et 78 carrés de la liste sont là ; 25,5 Mo ajoutés,
   comme dans le rapport. Aucun chemin personnel trouvé.
7. **Le contrôle complet** : le journal de `node outils/check.mjs` du traceur, postérieur au dernier commit de la route, dit « all good ».

## Ce qui n'est pas vérifié

- L'image des 700 derniers mètres, de la Saône à Bellecour, et le passage à `lyon-valensole` : seuls les chiffres du vol et la carte y sont contrôlés.
- Le budget des autres kilomètres : pris dans le journal du traceur.
- `node outils/check.mjs` n'a pas été relancé.
- La route n'a pas été volée en continu, ni sur un téléphone.
- À Roanne, aucune route n'arrive encore : l'angle au départ (212°) n'est comparé à rien.

**Approuvée.**

# Relecture des gares

**Verdict : à corriger.** Les cinq gares, leurs sortes et leurs noms peuvent rester comme ils sont. Deux affirmations sont fausses, dans la feuille de route et dans le rapport : elles se
corrigent sans toucher à `villages.json` ni à `sites.json`. Seuls les villages ont été relus ici.

## Les défauts

### Important

1. **À Roanne, l'auberge est au-dessus du pont du Coteau, et les documents disent le contraire.** La feuille de route écrit qu'un village est « à côté du monument qu'il annonce, jamais
   au-dessus » ; le rapport, qu'il y a « 9 à 11 m de vide au-dessous ». Sur la photo aérienne de l'IGN, l'auberge tombe sur le tablier ; les trois maisons sont juste en amont, sur l'eau.
   Dans les carreaux, les faux arbres du tablier montent à 277,6 m et le plancher de l'auberge est à 278,7 m : **1,1 m** les sépare. Les 10,57 m de `sites.json` vont jusqu'à l'eau.
   Le premier point est un nœud, il ne bouge pas, et l'air est la seule sorte qui tienne (mineur 1) : c'est le texte qui doit dire cette exception, avec sa mesure.
2. **Le viaduc de Pont Marteau, qui donne son nom à Viaduc-des-Essaims, n'est pas celui de l'autoroute.** La feuille de route le décrit ainsi, au km 41,9 : « L'autoroute au-dessus du
   vallon du Bernand ». D'après la BD TOPO et la photo aérienne, c'est un viaduc étroit, en travers du vallon, qui porte une petite voie et passe **par-dessus** l'A89. La ligne le
   franchit au km 41,85, 6,4 m au-dessus de son tablier (537,1 m contre 530,7 m), 170 m après la gare. Le nom reste juste. À reprendre : la ligne du km 41,9, et « avec deux viaducs »
   (tronçon du km 37,7 au km 43,1), qui compte celui-ci pour l'autoroute.

### Mineur

1. **Deux sortes s'écartent de la proposition de l'outil**, une seule est permise par route. C'est dit et expliqué, et la mesure a été refaite : à Roanne, la vue au repos est
   7,64 m sous les faux arbres avec la barge, 6,04 m avec les pilotis ; dans l'air, elle passe 1,71 m au-dessus. Le plafond d'un seul village en l'air écarte ensuite l'air à
   Saint-Priest-la-Roche. À l'agent principal de l'accepter ; cette relecture le conseille.
2. **Futaie-de-Propolis est posée dans La Tour-de-Salvagny**, pas dans Marcy-l'Étoile, la commune citée. La règle est tenue (la ligne touche Marcy-l'Étoile 85 m plus loin). À dire dans
   le rapport, qui le laissait non vérifié.
3. **Futaie-de-Propolis est à côté d'une voie ferrée** : 7 m entre la voie et le milieu du plancher le plus proche, et un grand bâtiment tout près. Aucun plancher n'est posé dessus.
   La feuille de route ne parle que des arbres.
4. À Futaie-de-Propolis, la maison 1 a 9,9 m de vide au-dessous ; les autres, 0,3 m. L'outil l'admet ; à regarder dans le jeu.
5. `--image` ne dessine pas les faux arbres posés sur l'eau : la vue de Roanne montre une Loire vide. C'est un défaut de l'outil, pas de cette route.

## Ce qui a été vérifié

1. **Le contrôle** : `--controle` répond « 5 villages, every check holds », code 0. `outils/villages.test.mjs` : 25 tests sur 25.
2. **Les communes**, par la position de chaque auberge dans la BD TOPO : Roanne, Saint-Priest-la-Roche, Sainte-Colombe-sur-Gand et Vindry-sur-Turdine sont justes ; pour la cinquième, voir le mineur 2.
3. **Les lieux**, sur la photo aérienne : le château de la Roche est environ 230 m après sa gare, l'église de Pontcharra avant la sienne, le château de Lacroix-Laval à 170 m environ de la sienne.
4. **Les noms** : aucun doublon avec les `villages.json` des autres routes présentes sur la machine. Port-Nectar et Traboule-Miel sont ceux fixés pour les nœuds. Aucun nom de personne ni de
   marque. Chacun raconte un trait du lieu : le port, les gorges, le viaduc, la tour, les grands arbres. Le géocodeur de l'IGN ne trouve aucun lieu portant l'un de ces cinq noms.
5. **Les sortes** : air, pilotis, clairière, toits, canopée, puis la clairière de `lyon-valensole` : aucune ne se suit. Aucune route faite n'arrive à Roanne.
6. **La répartition** : deux en bas, deux entre deux, un en l'air, cinq sortes. Tout est dans la fourchette : aucune phrase « Écart … : » n'est due.
7. **Les cinq vues `--image`**, regardées une à une. La Roche : sept maisons sur l'eau, loin des rives. Pont Marteau : sol dégagé ; les maisons 5 et 7 frôlent un petit arbre. Pontcharra : tout est sur
   les toits, la maison 7 déborde un peu sur un arbre de la berge. Lacroix-Laval : tout est sur les arbres. Aucun plancher n'est dans un toit, un arbre ou l'eau.

## Ce qui n'est pas vérifié

- Les villages n'ont pas été vus dans le jeu : ni l'auberge de Roanne au ras des faux arbres, ni la vue au repos.
- La hauteur réelle du tablier du pont du Coteau : la BD TOPO ne la donne pas. Seuls les faux arbres ont été mesurés.
- La tour de Pontcharra n'a pas été cherchée sur la photo.
- L'unicité des noms avec les routes dont le `villages.json` n'existe pas encore.
- `node outils/check.mjs` n'a pas été relancé.

**À corriger.**
