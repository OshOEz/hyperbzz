# Les villages 3D aux haltes d'une ligne, Lyon en premier : conception (2026-12-28)

**État : à valider par OshOEz ; une seule décision lui revient (section 7).** Tout le reste est un **choix de l'agent**, à corriger au besoin. Mesures faites à `7a46c4e`, sur les vrais carreaux, avec les fonctions
du moteur ; les vues et le budget « après » viennent d'un essai jetable hors du dépôt, avec les quatre vrais modèles, les places de la section 3 et un début d'habillage.

Repris sans y toucher : aucune gare ne bouge ; « un modèle de village par région » ; la terrasse, l'engin et ce qui le porte restent, les modèles remplacent les maisons-ruches, le mur de l'auberge et l'emblème
([Valensole](2026-12-28-villages-3d-valensole-design.md), section 9). Fiche de la photo : [01-confluence](../../villages/01-confluence.md).

## 1. Ce que voit le joueur à Lyon
| | Avant | Après |
|---|---|---|
| Descente et remontée (30 m) | Une pelouse vide sous la cabine | Les toits de tuiles, la place claire et les arches, vus d'en haut comme sur la photo |
| Assise à sa table | Un mur de planches à gauche, trois maisons-ruches derrière la tour en bois | En face, à 28 m : l'Auberge des Deux Rives, la tour de pierre à sa droite, les maisons du passage à gauche |
| Terrasse, chaise, table, tasse, garde-corps ; gare, enseigne, horloge, porte | Bois | **Restent**, à la même place. Le mur, la porte, la fenêtre et le toit violet du chalet partent (section 7) |
| Engin : tour en bois de 34 m, cabine, pot de miel, « Défense de voler » | En place | **Restent.** La tour de pierre (14 m) est une voisine : habiller l'engin de pierre cacherait la descente, que la vue suit entre les montants |
| Maisons-ruches et planches entre elles | Trois | **Partent** : huit maisons de pierre et d'enduit |
| Habitante qui balaie | Sur le plancher de la première maison | **Reste**, au même endroit, mais au sol, sur le chemin de la place |
| Emblème « passage » | Pas dessiné, pas affiché | La pièce 04 le remplace : trois exemplaires, un entre deux maisons, deux en arches |

**Rien de ce qui se joue ne bouge**, parce que `sites.json` n'est pas modifié : `acts/exit.ts`, `join.ts` et `act.ts` (`innOf`, `aboard`, `roundInn`), la caméra et le serveur n'y voient aucune différence.
Avec les places de la section 3, dans tous les actes, un bâtiment reste à **6,5 m** d'elle au moins et à 13 m de la vue ; au repos, à 8,9 m de la vue tournée tous les 10° à 6 m.

Essais qui en dépendent, à garder verts : `acts/act.test.ts`, `play.test.ts`, `stage.test.ts`, `acts/budget.test.ts` ; `scene/village.fake.ts` (`holdsTo('clearing')` : elle à 0,45 m et la vue à 1 m de tout),
`station.test.ts`, `terrace.test.ts`, `neighbours.test.ts`, `blocked.test.ts`, `scene.test.ts` ; `build/build.test.ts` (ce que la terrasse ajoute). **À adapter**, vu en passant tous les essais sur
l'essai jetable : `village.test.ts` (la halte de Lyon champ par champ ; « nothing stands on the floor of the emblem », qui lit une maison) et `neighbours.test.ts` (elle est au sol, plus sur le plancher).

## 2. Les données et le code
**`decor.json` devient une liste.** Un champ de plus, `halt` : l'identifiant de la halte dans `villages.json`. **Sans `halt`, c'est le village de l'arrivée**, un seul par ligne ; il règle le cap de sortie du tube.
Lyon : `{ "halt": "lyon", "style": "confluence", "x": 842419, "y": 6519211, "heading": 324, "pieces": […], "dressing": […] }`. Un essai refuse un `halt` que deux lignes emploieraient.

| Fichier | Changement |
|---|---|
| `commun/decor.ts` | `Decor.halt?: string` ; `scale?: number` sur une pièce (1 si absent), pour varier les maisons |
| `moteur/src/build/decor.ts`, `scene/decor.ts` | `DECORS` étale la liste ; `placed` applique `scale` aux dimensions, la matrice aussi ; `REACH.free = 3000` et la libération (ci-dessous) |
| `moteur/src/build/styles.ts` | `Style.palette` : `earth`, `track`, `stone` (deux teintes), `tile`, `shutter`, `door`, `planks`. `Piece.most` : la limite de triangles, aujourd'hui dans `MOST` de `build/decor.test.ts` |
| `moteur/src/build/dressing.ts` | Les constantes `EARTH`, `TRACK`, `STONE`, `TILE`, `SHUTTER`, `BLUE`, `PLANKS` passent dans la palette de Valensole, lue par `place.palette`. Bois, feuilles, terre cuite et lumières restent communs |
| `moteur/src/scene/station.ts` | `villageAt` ajoute `modelled: true` à une halte qui a un village dans `DECORS`. `Halt` porte ce champ, et rien d'autre ne cherche dans `DECORS` |
| `moteur/src/scene/village.ts`, `neighbours.ts` | Si `modelled` : `piecesOf` ne donne ni maisons ni emblème, le reste est inchangé ; l'habitante descend de `homes[0].air`, au sol |
| `moteur/src/scene/terrace.ts`, `scene.ts` | `show` reçoit `open` ; les boîtes du mur et du toit sont mises à zéro comme les haubans (`STAYS`), la fenêtre est cachée |
| `fabrique/make.py`, `fabrique/tests/test_tile.py`, `commun/referentiel.test.ts` | Lisent dans la liste le village sans `halt` ; s'il n'y en a pas, la lavande la plus proche, comme aujourd'hui |
| `outils/budget-villages.mjs` | Ne compte que l'arrivée : le vol libre n'existe que là. À élargir quand on volera librement aux haltes |

**Libérer au-delà de 3 km** : dans `show` de `scene/decor.ts`, si le village est posé et à plus de `REACH.free`, il est vidé par `clear()` et peut être redemandé. Demandé à 2 km, libéré à 3 : il ne clignote pas entre les deux.

**Partager les modèles par fichier : inutile avec cette libération**, donc pas construit. Dans un village, chaque fichier n'est déjà chargé qu'une fois. Entre deux villages, il faudrait qu'ils soient à moins de 5 km ; les
haltes sont à 15 km au moins (`commun/villages.test.ts`). Un essai refuse deux `DECORS` à moins de 5 km : s'il casse un jour, le partage devient nécessaire. Vienne reprendra les mêmes fichiers dans le cache du navigateur.

**Valensole sans changement visible** : l'empreinte SHA-256 de ses places et de tout son habillage (`placed`, puis `position`, `color`, `uv`, `flow` de `dress`) doit être la même avant et après. L'ordre des objets
ne change pas : il sème le hasard de chacun. `plateau.json` ne change pas d'un octet.

**Tant que les modèles arrivent, ou s'ils échouent**, la place est vide ; la terrasse, l'engin et le jeu marchent. Pas de maisons-ruches en attendant : elles disparaîtraient sous ses yeux.

## 3. Le lieu et les places à Lyon
**Centre : (842 419 ; 6 519 211)**, Lambert-93, carreau `842_6519`. **Cap 324°** : les façades regardent sa chaise. La vue du repos regarde 25° à gauche de la ligne : le village est au milieu de l'image, et la tour en bois à droite.

| Mesuré autour de ce centre | Valeur |
|---|---|
| Dénivelé dans 17 m, puis 45 m | 1,0 m, puis 1,9 m ; 0,18 m au plus sous un bâtiment |
| Bâtiment, route, eau, culture dans 45 m | aucun ; le premier immeuble est à 48 m |
| Vrais arbres | huit environ, de 35 à 45 m ; un sentier passe à 18 m |
| Dans les axes du village (droite ; devant) | sa chaise (1 ; 22,8), l'engin (6,2 ; 16,4), l'habitante (2,1 ; 14) |

```json
[{"name":"auberge","at":[-3.5,-7.5],"turn":8}, {"name":"tour","at":[4.6,-7],"turn":0}, {"name":"maison","at":[8.4,-1.6],"turn":-20},
 {"name":"traboule","at":[-10.4,3.6],"turn":6}, {"name":"maison","at":[-7.7,4.2],"turn":6}, {"name":"maison","at":[-13,3.6],"turn":6},
 {"name":"maison","at":[-14,-0.8],"turn":80,"scale":0.9}, {"name":"maison","at":[-12.3,-6],"turn":25,"scale":1.1},
 {"name":"maison","at":[-3.5,-13.4],"turn":-10}, {"name":"maison","at":[1.8,-13.6],"turn":15,"scale":0.9}, {"name":"maison","at":[8.6,-10],"turn":-15},
 {"name":"traboule","at":[10.4,9.2],"turn":-35}, {"name":"traboule","at":[13.4,7.1],"turn":-35}]
```

- **Essayé** : tout tient dans le cercle de 17 m (16,8 au plus), hors de tout arbre, champ et bâtiment. Vu de sa chaise sur ordinateur, l'ordre est celui de la photo ; sur un téléphone droit, on voit l'auberge, la tour et la maison de droite.
- **Les murs du passage se touchent**, comme sur la photo. L'essai « no building meets another » exige 0,8 m : il devient « deux pièces se touchent, à 0,3 m de recouvrement au plus, ou sont à plus de 0,8 m ».
- **L'habillage** ne met rien de haut à moins de 6,5 m de sa chaise ni à 2,5 m de son chemin au sol, de l'engin à la terrasse. Un essai neuf le tient, avec la distance des bâtiments à elle et à la vue.
- **Deux limites du lieu** : les arches sont derrière la tour en bois quand elle est assise, on les voit en descendant ou en tournant la vue ; les façades regardent le nord-ouest, donc à l'ombre une bonne partie du jour.

## 4. L'eau et le relief : la Saône est à 276 m et la place est plate (choix de l'agent)
- **Pas d'eau, pas de grève, pas de balises flottantes** (n° 37, 39 à 41, 61) : écarté. Les arches sont des ruines au bout du sentier, avec pierres tombées et herbe. Un bassin inventé aurait été une fausse eau sur une vraie place.
- **Pas de butte ni de falaise** (n° 35, 36) : écarté. **Des rochers bas**, de 1,2 m au plus, posés dans l'herbe entre la terrasse et la place (n° 33, 34) : c'est un décor, comme les murets. Ils ferment l'avant comme sur la photo.
- **Les lanternes** (n° 48) vont de la place aux arches. **La guirlande** (n° 60) part de la dalle de la tour de pierre et s'accroche à un montant de la tour en bois, au lieu de l'autre rive.
- **Dans la fiche**, les lignes « attend OshOEz » prennent ces sorts ; les n° 11 à 15, 17 et 59 gardent « réutiliser ».

## 5. Le budget à Lyon
Triangles et appels, au pire des écrans, des heures et des tenues. Limites : 450 000 et 150.

| Vue | Aujourd'hui | Essai : 13 bâtiments, peu d'habillage |
|---|---|---|
| Assise, vue tournée à 6 m | 269 688 et 100 | 331 865 et 110 |
| Descente et remontée | 246 507 et 96 | 320 910 et 107 |
| Départ dans le tube, premiers 3 km | 287 097 et 121 | **361 500 et 132** |

Les bâtiments font 36 988 triangles, le double avec leurs ombres. **Un habillage aussi lourd que celui de Valensole** (36 456 triangles, ombres comprises) porterait le pire à 398 000 triangles et 133 appels environ, par addition :
il resterait **52 000 triangles et 17 appels**. Plafond fixé pour l'habillage de Lyon : 40 000 triangles, ombres comprises. Limites des pièces : auberge 8 000, tour 4 000, maison 2 000, passage 3 000.

## 6. Les haltes suivantes
- **Servent telles quelles** : la liste, `halt`, la palette, `scale`, la libération, `modelled`. Une halte posée au sol n'a besoin que de ses données : Entraigues, Villelaure, et sans doute Mirabeau, dont l'emblème et les maisons du mât sont à revoir.
- **Pas couvert** : les douze haltes sur des toits, des cimes, l'eau, une pente ou suspendues (Vienne, Tain, Valence, Montélimar, etc.). `placed` pose une pièce sur le sol ; il leur faudra la hauteur d'un plancher.
- **Ce qu'on leur laisse** : `sites.json` garde ses planchers. Une maison de 2,7 × 2,5 m tient sur un plancher de 3,2 m ; l'auberge, la tour et le passage ne tiennent sur aucun. Leur terrasse garde mur et toit : à Vienne et à Cavaillon, les haubans tiennent le toit.
- **Avant leur étape 4**, une conception de plus : sur quoi poser les grandes pièces, et ce qui remplace la place, le sentier et les arbres. Jusque-là, elles gardent leurs villages en planches.

## 7. La décision d'OshOEz
**Que devient le chalet de planches autour de sa table, à Lyon ?** Son mur et son toit violet cachent aujourd'hui la moitié gauche de l'image, là où sera le village. Essayé dans le vrai moteur, pour A et B.

| | Ce qu'on voit | Ce que cela coûte |
|---|---|---|
| **A. Une terrasse à ciel ouvert** (recommandé) | Le plancher, sa chaise, la table, le garde-corps, et tout le village en face | Elle boit son café sous la pluie ou la neige. Le toit violet disparaît à Lyon |
| B. Le chalet tel quel | De sa chaise : la tour de pierre, un coin de l'auberge et des arches. Le reste en tournant la vue | Rien à coder. Le village est presque caché au repos, et le bois jure à côté de la pierre |
| C. Sa table contre la façade de l'auberge en pierre | Une façade à 2 m d'elle, et le reste du village derrière | Composition de la photo perdue. La vue ne tourne plus à gauche, elle entrerait dans le mur : `sites.json`, la caméra et leurs essais à revoir |

## 8. Le travail, un commit par étape
1. **Les données, sans rien changer à l'image** : liste, `halt`, palette, `most`, `make.py` et ses essais. *Contrôle* : l'empreinte de Valensole prise avant et après ; `node --test moteur/src/build/decor.test.ts commun/referentiel.test.ts` ; `python3 -m unittest discover -s fabrique/tests -t .`
2. **Libérer et varier** : `REACH.free`, `scale`. *Contrôle* : dans `scene/decor.test.ts`, un village vu, quitté à 3,1 km puis revu : tout est libéré, il est redemandé une fois ; et aucun couple de villages à moins de 5 km.
3. **La halte** : `modelled`, maisons et emblème absents, habitante au sol, terrasse selon la section 7, seule à attendre la réponse d'OshOEz. *Contrôle* : les essais de la section 1 ; un essai pour une halte `modelled`, un pour une halte qui ne l'est pas.
4. **Le village de Lyon** (étapes 4 et 5 du skill) : fiche de style `confluence`, places, lampes. *Contrôle* : l'essai neuf des distances ; `node outils/capture-animations.mjs --village lyon --version courte --tour 0,60,-60`, jour et nuit, sur ordinateur et téléphone.
5. **Comparer, habiller, recomparer** (étapes 6 à 8) : dalles, rochers, lanternes, prairie, puis le reste de la fiche. *Contrôle* : `TELL=1 node --test moteur/src/acts/budget.test.ts` ; `node outils/budget.mjs --de 0 --a 3`.
6. **Finir** : `node outils/check.mjs`, `budget.mjs`, `budget-tour.mjs --de 0 --a 3` et `budget-plateau.mjs` ; relecture par un agent neuf ; passation, fiche, et le tableau « Avant le deuxième village » du skill réduit aux haltes en hauteur.

## 9. Ce qui n'est pas vérifié
- Le village de nuit, sous la pluie et sous la neige : l'essai n'a été regardé que de jour. La guirlande et les rochers n'ont pas été essayés.
- Un vrai téléphone, WebGPU, le temps d'arrivée des quatre modèles (2,4 Mo) à l'ouverture du jeu, qui commence à Lyon, et la mémoire rendue par la libération.
- Le budget avec l'habillage complet (une addition), la vue tournée en vol (`budget-tour.mjs`), et `scene/decor.test.ts` avec deux villages : il ne finit pas dans la copie jetable, même sans aucun changement ; il passe dans le dépôt.
