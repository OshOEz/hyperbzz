# Rapport de `bourges-moulins`

La route est faite : ligne, 467 carreaux, 92 carrés lointains, neuf villages, documents. `make.py trace` ne reproche rien, les deux nœuds sont bien pris et aucun toit n'est traversé. Ce que l'agent
principal doit savoir :

1. **Le budget est tenu partout, avec de la marge** : 364 124 triangles et 137 appels de dessin au plus, villages posés.
2. **L'abeille traverse des cimes** sur 146 m en tout, en cinq endroits, de 3,7 m au plus. Au km 5,3, un feuillage couvre la moitié droite de l'écran, mais ni l'abeille ni le ciel. Rien n'a été
   déplacé : le décalage exact est donné plus bas, à longueur presque égale.
3. **Un croisement de câbles est bas** : au km 127,8, l'abeille vole de 15 à 18 m du sol en croisant une ligne électrique. La hauteur des câbles n'est pas dans les données : on ne sait pas
   si elle passe dessus, dessous ou à travers.

L'idée : les eaux calmes du milieu de la France. Le canal de Berry et l'Auron, les étangs de Tronçais, et à chaque halte les pierres des moines et des ducs, jusqu'à l'Allier.

## Les mesures du contrôle (`make.py trace`)

| Mesure | Valeur | Limite |
|---|---|---|
| Longueur | 144,6 km, 1,59 fois le vol d'oiseau | 1,15 à 1,6 |
| Plus long passage tout droit | 1 800 m | 2 000 m |
| Part qui suit un fil | 63 % ; 62 % avec les villes | 60 % au moins |
| Traversées de ville | 6,7 km, soit 4,7 % : Bourges (km 0 à 3,8), Saint-Amand-Montrond (km 58,4 à 61,3) | 20 % |
| Lieux remarquables | 37, en 34 endroits : un tous les 4,3 km | un tous les 15 km |
| Plus long passage sans lieu | 13,2 km | 30 km |

Les fils : l'Auron 26 %, le canal de Berry 20 %, l'Anguillerie 6 %, la Sologne 5 %, la Chaîne 4 %, le Cher 3 % ; un même kilomètre peut suivre deux fils. Le détail est dans la feuille de route.
Aucune droite n'a eu besoin d'une ligne dans `ALLOWED`.

La route couvre un seul tronçon de `reseau.json`, Bourges → Moulins : **du km 0 au km 144,6**. Les kilomètres de chaque morceau :

| Km | Morceau | Km | Morceau |
|---|---|---|---|
| 0 à 2,7 | Bourges | 70 à 82 | Le Cher traversé, les étangs, Saint-Bonnet |
| 2,7 à 31,1 | Le lac du Val d'Auron, l'Auron et le canal de Berry | 82 à 89 | La Sologne, dans la forêt de Tronçais |
| 31,1 à 32,8 | Dun-sur-Auron | 89 à 95,5 | Le haut pays, l'étang du Breux |
| 32,8 à 39,3 | L'Auron et le canal de Berry | 95,5 à 105 | L'Étang Neuf, la Chaîne, la Bieudre |
| 39,3 à 47 | Le ruisseau de l'Anguillerie | 105 à 118 | Pont Lung, puis la Burge et Bourbon-l'Archambault |
| 47 à 56 | Meillant, La Celle, la descente sur le Cher | 118 à 131,5 | Saint-Menoux et Souvigny |
| 56 à 62,8 | Noirlac, Saint-Amand-Montrond | 131,5 à 141,5 | La Queune |
| 62,8 à 70 | Le canal de Berry, Drevant, Ainay-le-Vieil | 141,5 à 144,6 | L'Allier |

**Les caps aux nœuds** (`raccords.py` ; entre le nœud et le point à 100 m ; 30 degrés au plus, 60 en limite dure) :

| Nœud | On arrive par | On repart par | Virage |
|---|---|---|---|
| `bourges` | `orleans-bourges`, cap 126 | cette route, cap 134 | **8 degrés** |
| `bourges` | `tours-bourges`, cap 123 | cette route, cap 134 | **11 degrés** |
| `moulins` | cette route, cap 136 | `moulins-roanne`, cap 141 | **5 degrés** |

Les trois routes voisines ne sont que dessinées : la marche en hauteur aux deux nœuds ne se connaît pas encore. Cette route part à 190,4 m et arrive à 220,7 m.

**Les virages.** Les plus forts : 35 degrés en 100 m aux km 102,8 et 134,0, puis 29 au km 86,7.

## Le profil du vol

Regardé sur `controle.jpg`, puis relu sur les carreaux. Le vol va de 132 m, au lac du Val d'Auron, à 408 m, au km 94,8, avec 1 774 m de montée en tout. La hauteur médiane au-dessus du sol est de
27 m, la plus petite de 6 m, la plus grande de 70 m.

- **Un grand sommet, du vrai relief** : le haut pays entre Tronçais et Cérilly, du km 85 au km 102.
- **Une plongée** : au km 55,9, l'abeille quitte le plateau boisé et descend sur le Cher, 73 m en 700 m. C'est là qu'elle est le plus haut au-dessus du sol. À l'image, on voit Noirlac au loin.
- **Aucune marche** : la pente ne dépasse jamais 15 m pour 100 m, aux km 55,9, 56,0 et 72,1.
- **Des dents de scie** de bois en bois, sur l'Auron surtout, du km 5 au km 35. Aucun pic étroit, hors une bosse de 14 m au km 97,8, à l'entrée de Theneuille.
- **Aucun toit traversé** (`toits.mjs`), le km 79,3 compris : à l'image, l'abeille y est au-dessus des bois. Rien à redire non plus au km 103,3.

Les passages hauts s'expliquent tous par le terrain : elle ne redescend pas aussi vite que le sol.

| Km | Hauteur au plus | Pourquoi |
|---|---|---|
| 5,3 à 5,5 | 47 m | des arbres de près de 50 m au bord de l'Auron, d'après le LiDAR |
| 55,6 à 56,0 | 70 m | le bord du plateau, au-dessus du Cher |
| 61,8 à 62,0 | 51 m | la butte de Saint-Amand, qui monte de 24 m en 200 m |
| 67,5 à 67,7 | 48 m | de grands arbres au bord du Cher |
| 74,6 à 74,9 | 58 m | la descente dans le vallon des étangs Roux |
| 88,5 et 89,3 | 51 m | les deux bords du vallon de la Moulière |

**Dans les arbres**, au pas de 2 m, 146 m en tout :

| Km | Longueur | Sous la cime, au plus | À l'image |
|---|---|---|---|
| 5,31 à 5,39 | 64 m | 3,7 m | Le feuillage couvre la moitié droite de l'écran, les pieds de l'abeille dedans. Elle reste visible, l'horizon aussi |
| 13,27 | 20 m | 2,4 m | L'image, prise 50 m plus loin, est dégagée |
| 15,36 | 32 m | 1,3 m | L'image, prise juste avant, montre un feuillage tout près à droite |
| 73,56 | 4 m | 2,4 m | Pas regardé |
| 84,14 | 26 m | 2,8 m | Des cimes de part et d'autre, plus hautes qu'elle à gauche ; rien ne remplit l'écran |

Le décalage à faire, si l'agent principal le veut, avec l'outil d'atelier `bosse.py` (une bosse douce, nulle aux deux bouts). Le calcul garde la hauteur de vol d'aujourd'hui :

| Km | Commande, depuis l'arbre de la route | Ensuite |
|---|---|---|
| 5,0 à 5,7 | `python3 ../bosse.py bourges-moulins 5000 5700 24`, soit 24 m vers la gauche au km 5,35 | plus rien dans les arbres, 9 m au moins au-dessus des cimes |
| 83,8 à 84,5 | `python3 ../bosse.py bourges-moulins 83800 84500 -32`, soit 32 m vers la droite au km 84,15 | plus rien dans les arbres, 12 m au moins |

La ligne serait alors à refaire, puis les villages à recontrôler.

**Les câbles.** La fabrique n'a pas la hauteur des câbles, et les images n'en montrent aucun. L'abeille en croise huit ; sa hauteur, à 60 m près de chaque croisement :

| Km | 1,95 | 28,8 | 49,8 | 107,85 | 108,1 | 127,8 | 132,3 | 134,8 |
|---|---|---|---|---|---|---|---|---|
| Hauteur au-dessus du sol | 21 à 25 m | 24 à 27 m | 18 à 27 m | 17 à 28 m | 24 à 31 m | 15 à 18 m | 29 m | 30 à 34 m |

Les km 28,8, 108,1 et 132,3 sont des lignes de 400 000 volts. Partout, elle passe entre deux pylônes.

## Ce qui est fabriqué

| | |
|---|---|
| Ligne | 62 communes, 145 reliefs, 106 bâtiments, 67 eaux |
| Emplacements d'objets | 494 (154 berges, 33 toits, 307 arbres). Plus grand écart : 2 348 m, à partir du km 84,2 |
| Carreaux | 467, 22,9 Mo : tous nouveaux |
| Carrés lointains | 92, 1,0 Mo : 60 nouveaux, 32 partagés avec `dev` |
| Poids ajouté à `dev` | 23,5 Mo (22,9 de carreaux, 0,6 de lointain), soit **0,16 Mo par km** |
| Carreau le plus lourd | `654_6664`, à Bourges : 265 Ko |
| Durées | 2 min pour la ligne, 1 h 50 environ pour les carreaux, deux relances comprises, après deux erreurs 400 passagères de l'IGN |

LiDAR HD absent sur une part d'un seul carreau, `675_6616`, à 70 m de la ligne vers le km 80,5 : comblé par le MNS corrélé. Deux points du relief ont été corrigés à la main, de 0,1 m, au bord des carreaux `666_6617` et `722_6608`, pour
joindre leurs voisins : le tableau est dans `sources.md`.

## Le budget du moteur

Mesuré le 2026-12-30 par `budget-ligne.mjs` au pas de 100 m, une fois les villages posés, avec le moteur de `dev` du jour : 1 447 lieux sur cinq tailles d'écran, puis 352 lieux pendant qu'un niveau
de détail en remplace un autre. **Aucune vue au-dessus** de 150 appels ni de 450 000 triangles.

| Pire vue | Valeur | Où |
|---|---|---|
| Triangles | 364 124 | km 58,9, carreau `660_6625`, ordinateur et téléphone couché : la plaine du Cher, Saint-Amand devant soi |
| Appels de dessin | 137 pour 150 | km 5,2, carreau `655_6660`, ordinateur : les bois de l'Auron ; 136 sur un téléphone couché |
| Appels, téléphone debout | 120 | km 0, au village de Bourges |
| Triangles, pendant un changement de niveau | 321 371 | km 79,6, carreau `675_6617`, ordinateur : la lisière de Tronçais |
| Appels, pendant un changement de niveau | 125 | km 79,4, même carreau |

Les villages ne changent pas les deux pires vues. La mesure regarde vers l'avant : les vues tournées par le joueur n'ont pas été comptées.

## Les gares

Neuf villages, plus l'arrivée. Le tableau et les raisons sont dans la feuille de route. `node outils/villages.mjs bourges-moulins --controle` : « 9 villages, every check holds ».

| Km | Village | Sorte | Maisons | Pièces | Autoroute ou route à deux chaussées la plus proche |
|---|---|---|---|---|---|
| 0 | Vitrail-de-Miel, à Bourges | `clearing` | 7 | 183 | 204 m, en ville |
| 16,8 | Nénuphar-au-Nectar, à Saint-Just | `canopy` | 6 | 258 | 1,4 km |
| 32,1 | Cadran-d’Alvéoles, à Dun-sur-Auron | `roofs` | 7 | 240 | 8,9 km |
| 48,6 | Dentelle-de-Cire, à Meillant | `clearing` | 7 | 202 | 5,3 km |
| 64,8 | Théâtre-des-Essaims, à Drevant | `air` | 3 | 155 | 952 m |
| 80,5 | Chênaie-de-Miel, à Saint-Bonnet-Tronçais | `barge` | 7 | 241 | 8,0 km |
| 97,8 | Bocage-au-Pollen, à Theneuille | `roofs` | 7 | 250 | 575 m |
| 114,6 | Trois-Tours-de-Propolis, à Bourbon-l'Archambault | `stilts` | 7 | 278 | 1,5 km |
| 129,6 | Prieurale-de-Cire, à Souvigny | `canopy` | 4 | 251 | 4,5 km |
| 144,6 | Jacquemart-au-Nectar, à Moulins | arrivée | | | |

Ces distances ne comptent que les routes présentes dans les carreaux de la ligne : au-delà d'un kilomètre environ, une route plus proche peut exister hors des carreaux. Au plus près, une courte portion à
deux chaussées dans un bourg compte aussi.

**Répartition** : 44 % en bas, 44 % entre deux, 11 % en l'air, six sortes différentes, la même deux fois au plus. Dans la fourchette partout, sans aucun écart à la proposition de l'outil.

`planchers.mjs`, un outil d'atelier hors du dépôt : « free » aux neuf lignes. Aucun village ne dépasse 280 pièces.

**Ce qui n'a pas tenu, ou se paie :**

- **Souvigny a un village maigre** : quatre maisons dans quatre arbres isolés au milieu des prés, une passerelle de 21 m, et la prieurale à 1,9 km. Plus près d'elle, le dernier écart passerait sous 15 km.
- **La forteresse de Bourbon est à 800 m** de son village, pour la même raison.
- **Le village en l'air de Drevant n'a que trois maisons** : c'est toujours le cas en l'air.
- **Trois villages ont des maisons sous le tube** : à Dun et à Meillant, avec 14 m de vide au moins, et à Theneuille, 28 m plus bas. Rien ne se touche.
- **La vue ne fait pas le tour** à Bourges, à Meillant et à Souvigny : un obstacle la borne.
- Aucun `mast`, aucune sorte neuve proposée, aucun emblème.

Les neuf vues de dessus (`--image`) ont été regardées : rien de mal posé. Aucun village n'a été vu dans le jeu.

## Ce qui se voit dans le jeu

Trente images prises au moteur le 2026-12-30, vingt-huit regardées une à une. Aucun arbre dans l'eau, aucun trou dans le sol, aucun bâtiment flottant, aucune erreur de console.

| Image | Ce qu'on voit |
|---|---|
| `km-005.jpg` (km 5,2) | L'endroit qui demande le plus d'appels : l'Auron et ses grands arbres, juste avant celui qu'on traverse |
| `km-032.jpg` (km 32) | Les toits serrés de Dun-sur-Auron |
| `km-059.jpg` (km 58,9) | L'endroit le plus lourd en triangles : la plaine du Cher et Saint-Amand-Montrond |
| `km-065.jpg` (km 64,6) | Le canal de Berry à l'entrée de Drevant, le Cher à droite |
| `km-080.jpg` (km 80,3) | L'étang de Saint-Bonnet, la forêt de Tronçais autour |
| `km-144.jpg` (km 143,6) | L'Allier et un pont, à l'arrivée à Moulins. La page de mesure ne va pas plus loin |

La carte entière est dans `carte.jpg`, le profil dans `controle.jpg`.

Les défauts qui se voient, hors de ce qu'une route a le droit de modifier :

1. **Des rubans clairs sur l'eau**, aux étangs Roux, à Saint-Bonnet et sur l'Allier (`km-080.jpg`, `km-144.jpg`) : l'axe du cours d'eau, dessiné à la surface. D'autres routes signalent le même défaut.
2. **L'Allier est plein d'un bord à l'autre** : les bancs de sable dont parle la feuille de route ne se voient pas dans le jeu.
3. **Les monuments sont des immeubles à fenêtres** : ni Noirlac, ni Souvigny, ni Ainay-le-Vieil ne se reconnaissent.
4. **Les bois lointains sont des blocs** à bords droits, tant qu'on n'est pas près (`km-080.jpg`).

## Choix de l'agent

- Tout le tracé, et d'abord le détour par Meillant, Noirlac et Tronçais.
- Les neuf villages, leurs places et les noms, sauf ceux des deux bouts, fixés pour tout le réseau. Neuf plutôt que six, pour en donner un à chaque grand lieu.
- Laisser les 146 m sous les cimes et dire le décalage, plutôt que de redessiner.
- Les six images.

## Doutes

- **Le km 5,3** : à juger en volant. C'est le seul endroit où un arbre se voit de trop près.
- **Des arbres de près de 50 m** au bord de l'Auron, au km 5,3 : c'est beaucoup. À l'image, ce sont des arbres ; la photo aérienne n'a pas été regardée ici.
- **La longueur**, 1,59 fois le vol d'oiseau pour 1,6 : un décalage qui allonge la route de plus de 1 km la ferait refuser.
- **Les dents de scie du vol**, le long de l'Auron : à juger en volant, elles peuvent lasser.

## Les contrôles

`make.py trace` ne reproche rien ; `villages.mjs --controle` : « 9 villages, every check holds » ; `node outils/check.mjs` est vert, après la reprise de `dev`. Les images et le budget datent d'avant les deux corrections de 0,1 m du relief,
qui sont loin de la ligne ou trop petites pour s'y voir.

## Ce qui n'est pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone. Entre les images, seuls les chiffres ont été contrôlés.
- L'arrivée elle-même, du km 143,6 au km 144,6, n'a pas été vue.
- La hauteur des câbles : elle n'est pas dans les données de la fabrique.
- La marche en hauteur aux deux nœuds : les routes voisines n'ont pas encore de ligne.
- Le décalage proposé aux km 5,3 et 84,1 est un calcul sur les carreaux d'aujourd'hui ; il n'a pas été essayé.
- Les arbres dans l'eau des données brutes n'ont pas été comptés. Le moteur les filtre ; ce qu'il en reste n'a été cherché que sur les images.
- Les ponts coupés par le bord d'un carreau, qui se dessinent en V, n'ont pas été cherchés.
- Les faits dits de mémoire, listés dans la feuille de route.
- Que les noms de villages ne soient pas déjà ceux de vrais lieux : aucune recherche n'a été faite. Ils sont uniques dans le réseau, routes voisines comprises.
- Les images sont de jour, sans nuit ni pluie, prises sur une machine chargée : leurs temps d'image ne disent rien d'un téléphone.

## À reporter dans les fichiers communs

- `referentiel/SOURCES.md` : le paragraphe `bourges-moulins/`, depuis `referentiel/lignes/bourges-moulins/sources.md` ; les totaux de `carreaux/` et `lointain/` (+ 467 et + 60, moins ce que les
  routes voisines auront apporté d'ici là) ; et la ligne « `bourges-moulins/villages.json` et `sites.json` : villages inventés pour Hyperbzz ; places calculées depuis les carreaux par
  `outils/villages.mjs` » ; au tableau des corrections du relief, les deux lignes de `sources.md`.
- `referentiel/reseau.json` : Bourges → Moulins, à passer à l'état fait ; 144,6 km tracés pour 95,8 inscrits.
- `orleans-bourges` et `tours-bourges` : leur dernier village ne doit pas être une clairière. `moulins-roanne` : son premier ne doit pas être dans les arbres.
- `docs/passation.md` : l'état de la route, les 146 m sous les cimes, le ruban clair sur l'eau.
- Les traductions : les noms des lieux et des villages, si le jeu les affiche.
