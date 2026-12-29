# Rapport de `carcassonne-narbonne`

**La route est prête, et aucune vue ne dépasse le budget.** Tracé, ligne, 252 carreaux, 68 carrés lointains et documents sont faits. `make.py trace` ne
reproche rien. Un mineur à noter : 33° entre l'arrivée de `toulouse-carcassonne` et ce départ.

L'idée : aller d'une abbaye à l'autre par la montagne, de la Cité à Narbonne par l'Alaric, Lagrasse et Fontfroide.

## Les mesures du contrôle (`make.py trace`)

| Mesure | Valeur | Limite |
|---|---|---|
| Longueur | 81,9 km, 1,56 fois le vol d'oiseau | 1,15 à 1,6 |
| Plus long passage tout droit | 1 600 m | 2 000 m |
| Part qui suit un fil | 69 % (67 % avec les villes) | 60 % au moins |
| Traversées de ville | 5,4 km, 6,6 % : Carcassonne (km 0 à 3), Narbonne (km 79,4 à 81,9) | 20 % |
| Lieux remarquables | 36, en 30 endroits : un tous les 2,7 km | un tous les 15 km |
| Plus long passage sans lieu | 8,6 km, de l'église de Pradelles-en-Val (km 25,7) au pont du Diable (km 34,3) | 30 km |

Les fils : l'Aude 15 %, le ruisseau de la Bretonne 12 %, l'Orbieu et le ruisseau du Veyret 10 % chacun, le ruisseau de Domneuve et le Sou 7 % chacun, le
ruisseau de Fontfroide 6 %, le ruisseau de la Jasse 3 %.

La route couvre un seul tronçon de `reseau.json` :

| Tronçon | De | À | Longueur |
|---|---|---|---|
| Carcassonne → Narbonne | km 0 | km 81,9 | 81,9 km |

## Les nœuds

La règle : moins de 30° entre le cap d'arrivée d'une route et celui dont repart la suivante, 60° au plus, caps mesurés sur 100 m (`raccords.py`).

| Nœud | Arrivée | Départ | Écart | |
|---|---|---|---|---|
| `carcassonne` | `toulouse-carcassonne`, 121° | cette route, 155° | **33°** | Mineur, à noter : 3° de trop, loin des 60° |
| `narbonne` | cette route, 259° | `narbonne-montpellier`, 268° | 9° | Tenu |

Les deux routes voisines ne sont pas encore dans `dev` : si leur tracé change, l'écart est à remesurer.

## Le profil du vol

Regardé sur `controle.jpg` et relu tous les 10 m sur le relief et le LiDAR. Le vol va de 24 à 312 m, 1 349 m de montée en tout.

- **Aucun pic parasite.** Ce qui dépasse du sol, sous la ligne, ne fait nulle part plus de 35 m : des arbres, au bord de l'Aude (km 4,8). Les pointes étroites
  de l'image sont de vraies crêtes du relief : le défilé de l'Alaric (km 17,3), les deux croupes des km 27,5 et 28,8, la rive du Sou et les crêtes de Lagrasse (km 35,5 à
  42,3), la Pinède (km 55,6), la sortie de Fontfroide (km 67,9), la crête d'Aussières (km 71,6).
- **Aucune marche** : la pente du vol ne dépasse jamais 15 m pour 100 m, la limite de la fabrique.
- **Aucune plongée dans le décor** : le vol reste partout à 5,5 m au moins au-dessus de ce que la fabrique a relevé. Le plus juste est sur la crête du km 71,6.
- **Des passages hauts**, là où le sol monte ou descend plus vite que cette pente. La hauteur médiane au-dessus du sol, des arbres et des toits est de 15 m ; elle
  monte à 103 m au km 37,9, avant la crête de Lagrasse, 89 m aux km 36,3 et 71,9, 85 m au km 39,1, à l'approche de Lagrasse.

## Ce qui est fabriqué

| | |
|---|---|
| Ligne | 820 points ; 40 communes, 82 reliefs, 155 bâtiments, 20 eaux |
| Emplacements d'objets | 276 (46 berges, 31 toits, 199 arbres), au moins 101 demandés |
| Carreaux | 252, tous faits, aucun partagé avec `dev` |
| Carrés lointains | 68, tous faits, aucun partagé |
| Poids ajouté | 19,9 Mo (19,1 de carreaux, 0,8 de lointain), soit **0,24 Mo par km** |
| Carreau le plus lourd | `700_6231`, au centre de Narbonne : 277 Ko |
| Durées | ligne : 20 s, les données étant déjà là. Carreaux : pas de durée sûre, la fabrication a été coupée par des pannes passagères de l'IGN (une attente trop longue, une erreur 400), puis relancée |

- **Le plus grand écart sans emplacement d'objet est de 1 630 m, à partir du km 40,6**, dans les bois avant le Pas de l'Abeille : ni toit ni berge, et les arbres
  d'un bois ne sont pas listés un par un.
- **Le LiDAR HD ne manque nulle part**, le relief non plus, et aucun carreau n'est retouché à la main. Le détail est dans `sources.md`.
- **Carreaux que les routes voisines feront aussi**, autour de Narbonne, au 2026-12-28 : 9 avec `perpignan-narbonne`, 11 avec `narbonne-montpellier`. Autour de
  Carcassonne, `toulouse-carcassonne` n'avait encore aucun carreau en commun.

## Le budget du moteur

Mesuré par `budget-ligne.mjs` au pas de 100 m, après la reprise de `dev` : 819 lieux sur cinq tailles d'écran, puis 197 lieux pendant qu'un niveau de détail en
remplace un autre. **0 vue au-dessus.**

| Pire vue | Valeur | Où |
|---|---|---|
| Triangles | 389 131, pour 450 000 | km 34,8, carreau `664_6221`, ordinateur 1280 × 800 et téléphone couché 844 × 390 : les bois du Sou |
| Appels de dessin | 136, pour 150 | km 38,9, carreau `668_6221`, ordinateur 1280 × 800 : Lagrasse |

## Ce qui se voit dans le jeu

Dix images prises, toutes regardées ; six sont ici. Aucun trou dans le relief, aucun bâtiment flottant, aucune erreur de console.

| Image | Ce qu'on voit |
|---|---|
| `km-000.jpg` (km 0,4) | L'arrivée sur la Cité : ses tours, ses toits, la campagne derrière |
| `km-035.jpg` (km 34,8) | L'endroit le plus lourd en triangles : la vallée boisée du Sou |
| `km-039.jpg` (km 38,9) | L'endroit le plus lourd en appels de dessin : l'abbaye de Lagrasse en bas, l'Orbieu, le bourg |
| `km-042.jpg` (km 42) | Le Pas de l'Abeille : la crête boisée, et la plaine de l'Orbieu qui s'ouvre à gauche |
| `km-067.jpg` (km 66,6) | L'abbaye de Fontfroide au fond de son vallon |
| `km-081.jpg` (km 80,8) | Narbonne, juste avant la Robine |

Les autres : le retour sur l'Aude au pont de l'Avenir (km 1,8), Trèbes (km 12), l'Orbieu avant Fabrezan (km 47,6), la crête d'Aussières (km 71,4).

Les défauts, tous hors de ce qu'une route a le droit de modifier :

1. **La Cité n'a pas ses remparts.** Ses tours sont là, isolées, percées de fenêtres et coiffées de tuiles comme des maisons ; entre elles, rien : la
   fabrique prend les bâtiments de la BD TOPO, pas les murs. C'est le lieu le plus connu de la route, et on le reconnaît mal.
2. **Des arbres dans l'eau** : 2 018 arbres isolés sur 119 297 (1,7 %), presque tous dans l'Aude (km 0 à 14) et l'Orbieu (km 39 à 53). Au km 47,6, la rivière en est
   parsemée. C'est plus que sur `toulon-valensole` (0,5 %). Leur vraie place n'a pas été cherchée : des couronnes au-dessus de l'eau, des îlots ou des bancs de gravier.
3. **Un ruban clair, taché de brun, au milieu de l'Aude** (km 1,8 et 12), déjà connu sur les autres routes.
4. **Les abbayes et les églises ressemblent à de grands immeubles** à toit de tuiles : Lagrasse et Fontfroide se reconnaissent à leur place, pas à leur forme.
5. **Les grands monuments sont trop bas**, car leur hauteur vient de la BD TOPO : 23,5 m pour la cathédrale Saint-Just de Narbonne (56,6 m au LiDAR), 24,5 m pour le
   donjon des Archevêques (41,4 m), 17 m pour le château Comtal de Carcassonne (28,9 m).

## Choix de l'agent

- Tout le tracé : par la montagne et les deux abbayes, plutôt que par la plaine, l'Aude jusqu'au bout ou le canal du Midi, que les routes voisines ont déjà.
- L'arrivée à Narbonne par une boucle à l'est, pour repartir vers Montpellier sans demi-tour.
- Le départ à 33° de l'arrivée de `toulouse-carcassonne`, gardé : la route monte aussitôt vers la Cité.
- La liste des six images : les plus beaux lieux et les deux endroits les plus lourds, plutôt que la rivière aux arbres.
- Ni un arbre, ni un bâtiment, ni un carreau enlevé ou corrigé pour cacher les défauts.

Aucune droite n'a eu besoin d'une ligne dans `ALLOWED`.

## Les gares

Cinq villages d'abeilles et l'arrivée à Narbonne, dans `villages.json` ; leurs places, calculées, dans `sites.json`. Le tableau est dans la feuille de route.
`node outils/villages.mjs carcassonne-narbonne --controle` : « 5 villages, every check holds ».

- **Répartition** : deux en bas (40 %), deux entre deux (40 %), un en l'air (20 %), cinq sortes différentes, celles que l'outil propose. La règle est tenue.
- **Écarts** : de 15,2 à 20,4 km. Quatre villages suffisaient ; le cinquième est pour Fontfroide.
- **Ce qui n'a pas tenu** : la gare de Lagrasse est dans la vallée du Sou, 3,6 km avant l'abbaye. À Fontfroide, la relecture a trouvé des planchers dans les arbres, au
  km 66,58 : la gare a reculé au km 66,34. Une maison y était encore dans un arbre, ce que `--controle` ne voit pas : la gare a reculé de 4 m de plus, au km 66,336. La place libre ne fait que 3 m de long. La suivante, au km 66,52,
  demanderait une passerelle de 31 m.
- **À Carcassonne**, la maison 7 est seule sur l'autre rive de l'Aude, 5 m plus haut que les autres.
- **Pour les routes voisines** : `toulouse-carcassonne` ne doit pas finir par `canopy` ; le premier village de `narbonne-montpellier` ne doit être ni `ledge`, ni `barge`.
- **Pas vérifié** : les villages n'ont pas été vus dans le jeu, seulement de dessus.
- **À reporter dans `referentiel/SOURCES.md`** : « `lignes/carcassonne-narbonne/villages.json` et `sites.json` : villages inventés pour Hyperbzz ; places calculées depuis les
  carreaux par `outils/villages.mjs` ».

## Doutes

- La longueur, 1,56 fois le vol d'oiseau, est près de la limite de 1,6.
- Des km 51 à 63, par Boutenac et Gaussan, presque aucun cours d'eau n'est suivi : c'est le passage le moins fort de l'idée.
- L'abeille tourne vite par endroits : jusqu'à 49 degrés d'un point de la ligne au suivant, 100 m plus loin, au km 48,5, avant Fabrezan. Aucun virage du
  tracé ne dépasse pour autant 28 degrés.
- De part et d'autre de Lagrasse, elle vole à 80 à 100 m du décor : on perd le ras des arbres. C'est l'effet de la limite de pente.

## Ce qui n'est pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone. Entre les images, seuls les chiffres ont été contrôlés.
- Le dernier kilomètre, le palais des Archevêques et la cathédrale n'ont pas été vus : la page de mesure ne part pas plus près du bout que le km 80,8.
- Sur les images, le panneau de mesure cache le bas gauche ; les lieux remarquables n'y ont pas été reconnus un par un.
- Les images sont de jour, sans nuit ni pluie, prises sur une machine chargée : leurs temps d'image ne disent rien d'un téléphone.
- Aucune photo aérienne n'a été comparée au jeu.
- Les carreaux datent d'avant les règles de la mer arrivées dans `dev`. Aucun n'a de relief à 0 m ou au-dessous dans ce qui est publié (0,4 m au plus bas) : ils
  devraient sortir identiques, mais ils n'ont pas été refaits pour le prouver.

## À reporter dans les fichiers communs

- `referentiel/SOURCES.md` : le paragraphe `carcassonne-narbonne/`, depuis `referentiel/lignes/carcassonne-narbonne/sources.md` ; les totaux de `carreaux/` et
  `lointain/` (+ 252 et + 68, moins ce que les routes voisines auront déjà apporté).
- `referentiel/reseau.json` : Carcassonne → Narbonne (81,9 km tracés pour 55,5 inscrits), à passer à l'état fait.
- `docs/passation.md` : l'état de la route, la Cité sans remparts et les arbres dans l'eau.
- Les traductions : les noms des lieux, si le jeu les affiche.
