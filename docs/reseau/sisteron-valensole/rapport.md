# Rapport de `sisteron-valensole`

**La route n'est pas prête : `node outils/check.mjs` est rouge.** Un seul test échoue, pour une faute du tracé : 39 de ses 441 points tournent de
plus de 30 degrés (voir « La faute à corriger »). Le reste est fait : ligne, 191 carreaux, 60 carrés lointains, documents. `make.py trace` ne reproche
rien, car il ne mesure pas les virages, et aucune vue ne dépasse le budget du moteur.

L'idée : descendre la Durance jusqu'aux Pénitents des Mées, puis passer derrière eux et finir de plateau en plateau, par les ravins, jusqu'à la lavande.

## Les mesures du contrôle (`make.py trace`)

| Mesure | Valeur | Limite |
|---|---|---|
| Longueur | 62,6 km, 1,56 fois le vol d'oiseau | 1,15 à 1,6 |
| Plus long passage tout droit | 1 700 m | 2 000 m |
| Part qui suit un fil | 79 % | 60 % au moins |
| Traversées de ville | aucune | 20 % |
| Lieux remarquables | 20, en 16 endroits : un tous les 3,9 km | un tous les 15 km |
| Plus long passage sans lieu | 10,1 km, du barrage de Saint-Lazare à Volonne | 30 km |

Les fils : la Durance 27 %, le ravin de la Combe 10 %, le canal E.D.F. 8 %, le torrent de Puimichel 8 %, le ravin du Vaudonnier 8 %, le ruisseau
Notre-Dame 7 %, la Bléone 5 %, le Rancure 5 %, le ravin de l'Algérie 4 %, le ravin des Allemands 3 %.

La route couvre un seul tronçon de `reseau.json`, Sisteron → Valensole : du km 0 au km 62,6.

## La faute à corriger

Le test « the trace never turns by more than 30 degrees » (`commun/line.test.ts`) refuse la route : les coudes du tracé y sont des angles vifs.

| Où | Virages de plus de 30 degrés | Le pire |
|---|---|---|
| Le lac de Saint-Lazare et la Durance, km 0 à 12 | 8 | 47 degrés au km 5,5 |
| Volonne, km 13,1 | 1 | 50 degrés |
| Le confluent, la Bléone, Malijai et le canal, km 19,8 à 23,8 | 7 | 54 degrés au km 19,8 |
| Le virage des Mées, km 27,4 à 27,7 | 3 | 62 degrés au km 27,6 |
| Le plateau, Puimichel et le ravin des Allemands, km 31,8 à 38,8 | 6 | 55 degrés au km 35,8 |
| Le Rancure et l'arrivée sur Entrevennes, km 43,3 à 45,3 | 5 | 59 degrés au km 45,3 |
| Le Vaudonnier, km 48 à 51,2 | 3 | **65 degrés au km 48** |
| Brunet et le ravin de l'Algérie, km 53,7 à 54,8 | 5 | 50 degrés aux km 53,7 et 54,8 |
| L'entrée dans Valensole, km 61,8 | 1 | 53 degrés |

**Le tracé n'a pas été redessiné** : la consigne était de s'arrêter devant une vraie faute et de la dire. Une correction a été essayée à part : couper
deux fois chaque coin au quart, sans toucher aux deux bouts. Le plus fort virage tombe à 18,2 degrés, la ligne passe à 16,3 m au plus des anciens points,
la route fait 62,2 km (1,55 fois le vol d'oiseau), et le contrôle du tracé, relancé sur cet essai, ne reproche rien. Il faudra alors refaire la ligne, puis
les carreaux (ceux qui existent sont gardés), le budget et les images, et revoir les kilomètres. Les chiffres de ce rapport sont ceux du tracé actuel.

## Le profil du vol

Regardé sur `controle.jpg` et relu point par point. Le vol va de 410 à 846 m, 1 420 m de montée en tout.

- **Aucun pic isolé**, donc ni grue ni antenne. Les bosses sont le relief : le rocher de la tour de Volonne (km 13,3), le bord du plateau de Puimichel et
  son point haut (km 32,2), la crête de Puimichel (km 37,8), l'éperon d'Entrevennes (km 46,1), le col vers le Vaudonnier (km 48), le bord du
  plateau de Valensole (km 55).
- **Aucune marche** : la pente du vol ne dépasse jamais 15 m pour 100 m, la limite de la fabrique.
- **Des passages hauts**, là où le sol monte ou descend plus vite que cette pente. La hauteur médiane au-dessus du sol est de 25 m ; elle atteint
  109 m au km 45,6, avant Entrevennes, 101 m au km 54,8, avant le bord du plateau, 90 m au km 32,9, où elle franchit un ravin, et 81 m vers le km 13,4.

## Ce qui est fabriqué

| | |
|---|---|
| Ligne | 627 points ; 63 communes, 63 reliefs, 52 bâtiments, 24 eaux |
| Emplacements d'objets | 209 (70 berges, 19 toits, 120 arbres), au moins 101 demandés |
| Carreaux | 191 : 177 faits, 14 partagés avec `lyon-valensole`, autour de Valensole |
| Carrés lointains | 60 : 14 faits, 46 partagés avec `lyon-valensole` |
| Poids ajouté | 14,8 Mo (14,6 de carreaux, 0,2 de lointain), soit **0,24 Mo par km** |
| Carreau le plus lourd | `935_6348`, à Sisteron : 200 Ko |
| Durées | ligne, dernier essai : 4 min ; carreaux : 53 min en deux essais, le premier arrêté par une erreur 400 passagère de l'IGN |

- **Le plus grand écart sans emplacement d'objet est de 4 054 m, à partir du km 48** : la descente du Vaudonnier, dans la forêt. Elle n'a ni maison, ni berge
  retenue, et presque aucun arbre isolé (aucun dans `943_6318` et `944_6318`) : ceux d'un bois ne sont pas listés un par un. Un second écart, de 2 963 m, commence au km 29,1,
  pour la même raison, dans le ravin de la Combe.
- **LiDAR HD** : un seul carreau, `936_6346`, tient des hauteurs du MNS corrélé, sur 737 m² (0,07 %), à 300 m du km 2,5.
- **Arbres inconnus** : aucun dans les 177 carreaux faits. Les 14 carreaux déjà dans `dev` n'ont pas été regardés par la fabrique, faute de fichier brut ;
  ils citent tous le LiDAR HD et portent tous des arbres.

## Le budget du moteur

Mesuré par `budget-ligne.mjs` au pas de 100 m : 626 lieux, sur cinq tailles d'écran, puis 158 lieux pendant qu'un niveau de détail en remplace un autre.
**0 vue au-dessus** de 450 000 triangles ou de 150 appels.

| Pire vue | Valeur | Où |
|---|---|---|
| Triangles | 403 631 | km 49,6, carreau `943_6318`, téléphone couché : la forêt du Vaudonnier |
| Appels de dessin | 139 | km 13,5, carreau `941_6339`, ordinateur et téléphone couché : Volonne |

## Ce qui se voit dans le jeu

Dix-sept images prises au moteur, toutes regardées ; six sont ici. Aucun trou dans le relief proche, aucun bâtiment flottant, aucune erreur de console.

| Image | Ce qu'on voit |
|---|---|
| `km-000.jpg` (km 0,3) | Le départ sur la Durance, sous la montagne de la Baume ; la citadelle est dans le dos ; un ruban clair sur l'eau |
| `km-021.jpg` (km 21,3) | La Bléone avant Malijai ; des arbres dans l'eau |
| `km-026.jpg` (km 26,4) | Les Pénitents des Mées, à gauche, et deux fausses tours au bout de la barre |
| `km-038.jpg` (km 38) | Puimichel, le village perché, et les premières lavandes au loin |
| `km-050.jpg` (km 49,6) | L'endroit le plus lourd : la descente du Vaudonnier dans la forêt |
| `km-053.jpg` (km 53,2) | Brunet, étagé au-dessus de l'Asse |

Les défauts, tous hors de ce qu'une route a le droit de modifier :

1. **De fausses tours aux Mées** (km 26,4, visibles au bout des Pénitents). Sept petits bâtiments du carreau `938_6330`, au pied de la falaise, ont 31,6 à
   58 m de haut dans la BD TOPO : l'altitude de leur toit est celle du rocher au-dessus. C'est le plus beau lieu de la route, et cela s'y voit. Je propose de
   ramener ces sept hauteurs à 4 m à la main. Une règle sur le nombre d'étages n'en prendrait que quatre : les trois autres n'en ont pas dans la BD TOPO.
   Non fait : le cahier ne permet de retoucher un carreau que pour un raccord.
2. **Des rubans clairs au milieu de la Durance** (km 0,3, 6, 10,3 et 18) et de la Bléone (km 21,3). Dans `moteur/src/build/ground.ts`, `waters` dessine l'axe
   de chaque cours d'eau comme un ruisseau de 4 m, à la même hauteur (0,20 m) que la surface d'eau qui le contient : les deux se mélangent. Explication lue dans
   le code, non essayée. `gap-sisteron` signale le même défaut.
3. **Des arbres dans l'eau.** 2 531 arbres isolés sur 71 373 (3,5 %) sont dans une surface d'eau de la BD TOPO : 1 810 dans une surface intermittente,
   les graviers et les îles boisées, que le moteur remplit d'eau, et 721 dans une eau permanente. Cela se voit aux km 6, 18 et surtout 21,3.
4. **Un carré de forêt sans arbres, à 300 m devant elle** (km 32,5, carreau `943_6328`) : le moteur ne garde que trois carreaux complets (`fullTiles`), les
   autres perdent leurs arbres. C'est un réglage de tout le jeu ; il se voit plus ici, car le vol domine la pente.

## Choix de l'agent

- Tout le tracé, et d'abord le passage derrière les Pénitents, puis par Puimichel, Entrevennes et Brunet, au lieu de suivre la Durance jusqu'à Manosque.
- Aucune traversée de ville déclarée.
- Ni un arbre, ni un bâtiment, ni un carreau corrigé à la main pour cacher les défauts ci-dessus.
- Les captures : deux montrent aussi un défaut (km 21,3 et 26,4), pour qu'il soit jugé sur image.

Aucune droite n'a eu besoin d'une ligne dans `ALLOWED`.

## Doutes

- La citadelle de Sisteron, le premier lieu de la route, est derrière l'abeille au départ : `gap-sisteron` et `grenoble-sisteron`, qui y arrivent, la montreront mieux.
- Aux km 45,6 et 54,8, elle vole à plus de 100 m du sol : on perd le ras des arbres. C'est sous la limite de pente de la fabrique.
- L'église de Puimichel et le château d'Entrevennes sont à 4 m de la ligne : elle les survole, et les verra surtout avant et peu après.
- Le parc solaire des Mées (km 33) n'a pas été cherché dans les images : rien ne dit que le moteur dessine des panneaux.

## Ce qui n'est pas vérifié

- La correction des virages est passée par le contrôle du tracé, mais ni par la fabrique, ni par le reste des tests.
- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone. Entre les dix-sept images, seuls les chiffres ont été contrôlés.
- L'arrivée à Valensole, l'église et la chapelle n'ont pas été vues : la page de mesure ne part pas plus près du bout que le km 61,5.
- Les images sont de jour, sans nuit ni pluie, prises sur une machine chargée : leurs temps d'image ne disent rien d'un téléphone.
- Aucune photo aérienne n'a été comparée au jeu.

## À reporter dans les fichiers communs

- `referentiel/SOURCES.md` : le paragraphe `sisteron-valensole/`, depuis `referentiel/lignes/sisteron-valensole/sources.md` ; les totaux de `carreaux/` et
  `lointain/` (+ 177 et + 14, moins ce que les routes voisines auront déjà apporté).
- `referentiel/reseau.json` : Sisteron → Valensole, à passer à l'état fait une fois les virages corrigés ; 62,6 km tracés pour 41,9 inscrits.
- `docs/passation.md` : l'état de la route, les hauteurs fausses au pied des falaises, et les deux défauts de l'eau.
- Les traductions : les noms des lieux, si le jeu les affiche.
- `gap-sisteron` demande 8 carreaux et 41 carrés lointains de cette route : ceux des deux branches sont identiques.
