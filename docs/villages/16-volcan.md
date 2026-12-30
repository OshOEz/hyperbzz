# La Couronne de Basalte (16-volcan) : fiche d'habillage

Ce que montre la photo, ce que montre le jeu, et le sort de chaque écart. Tenue par le skill `creer-village`. Étapes 1 et 3 faites le 2026-12-29, étape 4 (lieu, plan, relief) le 2026-12-30 ; rien n'est posé dans le jeu. Sauf mention contraire, les sorts et les choix sont des **choix de l'agent**.

- **Ligne et lieu** : `limoges-clermont`, bord nord du cratère du **puy de Louchadière, (695 925 ; 6 528 275)**, commune de Saint-Ours, façade 343°, regard 163°. Halte `la-coquille`, reculée au km 198,8. Ni ligne, ni raccord, ni `version` ne changent
- **Bâtiments** : `village-volcan-{auberge,tour,maison,maison-basse,enclos}.glb`, vus sur leurs quatre côtés. **162 crédits dépensés**
- **Reste à faire** : la pose (étape 5) d'après « Le relief » et « Les places », en partant de `feat/villages-3d`, qui a les genres `masonry`, `flagstones` et `crag`. Aucun genre à écrire ; deux petits ajouts de code : la couleur de la bruyère, et le sol du cratère sur les carreaux voisins. Aucune 3D ne manque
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

**Où l'abeille se pose** : section « Le replat ».

## Le lieu

La photo exige : 1. un cratère fermé, à droite, avec un lac rond 90 m plus bas ; 2. une crête nue, où le village est posé ; 3. un grand cône à sommet plat au fond, un plus petit à sa droite ; 4. aucun autre village en vue.

Balayé sur les carreaux, le long de `limoges-clermont` et de `clermont-saint-etienne` (154 862 points, noté sur 8 : creux fermé, profondeur, crête, cônes, bois, maisons), puis les cratères de la chaîne des Puys ont été regardés un à un, car le balayage prend toute gorge pour un cratère.

| | **Louchadière, bord nord : retenu** | Gour de Tazenat | Puy de Pariou | Puy de la Coquille | Meilleur point de `clermont-saint-etienne` |
|---|---|---|---|---|---|
| Point | **(695 925 ; 6 528 275)** | (699 783 ; 6 542 086) | km 207,2 | km 201 | (746 700 ; 6 510 750) |
| Creux | vrai cratère, fond à −82 à −90 m, là où la photo a son lac | vrai lac, −87 m | vrai cratère, déjà nu | cratère de 30 m seulement | gorge boisée, −81 m |
| Au fond | puy de Dôme et puy de Côme, à la place des deux cônes | puy de Dôme, à 23 km | puy de Dôme, tout près | puy de Dôme | aucun volcan |
| Voie | 68 m derrière le village, 60 m plus haut, hors du cadre | **14,4 km** | 116 m | dans le cadre | 201 m |
| Quai possible | oui, une halte à déplacer | **aucun** | **non** : 11,1 km avant Clermont, 15 au moins | oui | oui |

- **Pourquoi Louchadière** : de tous les points servis, c'est le seul où le creux et les deux cônes tombent ensemble à leur place sur la photo. Le grand cône est le vrai puy de Dôme, à 9 km.
- **Ce qu'il perd, donc ce qu'on modèle** : le vrai cratère est boisé et ouvert à l'ouest, sans lac, avec un sommet de 50 m à l'est. Le bois est retiré, la brèche fermée, le sommet abaissé, le lac ajouté.
- **Maisons** : aucune à moins de 1 360 m, aucune dans le champ de la photo.
- **Le détour par le puy de Pariou, à part** : le seul cratère déjà nu, le plus ressemblant sans rien retirer. Il demande soit une exception à la règle des 15 km (Pariou est à 11,1 km de Clermont), soit un tracé allongé de 4 km avant l'arrivée : nouvelle `version` de la ligne, raccords refaits, halte à déplacer. Non étudié plus loin : Louchadière rend les quatre exigences.

### Les haltes déplacées

| Halte | Avant | Après | Sorte |
|---|---|---|---|
| `la-coquille` | 201 300 | **198 800** | `air`, inchangée |

- **Écarts obtenus** : 16,9 km depuis Montfermy, 19,5 km jusqu'à Clermont (15 à 25 permis). Aucune autre halte ne bouge.
- **Le quai** est à [121 ; −35] du centre, à 126 m et 45 m plus haut : le village entier et la tour se voient d'en haut (`vue-quai.png`), avec la pente de roche du cratère devant ; le lac n'entre pas dans cette image. Ce n'est pas la vue de la photo : la voie passe derrière le village, l'appareil est devant.
- **Vérifié sur la copie d'essai** : `node outils/villages.mjs limoges-clermont --controle` passe, village posé. `mast` tient aussi, mais rompt l'équilibre des sortes de la ligne.
- **À faire à la pose** : ce `s` dans `villages.json` ; `node outils/villages.mjs limoges-clermont` pour refaire `sites.json` ; la ligne 201,3 et les écarts de `feuille-de-route.md`.
- **Nom** : « Lave-de-Miel » et « Saint-Ours » restent justes. L'identifiant `la-coquille` ne l'est plus, mais il ne se voit pas : le garder.

## L'organisation

**Ce que la photo montre**

- Un hameau serré dans un **mur rond** au bord du cratère : c'est la couronne du nom. L'auberge est à gauche, sa terrasse dallée devant ; la maison à étage et l'enclos tiennent le bas, contre le mur.
- **Trois étages de sol** : la terrasse (0) et l'enclos (−0,4) ; deux maisons basses à 1,4 et 2 ; deux autres à 3,6 et 3,8. Un **mur moussu** tient l'étage du haut.
- Un **grand escalier** part de la terrasse, longe l'auberge, passe à gauche des maisons du haut et finit à la porte de la tour, seule sur sa butte, à 11 m, hors du mur.
- **Le mur a deux bouts qui se chevauchent** sous la terrasse : le chemin entre là.
- **Vides à garder** : la terrasse, le chemin autour de l'enclos, la pente nue de droite, le ciel autour de la tour.

**Qui cache quoi** : l'auberge cache le mur derrière elle ; la maison à étage cache le bas du mur moussu ; la pente de droite cache le bord proche du lac.

**Supposé** : le mur derrière l'auberge et derrière la maison du haut, l'arrière de la butte, la lande hors de l'image.

## Le plan

- **Relevé** : `docs/villages/releves/16-volcan.json` ; depuis `explorations/e6-atelier` : `node plan.mjs ../../docs/villages/releves/16-volcan.json ../../fabrique/bruts/plans/16-volcan`
- **Refait le 2026-12-30** : le premier calcul mettait l'horizon à 190 px au lieu de 105, parce que les maisons du haut y étaient trop basses. En les relevant de 0,9 à 1,6 m, le vrai horizon passe (105,9 px). **La photo se tient : aucun autre objectif n'est en cause**
- **Erreur** : 6,6 px sur les repères, 18,5 px en médiane sur les contrôles, à cause des cheminées de l'auberge (27 à 33 px). Les places ci-dessous sont recalées ensuite, bâtiment par bâtiment
- **Cadrage de la photo** (`--place`) : `5.4,47.8,19.8,6.4,16.1,41.8`
- **Niveau 0** : la terrasse de l'auberge, à 1 140 m d'altitude

| Bâtiment | Modèle | Place [droite ; devant] | Sol (`up`) | Angle | Échelle |
|---|---|---|---|---|---|
| auberge | `auberge` | [−16 ; −2,4] | 0 | 51° | 0,94 ; 1,1 ; 1,05 |
| tour | `tour` | [−16,5 ; −30,4] | 11 | 50° | 1,22 ; 1,02 ; 1,22 |
| maison à étage | `maison` | [−0,1 ; 3,3] | −1,2 | 43° | 1 |
| enclos | `enclos` | [12 ; 2,6] | −0,4 | 51° | 0,95 ; 0,9 ; 0,95 |
| maison basse 1, contre l’escalier | `maison-basse` | [−4,9 ; −12,1] | 3,6 | 57° | 0,92 |
| maison basse 2, en haut, toit gris | `maison-basse` | [1,6 ; −17,9] | 3,8 | 62° | 1,04 |
| maison basse 3, à droite, toit gris | `maison-basse` | [9 ; −10,8] | 2 | 60° | 0,93 |
| maison basse 4, au milieu | `maison-basse` | [4,8 ; −5] | 1,4 | 58° | 0,86 |

**Contrôlé en image**, dans `fabrique/bruts/plans/16-volcan`, non versionnées :

- `overlay-relief.png` : le plan (relief modelé par `build/land.ts`, modèles, murs, plantes, vrai lointain) dessiné au cadrage de la photo, puis fondu avec elle. Les huit bâtiments, le mur rond et la crête tombent sur ceux de la photo, à 15 px près, sauf les cheminées de l'auberge ; l'escalier est un peu à gauche. Le lac est à sa place, mais la pente proche en cache une bande de 60 à 100 px à gauche. Le grand cône est au bon endroit, plus haut ; le petit est environ 120 px à gauche du sien.
- `moteur-jour.png`, `moteur-nuit.png` et `vue-quai.png` : le même plan **dans le vrai moteur**, sur la copie d'essai, avec un style provisoire. `plan-dessus.png` le montre d'en haut.

## Le relief

Hauteurs au-dessus de `z` = 1 140 m. **L'ordre compte, le dernier niveau gagne** : du plus large au plus fin.

| N° | Niveau | Hauteur | Bord | Remarque |
|---|---|---|---|---|
| 1 | Le vrai sommet de l'est | −16 | 90 m | abaissé d'environ 60 m, sinon il cache la gauche du fond |
| 2 | Lande de gauche | 1 | 30 m | où la bruyère se voit derrière l'auberge |
| 3 | Pente vers le lac | −60 | 50 m | 35 à 45° ; elle doit cacher le bord proche du lac |
| 4 | Fond du lac | −92 | 75 m | 2 m d'eau |
| 5 | Crête du cratère | −55 à 10,7 | 50 m | un `way` de 14 m qui part de la tour et fait le tour ; ferme la brèche de l'ouest |
| 6 | Épaule derrière les maisons | 0 à 11,5 | 30 m | le bord proche du cratère |
| 7 | Devant le mur | −2,6 | 36 m | le pré de la bruyère, sous le mur |
| 8 | Montée vers les maisons | 4 | 16 m | sans elle, une falaise grise se voit derrière les toits |
| 9 | Derrière l'auberge | 1,2 | 8 m |  |
| 10 | Le rond du village | −0,6 | 5 m |  |
| 11 | Rang du bas | 2 | 3 m |  |
| 12 | Rang du haut | 3,4 | 1,8 m | son bord est le mur moussu |
| 13 | Sous la maison basse 4 | 1,4 | 0,6 m |  |
| 14 | Sous la maison basse 3 | 2 | 0,6 m |  |
| 15 | Butte de la tour | 11 | 7 m |  |
| 16 | Grand escalier | 0 à 10,8 | 2 m | un `way` : la pente sous les marches |
| 17 | Sous l'enclos | −0,4 | 0,8 m |  |
| 18 | Terrasse et auberge | 0 | 0,6 m |  |

- **Terrassement** : le bord sud du cratère monte de 25 à 45 m, le sommet de l'est descend de 60 m. C'est le prix du cratère fermé de la photo ; le vrai lointain n'est pas touché.
- **Le bois retiré** : `cleared`, 39 hectares d'un seul contour, sur quatre carreaux.
- **Bord de carreau** : le village est sur 695_6528, qui finit à y = 6 528 000 et x = 696 000. Rien ne se pose au-delà, soit au-delà de 60 à 70 m derrière. **Le mur du fond du cratère est donc du sol nu** : ni rocher ni arbre de l'habillage n'y va.
- **Le lac passe d'un carreau à l'autre** : l'eau est coupée au bord, elle se rejoint.

```json
"land": {
  "z": 1140, "crops": [],
  "line": [[-60, -60], [-20, -100], [60, -60], [60, 30], [20, 60], [-60, 50]],
  "cleared": [[[-380, 60], [-380, -300], [-250, -460], [120, -500], [330, -420], [360, -100], [260, 60], [0, 120]]],
  "water": [{"up": -90, "line": [[100, -249], [124, -259], [160, -263], [201, -257], [230, -236], [238, -208], [228, -178], [205, -162], [180, -155], [156, -150], [138, -145], [120, -138], [106, -146], [97, -165], [92, -200]]}],
  "levels": [
    {"up": -16, "fade": 90, "line": [[-330, -20], [-330, -200], [-260, -330], [-150, -360], [-110, -300], [-120, -170], [-120, -60]]},
    {"up": 1, "fade": 30, "line": [[-130, 40], [-130, -60], [-75, -62], [-42, -34], [-38, 6], [-60, 40]]},
    {"up": -60, "fade": 50, "line": [[69, 10], [69, -60], [90, -120], [200, -120], [260, -60], [230, 0], [140, 30]]},
    {"up": -92, "fade": 75, "line": [[104, -150], [92, -200], [104, -246], [130, -256], [165, -258], [205, -252], [232, -232], [238, -205], [228, -175], [200, -158], [160, -146], [125, -138]]},
    {"way": [[-14, -60, 10.7], [-50, -60, 8], [-66, -70, 4.5], [-90, -85, 1], [-125, -100, -4], [-165, -140, -8], [-185, -210, -11], [-175, -280, -13], [-145, -345, -15], [-95, -395, -17], [-30, -415, -19], [40, -425, -20], [100, -425, -21], [160, -418, -24], [215, -400, -30], [265, -360, -35], [300, -300, -37], [315, -230, -42], [300, -150, -48], [270, -80, -55]], "size": 14, "fade": 50},
    {"way": [[-24, -42, 11.5], [-14, -60, 10.7], [-3, -92, 7], [2, -125, 0]], "size": 10, "fade": 30},
    {"up": -2.6, "fade": 36, "line": [[-46, 20], [-30, 8.6], [-20, 9], [-10, 11], [2, 15], [12, 14], [21, 8], [25, 4], [25, 16], [20, 20], [-20, 24], [-40, 28]]},
    {"up": 4, "fade": 16, "line": [[-26, -26], [-13, -19], [-7, -15], [-1, -10], [5, -15], [13, -18], [14, -30], [4, -34], [-8, -34], [-20, -30]]},
    {"up": 1.2, "fade": 8, "line": [[-32, -8], [-30, -1], [-26, 4], [-14, -16], [-20, -20], [-28, -14]]},
    {"up": -0.6, "fade": 5, "line": [[-27, 3.8], [-18.5, 6], [-13.7, 5], [-8.8, 8.3], [-3.6, 11], [1.6, 12.5], [7.2, 12.2], [12.3, 11], [16.6, 8.4], [20.2, 5.4], [20.4, 1], [18, -5], [8, -2], [-4, 0]]},
    {"up": 2, "fade": 3, "line": [[4, -7], [2, -2], [7, -1], [12, -5], [18.6, -3], [17.6, -14], [15.6, -22], [10, -20]]},
    {"up": 3.4, "fade": 1.8, "line": [[-9.4, -9.4], [-7, -6.6], [-3.9, -5.6], [-1.6, -7.9], [1.2, -12.3], [4, -15.2], [7, -17.8], [10.6, -24], [10.4, -27.6], [5, -28.6], [-2, -24], [-8, -17]]},
    {"up": 1.4, "fade": 0.6, "line": [[0.2, -4], [4, -0.2], [8.6, -3.4], [9.4, -6.6], [6, -9.4]]},
    {"up": 2, "fade": 0.6, "line": [[5.4, -11], [9, -6.4], [13.6, -10], [14, -14], [10, -16]]},
    {"up": 11, "fade": 7, "line": [[-21, -34], [-20, -28], [-15.4, -23], [-12.4, -23], [-11.6, -30], [-13, -35], [-18, -37]]},
    {"way": [[-13.9, -22.8, 10.8], [-12.6, -19.9, 8.3], [-11.4, -16.5, 6.2], [-10.4, -13, 4.4], [-9.4, -10.2, 2.9], [-6.9, -7.7, 1.9], [-6.1, -5, 0.8], [-5.4, -2.1, 0]], "size": 2.6, "fade": 2},
    {"up": -0.4, "fade": 0.8, "line": [[6.4, 6], [5.6, 0], [10, -3.4], [16, -2.4], [18.6, 3], [17, 8], [11, 9]]},
    {"up": 0, "fade": 0.6, "line": [[-30, 3], [-23, 5.6], [-16, 6.2], [-13.4, 5], [-9, 5.6], [-5, 1.8], [-5.6, -3], [-11, -12.4], [-24, -5]]}
  ]
}
```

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
| 2 | Tour en ruine et sa dalle, seule sur la crête | haut gauche | jour | absent | fort | réutiliser | modèle `tour`, échelle 1,22 ; 1,02 ; 1,22 | non | à faire |
| 3 | Maison à étage et volets orange | centre bas | jour | absent | fort | réutiliser | modèle `maison` | non | à faire |
| 4 | Enclos rond à marches | droite | jour | absent | fort | réutiliser | modèle `enclos` | non | à faire |
| 5 | Quatre maisons basses | centre | jour | absent | fort | réutiliser | modèle `maison-basse`, quatre fois ; toit gris pour les n° 2 et 3 : une seconde pièce du style sur le même fichier, avec un autre `tint` | non | à faire |
| 6 | Mur rond du village, dessus de dalles | tout autour | jour | absent | fort | réutiliser | genre `masonry`, 1,5 à 1,6 m, quatre tracés : le mur a deux bouts qui se chevauchent | non | à faire |
| 7 | Grand escalier droit vers la tour, 45 marches environ | gauche du centre | jour | absent | fort | réutiliser | genre `stairs`, 2 m de large, deux volées avec un palier | non | à faire |
| 8 | Petit escalier vers la maison du haut | centre | jour | absent | faible | réutiliser | genre `stairs`, 1 m | non | à faire |
| 9 | Terrasse dallée de l'auberge, deux marches au bord | devant les arches | jour | absent | fort | réutiliser | genre `flagstones`, contour du relevé, et `stairs` pour les deux marches | non | à faire |
| 10 | Mur de soutènement moussu entre les deux rangs de maisons | centre | jour | absent | moyen | réutiliser | genre `masonry`, 1,6 m ; mousse à demander à la comparaison | non | à faire |
| 11 | Chemins de terre rousse | entre les maisons, autour de l'enclos | jour | absent | moyen | réutiliser | genre `path`, 1,7 à 2,5 m | non | à faire |
| 12 | Cratère : pente d'herbe rase, orgues et éboulis noirs | droite | jour | partiel : le vrai relief | fort | code | relief ; `crag` et `rock` noirs sur la pente proche ; paroi du fond en sol nu, `sheer` 1,5 la montre en roche | oui | à faire |
| 13 | Lac rond, bleu nuit | droite | jour | absent | fort | réutiliser | `water` du relief à −90 m ; bleu nuit par `light.water` | non | à faire |
| 14 | Forêt des bords retirée | tout le cratère | jour | l'inverse : bois dans le jeu | fort | code | `cleared` du relief | non | à faire |
| 15 | Pierres dressées et bornes de basalte, une douzaine | crête, mur, chemins | jour | absent | moyen | réutiliser | genre `menhir`, 1 à 2,1 m, 11 ; les quatre du bord du fond sont hors du carreau | non | à faire |
| 16 | Bruyère rose en grandes nappes | bas gauche et crête | jour | absent | fort | code | genre `bed` pour les touffes proches, `heath` pour les nappes ; `bed` est mauve : lui ajouter une couleur de style, voir « Les places » | oui | à faire |
| 17 | Genêts et genévriers | bas | jour | absent | moyen | réutiliser | genre `scrub`, 0,5 à 3,2 m, 27 | non | à faire |
| 18 | Blocs de basalte dans l'herbe | bas, et pied de la tour | jour | absent | moyen | réutiliser | genre `rock`, 0,7 à 2,2 m, noir | non | à faire |
| 19 | Volcans à l'horizon, dont un grand cône à sommet plat | fond | jour | partiel : le vrai relief | fort | réutiliser | le lointain du moteur ; le puy de Dôme y est | non | à faire |
| 20 | Trois arches éclairées de l'intérieur, lumière sur la terrasse | auberge | nuit | absent | fort | réutiliser | `lit` au fond (z 0,8), `spill` par arche | non | à faire |
| 21 | Fenêtres et portes allumées | toutes les maisons | nuit | absent | fort | réutiliser | `pane` | non | à faire |
| 22 | Une lanterne sur chaque cheminée | toits | nuit | absent | moyen | réutiliser | genre `bulbs`, posé en haut de la cheminée | non | à faire |
| 23 | Feu au sommet de la tour, deux fentes allumées | tour | nuit | absent | fort | réutiliser | `lamps` du modèle à y 11,5, `pane` dans les fentes et la porte | non | à faire |
| 24 | Lanternes sur le mur rond, les marches et les bornes, une vingtaine | partout | nuit | absent | fort | réutiliser | genre `bulbs` sur le dessus du mur, `lamp` aux bornes et sur la crête ; celles du bord du fond sont hors du carreau | non | à faire |
| 25 | Pleine lune et son reflet sur le lac | haut et droite | nuit | partiel : la lune du moteur | moyen | réutiliser | le reflet de nuit du moteur | non | à faire |

## Les places

```json
"halt": "la-coquille", "style": "volcan", "x": 695925, "y": 6528275, "heading": 343
```

La clé dit le numéro de l'élément, puis « vu » ou « supposé ». `on` est le rang de la pièce, dans l'ordre ci-dessous, à partir de 0. Tout se pose sur le relief ; la hauteur des plantes, des rochers et des pierres est le troisième nombre de chaque `spot`, celle du sol le troisième de chaque point de `line`.

```json
{
 "pieces": {
  "1 auberge": {"name": "auberge", "at": [-16, -2.4], "turn": 51, "scale": [0.94, 1.1, 1.05], "up": 0},
  "2 tour": {"name": "tour", "at": [-16.5, -30.4], "turn": 50, "scale": [1.22, 1.02, 1.22], "up": 11},
  "3 maison à étage": {"name": "maison", "at": [-0.1, 3.3], "turn": 43, "scale": 1, "up": -1.2},
  "4 enclos": {"name": "enclos", "at": [12, 2.6], "turn": 51, "scale": [0.95, 0.9, 0.95], "up": -0.4},
  "5 maison basse 1, contre l’escalier": {"name": "maisonBasse", "at": [-4.9, -12.1], "turn": 57, "scale": 0.92, "up": 3.6},
  "5 maison basse 2, en haut, toit gris": {"name": "maisonBasse", "at": [1.6, -17.9], "turn": 62, "scale": 1.04, "up": 3.8},
  "5 maison basse 3, à droite, toit gris": {"name": "maisonBasse", "at": [9, -10.8], "turn": 60, "scale": 0.93, "up": 2},
  "5 maison basse 4, au milieu": {"name": "maisonBasse", "at": [4.8, -5], "turn": 58, "scale": 0.86, "up": 1.4}
 },
 "dressing": {
  "6 mur rond, de la terrasse à l’enclos — vu": {"kind": "masonry", "size": 1.6, "line": [[-13.9, 5.6], [-11.4, 7], [-8.8, 8.5], [-3.6, 11.2], [1.6, 12.7], [7.2, 12.4], [12.3, 11.2], [16.6, 8.5], [19.4, 5.7]]},
  "6 mur rond, à droite et derrière les maisons — vu": {"kind": "masonry", "size": 1.6, "line": [[19.4, 5.6], [19.1, 2.5], [17.4, -3], [16.4, -10], [15.2, -19], [11.6, -27], [5, -29.4]]},
  "6 mur rond, sous la terrasse — vu": {"kind": "masonry", "size": 1.5, "line": [[-34, 1.4], [-31, 3.2], [-26.8, 5.4], [-23.1, 7], [-18.5, 8.2], [-15.6, 8.8]]},
  "6 mur rond, derrière l’auberge — vu à gauche, supposé ensuite": {"kind": "masonry", "size": 1.6, "line": [[-34.4, 0.8], [-33.4, -4], [-31.4, -9], [-27.6, -14.4], [-22, -18.4], [-15.4, -20]]},
  "9 terrasse dallée de l’auberge — vu": {"kind": "flagstones", "line": [[-16.4, 3.4], [-14.4, 0.9], [-10.6, -0.6], [-7.9, -1.9], [-6, -2.5], [-5.3, 1.7], [-8.8, 5.2], [-12.3, 4.5], [-13.8, 5]]},
  "9 deux marches au bord de la terrasse — vu": {"kind": "stairs", "size": 3, "line": [[-6.4, 3.8, -0.6], [-7.3, 2.9, 0]]},
  "7 grand escalier, de la terrasse au premier palier — vu": {"kind": "stairs", "size": 2, "line": [[-5.4, -2.1, 0], [-6.1, -5, 0.9], [-6.8, -7.5, 1.9]]},
  "7 grand escalier, du palier à la tour — vu": {"kind": "stairs", "size": 2, "line": [[-7.2, -8.1, 2], [-9.4, -10.2, 3], [-10.4, -13, 4.5], [-11.4, -16.5, 6.3], [-12.6, -19.9, 8.4], [-13.9, -22.7, 10.8]]},
  "8 petit escalier vers la maison du haut — vu": {"kind": "stairs", "size": 1, "line": [[1.5, -12.7, 3.3], [-1.9, -15, 4.2]]},
  "10 mur moussu entre les deux rangs — vu": {"kind": "masonry", "size": 1.6, "line": [[-1.7, -2.2, 0.9], [-3.4, -5, 2], [-1.1, -7.2, 2.1], [1.7, -11.7, 2.2], [4.4, -14.5, 2.3], [7.3, -17, 2.4]]},
  "10 muret au bout de l’auberge — vu": {"kind": "masonry", "size": 1.5, "line": [[-7.5, -4.4], [-7.9, -6.8]]},
  "11 chemin du rang du haut — vu": {"kind": "path", "size": 1.5, "line": [[-7, -7.8], [-4.2, -7], [-1.8, -9.2], [0.6, -12.6], [3.2, -14.8], [6.4, -18.8], [6.4, -22]]},
  "11 chemin autour de l’enclos — vu": {"kind": "path", "size": 2, "line": [[-7.2, 4.4], [-4.6, 7.6], [0, 9.2], [4.9, 8.6], [5.7, 4], [5.2, -1.6], [8, -4.4], [12.6, -7.6]]},
  "11 chemin derrière l’enclos — vu": {"kind": "path", "size": 1.6, "line": [[4.9, 9], [9.6, 9.6], [14.6, 8.2], [17.6, 4.8]]},
  "11 chemin du mur, à gauche — vu": {"kind": "path", "size": 1.6, "line": [[-13, 6.4], [-16.6, 6.6], [-24.6, 4.8], [-29.4, 0.6]]},
  "11 seuil de la tour — vu": {"kind": "flags", "size": 2.2, "line": [[-13.9, -22.9], [-14, -25.6], [-14.4, -28]]},
  "11 marches du chemin de la crête, à gauche de la tour — vu": {"kind": "stairs", "size": 1.4, "line": [[-23, -29.4, 8.4], [-20, -32, 10.9]]},
  "15 pierres dressées de la crête — vu": {"kind": "menhir", "spots": [[-30.6, -31.2, 2.1], [-34.3, -29, 1.6], [-38.2, -36.4, 1.5], [-33.1, -46, 1], [-7.1, -52.5, 1.4], [-2.3, -49.6, 1], [1.8, -56.6, 1]]},
  "15 bornes du mur et des chemins — vu": {"kind": "menhir", "spots": [[8.5, -31.6, 1.8], [13.2, -6.4, 1.5], [20.3, 5.9, 2], [19.5, 16, 1.6]]},
  "18 blocs de l’avant — vu": {"kind": "rock", "spots": [[-3.5, 14.9, 1.1], [-7.7, 17.4, 1.5], [2.3, 14.4, 1], [3.8, 15.1, 1.1], [5.8, 17.4, 1.1], [1.1, 14.1, 0.7], [15.3, 12.7, 0.8], [24.7, 10.8, 1.6], [25.6, 12, 1.3], [25.2, 16.5, 1], [32.1, 13.1, 1.4], [-19.3, 13.2, 0.8], [23.4, 9.4, 0.9], [21.3, 4.9, 1]]},
  "18 blocs au pied de la tour, à gauche — vu": {"kind": "rock", "spots": [[-32.3, -32.8, 1.8], [-30.8, -35.4, 2], [-27.9, -34.5, 2.2], [-25.5, -34.9, 2], [-28.3, -39.8, 1.6], [-19.8, -24.4, 1.6], [-49.9, -39.4, 2], [-44.9, -34.8, 1.8], [-42.9, -36.1, 2], [-47.7, -33.2, 1.4], [-37.6, -28.8, 1.4], [-42.4, -29.3, 1.3]]},
  "18 blocs à droite du grand escalier — vu": {"kind": "rock", "spots": [[-11.7, -23.1, 1.4], [-10.5, -23.5, 2], [-9.5, -25.9, 2], [-8.6, -28.2, 1.6], [-8.8, -42.7, 1.1], [-0.8, -41.7, 1.1], [-7.9, -23.7, 1], [-7, -34.6, 1]]},
  "12 orgues de basalte sur la pente, à droite — vu": {"kind": "crag", "size": 2.4, "spots": [[7.6, -45.5, 2.8], [12.7, -41.7, 3.2], [16.1, -39.9, 3.2], [21.7, -26.9, 2.7], [18.6, -38.7, 3.2]]},
  "12 rochers de la pente du lac — vu": {"kind": "rock", "spots": [[18.4, -27.1, 1.6], [20.4, -20, 1.5], [23.1, -19.1, 1.4], [21.9, 0.2, 1.2], [24.2, -0.8, 1.4], [24.9, 4, 1.2], [25.9, 5.3, 1.5], [14, -38, 1.8], [10.2, -40, 1.6], [22.8, -11.7, 1]]},
  "16 lande de bruyère, à gauche — vu": {"kind": "heath", "line": [[-45, -22], [-33, -20], [-30, -10], [-35, 0], [-34, 10], [-20, 12], [-10, 16], [-8, 26], [-24, 32], [-38, 24], [-45, 6]]},
  "16 lande de bruyère, de l’avant — vu": {"kind": "heath", "line": [[-8, 16], [4, 18], [16, 16], [24, 10], [30, 16], [20, 28], [4, 34], [-6, 30]]},
  "16 lande de bruyère, sous la crête — vu": {"kind": "heath", "line": [[-10, -31], [-5, -25], [4, -32], [14, -34], [14, -42], [0, -44], [-10, -40]]},
  "16 bruyère, bas gauche — vu": {"kind": "bed", "size": 0.8, "line": [[-23.6, 9.5], [-21.9, 7.1], [-18.1, 6.6], [-15.2, 9], [-11.6, 11.4], [-12.7, 14.6], [-10.5, 17.4], [-18.7, 17.4]]},
  "16 bruyère, bande de l’avant — vu": {"kind": "bed", "size": 0.65, "line": [[-6.3, 13.4], [-1.8, 13.3], [1.4, 17.6], [-4.9, 17.4]]},
  "16 bruyère, contre le mur à gauche — vu": {"kind": "bed", "size": 0.6, "line": [[-34.8, -13.8], [-29.7, -9.6], [-26.6, -2.6], [-28.3, -0.4], [-36.7, -11.2]]},
  "16 bruyère, sous le mur à droite — vu": {"kind": "bed", "size": 0.6, "line": [[11.8, 12.2], [19.5, 8.1], [21.7, 8.5], [16.2, 13.2], [10.8, 14.9]]},
  "16 bruyère, bas droite — vu": {"kind": "bed", "size": 0.6, "line": [[15.8, 15], [20.6, 12.8], [23.1, 17.2], [15.5, 17.4]]},
  "16 bruyère, crête à droite de la tour — vu": {"kind": "bed", "size": 0.6, "line": [[-9.6, -48.7], [-0.2, -46.2], [7.1, -38.7], [1.7, -39.9], [-6.5, -43.4]]},
  "16 touffes du jardin — vu": {"kind": "bed", "size": 0.6, "line": [[5.5, 7.7], [8.3, 7], [8.5, 8.6], [6.2, 9.2]]},
  "17 genévriers et genêts — vu": {"kind": "scrub", "spots": [[-14.7, 8.5, 2.9], [-11, 11, 2.8], [-8.7, 11.8, 2.7], [-15.7, 7.2, 1.8], [-5.7, 12.7, 2.3], [-7.5, 9.6, 1.3], [-9.1, 15.2, 2.4], [-11.6, 15.7, 2], [-15.1, 14.6, 1.6], [-4.3, 17.1, 2], [0.2, 15.7, 1.7], [7, 14.3, 1.5], [17.3, 13.2, 1.7], [20.6, 14.1, 1.5], [10.3, 17.5, 1.8], [12.6, 17.7, 1.4], [15, 12.6, 1.6]]},
  "17 petits genêts — vu": {"kind": "scrub", "spots": [[-27.7, 1.5, 1.1], [-23, 9.4, 1.4], [-20.4, 8.6, 1.2], [8.2, 8.5, 0.8], [-1.5, -40.4, 1.8], [-4.7, -41.7, 1.6], [-40.6, -21, 1.6], [-34, -23.2, 1.4], [17.1, 17.4, 1.2], [-7.2, -24.7, 1.3]]},
  "16 touffes sèches au pied des murs — vu": {"kind": "tuft", "spots": [[-19.2, 4.3, 0.5], [-3.5, 6.8, 0.5], [-2.2, 7.3, 0.5], [4.5, -8.8, 0.4], [-10.3, -17, 0.4], [-2.9, -23.9, 0.4], [2.6, 5.1, 0.4], [19.5, -0.6, 0.4], [14.9, -5.5, 0.5], [-24.5, 0, 0.4], [7.6, 4.3, 0.4]]},
  "20 fond des trois arches de l’auberge — vu": {"kind": "lit", "size": 2.2, "at": [-4, 1], "on": 0},
  "20 fond de l’arche du milieu — vu": {"kind": "lit", "size": 2.2, "at": [0, 1], "on": 0},
  "20 fond de l’arche de droite — vu": {"kind": "lit", "size": 2.2, "at": [4, 1], "on": 0},
  "20 lumière au sol, arche de gauche — vu": {"kind": "spill", "size": 2.6, "at": [-4, 4.8], "on": 0},
  "20 lumière au sol, arche de milieu — vu": {"kind": "spill", "size": 2.6, "at": [0, 4.8], "on": 0},
  "20 lumière au sol, arche de droite — vu": {"kind": "spill", "size": 2.6, "at": [4, 4.8], "on": 0},
  "21 fenêtres de l’étage de l’auberge — vu": {"kind": "pane", "size": 0.9, "spots": [[-4, 3.86, 4.7], [0, 3.86, 4.7], [4, 3.86, 4.7]], "on": 0},
  "21 fenêtres du pignon de l’auberge — vu": {"kind": "pane", "size": 0.8, "turn": -90, "spots": [[1.4, 6.62, 4.6], [1.1, 6.66, 1.2]], "on": 0},
  "21 fenêtres et porte de la maison à étage — vu": {"kind": "pane", "size": 0.9, "spots": [[-1.95, 2.72, 2.15], [-0.1, 2.72, 2.15], [1.5, 2.72, 2.15], [-0.1, 2.5, 0.35]], "on": 2},
  "21 seuil de la maison à étage — vu": {"kind": "spill", "size": 1.8, "at": [0, 3.6], "on": 2},
  "21 fenêtre du pignon de la maison à étage — vu": {"kind": "pane", "size": 0.6, "turn": -90, "spots": [[-0.1, 3.75, 2.2]], "on": 2},
  "21 fenêtres et porte de la maison basse 1 — vu": {"kind": "pane", "size": 0.9, "spots": [[-1.8, 2.34, 0.9], [-0.1, 2.24, 0.5], [1.8, 2.34, 0.9]], "on": 4},
  "21 fenêtres et porte de la maison basse 2 — vu": {"kind": "pane", "size": 0.9, "spots": [[-1.8, 2.34, 0.9], [-0.1, 2.24, 0.5], [1.8, 2.34, 0.9]], "on": 5},
  "21 fenêtres et porte de la maison basse 3 — vu": {"kind": "pane", "size": 0.9, "spots": [[-1.8, 2.34, 0.9], [-0.1, 2.24, 0.5], [1.8, 2.34, 0.9]], "on": 6},
  "21 fenêtres et porte de la maison basse 4 — vu": {"kind": "pane", "size": 0.9, "spots": [[-1.8, 2.34, 0.9], [-0.1, 2.24, 0.5], [1.8, 2.34, 0.9]], "on": 7},
  "20 lueur dans l’enclos — vu": {"kind": "spill", "size": 3.4, "at": [0, 0], "on": 3},
  "23 porte et fentes de la tour — vu": {"kind": "pane", "size": 0.5, "spots": [[0, 0.72, 3.4], [0, 0.62, 6.5], [-0.1, 0.3, 0.6]], "on": 1},
  "23 seuil de la tour — vu": {"kind": "spill", "size": 1.8, "at": [0, 3], "on": 1},
  "22 lanternes des cheminées de l’auberge — vu": {"kind": "bulbs", "size": 0.13, "spots": [[-6.3, 0, 10.7], [5.7, 0, 10.7]], "on": 0},
  "22 lanterne de la cheminée de la maison à étage — vu": {"kind": "bulbs", "size": 0.12, "spots": [[-3.2, 0, 6.6]], "on": 2},
  "22 lanterne de la cheminée de la maison basse 1 — vu": {"kind": "bulbs", "size": 0.12, "spots": [[-2.75, 0, 4.8]], "on": 4},
  "22 lanterne de la cheminée de la maison basse 2 — vu": {"kind": "bulbs", "size": 0.12, "spots": [[-2.75, 0, 4.8]], "on": 5},
  "22 lanterne de la cheminée de la maison basse 4 — vu": {"kind": "bulbs", "size": 0.12, "spots": [[-2.75, 0, 4.8]], "on": 7},
  "24 lanternes sur le dessus du mur rond — vu": {"kind": "bulbs", "size": 0.14, "spots": [[-24.8, 6.3, 1.8], [-8.9, 8.5, 1.8], [1.6, 12.7, 1.8], [12.3, 11.2, 1.8], [19.3, 5.8, 1.8], [17.2, -3.4, 1.8], [16.2, -11, 1.8], [14.6, -20.4, 1.8]]},
  "24 lampes des bornes, des chemins et de la crête — vu": {"kind": "lamp", "spots": [[-30.1, -30.7, 0.8], [-37.7, -35.9, 0.8], [-32.6, -45.5, 0.8], [-6.6, -52, 0.8], [2.3, -56.1, 0.8], [9, -31.1, 0.8], [19.2, 16.6, 0.8], [25.4, 5.8, 0.7], [17.2, -7.1, 0.7], [-8.4, -19, 0.6], [-4.3, -5.9, 0.6]]}
 }
}
```

**Genres regardés avant d'en proposer un neuf** : `masonry` fait déjà le mur rond (assises de blocs taillés, dessus de dalles usées, 2 triangles la pierre) ; `wall`, `rampart` (brique) et `dyke` sont moins proches ; `crag` et `scrub` servent tels quels. **Aucun genre à écrire.**

**À régler à la pose**

- **La bruyère** : `bed` tire toujours sa couleur de la lavande. Ajouter à `Palette` une couleur facultative, par exemple `bloom: ['#8a5548', '#e6b295']`, que `bed` prend à la place ; `heath` prend `grass`, ici `#a0705a`. Sans cela elle est violette, vu à l'écran.
- **Le sol du cratère** : `soil` ne donne `verge` et `rock` qu'au carreau du village. Sur les carreaux voisins, `relief` (`build/ground.ts`) peint la pente avec `bare`, en beige clair : la paroi du fond, noire et verte sur la photo, sort couleur sable, et une couture nette se voit du quai. Y donner à `bare`, dans le contour de `cleared`, `verge` pour le plat et la teinte sombre de `rock` pour la pente. **C'est l'écart le plus fort du plan.**
- **Couleurs du style** : `earth` `#8a6a50`, `track` `#74523c`, `stone` `['#2d2825', '#6d5b4a']`, `tile` `#5f5b5b`, `rock` `['#1c1a19', '#6f6a62']`, `leaf` `['#2f3a1c', '#7d8440']`, `verge` `#8b8a44`, `shutter`, `door` et `planks` `#8f4a23`, `sheer` 1,5 ; `few`. Pour la terrasse, `flagstones` prend `stone` : trop sombre, les dalles de la photo sont beiges (`#b29a85`). À essayer.
- **Lumière** : `reach` [400, 1000], `meadows`, `woods` [0,6 ; 0,6 ; 0,45], `water` [0,12 ; 0,28 ; 0,4 ; 0,15] : valeurs de l'essai, à revoir à la comparaison. Sur la photo, le soleil vient de la droite et de devant, bas : l'ouest-nord-ouest, un soir d'été.
- **`lamps` des modèles** : auberge, une par arche (x −4, 0 et 4 ; y 2 ; z 2,5) et trois devant les fenêtres (y 5,2 ; z 4,2) ; tour, une au sommet (0 ; 11,5 ; −0,4), une à la porte (0 ; 1,2 ; 1,2), une par fente (y 3,7 et 6,9) ; maison, maison basse, une devant la porte (z 3) ; enclos, une au milieu (0 ; 1 ; 0).
- **Orgues** : la troisième valeur de `rock` (roche étirée vers le haut) est sur `feat/villages-3d-doubs`. Si cette branche est réunie, mettre 1,8 : le basalte se lira en colonnes.
- **`DECORS`** : ajouter `limoges-clermont` **à la fin** de la liste ; `scene/decor.test.ts` lit le premier.

## Ce qui ne passe pas

| Constat | Solution |
|---|---|
| Les cheminées de l'auberge tombent 27 à 33 px à côté, son toit 10 à 15 px trop à gauche : sur la photo elle est plus courte et plus profonde que le modèle | Échelle 0,94 ; 1,1 ; 1,05, la meilleure des deux. Plus courte, les arches s'écraseraient |
| Le puy de Dôme est 25 px plus haut et plus pointu que le cône de la photo, et un cône boisé (le puy de Côme n'est pas lui) se lève devant, à sa gauche | Rien : c'est le vrai lointain, qui reste |
| La paroi du fond du cratère a des orgues noires sur la photo ; ici c'est une pente nue de 35 à 50°, beige | La couleur : voir « À régler à la pose ». Les orgues : le bord de carreau interdit l'habillage ; essayer un niveau à `crags` sur ce bord |
| Les quatre lanternes du bord du fond, la nuit | Hors du carreau : abandonnées |
| Les portes de la maison à étage font 1,4 m, celles des maisons basses 1,5 à 1,8 m | Rien : c'est dans le modèle. L'agrandir l'écarterait de la photo |
| Les maisons basses 1 et 2 ne laissent que 1,3 m pour le petit escalier | Escalier de 1 m, au lieu de 1,2 ; la 2 est reculée de 0,3 m |
| Le bas du grand escalier traversait l'angle de la maison basse 1 | Escalier passé à 1,2 m du mur, avec un palier : il est environ 1 m trop à gauche |
| La voie passe à 68 m derrière, 60 m au-dessus | Hors du cadre de la photo ; en vol libre elle se voit au-dessus de la tour |

## Le replat

```ts
ledge: { at: [-0.1, 10.75, -0.1], way: 0 } // `tour`, dans build/styles.ts
```

- **C'est le sol de la couronne, pas la dalle.** Il est plat sur 1,4 × 1,9 m dans le modèle, ouvert sur +Z : elle s'envole par l'ouverture, au-dessus de la dalle.
- **La dalle à 9,6 m, prévue d'abord, ne convient pas** : plate et libre, mais le mur de la couronne, 2,4 m plus haut juste derrière, la cache à la vue d'arrivée. Neuf places de la dalle essayées, toutes refusées.
- **Vérifié sur une copie du vol libre** (`feat/villages-3d` et `feat/vol-libre-villages` réunies), village posé, halte au km 198,8 : dans `perch.test.ts`, sol plat, envol, retour, vue, et trajets du quai au replat passent, sans toit, mur ni arbre. Tient aussi à 10 cm près à gauche, à droite et devant ; pas à 10 cm derrière.
- **À savoir à la pose** : les fichiers entrelacés sont lus de travers par `shapeOf` dans `perch.test.ts` : y lire les positions selon `byteStride` (une ligne, déjà notée dans la fiche Occitanie).

## Le budget

Limite : 450 000 triangles et 150 appels de dessin, jamais relevée. Compté sur la copie d'essai, lampes de nuit comprises.

| Vue | Village posé | Sans lui |
|---|---|---|
| Depuis la voie, km 197,4 à 200,4 | 253 534 triangles, 114 appels | 265 857 et 121 |
| Depuis la voie, vue tournée, km 198 à 199,8 | 252 397 triangles, 132 appels | 273 007 et 132 |
| Vol libre, à moins de 600 m du village | **355 595 triangles, 130 appels** | 351 711 et 131 |
| Vol libre, au-delà de 600 m | 383 436 triangles, **162 appels** | 383 436 et 161 |

- **Le village tient partout**, et il allège la voie : le bois retiré pèse plus que lui.
- **À trancher : le vol libre dépasse 150 appels loin du village**, dans 481 vues sur 80 645, de 600 m à 2,5 km à l'est, au-dessus de la forêt. **418 dépassent déjà sans le village** : c'est la vraie forêt des Puys, pas le plan, et rien dans `decor.json` ne l'atteint (`crowd` essayé, sans effet). À régler dans le vol libre : resserrer sa zone à 600 m autour de ce village, ou moins de groupes d'arbres par carreau.
- **Le plan pèse 61 100 triangles** : modèles 30 440, bruyère proche 10 500, mur rond et mur moussu 6 200, sol 8 200, escaliers 1 600, lumières 1 600, le reste 3 300.
- **La part du village : 100 000 triangles au plus**, pour garder 5 000 de marge même si tout porte une ombre. Ce qui reste va d'abord à la bruyère, puis aux rochers de la pente. Garder 10 appels au plus : `few` y aide.

## Ce qui n'est pas vérifié

- Le style : l'essai a des teintes et des `lamps` provisoires. Le mur rond y est trop brun, avec des pierres trop blanches ; l'escalier et la terrasse y sont trop sombres.
- Les deux ajouts de code proposés : décrits, pas écrits.
- La lune et son reflet sur le lac ; la lumière au fond des arches et dans l'enclos, avec les vraies `lamps`.
- Le lac sur le bord des deux carreaux, vu de près en vol libre ; la neige et l'hiver.
- Le budget avec le style définitif ; l'essai sur téléphone.
- `node outils/check.mjs` en entier, village posé. Sur la copie d'essai passent `villages.mjs --controle` et `perch` pour ce seul village : les autres villages sans `ledge` font échouer ce test.

## Plus tard, par Meshy

| N° | Élément | Image à fournir ou à générer | Crédits estimés | Autres villages qui s'en serviraient |
|---|---|---|---|---|
| 12 | Paroi d'orgues de basalte | un pan de roche seul | 34 | — |

## Les tours

| Tour | Manques d'effet fort | Faits | Triangles et appels de dessin |
|---|---|---|---|
| — | rien n'est posé | — | 61 100 triangles prévus, voir « Le budget » |
