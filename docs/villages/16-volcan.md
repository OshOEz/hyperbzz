# La Couronne de Basalte (16-volcan) : fiche d'habillage

Ce que montre la photo, ce que montre le jeu, et le sort de chaque écart. Tenue par le skill `creer-village`. Étapes 1 et 3 faites le 2026-12-29, photo mesurée le même jour ; rien n'est posé dans le jeu. Sauf mention contraire, les sorts sont des choix de l'agent.

- **Ligne et lieu** : aucune ligne construite. L'agent propose le bord est du **Gour de Tazenat**, au nord de Clermont-Ferrand (section « Le lieu ») ; à valider par OshOEz
- **Bâtiments** : `village-volcan-{auberge,tour,maison,maison-basse,enclos}.glb`, vus sur leurs quatre côtés. **162 crédits dépensés**
- **Replat de la tour** : dalle de basalte à **9,6 m** du sol, du côté de la porte, plate et vide sur **3 × 1,5 m** (section « Le replat »)
- **Reste à faire avant la pose** : l'étape 4 (organisation, relief, places), par un Architecte neuf
- **Dernière comparaison** : aucune

## Les pièces

| Pièce | Sort | Pourquoi | Crédits |
|---|---|---|---|
| Auberge | refaite depuis la photo | la pièce était coupée au bord de l'image ; la photo a trois arches et deux cheminées | 4 + 30 |
| Tour | servie telle quelle | entière, et fidèle : couronne en ruine, dalle, porte et deux fentes | 30 |
| Maison de l'avant, à étage | refaite depuis la photo | la photo a cinq volets orange et une porte sur la façade | 4 + 30 |
| Maison basse, à lauzes brunes | image nouvelle | absente des pièces ; elle sert quatre fois | 4 + 30 |
| Enclos rond à marches | servie telle quelle | fidèle à la photo | 30 |
| **Total** | | | **162** |

### Les modèles

| Modèle | Largeur × hauteur × profondeur | Triangles | Poids | Porte |
|---|---|---|---|---|
| `village-volcan-auberge.glb` | 14,33 × 10,50 × 9,14 m | 8 000 | 799 Ko | trois arches ouvertes sur +Z ; façade à z 4,3, fond de la galerie à z 0,8 |
| `village-volcan-tour.glb` | 3,81 × 12,00 × 4,46 m, dalle comprise | 5 000 | 586 Ko | sur +Z, au milieu, sous la dalle ; creuse et ouverte |
| `village-volcan-maison.glb` | 7,85 × 6,40 × 6,06 m | 3 500 | 654 Ko | sur +Z, au milieu |
| `village-volcan-maison-basse.glb` | 7,06 × 4,60 × 5,03 m | 2 498 | 504 Ko | sur +Z, au milieu |
| `village-volcan-enclos.glb` | 10,12 × 3,80 × 10,74 m | 3 948 | 698 Ko | aucune ; marches sur +Z (x −1,6 à 1,5) |

Aucun trou vu. Ce qui s'écarte encore de la photo :

| Modèle | Écart | Effet |
|---|---|---|
| Auberge | Meshy a mis les trois arches **des deux côtés longs** ; la photo ne montre pas l'arrière | faible |
| Auberge | joints un peu plus clairs que sur la photo, déjà baissés par `teinte.mjs` ; toit un peu plus brun | faible |
| Maison basse | deux des quatre ont un toit d'ardoise grise sur la photo : teinter le toit à la pose | moyen |
| Maison basse | sur la photo, celle de l'escalier a un toit abîmé, à lauzes soulevées ; le modèle est net | faible |
| Volets | un peu plus vifs que sur la photo (`#8f4a23`) | faible |

### Le replat de la tour

- **Point** : (0 ; 9,6 ; 1,45) dans le modèle. En mètres, mesuré par une grille de hauteurs vue de dessus.
- **Côté** : la dalle avance sur **+Z**, au-dessus de la porte.
- **Libre** : x de −1,5 à 1,5, z de 0,7 à 2,2, tout au même niveau, sans rebord. Le mur de la couronne est derrière, 0,1 m plus loin, haut de 1 à 2,4 m.

## Le lieu

Ce que la photo exige : une crête nue au bord d'un cratère ; un lac rond et sombre en bas, à droite ; des volcans à l'horizon ; aucun village en vue. Mesuré sur les altitudes et les bâtiments de l'IGN :

| | **Gour de Tazenat, bord est** | Lac Pavin | Lac de la Godivelle d'en-Haut |
|---|---|---|---|
| Point | 2,9972 E ; 45,9785 N, soit (699 783 ; 6 542 086) en Lambert-93 | 2,89 E ; 45,50 N environ | — |
| Sol | 715 m | — | — |
| Lac | 87 m plus bas, à 300 m à l'ouest, pente de 33 % | 1 195 m, sous de hauts bords boisés | 1 239 m, bord de 10 à 40 m seulement |
| Vue | regard vers 190 à 220° : lac à droite, puy de Dôme à 23,1 km (186°) ; relief de 1 à 2° sur l'horizon, comme sur la photo | fermée par la forêt | nue et ouverte |
| Bâtiment le plus proche | 146 m, puis 244 m | 204 m | un village, juste à côté |

- **Gour de Tazenat, recommandé** (choix de l'agent, **à valider**) : c'est un vrai lac de cratère, du bon côté, avec les vrais volcans derrière. La ligne Limoges–Clermont-Ferrand–Saint-Étienne passe dans la région ; son tracé reste à dessiner.
- **Ce qui gêne** : les bords sont boisés, il faut les mettre à nu ; un bâtiment est à 146 m.
- L'étape 2 doit encore choisir le point exact, quand la ligne aura un tracé.

## L'organisation

Lu sur la photo, à compléter par l'Architecte. Le village tient dans un **mur rond**, au bord du cratère : c'est la couronne du nom. L'auberge est à gauche, sa terrasse dallée devant. Un **grand escalier** part de cette terrasse, longe l'auberge et monte droit jusqu'à la tour, seule sur la crête, hors du mur. À sa droite,
quatre maisons basses se suivent sur deux terrasses. La maison à étage et l'enclos rond tiennent le bas, contre le mur. Au-delà du mur, à droite, la pente tombe vers le lac.

**Caché** : le mur derrière l'auberge, l'arrière des maisons, le fond de l'enclos.

## Le plan

- **Relevé** : `docs/villages/releves/16-volcan.json` ; depuis `explorations/e6-atelier` : `node plan.mjs ../../docs/villages/releves/16-volcan.json ../../fabrique/bruts/plans/16-volcan`
- **Erreur** : 4,1 px sur les repères, 13,7 px en médiane sur les contrôles ; quatre contrôles entre 15 et 29 px (cheminées de l'auberge, pied de l'enclos, un coin de toit)
- **Cadrage de la photo** (`--place`) : `4.7,42.7,14.3,6.2,12.1`, champ 41,8°
- **Horizon** : lu à 105 px, retrouvé à 190 px avec l'objectif du jeu. **L'image a été dessinée par un autre objectif** : dans le jeu, l'horizon descendra de 85 px, sauf à baisser l'appareil
- **Niveau 0** : la terrasse de l'auberge. Les autres hauteurs (`up`) sont choisies pour que chaque modèle garde à peu près sa taille ; leur erreur n'est pas mesurée

| Bâtiment | Place [droite ; devant] | Sol (`up`) | Angle | Taille du modèle | Taille sur la photo | Hauteur du plan |
|---|---|---|---|---|---|---|
| auberge | [−14,5 ; −2,2] | 0 | 50° | 14,3 × 10,5 × 9,1 | 11,1 × 10 × 10,4 | 9,9 |
| tour | [−16,4 ; −32,1] | 11 | 56° | 3,8 × 12 × 4,5 | 4,6 × 11,7 × 5,4 | 13,5 |
| maison | [−0,2 ; 3,5] | −1 | 40° | 7,8 × 6,4 × 6 | 5,8 × 5,4 × 6,1 | 5,5 |
| enclos | [10,6 ; 0,8] | −1 | 41°, marches à droite | 10,1 × 3,8 × 10,7 | 9,1 × 2,8 × 10,1 | 3,3 |
| maison basse 1, contre l'escalier | [−6,1 ; −19] | 2 | 62° | 7 × 4,6 × 5 | 7,1 × 4,5 × 5 | 4,6 |
| maison basse 2, en haut | [0,6 ; −22,3] | 3 | 66° | 7 × 4,6 × 5 | 8 × 4,7 × 5,4 | 5 |
| maison basse 3, à droite | [7,9 ; −14,5] | 1 | 63° | 7 × 4,6 × 5 | 6,9 × 4,4 × 4,9 | 4,5 |
| maison basse 4, au milieu | [4,2 ; −7,4] | 0,5 | 56° | 7 × 4,6 × 5 | 5,2 × 4 × 4 | 3,7 |

**Ce qui ne passe pas**, pour l'Architecte :

| Constat | Arrangement proposé |
|---|---|
| Les maisons basses 1 et 2 se touchent | Écarter la 2 de 1,5 m vers la droite |
| L'auberge est plus courte sur la photo : 11,1 m au lieu de 14,3 | La garder : raccourcie, les arches seraient étroites. La reculer de 1 à 2 m pour laisser la terrasse |
| La tour est à 36 m du centre et 11 m plus haut | Pas de `shrink`. Modeler le sol sur 45 m |
| Le haut du mur rond sort à 61 m : le sol y monte, le calcul le suppose plat | Fermer le cercle à l'œil : environ 20 m de rayon autour de [0 ; −8] |

## Les matières

Relevées sur la photo de jour par `plan.mjs`.

| Surface | Moyenne, sombre, claire | De quoi elle est faite | Ce que le modèle montre d'autre |
|---|---|---|---|
| Toit de l'auberge | `#5f5b5b`, `#2c2626`, `#9c958c` | grandes lauzes de basalte gris, bords clairs | un peu plus brun |
| Toit de lauzes brunes | `#9a8b7e`, `#736560`, `#cab9a3` | lauzes gris-brun, plus claires que les murs | proche |
| Mur de l'auberge | `#5e534a`, `#1a1816`, `#a89783` | basalte noir taillé, joints beiges fins | joints un peu plus clairs |
| Mur au soleil | `#6b533f`, `#30251f`, `#af9577` | le même basalte, chauffé par le soleil | proche |
| Bois | `#8f4a23`, `#27140c`, `#b86a3c` | planches orange-brun | un peu plus vif |
| Tour | `#61554d`, `#372f2c`, `#9c8c7c` | gros blocs carrés | proche |
| Mur rond | `#2d2825`, `#161311`, `#6d5b4a` | basalte, dessus de dalles plus claires | — |
| Dalles de la terrasse | `#b29a85`, `#5b4e43`, `#d0b9a0` | grandes dalles beiges, herbe dans les joints | — |
| Chemin | `#74523c`, `#2d1e18`, `#a88161` | terre rousse tassée | — |
| Bruyère | `#af765a`, `#60452b`, `#e6b295` | touffes roses sèches, au soleil | — |
| Cratère | `#3b3d37` et `#2f3334` | herbe rase, orgues et éboulis de basalte noir | — |
| Lac | `#213e4e` et `#496884` | bleu nuit, reflets doux, aucune vague | — |

## Les éléments

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Auberge à trois arches | gauche | jour | absent | fort | réutiliser | modèle `auberge` | non | à faire |
| 2 | Tour en ruine et sa dalle, seule sur la crête | haut gauche | jour | absent | fort | réutiliser | modèle `tour`, agrandi de 1,1 | non | à faire |
| 3 | Maison à étage et volets orange | centre bas | jour | absent | fort | réutiliser | modèle `maison` | non | à faire |
| 4 | Enclos rond à marches | droite | jour | absent | fort | réutiliser | modèle `enclos` | non | à faire |
| 5 | Quatre maisons basses | centre | jour | absent | fort | réutiliser | modèle `maison-basse`, quatre fois ; toit gris pour les n° 2 et 3, avec `tint` | non | à faire |
| 6 | Mur rond du village, dessus de dalles | tout autour | jour | absent | fort | réutiliser | genre `wall`, 1,6 m, un seul tracé ; pierre noire, dessus clair | non | à faire |
| 7 | Grand escalier droit vers la tour, 45 marches environ | gauche du centre | jour | absent | fort | réutiliser | genre `stairs`, 1,5 à 2,5 m de large, de 0 à 11 m | non | à faire |
| 8 | Petit escalier vers la maison du haut | centre | jour | absent | faible | réutiliser | genre `stairs` | non | à faire |
| 9 | Terrasse dallée de l'auberge, deux marches au bord | devant les arches | jour | absent | fort | réutiliser | genre `yard`, contour du relevé | non | à faire |
| 10 | Mur de soutènement moussu entre les deux rangs de maisons | centre | jour | absent | moyen | réutiliser | genre `wall`, 1,4 m, teinte verte | non | à faire |
| 11 | Chemins de terre rousse | entre les maisons, autour de l'enclos | jour | absent | moyen | réutiliser | genre `path`, 1,7 à 2,5 m | non | à faire |
| 12 | Cratère : pente d'herbe rase, orgues et éboulis noirs | droite | jour | partiel : le vrai relief | fort | code | pente à dégarnir ; bandes de `rock` noir vertical, 3 à 6 m, sous la crête | oui | à faire |
| 13 | Lac rond, bleu nuit | droite | jour | partiel : le vrai lac | fort | réutiliser | l'eau du moteur, sans vague | non | à faire |
| 14 | Forêt des bords retirée | tout le cratère | jour | l'inverse : bois dans le jeu | fort | code | zone sans arbre, 400 m autour du village | oui | à faire |
| 15 | Pierres dressées et bornes de basalte, une douzaine | crête, mur, chemins | jour | absent | moyen | réutiliser | genre `pillar`, 1,2 à 2,4 m ; cinq places dans le relevé | non | à faire |
| 16 | Bruyère rose en grandes nappes | bas gauche et crête | jour | absent | fort | réutiliser | genre `bed`, teinte `#af765a` à `#e6b295` | non | à faire |
| 17 | Genêts et genévriers | bas | jour | absent | moyen | réutiliser | genre `bush`, 1,2 à 2,2 m, une quinzaine | non | à faire |
| 18 | Blocs de basalte dans l'herbe | bas, et pied de la tour | jour | absent | moyen | réutiliser | genre `rock`, 1 à 3 m, noir | non | à faire |
| 19 | Volcans à l'horizon, dont un grand cône à sommet plat | fond | jour | partiel : le vrai relief | fort | réutiliser | le lointain du moteur ; le puy de Dôme y est | non | à faire |
| 20 | Trois arches éclairées de l'intérieur, lumière sur la terrasse | auberge | nuit | absent | fort | réutiliser | `lit` au fond (z 0,8), `spill` par arche | non | à faire |
| 21 | Fenêtres et portes allumées | toutes les maisons | nuit | absent | fort | réutiliser | `pane` | non | à faire |
| 22 | Une lanterne sur chaque cheminée | toits | nuit | absent | moyen | réutiliser | genre `lamp`, posé en haut de la cheminée | non | à faire |
| 23 | Feu au sommet de la tour, deux fentes allumées | tour | nuit | absent | fort | code | lampe à y 12,3, halo additif | non | à faire |
| 24 | Lanternes sur le mur rond, les marches et les bornes, une vingtaine | partout | nuit | absent | fort | réutiliser | genre `lamp` | non | à faire |
| 25 | Pleine lune et son reflet sur le lac | haut et droite | nuit | partiel : la lune du moteur | moyen | réutiliser | le reflet de nuit du moteur | non | à faire |

## Les places

À écrire par l'Architecte, avec le relief. Les places mesurables sont déjà dans le plan calculé depuis le relevé.

## Plus tard, par Meshy

| N° | Élément | Image à fournir ou à générer | Crédits estimés | Autres villages qui s'en serviraient |
|---|---|---|---|---|
| 12 | Paroi d'orgues de basalte | un pan de roche seul | 34 | — |

## Les tours

| Tour | Manques d'effet fort | Faits | Triangles et appels de dessin |
|---|---|---|---|
| — | rien n'est posé | — | 22 946 triangles prévus, un modèle de chaque ; 30 440 avec les quatre maisons basses |
