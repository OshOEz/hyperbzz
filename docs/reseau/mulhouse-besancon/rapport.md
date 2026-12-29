# Rapport de `mulhouse-besancon`

La route est faite : ligne, 547 carreaux, 98 carrés lointains, huit villages d'abeilles, documents. `make.py trace` ne reproche rien, aucun toit n'est traversé,
aucune vue ne dépasse le budget du moteur. Rien n'arrête la route ; les doutes sont plus bas.

L'idée : passer du Rhin au Rhône par la porte basse qui s'ouvre entre les Vosges et le Jura, sous la garde des forts, puis suivre le Doubs jusqu'à la boucle de Besançon.

## Les mesures du contrôle (`make.py trace`)

| Mesure | Valeur | Limite |
|---|---|---|
| Longueur | 173,0 km, 1,52 fois le vol d'oiseau | 1,15 à 1,6 |
| Plus long passage tout droit | 1 850 m | 2 000 m |
| Part qui suit un fil | 84 % hors des villes (82 % en tout) | 60 % au moins |
| Traversées de ville | 8,9 km, soit 5,2 % : Mulhouse km 0 à 1,2 ; Belfort km 63,6 à 65,9 ; Montbéliard km 80,9 à 84,1 ; Besançon km 170,8 à 173 | 20 % |
| Lieux remarquables | 65, en 57 endroits : un tous les 3 km | un tous les 15 km |
| Plus long passage sans lieu | 11,6 km | 30 km |

Les fils : le canal du Rhône au Rhin 51 %, le Doubs 47 %, l'Ill 11 %, la Savoureuse 9 %, la Largue 5 %, l'Allan 2 %. Le canal longe le Doubs : leurs parts se recouvrent.

La route couvre un seul tronçon de `reseau.json`, Mulhouse → Besançon. Ses points nommés la coupent ainsi :

| Tronçon | Km | Longueur |
|---|---|---|
| Mulhouse → Altkirch | 0 à 19,2 | 19,2 km |
| Altkirch → Belfort | 19,2 à 65,2 | 46 km |
| Belfort → Montbéliard | 65,2 à 83,3 | 18,1 km |
| Montbéliard → Baume-les-Dames | 83,3 à 135,6 | 52,3 km |
| Baume-les-Dames → Besançon | 135,6 à 173 | 37,4 km |

**Un toit de Montbéliard, au km 83,32.** La première ligne le traversait. Le tracé a été écarté de 38 m, directement dans `trace.json` : le programme de dessin
(`trace.py`, hors du dépôt) ne le sait pas, et le relancer ferait revenir le défaut. Après cela, `toits.mjs` compte zéro toit traversé.

**Les nœuds** (`raccords.py`, caps à 100 m). La règle demande moins de 30°.

| Nœud | Arrivée | Départ | Écart |
|---|---|---|---|
| Mulhouse | `strasbourg-mulhouse`, 242° (dessin du jour, pas encore fabriqué) | cette route, 228° | 15° |
| Besançon | cette route, 221° | `besancon-chalon`, 222° | **1°** |

À Besançon, les deux lignes se rejoignent au même point et à la même altitude, 253,6 m.

## Le profil du vol

Regardé sur `controle.jpg`, puis relu tous les 20 m contre le relief. Le vol va de 247 à 568 m, avec 2 585 m de montée en tout. Sa pente ne dépasse jamais 15 m pour
100 m, la limite de la fabrique. La hauteur médiane au-dessus du sol est de 26 m. Aucune grue ni antenne reconnue ; pas de marche.

Sept pics se voient. **Tous sont de vraies collines** :

| Km | Colline | Altitude du vol |
|---|---|---|
| 11,4 | Le Britzgyberg | 397 m |
| 19,8 | La butte d'Altkirch | 369 m |
| 80,6 | La crête du fort Lachaux | 425 m |
| 87,8 | Le Mont-Bart | 491 m |
| 110,3 | Le petit col au-dessus de Rang | 373 m |
| 135 | La côte au-dessus de Baume-les-Dames | 390 m |
| 149,5 | Notre-Dame d'Aigremont | 568 m, le point le plus haut |

**Les plongées.** Ces collines sont plus raides que la pente permise : le vol passe alors haut au-dessus de la vallée, sur 7,3 km en tout au-dessus de 60 m.

| Km | Où | Au plus |
|---|---|---|
| 10,7 à 12,4 | De part et d'autre du Britzgyberg | 91 m |
| 80,1 à 80,4 | La montée au fort Lachaux | 70 m |
| 86,8 à 87,5, puis 88 à 88,9 | Avant et après le Mont-Bart | 137 m, au km 87,3 |
| 110 à 110,2 | Avant le petit col de Rang | 85 m |
| 134,5 à 135, puis 135,4 à 135,7 | Avant et après la côte de Baume | 119 m, au km 134,9 |
| 147,7 à 151,4 | De part et d'autre d'Aigremont | **182 m, au km 150,6** |
| 156,6 | Le château de Vaire | 61 m |

**Des cimes frôlées.** Dans un bois, l'IGN donne le nombre des arbres, pas leur place, et le moteur les plante lui-même. À cinq endroits, une cime plantée dépasse la
ligne, de 2,4 m au plus et sur 98 m en tout : km 30,06 à 30,11 (1,4 m), km 47,88 (1,8 m), km 63,06 (2,4 m), km 110,27 à 110,31 (0,6 m) et km 149,49 à 149,5 (0,5 m).
L'abeille y traverse des feuilles. Défaut mineur : la fabrique vole au-dessus des arbres mesurés, pas de ceux que le moteur tire au sort.

**Les virages.** Le plus fort est au km 22, au pied de Carspach : 67° en 100 m. Les suivants font 41° au plus (km 21,6 et 164,3), puis 40° au km 5,8.

**Laissés de côté** : la vallée du Cusancin et la source Bleue, à 4 km du km 131 ; la source d'Arcier (472 m, km 160,2) ; le confluent du Doubs et de l'Allan, à Voujeaucourt ;
les ruines du château de la Juive (513 m, km 167). Les forts de la Justice (95 m, km 63) et de la Miotte (111 m, km 63,5) sont longés.

## Ce qui est fabriqué

| | |
|---|---|
| Ligne | 1 732 points ; 238 communes, 174 reliefs, 238 bâtiments, 110 eaux |
| Emplacements d'objets | 727 (406 berges, 49 toits, 272 arbres), au moins 101 demandés ; plus grand écart 1 906 m, à partir du km 27,1 |
| Carreaux | 547 faits, 0 partagé avec `dev` ; 14 en commun avec `besancon-chalon`, identiques |
| Carrés lointains | 98 faits, dont 2 sont depuis dans `dev`, identiques ; 41 en commun avec `besancon-chalon` et 11 avec `dijon-chalon`, identiques |
| Poids ajouté | 45,4 Mo (44,3 de carreaux, 1,1 de lointain), soit **0,26 Mo par km** |
| Carreau le plus lourd | `1024_6745`, à Mulhouse : 235 Ko |

- Le LiDAR HD couvre toute la route. Aucun trou du relief, aucun arbre inconnu.
- Pendant la fabrication, l'IGN a coupé ou refusé des demandes (délai dépassé, erreurs 400, et des 429 signalées par l'agent principal). Les reprises ont tout complété ; ni la ligne ni
  les carreaux n'ont été refaits depuis.
- Les emplacements ont été relus le 2026-12-29 avec `make.py emplacements`, sans télécharger : `dev` ne plante plus d'arbre dans l'eau ni sur les ponts. Il y en avait 731.

## Le budget du moteur

Mesuré avec le moteur de `dev` du 2026-12-29, par `budget-ligne.mjs` au pas de 100 m : 1 731 lieux, sur cinq tailles d'écran, puis 411 lieux pendant qu'un niveau de
détail en remplace un autre. **0 vue au-dessus** de 450 000 triangles ou de 150 appels.

| Pire vue | Valeur | Où |
|---|---|---|
| Triangles | 367 220 | km 170,9, carreau `929_6685`, ordinateur et téléphone couché : le Doubs sous la citadelle, à l'entrée de Besançon |
| Appels de dessin | 133 | km 0, carreau `1024_6747`, ordinateur : la vieille ville de Mulhouse |

## Ce qui se voit dans le jeu

Neuf images ont été prises et regardées ; six sont ici. Aucun trou dans le relief, aucun arbre dans l'eau, aucun bâtiment flottant, aucune erreur de console.

| Image | Ce qu'on voit |
|---|---|
| `km-043.jpg` (km 42,8) | Le canal au plus haut, dans son couloir d'arbres, et son chemin de halage : la ligne de partage des eaux |
| `km-065.jpg` (km 65,1) | Belfort : les toits de la vieille ville, la paroi et le château au-dessus |
| `km-088.jpg` (km 87,6) | L'arrivée au sommet du Mont-Bart, avec le Jura au loin |
| `km-119.jpg` (km 119,4) | Clerval et la porte entre les deux montagnes, au ras du Doubs |
| `km-149.jpg` (km 149,3) | La montagne d'Aigremont, au-dessus de la vallée |
| `km-171.jpg` (départ km 170,7, prise vers le km 170,9) | L'endroit le plus lourd : le Doubs, les maisons de Rivotte et la côte de la citadelle |

Les défauts, tous hors de ce qu'une route a le droit de modifier :

1. **Le Lion de Belfort ne se voit pas.** Les carreaux ne portent pas les statues : la paroi est nue. C'est le lieu le plus connu de la route.
2. **Les châteaux et les forts sont dessinés comme des immeubles à fenêtres** : celui de Belfort, sur l'image, est un bloc de plusieurs étages au toit de tuiles.
3. **Des rubans clairs et cassés sur l'eau** du canal et du Doubs : l'axe du cours d'eau, dessiné à la même hauteur que la surface. Ils se voient sur trois images.
   Plusieurs routes déjà faites signalent le même défaut.
4. **L'eau remonte sur la rive** à Besançon : une bande de vagues, en pente, au bord du pré.
5. **Au loin, les bois recouvrent le canal** (km 42,8) : la nappe qui remplace les arbres passe par-dessus l'eau et finit en paroi sombre.

## Les gares

Huit villages d'abeilles et l'arrivée à Besançon, dans `villages.json` ; leurs places, calculées, dans `sites.json`. Le tableau est dans
`referentiel/lignes/mulhouse-besancon/feuille-de-route.md`. `node outils/villages.mjs mulhouse-besancon --controle` : « 8 villages, every check holds », sans aucune note.

- **Répartition** : quatre en bas (50 %), trois entre deux (38 %), un en l'air (13 %). **Les huit sortes y sont, une fois chacune.** La règle est tenue, et ce sont exactement
  les sortes que l'outil propose. Avec cette route, le réseau de `dev` est à 46 % en bas, 41 % entre deux, 14 % en l'air.
- **Écarts** : 19,4 ; 23,6 ; 22,4 ; 22,6 ; 21,7 ; 25 ; 15,1 ; 23,3 km. Deux sont au bord : 24,96 km avant Baume-les-Dames, 15,14 km après.
- **Communes** : chacune est celle dont le contour, dans la BD TOPO, contient le point de la gare. Le fort du Mont-Bart est à Bavans, pas à Bart.
- **`planchers.mjs`** : aucun plancher dans une cime ou un toit, aucune vue au repos bouchée. La plus juste est à 0,9 m d'un obstacle, à Belfort et au Mont-Bart.
- **Ce qui n'a pas tenu.** À Belfort, le premier choix était la crête de la Miotte (km 63,9), avec la ville en bas : une vingtaine de places essayées, toutes ont des planchers dans les
  arbres. La gare est descendue au pied du château (km 65,38). À Aigremont, aucune place à moins de 200 m de la chapelle ne convenait sans changer les autres sortes :
  la gare est 200 m après, là où il n'y a plus que l'air. À Valdieu, la gare a glissé de 1,4 km vers l'amont, du bief de Montreux-Vieux au plus haut bief.
- **Les huit vues de dessus ont été regardées** : aucun plancher n'a l'air mal posé. Deux remarques : à Altkirch, une maison est en partie sous le tube, sur le toit ; au Mont-Bart, une
  autre est sous le tube. À Belfort, le virage est de 5,0°, juste à la limite.
- **Pour les routes voisines** : Mulhouse est un village au sol (`clearing`) : `strasbourg-mulhouse` ne doit pas finir par cette sorte. Le dernier village d'ici est en l'air ;
  `besancon-chalon` commence sur pilotis. La règle est tenue.
- **Noms** : aucun n'est pris dans `dev`, ni dans les routes voisines fabriquées à côté. Aucune recherche de lieu réel du même nom n'a été faite.
- **Sorte neuve proposée** : aucune. **Emblème** : aucun, la liste est vide.

## Choix de l'agent

- Tout le tracé, et d'abord le passage par Belfort et ses forts, puis par le Doubs, au lieu de la voie directe.
- Le détour par les étangs du Sundgau, et la montée à Aigremont en coupant la boucle de Laissey.
- La citadelle de Besançon n'est que longée, d'en bas : la route suivante la survole.
- Les huit villages : places, sortes et noms, sauf ceux des deux nœuds.
- Aucun carreau n'a été corrigé à la main. Aucune droite n'a eu besoin d'une ligne dans `ALLOWED`.

## Doutes

- **Le vol à 182 m au-dessus du Doubs**, après Aigremont : c'est la grande vue de la route, mais le paysage défile loin en dessous pendant trois kilomètres. À juger en volant.
- **Du km 51,3 au km 63,6**, dans le pays des forts, aucun fil : on va d'étang en fort. C'est le passage le moins lisible.
- **Belfort repose sur un Lion que le jeu ne montre pas**, et le village y porte son nom.
- **Le virage de 67° du km 22** : à juger en volant.

## Ce qui n'est pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone. Entre les images, seuls les chiffres ont été contrôlés.
- Les villages n'ont pas été vus dans le jeu, seulement de dessus, sur le dessin de l'outil.
- Le passage à la ligne suivante, à Besançon, n'a pas été vu.
- Les images sont de jour, sans nuit ni pluie, prises sur une machine chargée : leurs temps d'image ne disent rien d'un téléphone. Sur `km-171.jpg`, 27 % du temps mesuré
  l'a été avec des carreaux encore en chargement.
- Aucune photo aérienne n'a été comparée au jeu.

## À reporter dans les fichiers communs

- `referentiel/SOURCES.md` : le paragraphe `mulhouse-besancon/`, depuis `referentiel/lignes/mulhouse-besancon/sources.md` ; les totaux de `carreaux/` et `lointain/`
  (+ 547 et + 98, moins ce que `besancon-chalon` et `dijon-chalon` auront déjà apporté : 14 carreaux au plus ; les carrés lointains sont à recompter à la fusion).
- `referentiel/SOURCES.md`, pour `villages.json` et `sites.json` : « villages inventés pour Hyperbzz ; places calculées depuis les carreaux par `outils/villages.mjs` ».
- `referentiel/reseau.json` : Mulhouse → Besançon, à passer à l'état fait ; 173 km tracés pour 119,6 inscrits.
- `docs/passation.md` : l'état de la route, et le Lion de Belfort qui ne se voit pas.
- Les traductions : les noms des lieux, si le jeu les affiche.
