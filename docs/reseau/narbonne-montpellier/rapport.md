# Rapport de `narbonne-montpellier`

La route est faite : ligne, 424 carreaux, 88 carrés lointains, sept villages, documents. `make.py trace` ne reproche rien, aucune vue ne dépasse le budget du moteur, et les virages aux
deux nœuds sont de 9 degrés au plus.

**Un contrôle reste rouge, et il faut une décision de l'agent principal** : `villages.mjs --controle` refuse l'arrivée, « Montpellier is not a commune less than 3 km away along the
line ». Le même refus fait échouer un test de `check.mjs`. Rien dans la route ne peut le corriger ; la cause et le remède sont dans « Les gares ».

L'idée : suivre l'eau que l'on a tenue, jusqu'à celle que l'on ne tient plus, d'un canal à l'autre, puis de lagune en lagune.

## Les mesures du contrôle (`make.py trace`)

| Mesure | Valeur | Limite |
|---|---|---|
| Longueur | 134,0 km, 1,58 fois le vol d'oiseau | 1,15 à 1,6 |
| Plus long passage tout droit | 1 900 m | 2 000 m |
| Part qui suit un fil | 75 % hors des villes, 73 % avec elles | 60 % au moins |
| Traversées de ville | 9,8 km, soit 7,3 % : Narbonne, Béziers, Agde, Sète, Montpellier | 20 % |
| Lieux remarquables | 53, en 42 endroits : un tous les 3,2 km | un tous les 15 km |
| Plus long passage sans lieu | 12,1 km, de la sortie de Narbonne au pont des Quatorze Mestres | 30 km |

Les fils : le canal du Midi 29 %, l'étang de Thau 13 %, le canal d'Atterrissement 12 %, la Robine 8 %, le Lez 6 %, le canal du Rhône à Sète 5 %, l'étang d'Ingril 4 %, le canal de la
Peyrade 3 %, l'étang du Bagnas 2 %, l'étang de Vic 2 %.

La route couvre deux tronçons : **Narbonne → Béziers, du km 0 au km 40,6 ; Béziers → Montpellier, du km 40,6 au km 134,0**, soit 40,6 et 93,4 km.

**Les caps aux nœuds** (`raccords.py` ; entre le nœud et le point à 100 m ; 30 degrés au plus, 60 en limite dure) :

| Nœud | On arrive par | On repart par | Virage |
|---|---|---|---|
| `narbonne` | `carcassonne-narbonne`, cap 259 | cette route, cap 268 | **9 degrés** |
| `narbonne` | `perpignan-narbonne`, cap 276 | cette route, cap 268 | **8 degrés** |
| `montpellier` | cette route, cap 85 | `montpellier-avignon`, cap 77 | **8 degrés** |

Aucun défaut, ni important ni mineur.

**Les virages en route**, sur la ligne, au pas de 100 m : 54 degrés au km 10,3 (le passage de l'Aude), 53 au km 25,6 (l'arrivée sur le canal du Midi), 50 au km 92 (le rocher de Roquerols),
45 au km 121,6 (l'entrée du Lez), 44 au km 65,5 (Agde). Ailleurs, 42 au plus.

## Le profil du vol

Regardé sur `controle.jpg`, puis relu sur les chiffres. Le vol va de 5 à 169 m, avec 1 520 m de montée en tout.

- **Quatre sommets, tous du vrai relief** : l'oppidum d'Ensérune (140 m au km 30,5), la falaise de Béziers (108 m au km 40,4), le mont Saint-Loup (108 m au km 69,1), le mont Saint-Clair
  (169 m au km 95,4).
- **Une bosse au km 23,1**, 24 m plus haute que ce qui l'entoure : c'est la collégiale de Capestang, survolée. Ni grue ni antenne.
- **Aucune marche** : la pente ne dépasse jamais 15 m pour 100 m, la limite de la fabrique.
- **Une plongée** après le mont Saint-Clair, à la pente limite du km 95,9 au km 96,4 : Sète et ses canaux apparaissent d'un coup. Voulue.
- **Au ras de l'eau** : l'abeille vole sous 6 m d'altitude sur 18 km : l'étang de Thau (km 87,3 à 92,8), Ingril (105,5 à 107,5), les étangs de Vic (109,9 à 113,9), l'Arnel (119,5 à 121).
- **Aucun toit traversé.** Relu tous les 5 m, sur 3 m de part et d'autre : le toit le plus proche est à 2,3 m, au km 86,9, sur le côté, à Mèze. Dans les 850 derniers mètres, où la ligne vient
  d'être écartée d'un toit, il reste 8,6 m au moins au-dessus de tout.
- **Des houppiers sur la ligne** : les arbres du bord de la Robine, tels que le jeu les dessine, débordent au-dessus du canal. L'axe du vol passe sous le haut d'un houppier six fois, sur 5 m
  environ à chaque fois : km 2,1, 2,2, 3 (deux fois), 3,1 et 4,1. À 3 m sur le côté, l'abeille est au pire à 4,6 m sous la cime (km 2,1). Le LiDAR, lui, y voit le ciel libre. Avant le filtre des
  arbres dans l'eau, repris de `dev` le 2026-12-29, il y en avait trois fois plus.

## Ce qui est fabriqué

| | |
|---|---|
| Ligne | 1 341 points ; 33 passages de commune, 134 reliefs, 186 bâtiments, 92 eaux |
| Emplacements d'objets | 479 (149 berges, 66 toits, 264 arbres), au moins 101 demandés ; refaits avec le filtre des arbres dans l'eau |
| Carreaux | 424 : 413 faits pour cette route, 11 partagés, tous à Narbonne (11 avec `carcassonne-narbonne`, dont 9 aussi avec `perpignan-narbonne`) |
| Carrés lointains | 88 : 37 faits, 51 partagés |
| Poids ajouté | 31,2 Mo (30,8 de carreaux, 0,4 de lointain), soit **0,23 Mo par km** |
| Carreau le plus lourd | `717_6249`, à Béziers : 275 Ko |

- **LiDAR HD partout, sauf sur un bout de l'étang de Thau** : cinq carreaux y sont comblés par le MNS corrélé, km 90,8 à 90,9 et 91,1 à 92,1. Aucun arbre inconnu, aucun trou du relief.
- **Un cap corrigé à la main** : au km 3,4, `ligne.json` portait 360,0 degrés, refusé par un test ; il est écrit 0,0, le même cap. C'est un arrondi de `fabrique/line.py`, déjà signalé par
  `marseille-manosque`.
- **Une altitude corrigée à la main** : au bord nord du carreau `697_6239`, 10,7 m devient 10,8 m, celle du carreau voisin. Sans cela, `check.mjs` refusait la jointure.
- **Trois longs passages sans emplacement d'objet**, tous sur l'eau : 6,2 km à partir du km 86,9, sur l'étang de Thau, soit quinze minutes de vol à 25 km/h ; 4,4 km à partir du km 109,6, sur
  l'étang de Vic et les salins ; 2,3 km à partir du km 105,2, sur l'étang d'Ingril.

## Le budget du moteur

Mesuré le 2026-12-29 par `budget-ligne.mjs` au pas de 100 m, une fois `dev` repris, villages et filtre des arbres compris : 1 340 lieux, sur cinq tailles d'écran, puis 324 lieux pendant qu'un niveau de détail en remplace un
autre. **0 vue au-dessus** de 450 000 triangles ou de 150 appels.

| Pire vue | Valeur | Où |
|---|---|---|
| Triangles | 393 553 | km 131, carreau `771_6279`, ordinateur et téléphone couché : Antigone, à Montpellier |
| Appels de dessin | 134 | km 95,6, carreau `755_6256`, ordinateur et téléphone couché : le mont Saint-Clair |
| Triangles, pendant un changement de niveau | 355 776 | km 40,5, carreau `717_6249` : la cathédrale de Béziers |

Autour du village de Sète, au pas de 20 m (km 94,5 à 97) : 393 506 triangles et 139 appels au plus. C'est pour ce budget que la gare n'est pas au sommet du mont Saint-Clair : au km 95,64, la vue
montait à 149 appels ; aux km 95,72 et 95,78, à 153, au-dessus de la limite.

## Ce qui se voit dans le jeu

Vingt-deux lieux pris au moteur (km 0,3, 2, 4,5, 22,8, 23, 30,2, 38,8, 40,1, 40,5, 59, 66, 69, 77, 88, 92, 95,4, 95,9, 96,6, 118,3, 125, 131 et 132,9), toutes les images regardées ; six sont
ici. Onze de ces lieux, dont les six, ont été repris après le filtre des arbres dans l'eau. Aucun
trou dans le relief, aucun bâtiment flottant, aucune erreur de console.

| Image | Ce qu'on voit |
|---|---|
| `km-039.jpg` (km 38,8) | Fonseranes : le canal du Midi file vers Béziers, la ville haute au fond |
| `km-040.jpg` (km 40,1) | L'Orb en bas, les maisons du faubourg, la ville haute de Béziers sur sa falaise à droite |
| `km-069.jpg` (km 69) | Le mont Saint-Loup sous les pins, l'étang de Thau au loin |
| `km-095.jpg` (km 95,4) | Sète et son port, du haut du mont Saint-Clair |
| `km-118.jpg` (km 118,3) | L'étang et la bande de sable de Maguelone, du ras de l'eau |
| `km-131.jpg` (km 131) | L'endroit le plus lourd : Antigone, à Montpellier |

Les défauts, tous hors de ce qu'une route a le droit de modifier :

1. **Les arbres dans l'eau ont disparu**, grâce au filtre de `dev`. Les carreaux en portent toujours 4 117 sur 310 326 (1,3 %), comptés sur les surfaces d'eau de la BD TOPO ; le moteur ne les
   plante plus. Aux écluses de Fonseranes (km 38,8), la rangée qui barrait le canal n'y est plus, ni l'arbre seul au milieu du canal au km 59.
2. **Des rubans clairs, en éclats, sur l'eau** : vus aux km 0,3, 2, 4,5, 38,8, 40,1, 59, 92 et 96,6. C'est sans doute l'axe du cours d'eau, dessiné à la même hauteur que la surface. Il pèse ici plus
   qu'ailleurs, puisque la moitié de la route suit des canaux. Au km 92, il traverse aussi l'étang de Thau, selon l'angle de la vue.
3. **Les monuments ressemblent à des immeubles** : toits de tuiles et rangées de fenêtres sur la collégiale de Capestang et sur la cathédrale de Béziers.
4. **Les parcs à coquillages de Thau ne se voient pas** (km 88) : l'eau est nue. La feuille de route les annonce ; l'image ne les montre pas.

## Les gares

Sept villages et l'arrivée à Montpellier, dans `villages.json` ; leurs places, calculées, dans `sites.json` (3 Ko). Le tableau est dans la feuille de route.

- **Répartition** : quatre en bas (57 %), deux entre deux (29 %), un en l'air (14 %) ; six sortes, `barge` deux fois. La règle pour quatre à sept villages est tenue.
- **Un seul écart sur les sortes proposées par l'outil** : `roofs` au lieu de `clearing` à Narbonne, pour le pont des Marchands, bâti de maisons.
- **Écarts** : 22,9, 17,2, 18,6, 18,3, 18,9, 22,4 et 15,5 km. Le dernier ne laisse que 530 m de jeu à la gare de Maguelone, vers l'avant.
- **Les voisins** : on arrive de Perpignan par une `barge`, de Carcassonne par une `ledge` ; on repart de Montpellier par une `clearing`. Aucune sorte ne se répète.
- **Les sept vues de dessus ont été regardées** : aucun plancher n'a l'air mal posé, et aucun n'entre dans un arbre, un toit ou un autre plancher (le test du dépôt le dit aussi). À Narbonne, la
  passerelle fait 23 m, au-dessus d'une rue. À Sète, le village n'a que trois maisons, à plus de 60 m
  au-dessus d'un parc et de son bassin. Capestang est passé du km 22,8 au km 22,92 :
  les arbres y sont plus serrés.
- **À la première gare**, ni le virage (3,5 degrés) ni la zone de vol (1 336 m) n'a donné de note.
- **Sorte neuve proposée** : aucune.

**Ce qui n'a pas tenu : le contrôle de l'arrivée.** L'outil refuse une commune citée dont le point est à plus de 3 km le long de la ligne. Il ne connaît qu'un point par commune, celui de la mairie.
Celle de Montpellier est au bord du Lez, à Port Marianne : la ligne passe devant au km 129,5, puis fait encore 4,5 km pour contourner la vieille ville et finir au Peyrou. La gare est pourtant
bien dans Montpellier, où la ligne est entrée au km 128,4 et dont elle ne sort plus. Ni le nœud, ni le tracé, ni le nom de la commune, fixé pour tout le réseau, ne peuvent changer.

- **Le remède proposé**, une ligne dans `outils/villages.mjs`, que cette route n'a pas le droit de modifier : accepter aussi une gare qui est dans la commune, c'est-à-dire quand la dernière entrée de
  commune de `lieux.json` avant elle porte ce nom. Chaque passage de commune y a déjà son `s` de départ.
  Essayé sur une copie de l'outil, hors du dépôt : « 7 villages, every check holds ».
- Le seuil de 3 km n'a pas été changé et `lieux.json` n'a pas été retouché : le contrôle reste rouge pour cette seule raison.

**À reporter dans `referentiel/SOURCES.md`**, pour `villages.json` et `sites.json` : « villages inventés pour Hyperbzz ; places calculées depuis les carreaux par `outils/villages.mjs` ».

## Choix de l'agent

- Tout le tracé, et d'abord le passage par le canal d'Atterrissement et l'ancien étang de Capestang, puis la traversée de l'étang de Thau.
- L'arrivée à Montpellier par l'ouest, le long de l'aqueduc : la route suivante continue presque tout droit.
- La place et le nom des villages, sauf ceux des deux nœuds.
- Ni un arbre, ni un bâtiment corrigé à la main pour cacher les défauts ci-dessus.

Aucune droite n'a eu besoin d'une ligne dans `ALLOWED`.

## Doutes

- **La traversée de l'étang de Thau** (km 87,3 à 92,8) : treize minutes au ras d'une eau nue, sans parcs visibles et sans objet. Au km 88, l'image ne montre que l'eau et une rive très loin. Beau ou
  monotone, à juger en volant.
- **Les houppiers de la Robine** (km 2 à 4,8) : la vue y est prise entre les arbres. C'est joli sur l'image ; il faut voir si la caméra traverse le feuillage.
- **La longueur**, 1,58 pour 1,6 permis : aucun détour de plus n'est possible.

## Ce qui n'est pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone. Entre les images, seuls les chiffres ont été contrôlés.
- Le dernier kilomètre, les Arceaux et le Peyrou n'ont pas été vus : la page de mesure ne part pas plus près du bout que le km 132,9.
- Les villages n'ont pas été vus dans le jeu. L'absence d'un lieu réel du même nom n'a pas été cherchée.
- « Ce qu'on voit », dans le tableau des lieux de la feuille de route, reste écrit de mémoire là où aucune image n'a été prise.
- Les images sont de jour, sans nuit ni pluie, prises sur une machine chargée : leurs temps d'image ne disent rien d'un téléphone.
- Les durées de fabrication n'ont pas été relevées.

## À reporter dans les fichiers communs

- `outils/villages.mjs` : le remède ci-dessus, sans lequel `check.mjs` reste rouge.
- `fabrique/line.py` : arrondir le cap avant de le ramener sous 360 degrés.
- `referentiel/SOURCES.md` : le paragraphe `narbonne-montpellier/`, depuis `referentiel/lignes/narbonne-montpellier/sources.md` ; la ligne des villages ; les totaux de `carreaux/` (+ 413) et de
  `lointain/` (+ 37).
- `referentiel/reseau.json` : Narbonne → Béziers, 40,6 km tracés pour 25,8 inscrits ; Béziers → Montpellier, 93,4 km pour 65,1. État à passer de « à faire » à « fait », une fois la route relue.
- `docs/passation.md` : l'état de la route.
- Les traductions : les noms des lieux, si le jeu les affiche.
