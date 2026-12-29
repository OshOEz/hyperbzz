# Rapport de `saint-etienne-vienne`

La route est faite : ligne, 200 carreaux, 61 carrés lointains, documents. `make.py trace` ne reproche rien et aucune vue ne dépasse le budget du moteur.
Un défaut se voit à l'un de ses plus beaux lieux : **au Gouffre d'Enfer (km 9), l'eau de la retenue est en pente** (voir « Ce qui se voit dans le jeu »).

Elle a été relue, puis corrigée le 2026-12-28 en deux endroits : voir « Après la relecture ». Tous les nombres de ce rapport sont ceux de la route corrigée.

L'idée : passer d'une mer à l'autre par le toit du Pilat, en remontant le Furan jusqu'aux crêts, puis en descendant vers le Rhône.

## Après la relecture

`relecture.md` porte sur le tracé d'avant, au commit `8f6f71e`. Ses deux défauts importants sont corrigés :

1. **L'arrivée à Vienne** (du km 59,6 à la fin). La route finissait vers le nord-est, à 174 degrés du départ de `lyon-valensole`. Elle passe maintenant par la
   rive droite, le palais du Miroir et le musée de Saint-Romain-en-Gal, traverse le Rhône en amont du pont de Lattre de Tassigny et tourne sous le château de la Bâtie.
   Elle finit au cap 196.
2. **Le crêt du Maure** (km 14,2 à 15,4) est contourné par le sud, à 165 m au plus de l'ancienne ligne. L'abeille n'y vole plus dans les arbres.

Entre les deux, la ligne n'a pas bougé ; ses kilomètres ont avancé de 30 m.

**Les caps aux nœuds** (`raccords.py` ; entre le nœud et le point à 100 m ; 30 degrés au plus, 60 en limite dure) :

| Nœud | On arrive par | On repart par | Virage |
|---|---|---|---|
| `saint-etienne` | `clermont-saint-etienne`, cap 158 | cette route, cap 172 | 14 degrés |
| `vienne` | cette route, cap 196 | `lyon-valensole`, cap 206 | **10 degrés** |

Celui de Saint-Étienne vaut pour le tracé actuel de `clermont-saint-etienne`, qui n'est pas dans `dev`.

Les défauts mineurs de la relecture, tous sans danger pour le jeu :

- **Des virages serrés sur la ligne** : le cap tourne de 55 degrés en 100 m au km 41,1, devant la chartreuse, et de plus de 30 degrés aux km 11, 21,8, 21,9, 41,2 et
  42,2. Gardés : ils suivent les vallons. Le grand virage de l'arrivée ne dépasse pas 18 degrés en 100 m.
- **La Pyramide de Vienne** était survolée sans être citée. La route n'y passe plus.
- **Le crêt de l'Œillon**, à 800 m de la ligne au km 24,7, est laissé de côté, faute de longueur : la route est à 1,58 pour 1,6 permis.
- **Du km 47,4 au km 54,9, le tracé est pauvre** : sept kilomètres de plateau sans lieu, presque droits. Inchangé.
- Les deux phrases inexactes de la feuille de route, sur le Rhône et sur l'arrivée, sont récrites.

## Les mesures du contrôle (`make.py trace`)

| Mesure | Valeur | Limite |
|---|---|---|
| Longueur | 62,2 km, 1,58 fois le vol d'oiseau | 1,15 à 1,6 |
| Plus long passage tout droit | 1 950 m, sur le plateau, vers le km 51 | 2 000 m |
| Part qui suit un fil | 61 % hors des villes, 60 % avec elles | 60 % au moins |
| Traversées de ville | 4,2 km, soit 6,8 % : Saint-Étienne (km 0 à 2,9), Vienne (km 60,8 à 62,1) | 20 % |
| Lieux remarquables | 37, en 28 endroits : un tous les 2,2 km | un tous les 15 km |
| Plus long passage sans lieu | 7 km, du crêt de la Magdeleine à la Peaume | 30 km |

Trois de ces mesures sont près de leur limite : la longueur, la droite et surtout **la part des fils, à un point du seuil**. Elle était de 63 % : la nouvelle arrivée ne
longe plus le Rhône, elle le traverse, et il n'est plus déclaré. Les fils : le Furan 17 %, le Dorlay 12 %, la Vézérance 9 %, la Barbarie 7 %, la Mornante 7 %,
le Couzon 7 %, le ruisseau de Boissieux 5 %.

La route couvre un seul tronçon de `reseau.json`, Saint-Étienne → Vienne : du km 0 au km 62,2.

**Les virages.** Après le dessin, les coudes de plus de 30 degrés entre deux segments du tracé ont été adoucis par programme : le plus fort est maintenant de
28 degrés. Plusieurs coudes de suite font pourtant tourner la ligne de plus de 30 degrés en 100 m, à six endroits dits plus haut.

## Le profil du vol

Regardé sur `controle.jpg`, puis relu tous les 5 m sur les carreaux. Le vol va de 178 à 1 432 m, avec 2 230 m de montée en tout.

- **Aucun pic isolé**, donc ni grue ni antenne. Les bosses sont le relief : le Pilat (km 15 à 24), la croix de Montvieux (km 36,8), le crêt de Longes
  (km 45), les bosses du plateau (km 50,4 et 52,4), la Peaume (km 54,4), l'éperon de Sainte-Colombe (km 59,9), le pied du château de la Bâtie (km 61,7).
- **Aucune marche** : la pente du vol ne dépasse jamais 15 m pour 100 m, la limite de la fabrique.
- **Dans les bois** : l'abeille ne passe sous la hauteur médiane d'un bois que sur 65 m en tout, de 0,4 m au km 15,6 et de 1,8 m au km 45. Au crêt du Maure, elle
  manquait de 7 m ; elle passe maintenant au-dessus partout.
- **À l'arrivée**, elle ne touche aucun toit : la plus petite marge est de 6 m, au nœud même, que cette route ne choisit pas.
- **Trois longues descentes à cette pente limite**, là où le terrain tombe plus vite. La hauteur médiane au-dessus du sol est de 41 m.

| Descente | À plus de 60 m du sol | Le plus haut |
|---|---|---|
| Du col de Bote à Doizieux, le haut Dorlay | km 24,4 à 29 | **272 m au km 25,8** |
| De la croix de Montvieux vers Sainte-Croix-en-Jarez, le haut Couzon | km 37,1 à 40 | 141 m au km 38,6 |
| Les pentes du crêt de Longes | km 43,2 à 44,5, puis 45,5 à 45,8 | 101 m au km 44, puis au km 45,7 |

## Ce qui est fabriqué

| | |
|---|---|
| Ligne | 624 points ; 107 communes, 63 reliefs, 124 bâtiments, 8 eaux |
| Emplacements d'objets | 177 (3 berges, 29 toits, 145 arbres), au moins 101 demandés |
| Carreaux | 200 : 187 faits, 13 partagés avec `lyon-valensole`, autour de Vienne |
| Carrés lointains | 61 : 10 faits, 51 partagés avec `lyon-valensole` |
| Poids ajouté | 13,7 Mo (13,6 de carreaux, 0,1 de lointain), soit **0,22 Mo par km** |
| Carreau le plus lourd | `808_6483`, à Saint-Étienne : 253 Ko |
| Durées | carreaux : 54 min la première fois, en deux essais, le premier arrêté par une erreur 400 passagère de l'IGN ; après la relecture, seuls les carreaux qui manquaient ont été faits |

- Les 64 fichiers partagés sont ceux de `dev`, sans un octet de différence.
- **LiDAR HD partout** : aucun carreau ne tient de hauteur du MNS corrélé, aucun arbre inconnu, aucun trou du relief. Les 13 carreaux déjà dans `dev` n'ont pas
  été regardés par la fabrique, faute de fichier brut.
- **Le plus grand écart sans emplacement d'objet est de 4 300 m, à partir du km 17,7**, sur l'arête du Pilat : dix minutes de vol à 25 km/h. Un second, de 3 035 m, commence
  au km 23,6. Sur l'arête, plusieurs carreaux n'ont aucun arbre isolé : que des bois et des landes. À l'agent principal de dire si c'est trop.

## Le budget du moteur

Mesuré par `budget-ligne.mjs` au pas de 100 m, sur la route corrigée : 623 lieux, sur cinq tailles d'écran, puis 155 lieux pendant qu'un niveau de détail en remplace un autre.
**0 vue au-dessus** de 450 000 triangles ou de 150 appels.

| Pire vue | Valeur | Où |
|---|---|---|
| Triangles | 429 268 | km 58,3, carreau `843_6493`, ordinateur et téléphone couché : les bois du vallon de la Vézérance |
| Appels de dessin | 138 | km 6, carreau `812_6479`, ordinateur et téléphone couché : la vallée du Furan |

**Au-dessus de Vienne** (km 59,6 à 62,2), remesuré à part : 367 384 triangles et 119 appels au plus, au km 59,6 et au km 59,7, avant la ville. La ville elle-même ne pose pas de problème.

## Ce qui se voit dans le jeu

Trente-deux images prises au moteur, toutes regardées : vingt-quatre avant la relecture, huit après, aux km 14,3, 14,8, 15,2, 58,3, 59,7, 60,3, 60,9 et 61,2. Huit
sont ici, au lieu de six, pour montrer les deux passages refaits (choix de l'agent). Celles des km 9,1, 10,8, 25,8, 30,5 et 40,9 datent d'avant : la vue y est la même, à
30 m près. Aucun trou dans le relief, aucun bâtiment flottant, aucune erreur de console.

| Image | Ce qu'on voit |
|---|---|
| `km-009.jpg` (km 9,1) | Le Gouffre d'Enfer : l'eau en pente, et des arbres dedans |
| `km-011.jpg` (km 10,8) | Le Pas du Riot : la retenue entre ses versants, derrière un barrage en dents de scie |
| `km-015.jpg` (km 14,8) | Le crêt du Maure par le sud : le bois à gauche, plus haut que l'abeille, le passage libre devant elle |
| `km-026.jpg` (km 25,8) | Le plus haut de la descente, à 270 m au-dessus du haut Dorlay |
| `km-031.jpg` (km 30,5) | La retenue du Dorlay, avec des rubans clairs sur l'eau |
| `km-041.jpg` (km 40,9) | La chartreuse de Sainte-Croix-en-Jarez, à droite |
| `km-058.jpg` (km 58,3) | L'endroit le plus lourd : le vallon boisé de la Vézérance |
| `km-061.jpg` (km 61,2) | L'arrivée : le Rhône, et le coteau de la Bâtie en face |

Les défauts, tous hors de ce qu'une route a le droit de modifier :

1. **L'eau en pente au Gouffre d'Enfer** (km 8,9 à 9,5, carreaux `813_6477` et `813_6478`). Sous la surface d'eau de la BD TOPO, le relief de l'IGN varie de 18 à
   20 m dans chaque carreau : c'est le fond d'une retenue sans doute vide le jour du levé, et le moteur pose l'eau dessus. Les deux autres retenues sont
   plates à 0,6 m près, bords mis à part. Le remède serait de mettre à une seule altitude le relief sous une retenue, dans la fabrique ou dans le moteur. À trancher par l'agent principal.
2. **Des arbres dans l'eau.** 623 arbres isolés sur 142 657 (0,4 %) sont dans une surface d'eau de la BD TOPO : 518 dans une eau permanente, 105 dans une
   eau intermittente. Cela se voit au Gouffre d'Enfer, qui en porte 81. Les autres sont surtout au bord du Rhône et de la Gère, à Vienne.
3. **Des rubans clairs sur l'eau** de la retenue du Dorlay (km 30,5) et du Gouffre d'Enfer (km 9,1) : l'axe du cours d'eau, dessiné à la même hauteur que la surface.
   `gap-sisteron` et `sisteron-valensole` signalent le même défaut.
4. **Un barrage en dents de scie** au Pas du Riot (km 10,8) : sa crête est sans doute plus étroite que la maille du relief (non vérifié).

## Les gares

Quatre villages, plus l'arrivée : Puits-de-Propolis (km 0, `clearing`), Cire-des-Neiges (km 16, `roofs`), Lacets-de-Miel (km 31,4, `barge`), Crêt-du-Pollen
(km 47, `clearing`), puis Gradins-Dorés, à Vienne. Le tableau et les raisons sont dans la feuille de route. `node outils/villages.mjs saint-etienne-vienne --controle` : « 4 villages, every check holds ».

**Répartition** : trois en bas, un entre deux, rien en l'air, trois sortes différentes. La règle est tenue, au plus juste. Un seul écart à la proposition de l'outil :
`barge` au lieu de `air`, sur la retenue du Dorlay.

**Ce qui n'a pas tenu, ou se paie :**

- **Les écarts sont courts** : 16 ; 15,4 ; 15,6 et 15,2 km, pour 15 au moins. Ni la troisième ni la quatrième gare ne peut bouger de plus de quelques centaines de mètres.
- Le crêt de la Perdrix (km 21,2) et la chartreuse de Sainte-Croix-en-Jarez (km 41,1) n'ont pas de village. Avec trois villages au lieu de quatre, ils
  en auraient eu un, mais pas la retenue du Dorlay.
- Au Bessat, l'auberge déborde un peu du toit : 5 m de vide jusqu'au point le plus bas. Vu de dessus seulement (`--image`), pas dans le jeu.
- Au Crêt-du-Pollen, la gare a bougé deux fois : du km 47,08 au km 47,12, puis au km 47. Deux maisons restaient dans une haie, ce que `--controle` ne voit pas. Aucune corniche libre n'a été trouvée du km 46,4 au km 47,2, les
  seules places permises par les écarts : le village est devenu une clairière, sur une pente nue. La passerelle y fait 2 m.
- Le radeau est à 100 m du barrage. Le ruban clair du cours d'eau, signalé plus haut au km 30,5, n'a pas été cherché ici.
- `clermont-saint-etienne` n'a pas encore de villages : son dernier, avant Saint-Étienne, ne devra pas être `clearing`.
- La neige du Bessat et les lacets de la vallée du Dorlay viennent de la culture générale de l'agent ; la relecture les a confirmés sur Wikipédia.

Aucune sorte neuve proposée, aucun emblème.

À reporter dans `referentiel/SOURCES.md` : « `saint-etienne-vienne/villages.json` et `sites.json` : villages inventés pour Hyperbzz ; places calculées depuis les
carreaux par `outils/villages.mjs` ». Dans `reseau.json` : état fait, 62,2 km.

## Choix de l'agent

- Tout le tracé, et d'abord le passage par les crêts du Pilat au lieu de la vallée du Gier : plus courte (49 km) et plus facile, elle est celle de
  l'autoroute, des voies ferrées et des usines.
- La cascade du Saut du Gier est laissée de côté : la route aurait dépassé 1,6 fois le vol d'oiseau.
- L'arrivée à Vienne par la rive droite puis par le nord, pour finir dans le sens du voyage. **Les 500 derniers mètres sont communs avec `lyon-valensole`** : à moins de
  85 m d'elle dès le km 61,7, à moins de 30 m du km 61,8 au nœud, dans le même sens. Une abeille partie de Saint-Étienne ne les vole qu'une fois, puisqu'elle continue ensuite au-delà du nœud.
- La tour des Valois, à Sainte-Colombe, est à 440 m de la ligne : trop loin pour compter.
- Ni un arbre, ni un bâtiment, ni un carreau corrigé à la main pour cacher les défauts ci-dessus.
- Les captures : `km-009.jpg` montre surtout un défaut, pour qu'il soit jugé sur image.

Aucune droite n'a eu besoin d'une ligne dans `ALLOWED`.

## Doutes

- **La descente du haut Dorlay** (km 24,4 à 29) : à 272 m du sol, on perd le ras des arbres. L'image montre une belle vue plongeante sur la vallée, mais
  presque sans détail. Onze minutes de vol à 25 km/h, à juger en volant.
- **Du km 44 au km 54**, le plateau se traverse par de longs segments presque droits. Le contrôle les accepte ; c'est la partie la moins dessinée.
- **Les crêtes ne comptent pas comme fils** : du km 14,4 au km 25,1 et du km 43,2 au km 54,9, aucun fil n'est déclaré, soit 22 km. L'IGN n'y offre que des sommets et
  des cols, pris ici comme lieux. Le cahier demande de le dire : c'est à l'agent principal de trancher.
- **La part des fils** (61 % pour 60 %) : toute retouche du tracé peut la faire passer sous le seuil.
- Le Furan est sous terre jusqu'au km 2,5 environ : il compte comme fil dans la ville, mais on ne le voit pas.

## Ce qui n'est pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone. Entre les images, seuls les chiffres ont été contrôlés.
- Le dernier kilomètre, le virage sous la Bâtie, Saint-Maurice et le temple n'ont pas été vus en image : la page de mesure ne part pas plus près du bout que le km 61,2. Le vol y
  est contrôlé en chiffres.
- L'altitude au nœud : cette route y finit à 195 m, `lyon-valensole` y passe à 206 m. `docs/explorations/c3-jonctions.md` prévoit de lisser cet écart quand le jeu joindra les deux
  lignes ; ce n'est pas essayé ici.
- Que la retenue du Gouffre d'Enfer était vide au levé : c'est déduit du relief, pas lu dans une source.
- L'identité des édifices que l'IGN laisse sans nom ; le nom donné ici vient de la place, du quartier ou de la commune.
- Les images sont de jour, sans nuit ni pluie, prises sur une machine chargée : leurs temps d'image ne disent rien d'un téléphone.
- Aucune photo aérienne n'a été comparée au jeu.

## À reporter dans les fichiers communs

- `referentiel/SOURCES.md` : le paragraphe `saint-etienne-vienne/`, depuis `referentiel/lignes/saint-etienne-vienne/sources.md` ; les totaux de `carreaux/` et
  `lointain/` (+ 187 et + 10, moins ce que les routes voisines auront déjà apporté).
- `referentiel/reseau.json` : Saint-Étienne → Vienne, à passer à l'état fait ; 62,2 km tracés pour 41,2 inscrits.
- `docs/passation.md` : l'état de la route, et l'eau en pente du Gouffre d'Enfer.
- Les traductions : les noms des lieux, si le jeu les affiche.
- `clermont-saint-etienne` arrive au même nœud de Saint-Étienne : les carreaux communs aux deux branches seront à comparer. Ses carreaux n'étaient pas prêts.
