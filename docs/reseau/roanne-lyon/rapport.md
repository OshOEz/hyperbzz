# Rapport de `roanne-lyon`

La route est faite : ligne, 330 carreaux, 78 carrés lointains, documents. `make.py trace` ne reproche rien et aucune vue ne dépasse le budget du moteur.
Elle a été relue (`relecture.md`), corrigée, puis refaite. Un point reste à juger : **l'aqueduc romain, la moitié de l'idée de l'arrivée, ne se voit pas dans le jeu**.

L'idée : changer de mer. On remonte la Loire par ses gorges, on passe la montagne, puis on descend avec la Turdine et l'on entre dans Lyon par le chemin
de l'eau romaine, de Beaunant à Fourvière.

## Ce que la relecture a changé

| Défaut relevé | Réponse |
|---|---|
| Km 12 : le vol montait de 34 m pour rien sur le lac de Villerest | **Corrigé.** La ligne passe 45 m au plus vers l'ouest, du km 11,8 au km 12,3 ; le vol y reste entre 319 et 320 m, soit 7 à 8 m au-dessus de l'eau |
| Lyon : 45° au nœud | **Corrigé : 2°.** Le dernier kilomètre passe au-dessus de la cathédrale Saint-Jean, franchit la Saône en amont du pont Bonaparte, traverse le quartier des Célestins et arrive place Bellecour par le nord |
| L'aqueduc romain ne se voit pas | Reste, hors de la route |
| Km 95 : presque un demi-tour | Reste, dit plus bas |
| L'A89 sur 4 km | Reste, dit plus bas et dans la feuille de route |
| Km 26,8 : un vrai pont et ses faux arbres | Reste, dit plus bas |
| Plus de 60 m au-dessus du sol par endroits | Reste, dit plus bas |
| Défauts du moteur | Restent, hors de la route |

Le château d'Avauges (km 66), cité par la relecture, est devenu un lieu de la route.

## Les mesures du contrôle (`make.py trace`)

| Mesure | Valeur | Limite |
|---|---|---|
| Longueur | 103,0 km, 1,57 fois le vol d'oiseau | 1,15 à 1,6 |
| Plus long passage tout droit | 1 800 m | 2 000 m |
| Part qui suit un fil | 77 % | 60 % au moins |
| Traversées de ville | 3,6 km, soit 3,5 % : Lyon, km 99 à 102,6 | 20 % |
| Lieux remarquables | 42, en 38 endroits : un tous les 2,7 km | un tous les 15 km |
| Plus long passage sans lieu | 8,3 km | 30 km |

La longueur est près de sa limite. Les fils : la Loire 31 %, la Turdine 25 %, le ruisseau de Charbonnières 12 %, le ruisseau de Bernand 6 %.

La route couvre un seul tronçon de `reseau.json`, Roanne → Lyon : du km 0 au km 103. Tarare n'y est pas une étape, elle n'est donc pas un point nommé de
`trace.json`. Elle coupe la route ainsi : **Roanne → Tarare, km 0 à 57,9 ; Tarare → Lyon, km 57,9 à 103** (45 km).

**Le nœud de Lyon** (`raccords.py`, caps à 100 m) : cette route arrive au cap 173°, `lyon-valensole` repart au cap 170°. **2° d'écart : la règle, moins de 30°,
est tenue.** Le vol finit à 199,4 m et l'autre ligne commence à 198,7 m. À Roanne, aucune route n'arrive encore : le cap de départ, 212°, n'est comparé à rien.

**Les virages.** Le plus fort est presque un demi-tour, du km 94,7 au km 95,3, devant le Plat de l'Air : du cap 201° au cap 79°, soit 122° en 600 m, dont 54° sur
les seuls 100 m qui suivent le km 94,9. C'est le prix du détour par l'aqueduc, dont on ne voit rien dans le jeu. Défaut mineur, à juger en volant. Le second, 42° en 100 m, est au km 71,2.

**L'autoroute A89.** Du km 39,4 au km 43,5, quatre kilomètres de suite, la ligne en est à moins de 200 m : elle prend le même vallon que le ruisseau de Bernand.
Elle revient aux km 60 à 60,5, 61 à 61,5 et 64,4 à 65,7, dans la vallée de la Turdine : 6 à 7 km en tout sur la route. Défaut mineur : la vallée et l'autoroute vont ensemble.

## Le profil du vol

Regardé sur `controle.jpg`, puis relu tous les 10 m contre le relief et le couvert. Le vol va de 199 à 838 m, avec 1 605 m de montée en tout. Sa pente ne dépasse
jamais 15 m pour 100 m, la limite de la fabrique. Sur la ligne, il ne passe jamais à moins de 5,5 m du sol, de l'eau, d'un arbre ou d'un toit.

- **Plus de pic au km 12**, et rien d'anormal sur le dernier kilomètre : une seule descente, régulière, de Fourvière à la place Bellecour.
- **Une marche au km 6,4** : le barrage de Villerest. Le lac est 42 m au-dessus de la Loire d'aval. Elle est vraie.
- **Une bosse au km 26,8**, de 20 m environ : la ligne passe par-dessus un vrai pont, dont la route est à 22 m au-dessus du lac.
- **La montagne, km 47,3 à 51,1** : montée puis descente à la pente limite, de 664 à 838 m, puis à 618 m. Le vol franchit la ligne de partage des eaux (km 48,7) à 838 m, son plus haut.

**Les hauteurs au-dessus du sol.** La médiane est de 29 m. Le vol dépasse 60 m sur 3,5 km en tout, parce que le terrain est plus raide que la pente permise :

| Km | Où | Au plus |
|---|---|---|
| 6,3 à 6,5 | Au-dessus du barrage de Villerest | 72 m |
| 43 à 43,1 et 45,4 à 45,5 | Deux vallons, avant et après Sainte-Colombe-sur-Gand | 71 et 76 m |
| 47,5 à 49 | La montée vers la ligne de partage des eaux | 84 m, au km 47,8 |
| 49,8 à 50,9 | La descente vers la Turdine | 89 m, au km 50,4 |
| 102,2 à 102,8 | De Fourvière à la Saône | **123 m, au km 102,3** ; 100 m au-dessus de la cathédrale Saint-Jean |

Aucune grue ni antenne reconnue.

## Ce qui est fabriqué

| | |
|---|---|
| Ligne | 1 032 points ; 155 communes, 104 reliefs, 149 bâtiments, 18 eaux |
| Emplacements d'objets | 364 (58 berges, 38 toits, 268 arbres), au moins 101 demandés |
| Carreaux | 330 : 318 faits, 12 partagés avec `lyon-valensole` |
| Carrés lointains | 78 : 35 faits, 43 partagés avec `lyon-valensole` |
| Poids ajouté | 25,5 Mo (25,1 de carreaux, 0,4 de lointain), soit **0,25 Mo par km** |
| Carreau le plus lourd | `842_6520`, à Lyon : 244 Ko |

- Les deux passages refaits n'ont demandé **aucun carreau de plus** et n'en ont rendu aucun inutile : la même liste, les mêmes fichiers.
- **LiDAR HD vide** sur trois carreaux du lac de Villerest, comblé par le MNS corrélé : km 12,2 à 13 et 18,7 à 19,9. La bande de 20 m sous la ligne n'y touche plus.
  Aucun trou du relief, aucun arbre inconnu annoncé. Les 12 carreaux de `dev` n'ont pas été regardés, faute de fichier brut.
- **Le plus grand écart sans emplacement d'objet est de 3 210 m, à partir du km 9,5**. Le second, de 2 171 m, commence au km 6,5. Les deux sont sur le lac : la ligne
  suit son milieu, trop loin des arbres et des berges. Elle n'a pas été déplacée pour cela.

## Le budget du moteur

Mesuré à nouveau sur la ligne refaite, avec le moteur de `dev` du 2026-12-28, par `budget-ligne.mjs` au pas de 100 m : 1 031 lieux, sur cinq tailles d'écran, puis
250 lieux pendant qu'un niveau de détail en remplace un autre. **0 vue au-dessus** de 450 000 triangles ou de 150 appels.

| Pire vue | Valeur | Où |
|---|---|---|
| Triangles | 379 357 | km 91,9, carreau `837_6518`, ordinateur et téléphone couché : le vallon boisé après le pont d'Alaï |
| Appels de dessin | 129 | km 50,7, carreau `804_6533`, ordinateur et téléphone couché : la descente vers la Turdine |

La relecture avait trouvé 376 742 triangles au km 98,7 : le moteur a changé depuis.

## Ce qui se voit dans le jeu

Six images ont été prises sur la ligne refaite et regardées ; trois sont ici, avec quatre du premier passage, là où ni la ligne ni les carreaux n'ont changé. Aucun trou dans le
relief, aucune abeille dans un arbre ou un toit, aucune erreur de console.

| Image | Prise | Ce qu'on voit |
|---|---|---|
| `km-006.jpg` (km 6,3) | avant | Le barrage de Villerest, au bout de la vallée, et le lac derrière |
| `km-012.jpg` (km 11,6) | après | Le lac, volé bas ; à droite, les deux faux arbres de 37,5 m, debout dans l'eau |
| `km-025.jpg` (km 24,7) | avant | Le château de la Roche au bord du lac, avec l'eau qui remonte autour de lui |
| `km-053.jpg` (km 53,2) | avant | La haute vallée de la Turdine et la retenue de Joux |
| `km-058.jpg` (km 57,8) | avant | Tarare, serrée dans sa vallée |
| `km-092.jpg` (km 91,9) | après | L'endroit le plus lourd : le bois du vallon et les premiers immeubles de l'ouest lyonnais |
| `km-102.jpg` (départ km 102, prise vers le km 102,3) | après | La Saône, vue de haut, avec la Presqu'île derrière |

Il y a sept images au lieu de six : le passage refait du lac méritait la sienne (choix de l'agent). L'outil ne part pas plus loin que le km 102.

Les défauts, tous hors de ce qu'une route a le droit de modifier :

1. **L'aqueduc romain ne se voit pas** (km 95 et 96,4). Les carreaux ne contiennent que des bâtiments, de l'eau, des champs, des bois, des haies, des routes et des
   arbres ; l'IGN donne ces vestiges comme une zone d'intérêt. Au Plat de l'Air on voit un pré, à Beaunant des immeubles et l'Yzeron.
2. **Des arbres dans l'eau.** 4 480 arbres isolés sur 321 765 (1,4 %) sont dans une surface d'eau de la BD TOPO, dont 4 173 dans une eau permanente. Trois se
   voient en plein milieu de la Loire au km 0,5, à Roanne, là où il y en a le plus (230 dans `782_6547`) ; d'autres au pont de Presle et sur la Saône, à Lyon.
   Deux faux arbres de 37,5 m sont près du km 12, dans `779_6541`, à 125 m environ de la ligne : l'image les montre bien.
3. **Une rangée d'arbres à la place d'un pont, au km 26,8** : le LiDAR a pris le tablier pour de la végétation. La relecture comptait neuf faux arbres ; un nouveau comptage, sur toute la
   largeur du lac, en trouve **27**, de 21,5 à 22,5 m, tous dans l'eau du carreau `786_6531`. Ils barrent le lac comme une haie, et la ligne passe juste au-dessus,
   5,5 m plus haut. C'est le défaut le plus visible de la route après l'aqueduc.
4. **Les ponts plongent dans l'eau** : le pont de Presle (km 16,6), celui du km 26,8 et une passerelle de la Saône (km 102,5). La route est posée sur le relief, sans tablier.
5. **L'eau remonte sur les bords et autour du château de la Roche** (km 24,7) : le moteur pose l'eau sur le relief, qui monte à la rive. La même chose, en
   plus fort, au pied du barrage.
6. **Des rubans clairs sur l'eau** de la Loire, du lac, de la retenue de Joux et de la Saône : l'axe du cours d'eau, dessiné à la même hauteur que la surface.
   `gap-sisteron`, `saint-etienne-vienne` et `sisteron-valensole` signalent le même défaut.
7. **Les monuments de Lyon sont dessinés comme des immeubles à fenêtres** : la basilique de Fourvière n'est qu'un grand bâtiment à tours.

## Choix de l'agent

- Tout le tracé, et d'abord le détour par les gorges de la Loire et par le sud-ouest de Lyon, au lieu de la voie directe.
- Le départ vers l'amont : l'aval de la Loire est laissé à `moulins-roanne`.
- L'entrée dans Lyon par la colline et l'aqueduc, pas par la Saône : elle est laissée à `chalon-lyon`.
- L'arrivée par la cathédrale et les Célestins, pour finir dans le cap de `lyon-valensole`.
- Roanne et Tarare ne sont pas déclarées en traversée de ville : un fil les traverse.
- Aucun carreau n'a été corrigé à la main pour cacher les défauts ci-dessus.

Aucune droite n'a eu besoin d'une ligne dans `ALLOWED`.

## Les gares

Cinq villages d'abeilles et l'arrivée à Lyon, dans `villages.json` ; leurs places, calculées, dans `sites.json`. Le tableau est dans
`referentiel/lignes/roanne-lyon/feuille-de-route.md`. `node outils/villages.mjs roanne-lyon --controle` : « 5 villages, every check holds ».

- **Répartition** : deux en bas (40 %), deux entre deux (40 %), un en l'air (20 %), cinq sortes différentes. La règle est tenue. Avec cette route, le réseau est à 41 % en bas, 45 % entre deux, 14 % en l'air.
- **Deux sortes s'écartent de ce que l'outil propose**, au lieu d'une permise par le cahier. À Roanne, la barge et les pilotis sont refusés par
  `outils/villages.test.mjs` (« roanne, turned by 0°, from 6 m: -7.64 m ») : la vue au repos tombe dans les faux arbres de 9,5 m que la fabrique a lus sur le
  tablier du pont du Coteau. La gare d'un nœud et les carreaux ne bougent pas : il ne reste que l'air. Un seul village en l'air étant permis,
  Saint-Priest-la-Roche passe de l'air aux pilotis. Le filtre des arbres sur les ponts permettrait de revenir à la barge et à l'air.
- **Écarts** : de 16,3 à 24,7 km. Le contrôle n'a donné aucune note, pas même à la première gare. Le tracé n'a pas changé.
- **Ce qui n'a pas tenu** : au km 86,84, l'outil préférait la pente aux arbres et la canopée n'offrait que huit places ; la gare est au km 86,7, où il y en a
  seize. L'Arbresle (km 75,2) est écartée : la gare suivante aurait dû être au km 90,2 au moins, à moins de 15 km de Lyon. Tarare l'est aussi, au profit de Pontcharra.
- **Les cinq vues de dessus ont été regardées** : aucun plancher n'a l'air mal posé. Une remarque : à Lacroix-Laval, une
  maison est sous le tube, 23 m plus bas. À Roanne, le village en l'air n'a que trois maisons, comme ceux de `lyon-valensole`, et 9 à 11 m de vide jusqu'à l'eau.
  Son auberge est au-dessus du tablier du pont du Coteau : 1,1 m seulement la sépare des faux arbres du pont (278,7 m contre 277,6 m). À Lacroix-Laval, une
  maison a 9,9 m de vide au-dessous, les autres 0,3 m, et une voie ferrée passe à 7 m.
- **L'outil laisse passer un défaut** : quand la vue au repos est bouchée au départ (`"turn":[0,0]` dans `sites.json`), `--controle` reste vert ; seul le
  test le voit. À corriger dans l'outil, pas dans cette route.
- **Pour les routes voisines** : une route qui arrive à Roanne ne doit pas finir par un village en l'air, puisque Port-Nectar en est un.
- **Pas vérifié** : les villages n'ont pas été vus dans le jeu. La relecture a contrôlé les communes : Futaie-de-Propolis est dans La
  Tour-de-Salvagny, et non dans Marcy-l'Étoile, ce qui est corrigé. Elle n'a trouvé aucun lieu réel du même nom au géocodeur de l'IGN.
- **Sorte neuve proposée** : aucune.

## Doutes

- **L'idée de l'eau romaine** repose sur un ouvrage que le jeu ne montre pas. Elle ne tiendra dans le jeu que si l'aqueduc est un jour dessiné.
- **Le presque demi-tour du km 95** : il ne se justifie dans le jeu que par ce même aqueduc.
- **Du km 30,9 au km 37,7, puis du km 43,1 au km 50,6**, aucun fil : un plateau et une montagne. L'IGN n'a pas de ligne pour les crêtes.
- **Le survol de Lyon à plus de 100 m** : belle vue sur la ville, mais la cathédrale défile loin en dessous. À juger en volant.

## Ce qui n'est pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone. Entre les images, seuls les chiffres ont été contrôlés.
- Les derniers 700 m, de la Saône à la place Bellecour, n'ont pas été vus, ni le passage à la ligne suivante : la dernière image est prise vers le km 102,3.
- L'identité des édifices que l'IGN laisse sans nom ; le nom donné ici vient de la commune ou de l'endroit.
- Les images sont de jour, sans nuit ni pluie, prises sur une machine chargée : leurs temps d'image ne disent rien d'un téléphone.
- Les quatre images du premier passage datent d'avant la dernière reprise de `dev`, qui a changé le moteur.
- Aucune photo aérienne n'a été comparée au jeu.

## À reporter dans les fichiers communs

- `referentiel/SOURCES.md` : le paragraphe `roanne-lyon/`, depuis `referentiel/lignes/roanne-lyon/sources.md` ; les totaux de `carreaux/` et `lointain/`
  (+ 318 et + 35, moins ce que les routes voisines auront déjà apporté).
- `referentiel/SOURCES.md`, pour `villages.json` et `sites.json` : « villages inventés pour Hyperbzz ; places calculées depuis les carreaux par
  `outils/villages.mjs` ».
- `referentiel/reseau.json` : Roanne → Lyon, à passer à l'état fait ; 103 km tracés pour 69,3 inscrits.
- `docs/passation.md` : l'état de la route et l'aqueduc qui ne se voit pas.
- Les traductions : les noms des lieux, si le jeu les affiche.
- `chalon-lyon` arrive au même nœud de Lyon : les carreaux communs aux deux branches seront à comparer.
