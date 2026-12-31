# Rapport de `strasbourg-mulhouse`

La route est faite : ligne, 499 carreaux, 94 carrés lointains, huit villages, documents. `make.py trace` ne reproche rien, les deux nœuds sont bien pris, aucun toit n'est
traversé et aucune vue ne dépasse le budget du moteur. Ce que l'agent principal doit savoir :

1. **Deux mesures sont près de leur limite** : la route fait 1,58 fois le vol d'oiseau pour 1,6 permis, et suit ses fils sur 61 % pour 60 demandés. Toute retouche du tracé doit les revoir.
2. **La Forêt-Noire manque à l'horizon** : le relief de l'IGN s'arrête peu après le Rhin. Cela ne se voit pas comme un défaut sur les images, mais il manque une montagne.
3. **À Mulhouse, 10,4 m de marche en hauteur** : on arrive à 278,1 m, `mulhouse-besancon` repart à 267,7 m.
4. **La route est très haute entre deux sommets** : 16 km à plus de 100 m du sol, jusqu'à 269 m.

L'idée : longer le pied des Vosges, de rivière en château, puis redescendre la plaine par le canal que Vauban fit creuser pour bâtir Neuf-Brisach.

## Les mesures du contrôle (`make.py trace`)

| Mesure | Valeur | Limite |
|---|---|---|
| Longueur | 154,8 km, 1,58 fois le vol d'oiseau | 1,15 à 1,6 |
| Plus long passage tout droit | 2 000 m | 2 000 m |
| Part qui suit un fil | 61 %, avec ou sans les villes | 60 % au moins |
| Traversées de ville | 6,5 km, soit 4,2 % : Colmar (km 96,9 à 100,3) et Mulhouse (km 151,6 à 154,7) | 20 % |
| Lieux remarquables | 58, en 55 endroits : un tous les 2,8 km | un tous les 15 km |
| Plus long passage sans lieu | 9,8 km | 30 km |

Les fils : le canal Vauban 15 %, l'Ill 14 %, le canal de la Bruche 8 %, la rigole de Widensolen 5 %, le canal de Colmar 4 %, l'Ehn et le Riehbach 3 % chacun, le bras d'Altorf, le
Rosenmeer, le Strengbach, la Weiss, la Fecht, la Lauch, le Quatelbach et l'Ancienne Ill 2 % chacun. Aucune droite n'a eu besoin d'une ligne dans `ALLOWED`.

La route couvre un seul tronçon de `reseau.json`, Strasbourg → Mulhouse : **du km 0 au km 154,8**. Les morceaux de la route, kilomètre par kilomètre, sont dans `feuille-de-route.md`.

**Les caps aux nœuds** (`raccords.py` ; entre le nœud et le point à 100 m ; 30 degrés au plus, 60 en limite dure) :

| Nœud | On arrive par | On repart par | Virage |
|---|---|---|---|
| `strasbourg` | aucune route | cette route | — |
| `mulhouse` | cette route, cap 252 | `mulhouse-besancon`, cap 228 | **25 degrés** |

**Les virages.** Le plus fort : 39 degrés en 100 m au km 68,2, dans la descente sur Ribeauvillé, puis 30 au km 68,1.

## Le profil du vol

Regardé sur `controle.jpg`, puis relu sur les carreaux. Le vol va de 155 à 825 m, le plus haut au km 38,5, après le mont Sainte-Odile, avec 3 708 m de montée en tout. La hauteur médiane
au-dessus du sol est de 28 m, la plus petite de 5,5 m.

- **Aucun pic étroit** : ni grue ni antenne. Chaque pointe est un vrai sommet : le Bischenberg (km 28), Sainte-Odile et sa crête (km 37 à 38,6), les collines après Andlau (km 44,7),
  le Bernstein (km 52,4), le Haut-Koenigsbourg (km 61,5), le Haut-Ribeaupierre (km 67,2), la colline au-dessus de Kaysersberg (km 75,3), celle de Wintzenheim (km 88).
- **Aucune marche** : la pente ne dépasse jamais 15 m pour 100 m. Elle y reste longtemps, en montée comme en descente, de part et d'autre des sommets.
- **Des passages très hauts**, parce que les Vosges tombent plus vite que l'abeille ne descend : 25,9 km à plus de 60 m du sol, soit 17 % de la route, et 16 km à plus de 100 m.

| Passage | À plus de 60 m du sol | Le plus haut |
|---|---|---|
| La montée à Sainte-Odile | km 33,8 à 37,1 | **269 m au km 36,5** |
| La descente du Haut-Ribeaupierre sur Ribeauvillé | km 67,4 à 69,7 | 261 m au km 68,2 |
| La montée au Haut-Koenigsbourg | km 58,8 à 61,3 | 255 m au km 60,4 |
| La descente de Sainte-Odile, par le Landsberg | km 37,4 à 43,7, en quatre fois | 187 m au km 40,6 |
| La vallée du Giessen | km 54,8 à 56,2 | 171 m au km 55,5 |
| Avant Kaysersberg | km 73,9 à 77,6, en quatre fois | 160 m au km 74,8 |

- **Au-dessus des toits** : aucun toit traversé.
- **Dans les arbres** : 47 m sous la cime dessinée, en cinq endroits, comptés au pas de 1 m : km 10,7 (14 m, 1,1 m au plus sous la cime), 12,6 (5 m ; 0,9 m), 46,4 (7 m ; 0,6 m),
  54,7 (7 m ; 0,8 m) et 66,4 (14 m ; 0,2 m).

## Ce qui est fabriqué

| | |
|---|---|
| Ligne | 91 communes, 155 reliefs, 343 bâtiments, 35 eaux |
| Emplacements d'objets | 476 (73 berges, 92 toits, 311 arbres) ; au moins 101 demandés. Plus grand écart : 3 870 m, à partir du km 57,6 |
| Carreaux | 499, 34,5 Mo : 492 nouveaux, 7 partagés avec `mulhouse-besancon`, déjà dans `dev` |
| Carrés lointains | 94, 1,0 Mo : 43 nouveaux, 51 partagés avec `dev` |
| Poids ajouté à `dev` | 33,7 Mo (33,2 de carreaux, 0,5 de lointain), soit **0,22 Mo par km** |
| Carreau le plus lourd | `1024_6747`, à Mulhouse : 220 Ko ; il était déjà dans `dev` |
| Durées | Non notées en entier. L'IGN a répondu plusieurs erreurs 400 passagères : la fabrique a été relancée |

- **LiDAR HD partout**, sans aucun trou. Le détail est dans `sources.md`.
- **Une altitude corrigée à la main**, de 90 cm, au bord est du carreau `1021_6801` : l'IGN en a rendu deux pour le même point. Les images et le budget datent d'avant, et n'ont pas
  été refaits pour ce seul point.

## Le budget du moteur

Mesuré le 2026-12-29 par `budget-ligne.mjs` au pas de 100 m, avec le moteur de `dev` du jour : 1 548 lieux, sur cinq tailles d'écran, puis 376 lieux pendant qu'un niveau de détail en
remplace un autre. **0 vue au-dessus** de 450 000 triangles ou de 150 appels.

| Pire vue | Valeur | Où |
|---|---|---|
| Triangles | 378 562 | km 67,1, carreau `1019_6798`, ordinateur : la forêt avant le Haut-Ribeaupierre |
| Appels de dessin | 137 | km 62,6, carreau `1021_6802`, ordinateur et téléphone couché : la forêt après le Haut-Koenigsbourg |
| Triangles, pendant un changement de niveau | 345 002 | km 0,6, carreau `1049_6841`, ordinateur et téléphone couché : Strasbourg |
| Appels, pendant un changement de niveau | 133 | km 61,4, carreau `1022_6803`, ordinateur et téléphone couché : le Haut-Koenigsbourg |

## Les gares

Huit villages, plus l'arrivée. Le tableau et les raisons sont dans la feuille de route. `node outils/villages.mjs strasbourg-mulhouse --controle` : « 8 villages, every check holds ».

| Km | Village | Sorte | Pièces | Autoroute ou route à deux chaussées la plus proche |
|---|---|---|---|---|
| 0 | Colombage-de-Cire, à Strasbourg | `clearing` | 177 | 549 m |
| 20,8 | Orgues-de-Pollen, à Altorf | `roofs` | 252 | 624 m |
| 37,2 | Mur-des-Alvéoles, à Ottrott | `canopy` | 278 | 406 m |
| 61,4 | Grès-Rose-au-Miel, à Orschwiller | `air` | 161 | aucune dans les carreaux voisins |
| 77,9 | Vendange-au-Nectar, à Kaysersberg Vignoble | `canopy` | 272 | 318 m |
| 96,9 | Petite-Venise-au-Miel, à Colmar | `roofs` | 246 | 648 m |
| 117,4 | Demi-Lune-de-Cire, à Neuf-Brisach | `clearing` | 174 | 126 m |
| 132,7 | Grienle-au-Nectar, à Oberentzen | `stilts` | 272 | 1 371 m |
| 154,8 | Propolis-sur-Ill, à Mulhouse | arrivée | | 413 m |

**Répartition** : 38 % en bas, 50 % entre deux, 13 % en l'air, cinq sortes différentes, la même deux fois au plus. Dans la fourchette partout. L'essai du réseau (« the network
balances ») passe avec cette route.

`planchers.mjs` : aucun plancher dans un arbre ni dans un toit, la vue au repos est toujours à 1,2 m ou plus du premier obstacle, et aucun village ne dépasse 278 pièces pour 320 permises.

**Ce qui n'a pas tenu, ou se paie :**

- **Un écart à la proposition de l'outil**, le seul permis : `canopy` au mont Sainte-Odile au lieu de `ledge`. Dans la pente boisée, `ledge` met les planchers dans les arbres, aux
  trois places essayées ; de même aux six places essayées au Haut-Koenigsbourg. `--controle` ne le voit pas.
- **Signalé, non refusé** : à Strasbourg, le bord des carreaux est à 764 m, pour 900 voulus. C'est le nœud, il ne bouge pas.
- **À Neuf-Brisach, la gare a avancé de 280 m**, du mètre 117 100 au mètre 117 380. Vu dans le jeu, le village était à cheval sur deux carreaux : un sapin traversait le toit d'une maison, une autre était sans
  plancher et les passerelles s'arrêtaient net. Il est maintenant dans un pré dégagé, tout entier sur un carreau. Même sorte ; revu dans le jeu. Le prix : une route à deux chaussées à 126 m, contre 386.
- **Pas de corniche** : `ledge` tenait sur le rempart de Neuf-Brisach. La choisir faisait un second écart à la proposition de l'outil, et descendait les villages « en bas » à 25 %, sous
  la fourchette.
- **Vendange-au-Nectar est posé sur de petits arbres isolés**, dans un pré : les planchers y sont à environ 5 m du sol, en partie à côté des feuillages.
- **Grès-Rose-au-Miel n'a que trois maisons** : un village en l'air en a toujours peu.
- **La vue ne fait pas le tour partout** : à Altorf, Sainte-Odile, Colmar, Neuf-Brisach et au Grienle, un arbre ou un toit la borne. Le plus serré est Colmar, un demi-tour.

Les huit vues de dessus (`--image`) ont été regardées. Les huit villages et la gare d'arrivée ont aussi été vus dans le jeu, à la descente, à l'arrêt et de dehors. Aucune sorte neuve proposée, aucun emblème.

## Ce qui se voit dans le jeu

Dix-huit images prises au moteur, toutes regardées ; six sont ici. Aucun trou dans le sol, aucun bâtiment flottant, aucune erreur de console.

| Image | Ce qu'on voit |
|---|---|
| `km-001.jpg` (km 0,8) | Les Ponts couverts, leurs tours et les bras de l'Ill, avec le long barrage au fond |
| `km-037.jpg` (km 37) | L'abbaye du mont Sainte-Odile sur son rocher, au-dessus de la forêt |
| `km-054.jpg` (km 54,4) | Le donjon de l'Ortenbourg, seul au bout de la crête |
| `km-067.jpg` (km 67,1) | L'endroit le plus lourd : la forêt avant le Haut-Ribeaupierre, la plaine en bas |
| `km-097.jpg` (km 96,7) | La Lauch dans la vieille ville de Colmar |
| `km-115.jpg` (km 114,5) | La rigole de Widensolen entre ses arbres, et les montagnes d'outre-Rhin au fond |

Les défauts qui se voient, hors de ce qu'une route a le droit de modifier :

1. **Un arbre au milieu de la Lauch**, à Colmar (`km-097.jpg`). C'est le seul sur les dix-huit images : le filtre du moteur l'a laissé passer.
2. **Des rubans clairs sur l'eau** de l'Ill et de la Lauch : l'axe du cours d'eau, dessiné à la surface. D'autres routes signalent le même défaut.
3. **Les monuments sont des immeubles à fenêtres** : l'abbaye, le donjon de l'Ortenbourg et les tours des Ponts couverts se reconnaissent à leur place, pas à leur forme.
4. **Les bois lointains sont des blocs** à bords droits, dans la plaine et dans les vignes, tant qu'on n'est pas près.

**Le relief côté allemand.** Au sud de Strasbourg, le relief s'arrête vers 1 063 à 1 069 km (Lambert 93), et la fabrique lit 0 m au-delà (`sources.md`). Regardé sur les images qui font
face à l'est ou au sud-est :

- depuis la plaine (km 96,7, 114,5 et 116,6), les premières montagnes d'outre-Rhin font bien l'horizon ;
- depuis les hauteurs (km 38,4, 67,1 et 68,4), on voit une plaine sans fin qui se perd dans la brume, là où devrait être la Forêt-Noire. Ni falaise, ni mer, ni trou.

## Choix de l'agent

- Tout le tracé : les châteaux du pied des Vosges plutôt que l'Ill et le Ried, puis Neuf-Brisach plutôt que Rouffach et Guebwiller.
- L'arrivée à Mulhouse par une longue courbe, dans le sens où l'on repart.
- Les huit villages, leurs places, et les sept noms qui ne sont pas à un nœud.
- Huit villages au lieu de sept, pour en donner un à Sainte-Odile, au Haut-Koenigsbourg, à Kaysersberg et à Colmar.
- Rien n'a été retouché pour cacher les défauts ci-dessus.

## Doutes

- **Les 16 km à plus de 100 m du sol** : beau pour la vue, mais l'abeille n'est plus près de rien. À juger en volant.
- **La marche de 10,4 m à Mulhouse** : à juger au passage d'une route à l'autre.
- **Entre Ottrott et Colmar**, les rivières croisent la route au lieu de la porter : c'est pour cela que la part suivie est à 61 %.
- **La plaine de Duttlenheim** (km 15,1 à 17,9), entre deux zones d'activités, est le passage le moins beau.

## Ce qui n'est pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone. Entre les images, seuls les chiffres ont été contrôlés.
- L'arrivée en vol : la dernière image est au km 153,6. La place de la Réunion n'a été vue que depuis sa gare.
- Les arbres dans l'eau n'ont pas été comptés sur toute la route, seulement cherchés sur les images.
- Les ponts coupés par le bord d'un carreau, qui se dessinent en V, n'ont pas été cherchés.
- La carte du jeu près de la frontière : le bord du relief s'y verra peut-être.
- Les distances aux pylônes, aux immeubles et aux clochers, dans la feuille de route, datent du dessin du tracé : elles n'ont pas été remesurées.
- Les faits dits de mémoire, listés à la fin de la feuille de route.
- Que les noms de villages ne soient pas déjà ceux de vrais lieux : aucune recherche n'a été faite. Ils sont uniques dans le réseau, routes voisines comprises.
- Les images sont de jour, sans nuit ni pluie, prises sur une machine chargée : leurs temps d'image ne disent rien d'un téléphone.

## À reporter dans les fichiers communs

- `referentiel/SOURCES.md` : le paragraphe `strasbourg-mulhouse/`, depuis `referentiel/lignes/strasbourg-mulhouse/sources.md` ; les totaux de `carreaux/` et `lointain/` (+ 492 et + 43,
  moins ce que les routes voisines auront apporté d'ici là) ; et la ligne « `strasbourg-mulhouse/villages.json` et `sites.json` : villages inventés pour Hyperbzz ; places calculées
  depuis les carreaux par `outils/villages.mjs` ». Une ligne au tableau des corrections du relief : `1021_6801`, bord est, 60 m au sud du coin nord-est, 416,4 m avant, 415,5 m après.
- `referentiel/reseau.json` : Strasbourg → Mulhouse, à passer à l'état fait ; 154,8 km tracés pour 101,4 inscrits.
- `docs/passation.md` : l'état de la route.
- Les traductions : les noms des lieux et des villages, si le jeu les affiche.
