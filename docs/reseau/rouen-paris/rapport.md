# Rapport de `rouen-paris`

**La route est livrée et tient toutes ses limites** : `make.py trace` ne reproche rien, aucune vue ne dépasse le budget du moteur, aucun toit n'est traversé, les
dix villages passent leurs contrôles, le raccord de Paris tourne de 18°. Elle a été relue, corrigée et refaite ; tout ce qui suit décrit la route refaite.

L'idée : remonter la Seine de clocher en falaise, quitter l'eau à chaque boucle pour voir ce que le fleuve a sculpté, puis entrer dans Paris par l'Arc de Triomphe.

## Ce que la relecture demandait

| Défaut | Ce qui est fait |
|---|---|
| Important : le départ, à 125 m au-dessus de Rouen | **Redessiné.** La ligne part au cap 32°, à 46,8 m d'altitude, 32 m au-dessus du parvis ; elle contourne la cathédrale par le nord et passe devant l'abbatiale Saint-Ouen, entre 27 et 32 m du sol jusqu'au km 0,8. L'ancien tracé est rejoint au km 1,64 ; après, rien ne bouge, sauf les kilomètres : + 0,3 |
| Important : six toits traversés, dont l'Hôtel-Dieu à l'arrivée | **Plus aucun.** Mesuré mètre par mètre avec les toits que dessine le moteur, dont le faîte est maintenant plafonné à 5 m au-dessus du mur. Le tracé n'a pas bougé pour cela |
| Mineurs 5, 6, 7 et 9 : la butte du Hutrel, l'île de Pampou, le pont de Bougival, le château de Gaillon | Corrigés ou dits dans la feuille de route |
| Mineur 8 : les gares | Posées : voir « Les gares » |

Restent, tous mineurs :

- **Un passage haut après Rouen, du km 1,04 au km 1,66**, à plus de 60 m du sol et à 104 m au plus (km 1,4 à 1,5). La pente est limitée à 15 % et la côte
  Sainte-Catherine se passe à 165 m d'altitude : l'abeille doit prendre sa hauteur dès le km 0,9. C'est la moitié de l'ancien passage, qui partait du nœud.
- **Neuf autres passages à plus de 60 m du sol** : km 2,45 à 2,77 (88 m), 3,93 à 4,38 (116 m), 11,83 à 12,11 (90 m), 154,37 à 154,74 (92 m), et des pointes de moins de
  350 m à 60 à 66 m aux km 52,8, 105,5, 150,9, 170,6 à 170,9 et 174,2. Même cause, ou un monument à franchir.
- **Au ras des bois** : sous la hauteur médiane du bois inscrite dans le carreau, de 2,7 m au km 24,1 (50 m de long), de 1,6 m au km 161,6 (15 m) et de 0,2 m au
  km 12,5 (10 m). Mesuré par la relecture ; la ligne n'a pas changé là. Aucun arbre isolé n'est traversé.
- **Dix-neuf virages de plus de 30° d'un segment de 100 m au suivant**, dont 55,7° au km 140,6, à la sortie de Poissy, et 53,2° au km 152,9, avant l'aqueduc de Louveciennes.
- **La marche de 10 m au nœud de Paris** : cette route finit à 68,8 m d'altitude, `paris-sens` part à 58,9 m.

## Les mesures du contrôle (`make.py trace`)

| Mesure | Valeur | Limite |
|---|---|---|
| Longueur | 174,5 km, 1,55 fois le vol d'oiseau | 1,15 à 1,6 |
| Plus long passage tout droit | 1 950 m | 2 000 m |
| Part qui suit un fil | 80 %, 72 % avec les villes, toute sur la Seine | 60 % au moins |
| Traversées de ville | 10,9 %, soit 19 km : Rouen, Poissy, Saint-Germain-en-Laye, du Mont-Valérien à Notre-Dame (12,9 km) | 20 %, et 15 km chacune |
| Lieux remarquables | 83, en 77 endroits : un tous les 2,3 km | un tous les 15 km |
| Plus long passage sans lieu | 7,7 km | 30 km |

L'Epte est déclarée mais longée moins de 2 km : elle ne compte pas. Aucune droite n'a eu besoin d'une ligne dans `ALLOWED`. La route couvre un seul tronçon de
`reseau.json`, Rouen → Paris : du km 0 au km 174,5. Les 83 lieux de la feuille de route, kilomètre et distance, sont exactement ceux du contrôle.

## Les nœuds

Caps mesurés entre le nœud et le point à 100 m, par `raccords.py`.

| Nœud | On arrive | On repart | Virage |
|---|---|---|---|
| `rouen` | `dieppe-rouen` et `le-havre-rouen`, pas encore dessinées | cette route, cap 32° | à mesurer |
| `paris` | cette route, cap 184° | `paris-sens`, cap 166° | **18°**, sous les 30° voulus |

Pour les deux routes qui arrivent à Rouen : finir entre les caps 2° et 62°, vers 47 m d'altitude, et ne pas finir par un village de la sorte `clearing`.

## Le profil du vol

Regardé sur `controle.jpg` et relu tous les 10 m contre le sol, les arbres et les toits de la fabrique, sur 18 m de large. Le vol va de 10 à 188 m, 2 147 m de
montée en tout, pente de 15 % au plus. La hauteur médiane est de 21 m au-dessus du sol et de 14 m au-dessus du décor ; le plus bas est à 5,7 m du sol
(km 115,3) et à 5,5 m du décor.

- **Le départ refait** : ni pic, ni marche, ni plongée, ni vol dans les arbres. Il descend de 46,8 à 40,2 m au km 0,7, puis monte à 15 % jusqu'à la côte Sainte-Catherine.
- **Aucun faux pic, aucune marche** dans le reste de la route. Les pointes étroites sont celles de vrais lieux sous la ligne : Château-Gaillard (km 52,8), une
  colline (km 104,9), la collégiale de Poissy (km 140,3), l'Arc de Triomphe (km 168,8), Saint-Augustin (km 170,8), la tour Saint-Jacques (km 174).

## Les gares

**Dix villages et le bout** : `node outils/villages.mjs rouen-paris --controle` répond « 10 villages, every check holds ». Le tableau, avec les raisons, est dans la feuille de route.

| Km | 0 | 17,3 | 33,6 | 52,8 | 76,1 | 92,7 | 107,8 | 124,3 | 139,4 | 158 | 174,5 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Commune | Rouen | Pont-de-l'Arche | Andé | Les Andelys | Vernon | La Roche-Guyon | Mantes-la-Jolie | Meulan-en-Yvelines | Poissy | Rueil-Malmaison | Paris |
| Sorte | `clearing` | `canopy` | `stilts` | `air` | `barge` | `clearing` | `stilts` | `roofs` | `canopy` | `roofs` | bout |

- **Répartition** : 50 % en bas (35 à 50), 40 % entre deux (35 à 55), 10 % en l'air (5 à 15), six sortes, aucune plus de deux fois. Dans la fourchette, sans phrase
  d'écart. Les écarts vont de 15 à 23,2 km. Quatre sortes s'écartent de la proposition de l'outil, et la feuille de route dit pourquoi. Aucune sorte neuve n'est demandée.
- **Trois gares ont été glissées**, parce que le contrôle ne voit pas tout. À Andé, l'auberge était dans la cime d'un arbre que les données posent sur l'eau : `villages.test.mjs`
  l'a refusée, la vue de dessus ne la montrait pas ; la gare est 60 m plus loin. À Mantes, la première place mettait l'auberge sur une route. À Pont-de-l'Arche, la vue au repos
  rasait un arbre. Après la seconde relecture, deux villages ont encore changé : à
  Poissy, l'auberge et six maisons de la corniche étaient dans des arbres de 15 m, que l'outil ne voit pas pour cette sorte ; le village est maintenant dans les cimes, 20 m plus loin, et celui de Rueil
  passe sur les toits de la Malmaison. Les planchers des dix villages ont été comparés un par un aux arbres et aux toits : tout est dégagé.
- **Ce qui reste juste** : à La Roche-Guyon, un pré est la seule sorte possible ; à Meulan et aux Andelys, les planchers sont serrés, et le village en l'air n'a que trois maisons.
- **Pour les voisines** : les villages de `paris-sens` ne sont pas posés ; son premier ne doit pas être `roofs`. Celui de Rouen est `clearing`.
- **À reporter dans `referentiel/SOURCES.md`** : « `rouen-paris/villages.json` et `sites.json` : villages inventés pour Hyperbzz ; places calculées depuis les carreaux par
  `outils/villages.mjs` ».
- **À reporter dans `referentiel/reseau.json`** : l'état fait, et 174,5 km.

## Ce qui est fabriqué

| | |
|---|---|
| Ligne | 1 747 points ; 192 communes, 175 reliefs, 465 bâtiments, 112 eaux |
| Emplacements d'objets | 593 (113 berges, 66 toits, 414 arbres) ; plus grand écart 2 282 m, à partir du km 141,9, en forêt de Saint-Germain |
| Carreaux | 581 : 562 faits pour cette route, 19 partagés avec les deux autres lignes de Paris ; un seul de plus pour le nouveau départ, `563_6929` |
| Carrés lointains | 99 : 38 nouveaux pour `dev`, 61 partagés |
| Poids ajouté | 46,5 Mo (46,1 de carreaux, 0,4 de lointain), soit **0,27 Mo par km** |
| Carreau le plus lourd | `561_6929`, à Rouen : 303 Ko |
| Durées de la reprise | ligne : 2 min 12 s ; carreaux : 47 s, tous les autres étant déjà là |

Trois carreaux gardent leur correction d'un point de relief, 0,7 à 1,2 m, pour joindre leur bord à celui du voisin : `564_6918`, `590_6886` et `617_6878`.
Le LiDAR HD manque par taches dans 22 carreaux, le long de la Seine, et le MNS corrélé y répond partout. Le détail est dans `referentiel/lignes/rouen-paris/sources.md`.

## Le budget du moteur

Mesuré le 2026-12-29 par `budget-ligne.mjs` sur toute la ligne refaite, au pas de 100 m, sur `dev` repris : 1 746 lieux, sur cinq tailles d'écran, puis 432 lieux pendant
qu'un niveau de détail en remplace un autre. **0 vue au-dessus** de 450 000 triangles ou de 150 appels.

| Pire vue | Valeur | Où |
|---|---|---|
| Triangles | 419 075 | km 158,3, carreau `639_6863`, ordinateur et téléphone couché : le parc de la Malmaison |
| Appels de dessin | 121 | km 0,5, carreau `562_6928`, ordinateur et téléphone couché : la vieille ville de Rouen |
| Triangles, pendant un changement de niveau | 366 427 | km 158,7, carreau `639_6864` |

Il reste 7 % de marge au km 158,3. Au pas de 100 m, une pointe plus courte peut passer entre deux lieux ; les vues tournées ne sont pas comptées.

## Ce qui se voit dans le jeu

Dix images prises au moteur sur la route refaite, toutes regardées (km 0,1, 0,5, 1,5, 52,5, 52,8, 92,8, 124, 158,3, 168,4 et 173,1) ; six sont ici. Toutes ont été refaites : les
kilomètres ont bougé, et le moteur dessine autrement les grands toits. Aucun trou dans le relief sous la ligne, aucune erreur de console.

| Image | Ce qu'on voit |
|---|---|
| `km-001.jpg` (km 0,5) | La vieille ville de Rouen, à hauteur des toits ; une rue et un petit cours d'eau à droite |
| `km-053.jpg` (km 52,5) | Château-Gaillard sur son éperon ; le donjon est dessiné comme un immeuble à fenêtres |
| `km-093.jpg` (km 92,8) | La Roche-Guyon : le château au pied de la falaise, son donjon au-dessus. Le plus beau lieu de la route |
| `km-124.jpg` (km 124) | Meulan entre les deux bras de la Seine, avec de gros arbres dans l'eau |
| `km-158.jpg` (km 158,3) | L'endroit le plus lourd : le parc de la Malmaison, avec la ville au fond |
| `km-168.jpg` (km 168,4) | L'arrivée sur la place de l'Étoile ; l'Arc de Triomphe est un immeuble à fenêtres |

La carte entière est dans `carte.jpg`, le profil dans `controle.jpg`.

Les défauts, tous hors de ce qu'une route a le droit de modifier :

1. **Des arbres dans l'eau** : 23 658 arbres isolés sur 608 306 (3,9 %) sont dans une surface d'eau de la BD TOPO, dans 357 carreaux. **203 emplacements d'objets,
   sur les 414 posés sur un arbre, sont sur l'un d'eux.** Visible à Meulan. Le filtre se fait dans le moteur et dans la fabrique, pour toutes les lignes ;
   `emplacements.json` sera alors à refaire, et `sites.json` à relancer.
2. **Du ciel au travers des collines lointaines** : de minces fentes claires dans les reliefs du fond, au km 52,5, derrière Les Andelys. La cause n'a pas été cherchée.
3. **Les monuments dessinés comme des immeubles**, avec un toit de tuiles et des fenêtres : Château-Gaillard, La Roche-Guyon, l'Arc de Triomphe. Sur
   une route faite de monuments, c'est ce qui se remarque le plus. À Rouen, ni la cathédrale ni Saint-Ouen ne se reconnaissent sur les images prises.
4. **Le barrage de Poses, le pont médiéval de Vernon et l'aqueduc de Louveciennes ne se reconnaissent pas**, et l'eau monte un peu sur la rive au barrage de Poses : vu sur
   les images d'avant la reprise, non refaites. La ligne n'a pas changé là.
5. **De fausses cimes, vers le km 112** : 23 arbres de plus de 45 m, à 450 m au moins de la ligne (carreaux `608_6874` et `609_6874`). Sans doute des pylônes ou des
   cheminées ; non vérifié.

## Choix de l'agent

- Tout le tracé, et d'abord la Seine suivie dans ses boucles, les coupes d'Elbeuf et de Moisson, l'entrée dans Paris par l'ouest.
- Le départ au cap 32°, par le nord de la cathédrale : la première image est la vieille ville, à hauteur des toits.
- L'arrivée au parvis par le nord, qui donne les 18° du raccord avec `paris-sens`.
- Le château de Gaillon laissé de côté, pour garder la marge de longueur.
- Les dix gares, leurs noms et leurs sortes ; ni un arbre ni un bâtiment corrigé à la main pour cacher les défauts ci-dessus.

## Doutes

- Le passage haut du km 1 à 1,7, juste après une vieille ville volée à hauteur des toits.
- La moitié des objets posés sur un arbre sont au-dessus de l'eau ; c'est le même défaut que sur `paris-sens`, en plus fort.
- La Seine fait à elle seule 72 % de la route : les kilomètres 25 à 52 et 54 à 76 ne montrent guère que le fleuve, ses îles et ses coteaux.
- 174,5 km pour 118 inscrits dans `reseau.json` : à 25 km/h, 7 h de vol.
- De la forêt de Saint-Germain à la machine de Marly (km 140,8 à 154,6), la route n'a pas de fil.

## Ce qui n'est pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone. Entre les images, seuls les chiffres ont été contrôlés.
- L'arrivée sur le parvis n'a pas été vue : la page de mesure ne part pas plus près du bout que le km 173,1. Les deux virages de plus de 35° n'ont pas été regardés en mouvement.
- Les villages ont été vus de dessus et mesurés, pas regardés dans le jeu. Leurs noms ont été comparés aux villages déjà écrits du réseau, pas aux vrais lieux. Que la
  marée remonte jusqu'à Poses, la roue du moulin d'Andé, les boves et les roses de la Malmaison sont écrits de mémoire.
- Les images sont de jour, sans nuit ni pluie, en rendu logiciel : leurs temps d'image ne disent rien d'un téléphone.
- La colonne « Ce qu'on voit » de la feuille de route est en grande partie écrite de mémoire : seuls les lieux des images ci-dessus ont été regardés.
- Aucune photo aérienne n'a été comparée au jeu. D'autres routes en cours ont pu faire les mêmes carreaux à Paris : non comparé.

## À reporter dans les fichiers communs

- `referentiel/SOURCES.md` : le paragraphe `rouen-paris/`, depuis `referentiel/lignes/rouen-paris/sources.md`, avec la ligne des villages ; les totaux de `carreaux/` et
  `lointain/` (+ 562 et + 38, moins ce que les routes voisines auront déjà apporté).
- `referentiel/reseau.json` : Rouen → Paris, à passer à l'état fait ; 174,5 km tracés pour 117,7 inscrits.
- `docs/passation.md` : l'état de la route, les arbres dans l'eau.
- `relief.json`, les courbes de niveau de la carte du jeu, n'est pas fait : `make.py relief rouen-paris` le fait sans téléchargement.
- Les traductions : les noms des lieux et des villages, si le jeu les affiche.
