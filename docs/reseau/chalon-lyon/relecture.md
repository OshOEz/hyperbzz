# Relecture de `chalon-lyon`

Faite le 2026-12-29 sur le commit `13d8acb0`, par un relecteur qui n'a pas tracé la route. **Verdict : approuvée.** Aucun défaut critique, aucun défaut important, huit mineurs.

## Défauts

### Critiques

Aucun.

### Importants

Aucun.

### Mineurs

1. **Km 180,2, l'arrivée à Lyon : virage de 31°** (cap 139° à l'arrivée, 170° au départ de `lyon-valensole`), pour 30° souhaités et 60° en limite dure. Le rapport le dit.
2. **La feuille de route et le rapport disent qu'une seule sorte de village s'écarte de ce que propose l'outil, à Saint-Bernard. Ce n'est plus vrai.** Aujourd'hui, `--options` propose bien des toits
   à Saint-Bernard, et cinq autres sortes diffèrent : Chalon (`barge` proposé, `stilts` écrit), Solutré au km 83,7 (`clearing`, `ledge`), Varennes (`stilts`, `barge`), Montmerle (`barge`, `stilts`),
   Neuville (`stilts`, `barge`). Le cahier n'en permet qu'une. Classé mineur, parce que quatre des cinq échangent deux sortes d'eau du même étage, que le contrôle est vert, et que la proposition de l'outil est moins
   bonne : 60 % en bas et 30 % entre deux, hors de la fourchette, contre 50 % et 40 % ici. Il faut garder les sortes et corriger les deux textes.
3. **Km 60,1 et 60,8, les méandres de la Grosne** : 77° et 66° de virage en 100 m. Au km 37,2, dans le vallon de la Natouze, 58°. Le rapport le dit. À juger en volant.
4. **Km 25,5 à 25,8, sur la Saône** : un crochet sans raison visible sur la carte. Le cap passe de 235° à 187° en 200 m, puis revient à 203°, au milieu d'une rivière presque droite. Le rapport ne le dit pas.
5. **Km 168,6 à 169,9 : jusqu'à 155 m au-dessus du sol** (km 169,6), avant le mont Cindre. Couzon et Saint-Romain se voient de haut. C'est la pente permise qui l'impose, et le rapport le dit.
6. **Km 8,3 à 17,5 : 9,2 km sans emplacement d'objet**, au milieu de la Saône. Le deuxième écart, de 5,8 km à partir du km 100,2, n'est pas dans le rapport.
7. **Les six images datent d'avant le filtre des faux arbres.** Celle du km 178 montre encore des arbres sur la passerelle. Les images des km 131,3 et 170 ont été prises avec des carreaux
   manquants pendant 10,5 % et 19 % du temps : la machine était chargée, aucun trou ne s'y voit.
8. **Km 139,7 : le château de Fléchères, à 799 m, est manqué**, alors que la ligne passe à 129 m d'un château sans nom, 700 m plus loin. Voir « Le tracé ».

## Ce qui a été vérifié

### 1. Le contrôle du tracé

`make.py trace chalon-lyon` : code 0, aucun reproche. Toutes les mesures du rapport sont retrouvées : 180,2 km, 1,59 fois le vol d'oiseau, 1 950 m au plus tout droit, 62 % sur les fils
(63 % avec les villes), 12,6 km de ville (7 %), 75 lieux en 71 endroits, 13,5 km au plus sans lieu.

`raccords.py` donne les caps du rapport : 13°, 19° et 18° à Chalon, 31° à Lyon.

`node outils/check.mjs` : vert.

### 2. Le tracé, regardé par morceaux de 25 km

Ce n'est pas une règle posée sur la carte. La route a une idée, qu'on lit d'un coup d'œil : la rivière, quittée deux fois pour la pierre puis pour la vigne. Brancion, Cluny, les deux roches, la Madone de Fleurie, la boucle
d'Anse et les monts d'Or changent vraiment le paysage. Le passage le plus monotone est la Saône du km 5 au km 17 ; du km 129 au km 168, les îles, les châteaux et les changements de rive l'animent.

Les beaux lieux laissés à moins de 5 km, cherchés dans la BD TOPO :

| Km | Lieu | Distance | Avis |
|---|---|---|---|
| 139,7 | Château de Fléchères | 799 m | Le seul vrai regret : un grand château, tout près. Un écart de 500 m suffirait, mais la longueur est déjà à 1,59 pour 1,6 |
| 144,3 | Collégiale de Villefranche | 2,4 km | Derrière une zone industrielle et l'autoroute : à laisser |
| 150,1 | Château des Tours, à Anse | 1,6 km | De l'autre côté de l'autoroute : à laisser |
| 179,8 | Basilique de Fourvière | 553 m | Trop loin pour compter, mais elle domine toute l'arrivée |
| 180,2 | Basilique d'Ainay | 580 m | Après l'arrivée |

Brouilly et Ars ont été écartés par le traceur, avec leur prix en kilomètres.

### 3. Dix lieux au hasard, repris dans la BD TOPO par leur clé

| Lieu | Nom et nature IGN | Distance mesurée | Feuille de route |
|---|---|---|---|
| Pont de Bresse | Pont de Bresse, pont | 13 m | juste (10 m) |
| Vieux Pont, à La Chapelle-sous-Brancion | Vieux Pont, pont | 26 m | juste |
| Pont de Cotte | le Pont de Cotte, pont isolé | 65 m | juste |
| Abbaye de Cluny | l'Abbaye de Cluny, abbaye | 167 m | juste |
| Église Saint-Marcel de Cluny | Église Saint-Marcel, église | 96 m | juste |
| Maison de Lamartine, à Milly | Maison de Lamartine, château | 18 m | juste |
| Château de Corcelles | Château de Corcelles, château | 73 m | juste |
| Île Beyne | Île Beyne, île | 199 m | juste |
| Île du Rontant | Île du Rontant, île | 167 m | juste |
| Donjon de Saint-Cyr | Donjon de Saint-Cyr, tour | 109 m | juste |

### 4. Le vol et les images

- Le profil, relu tous les 10 m contre le relief et le couvert : aucune marche, pente de 15 m pour 100 m au plus, 5,5 m de marge au moins au-dessus des arbres et des toits. Aucun trou.
- Les six images du dossier, et cinq autres prises par le traceur (km 17, 60, 115,2, 170 et 179,2) : aucun trou, aucun vol dans les arbres ni dans un toit. Les rubans clairs sur la Saône et les ponts posés sur l'eau sont bien là ; ce sont des défauts du
  moteur, pas de la route.

### 5. Le budget

Relancé au pas de 100 m, avec le moteur de `dev` repris dans la branche, filtre des faux arbres compris. **Aucune vue au-dessus de 450 000 triangles ni de 150 appels.**

| Km | Triangles, au plus | Appels, au plus |
|---|---|---|
| 170 à 180 | 366 870 (km 178,2) | 117 (km 170,6) |
| 68 à 72 | 346 139 (km 69,7) | 137 (km 69,7) |

Le rapport disait 368 504 et 137 : le filtre a retiré un peu de triangles.

### 6. Les fichiers

634 fichiers, tous ajoutés, aucun modifié : 569 carreaux, 46 carrés lointains, le dossier de la ligne et celui des documents. Rien hors de ce qui est permis. Aucun nom de personne vivante, aucun chemin personnel. `sources.md` dit les éditions
et les dates, et `bilan.py` donne les mêmes ; elles tiennent dans celles des crédits. `reseau.json` n'a pas été touché : le rapport donne les kilomètres à y porter (95,2 et 85).

### 7. Les gares et les villages

- `node outils/villages.mjs chalon-lyon --controle` : « 10 villages, every check holds », code 0.
- **Communes** : les dix, et Lyon, sont celles où tombe la gare.
- **Noms** : uniques sur toutes les routes présentes ; `Nectar-sur-Saône` et `Traboule-Miel` sont bien repris à l'identique par les routes voisines. Aucun nom de personne ni de marque.
- **Suites** : jamais deux fois la même sorte, ni à l'entrée de `lyon-valensole` (`barge`, puis `clearing`).
- **Les dix vues de dessus ont été regardées** : aucun plancher dans un arbre, dans l'eau par erreur ou à cheval sur un vide. Ormes a une maison au bord d'une trouée, avec 13,5 m de vide ; Brancion n'a que trois maisons. Le rapport dit les deux.

## Ce qui n'a pas été vérifié

- La route n'a pas été volée, ni sur un ordinateur ni sur un téléphone. Aucune image nouvelle n'a été prise depuis le filtre des faux arbres.
- Les villages n'ont pas été vus dans le jeu, seulement en vue de dessus.
- Le budget n'a été recompté que du km 68 au km 72 et du km 170 au km 180.
- Les 65 autres lieux n'ont été relus que par la sortie du contrôle.
- La cause du changement des propositions de l'outil (mineur 2) : sans doute le déplacement de Solutré, qui y a rendu la clairière possible.
- L'existence d'un lieu réel qui porterait déjà le nom d'un village : le traceur l'a cherchée, pas moi.
