# Rapport de `metz-nancy`

**La route est tracée, fabriquée et habitée** : 74,3 km, 240 carreaux, quatre villages. `make.py trace` ne reproche rien, aucune vue ne dépasse le budget du moteur au pas de 100 m,
et le raccord de Nancy tourne de 17 degrés. Aucun défaut critique vu. Le détail des lieux est dans `referentiel/lignes/metz-nancy/feuille-de-route.md`.

L'idée : remonter la Moselle d'un perchoir à l'autre. Le fleuve reste en bas ; au-dessus se suivent le coteau de Scy, Prény, la butte de Mousson, Liverdun et l'Avant-Garde.

## Les mesures du contrôle (`make.py trace`)

| Mesure | Valeur | Limite |
|---|---|---|
| Longueur | 74,3 km, 1,57 fois le vol d'oiseau | 1,15 à 1,6 |
| Plus long passage tout droit | 1 950 m | 2 000 m |
| Part qui suit un fil, villes à part | 66 % | 60 % au moins |
| Traversées de ville | 4,2 %, soit 3,1 km : Pont-à-Mousson et Nancy | 20 % |
| Lieux remarquables | 40, en 32 endroits : un tous les 2,3 km | un tous les 15 km |
| Plus long passage sans lieu | 7 km | 30 km |

Les fils, qui se recouvrent par endroits : la Moselle canalisée 35 %, la Moselle 32 %, le canal de la Marne au Rhin 17 %, la Meurthe 12 %, le ruisseau d'Esch 10 %, le canal de la
Moselle 3 %, le ruisseau de Beaume Haie 3 %. Le ruisseau de Moulon est longé moins de 2 km : il ne compte pas.

La route couvre un seul tronçon du réseau, Metz → Nancy : km 0 à 74,3. Ses étapes nommées :

| De | À | Kilomètres | Longueur |
|---|---|---|---|
| Metz | Ars-sur-Moselle | 0 à 11,8 | 11,8 |
| Ars-sur-Moselle | Prény | 11,8 à 23,9 | 12,1 |
| Prény | Pont-à-Mousson | 23,9 à 35,9 | 12 |
| Pont-à-Mousson | Liverdun | 35,9 à 57,5 | 21,6 |
| Liverdun | Pompey | 57,5 à 64 | 6,5 |
| Pompey | Nancy | 64 à 74,3 | 10,3 |

Le plus fort virage fait 41 degrés en 100 m, au km 43,6.

## Le profil du vol

Le vol va de 182 à 337 m d'altitude, le plus haut au km 34,5, sur la butte de Mousson ; environ 1 090 m de montée en tout.

- **Aucun pic étroit, aucune marche.** Les bosses sont le vrai relief : le coteau de Scy (km 5 à 6), Prény (km 24), la butte de Mousson (km 34,5), le plateau de Haye (km 47,5 à 56), le flanc de
  l'Avant-Garde (km 62).
- **Quatre plongées à la pente maximale, 15 %**, toutes voulues : vers Moulins (km 6,1), de Mousson à Pont-à-Mousson (km 35,2 à 35,6), sur la Moselle à Liverdun (km 56,5) et de l'Avant-Garde à
  Pompey (km 62,9 à 63,2). Les montées de Prény, de Mousson et de l'Avant-Garde atteignent aussi 15 %.
- La hauteur médiane au-dessus du sol est de 26 m. L'abeille passe 45 m sur 3 km en tout, jusqu'à 81 m au km 56,4 à 57,1, là où le plateau tombe sur la Moselle.
- **16 m sous une cime**, au km 6,53, de 3,8 m au plus : un arbre près du vieux pont de Moulins. Mineur, laissé tel quel. Aucun toit traversé.

Les trois endroits à regarder, dans les carreaux :

| Km | Quoi | Vu |
|---|---|---|
| 0,45 | Le bâtiment de 27 m, à Metz | Son toit est à 4,4 m sous la ligne, à 209 m d'altitude pour 213,4 : on le frôle, on ne le traverse pas |
| 36,2 | La cheminée de Pont-à-Mousson | Elle n'est pas dans les carreaux. Le vol est à 213,6 m ; rien ne dépasse 206 m à moins de 60 m de côté |
| 70,1 | Les mâts du stade de Champigneulles | Ils ne sont pas dans les carreaux. Les arbres montent à 211 m, le vol est à 219,5 m, sans bosse |

## Le raccord

`raccords.py` : `metz-nancy` arrive au cap 158, `nancy-dijon` repart au cap 174, soit **17 degrés** pour 30 voulus et 60 permis. Aucune route n'arrive à Metz.
En hauteur, on arrive à 229,9 m et `nancy-dijon` repart à 227,1 m : une marche de 2,8 m, à noter.

## Ce qui est fabriqué

| | |
|---|---|
| Ligne | 745 points ; 94 communes, 75 reliefs, 155 bâtiments, 53 eaux |
| Emplacements d'objets | 295 (80 berges, 40 toits, 175 arbres) ; plus grand écart 1 596 m, à partir du km 48,2, sur le plateau |
| Carreaux | 240 : 231 faits pour cette route, 9 partagés avec `nancy-dijon`, autour de Nancy |
| Carrés lointains | 66 : 22 faits, 44 déjà dans `dev` |
| Poids | 18,8 Mo (18,1 de carreaux, 0,7 de lointain), dont **16,9 Mo ajoutés, soit 0,23 Mo par km** |
| Carreau le plus lourd | `932_6895`, à Metz : 254 Ko |

LiDAR HD : aucun trou. Aucun carreau retouché à la main. Les dates sont dans `referentiel/lignes/metz-nancy/sources.md`.

Durées : la dernière reprise de la ligne a pris 1 min, celle des carreaux 10 min, pour les 46 qui manquaient. Les reprises d'avant ne sont pas comptées.

## Les gares

Quatre villages, avec des écarts de 15,7 ; 19,2 ; 22,5 et 16,9 km ; le tableau est dans la feuille de route. `node outils/villages.mjs metz-nancy --controle` : « 4 villages, every check holds ».

| | En bas | Entre deux | En l'air | Une même sorte | Sortes différentes |
|---|---|---|---|---|---|
| Obtenu | 2 | 1 | 1 | une fois | 4 |
| Règle, 4 à 7 villages | 1 au moins | 1 au moins | 1 au plus | deux fois au plus | 3 au moins |

`planchers.mjs`, l'outil d'atelier hors du dépôt qui compare chaque plancher aux cimes et aux toits, dit « free » partout :

| Km | Village | Sorte | Vue au-dessus des cimes | Maisons | Boîtes, 320 au plus | Autoroute ou quatre voies la plus proche |
|---|---|---|---|---|---|---|
| 0 | Pierre-de-Miel (Metz) | sur pilotis | 2,9 m | 7 | 280 | 739 m |
| 15,72 | Gloriette-de-Cire (Corny-sur-Moselle) | sur les toits | 1,9 m | 7 | 246 | 5,2 km |
| 34,9 | Lumière-de-Cire (Mousson) | en l'air | 18,2 m | 3 | 167 | 990 m |
| 57,38 | Ville-Haute-au-Nectar (Liverdun) | barge | 1,6 m | 7 | 241 | 6 km |

- **Les voisins** : aucune route n'arrive à Metz. Le dernier village est une barge ; le premier de `nancy-dijon` est sur les toits.
- **Le réseau** avec cette ligne : 48 % en bas, 39 % entre deux, 13 % en l'air, dans la fourchette. Aucun `mast` : les dix permis sont pris. Le test « the network balances » passe.
- **Vues de dessus, toutes regardées** : à Metz et à Liverdun, tous les planchers sont sur l'eau ; à Corny, tous sont sur le même grand toit, sauf un bord de la maison 5, qui dépasse au-dessus du vide ; à Mousson, à 20 m au-dessus du pré, loin des arbres.
- **Ce qui n'a pas tenu** : un village à Prény (km 24), entre Corny et Mousson, à moins de 15 km des deux.
- **À noter** : à Metz la ligne est à 40 m de l'eau, la descente fait 38 m ; à Corny les maisons 6 et 7 sont sur une partie basse du toit, 5,5 m sous leur plancher.
- **Aucune sorte neuve** proposée, aucun emblème.
- **Vus dans le jeu**, à la descente, à l'arrêt et de dehors : les quatre villages et la gare d'arrivée, à Nancy.
- **À Liverdun, la gare a reculé de 80 m**, du mètre 57 460 au mètre 57 380. Vu dans le jeu, la Moselle y était en pente, de 2,6 m sous le village : l'eau recouvrait la barge, et l'auberge et trois maisons
  sortaient de l'eau sans plancher. Au nouvel endroit la pente est de 0,1 m et la barge flotte entière. Même sorte ; revu dans le jeu.
- **À Metz, un défaut reste** : la tour est à 7 m du quai, et le moteur ne dessine pas de passerelle entre les deux pour un village sur pilotis. Le nœud ne bouge pas. La corniche, seule autre sorte avec
  l'air, a été essayée dans le jeu : son rail cache l'abeille à la descente et le village se vide à l'arrêt. Les pilotis sont gardés.
- **Pas vérifié** : l'absence d'un lieu réel du même nom n'a pas été cherchée.

## Le budget du moteur

Mesuré le 2026-12-29 par `budget-ligne.mjs` sur toute la ligne, au pas de 100 m : 744 lieux sur cinq tailles d'écran, puis 188 lieux pendant qu'un niveau de détail en remplace un autre.
**0 vue au-dessus** de 450 000 triangles ou de 150 appels.

| Pire vue | Valeur | Où |
|---|---|---|
| Triangles | 362 580 | km 71,6, carreau `933_6850`, ordinateur et téléphone couché : l'entrée de Nancy par la Meurthe |
| Appels de dessin | 129 | km 5,9, carreau `927_6894`, ordinateur et téléphone couché : le coteau de Scy |
| Triangles, pendant un changement de niveau | 338 350 | km 71,6 |

Cent mètres laissent passer des pointes, et cette mesure ne compte que la vue habituelle.

## Ce qui se voit dans le jeu

Treize images prises au moteur le 2026-12-29 (km 0,3, 2,2, 11,7, 16,4, 23,7, 34,6, 35,9, 43, 57,4, 62,6, 71,6 et deux fois 73,3), toutes regardées ; six sont ici. Aucun trou dans le sol, aucun
bâtiment flottant, aucun arbre au milieu de l'eau, aucune erreur de console.

| Image | Ce qu'on voit |
|---|---|
| `km-016.jpg` (km 16,4) | La Moselle qui se partage devant Novéant, entre ses deux côtes ; un pointillé blanc au milieu de chaque bras |
| `km-024.jpg` (km 23,7) | Prény : les maisons du village, les arbres sur la pente, un grand bâtiment en haut |
| `km-036.jpg` (km 35,9) | Pont-à-Mousson et ses quais, en traversant la Moselle |
| `km-057.jpg` (km 57,4) | Liverdun : la ville haute sur son rocher, à gauche, une longue forêt en face |
| `km-063.jpg` (km 62,6) | Le bois de l'Avant-Garde, Pompey et la Moselle en bas |
| `km-072.jpg` (km 71,6) | L'endroit le plus lourd en triangles : la Meurthe et les toits de Nancy |

La carte entière est dans `carte.jpg`, le profil dans `controle.jpg`.

## Les doutes

- **Un pointillé blanc au milieu de la Moselle** (km 16,4 et 35,9) : le même défaut du moteur que sur le Verdon, déjà dit dans le rapport de `nice-valensole`. Rien à corriger dans les données.
- **Un arbre de 49,5 m au km 66,6**, à 174 m de la ligne : sans doute un pylône de la ligne à haute tension croisée au km 66,8. Un autre, de 38 m, au km 6,5, à 47 m : non identifié.
- **Au km 2,2**, un arbre se dresse tout au bord de l'eau, le pied presque dedans.
- **Les monuments sont dessinés comme des immeubles** : à Prény la forteresse, à Liverdun les châteaux ne se reconnaissent pas à coup sûr. C'est le moteur, pas la route.

## Choix de l'agent

- Tout le tracé, et d'abord les quatre perchoirs, puis la vallée de l'Esch au lieu de l'usine de Pont-à-Mousson et de la centrale de Blénod.
- Les places, les sortes et les noms des trois villages du milieu.
- Les six images : cinq beaux lieux et l'endroit le plus lourd en triangles.

## Ce qui n'est pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone. Entre les images, seuls les chiffres ont été contrôlés.
- **Le dernier kilomètre n'a pas été vu en vol**, seulement depuis la gare d'arrivée : l'outil des captures s'arrête 1 km avant le bout. Le palais ducal, la place de la Carrière et la place Stanislas sont donc à regarder.
- Les vues tournées par la joueuse ou le joueur n'ont pas été comptées dans le budget.
- Les images sont en rendu logiciel, de jour : ni nuit, ni pluie. Leurs temps d'image ne disent rien d'un téléphone.
- Ce que la feuille de route cite de mémoire, listé à sa fin, et la pierre jaune de Metz, dans le nom du premier village.

## À reporter dans les fichiers communs

- `referentiel/reseau.json` : Metz → Nancy, fabriquée, à relire ; **74,3 km** au lieu de 49,8.
- `referentiel/SOURCES.md` : les éditions de `sources.md`, et la ligne « `metz-nancy/villages.json`, `sites.json` : villages inventés pour Hyperbzz ; places calculées depuis les carreaux par
  `outils/villages.mjs` ».
- `docs/passation.md` : la route est fabriquée, avec ses villages.
