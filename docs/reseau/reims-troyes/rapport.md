# Rapport de `reims-troyes`

**Le tracé, la ligne, les 557 carreaux et les huit villages sont faits.** `make.py trace` ne reproche rien, aucune vue ne dépasse le budget du moteur, et
`node outils/villages.mjs reims-troyes --controle` répond « 8 villages, every check holds ». Aucun défaut important connu ; les mineurs sont plus bas.

L'idée : passer des vignes de craie à l'eau que l'on garde pour Paris. Franchir la montagne de Reims, remonter la Marne jusqu'au lac du Der, puis aller d'étang en lac
jusqu'aux portes de Troyes.

## Les mesures du contrôle (`make.py trace`)

| Mesure | Valeur | Limite |
|---|---|---|
| Longueur | 169,2 km, 1,595 fois le vol d'oiseau | 1,15 à 1,6 |
| Plus long passage tout droit | 1 950 m | 2 000 m |
| Part qui suit un fil | 64 %, villes à part (Marne 36 %, canal latéral à la Marne 7 %, lac d'Auzon-Temple 6 %, Vesle 5 %, huit autres à 2 %, Droye 1 %) | 60 % au moins |
| Traversées de ville | 2,1 %, soit 3,5 km : Reims, du km 0 au km 2,6 ; Châlons, du km 46,3 au km 47,3 | 20 % |
| Lieux remarquables | 48, en 46 endroits : un tous les 3,7 km | un tous les 15 km |
| Plus long passage sans lieu | 14,4 km | 30 km |

Aucune droite n'a eu besoin d'une ligne dans `ALLOWED`. La route couvre un seul tronçon de `reseau.json`, Reims → Troyes : du km 0 au km 169,2. Les étapes nommées sont
Châlons-en-Champagne (km 46,4), Vitry-le-François (km 79) et Brienne-le-Château (km 127,8).

## Les caps aux nœuds

Mesurés par `raccords.py`, entre le nœud et le point à 100 m. **Troyes** : on arrive au cap 248°, `troyes-auxerre` repart au cap 223°, soit **25°** de virage : sous les 30° voulus.
**Reims** : aucune route n'y arrive, il n'y a rien à mesurer.

## Le profil du vol

Le vol va de 81 à 321 m d'altitude, avec environ 2 050 m de montée en tout. L'image est `controle.jpg`.

- **Pics.** Le grand relief du km 14 au km 22 est la montagne de Reims, 210 m au-dessus de la plaine. Les autres sont vrais aussi : la butte du château de Brienne (km 128), une
  presqu'île des lacs (km 142), la colline du moulin de Dosches (km 156). Aucun de ces pics ne vient d'une grue, d'une antenne ou d'un pylône.
- **Deux passages hauts**, là où la pente est limitée à 15 % : jusqu'à 87 m du sol au pied du mont Sinaï (km 16,2 à 16,7), et jusqu'à 79 m à la descente sur
  Trépail (km 21,3 à 21,8). Ailleurs, la hauteur médiane au-dessus du sol est de 27 m, et l'abeille n'atteint 48 m qu'au km 3,1.
- **Dents de scie du km 28 au km 155** : des bosquets de 20 à 35 m et des étangs qui se suivent. L'abeille monte et descend de 15 à 30 m, sans dépasser la pente permise. Aucune plongée.
- **Une marche au nœud de Troyes** : cette route finit à 153,8 m, au-dessus de la nef, et `troyes-auxerre` part à 132,2 m, soit 21,6 m plus bas. Mineur, voir les doutes.
- **Virages** : un seul endroit tourne de plus de 30° d'un segment de 100 m au suivant, le méandre de la Marne des km 84,2 à 84,6, 52° au plus.

## Ce qui est fabriqué

| | |
|---|---|
| Ligne | 1 694 points ; 117 communes, 170 reliefs, 204 bâtiments, 122 eaux |
| Emplacements d'objets | 465 (157 berges, 46 toits, 262 arbres), refaits sans les faux arbres ; plus grand écart 4 184 m, à partir du km 17,2, dans la forêt de Verzy |
| Carreaux | 557 : 548 nouveaux, 9 déjà dans `dev` avec `troyes-auxerre` |
| Carrés lointains | 110 : 68 nouveaux, 42 déjà dans `dev` |
| Poids | 28 Mo ajoutés, soit 0,17 Mo par km |
| Carreau le plus lourd | `776_6907`, à Reims : 260 Ko |

Les carreaux et les carrés lointains communs avec `dev` sont identiques, octet par octet.

Trois altitudes ont été corrigées à la main, de 0,1 ou 0,2 m, pour que deux carreaux voisins se joignent : `784_6886`, `804_6864` et `806_6803`.

Le LiDAR HD manque dans 39 carreaux, surtout sur les lacs, comblés par le MNS corrélé. **Du km 122,7 au km 125,5, dans la plaine de Brienne, aucun des deux n'a de donnée : aucun
arbre n'y est connu.** Le détail est dans `referentiel/lignes/reims-troyes/sources.md`.

## Le budget du moteur

Mesuré le 2026-12-29 par `budget-ligne.mjs reims-troyes 100`, sur cinq tailles d'écran : 1 891 lieux, puis 509 pendant qu'un niveau de détail en remplace un autre. Après
le dernier déplacement de la gare de Châlons, les km 45,5 à 48 ont été recomptés : 342 570 triangles et 126 appels au plus.
**0 vue au-dessus** de 450 000 triangles ou de 150 appels.

| Pire vue | Valeur | Où |
|---|---|---|
| Triangles | 389 599 | km 83,7, carreau `817_6843`, ordinateur : les peupleraies de la Marne après Frignicourt |
| Appels de dessin | 146 | km 90,7, carreau `822_6839`, ordinateur : la Marne après Moncetz-l'Abbaye |
| Pendant un changement de niveau | 346 530 triangles et 137 appels | aux mêmes endroits |

Les appels de dessin sont près de la limite : quatre de marge.

## Ce qui se voit dans le jeu

Onze images prises au moteur le 2026-12-29 (km 0,3, 14,2, 46,5, 83,1, 83,7, 99, 127,8, 149, 155,5 et deux au km 168,2), toutes regardées ; six sont ici. Aucun trou dans le
sol, aucun bâtiment flottant, aucun arbre isolé dans l'eau, aucune erreur de console.

| Image | Ce qu'on voit |
|---|---|
| `km-014.jpg` (km 14,2) | La montagne de Reims : les vignes, le village de Verzenay et la forêt au-dessus |
| `km-047.jpg` (km 46,5) | Châlons : la grande allée du Jard entre ses arbres, à la sortie de la cathédrale |
| `km-084.jpg` (km 83,7) | L'endroit le plus lourd : les peupleraies de la Marne, l'eau au loin |
| `km-099.jpg` (km 99) | Le lac du Der jusqu'à l'horizon, avec ses bancs de sable |
| `km-128.jpg` (km 127,8) | Le château de Brienne sur sa butte, à droite, et la ville dessous |
| `km-149.jpg` (km 149) | Le lac d'Orient depuis la presqu'île de l'Épine aux Moines, Géraudot en face |

La carte entière est dans `carte.jpg`, le profil dans `controle.jpg`.

## Les gares

**Huit villages et le bout.** Le tableau, avec les raisons, est dans la feuille de route.

| Km | 0 | 21,7 | 46,7 | 68,1 | 86,1 | 102,9 | 127,8 | 149,7 | 169,2 |
|---|---|---|---|---|---|---|---|---|---|
| Commune | Reims | Trépail | Châlons-en-Champagne | Ablancourt | Norrois | Châtillon-sur-Broué | Brienne-le-Château | Géraudot | Troyes |
| Sorte | `clearing` | `mast` | `canopy` | `barge` | `stilts` | `roofs` | `air` | `canopy` | bout |

- **Répartition** : 50 % en bas (35 à 50), 38 % entre deux (35 à 55), 13 % en l'air (5 à 15), sept sortes, aucune plus de deux fois. Dans la fourchette, sans phrase d'écart. Les
  écarts vont de 16,7 à 25 km. Les huit sortes sont celles que propose l'outil.
- **`planchers.mjs`** : les huit villages sont « free », aucun plancher dans un arbre ni dans un toit. La vue au repos la plus basse passe à 1,1 m de ce qui est dessous, à Trépail.
- **Quatre gares ont été glissées** de 20 à 520 m. À Châlons et à Géraudot, un plancher touchait une cime. À Châlons, les premières places posaient aussi le village sur trois rangs
  d'arbres clairsemés : il est maintenant dans les grands arbres du Petit Jard. À Trépail, la gare a suivi pour rester à moins de 25 km de Châlons. À Châtillon, la passerelle fait 4 m au lieu de 24.
- **Ce qui reste juste** : l'écart de Trépail à Châlons fait 24 980 m, pour 25 000 permis, et celui de Châtillon à Brienne 24 920 m. Le village en l'air de Brienne n'a que trois maisons.
  À Châlons, la passerelle fait 28 m et l'auberge dépasse en partie la cime qui la porte. À Trépail, le mât se pose entre les maisons, au bord de la rue.
- **Pour les voisines** : la dernière sorte est `canopy`, et `troyes-auxerre` commence par `clearing`. Une route qui arriverait un jour à Reims ne doit pas finir par `clearing`.
- Aucune sorte neuve n'est demandée.

## Les défauts connus, tous mineurs

`node outils/check.mjs` est vert.

- **L'abeille passe dans les cimes d'une peupleraie, du km 83,09 au km 83,21** : 120 m, jusqu'à 9,4 m sous le haut des arbres dessinés. Cause probable : le carreau donne à
  tout le bois une seule hauteur, 32 m, alors que le LiDAR, qui règle le vol, y voit des arbres plus bas au bord d'une coupe. Quatre autres endroits frôlent une cime sur 10 m au plus et de
  1,1 m au plus : km 90,5, 108,2 (deux fois) et 108,3.
- **Un bois au-dessus de l'eau, vu de loin** : au km 149, sur la rive d'en face, le massif simplifié d'un bois mouillé dépasse sur le lac d'Orient, avec un bas découpé. C'est le
  moteur : il ne plante plus d'arbres dans l'eau, mais le massif lointain garde le contour du bois. Visible à droite dans `km-149.jpg`.
- **Aucun arbre du km 122,7 au km 125,5**, faute de donnée : la plaine y paraît nue.
- **La marche de 21,6 m** au nœud de Troyes, et **les deux passages hauts** de la montagne de Reims, dits plus haut.
- **Le virage de 52°** du km 84,5, dans un méandre de la Marne.

## Choix de l'agent

- Tout le tracé, et d'abord le détour par le lac du Der, qui coûte la basilique de L'Épine et Épernay.
- L'arrivée au-dessus de la nef de la cathédrale de Troyes, pour garder le virage du nœud sous 30°.
- Les huit villages, leurs places et leurs noms ; ceux de Reims et de Troyes sont fixés pour tout le réseau.
- Les six images : cinq beaux lieux et l'endroit le plus lourd en triangles.

## Doutes

- **La marche de 21,6 m à Troyes.** Rouen → Paris en laisse une de 10 m. Aucune règle ne la limite. La baisser demanderait de ne plus survoler la nef, donc une autre arrivée.
- **La longueur est au bord de la limite** : 1,595 pour 1,6. Aucun détour ne peut plus être ajouté.
- **Les monuments se reconnaissent mal dans le jeu** : cathédrales, châteaux et moulins y sont dessinés comme des immeubles ou de petits bâtiments. C'est le moteur, pas la route.

## Ce qui n'est pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone. Entre les images, seuls les chiffres ont été contrôlés.
- Les images sont en rendu logiciel, de jour : ni nuit, ni pluie. Leurs temps d'image ne disent rien d'un téléphone.
- Les villages ont été regardés en vue de dessus, pas dans le jeu.
- Les vues tournées par la joueuse ou le joueur n'ont pas été comptées, ni les pointes entre deux lieux espacés de 100 m.
- Aucun nom de village n'a été cherché hors de la BD TOPO déjà téléchargée : il n'y est pas.
- Les durées de fabrication n'ont pas été relevées.

## À reporter dans les fichiers communs

- `referentiel/SOURCES.md` : le paragraphe `reims-troyes/`, depuis `referentiel/lignes/reims-troyes/sources.md` ; les totaux de `carreaux/` et `lointain/` (+ 548 et + 68).
- Les crédits du jeu, qui disent « 2019 à 2024 » pour le RGE ALTI : celui de la Meuse, dans le relief lointain, est du 2018-12-07.
- `referentiel/SOURCES.md`, pour `villages.json` et `sites.json` : « villages inventés pour Hyperbzz ; places calculées depuis les carreaux par `outils/villages.mjs` ».
- `referentiel/reseau.json` : Reims → Troyes, à passer à l'état fait ; 169,2 km tracés pour 112,2 inscrits.
- `docs/passation.md` : l'état de la route.
- Les traductions : les noms des lieux, si le jeu les affiche.
