# Rapport de `nancy-dijon`

La route est faite : ligne, 855 carreaux, 134 carrés lointains, treize villages, documents. `make.py trace` ne reproche rien, les deux nœuds sont bien pris, aucun toit n'est
traversé et aucune vue ne dépasse le budget du moteur. Elle est relue : un village était à 18 m de l'autoroute A31, il a été avancé de 480 m. Ce que l'agent principal doit savoir :

1. **Deux mesures sont près de leur limite** : la route fait 1,58 fois le vol d'oiseau pour 1,6 permis, et suit ses fils sur 61 % pour 60 demandés. Toute retouche du tracé doit les revoir.
2. **La ligne passe sous la cime dessinée des arbres en dix endroits**, 314 m en tout ; le pire est au km 154,2, 5 m sous la cime.
3. **La route de Metz à Nancy ne devra pas finir par un village `roofs`** : celui de Nancy en est un.

L'idée : monter sur le toit de trois mers. On remonte la Meuse presque jusqu'à sa source, on passe la crête où l'eau se partage entre la mer du Nord, la Manche et la Méditerranée,
puis on redescend par Langres et la Vingeanne.

## Les mesures du contrôle (`make.py trace`)

| Mesure | Valeur | Limite |
|---|---|---|
| Longueur | 276,0 km, 1,58 fois le vol d'oiseau | 1,15 à 1,6 |
| Plus long passage tout droit | 1 950 m | 2 000 m |
| Part qui suit un fil | 61 % hors des villes, 60 % avec elles | 60 % au moins |
| Traversées de ville | 5,2 km, soit 1,9 % : Nancy (km 0,4 à 2,3) et Dijon (km 272,6 à 275,9) | 20 % |
| Lieux remarquables | 82, en 81 endroits : un tous les 3,4 km | un tous les 15 km |
| Plus long passage sans lieu | 9,6 km | 30 km |

Les fils : la Meuse 20 %, la Vingeanne 9 %, le Vair 8 %, la Meurthe, le Madon et la Tille 4 % chacun, la Moselle, la Vraine, la Liez, le lac de la Liez et la Marne 2 % chacun, le Petit
Rhône, le ruisseau de Cornapré, le Vallinot et le lac de Villegusien 1 % chacun. Aucune droite n'a eu besoin d'une ligne dans `ALLOWED`.

La route couvre un seul tronçon de `reseau.json`, Nancy → Dijon : **du km 0 au km 276**. Les morceaux de la route, kilomètre par kilomètre, sont dans `feuille-de-route.md`.

**Les caps aux nœuds** (`raccords.py` ; entre le nœud et le point à 100 m ; 30 degrés au plus, 60 en limite dure) :

| Nœud | On arrive par | On repart par | Virage |
|---|---|---|---|
| `nancy` | `metz-nancy`, pas encore tracée : elle devra finir entre les caps 144 et 204 | cette route, cap 174 | — |
| `dijon` | cette route, cap 244 | `dijon-chalon`, cap 235 | **10 degrés** |

**Les virages.** La ligne tourne de plus de 30 degrés en 100 m à 17 endroits. Les plus forts : 55 degrés au km 22,7, à l'arrivée sur la Moselle, puis 42 au km 96,1 et au km 131,4,
40 au km 121,3 et au km 111,7, 40 au km 26,1.

## Le profil du vol

Regardé sur `controle.jpg`, puis relu sur les carreaux tous les 10 m. Le vol va de 201 à 557 m, le plus haut au km 50,7, sur la colline de Sion, avec 4 545 m de montée en tout. La
hauteur médiane au-dessus du sol est de 25 m, la plus petite de 5,6 m.

- **Aucun pic étroit** : aucune grue ni antenne. Les pointes du profil sont du vrai relief : la colline de Sion et les buttes d'après (km 48 à 68), Bourmont (km 132,8), le toit
  des trois mers (km 164 à 175), l'éperon de Langres (km 187 à 191), le plateau de Cohons (km 197 à 202).
- **Aucune marche, aucune chute** : la pente ne dépasse jamais 15 m pour 100 m. Elle y est pendant plus d'un kilomètre en montant à Sion (km 47,2 à 48,2), et presque sans arrêt du
  km 53 au km 56,6, où la ligne descend dans deux vallons et en remonte.
- **Au-dessus des toits** : `toits.mjs` compte zéro toit traversé. Le tracé a été écarté de 42 m d'un toit au km 270,7.
- **Dans les arbres** : `cimes.mjs` compte 314 m sous la cime dessinée, en dix endroits.

| Km | Longueur | Au plus, sous la cime |
|---|---|---|
| 154,2 | 78 m | **5 m** |
| 174,6 | 26 m | 3,6 m |
| 233,7 à 233,9 | 96 m en plusieurs fois | 3,3 m |
| 198,2 | 30 m | 3,3 m |
| 86,6 | 10 m | 2 m |
| 13,1 | 18 m | 1,7 m |
| 231,3 | 22 m | 1,3 m |
| 113 ; 117,3 ; 247,1 | 34 m en tout | 0,6 m |

2,5 % de la route est à plus de 60 m du sol, et 1,1 km à plus de 100 m, entre les buttes qui suivent la colline de Sion :

| Passage | À plus de 60 m du sol | Le plus haut |
|---|---|---|
| Le vallon avant la chapelle de Fécocourt | km 54,9 à 55,9 | **123 m au km 55,5** |
| La sortie de Vaudémont | km 53,9 à 54,7 | 112 m au km 54,4 |
| Après Poiseul | km 172 à 174,5, en quatre fois | 82 m au km 173,6 |
| La descente de Bourmont | km 133,4 à 134,2 | 78 m au km 134 |
| La montée à Sion | km 47,4 à 48,3 | 77 m au km 48,1 |

## Ce qui est fabriqué

| | |
|---|---|
| Ligne | 2 762 points ; 194 communes, 277 reliefs, 288 bâtiments, 94 eaux |
| Emplacements d'objets | 901 (343 berges, 55 toits, 503 arbres) ; au moins 101 demandés. Plus grand écart : 3 698 m, à partir du km 238 |
| Carreaux | 855, 40,1 Mo : 847 nouveaux, 8 partagés avec `dijon-chalon`, déjà dans `dev` |
| Carrés lointains | 134, 1,5 Mo : 61 nouveaux, 73 partagés avec `dev` |
| Poids ajouté à `dev` | 39,3 Mo (38,6 de carreaux, 0,7 de lointain), soit **0,14 Mo par km** |
| Carreau le plus lourd | `899_6809`, à Neufchâteau : 217 Ko |
| Durées | Non notées en entier. La fabrication a tourné dans la nuit du 28 au 29 ; l'IGN a refusé des demandes (429) plusieurs fois |

- **LiDAR HD** partout, sauf au-dessus de deux lacs, comblé par le MNS corrélé dans une partie de trois carreaux. Le détail est dans `sources.md`.
- **Une altitude corrigée à la main**, de 10 cm, au bord nord du carreau `879_6719` : l'IGN en a rendu deux pour le même point.

## Le budget du moteur

Mesuré le 2026-12-29 par `budget-ligne.mjs` au pas de 100 m, avec le moteur de `dev` du jour : 2 761 lieux, sur cinq tailles d'écran, puis 657 lieux pendant qu'un niveau de détail en
remplace un autre. **0 vue au-dessus** de 450 000 triangles ou de 150 appels.

| Pire vue | Valeur | Où |
|---|---|---|
| Triangles | 347 826 | km 241,1, carreau `875_6713`, ordinateur et téléphone couché : un bois après Fontaine-Française |
| Appels de dessin | 133 | km 0, carreau `934_6848` : Nancy, au départ (compté par le relecteur) |
| Triangles, pendant un changement de niveau | 305 096 | km 273,4, carreau `856_6694` : l'entrée de Dijon |
| Appels, pendant un changement de niveau | 124 | km 26,1, carreau `935_6834`, ordinateur : Flavigny |

## Les gares

Treize villages, plus l'arrivée. Le tableau et les raisons sont dans la feuille de route. `node outils/villages.mjs nancy-dijon --controle` : « 13 villages, every check holds ».

| Km | Village | Sorte | Pièces |
|---|---|---|---|
| 0 | Grilles-d’Alvéoles, à Nancy | `roofs` | 306 |
| 25 | Deux-Eaux-de-Miel, à Flavigny-sur-Moselle | `stilts` | 258 |
| 48,8 | Fer-à-Cheval-au-Miel, à Saxon-Sion | `air` | 170 |
| 73,3 | Vraine-au-Miel, à Balléville | `canopy` | 296 |
| 98 | Voix-des-Butineuses, à Domrémy-la-Pucelle | `roofs` | 257 |
| 117,3 | Cachette-au-Nectar, à Bazoilles-sur-Meuse | `stilts` | 256 |
| 132,9 | Bourg-Perché-de-Cire, à Bourmont-entre-Meuse-et-Mouzon | `roofs` | 260 |
| 149,6 | Pont-Bleu-au-Miel, au Val-de-Meuse | `clearing` | 162 |
| 164,6 | Trois-Mers-de-Nectar, au Val-de-Meuse | `canopy` | 266 |
| 187,6 | Coutellerie-du-Dard, à Langres | `ledge` | 276 |
| 206,4 | Ponton-aux-Alvéoles, à Villegusien-le-Lac | `barge` | 232 |
| 228,3 | Commanderie-de-Propolis, à Saint-Maurice-sur-Vingeanne | `clearing` | 205 |
| 251,3 | Dame-de-Miel, à Beire-le-Châtel | `canopy` | 257 |
| 276 | Moutarde-au-Miel, à Dijon | arrivée | |

**Répartition** : 38 % en bas, 54 % entre deux, 8 % en l'air, sept sortes différentes, la même trois fois au plus. Dans la fourchette partout. L'essai du réseau (« the network
balances ») passe avec cette route.

`planchers.mjs` : aucun plancher dans un arbre ni dans un toit, la vue au repos est toujours à 1,1 m ou plus du premier obstacle, et aucun village ne dépasse 306 pièces pour 320 permises.

**Ce qui n'a pas tenu, ou se paie :**

- **Pas de grand mât.** Il tenait à Sion, mais le réseau en permet dix et les a déjà.
- **Deux écarts à la proposition de l'outil**, un de plus que l'usage : `roofs` à Nancy, expliqué dans la feuille de route, et `roofs` à Bourmont au lieu de `ledge`. L'outil propose `ledge` sur toute la butte, mais `planchers.mjs` y trouve les planchers
  dans les arbres, aux seize places essayées. De même au Point Triple et à Sion. À l'agent principal de dire si `--controle` doit refuser ce cas.
- **À Langres, `ledge` ne tient qu'à peu de places** : ailleurs, les planchers sont dans les arbres ou la vue est bouchée. La gare ne peut pas glisser librement.
- **Fer-à-Cheval-au-Miel n'a que trois maisons** : un village en l'air en a toujours peu.
- **Vraine-au-Miel était à 18 m de l'autoroute A31.** Déplacé après la relecture, il est à 435 m, au-dessus de la Vraine, avec sept maisons au lieu de trois. Sa nouvelle place a été vue de dessus.
- **Le trajet est long à Bourmont**, 52 m : le bourg est loin sous la gare.
- **Deux écarts sont à la limite**, sans marge : 24 960 m pour 25 000 permis, et 15 040 m pour 15 000 demandés. Ces gares ne peuvent pas glisser seules.
- La source de la Bèze, Haroué et Neufchâteau n'ont pas de village : ils tombent trop près d'un autre.

Les treize vues de dessus (`--image`) ont été regardées : rien de mal posé. Aucun village n'a été vu dans le jeu. Aucune sorte neuve proposée, aucun emblème.

## Ce qui se voit dans le jeu

Trente-trois images prises au moteur, toutes regardées ; six sont ici. Aucun trou dans le sol, aucun bâtiment flottant, aucun arbre dans l'eau, aucune erreur de console.

| Image | Ce qu'on voit |
|---|---|
| `km-025.jpg` (km 24,6) | Le pont-canal sous l'abeille, la Moselle, Flavigny au fond |
| `km-039.jpg` (km 39) | Le Madon entre ses arbres, juste avant le château d'Haroué |
| `km-098.jpg` (km 97,8) | Domrémy et les prés de la Meuse, sous le coteau du Bois-Chenu |
| `km-187.jpg` (km 187,4) | Les remparts de Langres, la ville close à droite, le vide à gauche |
| `km-209.jpg` (km 209) | Le château de Piépape, au-dessus de la Vingeanne |
| `km-241.jpg` (km 241,1) | L'endroit le plus lourd : le bois après Fontaine-Française |

Les défauts qui se voient, hors de ce qu'une route a le droit de modifier :

1. **Un bloc vert sombre au bord de la Moselle** (`km-025.jpg`) : un petit bois lointain, dessiné comme une boîte tant qu'on n'est pas près.
2. **Des rubans clairs sur l'eau** de la Meurthe, de la Moselle, du Madon et de la Meuse : l'axe du cours d'eau, dessiné à la surface. D'autres routes signalent le même défaut.
3. **Les monuments sont des immeubles à fenêtres** : ni le château de Fontaine-Française, ni celui de Piépape, ni la cathédrale de Langres ne se reconnaissent à coup sûr.
4. **Le Point Triple est un champ nu** (km 165,1) : rien ne dit qu'on est sur le partage de trois mers. C'est le cœur de la route ; il mériterait un objet ou un mot.

## Choix de l'agent

- Tout le tracé : la Meuse et Langres plutôt que la Moselle et les Vosges, et le détour par la colline de Sion et Domrémy.
- L'arrivée à Dijon par l'est, dans le sens où l'on repart.
- Les treize villages, leurs places, et les douze noms qui ne sont pas à un nœud.
- Treize villages au lieu de douze, pour en donner un à Domrémy, à Bourmont et au Point Triple.
- Rien n'a été retouché pour cacher les défauts ci-dessus.

## Doutes

- **Les passages d'un fleuve à l'autre** (km 53 à 69 et km 157 à 175) n'ont pas de rivière : c'est pour cela que la part suivie est à 61 %.
- **La descente dans les deux vallons d'après Vaudémont**, à la pente maximale et à plus de 100 m du sol : à juger en volant.
- **Les 78 m sous les cimes au km 154,2** : l'abeille frôle ou traverse un bois. Aucun toit, mais cela se verra peut-être.

## Ce qui n'est pas vérifié

- La nouvelle place de Vraine-au-Miel n'a pas été relue par un autre agent.
- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone. Entre les images, seuls les chiffres ont été contrôlés.
- L'arrivée elle-même : la dernière image est au km 275, à 1 km du bout. La place de la Libération n'a pas été vue.
- Les arbres dans l'eau n'ont pas été comptés sur toute la route, seulement cherchés sur les images. Les fosses et les pics du relief loin de la ligne n'ont pas été cherchés.
- Les ponts coupés par le bord d'un carreau, qui se dessinent en V, n'ont pas été cherchés.
- Les faits dits de mémoire : la coutellerie de Langres, les pertes de la Meuse, la commanderie de la Romagne, les voix de Domrémy.
- Que les noms de villages ne soient pas déjà ceux de vrais lieux : aucune recherche n'a été faite. Ils sont uniques dans le réseau, routes voisines comprises.
- Les images sont de jour, sans nuit ni pluie, prises sur une machine chargée : leurs temps d'image ne disent rien d'un téléphone.

## À reporter dans les fichiers communs

- `referentiel/SOURCES.md` : le paragraphe `nancy-dijon/`, depuis `referentiel/lignes/nancy-dijon/sources.md` ; les totaux de `carreaux/` et `lointain/` (+ 847 et + 61, moins ce que
  les routes voisines auront apporté d'ici là) ; et la ligne « `nancy-dijon/villages.json` et `sites.json` : villages inventés pour Hyperbzz ; places calculées depuis les carreaux
  par `outils/villages.mjs` ». Une ligne au tableau des corrections du relief : `879_6719`, bord nord, 340 m à l'est
  du coin, 244,6 m avant, 244,5 m après.
- `referentiel/reseau.json` : Nancy → Dijon, à passer à l'état fait ; 276,0 km tracés pour 183,2 inscrits.
- `docs/passation.md` : l'état de la route.
- Les traductions : les noms des lieux et des villages, si le jeu les affiche.
