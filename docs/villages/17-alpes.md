# Le Départ des Cimes (17-alpes) : fiche d'habillage

Ce que montre la photo, ce que montre le jeu, et le sort de chaque écart. Tenue par le skill `creer-village`. Étapes 1 et 3 faites le 2026-12-29, photo mesurée le même jour ; rien n'est posé dans le jeu. Sauf mention contraire, les sorts sont des choix de l'agent.

- **Ligne et lieu** : aucune ligne construite. L'agent propose le pied sud-ouest du **Roc de Chère, lac d'Annecy**, à environ 5 km au sud de la halte d'Annecy (section « Le lieu »)
- **Bâtiments** (pièce, modèle, crédits) : auberge et deux chalets refaits d'après la photo, tour et hangar d'après les pièces ; `village-alpes-{auberge,tour,hangar,chalet-bas,chalet-long}.glb`, vus sur leurs quatre côtés. **158 crédits dépensés**
- **Reste à faire avant la pose** : l'étape 4 (organisation, relief, places), par un Architecte neuf. Aucune 3D ne manque
- **Dernière comparaison** : aucune

## Les pièces

| Pièce | Sort | Pourquoi | Crédits |
|---|---|---|---|
| 01 Auberge | refaite depuis la photo recadrée | coupée net au bord droit de l'image | 4 + 30 |
| 02 Tour et sa plateforme | servie telle quelle | entière, et proche de la photo | 30 |
| 03 Chalet | non servie | ne ressemble à aucune maison de la photo | 0 |
| 04 Hangar et sa rampe | servi tel quel | entier, et proche de la photo | 30 |
| Chalet bas, chalet long | refaits depuis la photo, les deux sur une seule image | la photo montre deux sortes de chalets : porte sous le pignon, porte sous la gouttière | 4 + 30 + 30 |
| **Total** | | | **158** |

### Les modèles

| Modèle | Largeur × hauteur × profondeur | Triangles | Poids | Porte |
|---|---|---|---|---|
| `village-alpes-auberge.glb` | 11,86 × 8,90 × 11,55 m | 7 998 | 1 012 Ko | sur +Z, au milieu, 1,8 m environ |
| `village-alpes-tour.glb` | 7,19 × 12,00 × 5,81 m, plateforme comprise | 5 996 | 782 Ko | sur +Z, 1,9 m environ ; plateforme vers +X |
| `village-alpes-hangar.glb` | 4,93 × 5,60 × 10,35 m, rampe comprise | 4 000 | 733 Ko | sur +Z ; la rampe descend jusqu'à z 4,8 |
| `village-alpes-chalet-bas.glb` | 7,94 × 5,80 × 6,97 m | 2 996 | 716 Ko | sous le pignon, 0,85 à 0,9 m : une porte de cave, comme sur la photo |
| `village-alpes-chalet-long.glb` | 9,66 × 6,30 × 6,81 m | 3 000 | 663 Ko | sous la gouttière, 1,5 m environ |

Aucun trou vu. Ce qui s'écarte encore de la photo :

| Modèle | Écart | Effet |
|---|---|---|
| Tous | bois plus sombre que les faces au soleil de la photo ; à éclaircir à la pose avec `tint` | moyen |
| Auberge, hangar | `tuiles.mjs --slate` a aussi éclairci la pierre, grise comme les lauzes : joints presque blancs ; plus proche de la photo au soleil, un peu dure de près | faible |
| Tour | la photo a un pied qui s'élargit et une pierre plus claire ; sa porte n'y est pas visible, celle du modèle est sur la face de gauche | faible |
| Hangar | la photo a un petit second pan de toit du côté haut ; sa rampe est plus longue de 2 m environ | moyen |
| Hangar | la photo montre le bâtiment plus court que le modèle (8,3 m contre 10,3) | faible |

## Le lieu

Ce que la photo exige : un lac au pied des rochers, devant et à droite ; un versant raide de sapins à gauche ; de hauts sommets au fond à droite. Mesuré sur les altitudes et les bâtiments de l'IGN :

| | **Roc de Chère, Annecy** | Lac du Chambon | Serre-Ponçon, rive nord |
|---|---|---|---|
| Point (Lambert-93) | (947 625 ; 6 531 975), soit 6,1913 E ; 45,8424 N | (947 700 ; 6 443 300) | (971 500 ; 6 387 950) |
| Eau | lac à 447 m d'altitude, à 13 m du point, 18 m plus bas | étroite, vallée fermée | large |
| Versant à gauche | oui, raide | oui, mais des deux côtés, 18 à 23° | doux |
| Sommets au fond | 2 224 à 2 351 m à 7,7 km, 12,9° au-dessus de l'horizon ; environ 22° sur la photo | hauts, mais cachés par les versants | 2 200 à 2 700 m à 14 à 18 km, 6 à 7° |
| Bâtiment le plus proche | 1 097 m | — | — |
| Halte la plus proche | Annecy, 5 km environ | Grenoble, 35 km environ | Gap |

- **Roc de Chère, recommandé** (choix de l'agent) : regard vers 105° depuis le lac, le versant est à gauche, l'eau à droite, et le massif de la Tournette ferme le fond. C'est la composition de la photo.
- **Manque** : la neige et le glacier ; les sapins, car la forêt réelle n'a pas été vérifiée. Le rocher est une réserve naturelle dans la réalité.
- L'étape 2 doit encore choisir le point exact, quand la ligne aura un tracé.

## L'organisation

Lu sur la photo, à compléter par l'Architecte. Un sentier part du quai, monte à la terrasse de l'auberge par un escalier, continue derrière le chalet de devant et finit au chalet du haut. L'auberge, à gauche, domine un grand mur de pierre sèche ; le hangar est au ras de l'eau ; la tour, plus haute que tout, se détache sur le ciel au centre. À droite, le lac et les sommets restent vides. Une chaîne de balises relie la tour, par l'œil, au plus haut sommet.

**Caché** : l'arrière de tout, le pied de la tour, le bas du chalet derrière l'auberge, deux toits dont on ne voit que le haut.

## Le plan

- **Relevé** : `docs/villages/releves/17-alpes.json` ; depuis `explorations/e6-atelier` : `node plan.mjs ../../docs/villages/releves/17-alpes.json ../../fabrique/bruts/plans/17-alpes`
- **Erreur** : 7 px sur les repères, 11,8 px en médiane sur les contrôles. Trois contrôles passent 30 px, tous sur le hangar : le bout de la rampe (71 et 40 px), plus longue sur la photo, et le bout arrière du faîtage
- **Cadrage de la photo** (`--place`) : `-0.1,45.3,0.7,-0.1,-0.2`, champ 41,8°
- **Horizon** : retrouvé à 436 px. L'autre rive du lac touche l'eau vers 505 px, et les murs du hangar fuient vers 590 : la photo n'a pas une seule perspective. Le plan suit les bâtiments
- **Niveau 0** : le sol de l'auberge. L'œil n'est qu'à 0,7 m au-dessus. **Tout ce qui est entre −2 et +2 m se voit presque par la tranche : sa profondeur est peu sûre** (terrasse, sentier du haut, bancs). Le placer d'après les bâtiments, pas d'après ses pixels
- Les hauteurs (`up`) sont calculées en gardant à chaque modèle sa taille en mètres ; l'erreur sur elles n'est pas mesurée

| Bâtiment | Place [droite ; devant] | Sol (`up`) | Angle | Taille du modèle | Taille sur la photo | Hauteur du plan |
|---|---|---|---|---|---|---|
| auberge | [−10,2 ; 8,6] | 0 | 54° | 11,9 × 8,9 × 11,5 | 12,7 × 9,6 × 12,5 | 9,6 |
| hangar | [6,9 ; 10,5] | −6,8, au niveau de l'eau | −51° | 4,9 × 5,6 × 10,3 | 5,3 × 5,7 × 8,3 | 5,4 |
| tour | [2,8 ; −14,4] | 7,3 | −53° | 7,2 × 12 × 5,8 | 6,7 × 13,1 × 5,3 | 11,7 |
| chalet de devant (`chalet-bas`) | [3,6 ; −7,7] | −2,1 | 40° | 7,9 × 5,8 × 7 | 7,6 × 5,5 × 6,7 | 5,6 |
| chalet est, derrière l'auberge (`chalet-bas`) | [−3,8 ; −15,5] | 5,5 | 54° | 7,9 × 5,8 × 7 | 8 × 6,1 × 6,9 | 5,9 |
| chalet du haut (`chalet-bas`) | [9,7 ; −23,3] | 3,6 | 43° | 7,9 × 5,8 × 7 | 9 × 5,9 × 8 | 6,3 |
| chalet de droite (`chalet-long`) | [17,5 ; −14,7] | −1,3 | 51° | 9,6 × 6,3 × 6,8 | 8,9 × 5,7 × 6,3 | 5,8 |
| chalet de gauche (`chalet-long`) | [−45,7 ; −41,9] | 17,8 | 60° | 9,6 × 6,3 × 6,8 | 9,8 × 6,5 × 7,9 | 6,7 |

**Ce qui ne passe pas**, pour l'Architecte :

| Constat | Arrangement proposé |
|---|---|
| Le village s'étend à 66 m du centre à cause du chalet de gauche, à 30 m sans lui | Pas de `shrink` : les portes deviendraient minuscules. Avancer le chalet de gauche sur sa ligne de vue |
| Tour et chalet est à 0,3 m l'un de l'autre | Reculer la tour de 1 à 2 m, l'image change peu |
| Porte du `chalet-bas` de 0,9 m | La garder comme porte de cave ; les maisons ont leur vraie entrée derrière, à l'étage |

## Les matières

Relevées sur la photo de jour par `plan.mjs`.

| Surface | Moyenne, sombre, claire | De quoi elle est faite | Ce que le modèle montre d'autre |
|---|---|---|---|
| Toit de l'auberge | `#6a6664`, `#121215`, `#c8beb3` | lauzes grises épaisses, en rangs irréguliers | ramené de 72-74-77 à 104-102-100 ; rangs plus réguliers |
| Toit du hangar | `#8e8783`, `#463f3f`, `#cbc5c0` | les mêmes, au soleil | ramené de 63-63-63 à 118-113-109 |
| Bois de l'auberge, ombre | `#3c2819`, `#130b05`, `#724c30` | gros madriers bruns | proche |
| Bois du chalet de gauche, soleil | `#b4825a`, `#3c240f`, `#f0c092` | planches dorées | plus sombre : `tint` |
| Pierre de l'auberge, ombre | `#595551`, `#281d15`, `#9b9387` | moellons gris ronds, joints clairs | proche |
| Pierre du hangar, soleil | `#d1c0b1`, `#66584f`, `#f3ebde` | moellons presque blancs | proche, joints plus durs |
| Rampe | `#625045`, `#3f3129`, `#dcb595` | planches en travers, lattes sur les bords | proche |
| Roche | `#73685c`, `#29231d`, `#ddd1c7` | gros blocs gris arrondis, taches ocre | — |
| Eau de la rive, eau du large | `#415b53` et `#2c5579` | turquoise et claire au bord, bleu profond au large | — |
| Herbe | `#967f2c`, `#37310d`, `#d7c37a` | herbe jaune d'alpage, touffes hautes | — |

## Les éléments

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Auberge en bois sur pierre, galerie couverte, grand pignon | gauche | jour | absent | fort | réutiliser | modèle `auberge` | non | à faire |
| 2 | Tour carrée à chambre de bois et plateforme en surplomb | centre, en haut | jour | absent | fort | réutiliser | modèle `tour`, plateforme vers la droite | non | à faire |
| 3 | Lac : turquoise au bord, bleu au large, reflets des murs | bas et droite | jour | partiel : l'eau du moteur | fort | réutiliser | matériau `water`, eau peu profonde claire sur 5 à 8 m le long de la rive | oui | à faire |
| 4 | Gros blocs gris de la rive, 1 à 4 m, et galets entre eux | bas gauche, et toute la pointe droite | jour | absent | fort | réutiliser | genre `rock`, vingt environ, places du relevé, puis la file jusqu'à la pointe | oui | à faire |
| 5 | Hangar à bateaux et sa rampe, au ras de l'eau | centre droit, en bas | jour | absent | fort | réutiliser | modèle `hangar` ; rampe prolongée de 2 m sous l'eau en `beam` | non | à faire |
| 6 | Grand mur de pierre sèche qui porte la terrasse de l'auberge | sous l'auberge | jour | absent | fort | réutiliser | genre `wall`, 2,7 m de haut au coin, retour vers le fond à gauche | non | à faire |
| 7 | Murs du quai, de part et d'autre du hangar | bas centre et droite | jour | absent | fort | réutiliser | `wall`, 2,1 à 2,3 m, pied dans l'eau | non | à faire |
| 8 | Deux escaliers de pierre : quai à terrasse, puis montée au chalet du haut ; bouts de marches à gauche de l'auberge | centre | jour | absent | fort | code | genre `stairs`, encore à écrire, le même que pour la Durance | oui | à faire |
| 9 | Sentiers de terre claire | quai, et entre les chalets | jour | absent | moyen | réutiliser | genre `path`, 1,5 à 2 m | non | à faire |
| 10 | Clôtures de rondins à deux lisses : terrasse, sentier, escaliers, quai de droite | partout | jour | absent | fort | réutiliser | genre `fence`, 0,9 m | non | à faire |
| 11 | Deux bancs de bois | sentier du bas ; à droite du chalet de devant | jour | absent | faible | réutiliser | genre `bench` | non | à faire |
| 12 | Sapins : isolés entre les chalets, serrés à gauche et derrière | partout | jour | partiel : les vrais arbres du versant | fort | réutiliser | arbre `conifer` du moteur, 4 à 14 m, une quarantaine | oui | à faire |
| 13 | Cinq chalets, deux sortes | dispersés sur la pente | jour | absent | fort | réutiliser | `chalet-bas` trois fois, `chalet-long` deux fois | non | à faire |
| 14 | Deux petits toits derrière l'auberge, à moitié cachés | haut gauche, et contre la tour | jour | absent | faible | réutiliser | `chalet-bas`, reculé ; on n'en voit que le toit | non | à faire |
| 15 | Appentis bas contre le chalet de devant | centre | jour | absent | faible | réutiliser | genre `annex` et `awning`, bois sombre | non | à faire |
| 16 | Buissons, touffes d'herbe jaune, fleurs sauvages | talus, bord des murs | jour | absent | moyen | réutiliser | `bush` et `undergrowth`, teinte jaune à ajouter | non | à faire |
| 17 | Versant raide à barres de rocher gris | gauche et derrière | jour | partiel : le vrai relief | fort | réutiliser | le vrai versant du Roc de Chère, `rock` en plus près du village | oui | à faire |
| 18 | Cirque de sommets enneigés et glacier | fond droit | jour | partiel : le vrai relief, sans neige | fort | code | blanc sur les pentes douces au-dessus d'une altitude, dans le lointain | oui | à faire |
| 19 | Pointe rocheuse claire et versants bleus sur l'autre rive | droite | jour | partiel : le vrai relief | moyen | réutiliser | le lointain du moteur | non | à faire |
| 20 | Chaîne de balises pendues à un fil, de la montagne au plus haut sommet, mât rouge | fond droit | jour et nuit | absent | moyen | code | un fil et une dizaine de points orange, un point rouge ; loin, donc sans volume | non | à faire |
| 21 | Phare de la tour : lampe au sommet, faisceau blanc vers la droite, chambre éclairée | tour | nuit | absent | fort | code | cône additif depuis y 12, `lit` dans les ouvertures (y 8 à 10) | non | à faire |
| 22 | Fenêtres de l'auberge allumées, galerie dorée, quatre appliques au rez-de-chaussée, porte claire | auberge | nuit | absent | fort | réutiliser | `pane`, `lit` au fond de la galerie (z 5,2, y 2,9 à 4,7), `sconces` autour des fenêtres (y 1,4, x ± 2,3), `spill` devant la porte | non | à faire |
| 23 | Hangar éclairé : deux appliques dedans, deux dehors entre les fenêtres, nappe sur la rampe | hangar | nuit | absent | fort | réutiliser | `sconces`, `lit` au fond (z 1,4), `spill` sur la rampe | non | à faire |
| 24 | Lanternes basses le long des sentiers, des escaliers et des clôtures, une quinzaine | partout | nuit | absent | fort | réutiliser | genre `lamp` ; les plus lisibles sont dans le relevé | non | à faire |
| 25 | Fenêtres des chalets allumées | cinq chalets et deux toits | nuit | absent | fort | réutiliser | `pane` ; deux ou trois par façade | non | à faire |
| 26 | Reflets dorés du hangar et du quai sur l'eau | bas droite | nuit | partiel : à vérifier dans le matériau `water` | moyen | réutiliser | le reflet de nuit du moteur | non | à faire |
| 27 | Petites lumières sur la pointe de l'autre rive | droite | nuit | absent | faible | réutiliser | `bulbs`, quatre ou cinq | non | à faire |
| 28 | Pleine lune | haut droit | nuit | absent | faible | écarté | le ciel de nuit du jeu reste commun à toute la ligne, décision d'OshOEz du 2026-12-28 | non | écarté |

## Les places

À écrire par l'Architecte, avec le relief. Les places mesurables sont déjà dans le plan calculé depuis le relevé.

## Plus tard, par Meshy

| N° | Élément | Image à fournir ou à générer | Crédits estimés | Autres villages qui s'en serviraient |
|---|---|---|---|---|
| 12 | Sapin d'alpage | un sapin seul sur fond uni | 34 | Vosges, volcan, Corse |
| 4 | Gros bloc arrondi | un bloc seul | 34 | tous les villages au bord de l'eau |

## Les tours

| Tour | Manques d'effet fort | Faits | Triangles et appels de dessin |
|---|---|---|---|
| — | rien n'est posé | — | 32 982 triangles prévus, les cinq chalets compris |
