# Rapport de `saint-etienne-vienne`

La route est faite : ligne, 202 carreaux, 60 carrés lointains, documents. `make.py trace` ne reproche rien et aucune vue ne dépasse le budget du moteur.
Un défaut se voit à l'un de ses plus beaux lieux : **au Gouffre d'Enfer (km 9), l'eau de la retenue est en pente** (voir « Ce qui se voit dans le jeu »).

L'idée : passer d'une mer à l'autre par le toit du Pilat, en remontant le Furan jusqu'aux crêts, puis en descendant vers le Rhône.

## Les mesures du contrôle (`make.py trace`)

| Mesure | Valeur | Limite |
|---|---|---|
| Longueur | 62,1 km, 1,58 fois le vol d'oiseau | 1,15 à 1,6 |
| Plus long passage tout droit | 1 950 m, sur le plateau, vers le km 51 | 2 000 m |
| Part qui suit un fil | 63 % | 60 % au moins |
| Traversées de ville | 3,6 km, soit 5,8 % : Saint-Étienne (km 0 à 2,9), Vienne (km 61,4 à 62,1) | 20 % |
| Lieux remarquables | 32, en 27 endroits : un tous les 2,3 km | un tous les 15 km |
| Plus long passage sans lieu | 7 km, du crêt de la Magdeleine à la Peaume | 30 km |

Trois de ces mesures sont près de leur limite : la longueur, la droite et la part des fils. Les fils : le Furan 17 %, le Dorlay 12 %, la Vézérance 10 %,
la Barbarie 7 %, la Mornante 7 %, le Couzon 7 %, le ruisseau de Boissieux 5 %, le Rhône 3 %.

La route couvre un seul tronçon de `reseau.json`, Saint-Étienne → Vienne : du km 0 au km 62,1.

**Les virages.** Après le dessin, les coudes de plus de 30 degrés ont été adoucis par programme : il y en avait 20, le pire de 51 degrés ; le plus
fort tourne maintenant de 28 degrés. La ligne n'a pas bougé de plus de 11 m et a perdu moins de 0,1 km. Les kilomètres de la feuille de route sont revus.

## Le profil du vol

Regardé sur `controle.jpg`, puis relu tous les 100 m. Le vol va de 174 à 1 432 m, avec 2 170 m de montée en tout.

- **Aucun pic isolé**, donc ni grue ni antenne. Les bosses sont le relief : le Pilat (km 15 à 24), la croix de Montvieux (km 36,8), le crêt de Longes
  (km 45), les bosses du plateau (km 50,4 et 52,4), la Peaume (km 54,4).
- **Aucune marche** : la pente du vol ne dépasse jamais 15 m pour 100 m, la limite de la fabrique.
- **Trois longues descentes à cette pente limite**, là où le terrain tombe plus vite. La hauteur médiane au-dessus du sol est de 41 m.

| Descente | À plus de 60 m du sol | Le plus haut |
|---|---|---|
| Du col de Bote à Doizieux, le haut Dorlay | km 24,4 à 28,9 | **270 m au km 25,8** |
| De la croix de Montvieux vers Sainte-Croix-en-Jarez, le haut Couzon | km 37,1 à 39,9 | 140 m au km 38,6 |
| Les pentes du crêt de Longes | km 43,2 à 44,5, puis 45,5 à 45,7 | 101 m au km 44 |

## Ce qui est fabriqué

| | |
|---|---|
| Ligne | 623 points ; 108 communes, 63 reliefs, 128 bâtiments, 7 eaux |
| Emplacements d'objets | 174 (4 berges, 30 toits, 140 arbres), au moins 101 demandés |
| Carreaux | 202 : 188 faits, 14 partagés avec `lyon-valensole`, autour de Vienne |
| Carrés lointains | 60 : 10 faits, 50 partagés avec `lyon-valensole` |
| Poids ajouté | 13,8 Mo (13,7 de carreaux, 0,1 de lointain), soit **0,22 Mo par km** |
| Carreau le plus lourd | `808_6483`, à Saint-Étienne : 253 Ko |
| Durées | carreaux : 54 min en deux essais, le premier arrêté par une erreur 400 passagère de l'IGN |

- Les 64 fichiers partagés sont ceux de `dev`, sans un octet de différence.
- **LiDAR HD partout** : aucun carreau ne tient de hauteur du MNS corrélé, aucun arbre inconnu, aucun trou du relief. Les 14 carreaux déjà dans `dev` n'ont pas
  été regardés par la fabrique, faute de fichier brut.
- **Le plus grand écart sans emplacement d'objet est de 4 264 m, à partir du km 17,5**, sur l'arête du Pilat. Un second, de 3 032 m, commence au km 23,6.

## Le budget du moteur

Mesuré par `budget-ligne.mjs` au pas de 100 m : 622 lieux, sur cinq tailles d'écran, puis 152 lieux pendant qu'un niveau de détail en remplace un autre.
**0 vue au-dessus** de 450 000 triangles ou de 150 appels.

| Pire vue | Valeur | Où |
|---|---|---|
| Triangles | 417 881 | km 59,5, carreau `844_6493`, ordinateur : le bas de la Vézérance, avant le Rhône |
| Appels de dessin | 138 | km 6, carreau `812_6479`, ordinateur et téléphone couché : la vallée du Furan |

## Ce qui se voit dans le jeu

Vingt-quatre images prises au moteur, toutes regardées ; six sont ici. Aucun trou dans le relief, aucun bâtiment flottant, aucune erreur de console.

| Image | Ce qu'on voit |
|---|---|
| `km-009.jpg` (km 9,1) | Le Gouffre d'Enfer : l'eau en pente, et des arbres dedans |
| `km-011.jpg` (km 10,8) | Le Pas du Riot : la retenue entre ses versants, derrière un barrage en dents de scie |
| `km-026.jpg` (km 25,8) | Le plus haut de la descente, à 270 m au-dessus du haut Dorlay |
| `km-031.jpg` (km 30,5) | La retenue du Dorlay, avec des rubans clairs sur l'eau |
| `km-041.jpg` (km 40,9) | La chartreuse de Sainte-Croix-en-Jarez, à droite |
| `km-060.jpg` (km 59,5) | L'endroit le plus lourd : le vallon de la Vézérance, le coteau de Vienne en face |

Les défauts, tous hors de ce qu'une route a le droit de modifier :

1. **L'eau en pente au Gouffre d'Enfer** (km 8,9 à 9,5, carreaux `813_6477` et `813_6478`). Sous la surface d'eau de la BD TOPO, le relief de l'IGN varie de 18 à
   20 m dans chaque carreau : c'est le fond d'une retenue sans doute vide le jour du levé, et le moteur pose l'eau dessus. Les deux autres retenues sont
   plates à 0,6 m près, bords mis à part. Le remède serait de mettre à une seule altitude le relief sous une retenue, dans la fabrique ou dans le moteur. À trancher par l'agent principal.
2. **Des arbres dans l'eau.** 659 arbres isolés sur 144 026 (0,5 %) sont dans une surface d'eau de la BD TOPO : 568 dans une eau permanente, 91 dans une
   eau intermittente. Cela se voit au Gouffre d'Enfer, qui en porte 81. Les autres sont surtout au bord du Rhône et de la Gère, à Vienne.
3. **Des rubans clairs sur l'eau** de la retenue du Dorlay (km 30,5) et du Gouffre d'Enfer (km 9,1) : l'axe du cours d'eau, dessiné à la même hauteur que la surface.
   `gap-sisteron` et `sisteron-valensole` signalent le même défaut.
4. **Un barrage en dents de scie** au Pas du Riot (km 10,8) : sa crête est sans doute plus étroite que la maille du relief (non vérifié).

## Choix de l'agent

- Tout le tracé, et d'abord le passage par les crêts du Pilat au lieu de la vallée du Gier : plus courte (49 km) et plus facile, elle est celle de
  l'autoroute, des voies ferrées et des usines.
- La cascade du Saut du Gier est laissée de côté : la route aurait dépassé 1,6 fois le vol d'oiseau.
- L'arrivée à Vienne par l'ouest, en traversant le Rhône, pour ne pas refaire la descente de `lyon-valensole`.
- Ni un arbre, ni un bâtiment, ni un carreau corrigé à la main pour cacher les défauts ci-dessus.
- Les captures : `km-009.jpg` montre surtout un défaut, pour qu'il soit jugé sur image.

Aucune droite n'a eu besoin d'une ligne dans `ALLOWED`.

## Doutes

- **La descente du haut Dorlay** (km 24,4 à 28,9) : à 270 m du sol, on perd le ras des arbres. L'image montre une belle vue plongeante sur la vallée, mais
  presque sans détail. Onze minutes de vol à 25 km/h, à juger en volant.
- **Du km 44 au km 54**, le plateau se traverse par de longs segments presque droits. Le contrôle les accepte ; c'est la partie la moins dessinée.
- **Les crêtes ne comptent pas comme fils** : du km 14,4 au km 25,1 et du km 43,2 au km 54,9, aucun fil n'est déclaré, soit 22 km. L'IGN n'y offre que des sommets et
  des cols, pris ici comme lieux. Le cahier demande de le dire : c'est à l'agent principal de trancher.
- Le Furan est sous terre jusqu'au km 2,5 environ : il compte comme fil dans la ville, mais on ne le voit pas.

## Ce qui n'est pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone. Entre les images, seuls les chiffres ont été contrôlés.
- L'arrivée à Vienne, l'église Saint-Maurice et le temple n'ont pas été vus de près : la page de mesure ne part pas plus près du bout que le km 61,1.
- Que la retenue du Gouffre d'Enfer était vide au levé : c'est déduit du relief, pas lu dans une source.
- L'identité des édifices que l'IGN laisse sans nom ; le nom donné ici vient de la place, du quartier ou de la commune.
- Les images sont de jour, sans nuit ni pluie, prises sur une machine chargée : leurs temps d'image ne disent rien d'un téléphone.
- Aucune photo aérienne n'a été comparée au jeu.

## À reporter dans les fichiers communs

- `referentiel/SOURCES.md` : le paragraphe `saint-etienne-vienne/`, depuis `referentiel/lignes/saint-etienne-vienne/sources.md` ; les totaux de `carreaux/` et
  `lointain/` (+ 188 et + 10, moins ce que les routes voisines auront déjà apporté).
- `referentiel/reseau.json` : Saint-Étienne → Vienne, à passer à l'état fait ; 62,1 km tracés pour 41,2 inscrits.
- `docs/passation.md` : l'état de la route, et l'eau en pente du Gouffre d'Enfer.
- Les traductions : les noms des lieux, si le jeu les affiche.
- `clermont-saint-etienne` arrive au même nœud de Saint-Étienne : les carreaux communs aux deux branches seront à comparer. Ses carreaux n'étaient pas prêts.
