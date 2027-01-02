# La Cour du Nougat (03-montelimar) : fiche d'habillage

Ce que montre la photo, ce que montre le jeu, et le sort de chaque écart. Tenue par le skill `creer-village`. **Posé dans le jeu le 2026-12-29, en neuf tours** ; ce que le jeu dessine est dans `decor.json`. Sauf mention contraire, les sorts sont des choix de l'agent.

- **Ligne et lieu** : halte de `lyon-valensole`, coteau de Malataverne (837 820 ; 6 376 780), km 148,1, voie courbée jusqu'au village, façade 285° ; **choix de l'agent**, d'après [lieux.md](lieux.md)
- **Bâtiments** (pièce, modèle, crédits) : les quatre pièces refaites d'après la photo ; `village-montelimar-{auberge,tour,maison,four}.glb`, vus sur leurs quatre côtés. 136 crédits dépensés
- **Dernière comparaison** : 2026-12-29, à l'œil, `--place=3,47.8,10.1,3.5,9.3,25 --ciel soleil@16 --ciel nuit`, par qui l'a construit. Le sixième nombre, l'angle de l'objectif, redonne le cadre exact de la photo
- **Plan plat** : `referentiel/villages/montelimar.json`, pour les autres haltes de la région, facteur 1 (porte de maison : 1,77 m). Les terrasses sont de plain-pied, leurs murs deviennent des bordures ; les champs lointains ne suivent pas. Un plancher de bois élargit la dalle de la tour, dans le plan comme à Montélimar : elle était plus étroite que le repère jaune (choix de l'agent)

## Les pièces

Ouvertes de jour, en pleine taille. Aucune n'est coupée : murs entiers, pieds plats.

| Pièce | Face à la photo | Image retenue | Crédits |
|---|---|---|---|
| 01 Auberge des Amandes | trois arches seulement ; il manque l'aile basse de gauche à cheminée et volets verts, et le long mur à fenêtre de droite : la moitié de la longueur | refaite, `auberge-opaque.png` | 4 + 30 |
| 02 Tour du Pigeonnier | les mêmes ouvertures, mais trapue (2,7 fois plus haute que large, sans le toit, contre 3,6 environ) et plus pâle | refaite, `tour-opaque.png` | 4 + 30 |
| 03 Maison du Mélange | mêmes baies, mais enduit abricot ; toute en pierre crème sur la photo | refaite, `maison-opaque.png` | 4 + 30 |
| 04 Atelier de nougat | dôme trop bas, cheminée massive sans jours, auvent de tuiles sur poteaux absent | refaite, auvent compris, `four-opaque.png` | 4 + 30 |
| **Total** | | | **136** |

Les images sont refaites avec `image_to_image`, modèle `nano-banana-3`, depuis la photo recadrée (`*-cadrage.png`), une fois chacune. L'enduit abricot est écrit dans la fiche PDF ; la photo montre de la pierre, et la photo gagne.

### Les modèles

| Modèle | Largeur × hauteur × profondeur | Triangles (limite) | Poids | Porte |
|---|---|---|---|---|
| `village-montelimar-auberge.glb` | 22,52 × 4,60 × 7,14 m | 8 000 (8 000) | 590 Ko | 1,8 m, sous l'arche de droite |
| `village-montelimar-tour.glb` | 3,29 × 12,00 × 4,25 m, plateforme comprise | 4 000 (4 000) | 461 Ko | aucune, comme sur la photo ; ouverture cintrée de 1,1 m sur la plateforme |
| `village-montelimar-maison.glb` | 6,02 × 3,70 × 5,49 m | 2 000 (2 000) | 594 Ko | 1,8 m |
| `village-montelimar-four.glb` | 6,85 × 3,70 × 4,79 m, auvent compris | 2 998 (3 000) | 668 Ko | 1,9 m |

Toutes les façades regardent +Z. Aucun trou vu.

- **Auberge** : façade à z 3,1, aile de gauche à z 3,4. Arches de 2,6 m de haut, centrées à x −3,6, −0,5 et 3 ; mur du fond du porche à z 0,1 ; porte à x 4. Fenêtre de l'aile à x −9, y 2,1 ; petite fenêtre à x 8,1, y 2,6 ; cheminée à x −6,5. Deux volets sur le pignon gauche. Dos et pignon droit nus.
- **Tour** : hauteur réglée sur la photo, où elle fait 2,5 fois celle de l'auberge ; ouverture de y 9,1 à 10,2, plateforme à y 9,1, elle avance jusqu'à z 2,1. Une fenêtre sous la plateforme (y 6,2), deux sur le côté gauche. Dos nu.
- **Maison** : porte à x 1, volet fermé à x −1,2, façade à z 2,5. Pignons et dos nus.
- **Four** : porte à x 0,9, z 1,8, sous l'arc à z 2,3 ; niche et tablette sur le côté droit ; dôme derrière, à droite ; cheminée à x 1,9, z −0,8, ouverte au sommet. Auvent à gauche, de x −3,4 à −0,6, sur quatre poteaux, vide dessous (1,75 m sous la poutre).

Meshy a rendu les tuiles trop rouges ou trop brunes. `tuiles.mjs` a ramené leur couleur moyenne à celle de la photo sur les bruts, sans toucher la pierre, les portes ni les briques.

### Ce qui s'écarte encore de la photo

| Modèle | Écart | Effet | Correction proposée |
|---|---|---|---|
| Auberge | bout droit fermé par un mur ; sur la photo, la tour et un second toit le cachent | faible | la tour contre ce bout, le n° 5 derrière |
| Auberge | porche long d'une seule salle ; sur la photo, un mur sépare la troisième arche de la porte | faible | aucune |
| Maison | pignon presque aussi long que la façade : mesuré, la photo aussi (5,7 et 5,3 m) | aucun | aucune |
| Maison | creux entre les tuiles presque noirs | faible | aucune ; à revoir dans le jeu |
| Four | cheminée ouverte au sommet ; dalle pleine percée de jours sur la photo | faible | la flamme du n° 45 la bouche |
| Four | auvent à deux pentes ; la photo n'en montre qu'une | faible | cache l'autre pente au regard de la photo |
| Four | trois rangs de tuiles débordent sur le dôme, au dos | faible | invisible du cadrage |
| Tous | volets plus sombres que le vert olive de la photo | faible | la pierre est dorée par `tint` et `rubble` (tour 3) ; les volets restent |

## Le lieu

**Retenu, choix de l'agent : le coteau de Malataverne**, (837 820 ; 6 376 780) en Lambert-93, km 148,1 de `lyon-valensole`, façade 285°, regard 105°. La halte de Montélimar avance de 10,2 km, Loriol passe à 123,8 et Valence à 99,1. Mesuré dans [lieux.md](lieux.md) : lavande et pré
dans 45 m, bois qui monte de 16 m à gauche, vallon 82 m plus bas à droite, colline bâtie à 4 km. L'Architecte n'a pas relu les carreaux. La lumière concorde : la photo est éclairée de la droite et de derrière l'appareil, soit le sud-ouest avec ce regard, un soleil de fin de journée.

**Ce que la photo exige et que ce lieu n'a pas**, à modeler puisque la photo gagne :

- **un replat** : la cour ne perd que 0,4 m sur 14 m, et la rangée de cyprès est de niveau sur 46 m ; le terrain, lui, a 7,4 m de dénivelé dans 45 m. À aplanir : de x −25 à 25, de 25 m devant à 50 m derrière ;
- **un talus sous l'appareil photo** : l'œil est à 10,1 m au-dessus de la cour, à 48 m devant, dans la lavande. Hauteur du terrain à cet endroit à vérifier ; voir « Le relief » ;
- **une garrigue claire** à gauche, au lieu du bois fermé ; murets, cyprès, parcelles de lavande sur la pente ;
- **un village perché plus bas dans l'image** : sur la photo, son clocher est 0,7° au-dessus de l'horizon, de 16,6° à 19,7° à droite de l'axe. La vraie colline (+148 m à 4 km) monterait à 2° ; à reculer vers 11 km, ou à garder plus haute. Sa direction est à vérifier ;
- **aucune maison voisine** : trois bâtiments sont dans le champ, le premier à 121 m, à retirer ;
- **la voie** : à 1 058 m, la ligne est à courber.

### Ce que la photo exige

1. **Un coteau sec à gauche**, qui monte vers la gauche, semé de chênes verts et d'oliviers espacés, l'herbe rase et la pierre visibles entre eux.
2. **Un replat pour le village**, puis une pente qui descend derrière lui et à droite des cyprès.
3. **Une large vallée vallonnée à droite**, bien plus bas : champs blonds, lavandes, bosquets.
4. **Des collines rondes au fond**, deux plans au moins ; à droite un **village perché**, à gauche une longue colline à barre de roche claire.
5. **Ni eau, ni ville, ni route, ni chemin** : aucun accès ne se voit. L'horizon est au-dessus de tous les toits, au ras du haut de l'ouverture de la tour.
6. **La lumière du soir**, venue de la droite : pignon de la maison, dôme et flanc droit de la tour dorés ; façade de la maison et pignon de l'aile gauche dans l'ombre.

## L'organisation

**Ce que la photo montre**

- Le vide central commande : une cour dallée en éventail, ouverte vers l'avant gauche, que quatre bâtiments bordent au fond et à droite.
- L'auberge ferme le fond, longue et basse ; la tour, à son bout droit, est la seule à couper l'horizon.
- Une ligne de façades descend de la tour vers nous : tour, maison, four, chacun plus près et plus à droite.
- À gauche rien ne ferme : la garrigue et le coteau. Devant, un muret bas en arc. À droite, la rangée de cyprès file vers le fond.

**Les liaisons**

- le muret de la cour part de l'angle de l'aile, longe la plate-bande, passe sous les deux arbustes et finit aux marches ;
- les marches descendent de la cour à la terrasse du four, entre ce muret et un bloc de pierre ; le mur de soutènement part de ce bloc et passe sous l'auvent ;
- le muret de la terrasse part du pied des marches, tourne devant le four et finit au grand arbuste à droite du dôme ;
- la tour touche presque l'angle avant droit de l'auberge ; la maison cache son pied ; le petit toit du n° 5 est derrière elle, à droite ;
- le four cache le mur de soutènement ; un arbuste remplit le vide entre la maison et le four ;
- de gauche à droite sur la pente : lavande, bordure de pierres plates, cyprès, muret haut.

**Ce que la photo cache, et qui est supposé** : le pied de la tour et du bâtiment du n° 5, l'arrière de tout, ce qui est entre la maison et les cyprès, le bas du muret derrière les fleurs floues, l'accès au village, le sol sous l'appareil photo.

## Le plan

- **Relevé** : `docs/villages/releves/03-montelimar.json`. Depuis `explorations/e6-atelier` :
  `node plan.mjs ../../docs/villages/releves/03-montelimar.json ../../fabrique/bruts/plans/03-montelimar`
- **Erreur** : repères 6,6 px ; contrôles 9,6 px, médiane 5,2. Un seul point dépasse 15 px : le pied droit du dôme (25), bien lu, le dôme de la photo est plus gros que celui du modèle.
- **Objectif de la photo, pas celui du jeu** : le relevé porte `"fov": 25`, choix de l'Architecte. Par l'objectif du jeu (41,8°), les repères restent à 10 px, l'horizon tombe 127 px trop bas et l'auberge fait 17 m de profondeur. À 30, il faut choisir entre l'horizon (54 px d'écart) et
  les repères (8,1 px) ; à 25, les deux tiennent ; à 20, la tour et le four s'éloignent l'un de l'autre de 6 m de plus.
- **Cadrage de la photo** (`--place`) : `3,47.8,10.1,3.5,9.3`. La vue du jeu prise là contient la photo **en son centre**, sur 58 % de la largeur : 742 × 417 px dans une capture `bureau` de 1 280 × 800.
- **Horizon** : lu à 112 px, entre le bout de la plaine (122) et la crête des montagnes (85 à 100), et tenu (`horizon_sure`). Laissé libre, il revient à 130.
- **`[0 ; 0]`** est au milieu de la cour. Tailles en largeur × hauteur × profondeur, en mètres. « Sol » : au-dessus de la cour.

| Bâtiment | Place [droite ; devant] | Sol (`up`) | Angle | Taille du modèle | Taille sur la photo | Hauteur du plan | Hauteur à donner | Écart retenu, et pourquoi |
|---|---|---|---|---|---|---|---|---|
| auberge (`auberge`) | [−5 ; −11,3] | 0 | 36° | 22,5 × 4,6 × 7,1 | 21,9 × 4,6 × 10,5 | 5,2 | 4,6 (`scale` [0,97 ; 1 ; 1,25]) | même longueur et même hauteur que le modèle ; la profondeur de la photo gonfle l'échelle moyenne de l'outil. Place avec cette échelle : [−4,7 ; −10,7], angle avant gauche inchangé |
| tour (`tour`) | [8,6 ; −14,7] | −0,4 | 41° | 3,3 × 12 × 4,2 | 3,4 × 12,5 × 4,3 | 12,3 | **12,4** (`scale` [1 ; 1,035 ; 1]) | pied caché. Avancée sur sa ligne de vue pour ne pas toucher l'auberge : [8,4 ; −12,3] ; l'image ne bouge pas de plus de 4 px |
| maison (`maison`) | [7,9 ; 0,6] | 0 | −50° | 6 × 3,7 × 5,5 | 5,3 × 3,6 × 5,7 | 3,6 | 3,6 (`scale` 0,96) | pignon aussi long que la façade, comme le modèle : ne pas le raccourcir ; porte de 1,73 m |
| four (`four`) | [10,4 ; 10,7] | −0,5 | −52° | 6,8 × 3,7 × 4,8 | 6,3 × 3,9 × 5,7 | 3,9 | 3,7 (`scale` 1) | 4 % plus petit que sur la photo, pour une porte de 1,9 m au lieu de 2 ; dôme plus gros sur la photo |
| maison-arriere (`maison`) | [12,1 ; −16,1] | −0,4 | 26° | 6 × 3,7 × 5,5 | 5,3 × 2,6 × 5,5 | 3,2 | 3,2 (`scale` 0,86) | n° 5, le toit bas de droite ; pied caché : distance peu sûre. Le tourner de 180° (−154°) pour montrer un mur nu |

### La hauteur de la tour : tranchée

**12,4 m, du sol à la pointe.** L'horizon passe à la hauteur de l'œil, 10,1 m au-dessus de la cour, et il coupe la tour au ras du haut de son ouverture ; il ne reste que 1,9 m au-dessus. Ce résultat ne dépend presque pas de la distance de la tour : de 57 à 64 m de l'appareil, il va de 12,3 à 12,5 m.
Seule la hauteur de l'œil compte ; elle vient des trois autres bâtiments et reste entre 10,1 et 10,3 m pour les quatre objectifs essayés, horizon tenu. L'horizon, lu à 10 px près, vaut 0,3 m sur la tour.

L'ouverture fait 1,1 × 0,8 m, 9,3 m au-dessus du pied, avec sa dalle à trois consoles : c'est un trou d'envol, **pas une porte**, et la règle de 1,6 à 1,9 m ne s'y applique pas. À 1,45 fois, comme la fiche l'envisageait, la tour ferait 17 m et l'ouverture passerait 2,5 m au-dessus de l'horizon : ce n'est plus la photo.

### Ce qui ne passe pas

Propositions de l'Architecte, choix de l'agent ; les chiffres du plan ne sont pas changés.

| Constat | Arrangement proposé |
|---|---|
| **Hors du cercle de 17 m** : les bâtiments vont à 23 m, les cyprès à 47 | Pas de `shrink` : 0,72 donnerait des portes de 1,3 m. Village en étages : le cercle n'a pas de sens ici |
| **La tour traverse l'auberge de 0,5 m, et le n° 5 de 0,3 m** : son pied est caché, l'outil l'a reculée pour garder la taille du modèle | L'avancer de 2,4 m sur sa ligne de vue, voir le tableau : 0,7 m avec l'auberge, 0,9 m avec le n° 5 |
| **Auberge** : 10,5 m de profondeur sur la photo, 7,1 pour le modèle | 1,25 en profondeur seulement : ses deux volets de pignon s'élargissent d'autant ; à 1,5 ils seraient déformés |
| **Portes** : auberge 2 m à l'échelle de l'outil (1,12), four 2 m | Les ramener à 1 : 1,8 et 1,9 m. Maison 1,73 m ; n° 5, porte de 1,55 m tournée vers l'arrière |
| **Le n° 5, c'est deux toits** : un bas à droite, parallèle à l'image, et un plus haut derrière la tour, dont la rive droite descend 11 m de suite : aucune boîte ne fait cela | Le bas : `maison`. Le haut : un toit de tuiles de 4,4 m de haut, contour supposé dans le bloc JSON ; à faire par une seconde `maison` à l'échelle 1,15, l'`annex` du jeu ne prenant pas de contour. On n'en voit que 55 px à gauche de la tour et 60 à droite |
| **La cour penche** : 0,4 m plus bas au pied de l'auberge à droite, et le plancher des arcades reste de niveau | Le modèle n'a qu'un pied plat : prolonger son mur de 0,5 m sous le sol, à droite, en `wall` |
| **`land` n'a qu'une altitude** ; cour, terrasse et garrigue en ont trois | Même besoin que pour la Durance ; ou `terrace` de 0,9 m sous la cour et de 0,4 m sous le four, sur un sol à −0,9 |
| **Décision écrite** : `sites.json` place à Montélimar une auberge et des maisons sous le tube ; la photo a cinq bâtiments et aucun engin | La photo gagne. Le bas de l'engin se cache derrière l'auberge, vers [−2 ; −30] ; à trancher à l'étape du lieu |

Aucun modèle n'est en miroir de la photo.

**Corrigé dans l'inventaire** : deux marches de 0,2 m et non trois (n° 12) ; la lavande de droite est devant la bordure de pierres, pas entre deux murets (n° 14, 27) ; les cyprès ont tous 4,6 à 5,8 m : seule la perspective les fait grandir (n° 26) ; la « pente de droite » est de niveau jusqu'aux cyprès.

## Le relief

À modeler avant toute place. Hauteurs en mètres au-dessus de la cour (0) ; axes [droite ; devant]. Les contours sont dans le bloc JSON, genre `level`.

**D'où viennent les hauteurs** : les marches comptées ; la hauteur vue des murs, en pixels, à la distance du plan ; la ligne de niveau que donnent les rives, les arches et le plancher de l'auberge. Au loin, la taille des arbres, supposés de 4 à 6 m : la distance vaut du simple au double.

| Étage | Hauteur | Comment | Sûr ? |
|---|---|---|---|
| Plancher des arcades | 0,1 | de niveau d'un bout à l'autre, comme les trois arches et la rive | mesuré |
| Cour, devant l'aile, la maison et les marches (7) | **0** | niveau de référence | — |
| Cour, au pied du mur de droite de l'auberge et de la tour | **−0,4** | le pied du mur descend sous le plancher : 0 à la première arche, −0,1 à la deuxième, −0,3 à la troisième, −0,4 après | mesuré, à 0,15 près ; au pied de la tour, supposé |
| Plate-bande de l'aile (13) | 0,25 | muret de 0,45 m | mesuré, à 0,1 près |
| Terrasse du four (8) | **−0,5** | deux marches de 0,19 à 0,25 m, la plus haute de niveau avec la cour | mesuré, à 0,15 près |
| Garrigue au pied du muret de la cour | −0,5 à −0,65 | muret de 0,45 à 0,65 m | mesuré |
| Garrigue au pied de la terrasse | **−0,9** | muret de 0,4 à 0,45 m | mesuré, à 0,1 près |
| Garrigue plus près de nous, jusqu'à 20 m devant | −0,9 | aucun repère | supposé |
| Rangée de cyprès | 0 | hauteur presque égale des neuf arbres si le sol est plat : 4,6 à 5,8 m | supposé, à 1 près |

- **Murs** : soutènement de la cour, 0,85 m du côté du four, dont 0,35 dépasse la cour ; il est rempli de terre et d'herbe derrière. Bloc de tête des marches : 0,65 m. Le muret du fond, derrière les cyprès, a 0,65 à 0,9 m ; la bordure devant eux, 0,2 m.
- **Talus de l'appareil photo** (supposé) : l'image s'arrête à 20 m devant, tout ce qui est plus près est libre. Un talus de lavande qui monte de −0,9 à [3 ; 24] jusqu'à 8,5 à [3 ; 47], 22° de pente, reste sous le bord de l'image ; ses touffes de tête donnent les n° 28 et 29.
  Sans talus, le même cadrage se prend en l'air et le premier plan manque.
- **Derrière l'auberge** (supposé) : presque plat sur 60 à 100 m, puis il descend : −3 à 160 m de l'appareil, −10 à −15 vers 250 à 300 m, là où sont les parcelles de lavande.
- **Coteau de gauche** (supposé) : au bord gauche de l'image, 21° à gauche de l'axe, le sol passe par +1 à +4 à 165 m et finit sur une crête à +9 ou +10, à 180 à 270 m. La crête baisse vers la droite : +8 à 18°, +5 à 16°, puis elle passe sous l'horizon à 14°. 4 à 5 % de pente en moyenne.
- **À droite des cyprès** (supposé) : le sol plonge dès le muret du fond, −12 à 150 m, −30 vers 350 m, puis des champs en creux et en bosses. 10 à 15 % de pente.

**Le lointain**, en degrés, à droite (+) ou à gauche (−) de l'axe de la vue ; hauteur au-dessus de l'horizon :

| Quoi | Direction | Hauteur |
|---|---|---|
| Montagnes bleues à falaises roses | −19° à −12° | 0,7° |
| Longue colline boisée, sa barre claire de −7,7° à −6,2° | −13° à −1° | 0,8° |
| Collines bleues derrière la tour, puis à droite | −2° à 21° | 0,3 à 0,8° |
| Village perché : maisons, puis clocher à 18,2° | 16,6° à 19,7° | 0,4°, puis 0,7° |
| Champs blonds, bosquets, deux bandes de lavande | 8° à 21° | 2° à 11° sous l'horizon |

## Les matières

Couleurs lues sur la photo de jour ; elles contiennent sa lumière, un soleil bas venu de la droite. Tailles tirées du plan, à 20 % près. La fiche PDF donne de son côté : calcaire crème `#D8C29D`, ocre d'enduit `#C79F72`, tuile cuite `#A5593A`, vert cyprès `#414F38`, lavande grisée `#837498`.

| Surface | Moyenne, sombre, claire | De quoi elle est faite | Ce que le modèle montre d'autre |
|---|---|---|---|
| Auberge, murs | soleil `#edc796`, `#ba894e`, `#f9deb4` ; ombre `#a0846d`, `#80624a`, `#c2aa96` ; pignon `#8b715f`, `#6b4d35`, `#a28a79` | moellons irréguliers de 0,15 à 0,5 m, joints à fleur, ocre pâle ; chaîne d'angle en blocs de 0,4 à 0,6 m ; arcs d'une rangée de claveaux lisses de 0,4 m | pierre plus tachée d'ocre, joints plus creux |
| Auberge, toits | grand `#894d36`, `#562f24`, `#e3a27a` ; aile `#c37856`, `#5b3424`, `#eca57c` | tuiles canal en rangs de 0,25 à 0,3 m ; le grand toit a des rangs droits et serrés, l'aile des tuiles décalées ; rives en tuiles rondes d'un seul rang | une seule sorte de tuile |
| Tour | soleil `#e2c09a`, `#b1855b`, `#f8e1bf` ; ombre `#aa886f`, `#986f4e`, `#b49884` ; dalle `#eec99e`, `#cda27a`, `#f9deb5` ; cône `#a36246`, `#643c2e`, `#e1a478` | moellons de 0,2 à 0,5 m presque noyés dans l'enduit ; cône de grandes feuilles rousses à arêtes droites, pas de tuiles ; dalle de 0,3 m sur trois consoles arrondies | moellons plus marqués ; cône en tuiles |
| Maison, murs | pignon `#ddb380`, `#84582f`, `#f7dcb0` ; façade `#95755c`, `#75563d`, `#ac8f78` | façade enduite, pierre à peine visible ; pignon en moellons nus de 0,15 à 0,4 m, joints creux | la même pierre sur les quatre faces |
| Maison, toit et bois | toit `#a6694b`, `#3e291f`, `#e3976f` ; volet `#474228`, `#3d3a22`, `#4c482d` ; porte `#6e4e37`, `#442d1d`, `#7d5940` | tuiles canal décalées, mousse jaune-vert au bout gauche du faîte ; planches verticales | creux presque noirs ; volet plus sombre |
| Four | dôme `#c49b76`, `#a5754b`, `#f2d7b6` ; façade `#ad8769`, `#844a31`, `#bd9e86` ; brique `#90593c`, `#7b3f25`, `#ad8763` ; porte `#352318`, `#1e120a`, `#3f2c20` | blocs clairs de 0,2 à 0,35 m en assises rondes, joints blancs, un cordon en saillie à mi-hauteur ; arc de briques et de pierres alternées ; planches à deux ferrures | pierre plus pâle ; cheminée sans dalle |
| Four, tuiles | voûte `#ad6646`, `#5c2513`, `#f7c095` ; auvent `#a17148`, `#462b1c`, `#d2a06c` | voûte : tuiles rouges de 0,25 m de large en rangs courbes ; auvent : tuiles ocre et brunes, plus vieilles | proche |
| Dalles | cour, soleil `#e6c5a4`, `#92744e`, `#f6dec1` ; ombre `#9e8d86`, `#816c61`, `#b0a39d` ; terrasse, ombre `#a6917a`, `#87734e`, `#bfaa87` | pierres plates irrégulières de 0,3 à 0,8 m, joints ouverts de terre et d'herbe rase ; bords mangés par la terre à gauche | pas de modèle ; genre `yard` |
| Murets | terrasse `#d0a36f`, `#503419`, `#f6dab4` ; soutènement, ombre `#564132`, `#2d1d11`, `#a28772` ; fond `#81604d`, `#4a3224`, `#a6887b` | terrasse : couronne de blocs carrés arrondis de 0,35 à 0,45 m sur une ou deux assises plus petites ; cour : même couronne, plus basse et moussue ; fond : blocs bruts blanchis | pas de modèle |
| Sol de garrigue | terre `#ce9c69`, `#5f4635`, `#f5dab7` ; avant `#b98c78`, `#5b414a`, `#f1d2b4` ; coteau `#dbad7c`, `#816a36`, `#f5d4b6` | terre ocre, paille rase, éclats de 0,05 à 0,2 m, pierres claires de 0,3 à 0,5 m | pas de modèle |
| Bois, nougat, jarres | table `#49301c`, `#1d0d03`, `#654832` ; nougat `#7b5b44`, `#4d3120`, `#cdab96` ; jarre `#915937`, `#633c24`, `#f7c592` | planches brutes de 0,1 à 0,15 m ; cadres à rebord clair, aplat doré luisant ; terre cuite mate à deux anses | pas de modèle |
| Cyprès et arbustes | cyprès `#28230b`, `#0a0901`, `#7a652e` ; olivier taillé `#5f501f`, `#242009`, `#bea65f` ; arbuste `#413a1b`, `#110f05`, `#b6a060` | cyprès : flamme pleine, plus large au tiers bas ; arbustes : feuilles étroites gris-vert dessous et sombres au creux, trois ou quatre tiges | pas de modèle |
| Lavande | bande `#362b3d`, `#1a1418`, `#5b4a6e` ; avant `#573d4e`, `#211c10`, `#a17c75` ; coteau `#866c6a`, `#5e5345`, `#ae8f70` | touffes rondes de 0,6 à 1 m, épis dressés ; en rangs sur le coteau, en masse sur la pente | pas de modèle |
| Lointain | champs `#b79176`, `#8c7568`, `#d9ad86` ; colline `#81838f`, `#6a768c`, `#908d95` ; montagnes `#b4c4de`, `#b0c2dd`, `#bac7df` ; ciel `#c6d7ea`, `#c0d2e8`, `#ccdaea` | la distance bleuit et éclaircit tout | — |

## Les éléments

OshOEz, le 2026-12-28 : quand la photo et le vrai terrain se contredisent, la photo gagne. Aucune ligne n'est donc écartée à cause du lieu.
`Genre` : une forme de `build/dressing.ts`, existante ou à écrire. Les tailles de cette liste sont lues à l'œil ; celles du bloc JSON, mesurées, l'emportent.

### Les bâtiments, les murs et le sol

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Auberge longue et basse : aile à volets, trois arches, mur à fenêtre | (95–890, 275–520) | jour | absent | fort | réutiliser | modèle `auberge`, une fois ; ferme la cour au fond et à gauche | non | fait |
| 2 | Tour ronde coiffée d'un cône, plateforme vers la droite | (887–1 018, 50–385), pied caché par la maison | jour | absent | fort | réutiliser | modèle `tour`, une fois, contre le bout droit de l'auberge, plateforme à droite | non | fait ; reculée de 10 cm vers la gauche pour ne pas toucher l'auberge |
| 3 | Maison à volet et porte, pignon au soleil | (815–1 130, 375–550) | jour | absent | fort | réutiliser | modèle `maison`, une fois, devant la tour | non | fait |
| 4 | Four à dôme, atelier voûté et auvent | (955–1 355, 465–710) | jour | absent | fort | réutiliser | modèle `four`, une fois, sur la terrasse basse | non | fait |
| 5 | Bâtiment bas derrière la tour, deux pans de toit et un bout de mur à droite, un toit à gauche | (980–1 165, 325–415) et (835–890, 272–310) | jour | absent | moyen | réutiliser | modèle `maison` une seconde fois, tournée, le mur nu vers la vue | non | fait : deux `maison`, l'une basse à droite, l'autre à l'échelle 1,15 derrière la tour |
| 6 | Verdure qui déborde du toit derrière la maison | (900–930, 375), (1 040–1 150, 370–410) | jour | absent | faible | réutiliser | deux `bush` de 0,8 m derrière le faîte | non | pas fait |
| 7 | Cour de dalles claires irrégulières, joints d'herbe | (380–880, 440–610) | jour | absent | fort | réutiliser | genre `yard` ; les dalles dessinées demandent une texture, voir la reprise | oui | fait : `yard` et `paving`, deux lits de dalles l'un sur l'autre |
| 8 | Dallage de la terrasse du four | (800–1 420, 600–760) | jour | absent | fort | réutiliser | genre `yard` sur une `terrace` plus basse que la cour | non | fait : `yard` et `paving` sur un étage à −0,5 |
| 9 | Muret bas et courbe au bord de la cour, un ou deux rangs de pierres | (240–800, 500–640) | jour | absent | fort | réutiliser | genre `wall`, 0,3 à 0,5 m | non | fait ; le mur est avancé de 0,4 m pour cacher le bord de l'étage |
| 10 | Muret de la terrasse du four, grosses pierres rondes bien rangées, en L | (790–1 430, 640–770) | jour | absent | fort | réutiliser | genre `wall`, 0,5 m | non | fait |
| 11 | Mur de soutènement entre la cour et le four, couronné de terre et d'herbe | (825–1 030, 570–640) | jour | absent | moyen | réutiliser | genre `wall`, 0,9 m | non | fait |
| 12 | Deux marches de pierre, de la cour à la terrasse | (795–880, 605–645) | jour | absent | moyen | réutiliser | genre `step` deux fois, 1,3 m de large, 0,2 m de haut | non | fait : `stairs` ; les marches se lisent mal |
| 13 | Muret et plate-bande au pied de l'aile et de l'olivier | (245–480, 480–520) | jour | absent | moyen | réutiliser | `wall` de 0,4 m, `bed` et `tuft` | non | fait |
| 14 | Muret de pierre blanche derrière les cyprès, et bordure de pierres plates devant eux | (985–1 536, 320–620) | jour | absent | moyen | réutiliser | genre `wall`, 0,8 m et 0,2 m, le long des cyprès | non | fait |
| 15 | Borne ou auge grise au bord de la cour | (692, 573) | jour | absent | faible | réutiliser | un `block` de 0,4 m | non | fait : `menhir` |
| 16 | Rochers et bois mort au pied du mur, entre l'auberge et la tour | (735–815, 435–460) | jour | absent | faible | réutiliser | `rubble`, un `rod` couché | non | fait, sans le bois mort |

### Ce qui vit dans la cour

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 17 | Longue table de bois, plateaux de nougat doré, seconde table derrière | (705–808, 460–495) | jour et nuit | absent | fort | code | genre `table` : plateau de 2,4 × 0,8 m à rebord, quatre pieds, deux aplats dorés | oui | fait : genre `trays` |
| 18 | Charrette à bras, une roue à rayons, chargée d'un sac | (735–802, 487–523) | jour | absent | fort | réutiliser | genre `cart`, 1,6 m | non | fait : `cart`, sans le sac |
| 19 | Table basse de séchage, deux cadres de nougat | (900–985, 615–660) | jour et nuit | absent | fort | code | genre `table`, 1,6 × 1,1 × 0,6 m | oui | fait : `trays` |
| 20 | Établi et caisses sous l'auvent, plateaux dorés | (975–1 032, 598–650) | jour et nuit | absent | moyen | code | `table` et une caisse en `rod` | oui | fait : `trays` et `crate` |
| 21 | Pile de claies de bois, une dizaine, nougat sur la dernière | (1 195–1 260, 645–707) | jour | absent | fort | code | genre `crates` : cadres de 0,9 m empilés sur 0,9 m, un aplat doré | oui | partiel : une caisse sous un plateau, pas dix claies |
| 22 | Grande jarre à anses devant le premier pilier ; deux ou trois au fond de la troisième arche | (488, 463), (690–720, 425–450) | jour | absent | fort | réutiliser | genre `pot`, 0,6 à 0,9 m, sans plante | non | fait : `jar` |
| 23 | Jarre couchée ou panse seule, à droite du dôme | (1 373, 668) | jour | absent | faible | réutiliser | un `pot`, 0,6 m | non | fait |
| 24 | Bancs, table ronde et chaudron sous les deux premières arches | (445–470, 435–455), (530–595, 410–445) | jour et nuit | absent | moyen | réutiliser | deux `bench`, un `pot` sombre, une petite `table` | non | fait, sans le chaudron |
| 25 | Herbes et buissons au pied des piliers, de la maison et du mur | (510, 465), (745, 455), (820–850, 520–535), (945, 545) | jour | absent | faible | réutiliser | `tuft`, `bush` de 0,3 m | non | fait |

### Arbres, lavande et garrigue

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 26 | Neuf cyprès en file, qui descendent vers la droite, les plus grands au milieu | (1 017, 1 070, 1 115, 1 167, 1 228, 1 293, 1 372, 1 477 et 1 508 ; pieds de 340 à 525) | jour | absent | fort | réutiliser | genre `cypress`, 4,6 à 5,8 m ; la fiche PDF les nomme : ils « annoncent le changement de paysage » | non | fait |
| 27 | Bande de lavande devant la bordure des cyprès | (1 160–1 536, 390–590) | jour | absent | fort | réutiliser | genre `bed`, 2 à 3 m de large, 0,6 m de haut | non | fait |
| 28 | Premier plan de lavande : grosses touffes à gauche et en bas à droite | (0–400, 380–864), (1 090–1 536, 720–864) | jour | absent | fort | réutiliser | `bed` serré et haut (0,7 m) devant la vue ; le flou, lui, est un effet de l'appareil photo | non | fait : `lavenderBed` et `bed` mêlés ; plus violette que sur la photo |
| 29 | Épis flous collés à l'objectif | (270, 500–800) et alentour | jour et nuit | absent | faible | écarté | effet de l'appareil photo ; la lavande du n° 28 tient sa place | non | écarté |
| 30 | Deux gros buissons de lavande nette, à droite | (1 390–1 536, 720–800) | jour | absent | moyen | réutiliser | deux `bed` ronds, 1,2 m | non | fait |
| 31 | Olivier taillé devant l'aile, tronc nu | (345–440, 385–490) | jour | absent | fort | réutiliser | genre `olive`, 2,5 m ; cache la jonction de l'aile et de la première arche | non | fait |
| 32 | Grands oliviers derrière l'aile | (0–120, 265–400), (85–275, 210–350) | jour | absent | fort | réutiliser | genre `olive`, 4 et 5 m | non | fait |
| 33 | Deux arbustes gris-vert, port d'olivier nain, au bord de la cour | (462–585, 488–590), (605–765, 570–705) | jour | absent | fort | réutiliser | `olive` de 1,6 et 2 m | non | fait : `bush`, plus rond et plus fermé que l'olivier nain |
| 34 | Gros arbustes entre la maison et le four, et à droite du dôme | (1 058–1 230, 415–500), (1 310–1 480, 460–670) | jour | absent | fort | réutiliser | `olive` de 2,2 et 3 m | non | fait : `bush` |
| 35 | Arbuste au pied de l'aile, à gauche | (95–195, 468–530) | jour | absent | moyen | réutiliser | `bush`, 1,2 m | non | fait |
| 36 | Buissons ronds de garrigue à l'avant, dont un gros devant la terrasse du four | (910–1 065, 685–790), (865–940, 775–835), (740–815, 730–770), (1 425–1 536, 665–730) | jour | absent | fort | réutiliser | `bush`, 0,5 à 1,4 m, une dizaine | non | fait |
| 37 | Ciste ou bruyère rose dans l'herbe | (355–520, 590–680) | jour | absent | faible | réutiliser | `bush` et `bed`, teinte rose | non | pas fait : aucun rose |
| 38 | Herbe sèche, terre ocre, gros cailloux clairs | tout l'avant (480–1 536, 540–864) | jour | partiel : le sol du carreau | fort | réutiliser | `rubble`, `tuft` et quelques `block` de 0,3 à 0,6 m, sur une nappe de terre ocre | non | fait : `undergrowth`, `yard`, `rubble`, `rock`, `tuft` |
| 39 | Coteau de chênes et d'oliviers espacés, une soixantaine | (0–880, 70–290) | jour | partiel : les vrais arbres, bois fermé d'après `lieux.md` | fort | réutiliser | retirer le bois par `land`, puis `olive` de 3 à 6 m, clairsemés | non | fait : `shrub`, une soixantaine ; ceux qui sortaient du carreau sont rapprochés sur leur rayon |
| 40 | Deux parcelles de lavande sur le coteau et derrière | (305–600, 255–300), (600–890, 195–255) | jour | partiel | fort | réutiliser | `land.crops`, lavande en rangs vers le fond | non | fait : un `lavenderField` et deux parcelles de `land.crops` |
| 41 | Lavande qui ondule au vent (fiche PDF) | n° 27, 28, 30, 40 | jour et nuit | présent pour les cultures du jeu, à vérifier pour `bed` | moyen | réutiliser | le vent du moteur | non | fait : le vent du moteur |

### Le lointain

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 42 | Vallée de champs blonds, bandes de lavande, haies et bosquets | (985–1 536, 180–480) | jour | partiel : la vraie vallée | fort | réutiliser | champs du carreau, `land.crops` en complément : blé et lavande | non | partiel : arbres olive et champs dorés jusqu'à 420 m, puis de moins en moins jusqu'à 900 m (`woods`, `reach`) ; sans haies |
| 43 | Village perché et son clocher, sur une colline ronde | (1 350–1 465, 88–115) | jour et nuit | partiel : une colline bâtie à 4 km, selon `lieux.md` | fort | code | si le vrai lieu ne suffit pas : une trentaine de blocs roses serrés et un clocher sur la colline | oui | pas fait : la vraie colline est là, sans village lisible |
| 44 | Collines : longue crête boisée à barre de roche claire, montagnes bleues derrière | (90–760, 85–160), (985–1 536, 85–110) | jour | partiel : le vrai relief, à vérifier | fort | réutiliser | le lointain du moteur, brume bleue | non | fait : le vrai relief |

### De nuit

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 45 | Petite flamme sur la cheminée du four, jours de la cheminée éclairés | (1 275, 455), (1 240–1 305, 480) | nuit | absent | fort | code | une flamme de 0,4 m en `glow`, deux `pane` | non | partiel : une ampoule, pas de flamme |
| 46 | Foyer du four visible par la porte, braises et flammes ; il « pulse doucement » (fiche PDF) | (1 095, 620) | jour : éteint ; nuit | absent | fort | code | `glow` orange de 0,6 m devant la porte du modèle, intensité lente entre 0,8 et 1, une `lamp` et un `spill` sur le dallage | oui | fait, sans pulsation ; orange, le cœur de la porte encore jaune |
| 47 | Trois arches dorées du dedans : trois appliques au fond, deux dehors | (445–725, 365–465) ; appliques (497, 407), (577, 403), (683, 393), (737, 406) | nuit | absent | fort | réutiliser | trois `bulbs` à 1,9 m sur le mur du fond, une à droite de la troisième arche ; une lampe par arche ; `spill` sur le seuil | non | fait |
| 48 | Fenêtres allumées de l'auberge : celle de l'aile, celle du mur de droite, une sur le pignon gauche | (306, 435), (819, 358), (130, 428) | nuit | absent | fort | réutiliser | trois `pane` ; le second volet du pignon reste fermé | non | fait |
| 49 | Appliques de l'aile et du mur de droite | (146, 432), (260, 442), (797, 368) | nuit | absent | fort | réutiliser | trois `bulbs`, une lampe à l'angle de l'aile | non | fait |
| 50 | Lampe de la tour, dans l'ouverture ; fenêtres du milieu et du bas allumées, celle du haut faible | (962, 123), (965, 241), (900, 328), (903, 152) | nuit | absent | fort | réutiliser | une ampoule forte à y 9,8 et sa lampe ; trois `pane` | non | fait |
| 51 | Maison : applique près du volet, applique au pignon, porte éclairée, seuil doré | (833, 467), (1 025, 478), (925, 500) | nuit | absent | fort | réutiliser | deux `bulbs`, `lit` devant la porte, `spill` | non | fait |
| 52 | Cyprès éclairés d'en bas, sept des neuf | (1 115, 355), (1 165, 380), (1 228, 400), (1 293, 432), (1 372, 465), (1 477, 520) | nuit | absent | fort | réutiliser | six `lamp` au pied, à demi cachées | non | fait ; la lueur monte peu sur les troncs |
| 53 | Lueurs au pied de l'olivier, des arbustes et des plates-bandes | (45, 385), (390, 480), (525, 585), (1 375, 640), (260, 490) | nuit | absent | moyen | réutiliser | cinq `lamp` faibles | non | fait |
| 54 | Lumière chaude sur la cour devant les arches, bleue ailleurs | (430–760, 455–520) | nuit | absent | moyen | réutiliser | `spill` large et faible | non | fait : lueur aux arches et au four, dalles sombres ailleurs |
| 55 | Village perché allumé, hameaux dans la vallée et sur la crête de gauche | (1 350–1 465, 95–130), (1 215–1 250, 200), (1 310–1 360, 180), (300–430, 145), (520–550, 90–105) | nuit | partiel : les vraies fenêtres | fort | réutiliser | matériau `building` ; quelques points sur les blocs du n° 43 | non | pas fait |
| 56 | Balises allumées vers le sud à l'ouverture du couloir d'envol (fiche PDF ; la photo n'en montre pas) | — | nuit | absent | faible | plus tard | dépend du départ des abeilles, commun à toutes les haltes | non | à faire |
| 57 | Pleine lune, ciel bleu nuit | (1 346, 40) | nuit | absent : ciel violet | moyen | écarté | OshOEz, le 2026-12-28 : le ciel de nuit du jeu reste tel quel, commun à toute la ligne | non | écarté |

## Les places

Ce que la photo impose :

- la vue est prise de 10 m de haut, devant ; l'horizon passe au-dessus de tous les toits, seule la tour le dépasse ;
- l'auberge traverse la moitié gauche et fuit vers la droite ; son pignon gauche et sa façade se voient, son dos jamais ;
- la tour est devant l'angle droit de l'auberge ; la maison cache son pied ;
- la maison est tournée d'un quart de tour par rapport à l'auberge : façade vers la cour, pignon à droite ;
- le four est le plus proche de l'œil et le plus bas ; sa porte regarde l'avant gauche, son dôme est à droite ;
- la cour reste vide au milieu : les tables et la charrette sont au fond, contre la maison ;
- les cyprès partent de derrière la tour et viennent vers nous jusqu'au bord droit.

Tirées du plan (relevé du 2026-12-29), en mètres : [droite, devant] ; dans `spots`, le troisième nombre est la hauteur. Le premier nombre de chaque nom est le numéro de l'élément. `up` est la hauteur du sol au-dessus de la cour, reprise du relevé, plus précise que dans `plan.json`. Les bâtiments sont dans « Le plan ».

- « Vu » : lu sur la photo, sur un sol à la hauteur `up`. « Supposé » : le pied est caché, ou le tracé complète la photo.
- Pour un muret (n° 9, 10, 11, 13), `up` est la hauteur de son **dessus** : il descend de `size` à partir de là. Pour le n° 14 et tout le reste, c'est la hauteur du pied. Les tables du n° 17 sont données par le contour de leur plateau, à 0,75 m.
- Genres sans forme dans `build/dressing.ts` à ce jour : `level`, `block`, `table`, `crates` (prendre `crate`). `annex` existe, mais il s'adosse à une pièce et ne prend pas de contour : celui du n° 5 est une place, pas une forme.
- Au-delà de 45 m, ou à plus de 1 m par pixel (n° 40) : seuls l'ordre et la direction comptent.
- Pas de place au sol : n° 6, 29, 39, 41 à 44 (voir « Le relief »), 55 à 57. Les lumières se posent sur les modèles (n° 45 à 51) ou au pied des plantes du bloc : n° 52, les cyprès 3 à 9 ; n° 53, les n° 32, 31, 33, 34 et 13.

```json
{
"cour haute, niveau 0, avec la plate-bande de l’aile (vu)": {"kind":"level","line":[[-10.7,-1.5],[-7.1,0.8],[-5.2,3],[-3.9,4.1],[-1.9,6.1],[-0.6,7.4],[0.3,8.4],[1.6,9.6],[2.5,9.9],[3.6,9.4],[4.1,9.1],[4.7,7.4],[5.6,8.3],[6.5,7.4],[7.5,6.4],[10.4,5.3],[12.6,1.2],[9.2,-3.6],[9.8,-10.4],[6,-10.4],[1.7,-8.7],[-4,-6.9]]},
"8 terrasse du four (vu)": {"kind":"level","line":[[3.5,10.2],[4.5,11.7],[5.4,12.8],[6.4,13.6],[8,15.9],[8.6,15.8],[9.6,15.4],[11.6,14.2],[13.7,13.1],[15.5,12.3],[15.6,9.5],[12.6,5.2],[10.4,5.5],[8.2,6.7],[6.4,8.7],[5.3,9.5],[4.2,9.9]],"up":-0.5},
"7 dalles de la cour (vu)": {"kind":"yard","line":[[-5.2,-4.8],[-3.9,-6.6],[-1.2,-7.4],[1.7,-8.5],[3.6,-7.9],[4.3,0.1],[6.2,2.4],[7.1,3.2],[6.7,5],[5.2,5.4],[4.1,6.5],[3.9,8.9],[2.5,9.1],[1.5,7.9],[0.1,5.6],[-1.2,3.2],[-1.9,1],[-2.7,-2.6],[-4.4,-4.5]]},
"8 dalles de la terrasse (vu)": {"kind":"yard","line":[[3.7,10.3],[4.5,11.2],[5.4,12.3],[6.5,13.2],[8.1,15.3],[9.5,14.8],[11.7,13.8],[13.7,13],[13.6,8.6],[11,6.5],[8.1,7.2],[6.4,8.9],[5.4,9.6],[4.3,10]],"up":-0.5},
"9 muret de la cour, dessus, moitié gauche (vu)": {"kind":"wall","size":0.6,"line":[[-7.1,0.8],[-6.2,1.8],[-5.2,3],[-3.9,4.1]]},
"9 muret de la cour, dessus, sous l’arbuste (supposé)": {"kind":"wall","size":0.6,"line":[[-3.9,4.1],[-1.9,6.1]]},
"9 muret de la cour, dessus, milieu (vu)": {"kind":"wall","size":0.45,"line":[[-1.9,6.1],[-1.3,6.6],[-0.6,7.4],[0.3,8.4]]},
"9 muret de la cour, dessus, sous le second arbuste (supposé)": {"kind":"wall","size":0.6,"line":[[0.3,8.4],[1.6,9.6],[2.5,9.9]]},
"9 muret de la cour, dessus, jusqu’aux marches (vu)": {"kind":"wall","size":0.65,"line":[[2.5,9.9],[3.6,9.4],[4.2,9.1]]},
"9 muret de la cour, prolongé jusqu’à l’aile, derrière les fleurs (supposé)": {"kind":"wall","size":0.5,"line":[[-10.6,-1.8],[-8.9,-0.6],[-7.1,0.8]]},
"10 muret de la terrasse, dessus, côté gauche (vu)": {"kind":"wall","size":0.42,"line":[[3.4,10.4],[3.9,11.1],[4.5,12],[5.4,12.9],[6.4,13.7]],"up":-0.45},
"10 muret de la terrasse, dessus, derrière le buisson (supposé)": {"kind":"wall","size":0.42,"line":[[6.4,13.7],[7.2,14.7],[7.9,16.1]],"up":-0.45},
"10 muret de la terrasse, dessus, côté droit (vu)": {"kind":"wall","size":0.45,"line":[[7.9,16.1],[8.6,16.1],[9.5,15.6],[11.5,14.5],[13.6,13.3],[15.5,12.4]],"up":-0.45},
"11 mur de soutènement, dessus : 0,35 m au-dessus de la cour (vu)": {"kind":"wall","size":0.85,"line":[[4.7,8.5],[5.5,9.5],[6.4,8.5],[7.3,7.5],[8.2,7]],"up":0.35},
"11 mur de soutènement, dessus, derrière le four (supposé)": {"kind":"wall","size":0.85,"line":[[8.2,7],[10.4,5.3],[12.6,4.9]],"up":0.35},
"11 bloc de pierre en tête des marches (vu)": {"kind":"block","spots":[[4.3,8.9,0.7]]},
"12 marche du haut, au niveau de la cour ou 5 cm dessous : son pied (vu)": {"kind":"step","size":0.23,"line":[[4.2,9.8],[5,8.8]],"up":-0.28},
"12 marche du bas : son pied (vu)": {"kind":"step","size":0.22,"line":[[4.2,9.9],[5.2,9.5]],"up":-0.5},
"13 muret de la plate-bande, dessus (vu)": {"kind":"wall","size":0.45,"line":[[-10.3,-1.1],[-9.4,-0.7],[-8.7,-0.3]],"up":0.3},
"13 muret de la plate-bande, dessus, caché par les fleurs (supposé)": {"kind":"wall","size":0.45,"line":[[-8.7,-0.3],[-7.8,-0.3],[-7,-0.8]],"up":0.3},
"13 muret de la plate-bande, dessus, suite (vu)": {"kind":"wall","size":0.45,"line":[[-7,-0.8],[-6.4,-1.3],[-5.8,-0.9],[-5.1,-1.4]],"up":0.3},
"13 plate-bande au pied de l’aile (vu)": {"kind":"bed","line":[[-10.5,-2.4],[-9.3,-2.4],[-7.6,-2.9],[-6.3,-2.9],[-5.3,-2.6],[-5.1,-1.7],[-5.8,-1.2],[-7.1,-1],[-8.8,-0.5]],"up":0.25},
"14 muret du fond de la pente, son pied, derrière les cyprès (vu)": {"kind":"wall","size":0.8,"line":[[13.6,-47.6],[15,-38.3],[16.6,-32.9],[19.4,-27.6],[20.1,-21.4],[20.7,-14.8],[21.5,-8.9],[21.7,-4.2]]},
"14 bordure de pierres plates, devant les cyprès (vu)": {"kind":"wall","size":0.2,"line":[[18.2,-20.1],[18.8,-17.6],[19.1,-13.4],[19.5,-9.4],[20.2,-6.1],[20.5,-2.6],[21,-1.2],[21.3,2.3]]},
"15 borne grise (vu)": {"kind":"block","spots":[[1.3,6.8,0.5]]},
"16 rochers et bois mort au pied du mur (vu)": {"kind":"rubble","line":[[2,-11.1],[2.9,-10.8],[3.9,-10.3],[4.4,-9.4],[4.4,-13.3],[3,-12.9]],"up":-0.4},
"17 longue table, dessus à 0,75 m (vu)": {"kind":"table","line":[[1.3,-3.4],[2.3,-4.2],[3.4,-3.3],[3,-2.5]],"up":0.75},
"17 seconde table, au bout de la première, dessus à 0,75 m (vu)": {"kind":"table","line":[[2.5,-2.7],[3.4,-3.3],[4,-2.1],[3.5,-1.4]],"up":0.75},
"18 charrette à bras, roue à droite (vu)": {"kind":"cart","rows":95,"spots":[[3,0.2,0.9]]},
"19 table basse, ses pieds (vu)": {"kind":"table","size":0.7,"line":[[5.7,10.1],[6.4,10.9],[7.2,10.3],[6.4,9.7]],"up":-0.5},
"20 établi sous l’auvent (vu)": {"kind":"table","rows":120,"spots":[[7.7,9.4,0.8]],"up":-0.5},
"20 caisse sous l’auvent (vu)": {"kind":"crates","spots":[[8,10.2,0.7]],"up":-0.5},
"21 pile de dix claies (vu)": {"kind":"crates","rows":138,"spots":[[11.2,13.9,0.9]],"up":-0.5},
"22 grande jarre à anses (vu)": {"kind":"pot","spots":[[-4.8,-5.5,0.9]]},
"22 deux jarres au fond de la troisième arche (vu)": {"kind":"pot","spots":[[1.1,-9,0.9],[0.6,-9.8,0.6]],"up":0.1},
"23 jarre ronde à droite du dôme (vu)": {"kind":"pot","spots":[[14.3,12.6,0.5]],"up":-0.5},
"24 banc et panier sous la première arche (vu)": {"kind":"bench","spots":[[-6.3,-8.6,0.5],[-5.7,-9.2,0.4]],"up":0.1},
"24 table basse sous la deuxième arche (vu)": {"kind":"table","spots":[[-3.2,-10.6,0.5]],"up":0.1},
"24 chaudron sous la deuxième arche (vu)": {"kind":"pot","spots":[[-2.6,-11.3,0.5]],"up":0.1},
"25 touffes au pied des murs (vu)": {"kind":"tuft","spots":[[-4.1,-5.7,0.5],[2.4,-8.5,0.6],[4.2,-1.5,0.5],[4.7,1,0.3],[7.1,3.5,0.4]]},
"25 touffe à l’angle de l’aile (vu)": {"kind":"tuft","spots":[[-10.1,-1.6,0.4]],"up":0.25},
"26 les neuf cyprès, du plus loin au plus près (vu)": {"kind":"cypress","spots":[[14.8,-44.9,5.4],[16.3,-37.5,4.8],[17.4,-32.6,5.1],[17.8,-24.2,5],[19.1,-19.9,5.8],[19.4,-12.4,4.7],[20.3,-7.2,4.6],[21.1,-1,5.2],[21.3,1,5.2]]},
"27 bande de lavande devant la bordure (vu)": {"kind":"bed","line":[[17.2,-22.1],[18.1,-19.9],[19,-13.2],[19.5,-9.2],[20.1,-6],[20.5,-2.4],[20.9,-1],[21.2,2.4],[19.1,7.9],[18.8,6.2],[18.8,2.9],[18.2,-0.6],[17.4,-4.4],[17.3,-11.7],[16,-15.6]]},
"28 lavande du premier plan, à gauche (supposé)": {"kind":"bed","line":[[-14.6,4.6],[-13.1,0.5],[-10.2,0.5],[-5.6,8],[-3.2,13.5],[1.1,20.4],[-8.4,20.4]],"up":-0.9},
"28 lavande du premier plan, à droite (supposé)": {"kind":"bed","line":[[7.7,20.4],[8.5,17.7],[11.7,16.7],[13.5,17.7],[15.6,17.2],[14.3,20.4]],"up":-0.9},
"30 deux gros buissons de lavande (vu)": {"kind":"bed","spots":[[14.2,17.5,1.3],[14.3,19.8,1.6]],"up":-0.9},
"31 olivier de la plate-bande (vu)": {"kind":"olive","spots":[[-7,-2.2,2.9]],"up":0.25},
"32 grands oliviers derrière l’aile (vu)": {"kind":"olive","spots":[[-21.7,-17.9,4.4],[-21.3,-30.6,5.6]],"up":0.5},
"33 arbustes au bord de la cour (vu)": {"kind":"olive","spots":[[-2.5,5.4,2.4],[1.6,13.8,2.5]],"up":-0.5},
"34 arbuste derrière le four, pied caché (supposé)": {"kind":"olive","spots":[[12.5,-0.3,2.8]],"up":-0.2},
"34 grand arbuste à droite du dôme (vu)": {"kind":"olive","spots":[[15.2,11.4,3.8]],"up":-0.6},
"35 buisson de l’aile (vu)": {"kind":"bush","spots":[[-12.6,0,1.5]],"up":-0.2},
"36 buissons de la garrigue (vu)": {"kind":"bush","spots":[[6.5,16.9,1.7],[3.2,16.1,0.7],[5,19.2,0.9],[15.7,14.2,1.2],[1.8,14.7,0.5],[12.9,15.4,0.5],[13,13,0.3]],"up":-0.9},
"37 buissons vert et rose à gauche (vu)": {"kind":"bush","spots":[[-4.2,9.5,1.2],[-1.8,11.7,1],[13.3,15.3,0.4]],"up":-0.7},
"38 gros cailloux clairs (vu)": {"kind":"rock","spots":[[1.6,18,0.5],[1.1,16.1,0.4],[2,16.8,0.4],[0.4,14.3,0.4],[13.3,19.1,0.4],[3.4,19.9,0.3]],"up":-0.9},
"38 deux rochers du muret de la cour (vu)": {"kind":"rock","spots":[[-1.3,6.2,0.5],[-1.1,4.5,0.6]],"up":-0.4},
"5 toit plus haut derrière la tour (supposé)": {"kind":"annex","size":4.4,"line":[[6.8,-15.4],[9.3,-17.3],[12,-22.1],[8.3,-24.4],[5.2,-20]],"up":-0.4},
"40 parcelle de gauche (supposé)": {"kind":"lavenderField","rows":148,"line":[[-40.1,-135.5],[-34.5,-140.5],[-25.4,-137.9],[-15.2,-121.9],[-10.5,-108.3],[-15.1,-106.6],[-23.8,-101.5],[-32.6,-115.8]],"up":-4},
"40 parcelle du milieu (supposé)": {"kind":"lavenderField","rows":172,"line":[[-16.7,-241.4],[-9.6,-267.1],[3.3,-275.7],[4.4,-232.3],[1.4,-190.7],[-6.1,-211.7]],"up":-8},
"40 parcelle de droite (supposé)": {"kind":"lavenderField","rows":172,"line":[[2.2,-475.7],[18.8,-451.7],[29.9,-391.2],[25.4,-317.3],[16.1,-366.1],[6.8,-400.3]],"up":-12}
}
```

## Ce qui jure, sans être un manque

| | Constat, avant le placement | Correction |
|---|---|---|
| Échelle | Tranché par l'Architecte : tour de 12,4 m, son ouverture est un trou d'envol | Voir « La hauteur de la tour » |
| Taille | L'auberge seule fait 22 m : avec le four devant, les bâtiments vont à 23 m du centre | La photo a le droit de dépasser |
| Pierre | Quatre modèles, quatre images : le four est plus pâle, l'auberge plus tachée d'ocre | Teinter vers `#D8C29D` |
| Budget | Les quatre modèles et une seconde maison : environ 19 000 triangles avant l'habillage | — |

## Plus tard, par Meshy

| N° | Élément | Image à fournir ou à générer | Crédits estimés | Autres villages qui s'en serviraient |
|---|---|---|---|---|
| 17, 19, 20 | Table à nougat, cadres dorés | recadrage de la table basse (900–985, 615–660) | 34 | les villages à atelier ou à marché |
| 21 | Pile de claies | recadrage (1 195–1 260, 645–707) | 34 | Valensole, pour le séchoir |

## Ce qui n'est pas vérifié

- Un vrai téléphone : fluidité et mémoire.
- L'écart des bâtiments avec la photo en pixels : comparés à l'œil.
- Une comparaison par un agent qui ne l'a pas construit.
- Les hauteurs au-delà de la cour, de la terrasse et de leurs murets sont supposées, voir « Le relief ».

## Les tours

Triangles et appels : au pire, vue tournée, du km 147 au km 149,4 (`outils/budget-tour.mjs`).

| Tour | Manques d'effet fort | Faits | Triangles et appels de dessin |
|---|---|---|---|
| 1 | tout | cinq bâtiments aux places du plan, étages de la cour, de la terrasse et de la garrigue, vallon ouvert derrière ; dallage, murets, cyprès, lavande, tables, lampes | — |
| 2 et 3 | murs jaunes et trop contrastés, herbe verte, coteau vide | `tint` et `rubble` des quatre modèles, chaume (`JAC`) et herbe sèche, une soixantaine d'arbres sur le coteau, bosquets devant la coupe des vrais bois | — |
| 4 et 5 | bords de la cour en dents de rocher, dalles invisibles | murets avancés et montés devant les bords des étages, second lit de dalles, cailloutis et touffes de la garrigue, terrasse dégagée | 412 039 et **153** |
| 6 à 8 | trois appels de trop | `line` étendue jusqu'à la voie : les derniers bouts de vrais bois et de verger du champ en sortent, et avec eux leurs meshes ; dix-huit arbres sur ce champ ; halte recalculée | 399 081 (km 148,30) et 145 (km 148,14) |
| 9 | plaine vert pastel, vrais arbres lie-de-vin la nuit, pierre blanche la nuit, terre rose | `light` propre au village : lune, rebond, lampes orange, teinte des vrais arbres ; terre et feuillages blonds, huit plaques de paille ; un étage à −0,4 sous la tour et les deux maisons de derrière, qui étaient enterrées de 0,4 m ; terrasse du four élargie | **403 138 (km 148,30) et 145 (km 148,14)** |

**Vol libre autour du village** : 2 989 872 vues sur ordinateur, la grille d'`outils/budget-villages.mjs` limitée à ce village (tous les 10 m et 5°, à 3 et 8 m de haut). Aucune ne dépasse le budget : jamais plus de 435 000 triangles, 137 appels au pire.

### Le vrai paysage et ce qui est modelé

- **Gardé** : les montagnes et les collines du fond, le relief et les bois au-delà de 460 m, la voie, les bois et les champs de l'autre côté de la voie.
- **Modelé** : la cour, sa terrasse et la garrigue ; le vallon, qui descend de 3 m à 112 m jusqu'à 16 m à 420 m, là où le vrai coteau monte de 16 à 20 m et bouchait la vue ; le coteau de gauche, ramené à +9 m.
- **Vidé** (`line`) : champs, arbres et maisons réels, du champ de la voie jusqu'à 460 m derrière le village.
- **Teinte des vrais arbres** : `light.reach` vaut 420 et 900 m ici, contre 150 et 520 ailleurs : la photo regarde par-dessus une plaine, et les vrais bois commencent à 460 m. Champ facultatif ajouté à `Light`, **choix de l'agent**.
- **Tolérance du sol, `land.flat`** : pas réglée. Le sol passe sous les marches et au ras des seuils ; ce qui était enterré venait des étages.
- **Pas de talus de lavande sous l'appareil photo** : le terrain y est libre pour la halte. La lavande du premier plan est au pied de la garrigue.

### La halte

L'auberge de la halte, calculée par `outils/villages.mjs` sur le terrain modelé, passe de [−17,4 ; −18,62 ; 4,4] à [−9,4 ; −18,3 ; −6,6] (à droite, en haut, devant). La vue au repos fait un tour entier, au lieu de −120° à 80°. La gare et le tracé n'ont pas bougé.

**Assise, le village est en face d'elle (OshOEz, 2026-12-29).** Il était sur sa gauche, hors de l'image. La vue au repos tourne de 42° et descend de 4° : `faces` dans `sites.json` ([conception](../superpowers/specs/2026-12-28-villages-3d-haltes-design.md), section 3). Sur ordinateur, on voit la tour, le mur et le four ; sur un téléphone droit, le four, la lavande et les cyprès, la tour reste à gauche de l'image. Vu de jour seulement. Depuis sa chaise : 347 422 triangles et 130 appels au pire, 391 168 et 143 vue tournée.

### Ce qui reste, comparé à la photo

- **La plaine** : champs d'un seul ton, vides entre les bosquets ; la photo a des dizaines de bosquets. Au-delà, les collines réelles restent vert d'eau et un bois vu en bloc vert sombre : la teinte ne les atteint pas.
- **La nuit** : murs un peu plus orange, tuiles plus rouges, feuillages plus noirs que sur la photo. Le ciel est commun à la ligne.
- **Le village perché** et ses lumières : absents.
- **L'arrière et le vallon**, regardés sur huit vues de jour : rien d'ouvert, de troué ni de flottant. Au bout du vallon, vers 350 m et plus, le contour de `line` laisse au sol quelques éclats plats de sous-bois sombre et une bande d'herbe verte.
- **La garrigue** : terre blonde, un peu plus jaune que la photo ; arbustes en boules pleines, sans tiges.
- **Les claies de nougat** et les marches : à peine lisibles ; une pile de claies demande un modèle (n° 21).
