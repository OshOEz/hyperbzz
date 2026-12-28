# Rapport de `clermont-saint-etienne`

La route est faite : ligne, 495 carreaux, 93 carrés lointains, documents. `make.py trace` ne reproche rien, les deux nœuds sont bien pris et aucune vue ne dépasse
le budget du moteur. Deux choses sont à trancher par l'agent principal :

1. **Une épingle à cheveux au km 82,4, à Vertolaye.** L'abeille descend 300 m vers le sud le long de la Dore, puis repart vers le nord : 161 degrés en 300 m. Je n'en vois pas la raison
   sur la carte. Aucun contrôle ne la refuse ; elle n'a pas été corrigée.
2. **Des nuages sur la ligne, du km 89,9 au km 104,9.** Le moteur les pose entre 1 050 et 1 500 m d'altitude, et l'abeille y vole : l'un d'eux a sans doute caché le premier plan au km 98,6.

L'idée : sauter de butte en butte, du plateau de Gergovie au pic de Saint-Romain-le-Puy, par-dessus le toit du Forez, jusqu'aux deux buttes jumelles du puits Couriot.

## Les mesures du contrôle (`make.py trace`)

| Mesure | Valeur | Limite |
|---|---|---|
| Longueur | 166,1 km, 1,54 fois le vol d'oiseau | 1,15 à 1,6 |
| Plus long passage tout droit | 1 900 m | 2 000 m |
| Part qui suit un fil | 72 % hors des villes, 66 % avec elles | 60 % au moins |
| Traversées de ville | 12,8 km, soit 7,7 % : Clermont (km 0 à 6,1), Roche-la-Molière et Saint-Étienne (km 159,3 à 166) | 20 % |
| Lieux remarquables | 52, en 49 endroits : un tous les 3,4 km | un tous les 15 km |
| Plus long passage sans lieu | 10,8 km, de Mauzun au moulin de Dore | 30 km |

Les fils : le canal du Forez 17 %, la Dore 15 %, le Vizézy 10 %, le ruisseau de Vertolaye 6 %, la Loire 6 %, l'Auzon 5 %, l'Allier 5 %, le Miodet 4 %, le Jauron 2 %.
Aucune droite n'a eu besoin d'une ligne dans `ALLOWED`.

La route couvre un seul tronçon de `reseau.json`, Clermont-Ferrand → Saint-Étienne : **du km 0 au km 166,1**. Elle passe par le Forez, pas par Ambert.

**Les caps aux nœuds** (`raccords.py` ; entre le nœud et le point à 100 m ; 30 degrés au plus, 60 en limite dure) :

| Nœud | On arrive par | On repart par | Virage |
|---|---|---|---|
| `clermont` | `limoges-clermont`, cap 119 | cette route, cap 124 | **5 degrés** |
| `saint-etienne` | cette route, cap 158 | `saint-etienne-vienne`, cap 172 | **14 degrés** |

Les deux voisines ne sont pas encore dans `dev` : ces angles valent pour leur tracé du 2026-12-28.

**Les virages.** Après le dessin, les coudes de plus de 30 degrés du tracé ont été adoucis par programme : le plus fort est de 28 degrés. Plusieurs coudes de suite font
pourtant tourner la ligne de plus de 30 degrés en 100 m à 83 endroits, presque tous dans les méandres de la Dore, du Miodet et de la Loire. Les plus forts : 93 degrés au
km 82,5, 74 au km 74,3, 67 au km 68,3, 60 au km 65,4. Deux méandres de la Dore se prennent presque en demi-tour, aux km 65,8 et 74,2 : là, c'est la rivière qui tourne.

## Le profil du vol

Regardé sur `controle.jpg`, puis relu sur les carreaux. Le vol va de 341 à 1 640 m, avec 4 092 m de montée en tout. La hauteur médiane au-dessus du sol est de 35 m.

- **Aucun pic isolé**, donc ni grue ni antenne. Les bosses sont le relief : Gergovie (km 7 à 9), La Roche-Blanche (km 10,8), le puy de Saint-Romain (km 28,7), Montmorin
  (km 41,6), le Petit Mauzun (km 46,3), le pic de Saint-Romain-le-Puy (km 129,7), le lac et Saint-Victor (km 150 à 154), le crêt Tharraud (km 156,8), le mont Salson.
- **Pierre sur Haute** (km 94) : elle passe à 8 m du sol au sommet. Aucune antenne n'a fait bosse dans le vol ; le jeu n'en montre pas.
- **Aucune marche** : la pente du vol ne dépasse jamais 15 m pour 100 m, la limite de la fabrique.
- **Le barrage de Grangent** (km 149,3) : le sol monte de 371 à 422 m ; elle est déjà à 460 m, donc à 38 m au-dessus du lac.
- **Dans les bois** : elle ne passe sous la hauteur médiane d'un bois que sur 40 m en tout, de 0,8 m au plus, aux km 29,2 et 46,3.
- **Au-dessus des toits** : la plus petite marge est de 3,9 m, à Saint-Rambert (km 143,7).

Là où le terrain tombe ou monte plus vite que 15 %, elle s'éloigne du sol. Les plus hauts passages :

| Passage | À plus de 60 m du sol | Le plus haut |
|---|---|---|
| La montée à Pierre sur Haute | km 89,5 à 93,1 | **228 m au km 92,2** |
| La montée au puy de Saint-Romain, depuis l'Allier | km 26 à 28,6 | 209 m au km 27 |
| La cascade de Chorsin | km 98,5 à 99,4 | 193 m au km 98,8 |
| La descente de Pierre sur Haute | km 94,5 à 96 | 150 m au km 95,3 |
| La montée du lac au crêt Tharraud | km 154,9 à 155,4 | 132 m au km 155,3 |
| La montée à Gergovie, puis la descente | km 6 à 7,1, puis 9,1 à 10 | 130 m au km 6,7 |
| Des buttes jumelles à la ville | km 164,8 à 165,4 | 109 m au km 165, au-dessus du puits Couriot |

## Ce qui est fabriqué

| | |
|---|---|
| Ligne | 1 662 points ; 321 communes, 167 reliefs, 140 bâtiments, 42 eaux |
| Emplacements d'objets | 575 (98 berges, 62 toits, 415 arbres), au moins 101 demandés |
| Carreaux | 495, tous faits, aucun partagé avec `dev` |
| Carrés lointains | 93 : 61 faits, 32 partagés avec `dev` |
| Poids ajouté | 36,7 Mo (36,0 de carreaux, 0,7 de lointain), soit **0,22 Mo par km** |
| Carreau le plus lourd | `808_6483`, à Saint-Étienne : 253 Ko |
| Durées | ligne : 38 s la dernière fois, données déjà là ; carreaux : environ deux heures en plusieurs essais, coupés par des 502 passagères de l'IGN |

- **LiDAR HD** partout, sauf dans une partie de sept carreaux, comblée par le MNS corrélé : km 93 à 93,9, km 119,5 à 120,5, km 152,2 à 152,5. Aucun arbre inconnu,
  aucun trou du relief.
- **Une altitude corrigée à la main**, dans `773_6502` : 923,5 m devient 923,4 m, sur son bord est. L'IGN avait rendu deux valeurs pour ce point, et `check.mjs` refusait le joint.
- **Avec `saint-etienne-vienne`**, 10 carreaux et 41 carrés lointains sont communs, autour de Saint-Étienne : leurs empreintes sont les mêmes dans les deux routes.
- **Le plus grand écart sans emplacement d'objet est de 4 343 m, à partir du km 92** : dix minutes de vol à 25 km/h, sur la montée puis les chaumes nues de Pierre sur Haute, où il n'y a presque ni arbre
  isolé, ni toit, ni berge. Deux autres : 3 586 m à partir du km 85,1 et 3 258 m à partir du km 54,4. À l'agent principal de dire si c'est trop.

## Le budget du moteur

Mesuré par `budget-ligne.mjs` au pas de 100 m, avec le moteur de `dev` repris le 2026-12-28 : 1 661 lieux, sur cinq tailles d'écran, puis 396 lieux pendant qu'un niveau de détail
en remplace un autre. **0 vue au-dessus** de 450 000 triangles ou de 150 appels.

| Pire vue | Valeur | Où |
|---|---|---|
| Triangles | 389 505 | km 55,6, carreau `739_6510`, ordinateur : le vallon boisé du Miodet |
| Appels de dessin | 135 | km 81,5, carreau `754_6505`, ordinateur et téléphone couché : la vallée de la Dore, avant Vertolaye |

## Ce qui se voit dans le jeu

Vingt-huit images prises au moteur, toutes regardées ; six sont ici. Aucun trou dans le relief, aucun bâtiment flottant,
aucune erreur de console. Une seule fois, au km 98,8, l'outil a signalé que le curseur de la page de mesure ne bougeait rien ; l'image est bonne, la cause n'a pas été cherchée.

| Image | Ce qu'on voit |
|---|---|
| `km-030.jpg` (km 30,2) | Busséol sur sa butte, et la Limagne derrière |
| `km-056.jpg` (km 55,6) | L'endroit le plus lourd : le vallon boisé du Miodet |
| `km-096.jpg` (km 95,8) | La descente de Pierre sur Haute : les bois, les chaumes, et un nuage posé à la hauteur du vol |
| `km-129.jpg` (km 129,4) | Le pic de Saint-Romain-le-Puy, au milieu de la plaine |
| `km-149.jpg` (km 149,1) | Le barrage de Grangent : la Loire en bas, le lac en haut |
| `km-165.jpg` (km 164,9) | Saint-Étienne, vue de 100 m au-dessus du puits Couriot |

Les défauts qui se voient, hors de ce qu'une route a le droit de modifier :

1. **Les nuages à hauteur de vol** (km 89,9 à 104,9). `moteur/src/scene/sky.ts` leur donne une altitude absolue, de 1 050 à 1 500 m. Au km 98,6,
   une surface blanche cache tout le premier plan ; reprise 30 m plus loin, l'image est normale et le relief n'a pas de trou. C'est donc sans doute un nuage. Toute route qui vole à
   ces altitudes peut avoir ce défaut. Le remède serait de compter leur hauteur depuis le vol ou le sol.
2. **Des arbres dans l'eau.** 4 401 arbres isolés sur 369 606 (1,2 %) sont dans une surface d'eau de la BD TOPO : 3 619 dans une eau permanente, 760 dans une eau intermittente. Cela se
   voit surtout dans les gravières de l'Allier (km 20 à 27) et sur la Loire à Saint-Rambert (km 144 à 145).
3. **Le lac de Grangent** porte 378 arbres isolés, dont des files de petites boules vertes (km 153,3) : sans doute des bateaux ou des bouées que le LiDAR a vus (non vérifié). Une rangée d'arbres
   s'avance dans l'eau au km 150,2. Le niveau du lac, lui, est plat : 420 à 421 m presque partout.
4. **L'eau en pente.** Le relief varie de plus de 10 m sous l'eau de la Dore en deux endroits (`749_6508`, km 73,9 ; `745_6511`, km 67,1), sous une retenue à 650 m de la ligne
   (`733_6512`, km 48,4) et sous des gravières (`717_6513`, km 20,8). Pour la Dore, c'est en partie la vraie pente de la rivière. Rien ne choque sur l'image du km 73,7.
5. **Des rubans clairs sur l'eau** de l'Allier et du lac : l'axe du cours d'eau, dessiné à la hauteur de la surface. D'autres routes signalent le même défaut.
6. **Des arbres accrochés au mur du barrage de Grangent**, avec des troncs démesurés, et un mur en dents de scie (km 149,1).
7. **L'église du pic de Saint-Romain et les tours de Mauzun et de Grangent** sont dessinés comme des immeubles à fenêtres : on ne reconnaît ni l'église, ni les ruines.

## Choix de l'agent

- Tout le tracé, et d'abord le passage par le Forez au lieu d'Ambert : il donne Pierre sur Haute, le Vizézy et Montbrison.
- Le détour, 1,54 fois le vol d'oiseau, dépensé en buttes : Gergovie, Saint-Romain, Busséol, Mauzun, le pic, le mont Salson.
- L'arrivée à Saint-Étienne par la place Jacquard et le nord-ouest. Elle passait d'abord par la Grand'Église et finissait à contresens de la suite ; le dernier
  kilomètre a été redessiné, et le virage au nœud est passé de 155 à 14 degrés.
- `saint-etienne-vienne` repart de la même place : les deux routes ne partagent que le nœud.
- L'épingle du km 82,4 est laissée telle quelle, et dite.
- Les captures : `km-096.jpg` montre surtout un défaut, pour qu'il soit jugé sur image. Ni Clermont ni le Pont du Diable n'y sont.
- Ni un arbre, ni un bâtiment retouché pour cacher les défauts ci-dessus.

## Doutes

- **L'épingle du km 82,4.** Le remède : quitter la Dore vers le km 82,1 et tourner tout droit vers Vertolaye. La route perdrait environ 500 m ; il faudrait refaire la ligne et vérifier les carreaux.
- **La montée à Pierre sur Haute** (km 89,5 à 93,1) : à 228 m du sol, on perd le ras des arbres juste avant le plus beau lieu. Presque neuf minutes de vol, sans objet depuis le km 92. À juger en volant.
- **Le Pont du Diable** (km 67,5) est annoncé par le toit d'une grande usine : la gorge est moins sauvage que la feuille de route ne le laisse croire.
- **Le canal du Forez** fait 17 % de la route : c'est la partie la plus plate. Le contrôle l'accepte.
- **Le plateau de Gergovie** (km 8,5) est une prairie nue dans le jeu : rien n'y dit l'oppidum.
- **La tour du Crêt Maréchal** (km 161,6) est sans nom dans l'IGN et n'a peut-être pas d'intérêt.

## Ce qui n'est pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone. Entre les images, seuls les chiffres ont été contrôlés.
- L'arrivée elle-même : la page de mesure ne part pas plus près du bout que le km 164,9. La place Jacquard et la cathédrale Saint-Charles n'ont pas été vues.
- Que les buttes soient d'origine volcanique, et que « les Jumeaux de Michon » soient les deux terrils du puits Couriot : l'IGN les range seulement parmi les sommets.
- L'identité des dix édifices que l'IGN laisse sans nom ; le nom donné ici vient du lieu où ils sont.
- Les images sont de jour, sans nuit ni pluie, prises sur une machine chargée : leurs temps d'image ne disent rien d'un téléphone. Elles datent d'avant la dernière reprise de `dev`.
- Aucune photo aérienne n'a été comparée au jeu.

## À reporter dans les fichiers communs

- `referentiel/SOURCES.md` : le paragraphe `clermont-saint-etienne/`, depuis `referentiel/lignes/clermont-saint-etienne/sources.md` ; les totaux de `carreaux/` et `lointain/`
  (+ 495 et + 61, moins ce que les routes voisines auront déjà apporté) ; la ligne `773_6502` au tableau des corrections.
- `referentiel/reseau.json` : Clermont-Ferrand → Saint-Étienne, à passer à l'état fait ; 166,1 km tracés pour 113,4 inscrits.
- `docs/passation.md` : l'état de la route, et les nuages à hauteur de vol sur les routes de montagne.
- Les traductions : les noms des lieux, si le jeu les affiche.
