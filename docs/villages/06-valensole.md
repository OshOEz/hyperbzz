# Le Moulin des Lavandes (06-valensole) : fiche d'habillage

Ce que montre la photo, ce que montre le jeu, et le sort de chaque écart. Tenue par le skill `creer-village`.

- **Ligne et lieu** : arrivée de Lyon–Valensole, bord ouest du plateau, (936 729 ; 6 310 156) en Lambert-93, cap 165°, depuis le 2026-12-29 ; (939 378 ; 6 308 808) avant. Choix de l'agent, voir [lieux.md](lieux.md)
- **Bâtiments** (pièce, modèle, crédits) : auberge, moulin et ses ailes, maison (deux fois), séchoir ; 4 × 30 crédits, et 20 pour un essai écarté
- **Dernière comparaison** : 2026-12-29, tour 6, par l'agent qui a corrigé la lumière et les matières, zones mesurées au pixel sur la photo et sur le jeu, au cadrage du plan : `node outils/capture.mjs --page village --style valensole --place=-4,45.2,7.3,-5.1,7.4 --ciel soleil@7`
- **Plan plat** : `referentiel/villages/valensole.json`, pour les autres haltes de la région, facteur 1,05 (porte bleue du cabanon : 1,70 m). Les champs de lavande et de blé s'arrêtent à 32 m devant ; les grands champs du plateau ne suivent pas (choix de l'agent)
- **Échelle du village posé** : ×1,05 sur le plateau depuis le 2026-12-31 (`"size": 1.05`), comme le plan ; le cadrage devient `--place=-4.2,47.5,7.7,-5.4,7.8`

## L'organisation

**Ce que la photo montre**

- La cour de terre claire, vide au centre, commande tout. L'auberge la ferme au fond à gauche et la regarde ; les quatre autres bâtiments en occupent les coins.
- L'arrivée se fait par l'avant droit : le chemin longe la haie en diagonale, passe devant le portail et entre dans la cour entre le portail et le séchoir.
- La tour du moulin domine, derrière l'angle droit de l'auberge. Rien d'autre ne dépasse l'horizon.
- Le muret en arc ferme l'avant, de l'olivier de gauche à la barrière ; la barrière relie le muret au portail. L'arc ne remonte pas autour du cabanon.
- Un chemin passe entre le muret et les champs ; un autre, derrière le muret, passe devant le cabanon et sort à gauche en lacet vers les amandiers.
- Un mur de terrasse relie le moulin à la maison de droite ; l'escalier du moulin descend de cette terrasse. Le massif étagé remplit l'espace entre auberge, terrasse, maison et séchoir.
- Les champs de devant sont des bandes obliques, blé et lavande alternés, dont les rangs suivent les bords : de l'arrière droit vers l'avant gauche.
- L'auberge cache le pied gauche du moulin, le toit du séchoir cache le passage vers la maison de droite, le cabanon cache le bord gauche de la cour.

**Ce qui est supposé** : ce passage derrière le séchoir, la suite du chemin de gauche sous les oliviers, l'arrière des massifs, le pied du conifère. La lavande en gros plan (n° 39) est contre l'appareil : sans place au sol.

## Le plan

- **Relevé** : `docs/villages/releves/06-valensole.json`. Depuis `explorations/e6-atelier` :
  `node plan.mjs ../../docs/villages/releves/06-valensole.json ../../fabrique/bruts/plans/06-valensole`
- **Erreur** : repères 5,2 px ; contrôles 23,1 px, donc au-dessus du seuil de 20. L'écart vient du seul moyeu des ailes (50,8 px) ; les autres contrôles sont à 20,5 px au plus.
- **Cadrage de la photo** (`--place`) : `-4,45.2,7.3,-5.1,7.4`
- **Horizon** : lu à 230 px, retrouvé à 285. Les lignes des murs disent une caméra plus basse que le paysage. Selon l'horizon choisi (200, 285 ou aucun), le séchoir et le cabanon bougent
  de 0,7 à 2,7 m vers l'avant ou l'arrière, le moulin d'autant dans l'autre sens ; les angles, de 1° ; les places de gauche à droite, de 1,2 m au plus.

| Bâtiment | Place [droite, devant] | Angle | Taille du modèle | Taille sur la photo | Hauteur à donner | Écart retenu, et pourquoi |
|---|---|---|---|---|---|---|
| Auberge | [−5,8 ; −6,6] | −27° | 13,1 × 4,2 × 10,2 | 19,1 × 5,2 × 13,9 | 5,6 | la porte de la photo est 20 px à droite du milieu ; celle du modèle est au milieu |
| Moulin | [8 ; −13,9], pied à 1,5 m | 1° | 7 × 14,7 × 5,6 | 7 × 14,7 × 5,5 | 14,5 | angle lu sur la plateforme ; le moyeu de la photo est à 2,3 m à gauche de l'axe, celui du modèle presque sur l'axe |
| Cabanon à porte bleue | [−14,3 ; 11,4] | −16° | 5 × 3,6 × 4,8 | 3,7 × 2,8 × 3,2 | 2,7 | la photo montre à la fois ses deux murs de côté, ce qu'aucune boîte ne permet ; la ligne des pieds désigne l'angle droit comme le plus proche, le bord gauche du toit n'est donc pas un repère |
| Maison de droite | [14,3 ; −9,4] | 36° | 5 × 3,6 × 4,8 | 5,5 × 4,6 × 5,8 | 4,3 | son pignon à porte regarde vers la droite, son long mur à volets vers la cour |
| Séchoir | [8,5 ; 13,9] | 19° | 6 × 3,5 × 4,4 | 6,6 × 2,5 × 3,6 | 3 | son pignon ouvert est à gauche ; celui du modèle est à droite |

Tailles : largeur × hauteur × profondeur, en mètres. Le mètre du plan vient de la moyenne des cinq modèles : seuls les rapports entre bâtiments sont mesurés.

**Comment le jeu le pose** (choix de l'agent)

| Constat du plan | Dans le jeu |
|---|---|
| Le village dépasse 17 m, les champs et les amandiers 45 m | Rien n'est réduit (`shrink` à 1) : la photo gagne. Bâtiments à moins de 23 m du centre, tout l'habillage sur le terrain du village |
| Les vrais champs, arbres et rangs contredisent la photo | `land` dans `decor.json` : un contour sans creux, une altitude, et ses champs lointains. `build/land.ts` y aplanit le relief, retire ce que l'IGN y met (l'eau reste), et rejoint le vrai relief en 60 m. Il sert à tout village |
| Le modèle n'a pas les proportions de la photo | `scale` accepte un nombre par côté : largeur, hauteur, profondeur |
| Le moulin est sur une terrasse | Genre `terrace`, 1,5 m de haut, et `up` sur la pièce. Sans l'escalier de côté |
| Le séchoir est en miroir du modèle | `--mirror` dans `batiment.mjs`, modèle refait |
| La porte du cabanon ferait 1,4 m | Hauteur portée de 2,7 à 3 m : porte de 1,6 m, et le coin du toit reste à 9 px |
| Ce qui est accroché par `on` grandit avec sa pièce | Banc, charrette et pots sont posés sans `on`, à leur taille |

### Les écarts avec le jeu

Au cadrage du plan, image de 1 536 × 864, entre les coins relevés sur la photo et les mêmes coins des modèles posés. Médiane 5 px, moyenne 6 px, au plus 20 px.

| Bâtiment | Moyenne | Au plus | Où |
|---|---|---|---|
| Auberge | 8 px | 20 px | milieu de la porte : celle du modèle est au milieu du mur ; angle arrière droit du toit, 12 px |
| Moulin | 5 px | 10 px | moyeu des ailes, 10 px à droite |
| Cabanon | 5 px | 9 px | faîte du pignon et angle arrière du toit |
| Maison de droite | 6 px | 9 px | rive gauche du toit |
| Séchoir | 5 px | 8 px | bout droit du toit |

Le sol suit le plan : cour, deux chemins, ornières, muret, barrière, portail, massifs, haie, bandes de champs, amandiers et cyprès sont aux places relevées. Ce qui diffère encore :

| Élément | Écart | Pourquoi |
|---|---|---|
| Falaise et collines bleues | collines et vallée présentes au nouveau lieu, plus basses et plus pâles que sur la photo ; falaise absente | rien : OshOEz garde le vrai paysage (2026-12-29) |
| Horizon | 285 px dans le jeu, 230 sur la photo | la caméra du plan ; il change avec le relief lointain |
| Lavande en très gros plan, à gauche | des rangs de 0,6 m au sol, pas de brins devant l'appareil | effet d'objectif ; des brins de 2 m seraient faux pour l'abeille |
| Auberge | voûte en saillie autour de la porte, ni trou ni bande lisse | c'est le modèle : à refaire par Meshy si OshOEz le veut |
| Cabanon | toit du modèle, prolongé à gauche par une aile basse (`annex`) ; ni trou ni contrefort | le modèle n'a qu'un corps |
| Séchoir | faîte continu, pas de croupe à droite | le modèle |
| Moulin | porte au niveau de la terrasse, pas d'escalier de côté | caché aux trois quarts par le massif |
| Cour | terre plus lisse que sur la photo | sans relief de cailloux dans la matière `earth` |

## Les matières

Couleurs de la photo : zone nue, milieu de journée. « Modèle » : couleur moyenne lue sur les vues `facades.mjs`, sous un autre éclairage, donc indicative.

| Surface | Moyenne, sombre, claire | De quoi elle est faite | Ce que le modèle montre d'autre |
|---|---|---|---|
| Mur de l'auberge, au soleil | `#edba74`, `#c78c45`, `#f9d69a` | moellons irréguliers de 0,2 à 0,4 m, joints clairs au ras ; bande lisse de 0,5 m sous le toit ; pierres taillées de 0,5 à 0,8 m aux angles | `#b29465` ; rangs réguliers d'environ 0,15 m, ni bande lisse, ni pierres d'angle |
| Mur de l'auberge, à l'ombre | `#9d7347`, `#7b552e`, `#ae895d` | le même ; deux petites fenêtres | aucune fenêtre |
| Toit de l'auberge | `#cc824b`, `#82411c`, `#f8c588` | tuiles canal, un rang tous les 0,25 m environ, tuiles pâles mêlées aux rouges, bord dentelé | `#8f5a35`, teinte presque unie |
| Volets de l'auberge | `#875a35`, `#543219`, `#a17145` | deux battants de planches verticales, deux ferrures noires en travers | `#4c3212`, plus sombre |
| Mur du moulin, au soleil ; à l'ombre | `#e7b069`, `#aa743e`, `#fbda9d` ; `#9f7144`, `#88592d`, `#b1865a` | moellons de 0,2 à 0,5 m sans rangs suivis, quelques pierres orange | `#8e7552` ; rangs horizontaux de blocs égaux |
| Toit du moulin | `#713a27`, `#632d1e`, `#894d33` | cône à rayures fines, bord droit | `#9c4017`, uni et plus orange |
| Bois des ailes | `#8e6a4c`, `#563d27`, `#b38e6a` | quatre planches pleines fendues dans leur longueur, bouts rongés | non comparé |
| Mur du cabanon | `#d89a4d`, `#a86d2b`, `#f2c27a` | moellons de 0,1 à 0,4 m, blocs taillés aux angles et autour de la porte ; mur gauche troué, contrefort | `#bb9a64` ; pierres en relief, soubassement lisse de 0,3 m ; ni trou ni contrefort |
| Porte du cabanon | `#555784`, `#464970`, `#61628e` | quatre ou cinq planches verticales, bleu gris violacé | `#3d4e82`, plus bleu |
| Toit du cabanon | `#dc905a`, `#a55c32`, `#f4b981` | tuiles canal déplacées, taches pâles, rive de grandes tuiles | `#c06f42`, rangs alignés |
| Mur de la maison de droite | `#f3c27a`, `#bb8948`, `#fbd999` | enduit usé qui laisse voir des moellons de 0,2 à 0,3 m ; fenêtre à volets `#9a7969`, d'un mauve gris | le modèle du cabanon : pierres nues, long mur sans fenêtre |
| Toit de la maison de droite | `#b47043`, `#6c3c22`, `#eab079` | tuiles canal, ombre de la cheminée en travers | sans cheminée ni auvent |
| Mur du séchoir | `#f5c37c`, `#d49d55`, `#fcdea4` | pignon de moellons, piliers de blocs taillés de 0,4 à 0,6 m, poutre de bois sous le toit | `#b89b6c` ; briques égales |
| Toit du séchoir | `#cd854f`, `#884625`, `#f9c586` | tuiles canal, un rang tous les 0,2 m ; bout droit en croupe, faîte cassé vers x = 1240 px | `#985c2c` ; deux pignons, faîte continu |
| Claies du séchoir | `#3d2a24`, `#120a04`, `#7e5d44` | bouquets gris violet, tiges coupées en rang au bord, tables de bois | une table nue |
| Sol de la cour | `#f1c793`, `#a57f57`, `#fadbae` | terre battue, cailloux de 0,05 à 0,2 m, plaques de roche à fleur de sol au milieu | sans objet |
| Chemin devant le muret | `#f9d4a4`, `#e3b377`, `#fbe0b8` | terre plus claire et plus lisse que la cour, touffes au bord | sans objet |
| Chemin de l'avant droit | `#c98d59`, `#6d4833`, `#f1ba7c` | terre orangée, pierres plates au bord ; bordure d'un seul rang côté champs | sans objet |
| Pierre du muret, au soleil ; à l'ombre | `#b68448`, `#63421f`, `#f2c98e` ; `#8a6139`, `#583b1f`, `#cfa270` | pierres sèches de 0,1 à 0,4 m, trois ou quatre rangs, dessus de pierres plates claires, joints noirs | sans objet |
| Lavande L1, L2, F1 | `#6f5064`, `#68495d`, `#7a5b6d` ; clairs `#a27d7e` à `#9b7a7b` | rangs de touffes rondes soudées, terre orangée entre elles, touffes séparées à l'avant | sans objet |
| Blé B1, B2, B3, F2 | `#dba159`, `#e0a04e`, `#e2a759`, `#eaad5d` ; sombres `#9f672f` à `#a56b2a` | nappe continue, sans rang visible ; tranche orange et verticale au bord | sans objet |
| Buissons, haie | `#483a16`, `#766337` | boules de petites feuilles, dessus clair, dessous presque noir | sans objet |
| Oliviers, cyprès | `#59491e`, `#181805` | feuillage en paquets, gris vert au soleil ; cyprès en fuseau plein | sans objet |
| Fleurs des amandiers | `#b59678`, `#5f4b3c`, `#ead2b2` | grappes blanc rosé par paquets, bois sombre visible entre elles | sans objet |

## Les éléments

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Cour de terre claire, traces de roues | centre, et jusque derrière la petite maison | jour | présent, au contour du plan ; ornières du portail à la porte ronde, vers la maison de droite et devant le cabanon | fort | code | genre `yard` : remplacer son contour par `P1`. Deux ornières de 0,25 m, écartées de 1,1 m, un ton plus sombre (`#c9a878`), du portail à la porte ronde puis vers le séchoir (`P1`). Bord brisé : décaler les points du contour de ±0,4 m | non | fait |
| 2 | Chemin qui sort de la cour vers l'avant droit, puis longe les champs | avant, à droite | jour | présent, au tracé du plan, 1,3 m de large, avec une bande de terre jusqu'à la haie | fort | code | nouveau genre `path`, même technique que `yard` (`fill` et `pen`) : bande de 2,5 m autour de la ligne `P2`, deux ornières. Il finit à 41 m, entre les champs et les vraies plantes à parfum | non | fait |
| 3 | Chemin qui longe le muret, puis passe derrière la petite maison | devant le muret, puis à gauche | jour | présent : l'un devant le muret, l'autre derrière lui, devant le cabanon, puis en lacet vers les amandiers | moyen | code | `path` de 1,6 m, ligne `P3`. Il passe sur la jachère, pas sur les rangs | non | fait |
| 4 | Muret de pierres sèches en arc, qui ferme la cour | devant, de la petite maison au portail | jour | présent, à la place du plan : 0,5 m de haut, trois assises, il s'arrête à gauche sans remonter | fort | code | nouveau genre `wall` : 21,6 m, ligne `P4`. 0,6 m de haut, 0,4 d'épaisseur. Deux assises de `box` de 0,35 à 0,6 m de long, joints décalés, chaque pierre tournée de ±6° et teintée entre `#b99a68` et `#dcc391`, une sur huit dépasse de 0,1 m. Sans face du dessous : 10 triangles la pierre | oui | simple fait, Meshy plus tard |
| 5 | Murets du séchoir, et mur entre moulin et maison de droite | droite ; arrière | jour | présent : terrasse de 1,5 m sous le moulin, tenue par un mur, et trois bouts de mur au séchoir | moyen | code | `wall`, lignes `P5` : deux bouts de 0,8 m de haut à droite du séchoir ; un mur de 2,5 m, haut de 1,2 m (quatre assises), du moulin à la maison | oui | simple fait, Meshy plus tard |
| 6 | Portail et barrière de bois | au bout du muret, devant le chemin | jour | présent, à la place et à la taille du plan | moyen | code | nouveau genre `fence`, `box` de bois `#6b4a32`. Clôture : poteaux de 0,12 × 1 m tous les 1,6 m et deux lisses de 0,08 m, ligne `P6`. Portail fermé de 2,6 m : deux montants de 1,15 m, trois lisses, une écharpe | non | fait |
| 7 | Massif de lavande cerné de pierres, au milieu de la cour | centre | jour | présent : une seule masse de lavande, un buisson au bout droit | moyen | réutiliser | genre `bed` : un mélange propre à l'élément. Ce massif, `at` [−4,6 ; 10,4], ne sème que des touffes `lavender` ; buissons et fleurs blanches retirés. **Rend environ 530 triangles** (1 186 aujourd'hui) | non | fait (tour 6) |
| 8 | Grand massif étagé de lavande et de fleurs, entre auberge, moulin, maison de droite et séchoir | centre droit | jour | présent : quatre lits et deux murets, aux places du plan | fort | réutiliser | `wall` d'une assise, ligne `P8`. Dedans, quatorze touffes `row` comme au n° 7, dont quatre blanc cassé (`#e9e2ee`), et les buissons `P9` « massif droit ». Remplace le massif (6,6 ; −1,6) | non | fait |
| 9 | Buissons ronds verts | partout : devant le muret, près du séchoir, au pied des murs | jour | partiel : aux bonnes places, mais en boules lisses vert olive ; la haie est une file de boules séparées. Photo : rameaux gris-vert à pointes claires, herbe sèche entre les pieds | moyen | réutiliser | `KINDS.bush`, `build/dressing.ts` : pour la haie et le pied du muret, part de `LEAVES.dusty` de 0,3 à 0,7. Entre les pieds, les touffes du n° 40. Haie mesurée `#5b5011`, photo `#816732`. 0 triangle | non | à faire (vu au tour 5) |
| 10 | Oliviers et arbustes gris-vert | gauche de la petite maison, droite du séchoir | jour | partiel : sept, aux places relevées ; couronne en parasol sur un tronc nu. Photo : couronne ronde qui commence au cinquième de la hauteur | moyen | réutiliser | `tree`, `build/shapes.ts` : hauteur de la fourche et des branches en paramètre ; pour `olive`, fourche à 0,15 de la hauteur, coudes à 0,3, bouts de 0,35 à 0,85, au lieu de 0,24, 0,47 et 0,6 à 0,86. 0 triangle | non | à faire (vu au tour 5) |
| 11 | Amandiers en fleurs, en longue rangée courbe | derrière, sur toute la largeur | jour | présent : dix-neuf, en deux longues courbes jusqu'à 136 m derrière | fort | réutiliser | dix-neuf, places `P11`, à la place des six. Couleur : une forme `almond` de plus dans `treeShapes()` (`build/trees.ts`), le même `fractalTree` que `fruit` avec `['#d9b3b0', '#fff3ee']`. Sans vert, la saison ne la change pas : en fleurs toute l'année, comme la lavande | oui | simple fait, Meshy plus tard |
| 12 | Cyprès | contre le moulin, à droite ; un conifère à sa gauche | jour | présent : le cyprès ; le conifère est un grand buisson | moyen | code | nouveau genre `cypress` : trois cônes emboîtés à six côtés dans `solid`, largeur 0,18 × la hauteur, de `#24361f` à `#48602f`. Places `P12`. La forme `conifer` du moteur est un pin parasol, elle ne convient pas | non | fait |
| 13 | Plante grimpante | angle gauche de la façade de l'auberge, et son côté droit | jour | présent : deux vignes, l'une à fleurs roses | moyen | code | genre `vine` : douze blocs aplatis (icosaèdre de 0,25 à 0,45 m, épaisseur 0,12) dans `solid`, `#3f5a2c` à `#7d9448`, quatre taches roses. Repère de l'auberge : (−5,1 ; z 4,5), 0,8 × 2,4 m ; et (6,1 ; z 2,9), 0,9 × 2,2 m | oui | simple fait, Meshy plus tard |
| 14 | Pots de terre cuite fleuris | de part et d'autre de la porte ronde, côté droit de l'auberge | jour | présent : cinq pots ; quelques fleurs roses, peu visibles de loin | moyen | code | genre `pot` : tronc de cône à huit côtés, `#a8562f`, un rebord, et un `shrub` de même hauteur que le pot. Repère de l'auberge (x ; z ; hauteur) : (−2,4 ; 4,9 ; 0,6), (−1,7 ; 4,9 ; 0,4), (1,7 ; 5 ; 0,5), (6,6 ; 3,4 ; 0,5), (6,6 ; 0,2 ; 0,4) | non | fait |
| 15 | Bancs de bois | façade de l'auberge, devant le volet droit ; un petit sur son côté droit | jour | présent : deux à l'auberge, un sous l'auvent | moyen | code | genre `bench` : assise 1,7 × 0,4 × 0,07 m à 0,45 m, deux pieds pleins, un dossier bas, `#7a5636`. Repère de l'auberge : (3,4 ; 5,1) le long du mur, et (6,6 ; −1,2) tourné de 90° | non | fait |
| 16 | Charrette de bois | devant le volet gauche de l'auberge | jour | présent ; les brancards partent vers la gauche, sur la photo la roue est à gauche et rien ne dépasse de ce côté | faible | plus tard | version simple maintenant, genre `cart` : plateau 1,5 × 0,8 m à 0,6 m, deux ridelles de 0,25 m, deux roues de 0,7 m (huit segments de jante, quatre rayons), deux brancards de 1 m posés au sol. Repère de l'auberge : (−3,7 ; 5,9), le long du mur. Tour 5 : `turn` à 180 | oui | à faire (vu au tour 5) |
| 17 | Claies de lavande qui sèche | dans le séchoir, sur les tables | jour | présent : deux claies profondes, à 1 m du sol, couvertes de bouquets couchés | fort | code | genre `rack`, deux claies ; remplace `bunches`. À 0,98 m et non 0,5 : l'ancienne table du modèle dépassait en bande sombre (choix de l'agent) | non | fait (tour 6) |
| 18 | Champs de lavande et de blé en bandes alternées | tout le devant | jour | présent : quatorze bandes, bords et rangs du plan, entre 53 et 61° devant | fort | réutiliser | genres `lavenderField` et `wheatField`, contours `P13`. Rangs `row` coupés par `spans` (`build/ground.ts`), couleurs de `cropOf('LAV')` et `cropOf('BTH')`, tournés de 35° (vers la droite et l'arrière) ; un rang tous les 1,6 m, touffes de 2,4 m, hautes de 0,75 m. Le sol de chaque bande par `fill`. Laisser 2,2 m libres autour du vrai arbre en (4,9 ; 22,1) | non | fait |
| 19 | Haie basse le long du chemin, et sa bordure de pierres | avant droit | jour | présent, jusqu'au bord du cadre | moyen | réutiliser | buissons `P9` « haie », de 0,6 à 1,1 m, et une bordure `wall` d'une assise de 0,2 m, ligne `P14` | non | fait |
| 20 | Rochers et pierres éparses | au pied des murets, bords de la cour | jour | présent, peu | faible | code | quarante `box` de 0,1 à 0,4 m, tournées au hasard, semées à moins de 0,8 m des lignes `P4`, `P7`, `P8`, `P5`, avec `hash` | non | fait |
| 21 | Auvent, fenêtre à volets lavande et table de la maison de droite | droite, derrière | jour | présent : auvent, banc, fenêtre à volets bruns sur le long mur | moyen | plus tard | version simple maintenant, dans `solid`, repère de la maison de droite : auvent de tuiles `#b5673c` 2 × 1,3 m contre le flanc droit (x 2,25), de 2,1 à 1,7 m de haut, sur deux piliers de pierre de 0,25 m ; un banc dessous | oui | fait |
| 22 | Petites fenêtres de l'auberge, sur la façade et le côté droit | auberge | jour et nuit | présent : une en façade, deux à droite, volets ouverts, vitre chaude la nuit | moyen | plus tard | version simple maintenant, dans `solid` : cadre de pierre, deux volets ouverts, carreau `#3d4258` de 0,6 × 0,9 m à y = 1,5. Repère de l'auberge : façade (−2,1 ; z 4,43) ; côté droit x 6,06, z 2,1 et −1,8. La nuit, une vitre chaude par fenêtre (n° 25) | oui | simple fait, Meshy plus tard |
| 23 | Contreforts de pierre | angles de l'auberge | jour | présent à l'angle droit, mais lisse ; il manque celui qui est détaché du mur, à gauche | faible | réutiliser | relevé « 23 contrefort » : à gauche, [−16,2 ; −5,6], 1,3 m de large, 1,6 de haut ; à droite, [−1 ; 2,3], 1,6 × 1,7 m. Pile inclinée de `block` en cinq assises. **+150 triangles** ; en dernier | non | à faire (vu au tour 5) |
| 24 | Falaise claire et grandes collines bleues | arrière-plan | jour | partiel : collines et vallée depuis le déplacement ; pas de falaise claire | fort | écarté | OshOEz garde le vrai paysage (2026-12-29) : ni falaise, ni montagnes ajoutées | non | écarté |
| 25 | Fenêtres et porte ronde chaudes, appliques de part et d'autre | auberge | nuit | présent : appliques, vitres et portes-fenêtres chaudes, volets ouverts la nuit, lumière au sol. La porte ronde luit un peu trop uniformément | fort | code | vitres du genre `glow` (n° 29) : par volet, un panneau de 0,55 × 1,5 m entre deux battants ouverts, à (±3,6 ; y 1,25 ; z 4,5) ; les trois fenêtres du n° 22 ; une nappe au sol de 1,8 m devant la porte, à (0 ; z 5,4). Dans `styles.ts`, une applique de plus en (−4,9 ; 2 ; 4,45), et retirer les deux lampes des volets | non | fait |
| 26 | Séchoir éclairé de l'intérieur, lumière qui coule devant | séchoir | nuit | présent : quatre ampoules sous la rive, le sol est éclairé jusque sous le toit | fort | code | `bulbs` et `spill` aux places du relevé, lampes de `styles.ts` au même endroit | non | fait (tour 6) |
| 27 | Porte basse éclairée au pied du moulin | moulin | nuit | présent | fort | code | la lampe reste en (0 ; 2,2 ; 2,5) ; la porte vient avec le n° 34 ; une ampoule `glow` au-dessus d'elle et une nappe de 1,6 m au sol | non | fait |
| 28 | Guirlande de petites lampes sur la plateforme | moulin, en haut à droite | nuit | présent : quatorze points distincts, dont six devant la tour | moyen | code | `bulbs` : mêmes quatorze ampoules, un écart de 0,35 m au lieu de 0,19 ; six suivent la tour, de x −0,2 à 2 à y 10,8, à 0,1 m du mur. Halo de `bulb` de 4,5 à 2,5 fois l'ampoule (additive glow decal, `build/dressing.ts`). 0 triangle | non | fait (tour 6) |
| 29 | Lampes basses le long du muret, du chemin et sous les amandiers | partout au sol | nuit | présent : lampes au ras du sol, herbe, terre et pierres éclairées autour ; les deux de la cour sont au pied du massif droit | fort | code | le matériau n'accepte que huit lampes (`LAMPS`) : ajouter un seul maillage `glow`, technique **additive glow decal** : `#ffb347` × `U.night`, dégradé par les uv, mélange additif, sans écriture de profondeur, invisible le jour. Vingt-deux disques de 1,5 m de rayon, 0,05 m au-dessus du sol, et leur ampoule de 0,12 m : places `P15`. Remplace les huit lanternes sur poteau, que la photo ne montre pas | non | fait |
| 30 | Fenêtres et applique des deux maisons | maisons | nuit | présent : appliques, et une vitre à quatre carreaux allumée dans la petite fenêtre de façade. De jour, c'est toujours le volet du modèle | fort | code | lampes de la fiche de style, en place | non | fait |
| 31 | Jardinet muré contre la petite maison : laurier fleuri, santolines, lavande, petite clôture | à droite de la petite maison | jour | présent ; le grand buisson y prend plus de place que la lavande | fort | réutiliser | `wall` d'une assise de 0,45 m, ligne `P16` ; cinq touffes `row` dedans et les buissons `P9` « jardinet », dont le laurier de 1,4 m. Derrière, 1,8 m de `fence` de 0,6 m entre (−7,6 ; 3) et (−5,8 ; 2,8). Remplace les massifs (−5,4 ; 8,6) et (−13,6 ; −0,6) | non | fait |
| 32 | Buissons cernés de pierres au bord de la cour | devant le côté droit de l'auberge ; devant le séchoir | jour | présent | moyen | code | un cercle de sept pierres de 0,25 m, rayon 0,7 m, autour des buissons (4,6 ; −3,2), (4,4 ; −1,2) et (5,8 ; 9,6) | non | fait |
| 33 | Pierres dressées et petit cairn | à droite du séchoir, derrière et au bout du muret | jour | présent ; celle du bout du muret, en (12,8 ; 12,6), se lit comme une planche plantée. Le cairn est caché par le séchoir sur la vue « photo » | faible | code | quatre `box` étroites de 0,2 × 0,9 m au bout des murets `P5` ; un cairn de six pierres, 1,4 m, en (15,4 ; 4,2) | non | fait |
| 34 | Porte basse et escalier au pied du moulin | moulin, en bas à droite | jour et nuit | présent : porte, arc de pierre et marches. Le haut est en escalier, pas arrondi ; la photo montre une niche ronde, large de 0,6 m | faible | code | dans `solid`, repère du moulin : porte de planches 0,9 × 1,7 m, arrondie par trois `box`, contre le mur à z 2,45 ; encadrement de pierre de 0,15 m ; quatre marches de 1,2 × 0,28 × 0,16 m devant. Seuil à y = 0,64 | oui | simple fait, Meshy plus tard |
| 35 | Cheminée de la maison de droite | toit de la maison de droite | jour | présent, plus basse qu'avant | faible | code | `box` de pierre 0,45 × 0,45 m, de y 2,7 à 3,9, en (−0,8 ; z −1,2), repère de la maison ; un chapeau de tuile. Une seule des deux maisons | non | fait |
| 36 | Fenêtre éclairée sur le flanc gauche de la petite maison | petite maison | jour et nuit | absent : une aile basse prend sa place, d'après la photo | faible | code | cadre 0,5 × 0,7 m à y 1,5, x −2,25, z 0,6 (repère de la maison), et une vitre `glow` | non | écarté |
| 37 | Fuseaux de blé et de lavande derrière les amandiers | arrière, sur toute la largeur | jour | présent : lavande et blés derrière la maison de droite, rangs à 173° | faible | réutiliser | `wheatField` entre (−2 ; −32), (20 ; −30), (19 ; −39) et (−1 ; −43), rangs tournés de 0°. En dernier, s'il reste du budget | non | fait |
| 38 | Bois sombre sur la pente gauche | bord gauche | jour | partiel : une vingtaine de grands buissons sombres ; le terrain du village a pris la place de la vraie parcelle | faible | code | la vraie parcelle de lavande est à cette place (carreau de l'IGN) | non | fait |
| 39 | Lavande en très gros plan | tout premier plan, à gauche | jour | partiel : lavande au sol jusqu'au bord du cadre, sans brins devant l'appareil | moyen | plus tard | un effet d'objectif, au ras de l'appareil. Version simple maintenant : les bandes de `P13` vont jusqu'à 33 m, elle les survole en arrivant | oui | simple fait, Meshy plus tard |
| 40 | Herbes sèches et touffes basses | pied du muret, bords des chemins | jour | présent, discret : touffes et cailloux tous les 0,8 m le long du muret, sur la pente gauche et le long de la haie | moyen | réutiliser | `rubble` accepte `size`, l'écart moyen ; deux lignes de plus, ton de paille | non | fait (tour 6) |
| 41 | Pleine lune et nuages | ciel | nuit | absent : un ciel violet uni. OshOEz, le 2026-12-28 : le ciel de nuit du jeu reste tel quel | moyen | écarté | le ciel est celui de l'heure et du temps réels, commun à toute la ligne ; il ne se règle pas dans un village | non | écarté |
| 42 | Lumières lointaines | collines | nuit | présent : les fenêtres du vrai bourg | faible | réutiliser | matériau `building`, en place | non | fait |
| 43 | Appliques visibles : lanterne et ampoule sur le mur | façade de l'auberge, cabanon, maison de droite | nuit | présent : lanternes et ampoules visibles sur les trois bâtiments | fort | code | genre `sconces`, qui pose lanterne et ampoule ; les lampes de `styles.ts` aux mêmes points, rayon de 1 à 1,3 | non | fait (tour 6) |
| 44 | Lumière au pied du moulin : une niche, une lampe à gauche | bas de la tour | nuit | présent : la porte et une lampe à gauche ; la lumière s'éteint vers 3 m | moyen | code | `styles.ts`, `moulin` : retirer la lampe (0 ; 5 ; 2,2), ajouter (−2,5 ; 1,7 ; 1,9) de rayon 1,6, ramener celle de la porte à 1,8 ; sous la plateforme, (3,2 ; 9,6 ; 0,6) à la place de (3,2 ; 10,9 ; −0,4). 0 triangle | non | fait (tour 6) |
| 45 | Clair de lune sur la cour, les murs et les champs | partout hors des lampes | nuit | présent : cour `#7e6c67`, blé `#58423b`, lavande `#241146`, amandiers `#594e62`. Une couture sombre se voit au bord du terrain du village | fort | code | repli local, voir « La lumière », n° 45 | non | fait (tour 6) |
| 46 | Murs et toits neutres hors de portée des lampes | les cinq bâtiments | nuit | présent : pilier du séchoir `#796555`, toit de l'auberge `#55372f` | fort | code | voir « La lumière », n° 46. 0 triangle | non | fait (tour 6) |
| 47 | Ombre à l'intérieur du séchoir et sous l'auvent | séchoir, auvent, voûte de la porte | jour | présent au séchoir et sous l'auvent : sol sous le toit `#876139`, encore plus clair que la photo ; le fond est à `#54341a` | fort | code | voir « La lumière », n° 47. +60 triangles | non | fait (tour 6) |
| 48 | Moellons lisibles sur les murs | les cinq bâtiments | jour | présent : écart type de la luminance, auberge 25 au lieu de 16, cabanon 16 au lieu de 7, moulin 16 au lieu de 7 ; photo 29, 24 et 30 dans les mêmes zones | fort | code | voir « La lumière », n° 48. 0 triangle | non | fait (tour 6) |
| 49 | Toits brun-rouge, à rangs marqués et tuiles pâles mêlées | les cinq bâtiments | jour et nuit | présent : maison de droite `#be7841`, auberge `#ca885b`, séchoir `#cb884f` ; rangs plus marqués | moyen | code | voir « La lumière », n° 49. 0 triangle | non | fait (tour 6) |
| 50 | Poutres de façade et bouts de chevrons du séchoir | sous la rive du toit | jour | présent | moyen | code | genre `beam` | non | fait (tour 6) |
| 51 | Ombre au pied des murs | les cinq bâtiments, le muret | jour | présent, léger | moyen | code | genre `shade` autour des bâtiments ; `wall` pose la sienne | non | fait (tour 6) |
| 52 | Cailloux et plaques de roche à fleur de sol | milieu de la cour | jour | absent : terre unie, écart type 3, photo 14 | moyen | code | matière `earth`, `scene/materials.ts` : bump mapping procédural par les pentes du bruit déjà chargé, à 0,35 et 1,7 m, et plaques claires `#fadbae` par seuil sur le bruit de 4,3 m. 0 triangle | non | à faire (vu au tour 5) |
| 53 | Jardinière de pierre, table basse et pots | devant le long mur de la maison de droite, à gauche | jour et nuit | absent : le massif monte jusqu'au mur | faible | réutiliser | `wall` d'une assise de 1,6 m et un `bench`, au pied du mur. **+130 triangles** ; en dernier | non | à faire (vu au tour 5) |
| 54 | Détails des modèles : rangs de faîtières en travers du toit de la maison de droite, trou rond de son pignon, faîte cassé du séchoir ; l'œil-de-bœuf du moulin est en trop | toits, tour | jour | absents ; en trop pour l'œil-de-bœuf | faible | plus tard | avec une reprise des pièces par Meshy | oui | plus tard |
| 55 | Nappe de blé sans trou, à tranche droite | les bandes de blé du premier plan | jour | partiel : des gerbes en dents de scie, la terre orange se voit entre elles et au bord | moyen | code | `wheatField` : sol de `#cf9a58` à la couleur moyenne de la nappe, `#dba35c`, avec des mouchetures `#9f672f` ; aux 0,6 m du bord, des cartes alignées sur le contour et de hauteur égale (±5 % au lieu de ±15). Le même nombre de cartes : 0 triangle | non | à faire (vu au tour 5) |

Toutes les colonnes sont remplies, pour chaque ligne. « Effet » : ce que l'œil perd si l'élément n'y est pas. Les genres des lignes 31 à 55 sont des choix de l'agent.

## La lumière

Comparaison du tour 5, zone par zone : photo de jour et `soleil@7`, photo de nuit et `nuit`. L'implantation tient : coins des bâtiments, chemins, muret et champs se superposent. L'heure aussi : à
`soleil@7`, soleil à 30° ; le côté de l'auberge vaut 0,51 fois sa façade, 0,55 sur la photo. Le reste de l'écart venait de la lumière et de la matière.

**Ce qui est posé au tour 6** ; le tableau qui suit reste l'analyse du tour 5.

| N° | Ce que fait le jeu |
|---|---|
| 45 | Le repli : **moonlight key** local, un facteur de couleur `MOON` (3,5 ; 4 ; 5,7) × `U.night` sur les matières des villages en 3D seulement. `scene/sky.ts` ne change pas, ni les autres nuits de la ligne. Le `spill` de 15 m est retiré |
| 46 | `BOUNCE` à 0,01. Vérifié : seul `createBuilt` s'en sert, donc les seuls modèles des villages en 3D |
| 47, 51 | **Baked ambient occlusion** : 96 rayons par sommet (`ombre.mjs`), attribut `_AO` du GLB ; elle retient le jour et la lune, jamais les lampes. Au sol, le genre `shade`, qui ne reçoit ni neige ni lune |
| 48 | **Triplanar detail mapping** d'une texture de moellons faite par le code, sur ce qui est droit et couleur de pierre, moitié moins la nuit. `tint` baissé. Sans cavity map : ce relief et le contraste des tuiles ont suffi |
| 49 | `tuiles.mjs` avec un contraste de 1,3 à 2 ; commandes dans `SOURCES.md` |
| Ombre trop grise de jour | **Diffuse interreflection** : la terre renvoie sa couleur sur les murs (`EARTHLIGHT`), pour les villages seulement ; `sky.ts` intact (choix de l'agent) |

Couleurs moyennes. « Tour 5 » et « Tour 6 » : le même rectangle ; photo : la même surface. Les cibles du tour 5 étaient lues dans d'autres rectangles.

| Zone | Photo | Tour 5 | Tour 6 |
|---|---|---|---|
| Jour, mur de l'auberge au soleil | `#e0af6d` | `#f6c688` | `#e6b174` |
| Jour, mur de l'auberge à l'ombre : recul | `#9f764c` | `#876737` | `#765428` |
| Jour, toit de l'auberge | `#c6804c` | `#da8543` | `#ca885b` |
| Jour, toit de la maison de droite | `#bf7a48` | `#de7a3f` | `#be7841` |
| Jour, mur du cabanon à l'ombre | `#8d6942` | `#846d4f` | `#9c7a48` |
| Jour, sol sous le séchoir | `#2f1d0b` | `#e7b581` | `#876139` |
| Nuit, cour | `#836b62` | `#4c3112` | `#7e6c67` |
| Nuit, mur de l'auberge | `#8d674b` | `#80500c` | `#745f55` |
| Nuit, toit de l'auberge | `#4a312c` | `#542702` | `#55372f` |
| Nuit, blé | `#4d3c35` | `#2e1c0a` | `#58423b` |
| Nuit, lavande | `#1f2150` | `#100317` | `#241146` |

| N° | Cause, lue dans le moteur | Correction | Où |
|---|---|---|---|
| 45 | Sous −9°, la lumière d'ambiance vaut 0,5 et la lune 0,35 : trois à cinq fois trop peu. Puis le `NeutralToneMapping` retire à chaque pixel son canal le plus faible (talon de la courbe) : le bleu des tons sombres tombe à 0, tout vire au brun | **Moonlight key et hemisphere fill** : ambiance × 2,2 et lune × 5 selon `U.night`, couleur de la lune de `#6d6bb0` à `#9aa4d8`. Calculé pour la cour : `#76604c` (photo `#76625c`). Ni le zénith, ni l'horizon, ni la brume ne changent : le ciel reste. Retirer le `spill` de 15 m en [1 ; 4], qui dore la cour (rend 124 triangles). S'il manque encore du bleu sur la lavande : **toe compensation** dans `aerialPerspective`, que le ciel n'emploie pas | `scene/sky.ts`, `SKY` et `setSun` ; `scene/materials.ts` |
| 46 | `BOUNCE` ajoute `#ffb347` à toute la surface des modèles, sans distance : sur un mur, 1,7 fois le rouge de l'ambiance et presque aucun bleu | **Emissive falloff** seule : `BOUNCE` de 0,05 à 0,01, une fois le n° 45 posé. Cibles : pilier du séchoir `#694833`, toit de l'auberge `#4b312c` | `scene/materials.ts`, `createBuilt` |
| 47 | La lumière d'ambiance entre partout : rien ne dit qu'un point est sous un toit | **Baked ambient occlusion** : 64 rayons par sommet, un attribut de plus dans le GLB, lu par `aoNode` ; `decorSwatch` doit porter le même attribut. Pour le sol : genre `shade`, une nappe `#5a4632` à 75 % sous le toit du séchoir, 6 × 3 m, feuille `earth` | `batiment.mjs`, `createBuilt().model`, `build/dressing.ts` |
| 48 | Une texture de 1 024 px pour toute l'auberge : 36 texels par mètre du modèle, 81 pour la maison. La normal map ne marque rien quand le soleil est de face | **Triplanar detail mapping** : une texture de moellons de 512 px faite par le code, comme `sprigTexture` (cellules de Voronoï de 0,2 à 0,4 m, joints creux), qui multiplie la couleur de ±30 % et incline la normale, sur ce qui est vertical et couleur de pierre. **Cavity map** tirée de la normal map pour les joints. Baisser aussi `tint` : auberge × 0,85, cabanon et séchoir × 0,65, trop clairs au soleil | `scene/materials.ts`, `createBuilt().model` ; `build/styles.ts` |
| 49 | `tint` teinte murs et toit ensemble : le gain qui éclaircit la pierre pousse les tuiles vers l'orange | **Recuisson de la couleur** des tuiles avant `batiment.mjs`, avec `tuiles.mjs`, qui existe. Moyennes à demander, gains mesurés à l'écran : auberge 126,87,60 ; maison 160,110,71 ; séchoir 152,109,66 ; cône du moulin : viser `#713a27` à l'écran. Y ajouter un **contrast stretch** × 1,6 autour de la moyenne | `explorations/e6-atelier/tuiles.mjs` |

Les réglages du tour 6 touchent les nuits de tous les villages en 3D, pas celles de la ligne. La couture au bord du terrain du village est le prix du repli.

De jour, l'ombre du jeu est plus grise : côté du cabanon `#846d4f`, photo `#9b6e3f`. Hemisphere fill, couleur du sol de `#8a7657` vers `#a8783f` (`scene/sky.ts`), commune à toute la ligne : non faite, remplacée par le renvoi local du tour 6.

Déjà proches, à ne pas retoucher : couleur des vitres la nuit, blé et lavande de jour, lampes basses du muret et du chemin.

### Ce que le fond montre sur la photo

Repère de comparaison seulement : OshOEz garde le vrai paysage du nouveau lieu (2026-12-29), rien n'y est à modeler.

Angles pris au cadrage du plan : à droite (+) ou à gauche (−) de l'axe de la vue, et au-dessus (+) ou au-dessous (−) de l'horizon du jeu.

| Plan, du plus loin au plus proche | Où | Hauteur |
|---|---|---|
| Chaîne de collines bleues continue, deux ou trois crêtes l'une derrière l'autre | toute la largeur | crêtes à +4,4° à gauche, +5,7° au milieu et à droite |
| Vallée large, bois sombres et champs clairs en taches ; la nuit, quelques groupes de points orange | toute la largeur, plus profonde à gauche | de +3° à −3° |
| Falaise calcaire claire au bord d'un plateau de blé, bois à son pied | de −28° à −17° | dessus à +0,3°, pied à −2,4° |
| Plateau de blé et de lavande qui finit net sur le vide | de −17° à +35° | bord vers +0,5° |
| Colline boisée sombre | à droite, au-delà de +25° | +1° |

Aucune maison à moins de quelques kilomètres. La pente gauche du village descend vers la vallée : le terrain plat actuel s'y arrête à l'horizon.

## Les places

`referentiel/lignes/lyon-valensole/decor.json` fait foi, en mètres du village, `[droite, devant]`. Les numéros `P1` à `P16` cités dans le tableau des éléments sont ceux du premier habillage, remplacé au tour 4.

| Pièce | Place | Angle | Échelle : largeur, hauteur, profondeur |
|---|---|---|---|
| Auberge | [−5,8 ; −6,6] | −27° | 1,46 ; 1,24 ; 1,36 |
| Moulin | [8 ; −13,9], pied à 1,5 m | 1° | 0,99 |
| Cabanon | [−14,3 ; 11,4] | −16° | 0,78 ; 0,83 ; 0,7 |
| Maison de droite | [14,3 ; −9,4] | 36° | 1,1 ; 1,27 ; 1,2 |
| Séchoir | [8,5 ; 13,9] | 19° | 1,1 ; 0,72 ; 0,82 |

Terrain du village : altitude 573,1 m, contour [−44 ; 45], [30 ; 45], [62 ; 0], [92 ; −60], [92 ; −140], [−105 ; −140], [−105 ; −60].

| Ajouté ou prolongé, sans relevé sur la photo (choix de l'agent) | Où |
|---|---|
| Lavande et blé prolongés hors du cadre et sous le premier plan | jusqu'à 39 m devant, 42 m à gauche |
| Champs lointains `BTH`, `LAV`, `JAC` | derrière les bâtiments, jusqu'à 140 m |
| Cour prolongée derrière l'auberge et le moulin | jusqu'à 33 m derrière |
| Buissons sombres de la pente gauche | autour de [−50 ; −20] |
| Buissons à droite du séchoir | autour de [19 ; 5] |

### Est-ce que cela tient dans le budget ?

**État au tour 6** : oui, de peu. `outils/budget-plateau.mjs`, 2,4 millions de vues autour du village : 449 069 triangles au plus pour 450 000, jamais plus de 135 appels pour 150. Ailleurs sur le plateau : 438 163 et 143.
Habillage : 54 460 triangles tout près. Il reste 931 triangles.

**Ce que demandait le tour 5** : il restait 1 720 triangles.

| | Triangles |
|---|---|
| Rendu par le massif du milieu (n° 7) et le `spill` de 15 m | −650 |
| Lumière et matière (n° 45, 46, 48, 49, 52, 55), lampes (n° 26, 28, 44), oliviers et haie (n° 9, 10) | 0 |
| Ombres au sol (n° 47, 51), appliques (n° 43), claies et poutres (n° 17, 50) | +840 |
| Herbes sèches (n° 40) | +600 |
| Total | +790, soit 449 070 environ |

Le contrefort et la jardinière (n° 23, 53 : 280) ne passent qu'en rendant ailleurs : les pierres de la terrasse du moulin en coûtent 1 310, presque toutes cachées par le massif ; une fois le n° 48 fait, un mur
plein avec cette matière suffit. Aucun appel de dessin en plus : tout entre dans les feuilles existantes. Comptes par élément lus dans `dress`, ajouts estimés ; à mesurer avec `outils/budget-plateau.mjs`.

**État au tour 4 :**

**Oui, de peu.** Mesuré au tour 4 par `outils/budget-plateau.mjs` : vue la plus lourde autour du village, 448 280 triangles pour 450 000, jamais plus de 135 appels pour 150, sur 2,4 millions de vues (grille de 10 m, tous les 5°, à 3 et 8 m). Ailleurs sur le plateau : 438 163 et 143.

Pour tenir : une feuille `fine` de plus dans l'habillage, dessinée à moins de 90 m (`NEAR`). Elle porte une carte de lavande sur deux, deux épis de blé sur trois, les pierres éparses et les fleurs claires des massifs.
Habillage : 53 554 triangles tout près, en 5 feuilles ; 39 756 au-delà de 90 m ; 18 499 au-delà de 200 m, plus les ombres de ce qui est haut (13 288) à moins de 100 m. Un village de plus sur la même ligne ne coûte rien ici : il est à 5 km au moins.

## Ce qui jure, sans être un manque

| | Constat, au tour 4 | Correction |
|---|---|---|
| Couleur | Les vrais champs de lavande, au-delà du terrain du village, sont d'un violet vif à côté des siens | Commune à la ligne : question pour OshOEz |
| Couleur | Au tour 6 : mur de l'auberge à l'ombre trop sombre, `#765428`, photo `#9f764c` ; moulin au soleil encore clair, `#ecaf67`, photo `#d7a260` | À régler par `EARTHLIGHT` et `tint` |
| Nuit | Terrain du village éclairé par la lune, plateau autour presque noir : couture nette | Un fondu du même facteur sur les matières du plateau, autour du village ; pas fait |
| Matière | Rangs réguliers de blocs égaux sur le moulin ; adoucis par les moellons du n° 48, encore lisibles de près | Aucune |
| Échelle | Pierres du muret et de l'aile du cabanon deux fois trop grosses : 0,3 à 0,6 m, photo 0,1 à 0,4 | `annex` : assises de 0,2 m au lieu de 0,4, ou un mur plein avec la matière du n° 48 ; le muret reste, son budget doublerait |
| Heure | La lumière la plus proche de la photo est celle de 7 h UTC en été (`soleil@7`) | Aucune |
| Nuit | Ciel violet uni, sans lune | OshOEz : on n'y touche pas |
| Arrière | Terrasse du moulin et mur arrière de l'auberge nus, terre vide | Aucune : la photo ne les montre pas, et le budget est plein |
| Neige | Le blé et les toits blanchissent ; la lavande et les ailes gardent leur couleur | Aucune |

## Plus tard, par Meshy

Trente crédits par pièce, d'après `SKILL.md`. Images à générer à partir de la photo, un objet par image. Aucun de ces éléments n'attend Meshy : chacun a une version simple au-dessus.

| N° | Élément | Image à fournir ou à générer | Crédits estimés | Autres villages qui s'en serviraient |
|---|---|---|---|---|
| 21 | Maison de droite, avec auvent, fenêtre à volets et cheminée | la maison seule, vue de trois quarts | 30 | ceux de Provence |
| 16 | Charrette de bois | la charrette seule, vue de trois quarts | 30 | la plupart des villages de campagne |
| 22, 25 | Auberge à volets ouverts et petites fenêtres | la pièce 01 refaite, avec ses fenêtres | 30 | aucun |
| 4, 5 | Trois modules de muret, à répéter | un tronçon droit, un courbe, un bout | 90 | tous ceux à pierres sèches |
| 11 | Amandier en fleurs | un arbre seul | 30 | aucun connu |
| 13, 34, 39 | Vigne, porte du moulin, brin de lavande | un objet par image | 90 | à voir |

## Les tours

| Tour | Manques d'effet fort | Faits | Triangles et appels de dessin |
|---|---|---|---|
| 1, 2026-12-28 | 15 forts, 15 moyens, 6 faibles | 3 faits, 3 écartés, sur 42 lignes | habillage actuel : environ 2 800 triangles et 6 appels, ombres comprises ; à ajouter, estimé : 26 500 et 5 |
| 2, 2026-12-28 | 3 forts, tous partiels (n° 8, 18, 30) ; 2 moyens (21, 39) ; 2 faibles (37, 40) ; aucun absent hors écartés | 32 présents, 7 partiels, 3 écartés, sur 42 lignes ; quatre présents ont un défaut de pose ou de lumière (n° 4, 9, 19, 29) | habillage : 47 297 triangles, ombres comprises, et 5 appels ; vue la plus lourde près du village : 448 859 et 138 |
| 3, 2026-12-28, vu par qui l'a construit | 0 fort ; partiels : n° 21, 37, 39 | 36 présents, 3 partiels, 3 écartés, sur 42 lignes | habillage : 36 456 triangles, ombres comprises, et 5 appels ; vue la plus lourde à moins de 420 m : 444 913 triangles, jamais plus de 135 appels (2,4 millions de vues) |
| 4, 2026-12-29, d'après le plan, vu par qui l'a construit | 0 fort hors de l'arrière-plan ; partiels : n° 38, 39 | 37 présents, 2 partiels, 3 écartés, sur 42 lignes ; coins des bâtiments à 5 px de la photo (médiane) | habillage : 53 554 triangles tout près, 39 756 au-delà de 90 m, sans les ombres ; vue la plus lourde : 448 280, jamais plus de 135 appels |
| 5, 2026-12-29, vu par un agent qui ne l'a pas construit | 8 forts (n° 17, 24, 26, 43, 45, 46, 47, 48), dont un attend le déplacement (24) ; 11 moyens (7, 9, 10, 28, 40, 44, 49, 50, 51, 52, 55) ; 5 faibles (16, 23, 34, 53, 54) | 13 lignes ajoutées, 9 lignes « fait » rouvertes, sur 55 lignes ; aucun bâtiment à déplacer | à ajouter, estimé : +790 triangles une fois le massif allégé, 0 appel |
| 6, 2026-12-29, lumière et matières, vu par qui l'a construit | 1 fort (24, attend le déplacement) ; moyens : 9, 10, 52, 55 ; faibles : 16, 23, 53, 54 | 14 lignes faites sur 55 ; aucun bâtiment, champ ni chemin déplacé | habillage : 54 460 triangles tout près ; vue la plus lourde : 449 069, jamais plus de 135 appels |
