# Rapport de `clermont-saint-etienne`

La route est faite, relue, corrigée, refaite, puis relue de nouveau et approuvée : ligne, 491 carreaux, 93 carrés lointains, huit villages, documents. `make.py trace` ne reproche rien, les deux nœuds sont bien
pris, aucun toit n'est traversé et aucune vue ne dépasse le budget du moteur. Ce que l'agent principal doit savoir :

1. **Des nuages sur la ligne, du km 89,2 au km 104,3.** Le moteur les pose entre 1 050 et 1 500 m d'altitude, et l'abeille y vole. C'est le moteur, pas la route.
2. **La montée à Pierre sur Haute se fait loin du sol**, jusqu'à 229 m au km 91,6 : le vol ne monte pas à plus de 15 %.

L'idée : sauter de butte en butte, du plateau de Gergovie au pic de Saint-Romain-le-Puy, par-dessus le toit du Forez, jusqu'aux deux buttes jumelles du puits Couriot.

## Ce que la relecture a fait changer

| Point de `relecture.md` | Ce qui est fait |
|---|---|
| Critique : le trou du relief au km 10,14 | Bouché à la main, quatre points de `710_6511` (voir `sources.md`). Les images des km 10 et 10,1 ne montrent plus de fosse. `lieux.json` annonçait environ 98 m de dénivelé dans ce kilomètre ; il en dit 75,9 |
| Important : l'épingle de Vertolaye | Remplacée par une seule courbe de 312 m de rayon, 23 degrés en 100 m au plus. La route perd 0,7 km : tout ce qui suit le km 82 a glissé |
| Mineur 1 : la montée loin du sol | Reste : 229 m au km 91,6. La route n'a pas été rallongée |
| Mineur 2 : la cascade de Chorsin | Reste : survolée à près de 200 m (km 98,3). La feuille de route le dit |
| Mineurs 3 et 4 : les usines de Vertolaye et du Pont du Diable | Restent : la feuille de route les dit |
| Mineur 5 : les installations militaires de Pierre sur Haute | La feuille de route dit que rien ne les distingue d'un hameau |
| Mineur 6 : la tour du Crêt Maréchal | Retirée des lieux |
| Mineur 7 : du lac à Saint-Étienne, la partie la plus faible | Reste, du km 153 au km 164. La feuille de route le dit |
| Mineur 8 : les nuages à hauteur de vol | Reste : moteur |
| Mineurs 9 et 10 : `reseau.json`, les gares | À l'agent principal pour le premier (plus bas) ; les gares sont posées |

Cinq petits écarts de 10 à 30 m, aux km 1,2, 1,7, 37,9, 143 et 159, passent maintenant à côté des toits. Roche-la-Molière et Saint-Étienne sont deux traversées de ville au lieu d'une.

## Les mesures du contrôle (`make.py trace`)

| Mesure | Valeur | Limite |
|---|---|---|
| Longueur | 165,4 km, 1,53 fois le vol d'oiseau | 1,15 à 1,6 |
| Plus long passage tout droit | 1 850 m | 2 000 m |
| Part qui suit un fil | 70 % hors des villes, 66 % avec elles | 60 % au moins |
| Traversées de ville | 9,4 km, soit 5,7 % : Clermont (km 0 à 6,1), Roche-la-Molière (km 158,6 à 159,5), Saint-Étienne (km 162,8 à 165,4) | 20 % |
| Lieux remarquables | 51, en 49 endroits : un tous les 3,4 km | un tous les 15 km |
| Plus long passage sans lieu | 10,8 km, de Mauzun au moulin de Dore | 30 km |

Les fils : le canal du Forez 17 %, la Dore 14 %, le Vizézy 10 %, le ruisseau de Vertolaye 6 %, la Loire 6 %, l'Auzon 5 %, l'Allier 5 %, le Miodet 4 %, le Jauron 2 %.
Aucune droite n'a eu besoin d'une ligne dans `ALLOWED`.

La route couvre un seul tronçon de `reseau.json`, Clermont-Ferrand → Saint-Étienne : **du km 0 au km 165,4**. Elle passe par le Forez, pas par Ambert.

**Les caps aux nœuds** (`raccords.py` ; entre le nœud et le point à 100 m ; 30 degrés au plus, 60 en limite dure) :

| Nœud | On arrive par | On repart par | Virage |
|---|---|---|---|
| `clermont` | `limoges-clermont`, cap 119 | cette route, cap 124 | **5 degrés** |
| `saint-etienne` | cette route, cap 158 | `saint-etienne-vienne`, cap 172 | **14 degrés** |

`saint-etienne-vienne` est dans `dev`. `limoges-clermont` n'est pas finie : son angle vaut pour son tracé du 2026-12-28.

**Les virages.** La ligne tourne de plus de 30 degrés en 100 m à 87 endroits, presque tous dans les méandres de la Dore, du Miodet et de la Loire. Les plus forts : 75 degrés au
km 74,4, 59 au km 68,4, 58 au km 65,5, 56 au km 150. Là, c'est la rivière qui tourne.

## Le profil du vol

Regardé sur `controle.jpg`, en grand aux passages refaits, puis relu sur les carreaux. Le vol va de 341 à 1 640 m, avec 4 111 m de montée en tout. La hauteur médiane au-dessus du
sol est de 35 m, la plus petite de 5,5 m, sur le lac au km 151,6.

- **Aucun pic, aucune marche, aucune plongée** aux passages refaits : la pente du vol ne dépasse jamais 15 m pour 100 m, et aucun point ne dépasse seul ses voisins de plus de 6 m.
- **À La Roche-Blanche** (km 10,1) : elle est à 54 m du sol et descend sans creux. **À Vertolaye** (km 82 à 83) : de 26 à 37 m.
- **Dans les bois** : elle ne passe sous la hauteur médiane d'un bois que sur 15 m, de 0,6 m au plus, au Petit Mauzun (km 46,3).
- **Au-dessus des toits** : `toits.mjs` compte zéro toit traversé. La plus petite marge au-dessus d'un haut de mur est de 6,5 m, au km 3.
- **Le barrage de Grangent** (km 148,7) : elle le passe à 28 m au moins au-dessus du lac.

12,6 % de la route est à plus de 60 m du sol, et 7,9 km à plus de 100 m. Les plus hauts passages :

| Passage | À plus de 60 m du sol | Le plus haut |
|---|---|---|
| La montée à Pierre sur Haute | km 88,9 à 92,5 | **229 m au km 91,6** |
| La montée au puy de Saint-Romain, depuis l'Allier | km 26 à 28,6 | 209 m au km 27 |
| La cascade de Chorsin | km 97,8 à 98,7 | 197 m au km 98,3 |
| La descente de Pierre sur Haute | km 93,9 à 95,3 | 152 m au km 94,7 |
| La montée du lac au crêt Tharraud | km 154,2 à 154,8 | 133 m au km 154,6 |
| La montée à Gergovie, puis la descente | km 6 à 7,1, puis 9,1 à 10 | 129 m au km 6,7 |
| Des buttes jumelles à la ville | km 164,1 à 164,7 | 115 m au km 164,3, au-dessus du puits Couriot |

## Ce qui est fabriqué

| | |
|---|---|
| Ligne | 1 656 points ; 317 communes, 166 reliefs, 139 bâtiments, 42 eaux |
| Emplacements d'objets | 574 (105 berges, 47 toits, 422 arbres), au moins 101 demandés |
| Carreaux | 491, 35,7 Mo : 481 nouveaux, 10 partagés avec `saint-etienne-vienne`, déjà dans `dev` |
| Carrés lointains | 93 : 36 nouveaux, 57 partagés avec `dev` |
| Poids ajouté à `dev` | 34,7 Mo (34,3 de carreaux, 0,4 de lointain), soit **0,21 Mo par km** |
| Carreau le plus lourd | `808_6483`, à Saint-Étienne : 253 Ko |
| Durées | ligne : 38 s la première fois mesurée, données déjà là ; carreaux : environ deux heures en plusieurs essais, coupés par des 502 passagères de l'IGN |

- **LiDAR HD** partout, sauf dans une partie de sept carreaux, comblée par le MNS corrélé : km 92,4 à 93,3, km 118,8 à 119,9, km 151,5 à 151,8. Aucun arbre inconnu.
- **Cinq altitudes corrigées à la main**, dans `773_6502` et `710_6511` : le détail est dans `sources.md`.
- **Le plus grand écart sans emplacement d'objet est de 4 309 m, à partir du km 91,4** : dix minutes de vol à 25 km/h, sur la montée puis les chaumes nues de Pierre sur Haute. Le village du
  km 93,3 le coupe. Deux autres : 3 744 m à partir du km 84,3 et 3 285 m à partir du km 54,4. À l'agent principal de dire si c'est trop.

## Le budget du moteur

Mesuré par `budget-ligne.mjs` au pas de 100 m, avec le moteur de `dev` du 2026-12-28 : 1 655 lieux, sur cinq tailles d'écran, puis 394 lieux pendant qu'un niveau de détail
en remplace un autre. **0 vue au-dessus** de 450 000 triangles ou de 150 appels.

| Pire vue | Valeur | Où |
|---|---|---|
| Triangles | 385 375 | km 101,4, carreau `770_6503`, ordinateur : les bois de la montagne de Courreau |
| Appels de dessin | 136 | km 43,5, carreau `729_6511`, ordinateur : le vallon boisé du Jauron |

## Les gares

Huit villages, plus l'arrivée. Le tableau et les raisons sont dans la feuille de route. `node outils/villages.mjs clermont-saint-etienne --controle` : « 8 villages, every check holds ».

| Km | Village | Sorte |
|---|---|---|
| 0 | Cratère-au-Miel, à Clermont-Ferrand | `roofs` |
| 24,6 | Source-aux-Butineuses, à Mirefleurs | `stilts` |
| 48,1 | Donjon-de-Propolis, à Mauzun | `ledge` |
| 72,9 | Dore-en-Miel, à Olliergues | `canopy` |
| 93,3 | Chaume-aux-Pollens, à Pierre sur Haute | `clearing` |
| 111,6 | Balcon-aux-Alvéoles, à Essertines | `air` |
| 128,7 | Pic-du-Dard, à Saint-Romain-le-Puy | `roofs` |
| 148,8 | Barrage-de-Cire, au barrage de Grangent | `barge` |
| 165,4 | Puits-de-Propolis, à Saint-Étienne | arrivée |

**Répartition** : 38 % en bas, 50 % entre deux, 13 % en l'air, sept sortes différentes, la même deux fois au plus. Dans la fourchette partout. Un seul écart à la proposition de l'outil :
`roofs` au lieu de `canopy`, à Clermont.

**Ce qui n'a pas tenu, ou se paie :**

- **Le Pont du Diable** (km 67,5) et **Busséol** (km 30,5) n'ont pas de village : Busséol est trop loin de Clermont pour être le deuxième, et le pont est à côté d'une usine.
- **Pic-du-Dard est sur le toit d'une usine** : 4 600 m² de toit, sans arbre. C'est le meilleur endroit en face du pic, pas le plus joli.
- **À Clermont, l'outil propose des sortes que les tests refusent.** Avec `canopy` et avec `clearing`, `--controle` est vert, mais `outils/villages.test.mjs` est rouge : le bas du trajet
  est à 1 m dans une cime (« clermont, floor 9: -0.99 m »), ou un arbre bouche la vue de derrière (« turned by -180°, from 6 m: -7.21 m »). La première gare ne bouge pas : `roofs`, qui
  passe tout, avec une passerelle de 18 m. À l'agent principal de dire si `--controle` et `--options` doivent refuser ces deux cas. L'air, lui, n'y a pas de place.
- À Dore-en-Miel, la maison 4 n'a que 1,1 m de vide au point le plus bas.
- À Donjon-de-Propolis, la passerelle fait 8 m et le trajet 51 m : le village est loin sous la gare. Au Pic-du-Dard aussi, 49 m.
- La règle « jamais deux fois la même sorte de suite » n'est pas vérifiable à Clermont : aucune route finie n'y arrive. Le dernier village de `limoges-clermont` ne devra pas être `roofs`.

Les huit vues de dessus (`--image`) ont été regardées ; aucun village n'a été vu dans le jeu. Aucune sorte neuve proposée, aucun emblème.

## Ce qui se voit dans le jeu

Dix-sept images prises au moteur après la reprise, toutes regardées, surtout aux passages refaits ; cinq sont ici, avec `km-030.jpg`, gardée d'avant : ni son kilomètre
ni sa vue n'ont bougé (son panneau dit encore 166,1 km). Aucun trou dans le relief, aucun bâtiment flottant, aucune erreur de console.

| Image | Ce qu'on voit |
|---|---|
| `km-030.jpg` (km 30,2) | Busséol sur sa butte, et la Limagne derrière |
| `km-082.jpg` (km 82,35) | La nouvelle courbe de Vertolaye : la Dore, le village à droite, la grande usine à gauche |
| `km-101.jpg` (km 101,4) | L'endroit le plus lourd : les bois au bord des hautes chaumes |
| `km-129.jpg` (km 128,7) | Le pic de Saint-Romain-le-Puy, au milieu de la plaine |
| `km-148.jpg` (km 148,4) | Le barrage de Grangent : la Loire en bas, le lac en haut |
| `km-164.jpg` (km 164,2) | Saint-Étienne, vue de plus de 100 m au-dessus du puits Couriot |

Les défauts qui se voient, hors de ce qu'une route a le droit de modifier :

1. **Les nuages à hauteur de vol** (km 89,2 à 104,3). `moteur/src/scene/sky.ts` leur donne une altitude absolue, de 1 050 à 1 500 m. Avant la reprise, une surface blanche cachait tout le
   premier plan d'une image, sans doute un nuage. Le remède serait de compter leur hauteur depuis le vol ou le sol.
2. **Des arbres dans l'eau.** 4 400 arbres isolés sur 368 198 (1,2 %) sont dans une surface d'eau de la BD TOPO, surtout dans les gravières de l'Allier (km 20 à 27) et sur la Loire à
   Saint-Rambert (km 143 à 144).
3. **Le lac de Grangent** porte des files de petites boules vertes : sans doute des bateaux ou des bouées que le LiDAR a vus (non vérifié).
4. **L'eau en pente.** Le relief varie de plus de 10 m sous l'eau de la Dore (`749_6508`, km 74 ; `745_6511`, km 67,1 ; `750_6507`, km 74,7), sous une retenue à 650 m de la ligne
   (`733_6512`, km 48,5) et sous des gravières (`717_6513`, km 20,8). Pour la Dore, c'est en partie la vraie pente de la rivière.
5. **Des rubans clairs sur l'eau** de l'Allier et du lac : l'axe du cours d'eau, dessiné à la hauteur de la surface. D'autres routes signalent le même défaut.
6. **Des arbres accrochés au mur du barrage de Grangent**, avec des troncs démesurés, et un mur en dents de scie (`km-148.jpg`).
7. **L'église du pic de Saint-Romain et les tours de Mauzun et de Grangent** sont dessinées comme des immeubles à fenêtres : on ne reconnaît ni l'église, ni les ruines.

## Choix de l'agent

- Tout le tracé, et d'abord le passage par le Forez au lieu d'Ambert : il donne Pierre sur Haute, le Vizézy et Montbrison.
- Le détour, 1,53 fois le vol d'oiseau, dépensé en buttes : Gergovie, Saint-Romain, Busséol, Mauzun, le pic, le mont Salson.
- L'arrivée à Saint-Étienne par la place Jacquard et le nord-ouest, pour repartir sans demi-tour.
- `saint-etienne-vienne` repart de la même place : les deux routes ne partagent que le nœud.
- Les huit villages, leurs places, et les sept noms qui ne sont pas à un nœud.
- Ni un arbre, ni un bâtiment retouché pour cacher les défauts ci-dessus.

## Doutes

- **La montée à Pierre sur Haute** (km 88,9 à 92,5) : à 229 m du sol, on perd le ras des arbres juste avant le plus beau lieu. À juger en volant.
- **Le Pont du Diable** (km 67,5) est annoncé par le toit d'une grande usine : la gorge n'est pas sauvage ici.
- **La grande usine de Vertolaye** se voit maintenant à gauche, tout au long de la courbe (`km-082.jpg`).
- **Le canal du Forez** fait 17 % de la route : c'est la partie la plus plate. Le contrôle l'accepte.
- **Le plateau de Gergovie** (km 8,5) est une prairie nue dans le jeu : rien n'y dit l'oppidum.

## Ce qui n'est pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone. Entre les images, seuls les chiffres ont été contrôlés.
- L'arrivée elle-même : la dernière image est à 1,2 km du bout. La place Jacquard et la cathédrale Saint-Charles n'ont pas été vues.
- Que les buttes soient d'origine volcanique, et que « les Jumeaux de Michon » soient les deux terrils du puits Couriot : l'IGN les range seulement parmi les sommets.
- L'identité des neuf édifices que l'IGN laisse sans nom ; le nom donné ici vient du lieu où ils sont.
- Que les noms de villages ne soient pas déjà ceux de vrais lieux : aucune recherche n'a été faite.
- Les images sont de jour, sans nuit ni pluie, prises sur une machine chargée : leurs temps d'image ne disent rien d'un téléphone.
- Aucune photo aérienne n'a été comparée au jeu.
- Après la seconde relecture, seules les communes de deux villages ont changé (Mirefleurs au km 24,6, Saint-Just-Saint-Rambert au km 148,8) : les gares n'ont pas bougé.

## À reporter dans les fichiers communs

- `referentiel/SOURCES.md` : le paragraphe `clermont-saint-etienne/`, depuis `referentiel/lignes/clermont-saint-etienne/sources.md` ; les totaux de `carreaux/` et `lointain/`
  (+ 481 et + 36, moins ce que les routes voisines auront apporté d'ici là) ; les cinq lignes de `773_6502` et `710_6511` au tableau des corrections ; et la ligne
  « `clermont-saint-etienne/villages.json` et `sites.json` : villages inventés pour Hyperbzz ; places calculées depuis les carreaux par `outils/villages.mjs` ».
- `referentiel/reseau.json` : Clermont-Ferrand → Saint-Étienne, à passer à l'état fait ; 165,4 km tracés pour 113,4 inscrits.
- `docs/passation.md` : l'état de la route, et les nuages à hauteur de vol sur les routes de montagne.
- Les traductions : les noms des lieux et des villages, si le jeu les affiche.
