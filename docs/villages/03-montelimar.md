# La Cour du Nougat (03-montelimar) : fiche d'habillage

Ce que montre la photo, ce que montre le jeu, et le sort de chaque écart. Tenue par le skill `creer-village`. Étapes 1 et 3 faites le 2026-12-29 ; rien n'est posé dans le jeu. Sauf mention contraire, les sorts sont des choix de l'agent.

- **Ligne et lieu** : halte de `lyon-valensole`, autour de Montélimar ; à choisir à l'étape 2. Deux lieux sont déjà notés dans [lieux.md](lieux.md), le coteau de Malataverne en tête
- **Bâtiments** (pièce, modèle, crédits) : les quatre pièces refaites d'après la photo ; `village-montelimar-{auberge,tour,maison,four}.glb`, vus sur leurs quatre côtés. 136 crédits dépensés
- **Dernière comparaison** : aucune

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
| Maison | pignon presque aussi long que la façade, au lieu des deux tiers environ | moyen | `scale` en profondeur, réglé par l'Architecte |
| Maison | creux entre les tuiles presque noirs | faible | aucune ; à revoir dans le jeu |
| Four | cheminée ouverte au sommet ; dalle pleine percée de jours sur la photo | faible | la flamme du n° 45 la bouche |
| Four | auvent à deux pentes ; la photo n'en montre qu'une | faible | cache l'autre pente au regard de la photo |
| Four | trois rangs de tuiles débordent sur le dôme, au dos | faible | invisible du cadrage |
| Tous | volets plus sombres que le vert olive de la photo ; pierre un peu moins dorée | moyen | soleil bas (`soleil@6` à `soleil@9`), puis `tint` vers `#D8C29D` |

## Le lieu : ce que la photo exige

À vérifier à l'étape 2 sur les vrais carreaux ; `lieux.md` a déjà mesuré Malataverne et La Garde-Adhémar.

1. **Un coteau sec à gauche**, qui monte vers la gauche et vers le fond, semé de chênes verts et d'oliviers espacés, l'herbe rase et la pierre visibles entre eux.
2. **Une pente douce vers la droite et vers l'avant** : le village est sur un replat de cette pente.
3. **Une large vallée vallonnée à droite**, bien plus bas : champs blonds, lavandes, bosquets.
4. **Des collines rondes au fond**, deux plans au moins ; à droite, un **village perché** à mi-distance, plus haut que l'œil ou presque ; à gauche, une longue colline à barre de roche claire.
5. **Ni eau, ni ville, ni route.** L'horizon est au-dessus du toit de l'auberge et sous l'ouverture de la tour.
6. **La lumière du soir**, venue de la droite : pignon de la maison, dôme et flanc droit de la tour dorés ; façades de la maison et de l'aile gauche dans l'ombre.

### Les niveaux visibles

De haut en bas, lus à l'œil, en pixels de la photo de 1 536 px. **À mesurer par l'Architecte**, hauteurs comprises.

| Niveau | Ce qu'il porte | Ce qui le tient |
|---|---|---|
| Coteau | oliviers et chênes, deux parcelles de lavande (310–600, 255–300) et (600–890, 195–255) | la pente naturelle, sans mur |
| Cour haute | **auberge, tour, maison**, cour dallée (380–880, 440–610) | muret bas et courbe, de l'angle de l'auberge (240, 500) à l'escalier (800, 640) ; un second, plus court, tient la plate-bande de l'aile (370–480, 490–520) |
| Terrasse du four | **four et auvent**, dallage (800–1 420, 600–760), plus basse que la cour de trois marches environ | muret de grosses pierres rondes, en L, tout l'avant (790–1 430, 640–770) ; mur de soutènement côté cour (825–1 030, 570–640) |
| Pente de droite | rangée de cyprès, bande de lavande, deux murets qui descendent vers la droite (985–1 536, 320–620) | ces deux murets |
| Garrigue de l'avant | herbe sèche, pierres, buissons, lavandes ; plus basse que les deux terrasses | la pente naturelle |

## L'organisation

*À écrire par l'Architecte (étape 4).*

## Le plan

*À écrire par l'Architecte (étape 4).*

## Les matières

*À mesurer par l'Architecte (étape 4).* La fiche PDF donne cette palette : calcaire crème `#D8C29D`, ocre d'enduit `#C79F72`, tuile cuite `#A5593A`, vert cyprès `#414F38`, lavande grisée `#837498`. Relevé sur la photo : tuiles au soleil `#9F5E41` à `#B17152`, auvent `#A0734C`, pierre au soleil `#C9A380`, à l'ombre `#A8876D`.

## Les éléments

OshOEz, le 2026-12-28 : quand la photo et le vrai terrain se contredisent, la photo gagne. Aucune ligne n'est donc écartée à cause du lieu.
`Genre` : une forme de `build/dressing.ts`, existante ou à écrire. Les tailles sont lues à l'œil ; l'Architecte les remesure.

### Les bâtiments, les murs et le sol

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Auberge longue et basse : aile à volets, trois arches, mur à fenêtre | (95–890, 275–520) | jour | absent | fort | réutiliser | modèle `auberge`, une fois ; ferme la cour au fond et à gauche | non | à faire |
| 2 | Tour ronde coiffée d'un cône, plateforme vers la droite | (887–1 018, 50–385), pied caché par la maison | jour | absent | fort | réutiliser | modèle `tour`, une fois, contre le bout droit de l'auberge, plateforme à droite | non | à faire |
| 3 | Maison à volet et porte, pignon au soleil | (815–1 130, 375–550) | jour | absent | fort | réutiliser | modèle `maison`, une fois, devant la tour | non | à faire |
| 4 | Four à dôme, atelier voûté et auvent | (955–1 355, 465–710) | jour | absent | fort | réutiliser | modèle `four`, une fois, sur la terrasse basse | non | à faire |
| 5 | Bâtiment bas derrière la tour, deux pans de toit et un bout de mur à droite, un toit à gauche | (980–1 165, 325–415) et (835–890, 272–310) | jour | absent | moyen | réutiliser | modèle `maison` une seconde fois, tournée, le mur nu vers la vue | non | à faire |
| 6 | Verdure qui déborde du toit derrière la maison | (900–930, 375), (1 040–1 150, 370–410) | jour | absent | faible | réutiliser | deux `bush` de 0,8 m derrière le faîte | non | à faire |
| 7 | Cour de dalles claires irrégulières, joints d'herbe | (380–880, 440–610) | jour | absent | fort | réutiliser | genre `yard` ; les dalles dessinées demandent une texture, voir la reprise | oui | à faire |
| 8 | Dallage de la terrasse du four | (800–1 420, 600–760) | jour | absent | fort | réutiliser | genre `yard` sur une `terrace` plus basse que la cour | non | à faire |
| 9 | Muret bas et courbe au bord de la cour, un ou deux rangs de pierres | (240–800, 500–640) | jour | absent | fort | réutiliser | genre `wall`, 0,3 à 0,5 m | non | à faire |
| 10 | Muret de la terrasse du four, grosses pierres rondes bien rangées, en L | (790–1 430, 640–770) | jour | absent | fort | réutiliser | genre `wall`, 0,5 m | non | à faire |
| 11 | Mur de soutènement entre la cour et le four, couronné de terre et d'herbe | (825–1 030, 570–640) | jour | absent | moyen | réutiliser | genre `wall`, 0,9 m | non | à faire |
| 12 | Trois marches de pierre, de la cour à la terrasse | (795–880, 605–645) | jour | absent | moyen | réutiliser | genre `step` trois fois, 1,2 m de large | non | à faire |
| 13 | Muret et plate-bande au pied de l'aile et de l'olivier | (245–480, 480–520) | jour | absent | moyen | réutiliser | `wall` de 0,4 m, `bed` et `tuft` | non | à faire |
| 14 | Deux murets de pierre blanche qui descendent la pente de droite | (985–1 536, 320–620) | jour | absent | moyen | réutiliser | genre `wall`, 0,6 m, le long des cyprès | non | à faire |
| 15 | Borne ou auge grise au bord de la cour | (692, 573) | jour | absent | faible | réutiliser | un `block` de 0,4 m | non | à faire |
| 16 | Rochers et bois mort au pied du mur, entre l'auberge et la tour | (735–815, 435–460) | jour | absent | faible | réutiliser | `rubble`, un `rod` couché | non | à faire |

### Ce qui vit dans la cour

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 17 | Longue table de bois, plateaux de nougat doré, seconde table derrière | (705–808, 460–495) | jour et nuit | absent | fort | code | genre `table` : plateau de 2,4 × 0,8 m à rebord, quatre pieds, deux aplats dorés | oui | à faire |
| 18 | Charrette à bras, une roue à rayons, chargée d'un sac | (735–802, 487–523) | jour | absent | fort | réutiliser | genre `cart`, 1,6 m | non | à faire |
| 19 | Table basse de séchage, deux cadres de nougat | (900–985, 615–660) | jour et nuit | absent | fort | code | genre `table`, 1,6 × 1,1 × 0,6 m | oui | à faire |
| 20 | Établi et caisses sous l'auvent, plateaux dorés | (975–1 032, 598–650) | jour et nuit | absent | moyen | code | `table` et une caisse en `rod` | oui | à faire |
| 21 | Pile de claies de bois, une dizaine, nougat sur la dernière | (1 195–1 260, 645–707) | jour | absent | fort | code | genre `crates` : cadres de 0,9 m empilés sur 0,9 m, un aplat doré | oui | à faire |
| 22 | Grande jarre à anses devant le premier pilier ; deux ou trois au fond de la troisième arche | (488, 463), (690–720, 425–450) | jour | absent | fort | réutiliser | genre `pot`, 0,6 à 0,9 m, sans plante | non | à faire |
| 23 | Jarre couchée ou panse seule, à droite du dôme | (1 373, 668) | jour | absent | faible | réutiliser | un `pot`, 0,6 m | non | à faire |
| 24 | Bancs, table ronde et chaudron sous les deux premières arches | (445–470, 435–455), (530–595, 410–445) | jour et nuit | absent | moyen | réutiliser | deux `bench`, un `pot` sombre, une petite `table` | non | à faire |
| 25 | Herbes et buissons au pied des piliers, de la maison et du mur | (510, 465), (745, 455), (820–850, 520–535), (945, 545) | jour | absent | faible | réutiliser | `tuft`, `bush` de 0,3 m | non | à faire |

### Arbres, lavande et garrigue

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 26 | Neuf cyprès en file, qui descendent vers la droite, les plus grands au milieu | (1 017, 1 070, 1 115, 1 167, 1 228, 1 293, 1 372, 1 477 et 1 508 ; pieds de 340 à 525) | jour | absent | fort | réutiliser | genre `cypress`, 4 à 8 m ; la fiche PDF les nomme : ils « annoncent le changement de paysage » | non | à faire |
| 27 | Bande de lavande au pied des cyprès, entre les deux murets | (1 160–1 536, 390–590) | jour | absent | fort | réutiliser | genre `bed`, 1,5 à 2 m de large, 0,6 m de haut | non | à faire |
| 28 | Premier plan de lavande : grosses touffes à gauche et en bas à droite | (0–400, 380–864), (1 090–1 536, 720–864) | jour | absent | fort | réutiliser | `bed` serré et haut (0,7 m) devant la vue ; le flou, lui, est un effet de l'appareil photo | non | à faire |
| 29 | Épis flous collés à l'objectif | (270, 500–800) et alentour | jour et nuit | absent | faible | écarté | effet de l'appareil photo ; la lavande du n° 28 tient sa place | non | écarté |
| 30 | Deux gros buissons de lavande nette, à droite | (1 390–1 536, 720–800) | jour | absent | moyen | réutiliser | deux `bed` ronds, 1,2 m | non | à faire |
| 31 | Olivier taillé devant l'aile, tronc nu | (345–440, 385–490) | jour | absent | fort | réutiliser | genre `olive`, 2,5 m ; cache la jonction de l'aile et de la première arche | non | à faire |
| 32 | Grands oliviers derrière l'aile | (0–120, 265–400), (85–275, 210–350) | jour | absent | fort | réutiliser | genre `olive`, 4 et 5 m | non | à faire |
| 33 | Deux arbustes gris-vert, port d'olivier nain, au bord de la cour | (462–585, 488–590), (605–765, 570–705) | jour | absent | fort | réutiliser | `olive` de 1,6 et 2 m | non | à faire |
| 34 | Gros arbustes entre la maison et le four, et à droite du dôme | (1 058–1 230, 415–500), (1 310–1 480, 460–670) | jour | absent | fort | réutiliser | `olive` de 2,2 et 3 m | non | à faire |
| 35 | Arbuste au pied de l'aile, à gauche | (95–195, 468–530) | jour | absent | moyen | réutiliser | `bush`, 1,2 m | non | à faire |
| 36 | Buissons ronds de garrigue à l'avant, dont un gros devant la terrasse du four | (910–1 065, 685–790), (865–940, 775–835), (740–815, 730–770), (1 425–1 536, 665–730) | jour | absent | fort | réutiliser | `bush`, 0,5 à 1,4 m, une dizaine | non | à faire |
| 37 | Ciste ou bruyère rose dans l'herbe | (355–520, 590–680) | jour | absent | faible | réutiliser | `bush` et `bed`, teinte rose | non | à faire |
| 38 | Herbe sèche, terre ocre, gros cailloux clairs | tout l'avant (480–1 536, 540–864) | jour | partiel : le sol du carreau | fort | réutiliser | `rubble`, `tuft` et quelques `block` de 0,3 à 0,6 m, sur une nappe de terre ocre | non | à faire |
| 39 | Coteau de chênes et d'oliviers espacés, une soixantaine | (0–880, 70–290) | jour | partiel : les vrais arbres, bois fermé d'après `lieux.md` | fort | réutiliser | retirer le bois par `land`, puis `olive` de 3 à 6 m, clairsemés | non | à faire |
| 40 | Deux parcelles de lavande sur le coteau et derrière | (305–600, 255–300), (600–890, 195–255) | jour | partiel | fort | réutiliser | `land.crops`, lavande en rangs vers le fond | non | à faire |
| 41 | Lavande qui ondule au vent (fiche PDF) | n° 27, 28, 30, 40 | jour et nuit | présent pour les cultures du jeu, à vérifier pour `bed` | moyen | réutiliser | le vent du moteur | non | à faire |

### Le lointain

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 42 | Vallée de champs blonds, bandes de lavande, haies et bosquets | (985–1 536, 180–480) | jour | partiel : la vraie vallée | fort | réutiliser | champs du carreau, `land.crops` en complément : blé et lavande | non | à faire |
| 43 | Village perché et son clocher, sur une colline ronde | (1 350–1 465, 88–115) | jour et nuit | partiel : une colline bâtie à 4 km, selon `lieux.md` | fort | code | si le vrai lieu ne suffit pas : une trentaine de blocs roses serrés et un clocher sur la colline | oui | à faire |
| 44 | Collines : longue crête boisée à barre de roche claire, montagnes bleues derrière | (90–760, 85–160), (985–1 536, 85–110) | jour | partiel : le vrai relief, à vérifier | fort | réutiliser | le lointain du moteur, brume bleue | non | à faire |

### De nuit

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 45 | Petite flamme sur la cheminée du four, jours de la cheminée éclairés | (1 275, 455), (1 240–1 305, 480) | nuit | absent | fort | code | une flamme de 0,4 m en `glow`, deux `pane` | non | à faire |
| 46 | Foyer du four visible par la porte, braises et flammes ; il « pulse doucement » (fiche PDF) | (1 095, 620) | jour : éteint ; nuit | absent | fort | code | `glow` orange de 0,6 m devant la porte du modèle, intensité lente entre 0,8 et 1, une `lamp` et un `spill` sur le dallage | oui | à faire |
| 47 | Trois arches dorées du dedans : trois appliques au fond, deux dehors | (445–725, 365–465) ; appliques (497, 407), (577, 403), (683, 393), (737, 406) | nuit | absent | fort | réutiliser | trois `bulbs` à 1,9 m sur le mur du fond, une à droite de la troisième arche ; une lampe par arche ; `spill` sur le seuil | non | à faire |
| 48 | Fenêtres allumées de l'auberge : celle de l'aile, celle du mur de droite, une sur le pignon gauche | (306, 435), (819, 358), (130, 428) | nuit | absent | fort | réutiliser | trois `pane` ; le second volet du pignon reste fermé | non | à faire |
| 49 | Appliques de l'aile et du mur de droite | (146, 432), (260, 442), (797, 368) | nuit | absent | fort | réutiliser | trois `bulbs`, une lampe à l'angle de l'aile | non | à faire |
| 50 | Lampe de la tour, dans l'ouverture ; fenêtres du milieu et du bas allumées, celle du haut faible | (962, 123), (965, 241), (900, 328), (903, 152) | nuit | absent | fort | réutiliser | une ampoule forte à y 9,8 et sa lampe ; trois `pane` | non | à faire |
| 51 | Maison : applique près du volet, applique au pignon, porte éclairée, seuil doré | (833, 467), (1 025, 478), (925, 500) | nuit | absent | fort | réutiliser | deux `bulbs`, `lit` devant la porte, `spill` | non | à faire |
| 52 | Cyprès éclairés d'en bas, sept des neuf | (1 115, 355), (1 165, 380), (1 228, 400), (1 293, 432), (1 372, 465), (1 477, 520) | nuit | absent | fort | réutiliser | six `lamp` au pied, à demi cachées | non | à faire |
| 53 | Lueurs au pied de l'olivier, des arbustes et des plates-bandes | (45, 385), (390, 480), (525, 585), (1 375, 640), (260, 490) | nuit | absent | moyen | réutiliser | cinq `lamp` faibles | non | à faire |
| 54 | Lumière chaude sur la cour devant les arches, bleue ailleurs | (430–760, 455–520) | nuit | absent | moyen | réutiliser | `spill` large et faible | non | à faire |
| 55 | Village perché allumé, hameaux dans la vallée et sur la crête de gauche | (1 350–1 465, 95–130), (1 215–1 250, 200), (1 310–1 360, 180), (300–430, 145), (520–550, 90–105) | nuit | partiel : les vraies fenêtres | fort | réutiliser | matériau `building` ; quelques points sur les blocs du n° 43 | non | à faire |
| 56 | Balises allumées vers le sud à l'ouverture du couloir d'envol (fiche PDF ; la photo n'en montre pas) | — | nuit | absent | faible | plus tard | dépend du départ des abeilles, commun à toutes les haltes | non | à faire |
| 57 | Pleine lune, ciel bleu nuit | (1 346, 40) | nuit | absent : ciel violet | moyen | écarté | OshOEz, le 2026-12-28 : le ciel de nuit du jeu reste tel quel, commun à toute la ligne | non | écarté |

## Les places

Aucune place n'est écrite : elles se mesurent aux étapes 2 et 4. Ce que la photo impose :

- la vue est prise de haut, devant et à gauche ; l'horizon passe au-dessus du toit de l'auberge ;
- l'auberge traverse la moitié gauche et fuit vers la droite ; son pignon gauche et sa façade se voient, son dos jamais ;
- la tour est contre le bout droit de l'auberge ; elle seule dépasse l'horizon ; la maison cache son pied ;
- la maison est devant la tour, tournée d'environ un quart de tour par rapport à l'auberge : façade vers la cour, pignon à droite ;
- le four est le plus proche de l'œil et le plus bas ; sa porte regarde l'avant gauche, son dôme est à droite ;
- la cour reste vide au milieu : la table et la charrette sont au fond, contre la maison ;
- les cyprès partent de derrière la tour et descendent jusqu'au bord droit.

```json
{}
```

## Ce qui jure, sans être un manque

| | Constat, avant le placement | Correction |
|---|---|---|
| Échelle | La tour est réglée sur la photo : 12 m, contre 14 à 16 m dans les autres villages, et son ouverture ne fait que 1,1 m | L'Architecte tranche avec `scale` ; à 1,45 fois, l'ouverture atteint 1,6 m mais la tour écrase l'auberge |
| Taille | L'auberge seule fait 22,5 m : avec le four devant, le village dépasse le cercle de 17 m | La photo a le droit de dépasser |
| Pierre | Quatre modèles, quatre images : le four est plus pâle, l'auberge plus tachée d'ocre | Teinter vers `#D8C29D` |
| Budget | Les quatre modèles et une seconde maison : environ 19 000 triangles avant l'habillage | — |

## Plus tard, par Meshy

| N° | Élément | Image à fournir ou à générer | Crédits estimés | Autres villages qui s'en serviraient |
|---|---|---|---|---|
| 17, 19, 20 | Table à nougat, cadres dorés | recadrage de la table basse (900–985, 615–660) | 34 | les villages à atelier ou à marché |
| 21 | Pile de claies | recadrage (1 195–1 260, 645–707) | 34 | Valensole, pour le séchoir |

## Ce qui n'est pas vérifié

- Les modèles n'ont été vus que dans `facades.mjs`, pas dans le jeu.
- Les niveaux, les tailles et les nombres sont lus à l'œil, sans hauteur : l'Architecte les mesure.
- Les lieux de `lieux.md` n'ont pas été confrontés à cette liste.

## Les tours

| Tour | Manques d'effet fort | Faits | Triangles et appels de dessin |
|---|---|---|---|
| Aucun : inventaire et quatre bâtiments, le 2026-12-29 | | | |
