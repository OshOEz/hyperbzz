# La Porte des Étangs (18-occitanie) : fiche d'habillage

Ce que montre la photo, ce que montre le jeu, et le sort de chaque écart. Tenue par le skill `creer-village`. Étapes 1 à 3 faites le 2026-12-29 ; lieu, plan, pose de jour et de nuit, puis reprise par un œil neuf, le 2026-12-30, en dix-sept tours. Sauf mention contraire, les sorts et les choix sont des **choix de l'agent**.

- **Ligne et lieu** : `perpignan-narbonne`, étang de Bages-Sigean, anse sud de l'**île Sainte-Lucie, (703 345 ; 6 216 870)**, façade 105°, regard 285°. Halte `port-la-nouvelle`, avancée au km 64,9. Ni ligne, ni raccord, ni `version` ne changent
- **Bâtiments** (pièce, modèle, crédits) : tour, maison et porte d'après les pièces ; auberge et maison longue refaites d'après la photo ; `village-occitanie-{auberge,tour,maison-longue,maison,porte}.glb`, vus sur leurs quatre côtés. **158 crédits dépensés**
- **Posé** : `referentiel/lignes/perpignan-narbonne/decor.json` fait foi pour le relief et les places ; style `occitanie` dans `moteur/src/build/styles.ts`
- **Dernière comparaison** : 2026-12-30, tour 17, `--place=2.5,57.1,16.6,2.5,12.3,41.8`, ciels `mistral@11` et `nuit`, par l'agent neuf qui l'a repris
- **Reste à faire** : la montrer à OshOEz à côté de la photo, le `ledge` de la porte à poser dans `styles.ts` à la réunion avec le vol libre, l'essai sur téléphone

## Les pièces

| Pièce | Sort | Pourquoi | Crédits |
|---|---|---|---|
| Auberge | refaite depuis la photo | coupée au bord droit | 4 + 30 |
| Tour | servie telle quelle | entière, balcon compris | 30 |
| Maison | servie telle quelle | entière | 30 |
| Porte | servie telle quelle | entière | 30 |
| Maison longue, à porte sous la gouttière | image nouvelle | la plus fréquente sur la photo, absente des pièces | 4 + 30 |
| Rempart | par le code | un genre neuf, `rampart`, contreforts compris | 0 |
| **Total** | | | **158** |

### Les modèles

| Modèle | Largeur × hauteur × profondeur | Triangles | Poids | Porte |
|---|---|---|---|---|
| `village-occitanie-auberge.glb` | 20,73 × 10,00 × 10,71 m | 7 998 | 967 Ko | six arches sur +Z, une sur +X ; portes au fond de la galerie |
| `village-occitanie-tour.glb` | 8,28 × 29,30 × 9,06 m | 6 000 | 791 Ko | aucune |
| `village-occitanie-maison-longue.glb` | 7,81 × 4,50 × 6,97 m | 3 000 | 660 Ko | sur +Z (x 0) et sur −Z, sous les gouttières, 1,8 m |
| `village-occitanie-maison.glb` | 4,79 × 5,20 × 5,74 m | 2 984 | 751 Ko | sur +Z, à gauche (x −0,9), sous le pignon, 1,8 m |
| `village-occitanie-porte.glb` | 8,33 × 8,00 × 3,53 m | 4 000 | 664 Ko | passage selon Z, 3,4 m de large, 4,5 m de haut |

**Où l'abeille se pose** : section « Le replat ».

Aucun trou vu. Ce qui s'écarte encore de la photo :

| Modèle | Écart | Effet |
|---|---|---|
| Tour | balcon à 40 % de la hauteur ; à 50 % sur la photo, où la tour est aussi un peu plus grosse | moyen |
| Tour | pas de porte ; la photo n'en montre pas, mais le pied est visible en vol : une porte plaquée ou un buisson | faible |
| Auberge | mur arrière aveugle, sans fenêtre | moyen, en vol |
| Auberge, maison longue | traces sombres au pied des murs et sur les tuiles | faible |
| Maison, maison longue | volets bleu canard : assourdis au tour 13, encore un peu plus vifs que la photo | faible |
| Toits | sous le soleil de `mistral@11`, à la couleur de la photo ; en plein été, un peu plus orange | faible |
| Grande maison à deux toits, maison basse en croix | formes uniques sur la photo, montées avec `maison` et `maison-longue` | moyen |

## Le lieu

La photo exige : 1. un étang avec des îlots, à gauche, au pied du rempart ; 2. une garrigue rocheuse qui monte à droite ; 3. une chaîne basse et bleue au loin ; 4. un terrain plat entre les deux.

Balayé sur les carreaux, tout le long de `perpignan-narbonne` et de `narbonne-montpellier`, noté sur 8 d'après l'eau, l'ouverture, la colline, le sol et la chaîne du fond. Puis les meilleurs points ont été comparés en image, car la note voit mal la hauteur de la colline.

| | **Île Sainte-Lucie : retenu** | Fitou | Leucate | La Palme | Frontignan | Peyriac-de-Mer |
|---|---|---|---|---|---|---|
| Point | **(703 345 ; 6 216 870)** | (697 690 ; 6 195 770) | (701 550 ; 6 200 990) | (699 950 ; 6 206 370) | (769 670 ; 6 267 990) | (696 330 ; 6 220 640) |
| Note | 7,1, à 140 m de là | 7,1 | 7,0 | 7,0 | 7,2 | non noté |
| À droite | cap et colline de 20 à 23 m | versant | falaise du cap | plat | plat | butte de 44 m |
| Voie | 187 m au quai, km 64,9 | 259 m, km 33,1 | 224 m, km 40,7 | 152 m, km 52,1 | 170 m, km 116,6 | **5,7 km** |
| Haltes à déplacer | **une** | trois, et Leucate quitterait son cap | non étudié | non étudié | non étudié | aucun quai possible |

- **Pourquoi Sainte-Lucie** : la digue du chemin de fer, mince et basse au milieu de l'étang, tombe là où la photo a ses îlots, qui ont pris sa place ; les Corbières ferment le fond ; le cap et la colline de l'île sont à droite. Le quai est devant la façade, derrière l'appareil : ce qu'on voit du quai est presque la photo.
- **Pourquoi pas Peyriac** : même étang, mais sur l'autre rive, à 5,7 km de la voie.
- **Ce qu'il perd** : la vraie colline est 40 à 60 m trop loin à droite et 7 à 9 m trop basse. Le bas du versant et la crête sont donc modelés ; le vrai sommet reste derrière.
- **Maisons** : aucune dans `line`, la plus proche est à 726 m. Quatre seulement sont dans le champ de la photo, à plus de 3,2 km.
- **Aucun détour n'est utile** : le lieu servi rend les quatre exigences.

### Les haltes déplacées

| Halte | Avant | Après | Sorte |
|---|---|---|---|
| `port-la-nouvelle` | 62 840 | **64 900** | `barge`, inchangée |

- **Écarts obtenus** : 19,8 km depuis Leucate, 17,2 km jusqu'à Narbonne (15 à 25 permis). Aucune autre halte ne bouge.
- **Le quai** est à [95 ; 161] du centre, au milieu de l'étang ; la voie y passe à 15 m d'altitude.
- **Vérifié sur la copie d'essai** : `node outils/villages.mjs perpignan-narbonne --controle` passe, village posé et halte à 64 900. Cet endroit permet aussi `stilts` et `air`.
- **Fait à la pose** : `villages.json`, `sites.json` refait par l'outil, feuille de route. Du quai, on voit le hameau entier, la porte, la tour et la crête, de jour et de nuit : la halte n'a pas eu à avancer davantage.
- **Nom** : la halte s'appelle « Passerelle-de-Propolis », d'après une passerelle qui se trouve maintenant 3,2 km avant elle. Pour porter celui du village, écrire « Porte-des-Étangs » : l'outil refuse un nom qui commence par un article. Sans réponse d'OshOEz, garder le nom actuel.

## L'organisation

**Ce que la photo montre**

- Un hameau fermé, à plat entre l'eau et la garrigue. La **porte** est au milieu du mur de devant ; le chemin la traverse, longe la **cour** de l'auberge et va au pied de la tour.
- L'auberge et ses six arches regardent la cour. Trois maisons basses et une maisonnette se serrent à gauche, entre elle et le rempart ; les autres sont à droite du chemin.
- **Le rempart ne ferme pas l'arrière** : à gauche il finit contre la maisonnette et l'auberge, à droite contre `est 3`. La tour et les maisons du fond sont dehors.
- **Vides à garder** : la cour, le chemin, l'étang entre le rempart et les îlots, et le ciel à gauche de la tour.
- **À droite** : la garrigue commence au pied du mur, monte en croupes molles vers une crête de rochers.

**Qui cache quoi** : l'auberge cache le pied des maisons du fond ; la grande maison cache celui de `est 2` et `est 3` ; le rempart cache le bas de toutes les maisons de devant.

**Supposé** : la rive derrière la maisonnette et tout l'arrière, le chemin après le bas de l'image, celui qui mène aux maisons du fond, les touffes et les rochers de la pente (vus, mais à distance peu sûre).

## Le plan

- **Relevé** : `docs/villages/releves/18-occitanie.json` ; depuis `explorations/e6-atelier` : `node plan.mjs ../../docs/villages/releves/18-occitanie.json ../../fabrique/bruts/plans/18-occitanie`
- **Erreur** : 5,4 px sur les repères, 9,1 px en médiane sur les contrôles. Les deux coins du balcon sont à 42 et 44 px : c'est l'écart de hauteur noté plus haut
- **Cadrage de la photo** (`--place`) : `2.5,57.1,16.6,2.5,12.3`, champ 41,8°
- **Horizon** : vrai horizon de l'eau, lu à 185 px et retrouvé à 185,7. La photo se tient
- **Niveau 0** : tout le hameau, à plat, à 3 m d'altitude. L'eau est à −3 : le niveau de l'étang
- **Corrigé le 2026-12-30** : les murs de retour du relevé étaient lus trop hauts, leur sommet ayant été pris pour leur pied. Une maison manquait à l'inventaire, derrière celle de la porte : il y a **vingt bâtiments**, dont quatorze maisons longues

Tous ont `up` 0.

| Bâtiment | Modèle | Place [droite ; devant] | Angle | Échelle |
|---|---|---|---|---|
| auberge | `auberge` | [−3,3 ; −13,4] | −29° | 1,06 |
| tour | `tour` | [19,9 ; −39,1] | 29° | 0,88 ; 1,03 ; 0,88 |
| porte | `porte` | [4,3 ; 25,7] | −19° | 1,02 ; 0,97 ; 0,97 |
| maison près de la porte | `maison-longue` | [−6,2 ; 9,8] | −39° | 1,14 |
| maison derrière elle | `maison-longue` | [−12 ; 2] | −38° | 0,75 |
| maison ouest | `maison-longue` | [−20,2 ; −2,8] | −34° | 1,03 |
| maisonnette | `maison-longue` | [−21,1 ; −19,6] | 51° | 0,72 ; 0,86 ; 0,72 |
| maison de la cour | `maison-longue` | [12,1 ; −23,1] | 59° | 0,98 |
| maison de la tour | `maison-longue` | [16,9 ; −60,3] | 43° | 1,22 |
| fond 1 | `maison-longue` | [15,3 ; −103,1] | −35° | 1,04 |
| fond 2 | `maison-longue` | [3,5 ; −83,2] | 46° | 1,07 |
| fond 3 | `maison-longue` | [30,4 ; −61,9] | 51° | 1,29 |
| est 1 | `maison-longue` | [36,2 ; −47,8] | −45° | 1,11 |
| est 2 | `maison-longue` | [28,1 ; −32] | 30° | 0,9 |
| est 3 | `maison-longue` | [35,8 ; −28,4] | 30° | 0,87 |
| grande maison | `maison` | [19 ; −3,1] | −51° | 1,45 |
| son aile | `maison` | [27,6 ; −9,6] | 9° | 0,94 |
| maison basse | `maison` | [13,9 ; 3,3] | 16° | 0,76 ; 0,86 ; 0,76 |
| maison basse, son corps | `maison-longue` | [10,4 ; −1] | 41° | 0,66 ; 0,82 ; 0,66 |
| maison du rempart | `maison-longue` | [36,2 ; −9,1] | −54° | 1,12 |

**Contrôlé par une image** : le plan (relief modelé par `build/land.ts`, modèles, murs, plantes, vrai lointain) dessiné au cadrage de la photo, puis fondu avec elle : `overlay-relief.png`, dans `fabrique/bruts/plans/18-occitanie`, non versionné, avec `plan-dessus.png` et `vues.png`. Les vingt bâtiments, la porte, le rempart, la rive de gauche, la crête et le fond tombent sur ceux de la photo ; seul le balcon de la tour en est loin (45 px trop bas).

## Le relief

Hauteurs au-dessus de `z` = 3 m. `line` a une forme sans creux ; `drained` retire le vrai étang à l'intérieur, et `water` le remet au même niveau.

| Niveau | Hauteur | Bord | Remarque |
|---|---|---|---|
| Fond de l'étang | −5 | 5 m | 2 m d'eau, au lieu de 0,2 m |
| Pied de la rive, tout le tour | −2,6 | 1,6 m | la rive de la photo à gauche, supposée ailleurs |
| Talus | −1,8 | 1,6 m | où se posent les rochers de la rive |
| Le hameau et son plat | 0 | 2,4 m | jusqu'au vrai cap, 290 m derrière |
| Crête, de droite à gauche | 3 à 24,8 | 56 m | un `way` de 16 m ; 24,8 est le plus haut, au-dessus du fond de l'image |
| Trois croupes | 24, 20 et 17 à la crête, 3 à 5,5 au pied | 12 à 13 m | sans elles, le versant se lit comme une dune |

**Terrassement** : tout le hameau est un **remblai de 3,2 m** pris sur l'étang ; la crête est 40 à 60 m devant le haut du vrai versant, qu'elle rejoint par derrière.

**Bord de carreau** : le carreau 703_6216 finit à y = 6 217 000, soit à droite de `134 + 0,268 × devant`. Rien ne se pose au-delà : c'est pour cela que le centre est si au sud.

**Sol nu de la pente** : `cleared` retire les vrais arbres du versant modelé, trop hauts pour cette garrigue.

**Le relief est dans `decor.json`.** À la pose s'y sont ajoutés cinq contours de garrigue (`crops`, code `GAR`) : le hameau et la pente, le reste de la digue, la côte vue du quai, les deux îlots.

L'ordre compte, le dernier niveau gagne : digue noyée, fond, rive, talus, plat, crête, croupes, îlots.

**Les îlots** (tour 12) : la vraie digue est noyée sur 330 m, de `droite` −262 à −20 ; deux îlots plats la remplacent, à 1 m au-dessus de l'eau. Le proche, de 300 à 430 m derrière le hameau, est couvert d'herbe et de buissons ; le lointain, de 550 à 610 m, est boisé et porte les feux de l'autre rive. Pour cela `line` va jusqu'à 630 m derrière le hameau, sur trois carreaux de plus, et `water`, en deux nappes, recouvre tout l'intérieur. Vue d'ailleurs, la digue s'arrête donc à un bout de l'eau et reprend à l'autre.

## Les matières

Relevées sur la photo de jour par `plan.mjs`.

| Surface | Moyenne, sombre, claire | De quoi elle est faite | Ce que le modèle montre d'autre |
|---|---|---|---|
| Toit de l'auberge | `#b05e2c`, `#672409`, `#f2a661` | tuiles canal, joints sombres | plus orange |
| Toit des maisons | `#c36932`, `#6c3218`, `#f4a965` | tuiles canal | proche, taches plus noires |
| Mur de l'auberge, soleil et ombre | `#ec9f70` et `#966050` | brique rose, enduit usé | un peu plus rouge |
| Brique de la tour, soleil et ombre | `#f59555` et `#85482d` | brique fine orange, bandeaux de pierre | proche |
| Brique et pierre de la porte | `#da824d` et `#915833` | brique, chaînes de gros blocs | pierre plus grise |
| Rempart, soleil et ombre | `#f4a56e` et `#7c544c` | brique rose, couronnement de blocs clairs | — |
| Chemin | `#f7c38d`, `#d29461`, `#fdd8a9` | terre blonde, deux ornières | — |
| Garrigue | `#8f6929`, `#392c12`, `#edbb81` | herbe sèche, touffes sombres, roche claire | — |
| Eau de l'étang | `#8faac4`, `#6e93b3`, `#a9bbcc` | petites rides, or vers le soleil | — |
| Collines du fond | `#98a8c5`, `#8ba0c0`, `#b8b7c5` | ligne basse bleuie | — |

## Les éléments

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Auberge à six arches | centre | jour | posé | fort | réutiliser | modèle `auberge` | non | fait |
| 2 | Tour octogonale à balcon et clocher ouvert | centre droit | jour | posé | fort | réutiliser | modèle `tour` | non | fait, balcon gardé 45 px trop bas |
| 3 | Porte à créneaux | bas, au centre | jour | posé | fort | réutiliser | modèle `porte` | non | fait |
| 4 | Quatorze maisons longues | partout | jour | posé | fort | réutiliser | modèle `maison-longue`, tailles du plan | non | fait |
| 5 | Trois maisons à pignon | droite | jour | posé | fort | réutiliser | modèle `maison` | non | fait |
| 6 | Terrain plat entre l'eau et la pente | partout | jour | posé | fort | code | niveau 0 du relief, à 3 m au-dessus de l'eau | oui | fait |
| 7 | Pente rocheuse | haut droit | jour | posé | fort | code | crête et trois croupes du relief, culture `GAR`, genre `brush`, `rock` | oui | fait |
| 8 | Chemin de terre à deux ornières | de la porte à la tour | jour | posé | fort | réutiliser | genres `path`, 3 m, et `ruts` | non | fait |
| 9 | Cour de terre de l'auberge | centre | jour | posé | fort | réutiliser | genre `yard`, contour du relevé | non | fait |
| 10 | Rempart de brique à couronnement de pierre | gauche, droite, fond | jour | posé | fort | code | genre neuf `rampart`, 1,8 à 3,8 m, six lignes | oui | fait |
| 11 | Contreforts carrés du rempart | le long du mur | jour | posé | fort | réutiliser | les `spots` de `rampart`, huit de 1,4 m | non | fait |
| 12 | Murets, appentis et potager | derrière la porte, à droite | jour | posé | moyen | réutiliser | `rampart` de 1,8 m, `annex` deux fois ; pas de potager posé | non | fait, sans potager |
| 13 | Cyprès | coin gauche | jour | posé | moyen | réutiliser | genre `cypress`, 6,3 m | non | fait |
| 14 | Arbres ronds, dont un grand à droite de la porte | dans les murs et sur la pente | jour | posé | fort | réutiliser | genre neuf `carob` dans les murs, `oak` sur la pente et la rive, 2 à 6,4 m | non | fait |
| 15 | Garrigue : touffes vertes, jaunes et grises | tout autour | jour | posé | fort | réutiliser | genres neufs `garrigue` au premier plan et `brush` sur la pente et entre les grands buissons, herbe sèche comprise ; le reste est dans le sol `GAR` | non | fait |
| 16 | Étang, rive et îlots plats | gauche et fond | jour | posé | fort | code | `water` du relief ; deux îlots en `levels`, arbres `clump` | oui | fait ; la photo a aussi des bancs de sable plus loin |
| 17 | Rochers clairs de la rive et de la garrigue | gauche, droite | jour | posé | moyen | réutiliser | genre `rock` : talus, bord de l’eau, garrigue ; la berge est en roche (`sheer` 0,4) | non | fait |
| 18 | Chaîne basse et bleue | fond | jour | partiel : le vrai relief | moyen | réutiliser | le lointain du moteur | non | fait, plus pâle que la photo |
| 19 | Lumière sous chaque arche, fenêtres de l'étage | auberge | nuit | posé | fort | réutiliser | `bulbs`, `pane`, `spill` au pied de chaque arche ; `lamps` du modèle | non | fait |
| 20 | Couronne de lampes au balcon, faisceaux en haut de la tour | tour | nuit | posé | fort | réutiliser | `bulbs` au balcon et au clocher, `searchlight` quatre fois | non | fait, faisceaux plus fins que la photo |
| 21 | Appliques des maisons, de la porte et du rempart | partout | nuit | posé | fort | réutiliser | `pane`, `sconces`, `bulbs` ; cinq `spill` à la suite sous la porte et sur le chemin | non | fait |
| 22 | Lune et son reflet dans l'étang, feux de l'autre rive | gauche | nuit | partiel | moyen | réutiliser | feux : `bulbs` sur l'îlot lointain ; eau plus bleue par `tide` | non | feux faits ; ni lune ni reflet : le ciel du jeu n’a pas de lune |

## Les places

```json
"halt": "port-la-nouvelle", "style": "occitanie", "x": 703345, "y": 6216870, "heading": 105
```

**Les places sont dans `decor.json`**, un élément par ligne ; les bâtiments suivent le tableau du plan, `on` est leur rang à partir de 0.

**Genres écrits** (dans `build/dressing.ts`, réutilisables) :

| Genre | Forme | Triangles |
|---|---|---|
| `rampart` | `line` et `size` : un mur de brique fine entre deux rangs de pierre, sous un couronnement usé qui déborde ; `spots` : ses contreforts, chacun de la hauteur dite, tournés comme le mur | 45 par mètre environ ; 90 par contrefort |
| `garrigue` | `spots` : un buisson large et bas de l'une des quatre sortes (chêne kermès, lavande grise, ajonc en fleur, romarin) et sa touffe sèche | 65 à 190 |
| `brush` | `line` : un contour ; `size` : la hauteur d'un buisson. Une pente vue de loin, semée de buissons simples qui se groupent, et d'une pierre sur vingt ; sous 0,8 m, un tiers d'herbe sèche. Un même contour s'arrête à 900 essais : couper une grande pente en deux ou trois | 12 par buisson |
| `carob` | un arbre des jardins, couronne large sur des branches visibles | 280 |

- **La culture `GAR`** (`build/crops.ts`) : le sol de garrigue, sans code du registre parcellaire. Le matériau y mêle herbe dorée, touffes de trois couleurs (olive, grise, jaune), plus sombres du côté opposé au soleil, et un peu de roche claire, par seuils de bruit (procedural splatting), et courbe les normales sur les touffes (procedural normal mapping). De nuit, elle prend la lune du village ; les autres sols gardent la leur.
- **Style** : `brick`, la couleur des briques du `rampart`, et `tide`, ce que l'eau renvoie de la nuit ; toutes deux facultatives, les autres villages ne changent pas.
- **Soleil de l'image** : `mistral@11`, un 22 octobre à 11 h UTC : plus bas et plus doré que `soleil@10`, le 21 juin, gardé jusqu'au tour 11. Il éclaire les murs de gauche et laisse ceux de droite dans l'ombre, comme la photo. Le ciel du jeu n'a pas ses nuages roses.
- **De nuit** : garrigue bleue et sombre, murs rosés, lampes `#ff9f3a`.

## Ce qui ne passe pas

| Constat | Solution |
|---|---|
| Le balcon de la tour est 45 px trop bas : à 40 % de la hauteur, 50 % sur la photo | Rien par le plan : il est dans le modèle. Le corriger demande de refaire la tour (34 crédits), ou de couper le fût du modèle et de le monter de 3 m |
| Les îlots de la photo sont ronds et boisés ; la vraie digue est droite et mince | Réglé au tour 12 : `line` agrandi jusqu'aux îlots, la digue noyée, des arbres `clump` avec leur `up`. `decor.test.ts` n'accepte hors du carreau que ce qui dit sa hauteur |
| Les maisons du fond vont à 109 m du centre, hors du sol fin (46 m) | Rien : elles sont sur le plat |
| La maisonnette et la maison basse ont des portes de 1,2 m à l'échelle de la photo | Montées de 0,72 à 0,86 et de 0,66 à 0,82 en hauteur : portes de 1,5 m, et leur toit dépasse de quelques pixels |
| Fond 3 et maison de la tour, est 2 et est 3, les deux corps de la maison basse se touchaient | Écartées de 0,5 à 1 m, sauf la maison basse, dont les deux corps restent accolés |
| La grande maison à deux toits et la maison basse en croix n'ont pas de modèle | Montées avec `maison` et `maison-longue` ; silhouette proche, faîtages différents |
| Quatre touffes de garrigue tombaient sur un mur ou un toit | Retirées |
| Le modèle de l'auberge et celui de la tour ont leurs sommets entrelacés (`byteStride` 28), les autres non : `perch.test.ts` les lit de travers | Réglé dans la branche du vol libre, qui lit les positions selon `byteStride`. Le jeu, lui, passe par le chargeur de three.js, qui sait les lire (non essayé à l'écran) |

## Le replat

Mesuré sur `village-occitanie-porte.glb` et `village-occitanie-tour.glb`, tous les 20 à 40 cm.

```ts
ledge: { at: [0, 6.58, -1], way: 180 } // `porte`, dans build/styles.ts
```

- **C'est le dessus de la porte, pas la tour** : plat de 6,8 m sur 2,1 m, à ciel ouvert, sans parapet du côté du hameau. Elle y regarde la cour, l'auberge et la tour ; les créneaux sont derrière elle.
- **Le balcon de la tour, proposé avant, ne convient pas** : plat de 0,7 m seulement, elle y est cachée, et son envol heurte le parapet. Il échoue à quatre contrôles.
- **Le clocher non plus** : un toit au-dessus, un pilier au milieu de la baie.
- **Vérifié sur une copie du vol libre** (branche `feat/vol-libre-villages`), village posé à l'essai : dans `perch.test.ts`, sol plat, envol, retour, vue, et trajets du quai au replat passent, sans toit, mur ni arbre.
- **Durée du trajet** : de 15,9 à 20,7 s à l'aller, de 13,7 à 16,4 s au retour, selon la façon.
- **À savoir à la pose** : `perchOf` prend le `ledge` de la première pièce qui en a un ; n'en mettre un que sur `porte`. Le skill parle de la tour : ici c'est la porte.

## Le budget

Limite : 450 000 triangles et 150 appels de dessin, jamais relevée. Compté sur l'état final, réuni sur une copie d'essai avec le vol libre (`4d838c85`), lampes de nuit comprises.

| Vue | Village posé | Sans lui |
|---|---|---|
| Depuis la voie, km 63 à 67 | 345 822 triangles, 113 appels | 237 385 et 110 |
| Depuis la voie, vue tournée, km 63,9 à 66 | 377 464 triangles, 126 appels | 244 446 et 116 |
| Vol libre, 29 957 vues | **420 184 triangles, 130 appels** | non compté |

- **Aucune vue ne dépasse**, et il reste **29 816 triangles et 20 appels**.
- **Le village pèse 119 663 triangles**, pour 120 000 au plus : tout ajout remplace quelque chose. Modèles 63 334, `brush` 15 666, `garrigue` 11 102, rochers 8 624, rempart 7 816, arbres 4 136, îlots (`clump`) 1 536, chemins, ornières et cour 2 951, sol 1 840, annexes et lumières 2 543 ; chaque élément compté seul.
- **La `maison-longue` est passée de 3 000 à 2 596 triangles** : posée quatorze fois, elle a payé les buissons de la pente.

## Ce qui n'est pas vérifié

- L'essai sur téléphone : ni la fluidité, ni la mémoire, ni le sol de garrigue vu en petit.
- La pluie, la neige et l'automne sur la garrigue : seuls `soleil@7` à `soleil@18`, `mistral@11` à `mistral@15` et `nuit` ont été regardés.
- Le replat dans le jeu : essayé sur la copie du vol libre, jamais posé dans cette branche.

## Plus tard, par Meshy

| N° | Élément | Image à fournir ou à générer | Crédits estimés | Autres villages qui s'en serviraient |
|---|---|---|---|---|
| 10 | Pan de rempart de brique et son contrefort, si le mur par le code se lit mal | un pan seul | 34 | aucun |

## Les tours

| Tour | Manques d'effet fort | Faits | Triangles et appels de dessin |
|---|---|---|---|
| 1, 2026-12-30 | briques invisibles, sol jaune-vert coupé net à 46 m, rochers gris en coussins | relief, vingt bâtiments, `rampart`, chemins, première nuit | non compté |
| 2 | pente nue, berge lisse et brune | culture `GAR`, briques lisibles, rochers plus chauds | non relevé |
| 3 | arbres en boules, nuit brune et violette | `brush`, relief de la garrigue, toits rebrunis, enduits réchauffés | village 110 522 |
| 4 et 5 | rempart trop bleu, puis briques de la porte trop vives | rochers dans l'eau, `carob`, pente plus fournie, garrigue sous la lune | village 118 209, au-dessus de sa part |
| 6 à 8 | berge orange la nuit, prés verts devant le quai | maisons longues à 2 596 triangles, berge en roche, côte en garrigue | village 112 637 ; vol libre 418 324 et 130 |
| 9 à 11 | aucun qui se corrige par le village | toits plus bruns, buissons du premier plan, lampes au pied du rempart | village 114 572 ; vol libre 420 315 et 130 |
| 12 à 17, œil neuf | digue nue à la place des îlots, sol en grandes taches, rempart en planches, nuit grise | îlots, sol en touffes sur herbe dorée, briques plus petites, buissons et herbes, volets, soleil d'octobre, chemin éclairé sous la porte, eau de la nuit | village 119 663 ; vol libre 420 184 et 130 |

## Leçons

- **`line` se vérifie avant tout** : un seul creux, même d'un degré, et le vrai terrain reste au milieu du village sans autre signe qu'un test rouge. Le point par lequel commence la liste compte aussi : un bois découpé dans un autre ordre laisse une lame de bois en double.
- **Pour habiller loin du village**, agrandir `line`, puis poser les arbres avec leur `up` : la règle « hors de son carreau » ne vaut que pour ce qui s'appuie sur le sol.
- **Le ciel de comparaison se choisit aussi par sa date** : la photo a un soleil d'automne, aucune heure du 21 juin ne le rend.
- **Une nappe d'eau qui a une `shore` est découpée en carrés de 3,5 m sur toute sa surface** : agrandie jusqu'aux îlots, elle coûtait 41 000 triangles et une vue passait à 461 371. Deux nappes au même niveau, une bande de 9 m le long de la rive avec `shore` et le large sans, donnent la même image pour moins cher qu'avant.
- **`spill` pâlit en grandissant** : sur un chemin, cinq de 3 m éclairent mieux qu'un de 7 m.
