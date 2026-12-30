# Rapport de `rennes-angers`

**La ligne, les 563 carreaux et les huit villages sont faits. Aucune vue ne dépasse le budget du moteur, aucun toit ni aucun arbre n'est traversé.** Deux passages ont été écartés avant de poser les villages : une cime
au km 51,8 et une vue trop lourde au km 78.

L'idée : franchir la vieille frontière de Bretagne, de forteresse en forteresse et de ruisseau en ruisseau, puis se laisser descendre par la Mayenne jusqu'aux prés inondables d'Angers.

## Les mesures du contrôle (`make.py trace`)

| Mesure | Valeur | Limite |
|---|---|---|
| Longueur | 174,1 km (174 065,1 m), 1,58 fois le vol d'oiseau | 1,15 à 1,6 |
| Plus long passage tout droit | 1 900 m | 2 000 m |
| Part qui suit un fil | 71 % (Vilaine 22 %, Mayenne 19 %, Usure 8 %, Sarthe 5 %, Hière 3 %, Chardonnière 3 %, Valière, Hill, Ébouel, Seiche, Denazé et Grez 2 % chacun) | 60 % au moins |
| Traversées de ville | 5,6 km, soit 3,2 % : Rennes, km 0,1 à 2,7 ; Angers, km 171 à 174 | 20 % |
| Lieux remarquables | 61, en 52 endroits : un tous les 3,3 km | un tous les 15 km |
| Plus long passage sans lieu | 17,1 km, de La Guerche à la Rincerie | 30 km |

**Les raccords** (`raccords.py`) : `brest-rennes` arrive à Rennes au cap 130°, cette route repart au cap 127° : **3°**. Elle arrive à Angers au cap 101°, `angers-tours` repart au cap 103° : **2°**. On veut 30° au plus, 60° est
la limite.

## Les tronçons

| De | À | Le fil |
|---|---|---|
| 0 | 2,7 | Rennes |
| 2,7 | 39 | La Vilaine, vers l'amont, jusqu'au château de Vitré |
| 39 | 43,4 | Vitré, puis les champs |
| 43,4 | 46,9 | La Valière et son lac |
| 46,9 | 53 | Le Hill, puis l'Ébouel |
| 53 | 59,3 | Le bois et le plateau du Pinel |
| 59,3 | 62,4 | La Seiche |
| 62,4 | 72,1 | La Guerche-de-Bretagne et la corne de sa forêt |
| 72,1 | 86,4 | L'Usure et l'étang de la Rincerie |
| 86,4 | 92,2 | Les champs, puis Craon et le parc de son château |
| 92,2 | 96,4 | Le Denazé |
| 96,4 | 98,5 | Le plateau |
| 98,5 | 102,9 | L'Hière |
| 102,9 | 109 | L'étang, le château et le bois de Bréon |
| 109 | 113,7 | La Chardonnière |
| 113,7 | 145,5 | La Mayenne |
| 145,5 | 148,7 | Le Grez |
| 148,7 | 161,7 | Les champs, de château en château, jusqu'au Plessis-Bourré |
| 161,7 | 170,9 | La Sarthe et les basses vallées |
| 170,9 | 174,1 | Angers : la Maine, puis l'arc par la Doutre |

Le détail est dans la feuille de route.

## La correction du tracé

Faite avant les villages, le 2026-12-30, avec l'outil d'atelier `bosse.py`. Seuls onze points de `trace.json` bougent ; aucun carreau refait ni ajouté.

| | Km 51,45 à 52,1 | Km 77,5 à 78,5 |
|---|---|---|
| Le défaut | L'abeille passait 14 m dans une cime, 0,6 m sous son sommet ; un arbre coupait aussi la vue vers elle, de 0,4 m | Une vue de 152 appels de dessin, sur trois tailles d'écran |
| Le remède | 42 m à gauche au plus | 40 m à droite au plus |
| Après | 21 m libres sous elle | 143 appels au plus, au pas de 20 m |

La ligne entière gagne 2,7 m : tous les kilomètres de la feuille de route restent justes.

**La recherche des arbres gênants** a été faite tous les 2 m sur toute la ligne, avec les arbres que le moteur plante : sous l'abeille et ses ailes, sur le trajet de la caméra à l'abeille, et autour de la
caméra. Avant : un seul passage, celui du km 51,8. Après : aucun. `cimes.mjs` : 0 m sous les cimes. `toits.mjs` : 0 toit traversé.

## Le profil du vol

Le vol va de 22,3 m d'altitude (km 168,2, sur la Sarthe) à 145,4 m (km 41, après Vitré) ; 1 844 m de montée en tout. Au-dessus du sol : de 5,5 à 45,7 m, 24 m au milieu.

- **Aucun pic parasite** : aucune bosse étroite de plus de 22 m. Les cinq sommets du profil sont de vrais plateaux : Vitré (km 41), le bois du Pinel (km 54), la forêt de La Guerche (km 71), le bois de Bréon (km 106) et Écuillé (km 153).
- **Une marche** : à Mirwault (km 113), la ligne descend du plateau à la Mayenne d'une cinquantaine de mètres. C'est l'entrée dans la vallée.
- **Aucune plongée raide** : 15 % au plus, une seule fois, au km 44, en arrivant sur le lac de la Valière ; 13,8 % au km 59,6.
- **Au plus bas du profil, du km 163 au km 171**, le vol est presque plat : ce sont les basses vallées.

## Ce qui est fabriqué

| | |
|---|---|
| Ligne | 146 communes, 175 reliefs, 250 bâtiments, 83 eaux |
| Emplacements d'objets | 645 (230 berges, 47 toits, 368 arbres) ; plus grand écart 1 824 m, à partir du km 105,7 |
| Carreaux | 563 : 552 faits, 11 partagés, tous à Angers |
| Carrés lointains | 103 : 45 faits, 58 partagés |
| Poids | 32,5 Mo ajoutés (32,0 de carreaux, 0,5 de lointain), soit 0,19 Mo par km. Avec les partagés : 35,2 Mo |
| Carreau le plus lourd | `432_6713`, à Angers : 287 Ko, partagé. Le plus lourd fait ici : `386_6788`, à Vitré, 231 Ko |

LiDAR HD : quelques trous le long de la Sarthe, comblés par le MNS corrélé dans 14 carreaux, jamais sous la ligne. Un point du relief est corrigé à la main, au bord du carreau `390_6777`, de 97,5 à 97,4 m, pour joindre
son voisin. Le détail est dans
`referentiel/lignes/rennes-angers/sources.md`. Pendant la fabrication, le service de l'IGN a répondu « 400 » au moins deux fois ; relancer a suffi.

## Le budget du moteur

Mesuré le 2026-12-30 par `budget-ligne.mjs` sur toute la ligne, villages posés, au pas de 100 m : 1 741 lieux sur cinq tailles d'écran, puis 416 lieux pendant qu'un niveau de détail en remplace un autre.
**0 vue au-dessus** de 450 000 triangles ou de 150 appels.

| Pire vue | Valeur | Où |
|---|---|---|
| Triangles | 389 216 | km 173,7, carreau `431_6714`, ordinateur et téléphone couché : Angers, dans la Doutre |
| Appels de dessin | 143 | km 78,08, carreau `392_6760`, ordinateur et téléphone couché, compté au pas de 20 m du km 77 au km 79,5 ; 140 au pas de 100 m. Ce sont des vergers et des haies |
| Triangles, pendant un changement de niveau | 337 827 | km 174, carreau `432_6714` |
| Appels, pendant un changement de niveau | 132 | km 23,4, carreau `372_6787` : le village de Châteaubourg |

Avant la correction du tracé, trois vues dépassaient, toutes au km 78.

## Les gares

Huit villages pour 174,1 km, tous les 15,5 à 25,0 km ; le tableau est dans la feuille de route. `node outils/villages.mjs rennes-angers --controle` : « 8 villages, every check holds », sans aucune note. `planchers.mjs` : « free »
partout ; de 161 à 278 boîtes, sous les 280 voulues, sauf Châteaubourg : 289, pour 320 permises.

| | En bas | Entre deux | En l'air | Une même sorte | Sortes différentes |
|---|---|---|---|---|---|
| Obtenu | 4 (50 %) | 3 (38 %) | 1 (13 %) | 25 % | 6 |
| Fourchette, 8 villages et plus | 35 à 50 % | 35 à 55 % | 5 à 15 % | 30 % au plus | cinq au moins |

- **Dans l'ordre** : clairière, sur pilotis, sur les toits, clairière, dans les arbres, barge, en l'air, dans les arbres. Ce sont les sortes proposées par l'outil : aucun écart, aucun grand mât.
- **Aux nœuds** : `angers-tours` commence en barge, et le dernier village d'ici est dans les arbres. À Rennes, le premier village est une clairière : **le dernier village de `brest-rennes`, pas encore posé, ne doit pas en être une.**
- **Ce qui n'a pas tenu** : un village en corniche sous le château de Vitré. De 38 790 à 38 820 m, les planchers sont libres mais la vue au repos touche le relief ou les arbres, de 0,3 m ; à 38 770 m elle ne tourne que de
  60° ; aux dix autres places essayées, l'auberge ou des maisons entrent dans un toit ou un arbre. À Chenillé-Changé, la corniche échoue aux deux places essayées.
- **Peu de jeu** : trois écarts font de 24,9 à 25,0 km, pour toucher Vitré, La Guerche, Craon et Château-Gontier. Le village de Craon est donc à 2,6 km du bourg, dans une haie.
- **Les petits villages** : trois maisons seulement à Chenillé-Changé, comme souvent en l'air ; six à Craon ; sept ailleurs.
- **Les grandes routes** : aucune gare à moins de 100 m d'une route à deux chaussées. La plus proche est à 194 m, à Rennes ; ensuite 445 m, à Châteaubourg. Le bout, à Angers, est à 72 m d'une voie « de type autoroutier » : le nœud est
  imposé, et on n'y dort pas ici.
- **Les noms** : aucun n'est déjà pris dans les arbres des autres routes ni dans le fichier des nœuds. L'absence d'un lieu réel du même nom n'a pas été cherchée.
- **À Châteaubourg, la gare a avancé de 8 m**, du mètre 23 440 au mètre 23 448. Vu dans le jeu, la tour était à 6 m du quai, sans rien pour y passer : le moteur ne dessine pas de passerelle pour un village sur
  pilotis. Elle touche maintenant le quai. Même sorte ; revu dans le jeu.
- **Vus dans le jeu**, à la descente, à l'arrêt et de dehors : les huit villages et la gare d'arrivée, au pont de Verdun.
- **Vues de dessus, toutes regardées** : rien de mal posé. À La Guerche, le village tient dans la cour d'une ferme ou d'un domaine, entre les bâtiments et le chemin ; à Craon, la passerelle fait 22 m, au-dessus d'un champ.
- **La ligne pour `SOURCES.md`** : « `rennes-angers/villages.json`, `sites.json` : villages inventés pour Hyperbzz ; places calculées depuis les carreaux par `outils/villages.mjs` ».
- **Aucune sorte neuve** proposée, aucun emblème.

## Ce qui se voit dans le jeu

Quarante-six images prises au moteur le 2026-12-30 et toutes regardées, dont dix avant la correction. Aucun trou dans le sol, aucun bâtiment flottant, l'abeille entière partout. Six sont ici.

| Image | Ce qu'on voit |
|---|---|
| `km-039.jpg` (km 38,7) | Les toits de Vitré, serrés sur leur butte |
| `km-052.jpg` (km 51,8) | L'étang sur l'Ébouel, à l'endroit corrigé : l'arbre est maintenant à droite |
| `km-115.jpg` (km 114,7) | Château-Gontier sur ses deux rives, et la Mayenne |
| `km-133.jpg` (km 132,7) | Le château du Haut Rocher en haut de son coteau, au-dessus de la Mayenne, 200 m avant le village en l'air |
| `km-164.jpg` (km 163,5) | La Sarthe et les prés des basses vallées |
| `km-173.jpg` (km 173,2) | Les toits d'Angers, 500 m avant l'endroit le plus lourd. La page de mesure ne sait pas partir plus loin : elle garde un kilomètre devant elle |

La carte entière est dans `carte.jpg`, le profil dans `controle.jpg`.

**Les trois points signalés à la relecture du dessin : rien à reprendre.** Km 100,3 : l'abeille longe un bosquet et un cours d'eau, au-dessus d'un champ. Km 112,7 : elle passe au-dessus des arbres de la Chardonnière, la vue reste libre. Km 162,3 : elle
survole les arbres du bord de la Sarthe ; le pylône, à 43 m, ne se voit pas à l'image.

## Les défauts, et ce qu'il faudrait

| Défaut | Proposition |
|---|---|
| **Des éclats blancs en ligne sur l'eau**, sur les lacs de la Valière et de la Rincerie, sur l'Ébouel, et surtout la Mayenne (km 113,4, 132,7, 139,5) et la Maine (km 171) | Déjà signalés sur d'autres routes : sans doute le ruban du cours d'eau qui perce la surface. À régler dans le moteur, pour tout le réseau |
| **L'eau qui monte un peu sur la berge**, au pied du coteau du Haut Rocher (km 132,7) : trois ou quatre troncs du bord ont le pied mouillé | Là où le contour de l'eau et le relief ne coïncident pas. Mineur ; le tracé n'y est pour rien |
| **Les châteaux ressemblent à des immeubles** : Craon, le Haut Rocher | Défaut connu du moteur : tout bâtiment y a les mêmes murs et les mêmes fenêtres |
| **Neuf hauteurs de bâtiments douteuses** à moins de 300 m, sur 24 413 | La BD TOPO y donne plus de 8 m de plus que le LiDAR. La plus visible : 1 155 m², au km 173,6, à 45 m de la ligne, 21,5 m contre 9,9 au plus. La liste est dans `sources.md`. Rien n'a été corrigé : à trancher avec les autres routes |

## Choix de l'agent

- Tout le tracé, les places des huit villages et les noms des sept qui ne sont pas à un nœud.
- Les deux écarts de la ligne, leur côté et leur largeur.
- Vitré sur ses toits plutôt qu'en corniche ; La Guerche et Craon plutôt que l'étang de la Rincerie et le château de Bréon, pour tenir les écarts de 15 à 25 km.
- Le Plessis-Bourré rattaché à Écuillé, le Haut Rocher à Chenillé-Champteussé.
- Les six images : cinq beaux lieux, et le plus près possible de l'endroit le plus lourd.

## Ce qui n'est pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone. Entre les images, seuls les chiffres ont été contrôlés.
- **Le dernier kilomètre n'a aucune image**, sauf ses 200 premiers mètres et la gare du pont de Verdun : ni l'approche, ni le château d'Angers. Seuls les toits, les arbres et le budget y ont été calculés.
- La recherche des arbres gênants ne vaut que pour la vue habituelle, pas pour une vue tournée ou éloignée par le joueur.
- Le budget est compté tous les 100 m, et tous les 20 m seulement du km 77 au km 79,5 : une pointe entre deux points peut échapper. Les vues tournées n'ont pas été comptées.
- Le château de Vitré, la basilique de La Guerche et le Plessis-Bourré ne se reconnaissent pas à coup sûr dans les images.
- Une image d'avant la correction, au km 162,3, a signalé que le curseur de la page ne bougeait pas ; le programme de capture l'a prise quand même, et elle est nette.
- Les images sont en rendu logiciel, de jour : ni nuit, ni pluie.
- La durée de fabrication complète n'a pas été relevée.
- Les faits cités de mémoire sont listés à la fin de la feuille de route.

## À reporter dans les fichiers communs

- `referentiel/reseau.json` : Rennes → Angers, fabriquée, 174,1 km (il porte encore 116,0 et `todo`).
- `referentiel/SOURCES.md` : le paragraphe de `sources.md`, et la ligne des villages donnée plus haut.
- `referentiel/SOURCES.md`, tableau des bords : la ligne du carreau `390_6777`.
- `docs/passation.md` : la route est faite ; restent la relecture et les défauts du moteur ci-dessus.
