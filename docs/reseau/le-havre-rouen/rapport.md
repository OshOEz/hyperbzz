# Rapport de `le-havre-rouen`

**La route est livrée et tient ses limites** : `make.py trace` ne reproche rien, aucune vue ne dépasse le budget du moteur, aucun toit n'est traversé, les six villages passent
leurs contrôles, le raccord de Rouen tourne de 3°. **Un défaut est à trancher par l'agent principal** : au km 25,93, l'eau de l'estuaire descend d'un coup de 3,3 m (voir « La marche d'eau »).
Il vient d'une règle commune de la fabrique, pas du tracé.

L'idée : entrer dans le fleuve par la mer, puis remonter la Seine d'abbaye en abbaye jusqu'à la cathédrale de Rouen.

## Les mesures du contrôle (`make.py trace`)

| Mesure | Valeur | Limite |
|---|---|---|
| Longueur | 114,5 km, 1,59 fois le vol d'oiseau | 1,15 à 1,6 |
| Plus long passage tout droit | 1 950 m | 2 000 m |
| Part qui suit un fil | 74 %, 71 % avec les villes : la Seine 66 %, le canal de Tancarville 6 % | 60 % au moins |
| Traversées de ville | 9,3 %, soit 10,7 km : Le Havre (km 0 à 5,5), Rouen (km 109,3 à 114,5) | 20 %, et 15 km chacune |
| Lieux remarquables | 39, en 37 endroits : un tous les 3,1 km | un tous les 15 km |
| Plus long passage sans lieu | 11,3 km | 30 km |

Aucune ligne dans `ALLOWED`. La route couvre un seul tronçon de `reseau.json`, Le Havre → Rouen : du km 0 au km 114,5.

| Km | Fil |
|---|---|
| 0 à 8,9 | Le Havre et Harfleur, sans fil |
| 8,9 à 15,2 | Le canal de Tancarville |
| 15,2 à 20,6 | La plaine du port et les vasières, sans fil |
| 20,6 à 31,7 | La Seine, dans l'estuaire |
| 31,7 à 33,6 | La pointe de la Roque |
| 33,6 à 36,5 | La Seine |
| 36,5 à 38,6 | La falaise de Tancarville |
| 38,6 à 68,5 | La Seine |
| 68,5 à 71,2 | Le vallon de Saint-Wandrille, sans fil |
| 71,2 à 81,5 | La Seine |
| 81,5 à 86,8 | La presqu'île de Jumièges, sans fil |
| 86,8 à 102,3 | La Seine |
| 102,3 à 109,2 | Boscherville et la forêt de Roumare, sans fil |
| 109,2 à 114,5 | La Seine, dans Rouen |

## Les nœuds

Caps mesurés entre le nœud et le point à 100 m, par `raccords.py`.

| Nœud | On arrive | On repart | Virage |
|---|---|---|---|
| `le-havre` | aucune route n'y arrive | cette route, cap 357° | sans objet |
| `rouen` | cette route, cap 29° | `rouen-paris`, cap 32° | **3°**, sous les 30° voulus |

En hauteur : cette route finit à 43,1 m, `rouen-paris` part à 46,8 m, soit une marche de 3,8 m.

## Le profil du vol

Regardé sur `controle.jpg`, puis relu tous les 5 m, sur 18 m de large, contre le sol, les arbres et les toits que le moteur dessine. Le vol va de 2 à 145 m d'altitude, 1 379 m de montée en tout,
pente de 15 % au plus. La hauteur médiane est de 13 m au-dessus du sol et de 10 m au-dessus du décor ; le plus bas est à 5,5 m, au-dessus de l'eau.

- **Quatre vraies montées**, chacune sur un vrai relief : Graville (km 7), la falaise de Tancarville (km 37), Saint-Wandrille (km 70), le plateau de Roumare et de Canteleu (km 104 à 109). Ni marche, ni plongée hors de leur pente.
- **Les passages à plus de 60 m du sol** suivent ces falaises : km 36,6 à 36,8 (79 m), 37,5 à 37,8 (95 m, le plus haut), 69,9 à 70 (68 m), 70,8 à 71,2 (80 m), 104,1 à 104,4 (71 m) et 109,1 à 109,7 (92 m).
- **Dans les cimes** : au km 17,9, l'axe passe jusqu'à 1,3 m sous le haut d'un arbre, sur quelques mètres. Au bord des 18 m de large, une cime dépasse aussi au km 36,1 (4 m), au km 102,6 (5,6 m) et,
  de moins d'un mètre, aux km 72,7 et 111,2. Aucun toit.
- **Les lignes à haute tension.** Rien ne monte à cause d'elles aux km 39,5, 44 et 79,5, où le vol reste à 6 à 12 m au-dessus de l'eau : l'abeille y passe sous les câbles, que le jeu ne dessine pas. Au
  km 9 et du km 15 au km 18, le vol ondule entre 13 et 32 m sans rien d'anormal, ni au km 105,5. **Du km 97,9 au km 98,1, il monte à 45 m** pour des « arbres » de 24 à 36 m,
  isolés, à l'endroit où la ligne électrique croise la route : de vrais peupliers ou des câbles lus comme des arbres par le LiDAR, non tranché. La bosse est douce et se vole.
- **Quatre virages de plus de 30°** d'un segment de 100 m au suivant : 31,5° au km 21,2 ; 32,4° et 33,6° aux km 32,5 et 32,6 ; 41,9° au km 69,6, suivi de 25,2° (mesure de la relecture).

## La marche d'eau, au km 25,93

La fabrique met à 0 m l'eau qui n'est dans aucune commune, près d'une côte (décision du 2026-12-28 : la mer est à 0 m). L'estuaire est donc à 0 m jusqu'au km 25,93. Là, la Seine entre dans Fatouville-Grestain et
garde l'altitude de l'IGN, − 3,3 m. **L'eau descend de 3,3 m en une dizaine de mètres, sur toute la largeur du fleuve, environ 500 m.** Elle remonte ensuite doucement jusqu'à − 0,5 m vers Duclair.

- Dans le sens du voyage, on ne la voit presque pas : l'eau descend devant l'abeille (images des km 25,6 et 25,8, sans cascade visible). En regardant en arrière, elle devrait se voir comme une pente d'eau ; non vérifié.
- Le même calcul donne sans doute la même marche à toute route qui remonte un estuaire.
- **Proposition** : prolonger vers l'amont la surface à 0 m de l'estuaire, ou la fondre sur deux ou trois kilomètres, dans `drown()` de `fabrique/line.py`. Une route n'a pas le droit d'y toucher ; il faudrait
  ensuite refaire la ligne et les carreaux concernés, sans changer le tracé.

Pour le reste, l'eau de la mer et de l'estuaire est bien là du km 0 au km 25, sans trou : contrôlé tous les 20 m sous la ligne et regardé aux km 20,8, 21,2, 21,9, 25,6 et 25,8.

## Les gares

**Six villages et le bout** : `node outils/villages.mjs le-havre-rouen --controle` répond « 6 villages, every check holds », sans remarque. Le tableau, avec les raisons, est dans la feuille de route.

| Km | 0 | 17,3 | 37,4 | 60,2 | 82,1 | 97,5 | 114,5 |
|---|---|---|---|---|---|---|---|
| Commune | Le Havre | Sandouville | Tancarville | Vatteville-la-Rue | Jumièges | Berville-sur-Seine | Rouen |
| Sorte | `clearing` | `barge` | `air` | `canopy` | `roofs` | `stilts` | bout |
| Boîtes (280 voulues, 320 au plus) | 174 | 238 | 164 | 269 | 227 | 275 | |
| Vue au repos, au-dessus du décor | 1,4 m | 1,8 m | 16,4 m | 1,6 m | 1,5 m | 3,4 m | |

- **Répartition** : trois villages en bas, deux entre deux, un en l'air ; six sortes, toutes différentes. Dans la fourchette, sans phrase d'écart. Ce sont les sortes que l'outil propose. Les écarts vont de 15,4 à 22,8 km.
- **Les planchers** : `planchers.mjs` répond « free » pour les six, et chaque vue de dessus a été regardée.
- **Vus dans le jeu**, à la descente, à l'arrêt et de dehors : les six villages et la gare d'arrivée, à Rouen.
- **Au Havre, un défaut reste** : une allée de gravier passe sous la tour et sous une maison, et recouvre leurs planchers. C'est un nœud, sa place est fixe, et la seule autre sorte permise est l'air, déjà pris
  à Tancarville. Y remédier demande de changer aussi Tancarville : à trancher.
- **Les grandes routes** : aucune gare n'est à moins de 100 m d'une autoroute, d'une bretelle ou d'une route à deux chaussées. La plus proche est à 196 m, à Sandouville ; l'autoroute la plus proche, à 431 m de la même gare.
- **Le dernier village est `stilts`**, le premier de `rouen-paris` est `clearing` : pas de répétition. Aucun `mast`. Aucune route n'arrive au Havre.
- **Ce qui n'a pas tenu** : à Tancarville, onze places essayées pour une corniche (`ledge`) mettent toutes des planchers dans les arbres de la falaise ; le village est en l'air.
- **Le pont de Normandie n'a pas de village**, alors que c'est le plus beau lieu de l'estuaire. Le sol en permet un du km 21,4 au km 22, mais l'IGN ne met cette eau dans aucune commune. Le contrôle accepterait
  « Sandouville », la dernière commune passée, ce qui serait faux : à l'agent principal de dire si un village peut citer autre chose qu'une commune.
- Aucune sorte neuve n'est proposée.

## Ce qui est fabriqué

| | |
|---|---|
| Ligne | 1 147 points ; 64 communes, 115 reliefs, 202 bâtiments, 15 eaux |
| Emplacements d'objets | 251 (70 berges, 42 toits, 139 arbres) |
| Carreaux | 363 : 354 nouveaux, 9 partagés avec `rouen-paris`, au centre de Rouen |
| Carrés lointains | 75 : 33 nouveaux, 42 partagés |
| Poids ajouté | 23,7 Mo (23,4 de carreaux, 0,3 de lointain), soit **0,21 Mo par km** |
| Carreau le plus lourd | `492_6937`, au Havre : 412 Ko |
| Durées | ligne : 5 min 23 s ; carreaux : 11 min 42 s au dernier passage, après trois passages coupés par une erreur 400 du service, en 1 h 21 min |

**Aucun emplacement d'auberge ni d'objet sur 9 786 m, à partir du km 21,7** : la ligne est au milieu de l'estuaire, trop loin des rives pour y poser quoi que ce soit. À 25 km/h, cela fait 23 minutes sans rien
à ramasser. Le tracé n'a pas été changé pour cela.

Le LiDAR HD manque par taches dans 14 carreaux, le long de la Seine ; le MNS corrélé y répond partout. Aucune correction à la main. Le détail est dans `referentiel/lignes/le-havre-rouen/sources.md`.

## Le budget du moteur

Mesuré le 2026-12-29 par `budget-ligne.mjs` sur toute la ligne, au pas de 100 m : 1 146 lieux, sur cinq tailles d'écran, puis 273 lieux pendant qu'un niveau de détail en remplace un autre.
**0 vue au-dessus** de 450 000 triangles ou de 150 appels.

| Pire vue | Valeur | Où |
|---|---|---|
| Triangles | 395 757 | km 2,9, carreau `492_6936`, téléphone couché : le centre du Havre |
| Appels de dessin | 137 | km 106,2, carreau `554_6928`, ordinateur et téléphone couché : la forêt de Roumare |
| Triangles, pendant un changement de niveau | 372 518 | km 3, carreau `492_6937` |

Il reste 12 % de marge en triangles et 9 % en appels. Au pas de 100 m, une pointe plus courte peut passer entre deux lieux.

## Ce qui se voit dans le jeu

Trente et une images prises au moteur, toutes regardées : km 0,5, 2,9, 16,2, 17,8, 20,2, 20,8, 21,2, 21,9, 25,6, 25,8, 26,3, 36,3, 36,8, 37,3, 37,5, 44, 62,2, 67,7, 69,5, 72,5, 79,4, 82,2, 82,4, 97,9, 104, 104,2, 105,5, 108,9, 111,1, 112 et
113,2. Aucun trou, aucun bâtiment flottant, aucun arbre en pleine eau, aucune erreur de console.

| Image | Ce qu'on voit |
|---|---|
| `km-003.jpg` (km 2,9) | L'endroit le plus lourd : les toits du Havre et la côte de Graville |
| `km-037.jpg` (km 37,3) | La descente de la falaise de Tancarville, le village et les coteaux |
| `km-062.jpg` (km 62,2) | Villequier au bord de la Seine, sous son coteau : l'une des plus belles vues |
| `km-068.jpg` (km 67,7) | Le pont de Brotonne, réduit à un tablier plat |
| `km-082.jpg` (km 82,2) | Jumièges, son village et ses arbres |
| `km-113.jpg` (km 113,2) | L'arrivée dans Rouen par la Seine, au pont Guillaume-le-Conquérant |

La carte est dans `carte.jpg`, le profil dans `controle.jpg`.

Les défauts, tous hors de ce qu'une route a le droit de modifier :

1. **La marche d'eau du km 25,93**, dite plus haut.
2. **Les grands ponts n'en sont pas.** Le moteur dessine leur tablier à la hauteur des rives, sans pylône ni hauban. Le pont de Normandie n'est sur aucune des quatre images prises autour de lui (il longe la
   ligne, à droite du champ), Tancarville non plus, et Brotonne est un ruban près de l'eau. Trois des plus grands lieux de la route sont donc perdus.
3. **Les monuments sont des immeubles à fenêtres** : ni Saint-Joseph, ni Jumièges, ni Boscherville ne se reconnaissent.
4. **Des rubans clairs, tachés de brun, au milieu de l'eau** (vus aux km 25,8, 67,7, 79,4, 97,9, 112 et 113,2). Le code en donne une cause probable : `waters()` dessine l'axe du cours d'eau et la surface à la même hauteur,
   0,2 m au-dessus du sol. D'autres routes signalent le même défaut ; il pèse plus ici, où 66 % de la route suit la Seine.
5. **De faux arbres dans le port de Rouen**, au km 111,1 : deux « arbres » de 28 à 32 m seuls sur un quai. Sans doute une grue ou un silo ; non vérifié.
6. **Des arbres mesurés au-dessus de l'eau** : 7 209 sur 213 891. Le moteur en cache déjà la plus grande partie ; il en reste 2 103, sur les berges. Aucun ne choque sur les images.

## Choix de l'agent

- Tout le tracé : l'estuaire par le large, la falaise de Tancarville, le crochet de Saint-Wandrille, les coupes de Jumièges et de Roumare.
- La longueur, à 1,59 fois le vol d'oiseau pour une limite à 1,6 : il ne reste aucune place pour un détour de plus.
- Les six gares, leurs noms et leurs sortes ; le nom du Havre et celui de Rouen sont ceux des nœuds.
- Ne pas citer Sandouville sous le pont de Normandie, et donc ne pas y poser de village.
- Laisser la marche d'eau telle quelle, et la dire.

## Doutes

- **Du km 20,6 au km 31,7, onze kilomètres d'eau** : aucun objet, un horizon plat, et le pont de Normandie qu'on ne voit pas. C'est le passage le plus faible, 27 minutes de vol. Il tiendra mieux quand le pont sera dessiné.
- Du km 38,6 au km 58, encore vingt kilomètres au milieu du fleuve, presque tous à 6 m de l'eau. Les rives sont belles, mais le vol y est très régulier.
- Le premier village où l'on dort après Le Havre est au milieu d'un canal de port, entre des entrepôts.

## Ce qui n'est pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone. Entre les images, seuls les chiffres ont été contrôlés.
- L'arrivée en vol sur la place de la Cathédrale n'a pas été vue, seulement sa gare : la dernière image est au km 113,2.
- Les noms des villages ont été comparés aux villages déjà écrits du réseau, pas à tous les vrais lieux.
- Que le mascaret remontait la Seine et que la forêt de Brotonne est une hêtraie sont écrits de mémoire, comme la colonne « Ce qu'on voit » de la feuille de route.
- Les câbles ne sont ni dans les carreaux ni dans le jeu : la nature des « arbres » du km 98 n'est pas tranchée.
- Les images sont de jour, sans nuit ni pluie, en rendu logiciel. Aucune photo aérienne n'a été comparée au jeu.
- `dieppe-rouen`, qui finit au même nœud, n'est pas encore faite : non comparée.

## À reporter dans les fichiers communs

- `referentiel/SOURCES.md` : le paragraphe `le-havre-rouen/`, depuis `referentiel/lignes/le-havre-rouen/sources.md`, avec la ligne « `le-havre-rouen/villages.json` et `sites.json` : villages inventés pour Hyperbzz ;
  places calculées depuis les carreaux par `outils/villages.mjs` » ; les totaux de `carreaux/` et `lointain/` (+ 354 et + 33, moins ce que les routes voisines auront déjà apporté).
- `referentiel/reseau.json` : Le Havre → Rouen, à passer à l'état fait ; 114,5 km tracés pour 75,5 inscrits.
- `docs/passation.md` : l'état de la route, la marche d'eau des estuaires, les grands ponts sans pylône.
- `relief.json`, les courbes de niveau de la carte du jeu, n'est pas fait : `make.py relief le-havre-rouen` le fait sans téléchargement.
- Les traductions : les noms des lieux et des villages, si le jeu les affiche.
