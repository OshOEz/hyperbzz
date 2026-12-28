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
