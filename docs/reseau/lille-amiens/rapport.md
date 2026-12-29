# Rapport de `lille-amiens`

**La route est prête à relire** : tracé, ligne, 485 carreaux, 93 carrés lointains et documents. `make.py trace` ne reproche rien, aucun virage ne dépasse
30 degrés, et le raccord d'Amiens tourne de 4 degrés. **Deux points à trancher.** Les grands monuments qui font l'idée de la route (Vimy, Lorette,
Thiepval, les tours de Mont-Saint-Éloi) ne se reconnaissent pas dans le jeu. Et le budget de triangles est dépassé de 6 % sur 1,6 km, à l'entrée
d'Amiens. Ni l'un ni l'autre ne demande de redessiner la route.

L'idée : remonter l'eau de Flandre jusqu'à sa source, passer la crête, puis redescendre l'eau de Picardie, avec un monument de mémoire sur chaque hauteur.

## Les mesures du contrôle (`make.py trace`)

| Mesure | Valeur | Limite |
|---|---|---|
| Longueur | 153,7 km, 1,55 fois le vol d'oiseau | 1,15 à 1,6 |
| Plus long passage tout droit | 2 550 m, le long du canal de la Deûle, lui-même droit | 2 000 m, ou 4 000 m le long d'un fil droit |
| Part qui suit un fil, hors des villes | 73 % (72 % avec les villes) | 60 % au moins |
| Traversées de ville | 12,2 km, 7,9 % : Lille (km 0 à 3,6), Lens et Liévin (km 40,1 à 43,5), Arras (km 71,5 à 74,8), Amiens (km 151,7 à 153,6) | 20 %, 15 km chacune |
| Lieux remarquables | 67, en 64 endroits : un tous les 2,4 km | un tous les 15 km |
| Plus long passage sans lieu | 10,1 km | 30 km |

Les fils : le canal de la Deûle 20 %, l'Ancre 18 %, la Somme canalisée 12 %, le Crinchon 7 %, la Scarpe 6 %, le canal de Lens 6 %, la Souchez 3 %. Le
canal de la Deûle est déclaré deux fois dans `fils.json` : c'est le même objet, compté une fois.

La route couvre un seul tronçon de `reseau.json`, **Lille → Amiens, 153,7 km**. Arras n'y est pas une étape, et n'est donc pas un point nommé de
`trace.json`. Pour mémoire : de Lille au beffroi d'Arras, 73,3 km ; du beffroi à Amiens, 80,4 km.

## Le raccord au nœud

Mesuré par `raccords.py`, entre le nœud et le point à 100 m. La règle, décidée le 2026-12-28 : moins de 30 degrés, 60 au plus.

| Nœud | La route arrive au cap | `amiens-paris` repart au cap | Écart |
|---|---|---|---|
| Amiens | 230° | 233° | **4°** : la règle est tenue |

`amiens-paris` a changé de départ pendant ce travail (l'écart était de 127°) : la mesure vaut pour son tracé du 2026-12-28 au soir, à refaire si ce tracé
bouge encore. Aucune route n'arrive à Lille.

## Le profil du vol

Regardé sur `controle.jpg` et relu point par point. Le vol va de 25 à 200 m d'altitude, environ 1 800 m de montée en tout. La hauteur médiane au-dessus du
sol est de 27 m ; elle ne dépasse jamais 60 m.

- **Aucun pic dû à une grue ou à une antenne.** Les bosses isolées de la plaine (km 11,3, 22,6 et 29,5) sont des obstacles de 28 à 31 m vus par le LiDAR
  sous la ligne ; celle du km 36,3 est le terril de l'étang du Brochet. Les autres sont le relief : Vimy (km 51), Lorette (km 55,8), Thiepval (km 110),
  Sainte-Colette (km 133,5).
- **Aucune marche** : la pente ne dépasse jamais 15 m pour 100 m, la limite de la fabrique.
- **Aucune longue plongée.** La plus forte descente suit Lorette, au km 56,3 : elle reste près du sol.
- **Au ras de l'eau** sur la Deûle : 5,5 m au plus bas, au km 19,9.
- **Éoliennes** : deux à moins de 500 m, hautes de 149 m, à 347 m de la ligne (km 96,9) et à 253 m (km 97,6). Le jeu ne les dessine pas.
- **Pylônes** : six à moins de 40 m. Le plus près est à 12 m, au km 54,8, haut de 23 m. Près du km 15,3, trois pylônes de 26 à 35 m se tiennent à 31 m de
  la ligne, et l'abeille vole à 10 m du sol. Le jeu ne les dessine pas non plus.

## Ce qui est fabriqué

| | |
|---|---|
| Ligne | 1 538 points ; 242 communes, 154 reliefs, 273 bâtiments, 68 eaux |
| Emplacements d'objets | 628 (215 berges, 94 toits, 319 arbres), au moins 101 demandés ; plus grand écart 2 274 m, à partir du km 98,9 |
| Carreaux | 485, tous faits pour cette route, aucun partagé avec une ligne de `dev` |
| Carrés lointains | 93, de même |
| Poids ajouté | 37,9 Mo (37,0 de carreaux, 0,9 de lointain), soit **0,25 Mo par km** |
| Carreau le plus lourd | `648_6976`, à Amiens : 388 Ko |

L'écart de 2 274 m sans emplacement est la descente du plateau, après Puisieux : de grands champs, sans toit, sans arbre isolé ni berge en vue assez près.
Rien n'est à corriger. Le LiDAR HD ne manque nulle part. Détail dans `sources.md`.

## Le budget du moteur

`budget-ligne.mjs` au pas de 100 m, plus fin là où c'est lourd : 1 735 lieux sur cinq tailles d'écran, puis 464 lieux pendant qu'un niveau de détail en
remplace un autre. Mesuré deux fois, avant et après la dernière reprise de `dev`, au triangle près. **391 vues au-dessus** de 450 000 triangles, aucune au-dessus de 150 appels.

| Pire vue | Valeur | Où |
|---|---|---|
| Triangles | **479 173**, 6 % de trop | km 152,5, carreau `650_6977`, ordinateur et téléphone couché |
| Appels de dessin | 132 | km 16,2, carreau `694_7050`, ordinateur et téléphone couché |

Toutes les vues au-dessus sont **du km 151,0 au km 152,6**, dans les hortillonnages et à l'entrée d'Amiens : 70 lieux sur le téléphone couché (deux
tailles), 71 sur l'ordinateur, et 60 sur chacun des trois pendant un changement de niveau. Les 391 vues sont donc autour des mêmes lieux, serrés les uns
contre les autres. Le téléphone debout ne dépasse pas : 395 825 au plus. Rien n'a été enlevé pour passer.

## Ce qui se voit dans le jeu

Vingt-trois images prises au moteur, avant la dernière reprise de `dev`, toutes regardées ; six sont ici. Aucun bâtiment flottant, aucun trou dans le sol, aucune erreur de console.

| Image | Ce qu'on voit |
|---|---|
| `km-001.jpg` (km 1) | La Deûle au pied de la Citadelle de Lille, entre les arbres et les toits |
| `km-036.jpg` (km 35,8) | L'étang du Brochet, et le terril à droite |
| `km-062.jpg` (km 62,1) | Mont-Saint-Éloi : le grand « arbre » à droite est à la place des deux tours de l'abbaye |
| `km-102.jpg` (km 102) | L'Ancre près de ses sources, sous Miraumont, et le plateau derrière |
| `km-151.jpg` (km 150,7) | Les hortillonnages, leurs îlots et leurs canaux ; Amiens au loin |
| `km-152.jpg` (km 152,5) | L'endroit le plus lourd : l'entrée d'Amiens, les tours de la cathédrale à l'horizon |

Les défauts, du plus gênant au moins gênant :

1. **Les monuments de la route sont écrasés ou absents.** Le jeu dessine les bâtiments de la BD TOPO à la hauteur qu'elle leur donne, et le LiDAR les voit
   bien plus hauts :

   | Monument | Dans le carreau | Vu par le LiDAR |
   |---|---|---|
   | Mémorial de Vimy (km 51,1) | 2,5 m | 25 m |
   | Basilique de Lorette (km 55,9) | 15,5 m, sans clocher | 32 m |
   | Tours de Mont-Saint-Éloi (km 62,4) | trois arbres isolés, de 26, 28 et 46 m | 46 m |
   | Beffroi d'Arras (km 73,3) | 15 m | 45 m |
   | Mémorial de Thiepval (km 110,4) | 5,5 m | 45 m |
   | Basilique d'Albert (km 116,9) | 13 m, sans clocher | 49 m |

   La tour d'Ulster (16,5 m), l'abbatiale de Corbie (31 m) et la cathédrale d'Amiens (63,5 m) tiennent mieux. Sur les images des km 51 et 110,4, on ne voit
   qu'un pré.
2. **Des arbres dans l'eau** : 6 928 arbres isolés sur 323 276 sont dans une surface d'eau, dont 1 215 dans une intermittente. Les plus touchés : la
   Somme (km 136 à 153), l'Ancre et la haute Deûle. Sur l'image du km 115,1, les bois cachent presque tous les étangs.
3. **Des tours et des poteaux pris pour des arbres** : 55 arbres isolés font 40 m ou plus, dont onze serrés à 140 m du km 35, hauts de 54 à 57 m.
4. **Des rubans clairs sur l'eau** des canaux (km 2,6, 20, 151,6 et 152,5), comme sur d'autres routes : sans doute le fond dessiné au ras de la surface.
5. **De petites plaques vert sombre au sol** sous les arbres de Lorette (km 55,5 et 55,8). Leur cause n'a pas été cherchée.

Proposition, pour tout le réseau : quand un édifice religieux, une tour ou un monument est bien plus haut dans le LiDAR que dans la BD TOPO, prendre la
hauteur du LiDAR. Et à Mont-Saint-Éloi, ne garder aucun arbre isolé dans une ancienne abbaye.

## Ce qui a changé après le dessin

Les virages de plus de 30 degrés ont été adoucis par programme : la route s'écarte de 18 m au plus du premier dessin, le plus fort virage est de 28 degrés,
et la longueur passe de 154,2 à 153,7 km. Les kilomètres et les distances de `feuille-de-route.md` ont été repris du contrôle.

## Choix de l'agent

- Les terrils du 11/19, à 2,2 km du km 42,1, sont laissés de côté : l'aller-retour porterait la route à environ 1,59 fois le vol d'oiseau, pour une limite de 1,6
  (estimation de la relecture).
- La limite de 30 degrés vaut d'un point de `trace.json` au suivant. Sur la ligne, à 100 m, le cap tourne jusqu'à 59 degrés au km 55,9, à Lorette (mesure de la relecture).
- Tout le tracé : le grand détour par la Deûle et le canal de Lens, la boucle de Vimy à Lorette, le passage du plateau d'Artois de clocher en clocher.
- **Le plateau, du km 83,1 au km 102, ne suit aucun fil** : c'est la ligne de partage des eaux, il n'y a pas de rivière.
- Arras n'est pas un point nommé, puisque `reseau.json` ne le connaît pas.
- Deux passages droits de plus de 2 km le long du canal de la Deûle, vers les km 23,4 et 26,5, sont déclarés dans `ALLOWED`, dans
  `fabrique/tests/test_route.py`.
- Ni un arbre, ni une maison, ni un carreau corrigé pour cacher les défauts ci-dessus ou passer sous le budget.

## Les gares

Huit villages d'abeilles et l'arrivée à Amiens, dans `villages.json` ; leurs places, calculées, dans `sites.json` (3,3 Ko). Le tableau est dans
`referentiel/lignes/lille-amiens/feuille-de-route.md`. `node outils/villages.mjs lille-amiens --controle` : « 8 villages, every check holds ».

- **Répartition** : en bas 50 %, entre deux 38 %, en l'air 13 %, sept sortes différentes, `clearing` deux fois. Tout est dans la fourchette. Les sortes
  sont celles que l'outil propose, sauf un échange : il met maintenant la corniche à Harnes et l'air à Lorette ; l'inverse est gardé.
- **Écarts** : de 17,5 à 22,4 km. À la première gare, ni le virage (0°) ni la zone de vol (969 m) n'a donné de note.
- **Ce qui n'a pas tenu** : à Corbie, les pilotis ne tenaient pas au km 135,6 ; la gare est au km 135,94. À Lorette, la gare a bougé deux fois : au
  km 55,1 la passerelle faisait 22 m ; au km 55,2, l'auberge et surtout la maison 1 étaient dans des arbres, ce que `--controle` ne voit pas. Elle est au km 56,16, sur l'autre pente de la même colline, première corniche libre
  trouvée du km 54,2 au km 56,2. La passerelle y fait 13 m, la cabine descend de 50 m, et la vue au repos ne tourne que d'un côté. Le tracé n'a pas changé.
- **Les huit vues de dessus ont été regardées** : aucun plancher n'a l'air mal posé. Deux remarques : à Aveluy, trois maisons sont de l'autre côté de
  l'Ancre, au-dessus du chemin et dans les arbres d'en face ; à Corbie, trois maisons et la place de l'emblème sont de l'autre côté du tube, sur la même eau.
- **Pour les routes voisines** : le premier village d'`amiens-paris` ne doit pas être sur pilotis, puisque celui de Corbie l'est. Aucune route du réseau
  n'arrive à Lille.
- **Pas vérifié** : les villages n'ont pas été vus dans le jeu. La commune citée est celle dont l'IGN donne un point à moins de 3 km le long de la ligne ;
  que la gare soit dans ses limites exactes n'a pas été contrôlé. La tour-lanterne de Lorette, le bourdon d'Arras et les tablettes de Corbie, qui
  expliquent trois noms, viennent des connaissances générales de l'agent, pas d'une source relue. L'absence d'un lieu réel du même nom n'a pas été cherchée.
- **Sorte neuve proposée** : aucune.

## Doutes

- La boucle de Vimy à Lorette (km 48 à 57) vaut son détour pour les monuments. Tant qu'ils ne se voient pas, il n'en reste que le relief.
- Le bassin minier est très bâti du km 33 au km 47 : l'eau y est étroite, et enterrée sur 830 m à Liévin.
- La route est longue pour son vol d'oiseau : 1,55, tout près de la limite de 1,6.
- `reseau.json` compte 103,6 km entre les deux villes ; la route en fait 153,7.

## Ce qui n'est pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone. Entre les vingt-trois images, seuls les chiffres ont été contrôlés.
- **Le dernier kilomètre n'a pas été photographié** : la page de mesure ne part pas plus loin que le km 152,6. La cathédrale n'a donc été vue que de loin.
- Les images sont en rendu logiciel, de jour : ni nuit, ni pluie. Leurs temps d'image ne disent rien d'un téléphone.
- La nature des obstacles des km 11,3, 22,6 et 29,5, celle des « arbres » de 40 m et plus et la cause des rubans clairs sont déduites, pas vérifiées.
- La hauteur du LiDAR est le plus haut point à moins de 60 m du milieu du lieu : ce peut être un arbre voisin, surtout à Vimy.
- La durée de fabrication des carreaux n'est pas connue : le journal ne garde que la dernière relance.
- Aucune photo aérienne n'a été comparée au jeu.

## À reporter dans les fichiers communs

- `referentiel/SOURCES.md` : le paragraphe `lille-amiens/`, depuis `referentiel/lignes/lille-amiens/sources.md` ; les totaux de `carreaux/` et `lointain/`
  (+ 485 et + 93, moins ce qu'une route voisine aura apporté avant).
- `referentiel/SOURCES.md`, pour `villages.json` et `sites.json` de `lille-amiens/` : « villages inventés pour Hyperbzz ; places calculées depuis les carreaux par
  `outils/villages.mjs` ».
- `referentiel/reseau.json` : Lille → Amiens, à passer à l'état fait ; 153,7 km tracés pour 103,6 inscrits.
- `docs/passation.md` : l'état de la route, le dépassement du budget à Amiens et les monuments écrasés.
- Les traductions : les noms des lieux, si le jeu les affiche.
