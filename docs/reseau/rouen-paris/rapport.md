# Rapport de `rouen-paris`

**La route est livrée et tient toutes ses limites** : `make.py trace` ne reproche rien, aucune vue ne dépasse le budget du moteur, le raccord de Paris tourne de 18°.
**Un choix reste à faire au départ** : la flèche de la cathédrale de Rouen est sous la ligne, au km 0,1, et l'abeille part à 125 m au-dessus du parvis. Elle
reste à plus de 40 m au-dessus des toits jusqu'au km 1,4. Le tracé n'a pas été touché ; la correction proposée est plus bas.

L'idée : remonter la Seine de clocher en falaise, quitter l'eau à chaque boucle pour voir ce que le fleuve a sculpté, puis entrer dans Paris par l'Arc de Triomphe.

## Le départ, trop haut (km 0 à 1,4)

- **Ce qui se passe.** La flèche est vraie : le LiDAR HD la donne à 157 m d'altitude, pour un parvis à 20 m. La ligne passe à 11 m du centre de la cathédrale et
  l'abeille doit monter au-dessus. Comme la pente est limitée à 15 %, elle est déjà à 145 m au nœud.
- **L'effet.** Au nœud, elle est à 125 m au-dessus du sol, encore à 80 m environ au-dessus des toits au km 0,4. Au plus bas, au km 0,8, elle est à 78 m
  d'altitude, puis elle remonte vers la côte Sainte-Catherine. La vieille ville se voit donc de haut : c'est `km-001.jpg`. `dieppe-rouen` et `le-havre-rouen`, pas encore dessinées, devront finir à cette hauteur, ou une marche s'ouvrira.
- **La correction proposée.** Contourner la flèche de 50 à 60 m par le nord sur les 300 premiers mètres : le départ tombe entre 79 et 89 m d'altitude, et elle vole à 45 m, au ras
  des toits, au km 0,4. Calculé sur la surface, non essayé en vol. Il faut ensuite refaire la ligne, le budget et l'image du départ ; aucun carreau ne change.

## Les mesures du contrôle (`make.py trace`)

| Mesure | Valeur | Limite |
|---|---|---|
| Longueur | 174,2 km, 1,55 fois le vol d'oiseau | 1,15 à 1,6 |
| Plus long passage tout droit | 1 950 m | 2 000 m |
| Part qui suit un fil | 80 %, 72 % avec les villes, toute sur la Seine | 60 % au moins |
| Traversées de ville | 10,7 %, soit 18,6 km : Rouen, Poissy, Saint-Germain-en-Laye, du Mont-Valérien à Notre-Dame (12,9 km) | 20 %, et 15 km chacune |
| Lieux remarquables | 82, en 76 endroits : un tous les 2,3 km | un tous les 15 km |
| Plus long passage sans lieu | 7,7 km | 30 km |

L'Epte est déclarée mais longée moins de 2 km : elle ne compte pas. Aucune droite n'a eu besoin d'une ligne dans `ALLOWED`. La route couvre un seul tronçon de
`reseau.json`, Rouen → Paris : du km 0 au km 174,2.

## Les nœuds

| Nœud | On arrive | On repart | Virage |
|---|---|---|---|
| `rouen` | `dieppe-rouen` et `le-havre-rouen`, pas encore dessinées | cette route, cap 110° | à mesurer |
| `paris` | cette route, cap 184° | `paris-sens`, cap 166° | 18° |

Le raccord de Paris tient dans les 30° voulus. **Il y reste une marche de 10 m** : cette route finit à 68,8 m d'altitude, `paris-sens` part à 58,9 m.
Pour les deux routes qui arrivent à Rouen : finir au cap 110°, à 30° près.

## Le profil du vol

Regardé sur `controle.jpg` et relu point par point. Le vol va de 10 à 188 m, 2 109 m de montée en tout. La hauteur médiane au-dessus du décor est de 12,7 m, la
plus petite de 4,7 m, au-dessus de l'Arc de Triomphe ; la pente ne passe jamais 15 %. D'un point au suivant, à 100 m, le cap ne tourne jamais de plus de 35°, sauf deux
fois : 49° au km 152,5, avant l'aqueduc de Louveciennes, et 45° au km 140,3, à la sortie de Poissy.

- **Aucun faux pic trouvé.** Les pointes étroites sont celles de vrais monuments sous la ligne : la cathédrale de Rouen, la collégiale de Poissy (km 139,9), l'Arc de
  Triomphe (km 168,4), Saint-Augustin (km 170,3), la tour Saint-Jacques (km 173,6). Le pic du km 52,3 est l'éperon de Château-Gaillard, celui du
  km 104,5 une colline.
- **Aucune plongée dans le décor, aucune marche** à l'intérieur de la route.
- **Des passages hauts**, là où le sol tombe plus vite que 15 % : 112 m au-dessus du décor au km 3,9, après Bonsecours ; 79 m au km 2,3 ; 76 m au km 11,6, au
  pied du plateau des Authieux ; 62 m au km 105,1 ; 99 m vers le km 154, à la descente sur la machine de Marly ; 59 m au km 161,9, après le Mont-Valérien.

## Ce qui est fabriqué

| | |
|---|---|
| Ligne | 1 744 points ; 194 communes, 175 reliefs, 446 bâtiments, 112 eaux |
| Emplacements d'objets | 591 (114 berges, 65 toits, 412 arbres), au moins 101 demandés ; plus grand écart 2 282 m, à partir du km 141,6, en forêt de Saint-Germain |
| Carreaux | 580 : 561 faits pour cette route, 19 partagés avec les deux autres lignes de Paris |
| Carrés lointains | 99 : 38 nouveaux pour `dev`, 61 partagés |
| Poids ajouté | 46,3 Mo (45,9 de carreaux, 0,4 de lointain), soit **0,27 Mo par km** |
| Carreau le plus lourd | `561_6929`, à Rouen : 303 Ko |
| Durées | ligne : 2 min 6 s, les données déjà téléchargées ; carreaux : faits en cinq fois, durée totale non relevée |

Trois carreaux ont reçu une correction d'un point de relief, 0,7 à 1,2 m, pour joindre leur bord à celui du voisin : `564_6918`, `590_6886` et `617_6878`. Le service
de l'IGN avait donné deux altitudes au même point. Le budget et les images datent d'avant ; un point déplacé ne change aucun compte de triangles.

LiDAR HD : il manque par taches dans 22 carreaux, le long de la Seine, et le MNS corrélé y répond partout. Les kilomètres et les parts sont dans
`referentiel/lignes/rouen-paris/sources.md`.

## Le budget du moteur

Mesuré le 2026-12-28 par `budget-ligne.mjs` sur toute la ligne, au pas de 100 m, sur `dev` repris : 1 743 lieux, sur cinq tailles d'écran, puis 430 lieux pendant
qu'un niveau de détail en remplace un autre. **0 vue au-dessus** de 450 000 triangles ou de 150 appels.

| Pire vue | Valeur | Où |
|---|---|---|
| Triangles | 419 074 | km 158, carreau `639_6863`, ordinateur et téléphone couché : le parc de la Malmaison |
| Appels de dessin | 121 | km 2,1, carreau `563_6927`, ordinateur et téléphone couché : la côte Sainte-Catherine |
| Triangles, pendant un changement de niveau | 366 424 | km 158,4, carreau `639_6864` |

Il reste 7 % de marge au km 158. Au pas de 100 m, une pointe plus courte peut passer entre deux lieux ; les vues tournées ne sont pas comptées.

## Ce qui se voit dans le jeu

Dix-sept images prises au moteur, toutes regardées (km 0,5, 22,4, 52, 52,2, 75,3, 75,5, 92,5, 123,7, 134,4, 138,9, 152,4, 152,6, 158, 162,6, 168,1, 168,3 et 173,1) ;
six sont ici. Aucun trou dans le relief sous la ligne, aucun bâtiment flottant, aucune erreur de console.

| Image | Ce qu'on voit |
|---|---|
| `km-001.jpg` (km 0,5) | Rouen, vue de haut, et la côte Sainte-Catherine à droite |
| `km-052.jpg` (km 52,2) | Château-Gaillard sur son éperon ; le donjon est dessiné comme un immeuble à fenêtres |
| `km-093.jpg` (km 92,5) | La Roche-Guyon : le château au pied de la falaise, son donjon au-dessus. Le plus beau lieu de la route |
| `km-124.jpg` (km 123,7) | Meulan et son île, entre deux bras de la Seine ; à droite, de gros arbres dans l'eau, un autre sur le pont |
| `km-158.jpg` (km 158) | L'endroit le plus lourd : le parc de la Malmaison, avec la ville au fond |
| `km-168.jpg` (km 168,1) | L'arrivée sur la place de l'Étoile ; l'Arc de Triomphe est un immeuble à fenêtres |

La carte entière est dans `carte.jpg`, le profil dans `controle.jpg`.

Les défauts, tous hors de ce qu'une route a le droit de modifier :

1. **Des arbres dans l'eau** : 23 658 arbres isolés sur 605 587 (3,9 %) sont dans une surface d'eau de la BD TOPO, dans 357 carreaux. **203 emplacements d'objets,
   sur les 412 posés sur un arbre, sont sur l'un d'eux.** Visible à Meulan (km 123,7). Le filtre se fait dans le moteur et dans la fabrique, pour toutes les lignes ;
   `emplacements.json` sera alors à refaire.
2. **Du ciel au travers des collines lointaines** : de minces fentes claires dans les reliefs du fond, au km 0,5 (au-dessus de la côte Sainte-Catherine), aux km 52
   et 52,2 (derrière Les Andelys). La cause n'a pas été cherchée.
3. **Les monuments dessinés comme des immeubles**, avec un toit de tuiles et des fenêtres : Château-Gaillard, l'Arc de Triomphe, Saint-Eustache peut-être (km 173,1). Sur
   une route faite de monuments, c'est ce qui se remarque le plus.
4. **L'eau qui monte un peu sur la rive** au km 22,4, et **des rubans clairs sur l'eau** (km 22,4 et 75,5), déjà signalés par d'autres routes.
5. **Le barrage de Poses, le pont médiéval de Vernon et l'aqueduc de Louveciennes ne se reconnaissent pas** (km 22,4, 75,5, 152,4 et 152,6) : les carreaux n'ont pas ces ouvrages.
6. **De fausses cimes, vers le km 112** : 23 arbres de 46 à 60 m, à 450 m au moins de la ligne (carreaux `608_6874` et `609_6874`). Sans doute des pylônes ou des cheminées ; non vérifié.

## Choix de l'agent

- Tout le tracé, et d'abord la Seine suivie dans ses boucles, les coupes d'Elbeuf et de Moisson, l'entrée dans Paris par l'ouest.
- L'arrivée au parvis par le nord, qui donne les 18° du raccord avec `paris-sens`.
- L'adoucissement des virages de plus de 30°, plutôt qu'un nouveau dessin. La route y a perdu 0,2 km ; les kilomètres de la feuille de route ont été refaits, les
  lieux par `make.py trace`, les bornes des tronçons d'après les lieux voisins.
- Laisser le départ tel quel et le dire, au lieu de refaire la ligne sans accord.
- Ni un arbre ni un bâtiment corrigé à la main pour cacher les défauts ci-dessus.

## Doutes

- Le départ de Rouen, d'abord : c'est la première image de la route.
- La moitié des objets posés sur un arbre sont au-dessus de l'eau ; c'est le même défaut que sur `paris-sens`, en plus fort.
- La Seine fait à elle seule 72 % de la route : les kilomètres 24 à 51 et 53 à 75 ne montrent guère que le fleuve, ses îles et ses coteaux.
- 174 km pour 118 inscrits dans `reseau.json` : à 25 km/h, près de 7 h de vol.
- De la forêt de Saint-Germain à la machine de Marly (km 140,5 à 154,3), la route n'a pas de fil.

## Ce qui n'est pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone. Entre les images, seuls les chiffres ont été contrôlés.
- L'arrivée sur le parvis n'a pas été vue : la page de mesure ne part pas plus près du bout que le km 173,1. Les deux virages de plus de 35° n'ont pas été regardés en mouvement.
- Les images sont de jour, sans nuit ni pluie, en rendu logiciel : leurs temps d'image ne disent rien d'un téléphone.
- La colonne « Ce qu'on voit » de la feuille de route est en grande partie écrite de mémoire : seuls les lieux des images ci-dessus ont été regardés.
- Aucune photo aérienne n'a été comparée au jeu. D'autres routes en cours ont pu faire les mêmes carreaux à Rouen ou à Paris : non comparé.

## À reporter dans les fichiers communs

- `referentiel/SOURCES.md` : le paragraphe `rouen-paris/`, depuis `referentiel/lignes/rouen-paris/sources.md` ; les totaux de `carreaux/` et `lointain/`
  (+ 561 et + 38, moins ce que les routes voisines auront déjà apporté).
- `referentiel/reseau.json` : Rouen → Paris, à passer à l'état fait ; 174,2 km tracés pour 117,7 inscrits.
- `docs/passation.md` : l'état de la route, le départ de Rouen à trancher, les arbres dans l'eau.
- `relief.json`, les courbes de niveau de la carte du jeu, n'est pas fait : `make.py relief rouen-paris` le fait sans téléchargement.
- Les traductions : les noms des lieux, si le jeu les affiche.
