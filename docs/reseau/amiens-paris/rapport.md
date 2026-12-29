# Rapport d'`amiens-paris`

**La route est prête** : tracé, ligne, 570 carreaux, 103 carrés lointains, dix villages d'abeilles et documents. `make.py trace` ne reproche rien, aucune
vue ne dépasse le budget du moteur, et les deux raccords sont sous 5 degrés. Des sept toits que la relecture a trouvés sur le vol, **il en reste un**, au
km 162,77 : 0,9 m sous le faîte, pendant 3 m. Il est gardé, faute de meilleure place.

L'idée : remonter le gothique jusqu'à sa source, au fil d'eaux de craie, de la nef d'Amiens au chœur de Beauvais, puis à Saint-Denis et à Notre-Dame.

## Les mesures du contrôle (`make.py trace`)

| Mesure | Valeur | Limite |
|---|---|---|
| Longueur | 177,3 km, 1,53 fois le vol d'oiseau | 1,15 à 1,6 |
| Plus long passage tout droit | 1 900 m, avant Écouen | 2 000 m ; aucune exception demandée |
| Part qui suit un fil, hors des villes | 76 % (75 % avec les villes) | 60 % au moins |
| Traversées de ville | 19,4 km, 10,9 % : Amiens (km 0 à 4,1), Beauvais (km 68,1 à 70,8), de Saint-Denis à Paris (km 164,5 à 177,3) | 20 %, 15 km chacune |
| Lieux remarquables | 89, en 81 endroits : un tous les 2,2 km | un tous les 15 km |
| Plus long passage sans lieu | 5,6 km | 30 km |

Les fils : le Thérain 29 %, la Selle 20 %, la Thève 5 %, le ruisseau de l'Herperie 4 %, puis 3 % chacun pour le Petit Thérain, l'Oise, la Nonette,
l'Ysieux, le Rosne et le canal Saint-Denis, 2 % pour le canal de l'Ourcq et 1 % pour le canal Saint-Martin.

La route couvre un seul tronçon de `reseau.json`, **Amiens → Paris, 177,3 km**. Beauvais et Saint-Denis n'y sont pas des étapes. Pour mémoire : 69,3 km
d'Amiens à la cathédrale de Beauvais, 95,2 km de là à la basilique de Saint-Denis, 12,8 km jusqu'à Notre-Dame.

## Les raccords aux nœuds

Mesurés par `raccords.py`, entre le nœud et le point à 100 m. La règle, décidée le 2026-12-28 : moins de 30 degrés, 60 au plus.

| Nœud | On arrive au cap | On repart au cap | Écart |
|---|---|---|---|
| Amiens | `lille-amiens`, 230° | `amiens-paris`, 233° | **4°** : la règle est tenue |
| Paris | `amiens-paris`, 166° | `paris-sens`, 166° | **0°** : la règle est tenue |

L'écart d'Amiens est arrondi après la soustraction. Il vaut pour le tracé de `lille-amiens` du 2026-12-28, à refaire s'il bouge.

**Les deux bouts ont été redessinés pour cela**, et regardés de près sur la carte. À Amiens, la route part dos à la façade de la cathédrale, contourne le
beffroi par le sud et rejoint la Somme au km 1,3 : une grande boucle à droite, sans retour en arrière. À Paris, elle quitte le canal Saint-Martin à la
République, tourne au sud entre le Palais-Royal et le Louvre et entre dans l'île par le Pont Neuf ; la façade de Notre-Dame est à gauche, à 116 m.

## Le profil du vol

Regardé sur `controle.jpg` et relu point par point. Le vol va de 38 m (km 1,4, sur la Somme à Amiens) à 204 m d'altitude (km 39,9, au Gallet), environ
2 010 m de montée en tout. La hauteur médiane au-dessus du sol est de 33 m.

- **Un seul pic étroit : la cathédrale de Beauvais** (km 69,1 à 69,6). L'abeille monte de 49 m en 500 m pour passer au-dessus de son toit ; c'est la
  plus grande hauteur de la route, 74 m au-dessus du sol. Ni grue ni antenne : le LiDAR y voit la cathédrale, 67 m.
- Les autres bosses du profil sont le relief : le plateau picard (km 38 à 48), Champlâtreux (km 142,8) et la butte d'Écouen (km 151,2).
- **Aucune marche** : la pente ne dépasse jamais 15 m pour 100 m, la limite de la fabrique.
- **La plus longue plongée suit le château d'Écouen** : 89 m de descente en 1 km, du km 151,4 au km 152,4. Elle accompagne le flanc de la butte, 60 m
  au-dessus du sol au plus.
- **Au plus bas** : 5,6 m du sol, au km 43,8, dans les champs après Crèvecœur-le-Grand.
- **Virages serrés**, au pas de 100 m : 60 degrés au km 71,8, à la sortie de Beauvais, 51 au km 1,6, 48 au km 114,8 (Gouvieux) et 46 au km 124,1 (étangs
  de Comelle). Sur 300 m, une centaine de degrés aux km 71,7, 114,8 et 124, et 90 au km 116,8, pour le crochet du château des Fontaines. À 25 km/h, c'est
  un peu plus de 4 degrés par seconde au plus. Aucun virage entre deux segments du tracé ne dépasse 28 degrés.
- **Le passage refait**, km 166,3 à 167,2, est 25 m plus à droite et change l'altitude de 1,5 m au plus : ni pic, ni marche, ni plongée, et aucun arbre isolé
  touché sur toute la route.
- **Des arbres de bois sur la ligne** : le moteur en sème sous le vol à six endroits, environ 160 m en tout. Les pires : km 59,56 à 59,62 (8,7 m sous la cime) et km 71,77 à 71,81
  (8,1 m), où le feuillage remplit la vue. À régler dans le moteur.
- **Deux toits passés de justesse** : 0,1 m au km 176,96 et 0,4 m au km 164,6. À regarder en vol.
- **Pylônes** : cinq à moins de 40 m, entre les km 144,3 et 155,8 ; le plus près est à 5 m, au km 155,8, haut de 41 m, quand l'abeille vole à 18 m. Une
  antenne-relais de 37 m se tient à 11 m de la ligne, au km 109. Le jeu ne dessine ni les uns ni l'autre.

## Ce qui est fabriqué

| | |
|---|---|
| Ligne | 1 774 points ; 247 communes, 178 reliefs, 627 bâtiments, 95 eaux |
| Emplacements d'objets | 669 (144 berges, 129 toits, 396 arbres), au moins 101 demandés ; plus grand écart 3 095 m, à partir du km 121,4 |
| Carreaux | 570, dont 548 que `dev` n'a pas et 22 partagés : 13 avec `chartres-paris`, dans Paris, dont 8 aussi avec `paris-sens`, et 9 avec `lille-amiens`, autour d'Amiens |
| Carrés lointains | 103, dont 17 nouveaux et 86 déjà dans `dev` |
| Poids ajouté | 38,6 Mo (38,4 de carreaux, 0,2 de lointain), soit **0,22 Mo par km**, face à `dev` le 2026-12-29 |
| Carreau le plus lourd | `648_6976`, à Amiens : 388 Ko. Il est aussi dans `lille-amiens` |

L'écart de 3 095 m sans emplacement est la traversée de la forêt de Chantilly : ni toit, ni berge, ni arbre isolé. Rien n'est à corriger. Le LiDAR HD ne
manque nulle part. Détail dans `sources.md`.

## Le budget du moteur

`budget-ligne.mjs` au pas de 100 m, plus fin là où c'est lourd, refait le 2026-12-29 avec `dev` à jour, le plafond des faîtes et les villages : 1 773 lieux
sur cinq tailles d'écran, puis 432 lieux pendant qu'un niveau de détail en remplace un autre. **Aucune vue au-dessus** de 450 000 triangles ni de 150 appels.

| Pire vue | Valeur | Où |
|---|---|---|
| Triangles | **399 540**, 89 % du budget | km 172,4, carreau `653_6864`, le canal Saint-Martin, ordinateur et téléphone couché |
| Appels de dessin | **138**, 92 % du budget | km 69,5, carreau `633_6926`, le village de Beauvais, ordinateur et téléphone couché |

Le téléphone debout monte à 329 805 triangles, au km 151,8, et à 126 appels, au km 69,5. Les villages ajoutent des appels : sans eux, le plus haut était de
130, au km 97,7.

## Ce qui se voit dans le jeu

Vingt-quatre images prises au moteur le 2026-12-28, puis dix-huit le 2026-12-29 sur la route refaite, toutes regardées ; sept des dernières sont ici. Aucun
trou dans le sol, aucun bâtiment flottant, aucune erreur de console.

| Image | Ce qu'on voit |
|---|---|
| `km-001.jpg` (km 1,3) | La Somme à Amiens, et des rubans clairs sur l'eau |
| `km-060.jpg` (km 60) | Un grand étang de Milly, traversé |
| `km-119.jpg` (km 119,6) | Le château de Chantilly posé sur son eau |
| `km-150.jpg` (km 150,9) | Le château d'Écouen au bord de sa butte |
| `km-164.jpg` (km 164,4) | L'arrivée à Saint-Denis : la Maison d'éducation de la Légion d'honneur, dont le toit barrait la vue, est maintenant sous le vol |
| `km-172.jpg` (km 172,5) | L'endroit le plus lourd en triangles : le canal Saint-Martin entre ses arbres |
| `km-176.jpg` (km 176,4) | La Seine au Pont Neuf, et l'île de la Cité à droite |

Les défauts, du plus gênant au moins gênant :

1. **Un toit traversé, au km 162,77**, à Saint-Denis : un immeuble dont l'abeille coupe le faîte, 0,9 m dessous, pendant 3 m, soit moins d'une demi-seconde.
   Elle est 3,4 m au-dessus de ses murs. Aucune meilleure place n'a été trouvée à 80 m de part et d'autre : il est gardé. Les six autres toits de la
   relecture ne sont plus traversés. Le moteur plafonne le faîte à 5 m au-dessus des murs, ce qui en règle cinq : Saint-Denis (km 164,5), les Arts et
   Métiers, le Louvre, le tribunal de commerce et l'Hôtel-Dieu. Le sixième, le bâtiment industriel d'Aubervilliers, est évité par le tracé, écarté de 25 m
   à droite du km 166,3 au km 167,2. Compté mètre par mètre avec la fonction du moteur qui dessine les toits.
2. **Les grands monuments ne se reconnaissent pas.** Le jeu les dresse sans tour ni flèche, à la hauteur de la BD TOPO, souvent plus basse que ce que
   voit le LiDAR :

   | Monument | Dans le carreau | Vu par le LiDAR |
   |---|---|---|
   | Cathédrale d'Amiens (km 0) | 63,5 m | 84 m |
   | Beffroi d'Amiens (km 0,6) | 18 m | 42 m |
   | Cathédrale de Beauvais (km 69,3) | 46,5 m | 67 m |
   | Basilique de Saint-Denis (km 164,5) | 47 m | 55 m |
   | Notre-Dame de Paris (km 177,3) | 66 m | 83 m |

   Les châteaux tiennent mieux : on reconnaît Chantilly à son eau et Écouen à sa butte. Mais ils ont le toit de tuiles et les fenêtres de n'importe
   quelle maison.
3. **Des arbres dans l'eau** : 8 998 arbres isolés sur 414 271 (2,2 %) sont dans une surface d'eau, dont 1 177 dans une intermittente. Les plus touchés :
   le Thérain (km 75 à 85), l'Oise (km 105 à 115) et les étangs de la Selle (km 15 à 25). On en voit au Grand Vivier de Royaumont, au bassin de la
   Villette, et sur la Seine en amont du Pont Neuf.
4. **Des couronnes sans tronc**, au km 1,3, vues sur la première série d'images et plus sur la dernière : à mi-distance, un bouquet de grands arbres
   semblait suspendu au-dessus de la berge. Leur tronc n'était sans doute
   pas dessiné au niveau de détail intermédiaire (déduit de l'image, le code n'a pas été lu).
5. **Des rubans clairs sur l'eau** des canaux, de la Somme et du Thérain (km 1,3, 82,4, 124,2, 170,4 et 172,5), comme sur les autres routes. Ils sont
   les plus visibles au bassin de la Villette.
6. **Des tours prises pour des arbres** : 245 arbres isolés font 40 m ou plus, dont 23 à moins de 250 m de la ligne, surtout à Sarcelles, à Garges et
   dans Paris.

## Les mineurs de la relecture

- **Virages serrés** : dits plus haut, laissés tels quels, à regarder en vol.
- **L'église Saint-Antoine de Conty** (km 24,2) reste à 370 m, trop loin pour être déclarée. La rapprocher demanderait de refaire la ligne autour de Conty.
- **Les lieux sous le vol mais absents de la feuille de route** y sont maintenant : Monsures, le château d'Enghien, le viaduc de Comelle, le Stade de France,
  la rotonde de la Villette. Ils ne sont pas déclarés dans `fils.json`, donc pas comptés.
- **Les beaux lieux laissés à moins de 5 km** : les Hortillonnages, Montmartre, les Buttes-Chaumont. La route est déjà à 1,53 fois le vol
  d'oiseau, pour 1,6 au plus.
- **Montataire** (km 105 à 109), usines et voies ferrées : le passage le moins beau de la vallée, gardé, parce qu'il suit le Thérain jusqu'à l'Oise.
- **Les chiffres du poids** sont refaits ; les gares sont posées.

## Les gares

Dix villages d'abeilles et l'arrivée à Paris, dans `villages.json` ; leurs places, calculées, dans `sites.json` (4,3 Ko). Le tableau est dans
`referentiel/lignes/amiens-paris/feuille-de-route.md`. `node outils/villages.mjs amiens-paris --controle` : « 10 villages, every check holds ».

- **Répartition** : en bas 50 %, entre deux 40 %, en l'air 10 %, sept sortes différentes, `clearing` et `roofs` deux fois chacune. Tout est dans la fourchette. Les
  sortes sont celles que l'outil propose, sans écart.
- **Écarts** : de 15,5 à 21,6 km. À la première gare, ni le virage (0,9°) ni la zone de vol (1 282 m) n'a donné de note.
- **Ce qui n'a pas tenu** : rien n'a manqué aux contrôles, mais deux gares ont bougé pour de meilleures places. À Mello, les planchers étaient dépareillés au
  km 100,68, dont un au ras de la berge ; au km 101,14, ils sont dans les cimes, trois maisons dans la même couronne, 840 m après la collégiale au lieu de 380. À Luzarches, une maison était sous le tube
  au km 139,44 ; au km 139,24 les toits en portent dix-sept.
- **Après la seconde relecture**, la gare de Stains a avancé de 140 m, au km 160,84 : une maison et le pied du trajet étaient dans un arbre, et l'outil ne le voit pas pour une
  corniche. Plus aucun plancher n'y touche une cime. La gare du km 35,06 est à Fontaine-Bonneleau, 117 m avant Catheux.
- **Les dix vues de dessus ont été regardées**. Trois remarques : à Amiens, deux maisons sont sous le tube ou de l'autre côté, au sol ; à Beauvais, un arbre
  sépare l'auberge des maisons ; à Luzarches, l'auberge et plusieurs maisons débordent des toits, à 5 ou 6 m du sol.
- **Pour les routes voisines** : `lille-amiens` finit sur pilotis, le premier village d'ici est au sol. Le premier village de `paris-sens`, à venir, ne doit
  pas être accroché à une pente (`ledge`), puisque celui de Stains l'est ; ses `id`, `name` et `place` sont ceux de la dernière entrée.
- **À reporter dans `SOURCES.md`** : « villages inventés pour Hyperbzz ; places calculées depuis les carreaux par `outils/villages.mjs` ».
- **À reporter dans `reseau.json`** : Amiens → Paris, `state` à `reviewed` puis `online` à la mise en production, `km` à 177,3.
- **Pas vérifié** : les villages n'ont pas été vus dans le jeu, la page de mesure ne les montre pas. La crème de Chantilly et le chœur sans nef de Beauvais, qui expliquent deux noms, viennent des connaissances générales de l'agent.
  L'absence d'un lieu réel du même nom n'a pas été cherchée.
- **Sorte neuve proposée** : aucune.

## Choix de l'agent

- Tout le tracé : le détour par la Selle et le Thérain plutôt que la ligne directe, la boucle de Chantilly à Royaumont, l'entrée dans Paris par ses canaux.
- **Trois passages sans fil** : le plateau picard (km 36,7 à 49), les buttes du pays de France (km 138,1 à 151,8), et de Garges à Saint-Denis (km 155,6 à
  164,5). Il n'y a pas de rivière à suivre.
- De Sarcelles à Saint-Denis, la banlieue est continue mais n'est pas déclarée comme ville : elle est jugée comme le reste, plus sévèrement.
- **Les sept toits** : garder celui du km 162,77, et écarter la ligne au km 166,74 plutôt que de retoucher la hauteur du bâtiment.
- Les dix villages : leur place, leur nom et leur sorte, sauf les noms d'Amiens et de Paris, fixés pour tout le réseau.
- À Amiens, partir dos à la cathédrale plutôt que face à elle, pour tenir la règle des nœuds.
- Ni un arbre, ni une maison, ni un carreau corrigé pour cacher les défauts ci-dessus.

## Doutes

- L'idée de la route tient à ses quatre cathédrales. Tant que le jeu n'a pas de vrais monuments, c'est l'eau qui la porte.
- Au départ d'Amiens, le joueur ne voit pas la cathédrale : elle est derrière lui, puis à 600 ou 700 m sur sa droite.
- `reseau.json` compte 121,2 km entre les deux villes ; la route en fait 177,3.

## Ce qui n'est pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone. Entre les images, seuls les chiffres ont été contrôlés.
- **Le dernier kilomètre n'a pas été photographié** : la page de mesure ne part pas plus loin que le km 176,2. L'arrivée devant Notre-Dame, où deux toits
  étaient traversés, n'a été regardée que sur la carte et dans les chiffres : plus aucun toit n'y est touché.
- Les images sont en rendu logiciel, de jour : ni nuit, ni pluie. Leurs temps d'image ne disent rien d'un téléphone.
- La hauteur du LiDAR est le plus haut point à moins de 90 m du milieu du lieu : ce peut être un voisin.
- Saint-Denis comme point de départ du gothique vient de la mémoire de l'agent, pas de l'IGN.
- La durée de fabrication des carreaux n'est pas connue : elle a été coupée et reprise plusieurs fois, et chaque reprise n'écrit que la sienne.
- Aucune photo aérienne n'a été comparée au jeu.

## À reporter dans les fichiers communs

- `referentiel/SOURCES.md` : le paragraphe `amiens-paris/`, depuis `referentiel/lignes/amiens-paris/sources.md` ; les totaux de `carreaux/` et `lointain/`
  (+ 548 et + 17, moins ce qu'une route voisine aura apporté avant).
- `referentiel/reseau.json` : Amiens → Paris, à passer à l'état fait ; 177,3 km tracés pour 121,2 inscrits.
- `docs/passation.md` : l'état de la route, le toit gardé au km 162,77 et les monuments écrasés.
- Les traductions : les noms des lieux, si le jeu les affiche.
