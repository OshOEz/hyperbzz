# Les Trois Restanques (02-coteaux) : fiche d'habillage

Ce que montre la photo, ce que montre le jeu, et le sort de chaque écart. Tenue par le skill `creer-village`. Étapes 1 et 3 faites le 2026-12-29 ; rien n'est posé dans le jeu. Sauf mention contraire, les sorts sont des choix de l'agent.

- **Ligne et lieu** : halte de `lyon-valensole`, entre Tain-l'Hermitage et Valence ; à choisir à l'étape 2. Trois lieux sont déjà notés dans [lieux.md](lieux.md), les vignes de Gervans en tête
- **Bâtiments** (pièce, modèle, crédits) : Tour des Terrasses, d'après la pièce ; auberge, maison longue, cabanon et escalier refaits d'après la photo ; `village-coteaux-{auberge,tour,maison-longue,cabanon,escalier}.glb`, vus sur leurs quatre côtés. 170 crédits dépensés
- **Dernière comparaison** : aucune

## Les pièces

Ouvertes de jour et de nuit, bords mesurés au pixel (images de 1 024 px). Aucune n'est coupée : les bords droits sont de vrais angles de mur, et tous les pieds sont plats.

| Pièce | Bord droit, à gauche et à droite | Face à la photo | Image retenue | Crédits |
|---|---|---|---|---|
| 01 Auberge du Coteau | 27 %, 56 % | loggia à une seule baie au lieu de trois, sans porte au fond ; porche de droite absent ; quatre fenêtres sur le côté droit, que la photo ne montre pas | refaite, `auberge-fond.png` | 4 + 30 |
| 02 Tour des Terrasses | 59 %, 37 % | la même : fût, trois cordons, plateforme sur consoles, escalier au pied. Une ouverture en haut au lieu de deux | la pièce | 30 |
| 03 Maison de vigneron | 46 %, 45 % | porte et volet sur le pignon ; sur la photo, les cinq maisons ont la porte sur le long pan, sous la gouttière | remplacée par deux modèles, ci-dessous | — |
| Maison longue, basse, à volet et porte | — | la photo en montre une, à gauche de l'auberge | faite, `maison-longue-opaque.png` | 4 + 30 |
| Cabanon, presque cubique, volet au-dessus de la porte | — | la photo en montre quatre | faite deux fois, `cabanon-opaque.png` | 8 + 30 |
| 04 Mur-escalier | 36 %, 41 % | bloc de cinq marches ; sur la photo, une volée droite d'une quinzaine de marches, flanquée d'un mur à redans | refaite, `escalier-opaque.png` | 4 + 30 |
| **Total** | | | | **170** |

Les images sont refaites avec `image_to_image`, modèle `nano-banana-3`, depuis la photo recadrée (`*-cadrage.png`). Deux retouches :

- **Cabanon** : la première image était un tiers trop haute ; la seconde a les proportions de la photo (mur haut des trois quarts du pignon).
- **Auberge** : le fond de la loggia était percé et la photo de nuit y montre un mur éclairé ; il a été rebouché par calcul avec la pierre du mur voisin.

Les longs murs de soutènement n'ont pas de modèle : ils se font par le code (genres `wall` et `terrace`), à la longueur du terrain.

### Les modèles

| Modèle | Largeur × hauteur × profondeur | Triangles (limite) | Poids | Porte |
|---|---|---|---|---|
| `village-coteaux-auberge.glb` | 17,58 × 6,10 × 8,49 m | 8 000 (8 000) | 796 Ko | 1,6 m sous la loggia ; portail cintré de 2,25 m |
| `village-coteaux-tour.glb` | 5,39 × 16,00 × 6,18 m, plateforme comprise | 4 000 (4 000) | 688 Ko | 1,65 m, en haut |
| `village-coteaux-maison-longue.glb` | 5,62 × 3,60 × 4,25 m | 1 986 (2 000) | 679 Ko | 1,8 m |
| `village-coteaux-cabanon.glb` | 4,73 × 4,00 × 5,16 m | 2 000 (2 000) | 538 Ko | 1,55 à 1,6 m |
| `village-coteaux-escalier.glb` | 5,80 × 3,20 × 1,66 m | 3 000 (3 000) | 660 Ko | aucune ; 17 marches de 0,19 m |

Toutes les façades regardent +Z. Aucun trou vu.

- **Auberge** : le portail dépasse 1,9 m, exprès : c'est un « grand seuil » à deux battants, et le baisser à 1,9 m mettrait la porte de la loggia à 1,35 m. Sol de la loggia et du porche à y 0,22 ; mur du fond à z −3,3 ; façade à z 3,8 ; porte et fenêtre de la
  loggia sur le côté du corps principal, à x −4,6. Dos : cinq volets et un mur nu, que la photo ne montre pas.
- **Tour** : plateforme à y 13,7, elle avance jusqu'à z 3,1 ; porte à z −0,3. Les quatre faces sont bonnes.
- **Maison longue** : porte à x 1,2, volet à x −1, fente et lucarne sur le pignon gauche. Dos nu.
- **Cabanon** : porte et volet au milieu de la façade ; fenêtre et lucarne sur le pignon gauche ; une fenêtre au dos. Le brut donnait une porte de 1,15 m pour 4 m de haut, comme la photo, où ces portes sont minuscules. Le linteau a été remonté par un étirement du brut
  (commande dans `SOURCES.md`) ; largeur, faîte et profondeur n'ont pas changé, la gouttière est remontée de 0,2 m environ.
- **Escalier** : il monte vers +X ; le mur à redans est la façade, comme sur la photo. Plein jusqu'au sol : à enterrer dans la pente. Le côté arrière est ouvert et montre les mêmes blocs.

### Ce qui s'écarte encore de la photo

| Modèle | Écart | Effet | Correction proposée |
|---|---|---|---|
| Auberge | tuiles rouge brique et propres ; brunes, tachées de mousse verte sur la photo | moyen | teinte de la pièce dans la fiche de style |
| Auberge | pierre plus pâle et plus grise que le granit miel de la photo | moyen | teinter vers `#A09786`, puis chauffer |
| Tour | pas d'ouverture sur la face gauche ; pierre trop régulière, sans trous ni socle de gros blocs éboulés ; fût droit, celui de la photo s'amincit un peu | moyen | un `pane` et un cadre sombre à gauche ; `rubble` et `bush` au pied |
| Maison longue | tuiles plus grosses et plus ondulées que sur la photo | faible | aucune |
| Cabanon | porte plus grande que sur la photo ; volet du haut à peu près carré, il est haut et étroit sur la photo | faible | aucune |
| Escalier | volée parfaitement droite et neuve ; marches usées et inégales sur la photo | faible | `tuft` et `bush` sur les bords |

## Le lieu : ce que la photo exige

À vérifier à l'étape 2 sur les vrais carreaux ; `lieux.md` a déjà mesuré Gervans, Crozes et l'Hermitage avec une liste proche de celle-ci.

1. **Un coteau raide qui monte vers la gauche et vers le fond**, coupé en terrasses : sept niveaux visibles (plus bas).
2. **Un grand fleuve à droite**, bien plus bas, qui part du bord droit et s'enfonce vers le centre en tournant à gauche.
3. **Une plaine sur l'autre rive**, avec un bourg ancien et son clocher à mi-distance, et des alignements d'arbres sur la berge.
4. **Des collines bleues** en deux ou trois plans, longues et douces, tout à droite et au centre ; la plus haute à droite du milieu.
5. **La vue dégagée** à droite ; la crête du coteau ferme la gauche, la tour seule sur le ciel.
6. **La lumière du soir**, venue de la droite et de l'avant : les façades de droite sont dorées, les pignons de gauche dans l'ombre.

### Les niveaux visibles

De bas en haut, lus à l'œil. Entre parenthèses, les pixels de la photo de 1 536 px. **À mesurer par l'Architecte**, hauteurs comprises.

| Niveau | Ce qu'il porte | Ce qui le tient |
|---|---|---|
| 0 | verger en fleurs, tout l'avant ; vigne en rangs du coin droit (1 210–1 536, 700–860) | rien de visible |
| 1 | bande de vigne (940–1 300, 690–780) et l'esplanade du cabanon bas (1 210–1 400, 700–720) | mur oblique (1 080–1 405, 710–800) |
| 2 | oliveraie et sentier pavé, de l'escalier au cabanon bas (870–1 230, 620–710) | mur (860–1 240, 640–755) |
| 3 | grande terrasse de vigne sous l'auberge, deux rangs (280–940, 510–620) ; à droite, vigne du cabanon de droite (1 060–1 240, 500–555) | le plus long mur (280–955, 570–690) ; à droite (1 030–1 235, 545–585) |
| 4 | banquette étroite, un rang de vigne et des buissons (80–760, 485–540) | mur bas (80–620, 520–600) |
| 5 | **l'auberge et la maison longue**, cour dallée ; bastion arrondi à droite, que contourne l'escalier ; le cabanon de droite est un peu plus bas | mur droit (75–765, 478–515), bastion (810–970, 465–520) |
| 6 | deux rangs de vigne derrière l'auberge (55–640, 290–360) ; vigne en pente à droite (905–1 045, 365–430) | mur (60–410, 355–400) et (868–925, 355–385) |
| 7 | vigne palissée, **cabanon haut, tour** ; le cabanon du centre droit (730–812, 273–322) est entre 6 et 7 | mur (30–620, 250–305) |
| Crête | lande, buissons, chênes, cyprès, sur le ciel | la pente naturelle |

**La montée** : une grande diagonale du bas centre (770, 735) au milieu droit (1 050, 560), une quinzaine de marches ; un palier ; une volée de six ou sept marches vers le cabanon de droite (950–1 040, 515–555) ; une volée basse qui tourne à gauche au pied du bastion (945–990, 535–555) ;
puis cinq marches à travers le mur jusqu'au portail (755–820, 482–505). Au-dessus de l'auberge, aucun escalier ne se voit.

## L'organisation

*À écrire par l'Architecte (étape 4).*

## Le plan

*À écrire par l'Architecte (étape 4).*

## Les matières

*À mesurer par l'Architecte (étape 4).* La fiche PDF donne cette palette : granit chaud `#A09786`, terre cuite `#A46047`, vert vigne `#667347`, fleur de verger `#EEE5D9`, bleu du Rhône `#637783`.

## Les éléments

OshOEz, le 2026-12-28 : quand la photo et le vrai terrain se contredisent, la photo gagne. Aucune ligne n'est donc écartée à cause du lieu.
`Genre` : une forme de `build/dressing.ts`, existante ou à écrire. Les tailles sont lues à l'œil ; l'Architecte les remesure.

### Les bâtiments, les murs et la montée

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Auberge à deux niveaux : portail cintré, trois arcs aveugles, loggia à gauche, porche à droite | centre (383–915, 303–482) | jour | absent | fort | réutiliser | modèle `auberge`, une fois, angle avant gauche vers la vue | non | à faire |
| 2 | Tour élancée, plateforme en saillie tournée vers le fleuve, escalier au pied | crête (425–523, 36–265) | jour | absent | fort | réutiliser | modèle `tour`, plateforme à droite | non | à faire |
| 3 | Seconde ouverture en haut de la tour, face gauche | (447–455, 45–60) | jour et nuit | absent | faible | code | cadre sombre de 0,5 × 0,8 m, `pane` la nuit | non | à faire |
| 4 | Blocs éboulés et rocher au pied de la tour | (425–445, 230–262) | jour | absent | moyen | réutiliser | `rubble` et quelques `block` de 0,5 à 1 m, `bush` entre eux | non | à faire |
| 5 | Maison longue, volet et porte, pignon à fente | gauche (66–265, 358–472) | jour | absent | fort | réutiliser | modèle `maison-longue`, une fois | non | à faire |
| 6 | Quatre cabanons : crête, derrière l'auberge, à droite sur le fleuve, en bas à droite | (193–300, 167–237), (730–812, 273–322), (998–1 114, 428–506), (1 205–1 383, 590–710) | jour | absent | fort | réutiliser | modèle `cabanon`, quatre fois ; celui du bas élargi au pignon (`scale` 1 × 0,85 × 1,2) | non | à faire |
| 7 | Porte cintrée du cabanon de derrière l'auberge | (793, 312) | jour | absent | faible | plus tard | la porte du modèle est droite ; invisible à cette distance | non | à faire |
| 8 | Longs murs de pierre sèche, sept rangs, un peu courbes, couronnés de grosses pierres plates | voir « Les niveaux » | jour | absent | fort | réutiliser | terrain modelé, puis `wall` de 1 à 2,5 m contre chaque marche ; c'est la silhouette du village, la fiche PDF la nomme en premier | non | à faire |
| 9 | Bastion arrondi au bout de la terrasse de l'auberge | (810–970, 465–520) | jour | absent | fort | réutiliser | genre `terrace` ou `wall` en arc de cercle | non | à faire |
| 10 | Grande volée d'escalier en diagonale, mur à redans à droite | (770–1 055, 560–740) | jour | absent | fort | réutiliser | modèle `escalier`, une fois ; il coupe les murs des niveaux 2 et 3 | non | à faire |
| 11 | Volée haute, six ou sept marches | (950–1 040, 515–555) | jour | absent | fort | réutiliser | modèle `escalier` enterré à moitié | non | à faire |
| 12 | Volée basse tournante au pied du bastion ; cinq marches devant le portail | (945–990, 535–555) et (755–820, 482–505) | jour | absent | moyen | code | genre `stairs` prévu pour la Durance, volées de quatre et cinq marches | non | à faire |
| 13 | Cour dallée claire de la maison longue à la loggia, qui passe devant le portail | (215–760, 465–482) | jour | absent | fort | réutiliser | genre `yard`, bande de 4 à 6 m | non | à faire |
| 14 | Sentier pavé, de l'escalier au cabanon bas, et son esplanade | (1 040–1 240, 635–700), (1 290–1 380, 705–720) | jour | absent | moyen | réutiliser | genre `path`, 1 à 1,5 m, puis `yard` | non | à faire |
| 15 | Toits de tuiles brunis, taches de mousse | partout | jour | absent | moyen | code | teinte par pièce dans la fiche de style | non | à faire |

### Ce qui vit autour des murs

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 16 | Fauteuils, canapé et table en osier sous la loggia | (430–590, 455–477) | jour et nuit | absent | fort | code | genre `wicker` : assise, dossier courbe et accoudoirs de 0,7 m, quatre fauteuils et une table basse | oui | à faire |
| 17 | Grandes jarres et pots de terre cuite, une douzaine, le long de la façade et du bastion | (455, 465), (620–700, 465), (770–800, 470), (870–920, 460) | jour | absent | fort | réutiliser | genre `pot`, 0,3 à 0,8 m | non | à faire |
| 18 | Arbustes en pot et massifs au pied de la façade | (610–870, 455–482) | jour | absent | moyen | réutiliser | `pot` avec `bush`, 0,4 à 1 m | non | à faire |
| 19 | Plante suspendue et petite treille à l'angle de la loggia ; touffe accrochée près du portail | (605, 420), (630, 450), (775, 433) | jour | absent | faible | réutiliser | genre `vine`, 1,5 m ; un `bush` de 0,3 m au mur | non | à faire |
| 20 | Pots, billot et pierres devant la maison longue ; buisson contre son mur | (165–210, 450), (270, 458) | jour | absent | moyen | réutiliser | trois `pot`, un `bush` de 0,9 m | non | à faire |
| 21 | Buissons, pots et pierre de seuil au pied des cabanons de droite et du bas | (1 010–1 060, 490), (1 355–1 390, 690) | jour | absent | moyen | réutiliser | `bush` de 0,4 à 0,8 m, `pot` | non | à faire |
| 22 | Grimpante jaune et fleurie sur le mur, à gauche du cabanon bas | (1 235–1 280, 640–690) | jour | absent | moyen | réutiliser | genre `vine`, 1,8 m, teinte paille | non | à faire |
| 23 | Rosiers et massifs gris-rose au pied de l'escalier | (965–1 000, 660–690), (1 085–1 110, 625–660) | jour | absent | faible | réutiliser | `bed` et `bush`, teintes grises et roses | non | à faire |
| 24 | Rochers dans l'oliveraie | (1 095–1 140, 650–665) | jour | absent | faible | réutiliser | genre `rubble` ou `cairn` | non | à faire |

### Vignes, vergers et arbres

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 25 | Vignes en rangs le long des terrasses : ceps bas à tronc nu, houppe de feuilles tombantes, un cep par mètre | niveaux 3, 4 et 6 | jour | absent | fort | code | genre `vineyard` : tronc de 0,5 m en `rod`, touffe de feuilles de 0,6 m, le long d'une `line` ; le code culture `VRC` ne donne aujourd'hui aucun rang de vigne à cette échelle, à vérifier | oui | à faire |
| 26 | Vigne palissée du haut, piquets de bois clair tous les deux ceps | niveau 7 (40–650, 215–280) | jour | absent | moyen | code | option de `vineyard` : piquets de 1,3 m | non | à faire |
| 27 | Vigne du bas à droite, quatre rangs serrés qui fuient vers le fleuve | (1 210–1 536, 705–850) | jour | absent | fort | code | `vineyard`, quatre lignes parallèles | non | à faire |
| 28 | Oliviers gris-bleu : trois gros à l'avant, un groupe entre la maison longue et la loggia, un isolé au-dessus | (735, 645), (1 040, 630), (1 155, 600), (1 085, 715) ; (330, 410), (400, 445) ; (125, 270) | jour | absent | fort | réutiliser | genre `olive`, 2 à 4 m, une quinzaine | non | à faire |
| 29 | Verger en fleurs blanches, houppes serrées, tout l'avant | (400–1 200, 670–864) | jour et nuit | absent | fort | réutiliser | genre `almond`, 2 à 3 m, une vingtaine en contrebas ; c'est le premier plan de la photo | non | à faire |
| 30 | Un arbre blanc isolé à gauche, sur la terrasse 6 | (25, 280) | jour | absent | faible | réutiliser | `almond`, 2 m | non | à faire |
| 31 | Buissons verts et jaunes mêlés au verger | (600–760, 690–850), (90–280, 590–680) | jour | absent | moyen | réutiliser | `bush` de 1 à 1,8 m | non | à faire |
| 32 | Cyprès : deux à gauche de la tour, un à droite, cinq sur la pente du fleuve | (350, 190), (372, 190), (722, 262) ; (1 025, 390), (1 305, 520), (1 321, 517), (1 407, 555), (1 517, 670) | jour | absent | fort | réutiliser | genre `cypress`, 3 à 7 m | non | à faire |
| 33 | Chênes et pins ronds sur la crête | (30, 160), (90, 175), (150, 168), (622, 247), (685, 265) | jour | absent | moyen | réutiliser | `olive` au vert plus sombre, 3 à 5 m | non | à faire |
| 34 | Lande de la crête : buissons bruns, dorés et verts | (0–440, 170–240), (510–720, 235–300) | jour | absent | moyen | réutiliser | `bush` serrés, `tuft` | non | à faire |
| 35 | Pente boisée qui descend au fleuve, oliviers et buissons | (1 110–1 536, 420–760) | jour | partiel : les vrais arbres du carreau, à vérifier | fort | réutiliser | arbres du moteur, `olive` et `bush` en complément | non | à faire |
| 36 | Grand arbre gris qui ferme le bord gauche | (0–65, 310–460) | jour | absent | moyen | réutiliser | `olive`, 5 m | non | à faire |
| 37 | Herbes sèches et fleurs jaunes au pied des murs et entre les rangs | partout | jour | absent | moyen | réutiliser | `tuft`, touffes contre les murs | non | à faire |
| 38 | Branche de fleurs blanches en très gros plan, boutons roses | coin avant gauche | jour et nuit | absent | faible | écarté | effet de l'appareil photo, collé à l'objectif ; le verger du n° 29 vient jusqu'au bord | non | écarté |
| 39 | Deux vraies abeilles : une sur la fleur, une en vol | (330, 700), (543, 667) | jour | présent : l'abeille du joueur | faible | réutiliser | l'abeille du jeu tient ce rôle | non | à faire |

### Le fleuve et le lointain

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 40 | Grand fleuve bleu, large, qui tourne vers la gauche au loin | (1 040–1 536, 355–590) | jour | partiel : le vrai Rhône, plus loin que sur la photo (`lieux.md`) | fort | réutiliser | matériau `water` ; élargir et rapprocher la rive au modelage si le lieu ne suffit pas | non | à faire |
| 41 | Berge d'en face : quai bas, alignement d'arbres ronds | (1 180–1 536, 375–490) | jour | partiel | moyen | réutiliser | arbres du moteur en file, `path` clair | non | à faire |
| 42 | Bourg ancien, murs roses et clocher | (1 320–1 536, 365–410) | jour | partiel : le vrai bâti | moyen | code | une vingtaine de blocs à toit rose, un clocher de 25 m, si le vrai lieu n'en a pas | oui | à faire |
| 43 | Plaine en champs verts et blonds, haies | (1 000–1 536, 330–460) | jour | partiel : la vraie plaine | moyen | réutiliser | champs du carreau, `land.crops` en complément | non | à faire |
| 44 | Collines bleues en trois plans | (815–1 536, 262–340) | jour | partiel : le vrai relief, à vérifier | fort | réutiliser | le lointain du moteur, brume bleue | non | à faire |
| 45 | Lointaine boucle du fleuve et sa rive boisée, à gauche | (930–1 085, 355–400) | jour | partiel | faible | réutiliser | le terrain et l'eau du carreau | non | à faire |
| 46 | Ciel bleu, nuages blancs dorés en bas | haut | jour | présent selon l'heure et le temps réels | faible | réutiliser | le ciel du moteur | non | à faire |

### De nuit

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 47 | Phare de la tour : lampe vive dans l'ouverture du haut et faisceau doré vers la droite, au-dessus du fleuve | (487, 47), faisceau jusqu'à (840, 20) | nuit | absent | fort | code | une ampoule forte à y 14,7 ; un cône translucide additif de 25 à 30 m, qui s'éteint au bout ; le repère d'arrivée des abeilles | oui | à faire |
| 48 | Lueur sous la plateforme et dans l'ouverture gauche | (450, 52), (492, 78) | nuit | absent | faible | réutiliser | un `bulbs`, un `pane` | non | à faire |
| 49 | Deux projecteurs au pied de la tour, la pierre rugueuse éclairée d'en bas | (455, 235), (487, 245) | nuit | absent | fort | réutiliser | deux `lamp` au sol | non | à faire |
| 50 | Loggia dorée : trois appliques, murs et meubles éclairés | (400–610, 390–477) | nuit | absent | fort | réutiliser | trois `bulbs` à 1,9 m sur les murs du fond et de côté, une lampe par baie, `spill` sur le sol ; la fiche PDF la nomme | non | à faire |
| 51 | Fenêtres de l'auberge : une à gauche en haut, deux à droite en haut, deux à droite en bas, une petite près du portail | façade | nuit | absent | fort | réutiliser | `pane` ; le deuxième volet du haut reste fermé et sombre | non | à faire |
| 52 | Trois arcs aveugles éclairés du dedans | (712–770, 360–393) | nuit | absent | fort | réutiliser | une petite ampoule derrière chaque appui, `lit` au fond | non | à faire |
| 53 | Applique entre les fenêtres du bas ; lampes au pied du portail et du pilier de la loggia | (823, 433), (763, 470), (600, 475) | nuit | absent | moyen | réutiliser | une `bulbs`, deux `lamp` au sol | non | à faire |
| 54 | Porche de droite éclairé | (870–915, 395–465) | nuit | absent | moyen | réutiliser | une `bulbs` sous le toit | non | à faire |
| 55 | Maison longue : deux appliques, une lampe au coin du mur, seuil doré | (173, 412), (209, 410), (140, 462) | nuit | absent | fort | réutiliser | deux `bulbs`, une `lamp`, `spill` ; fenêtre et porte restent sombres | non | à faire |
| 56 | Cabanons : deux appliques de part et d'autre de la porte, une au pignon des deux de gauche | les quatre | nuit | absent | fort | réutiliser | deux ou trois `bulbs` chacun, une lampe pour les deux de droite | non | à faire |
| 57 | Balises au ras des murs : petites lampes posées sur le couronnement ou dans l'herbe, une vingtaine | murs des sept niveaux : (232–455, 262–285), (290, 360), (352, 363), (218, 537), (280, 620), (443, 613), (600, 603), (808, 575), (1 105–1 230, 540–555), (1 190, 763)… | nuit | absent | fort | réutiliser | genre `lamp`, une tous les 5 à 8 m ; c'est ce qui dessine les terrasses la nuit. Elles s'allument **du coteau vers l'aval**, dit la fiche PDF | non | à faire |
| 58 | Escalier éclairé marche à marche | (840–1 000, 520–715) | nuit | absent | fort | réutiliser | six à huit `lamp` sur le côté des marches | non | à faire |
| 59 | Lanternes au pied des oliviers et au bord du sentier | (942, 695), (1 040, 685) | nuit | absent | moyen | réutiliser | trois `lamp`, dont une sur piquet | non | à faire |
| 60 | Lampes dans la vigne et le verger du bas | (1 050, 790), (1 360, 848) | nuit | absent | faible | réutiliser | deux `lamp` | non | à faire |
| 61 | Bourg allumé, clocher en lumière | (1 320–1 536, 365–410) | nuit | partiel : les vraies fenêtres | moyen | réutiliser | matériau `building` ; une lampe au clocher du n° 42 | non | à faire |
| 62 | Quai éclairé, longs reflets dorés dans le fleuve | (1 200–1 460, 390–490) | nuit | absent | fort | code | file de points sur la berge ; reflets en traînées verticales dans le matériau `water` | oui | à faire |
| 63 | Points de lumière au fond de la vallée | (930–1 300, 340–370) | nuit | partiel | faible | réutiliser | matériau `building`, en place | non | à faire |
| 64 | Ciel bleu nuit, bandes de nuages | haut | nuit | absent : ciel violet | moyen | écarté | OshOEz, le 2026-12-28 : le ciel de nuit du jeu reste tel quel, commun à toute la ligne | non | écarté |
| 65 | Vignes et vergers qui bougent doucement au vent (fiche PDF) | n° 25 à 29 | jour et nuit | présent pour les arbres du jeu | moyen | réutiliser | le vent du moteur, étendu aux feuilles de `vineyard` | non | à faire |

## Les places

Aucune place n'est écrite : elles se mesurent aux étapes 2 et 4. Ce que la photo impose :

- le coteau monte vers la gauche et vers le fond ; le fleuve est à droite, en bas ;
- l'auberge est au centre, au niveau 5, vue par son angle avant gauche ; elle coupe la pente et cache le pied du cabanon de derrière ;
- la tour est seule sur le ciel, à gauche de l'auberge et bien plus haut ; sa plateforme et son phare regardent le fleuve ;
- la maison longue est sur la même terrasse que l'auberge, à sa gauche ; un groupe d'oliviers les sépare ;
- l'escalier est la seule diagonale : il coupe les longs murs horizontaux et arrive sous le bastion ;
- les cabanons s'échelonnent du haut gauche au bas droit ; le dernier est le plus proche de l'œil ;
- le verger blanc ferme tout l'avant, plus bas que le premier mur.

```json
{}
```

## Ce qui jure, sans être un manque

| | Constat, avant le placement | Correction |
|---|---|---|
| Échelle | Sur la photo, la porte des cabanons fait un tiers de celle de l'auberge ; à 1,6 m, les cabanons paraîtront plus grands que sur l'image | L'Architecte règle `scale` ; ne pas descendre sous 1,6 m pour une porte |
| Taille | Des vignes du bas à la tour, le village dépasse de beaucoup le cercle de 17 m | La photo a le droit de dépasser ; tout le coteau est à modeler |
| Pierre | Les cinq modèles viennent de cinq images : la maison longue est plus claire, la tour plus brune | Teinter vers `#A09786` |
| Budget | Auberge, tour, maison longue, quatre cabanons, deux escaliers : environ 28 000 triangles avant l'habillage. Les ceps, plusieurs centaines, coûteront plus que les bâtiments | Compter `vineyard` dès sa première version |

## Plus tard, par Meshy

| N° | Élément | Image à fournir ou à générer | Crédits estimés | Autres villages qui s'en serviraient |
|---|---|---|---|---|
| 16 | Fauteuil en osier | recadrage de la loggia, trop flou : à générer | 34 | les villages à terrasse ou à café |
| 25 | Cep de vigne | recadrage d'un cep (1 000, 730) | 34 | tous les villages viticoles |

## Ce qui n'est pas vérifié

- Les modèles n'ont été vus que dans `facades.mjs`, pas dans le jeu.
- Les niveaux, les tailles et les nombres sont lus à l'œil, sans hauteur : l'Architecte les mesure.
- Les lieux de `lieux.md` n'ont pas été confrontés à cette liste.
- Le rendu des vignes du moteur n'a pas été regardé ; le n° 25 suppose qu'il n'en a pas en rangs.

## Les tours

| Tour | Manques d'effet fort | Faits | Triangles et appels de dessin |
|---|---|---|---|
| Aucun : inventaire et cinq bâtiments, le 2026-12-29 | | | |
