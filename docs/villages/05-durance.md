# Les Balcons de la Durance (05-durance) : fiche d'habillage

Ce que montre la photo, ce que montre le jeu, et le sort de chaque écart. Tenue par le skill `creer-village`. Étapes 1 et 3 faites le 2026-12-28, étape 4 (le plan) le 2026-12-29 ; rien n'est posé dans le jeu. Sauf mention contraire, les sorts sont des choix de l'agent.

- **Ligne et lieu** : halte de `lyon-valensole`, **défilé de Mirabeau** (915 100 ; 6 291 340), km 282,9, regard 30° ; choix de l'agent, voir [lieux.md](lieux.md). La section « Le lieu » compare les haltes à leur ancienne place
- **Bâtiments** (pièce, modèle, crédits) : Auberge du Balcon et maison bâtie, refaites d'après la photo ; Tour de l'Éperon, Maison sous Roche, Escalier de Falaise, d'après les pièces ; `village-durance-{auberge,maison,tour,troglodyte,escalier}.glb`, vus sur leurs quatre côtés. 204 crédits dépensés
- **Dernière comparaison** : aucune

## Les pièces

Ouvertes une par une, de jour et de nuit, puis bords mesurés au pixel (images de 1 024 px). « Bord droit » : la part du côté de la silhouette qui suit une ligne droite, à 3 px près.

| Pièce | Fichier | Bord droit | Coupée | Crédits de 3D |
|---|---|---|---|---|
| 01 Auberge du Balcon | `pieces/jour/01-auberge-jour.png` | à gauche, 32 % de la hauteur : c'est l'angle du rez-de-chaussée, l'étage est en retrait derrière lui | non | 30 |
| 02 Tour de l'Éperon | `pieces/jour/02-tour-jour.png` | aucun (8 % au plus) | non | 30 |
| 03 Maison sous Roche | `pieces/jour/03-maison-jour.png` | aucun (14 % au plus) | non | 30 |
| 04 Escalier de Falaise | `pieces/jour/04-escalier-jour.png` | aucun (7 % au plus) | non | 30 |
| Auberge, refaite depuis la photo recadrée | `auberge-opaque.png` | — | non | 12 + 30 |
| Maison bâtie, faite depuis la photo recadrée | `maison-batie-opaque.png` | — | non | 12 + 30 |
| **Total** | | | **aucune** | **204** |

La pièce 01 et la pièce 03 ne ressemblaient pas à la photo (tableau plus bas) : l'auberge a été refaite, et les maisons ont reçu un modèle à elles. Le détourage de Meshy avait rendu l'étage de l'auberge à moitié transparent ; la couleur a été
retrouvée par calcul, et un pan de mur entre les fenêtres 4 et 5 recouvert avec le pan voisin. Le premier modèle d'auberge, à trois baies, reste dans les bruts sous `auberge-trois-baies.glb`.

### Les modèles

| Modèle | Largeur × hauteur × profondeur | Triangles (limite) | Poids | Porte |
|---|---|---|---|---|
| `village-durance-auberge.glb` | 17,09 × 5,20 × 4,78 m | 8 000 (8 000) | 700 Ko | baies de 1,65 m |
| `village-durance-maison.glb` | 6,38 × 2,80 × 3,01 m | 2 000 (2 000) | 552 Ko | 1,74 m |
| `village-durance-troglodyte.glb` | 3,40 × 2,60 × 4,34 m | 1 998 (2 000) | 469 Ko | 1,80 m |
| `village-durance-tour.glb` | 5,68 × 15,50 × 7,14 m, plateforme comprise | 4 000 (4 000) | 539 Ko | 1,62 m, en haut |
| `village-durance-escalier.glb` | 2,65 × 4,00 × 5,87 m | 3 000 (3 000) | 488 Ko | aucune ; marches de 0,24 m environ, passage de 1,45 m |

Toutes les façades regardent +Z. Aucun trou vu. Ce que Meshy a inventé, et ce qu'il faut en faire :

- **Auberge** : une petite fenêtre aussi sur le côté gauche ; le dos est un mur nu, à plaquer contre la falaise. Le fond des baies est à z 1,2, la façade à z 2,3.
- **Maison** : le dos a une marche là où les tuiles dépassent les lauzes ; à adosser à la pente. Volets plus sombres que sur la photo.
- **Troglodyte** : l'arrière est un gros rocher rond, le côté droit un mur sans fenêtre. À enfoncer dans la paroi, pas à poser seul.
- **Escalier** : le dos et le côté droit sont en gros blocs réguliers, moins naturels que le côté gauche. Tourner le côté gauche vers la vue, enterrer les autres.
- **Tour** : les quatre faces sont bonnes. La porte et la plateforme sont sur la façade ; la plateforme avance jusqu'à z 3,5.

### Pièces et photo : ce qui ne se ressemblait pas, et ce qu'il en reste

Mesuré à l'œil sur la photo agrandie, avec la perspective.

| Élément | Sur la pièce d'origine | Sur la photo | Écart qui reste |
|---|---|---|---|
| Auberge | 3 baies, 3 fenêtres ; façade 1,8 fois plus longue que haute ; gros rocher sur le toit | 5 baies, 5 fenêtres, deux lucarnes ; 3,6 fois plus longue que haute ; toit de lauzes à un pan, tuiles aux deux bouts, falaise derrière | **refaite** : tout y est. Moellons plus petits et plus ronds que les grosses assises de la photo. Faible |
| Maison | 1 porte, 1 volet, façade presque carrée, masse de rocher autour | bâtie, deux fois plus longue que haute, lucarne à gauche, fenêtre sur le côté droit, toit à moitié en tuiles | **refaite** : tout y est ; le pan de tuiles est d'un seul tenant, celui de la photo est troué. Faible |
| Tour | 1 porte en haut ; largeur sur hauteur 0,47 | 2 ouvertures en haut, **2 portes au pied** ; plus trapue (0,58, soit un cinquième plus large) | moyen, voir n° 3 |
| Escalier | 2 volées dans le même sens, entre deux parapets de roche, 3 niches | **6 volées en lacets**, ouvertes, avec un muret bas d'un seul côté par endroits ; des dizaines de points de lumière | moyen, voir n° 9 |

La Maison sous Roche ressemble aux maisons creusées de la photo : elle sert à celle d'en haut à gauche (n° 6) et à la grappe de gauche (n° 7), sous le nom `troglodyte`.

## Le lieu : trois haltes comparées

Ce que la photo exige : un fleuve large à gauche, en contrebas ; un versant rocheux qui monte à droite et derrière ; une vue dégagée sur la vallée et des collines bleues ; pas de ville au pied.
Mesuré sur les vrais carreaux, autour de l'auberge de `sites.json`, avec les fonctions du moteur :

| | **Mirabeau** (km 281,0) | Mérindol (km 242,0) | Manosque (km 301,6) |
|---|---|---|---|
| Sorte actuelle | grand mât : l'engin descend 122 m | vire : l'engin descend 18 m | toits : l'engin descend 7 m |
| Dénivelé dans 17, 45, 150 m | 2,0 ; **33,8** ; **166,9 m** | 5,9 ; 6,0 ; 23,3 m | 1,2 ; 2,3 ; 15,6 m |
| Versant | à droite de la ligne : 32 m de haut à 45 m, 63 m à 80 m, 155 m à 150 m | à gauche : 18 m à 150 m, puis plat | aucun |
| Eau | à 170 m, à gauche, 3 à 7 m sous la place | tout autour, au ras de la place : 42 % du sol dans 45 m | aucune à 900 m |
| Bâti dans 45, 150 m | 0 % ; 0 % | 0 % ; 0 % | 61 % ; 56 % |
| Ce qui gêne | une route occupe 19 % du sol dans 45 m ; la place actuelle est au pied du versant, pas dessus | la falaise manque : tout serait à modeler | la ville |

- **Mirabeau, recommandé, de loin.** En regardant dans le sens de la ligne, la rivière est à gauche et le versant à droite : c'est déjà la composition de la photo. Il reste à monter le village de 45 à 80 m vers la droite, sur la pente, pour
  retrouver la vue plongeante, puis à y modeler les terrasses et la roche. La gare n'a pas besoin de bouger pour essayer.
- **Mérindol, second choix** : la plus belle eau, mais il faudrait inventer toute la falaise.
- **Manosque, à écarter pour ce village** : ni eau, ni versant, et plus de la moitié du sol est bâti.
- L'étape 2 doit encore choisir le point exact, et regarder d'autres places le long de la ligne, comme le skill le demande.

## L'organisation

Écrit par l'Architecte le 2026-12-29, sur la photo de jour ; la nuit a servi à compter les marches et les lampes.

- **Ce qui commande** : une montée en lacets, d'en bas au centre jusqu'à la tour, seule sur le ciel. L'auberge, long volume horizontal, coupe le versant à mi-hauteur.
- **Côtés** : à gauche le vide, le fleuve en contrebas et la plaine ; à droite et derrière, la falaise ferme tout. Devant, l'oliveraie en trois terrasses.
- **Étages**, de bas en haut : oliveraie ; les deux maisons basses ; l'auberge ; la maison haute de droite ; le banc de la maison creusée ; la crête et la tour.

Liaisons :

- l'escalier longe l'oliveraie, passe entre deux roches, arrive au palier de la maison basse de droite, repart à gauche jusqu'au coin droit de l'auberge, longe son mur de droite, monte à droite jusqu'à la terrasse de la
  maison haute, repart à gauche jusqu'au banc, puis se perd dans la roche jusqu'à la tour ;
- la terrasse de l'auberge file à gauche, sans marche, et devient le toit de la grappe creusée ;
- la maison basse de gauche est au pied de la falaise, sous le bout gauche de l'auberge ; la maison basse de droite est sous la terrasse de la maison haute ;
- un cyprès cache le côté droit de la maison haute ; les oliviers cachent le bas des murs de l'oliveraie et cinq à sept marches de la volée 2.

**Caché** : le pied gauche des trois maisons, le pied de presque toutes les falaises, le bas de la volée 1, l'arrière de tout. **Supposé** : que la terrasse de la maison basse de gauche rejoint la grappe et l'éperon ; que le sommet est
un plateau presque plat ; que l'escalier est continu entre le banc et la tour.

## Le plan

- **Relevé** : `docs/villages/releves/05-durance.json` ; depuis `explorations/e6-atelier` : `node plan.mjs ../../docs/villages/releves/05-durance.json ../../fabrique/bruts/plans/05-durance`
- **Erreur** : 3,1 px sur les repères, 9,6 px sur les contrôles, 8,9 en médiane. Deux contrôles passent 15 px : le toit de la grappe haute (17) et le coin arrière gauche du toit de la maison basse de droite (16) ; bien lus, laissés
- **Cadrage de la photo** (`--place`) : `-3.2,42.7,16,-4.3,7.2`, champ 41,8°. La hauteur 16 se compte depuis le niveau 0, la terrasse basse de l'oliveraie
- **Horizon** : lu à 258 px, retrouvé à 288,7 px ; sous les 40 px d'écart que l'outil signale. Il tombe juste sur le banc de la maison creusée du haut
- **Limite de cette erreur** : elle ne juge pas les hauteurs. Avec des marches de 0,18 à 0,26 m, les repères restent à 3,1 ou 3,2 px : seules les tailles et les distances changent. Une dizaine de calculs, tous pour choisir les hauteurs ; les repères n'ont pas bougé depuis le premier
- **Niveau 0** : la terrasse basse de l'oliveraie. `[0 ; 0]` est 2,2 m devant le milieu de l'auberge et 1,3 m à sa gauche. Tailles en largeur × hauteur × profondeur, en mètres

| Bâtiment | Place [droite ; devant] | Sol (`up`) | Angle | Taille du modèle | Taille sur la photo | Hauteur du plan | Hauteur à donner | Écart retenu, et pourquoi |
|---|---|---|---|---|---|---|---|---|
| auberge (`auberge`) | [1,3 ; −2,2] | 8,8 | −38° | 17,1 × 5,2 × 4,8 | 15 × 4,8 × 5,4 | 5,1 | 5,1 | aucun ; baies de 1,6 m. La photo est 12 % plus courte que le modèle |
| tour (`tour`) | [17,9 ; −56,8] | 26,2 | 28° | 5,7 × 15,5 × 7,1 | 5 × 11,2 × 5,7 | 12,5 | 10, avancée (voir plus bas) | voir « Ce qui ne passe pas » : la garder ici la met à 102 m de l’appareil |
| maison haute droite (`maison`) | [18,1 ; −0,4] | 12,4 | −63° | 6,4 × 2,8 × 3 | 5,2 × 2,7 × 2,6 | 2,5 | 2,8 | porte de 1,55 m ; angle lu sur une façade courte, 10° à 20° près |
| maison basse droite (`maison`) | [12 ; 8,4] | 6 | −51° | 6,4 × 2,8 × 3 | 4,6 × 2,3 × 2,8 | 2,3 | 2,8 | porte de 1,44 m |
| maison basse gauche (`maison`) | [−7,6 ; −2,6] | 4,2 | −42° | 6,4 × 2,8 × 3 | 4,5 × 2,2 × 2,4 | 2,2 | 2,8 | porte de 1,34 m |
| creusee du haut (`troglodyte`) | [0,6 ; −16,9] | 16,1 | −41° | 3,4 × 2,6 × 4,3 | 3,5 × 2,4 × 4,4 | 2,6 | 2,6 | porte de 1,78 m ; distance donnée par sa seule taille : elle est à hauteur d’œil |
| creusee gauche haute (`troglodyte`) | [−13,4 ; −12,1] | 6,4 | 24° | 3,4 × 2,6 × 4,3 | 2,5 × 1,8 × 3,2 | 1,9 | 2,3 | porte de 1,33 m ; façade ronde sur la photo, angle peu sûr ; sans volet, avec un œil rond |
| creusee gauche verte (`troglodyte`) | [−10,6 ; −10,9] | 6,4 | −34° | 3,4 × 2,6 × 4,3 | 2,4 × 1,8 × 3,1 | 1,8 | 2,3 | porte de 1,28 m ; c’est la porte verte, le modèle a la porte brune et le volet vert |
| creusee gauche basse (`troglodyte`) | [−14,7 ; −14,5] | 4,2 | −7° | 3,4 × 2,6 × 4,3 | 2,3 × 1,5 × 2,8 | 1,7 | 2,3 | porte de 1,15 m ; trois ouvertures sur la photo, une dans le modèle |
| escalier bas (`escalier`) | [5,7 ; 7,2] | 3,1 | −72° | 2,7 × 4 × 5,9 | 1,9 × 2,6 × 4 | 2,8 | 2,9 | volée 2 seulement ; la photo a un muret bas à gauche et la roche à droite, pas deux parapets |

« Hauteur à donner » est une proposition de l'Architecte. Pour changer la hauteur d'une maison sans toucher à l'image, garder le coin avant droit de sa façade à sa place : c'est le pied qu'on voit.

**Ce qui ne passe pas** (propositions de l'Architecte, choix de l'agent ; les chiffres du plan ne sont pas changés) :

| Constat | Arrangement proposé |
|---|---|
| **Hors du cercle de 17 m** : les bâtiments vont à 63 m, à cause de la tour. Sans elle, à 23 m environ | Pas de `shrink` : 0,26 donnerait des portes de 0,4 m. Élargir le sol modelé à 30 m, plus 45 m vers l'arrière pour la tour. La photo gagne |
| **La tour est à 55 m derrière l'auberge** : sa hauteur et ses portes le disent, mais la photo la pose au bord même de la falaise, à 73 m de l'appareil et non à 102 | L'avancer sur la même ligne de vue, l'image ne change pas : [13,7 ; −36,9], `up` 24,2, hauteur 10 m. À 0,7 : [11,6 ; −26,9], 23,1, 8,8 m. Plus près, elle devient un jouet vue d'en bas |
| **Portes sous 1,6 m** : maisons 1,55, 1,44 et 1,34 m ; grappe 1,33, 1,28 et 1,15 m | Les trois maisons à 2,8 m de haut (porte 1,74 m), la grappe à 2,3 m (1,59 m). Les maisons basses paraîtront 20 à 30 % plus grandes que sur la photo ; à 2,6 m (1,62 m), 13 à 21 % |
| **La grappe se traverse** : 0,1 m entre haute et verte, 0,7 m entre haute et basse | Sans effet : l'une est au-dessus de l'autre, et toutes sont enfoncées dans la roche. Ne garder que leurs façades |
| **Porte et volet de la grappe** : le modèle a une porte brune et un volet vert, la photo une arche brune à gauche et une porte verte à droite | Un seul `troglodyte` pour l'arche ; la porte verte et les trois ouvertures du bas avec le genre `door`, aux places de `creusee-gauche-verte` et `-basse` |
| **La tour a sa porte et sa plateforme sur la même face**, tournée vers l'avant droit (28°) ; sur la photo aussi, et cette face est à l'ombre | Rien à changer. Les deux portes du pied : une au milieu de cette face, une au milieu de la face gauche |
| **Le modèle d'escalier est trop grand pour la volée 2** : la partie vue monte de 2,9 m en 4 m, le modèle de 4 m en 5,9 | Modèle à 0,69. Ses niches sont hors échelle : 0,25 m. Un genre `stairs` rend mieux les six volées |
| **La volée 4 est couchée** (marches de 0,20 × 0,51 m), la volée 3 raide (0,22 × 0,18) | Prendre 0,35 à 0,4 m de profondeur partout, garder le pied et la tête de chaque volée, et mettre le reste en palier |
| **Rien au-dessus de l'œil dans l'outil** : le banc, la falaise, la crête et leurs arbres ne se posent pas sur un sol plus haut que l'appareil | Places calculées à part, avec la même caméra et une distance supposée : section « Le relief » et dernières lignes du bloc JSON |
| **Décisions écrites** : `sites.json` place à Mirabeau une auberge et sept maisons au pied d'un mât, 122 m sous le tube ; la photo a neuf bâtiments sur un versant de 25 m, et aucun engin | La photo gagne. Le bas de l'engin se pose au jardin bas de droite, hors de l'axe auberge et tour ; à trancher à l'étape du lieu |

Aucun modèle n'est en miroir de la photo : portes à gauche, fenêtres à droite, partout.

## Le relief

À modeler avant toute place. Hauteurs en mètres au-dessus de la terrasse basse de l'oliveraie (0) ; axes [droite ; devant]. Les contours à construire sont dans « Le bloc à coller », qui gagne en cas d'écart.

**D'où viennent les hauteurs.** La photo ne donne aucune hauteur seule. Trois sources, dans cet ordre : les **marches comptées**, de 0,22 m en moyenne (hauteur supposée ; celle du modèle d'escalier est de 0,24) ; la **hauteur vue** des murs, en
pixels ; la **taille des portes**, qui donne la distance, donc la hauteur. Le nombre de marches est mesuré, leur hauteur ne l'est pas : tout le versant peut être 15 % plus haut ou plus bas, l'image resterait la même.

| Étage | Hauteur | Comment | Sûr ? |
|---|---|---|---|
| Pied de la volée 1 | −1 | mur de la terrasse basse, 0,9 m vu | mesuré, à 0,2 près |
| Terrasse basse (17) | **0** | niveau de référence | — |
| Terrasse du milieu (17) | **1,2** | son mur, 0,8 m vu, plus la pente du sol devant | supposé, à 0,4 près |
| Palier 1 (10) | 1,6 | 12 marches, dont 10 vues | mesuré, à 0,3 près |
| Terrasse haute, moitié droite (17) | **2,6** | son mur au-dessus du palier 1, 0,8 à 1 m | mesuré, à 0,3 près |
| Terrasse haute, moitié gauche | 3,3 | muret de 0,3 à 0,5 m sous celle de la maison | supposé |
| Maison basse de gauche (4) | **4,2** | mur de 0,8 m, et taille proche des autres maisons | supposé, à 1 près |
| Replat bas de la grappe (7) | 4,2 | un étage de 2,2 m sous le suivant | supposé |
| Maison basse de droite, palier 2 (4) | **6** | 20 marches depuis le palier 1 : 13 comptées, 2 vues au départ, 5 cachées | mesuré en partie, à 0,8 près |
| Replat haut de la grappe (7) | 6,4 | un étage de 2,4 m sous son toit, qui est la terrasse de l'auberge | supposé, à 0,5 près |
| Auberge et sa terrasse (1, 28) | **8,8** | 13 marches depuis le palier 2, toutes comptées | mesuré, à 0,4 près |
| Maison haute de droite (4) | **12,4** | 18 marches comptées (12,7), abaissé de 0,3 pour que sa terrasse ne surplombe pas la maison du dessous | mesuré, à 0,5 près |
| Replat derrière le toit de l'auberge (13) | 14 | haut du toit, et assises de 1 m environ au-dessus | supposé |
| Banc de la maison creusée du haut (6) | **16,1** | 14 marches comptées ; le banc est à hauteur d'œil, 16 m | mesuré, à 0,5 près |
| Bord de la crête | 20,5 à 23 | ligne de vue, distance supposée | supposé, à 3 près |
| Pied de la tour (2) | **26,2** dans le plan, **24,2** si on l'avance | porte de 1,8 m au pied, et largeur de l'escalier | supposé, à 3 près |

**Parois et talus**, de bas en haut. Presque verticales : la photo ne laisse que 0 à 3 m d'avancée au pied.

- **Sous l'auberge** : de 8,8 à 3,6 à droite, à 5 à gauche. Elle suit le bord de la terrasse : [−8,7 ; −4,9] [−5,9 ; −1,7] [−2,4 ; 1,1] [0,8 ; 3,2] [3,3 ; 4,7] [5,2 ; 5,7]. En haut un mur de pierre de 0,8 m, dessous cinq masses rondes de 3 à 4 m de large, avec un replat planté à 7,5.
- **Entre les deux maisons de droite** : de 12,4 à 6,6, juste derrière le toit de la maison basse, sous le mur [13,3 ; 2,8] [14,7 ; 4,7] [17,7 ; 5,4] [21,5 ; 3,6] [23,7 ; 0,4] ; un replat à 8,3 porte les deux oliviers du n° 21.
- **Derrière l'auberge** : du sol au replat (14), collée au dos du bâtiment. Bord du replat [droite ; devant ; haut] : [−3,6 ; −12,3 ; 13,1] [2,4 ; −10,0 ; 14,3] [6,1 ; −7,4 ; 14,4] [10,3 ; −3,4 ; 13,9] [12,5 ; −2,7 ; 13,8]. Elle continue à gauche de l'auberge en grands pans inclinés, jusqu'au vide.
- **Bord du banc** (16,1) : [−5,3 ; −16,3] [−1,6 ; −16,3] [2,0 ; −15,1] [6,3 ; −13,5] [9,3 ; −10,9] [12,5 ; −7,9] [13,6 ; −7,6]. Il va de la maison creusée à la tête de la volée 5.
- **Grande falaise**, 5 à 7 m de haut. Pied derrière la maison haute : [15,9 ; −8,9 ; 15,5] [19,2 ; −5,3 ; 15,2] [21,6 ; −4,2 ; 15,2] [23,8 ; −2,9 ; 14,4] [26,3 ; −1,3 ; 14,4]. Crête, de gauche à droite : [−2,8 ; −18,3 ; 19,2] [2,3 ; −20,1 ; 20,5] [3,4 ; −25,0 ; 22,3] [11,0 ; −27,9 ; 23,1] [14,0 ; −25,2 ; 21,8] [16,2 ; −19,3 ; 21,8] [19,9 ; −11,6 ; 21,3] [22,5 ; −9,3 ; 21,5] [25,1 ; −6,8 ; 21,6] [27,3 ; −5,5 ; 21,7] [28,3 ; −4,8 ; 21,5]. Fentes verticales tous les 3 à 6 m, blocs ronds.
- **Montée du banc à la tour** (volée 6), dans une entaille : [12,1 ; −9,1 ; 16,4] [12,9 ; −12,0 ; 17,6] [12,5 ; −15,2 ; 18,6] [12,9 ; −18,2 ; 19,9] [12,8 ; −23,4 ; 21,6] [13,5 ; −28,4 ; 23,3]. Seules cinq ou six marches se voient, en bas ; le reste est de la roche polie.
- **Au sommet** : plateau presque plat, qui monte un peu vers l'arrière ; sous la tour, une dalle et un mur de 1 à 1,5 m.
- **Éperon** (14) : du bord gauche de la terrasse 4,2 vers l'avant gauche, [−11,1 ; 0,9] [−13 ; 2,6] [−14,1 ; 4,7] [−14,7 ; 6,6], puis il plonge hors de l'image.
- **Bord avant** : le versant continue sous le cadre, vers −1,5 et plus bas ; supposé.

**L'eau** (15) : à **−44**, soit 53 m sous l'auberge. Supposé : c'est la hauteur qui donne 12 m aux conifères de la rive ; 10 m la mettraient à −34, 14 m à −54. Le lieu A de `lieux.md` a la rivière 49 m plus bas que le village : cela concorde.

- Rive lointaine : [−186 ; −277] [−170 ; −331] [−156 ; −422] [−154 ; −545] [−176 ; −684] [−299 ; −1082].
- Rive proche, en partie cachée par les arbres : [−113 ; −146] [−105 ; −179] [−96 ; −230] [−93 ; −331] [−136 ; −802] [−205 ; −1082].
- Environ 165 m de large à l'avant dans le sens de la vue, plus étroit après la courbe. Ces points sont au-delà de 45 m : c'est l'ordre et la direction qui comptent. Le fleuve part de l'avant gauche, s'éloigne, tourne à droite et finit derrière la falaise.
- Entre le fleuve et le village : pente boisée, prés, un chemin clair. Au-delà : bois de rive, champs, hameaux, colline à barre claire (à gauche, sa crête 50 px au-dessus de l'horizon), puis trois rangs de montagnes.

**Les volées** (9). Le relevé donne, pour chacune, la première et la dernière marche : bout gauche, bout droit.

| Volée | Pied, milieu | Tête, milieu | De → à | Marches | Hauteur d'une marche |
|---|---|---|---|---|---|
| 1 | [−3,2 ; 9,9] | [0,2 ; 8,9] | −1 → 1,6 | 12, dont 10 vues | 0,22 |
| 2 | [2,4 ; 7] | [6,8 ; 7,7] | 1,6 → 6 | 20, dont 15 vues | 0,22 |
| 3 | [8,2 ; 6,4] | [6,2 ; 5,2] | 6 → 8,8 | 13 comptées | 0,22 |
| 4 | [6,8 ; 3,7] | [13,3 ; −2,8] | 8,8 → 12,4 | 18 comptées | 0,20 |
| 5 | [15,4 ; −4] | [13 ; −7,8], supposé | 12,4 → 16,1 | 14 comptées | 0,26 |
| 6 | [12,1 ; −9,1], supposé | [13,5 ; −28,4], supposé | 16,1 → 23,3 | 5 ou 6 vues | inconnue |

Largeur vue : 1 m pour les volées 1 et 2, en partie cachées ; 1,3 à 1,8 m pour les autres.

**Dans le jeu** : l'outil de relief sait poser ces étages, sur la branche `feat/villages-3d-relief`. Le genre `terrace` ne sert plus ici.

## Les matières

Couleurs lues sur la photo de jour ; elles contiennent sa lumière, un soleil bas venu de la gauche. Tailles tirées du plan, à 20 % près. La fiche PDF donne de son côté calcaire blanc `#D5CCB7`, strate beige `#AC9A7E`, vert olivier `#6D7553`, bleu Durance
`#638FA2`, bois brun `#755941`.

| Surface | Moyenne, sombre, claire | De quoi elle est faite | Ce que le modèle montre d'autre |
|---|---|---|---|
| Auberge, murs | soleil `#d9c2a8`, `#998067`, `#edddc8` ; ombre `#88715b`, `#6f5843`, `#998066` | moellons irréguliers de 0,2 à 0,6 m à joints creux, gros blocs de 0,8 m en bas ; bandeau de pierre en saillie entre les étages ; linteaux et tableaux lisses | moellons plus petits et plus ronds, tous de même taille |
| Auberge, toit | lauzes `#c3ad96`, `#877462`, `#e8d7c2` ; tuiles `#b17c50`, `#6f4227`, `#e0b07b` | lauzes grises de 0,3 à 0,8 m en rangs irréguliers, rive épaisse de 0,2 m ; tuiles canal aux deux bouts, 1 m à gauche, 2,5 m à droite | mêmes parties ; tuiles d’un orange plus vif, lauzes plus grises |
| Maisons, murs | haute `#e2c8ab`, `#907251`, `#f0ddc5` ; basse `#e2c5a4`, `#bc9976`, `#f4ddbd` ; côté à l’ombre `#816b54`, `#6b5337`, `#8c7966` | petits moellons de 0,1 à 0,3 m presque noyés dans l’enduit ; chaîne d’angle en blocs de 0,3 à 0,4 m ; appui de fenêtre d’une seule pierre | moellons plus gros, bien séparés, joints en creux |
| Maisons, toits | lauzes `#dbbf9e`, `#8f7758`, `#f0dec1` ; tuiles `#c0804a`, `#814119`, `#f2b87e` | grandes dalles claires de 0,5 à 1 m ; tuiles canal en rangs de 0,2 m, sur la moitié droite, trouées par une bande de dalles | pan de tuiles d’un seul tenant, orange vif |
| Portes et volets | porte `#6f471e`, `#472707`, `#b4763b` ; auberge `#502d05`, `#3f2101`, `#5a360e` ; volet `#36402b`, `#1c1e0e`, `#576148` | planches verticales de chêne ; volets pleins vert sombre | même bois ; volets presque noirs |
| Tour | soleil `#f2e6d5`, `#e7d0b3`, `#f9f0e1` ; ombre `#81786d`, `#65615c`, `#8e867c` | pierre lisse, sans joint visible ; quatre bandes horizontales ocre et grises de 0,3 m, comme des strates | gros blocs à joints marqués, plus gris |
| Maisons creusées | grappe `#f0d4b3`, `#d8ad81`, `#fae7c6` ; haut `#ddc1a4`, `#a58b6f`, `#f0dbbc` | roche et enduit de même teinte, sans arête : angles ronds de 0,2 m ; arches sans claveaux | façade en pierres taillées, claveaux, corniche |
| Falaise | soleil `#9c8a78`, `#554d43`, `#e3d7c6` ; crête `#b9a593`, `#524941`, `#ede0cf` ; creux `#e9c6a2`, `#9c7651`, `#f7e6cf` | masses rondes de 2 à 6 m, dessus gris piqueté de trous de 0,1 à 0,3 m, dessous ocre et lisse, fentes noires | pas de modèle |
| Assises derrière le toit | `#edd1b1`, `#a3825f`, `#f8e6cb` | blocs allongés de 1,5 à 3 m sur 1 m, dessus plats, joints ouverts | pas de modèle |
| Murs de soutènement | terrasse basse `#caa277`, `#6e4e31`, `#f5dab5` ; maison basse `#d0aa7f`, `#6d5233`, `#f2d8b5` ; chaperon à l’ombre `#605b59`, `#46413f`, `#a59b93` | pierre sèche de 0,15 à 0,4 m, joints noirs ; chaperon de pierres plates de 0,4 à 0,6 m, plus grises | pas de modèle ; genre `wall` |
| Marches | soleil `#e6c19b`, `#4e3c2a`, `#f9e4c5` ; contremarche `#87694c`, `#715539`, `#b8a188` | blocs taillés d’une ou deux pièces, nez clair et usé, bouts au ras de la roche | plus grises, arêtes plus nettes |
| Terrasses et sentiers | auberge `#d1bca5`, `#756947`, `#eedcc9` ; sentier `#e0c1a0`, `#564f21`, `#f1dbbf` | terre claire et tassée, semée de cailloux de moins de 0,1 m ; bord avant en pierres plates | pas de modèle ; genres `yard` et `path` |
| Sol de l’oliveraie | `#4d4829`, `#1e1e0f`, `#c7a060` | moitié terre ocre sèche (la valeur claire), moitié herbe rase et ombre des arbres | pas de modèle |
| Plantes | olivier `#59563b`, `#1f200f`, `#9c9872` ; cyprès `#0f1404`, `#040701`, `#5c581f` ; arbre doré `#60530b`, `#161503`, `#af951d` | oliviers gris-vert à tronc noueux, 1,6 à 3,1 m ; cyprès presque noirs ; arbre rond jaune-vert | pas de modèle |
| Fleuve et vallée | eau `#85bbe2`, `#74acd6`, `#a0cded` ; éclats `#81b5d5`, `#70a8cb`, `#bbdaea` ; champ `#4a5e6c`, `#294a67`, `#ada588` ; bois de rive `#3c5a79`, `#234c70`, `#8696a2` | eau bleu clair et lisse, éclats blancs vers l’avant ; la distance bleuit tout le reste | pas de modèle |

## Les éléments

OshOEz, le 2026-12-28 : quand la photo et le vrai terrain se contredisent, la photo gagne. Aucune ligne n'est donc écartée à cause du lieu.
`Genre` : une forme de `build/dressing.ts`, existante ou à écrire. « Dans le jeu » : « partiel » suppose Mirabeau. Les tailles viennent de la photo, à l'œil, la porte d'une maison comptée pour 1,75 m ; l'Architecte les remesure.

### Les bâtiments et le relief

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Auberge longue et basse, cinq baies profondes, adossée à la falaise | centre | jour | absent | fort | réutiliser | modèle `auberge`, refait d'après la photo : cinq baies, 17 m | non | à faire |
| 2 | Tour en fruit à plateforme en surplomb, seule sur le ciel | sommet, à droite du centre | jour | absent | fort | réutiliser | pièce 02, environ 12 à 15 m, sur une dalle de pierre au point le plus haut | non | à faire |
| 3 | Deux portes au pied de la tour, une ouverture de plus en haut | tour | jour | absent | moyen | réutiliser | genre `door`, 0,9 × 1,75 m, sans ses marches, sur deux faces ; `pane` étroit en haut à gauche | non | à faire |
| 4 | Trois maisons bâties, longues, porte cintrée, volets verts, toit de lauzes et de tuiles | droite en haut, droite en bas, gauche en bas | jour | absent | fort | réutiliser | modèle `maison`, refait d'après la photo, trois fois, le dos contre la pente | non | à faire |
| 5 | Lucarne à gauche de la porte, fenêtre à volet vert sur le côté droit, pan de tuiles | les trois maisons du n° 4 | jour | absent | moyen | réutiliser | déjà dans le modèle `maison` | non | à faire |
| 6 | Maison creusée dans la falaise, porte et petite fenêtre | en haut à gauche, sous les deux cyprès | jour | absent | moyen | réutiliser | modèle `troglodyte`, une fois, enfoncé jusqu'à la façade | non | à faire |
| 7 | Grappe creusée sur deux étages : arche, portes, volet vert, œil rond ; trois ouvertures dessous | bord gauche, au-dessus de la vallée | jour | absent | fort | réutiliser | modèle `troglodyte`, trois fois, décalés et enfoncés ; les ouvertures en plus avec `door` (n° 3) | oui | à faire |
| 8 | Petite annexe à porte cintrée et toit de tuiles | contre le bout gauche de l'auberge | jour | absent | faible | code | genre `annex` : un bloc de pierre de 1,2 × 2 m, une arche, un `awning` | non | à faire |
| 9 | Escalier en six volées et lacets, du bas de l'oliveraie à la tour | du bas au centre jusqu'au sommet | jour | absent | fort | réutiliser | pièce 04 pour les volées où l'on passe entre deux roches ; les autres avec un genre `stairs` (code) : marches de 0,22 × 0,4 m, 1,75 m de large, 15 à 20 par volée, muret bas d'un côté | oui | à faire |
| 10 | Paliers dallés entre les volées et devant chaque porte | le long du n° 9 | jour | absent | moyen | réutiliser | genre `yard` clair, 2 à 4 m, un par changement de sens | non | à faire |
| 11 | Versant rocheux en gradins, du fleuve au sommet | toute la moitié droite | jour | partiel : le vrai versant, en pente lisse | fort | code | relief modelé : quatre à cinq plateaux de 6 à 12 m de profondeur, séparés par des parois de 4 à 8 m ; le terrain du carreau est déformé dans la zone du village, avec raccord progressif au bord | oui | à faire |
| 12 | Falaise de gros blocs calcaires ronds, fissurés, clairs, taches ocre | entre tous les étages, et toute la droite en haut | jour | absent | fort | code | genre `rock` prévu pour Lyon (n° 33) : blocs de 2 à 6 m imbriqués, dessus gris, creux ocre, posés contre les parois du n° 11 | oui | à faire |
| 13 | Longues assises de roche taillée, horizontales | derrière et au-dessus du toit de l'auberge | jour | absent | moyen | code | `rock` allongés et plats, 3 à 5 × 1 m, bout à bout | non | à faire |
| 14 | Éperon rocheux qui descend en crête vers la vallée | bord gauche, sous la grappe | jour | absent | moyen | code | file de `rock` pointus de 1 à 3 m, en descendant | non | à faire |
| 15 | Fleuve large et bleu, en courbe, éclats de soleil | gauche, du bas au milieu | jour | partiel : la vraie Durance est à 170 m, plus proche, et seulement 3 à 7 m plus bas que la place | fort | réutiliser | l'eau du moteur (matériau `water`), élargie à 60 à 80 m et menée en courbe jusqu'au lointain ; le village monté sur la pente donne la plongée | non | à faire |
| 16 | Plage claire et rives boisées, petite île ou pointe | bords du fleuve | jour | partiel | moyen | réutiliser | bande `yard` de sable de 2 à 4 m au bord de l'eau ; arbres du moteur en rideau continu | non | à faire |

### Les terrasses et les plantes

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 17 | Oliveraie en trois terrasses étagées | avant, au centre | jour | absent | fort | code | trois plateaux du n° 11, de 12 à 18 m de long et 5 à 7 m de profondeur, décalés d'environ 1 m de haut, sol de terre sèche et d'herbe rase | non | à faire |
| 18 | Murets de pierre sèche à chaperon plat, qui tiennent ces terrasses, angles droits | bords du n° 17 | jour | absent | fort | réutiliser | genre `wall`, 0,8 à 1,2 m, une file de pierres plates dessus | non | à faire |
| 19 | Hauts murs de soutènement sous l'auberge et les deux maisons de droite | centre et droite | jour | absent | fort | réutiliser | `wall` de 1,5 à 2,5 m, en suivant le bord du plateau ; celui de la maison du haut est arrondi au bout | non | à faire |
| 20 | Oliviers gris-vert, tronc noueux : une quinzaine dans les terrasses, une vingtaine ailleurs | partout | jour | absent | fort | réutiliser | genre `olive`, 2 à 4 m, 35 environ ; en rangs lâches dans le n° 17, isolés ailleurs | non | à faire |
| 21 | Deux oliviers sur le toit de la maison basse de droite | droite | jour | absent | faible | réutiliser | `olive` plantés sur le plateau, juste derrière le toit | non | à faire |
| 22 | Cyprès : deux en haut à gauche, un contre la maison du haut, un au centre gauche, deux en bas à droite, deux vers la grappe | dispersés | jour | absent | fort | réutiliser | genre `cypress`, huit, de 3 à 7 m | non | à faire |
| 23 | Pins et chênes verts en ligne sur la crête, plus gros à droite | sommet, de la tour au bord droit | jour | partiel : les vrais arbres du versant | moyen | réutiliser | arbres du moteur, 2 à 5 m, une douzaine, en groupes inégaux | non | à faire |
| 24 | Arbustes vert-jaune, dont un petit arbre rond doré | pied de la falaise, au centre ; bord droit | jour | absent | moyen | réutiliser | genre `bush`, 0,8 à 2 m, une teinte dorée à ajouter ; le rond avec la forme `olive`, même teinte | non | à faire |
| 25 | Garrigue : touffes de lavande et de thym, mauves et grises, au bord des marches et sur les replats | partout, surtout à droite | jour | absent | moyen | réutiliser | genre `bed` par petits lits de 1 à 2 m, `bush` gris entre eux | non | à faire |
| 26 | Grande touffe d'herbe rose et blanche | droite, au pied de la maison basse | jour | absent | faible | réutiliser | une touffe `wheatField` teintée, 0,8 m | non | à faire |
| 27 | Broussailles du premier plan, mêlées d'oliviers bas | tout le bord avant | jour | absent | moyen | réutiliser | `bush` et `olive` de 1 à 2 m, en groupes irréguliers | non | à faire |
| 28 | Terrasse de terre battue devant l'auberge, qui file à gauche jusqu'à la grappe | centre | jour | absent | fort | réutiliser | genre `yard`, 18 à 22 m de long, 2,5 à 3 m de large, élargi à gauche | non | à faire |
| 29 | Sentiers de terre devant les maisons, jusqu'aux escaliers | droite et gauche | jour | absent | moyen | réutiliser | genre `path`, 1 à 1,5 m | non | à faire |
| 30 | Pierres tombées, éclats | pied des falaises et des murets | jour | absent | faible | réutiliser | genre `rubble` | non | à faire |
| 31 | Plaine cultivée : champs verts et blonds, haies | gauche, au-delà du fleuve | jour | partiel : la vraie vallée | moyen | réutiliser | champs et haies du carreau ; compléter avec `wheatField` et les haies d'arbres là où il en manque | non | à faire |
| 32 | Hameaux à toits rouges | gauche, dans la plaine | jour | partiel : le vrai bâti | faible | réutiliser | les maisons du moteur ; en grouper huit à dix de l'autre côté de l'eau si aucune ne se voit | non | à faire |
| 33 | Colline à barre rocheuse claire, de l'autre côté du fleuve | gauche | jour | partiel : le vrai relief en face, à comparer | moyen | code | si le vrai relief ne suffit pas : une colline boisée de 60 à 100 m, une bande de `rock` clairs sous sa crête | non | à faire |
| 34 | Trois ou quatre rangs de montagnes bleues | horizon | jour | partiel : le lointain du moteur | moyen | réutiliser | le lointain et le voile du ciel, en place ; vérifier depuis la vue du plan | non | à faire |
| 35 | Ciel bleu franc, petits nuages fins | haut | jour | présent selon l'heure et le temps réels | faible | réutiliser | le ciel du moteur | non | à faire |
| 36 | Branches d'olivier floues en très gros plan, olives vertes | coins avant gauche et droit | jour et nuit | absent | faible | écarté | effet de l'appareil photo, collé à l'objectif ; les oliviers bas du n° 27 en tiennent lieu | non | écarté |
| 37 | Petites formes claires peu lisibles : près de la tour, au bord du fleuve | sommet ; gauche | jour | absent | faible | réutiliser | genre `menhir`, 0,8 m, près de la tour ; une barque de 3 m en `block` sur l'eau | non | à faire |

### De nuit

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 38 | Cinq baies de l'auberge ouvertes et dorées, tables à l'intérieur | auberge | nuit | absent | fort | code | les portes de la pièce sont pleines : `lit` au fond de chaque baie (z 1,2), deux ou trois tables en `block` devant, une lampe pour deux baies | oui | à faire |
| 39 | Fenêtres de l'étage et petites lucarnes allumées ; celle du côté droit reste sombre | auberge | nuit | absent | fort | réutiliser | genre `pane` | non | à faire |
| 40 | Lumière des baies sur la terrasse | devant l'auberge | nuit | absent | fort | réutiliser | genre `spill`, une nappe de 1,5 à 2 m par baie | non | à faire |
| 41 | Escalier éclairé marche par marche, du bas au sommet : la ligne la plus forte de l'image | les six volées | nuit | absent | fort | code | lumière cuite sur les marches du genre `stairs` (n° 9), une `lamp` toutes les trois ou quatre marches ; `bulbs` dans les trois niches de la pièce 04 | non | à faire |
| 42 | Ouvertures de la tour allumées en haut et au pied, dessous de la plateforme doré | tour | nuit | absent | fort | réutiliser | deux lampes au pied, une dans la porte du haut (y 14, z −0,3), une sous la plateforme (y 12, z 2,5) ; `lit` dans les ouvertures | non | à faire |
| 43 | Mur et dalle sous la tour, largement éclairés | sommet | nuit | absent | moyen | réutiliser | trois `lamp` contre le muret, `spill` | non | à faire |
| 44 | Fenêtres de face et de côté allumées, porte éclairée d'en haut | les trois maisons | nuit | absent | fort | réutiliser | `pane` sur le volet, une ampoule `bulbs` dans l'arc de la porte, une lampe | non | à faire |
| 45 | Ouvertures des maisons creusées, dorées | grappe de gauche et maison du haut | nuit | absent | moyen | réutiliser | `lit` et `pane`, une lampe par étage ; une porte et le volet vert restent sombres | non | à faire |
| 46 | Appliques et ampoules nues sur la roche, une dizaine, allumées aussi de jour | falaise au-dessus et à droite de l'auberge | jour et nuit | absent | moyen | réutiliser | `bulbs` à 1,5 ou 2 m du sol, contre les `rock` | non | à faire |
| 47 | Lampes basses au pied des oliviers et le long des murets | oliveraie | nuit | absent | fort | réutiliser | genre `lamp`, une vingtaine | non | à faire |
| 48 | Lampes au pied des murs de soutènement, des arbres et des buissons de droite | droite et gauche | nuit | absent | moyen | réutiliser | `lamp`, une dizaine, plus rares vers les bords | non | à faire |
| 49 | Niches de l'escalier qui s'allument de proche en proche jusqu'à la plateforme (fiche PDF) | tout l'escalier | nuit | absent | moyen | plus tard | version simple maintenant : allumées ensemble. Ensuite, le décalage par lanterne prévu pour Lyon (n° 49) | non | à faire |
| 50 | Lumières des hameaux et de la ville au loin | vallée | nuit | partiel : les vraies fenêtres | faible | réutiliser | matériau `building`, en place | non | à faire |
| 51 | Reflet de la lune sur le fleuve | gauche | nuit | partiel : à vérifier dans le matériau `water` | moyen | réutiliser | l'eau du n° 15, avec le reflet de nuit du moteur | non | à faire |
| 52 | Pleine lune et ciel bleu nuit | en haut à gauche | nuit | absent : ciel violet | moyen | écarté | OshOEz, le 2026-12-28 : le ciel de nuit du jeu reste tel quel, commun à toute la ligne | non | écarté |
| 53 | Feuillage qui bouge au vent (fiche PDF) | oliviers | jour et nuit | présent pour les arbres du jeu | faible | réutiliser | vérifier que le genre `olive` suit le même vent | non | à faire |

## Le bloc à coller

Écrit le 2026-12-29 pour l'outil de relief (« Conception des haltes 3D ») ; tout est un **choix de l'agent**, à partir du plan. À coller dans `decor.json`, en ajoutant le lieu : `x`, `y`, `heading`, et `land.z`, l'altitude du niveau 0.

- **Le dernier étage de la liste gagne** : garder l'ordre. `up` et le troisième nombre d'un `way` se comptent depuis le niveau 0.
- Chaque étage passe **sous** ses bâtiments et sous l'étage suivant ; seul son bord visible suit la photo.
- Ordre des 33 étages : 1 versant ; 2 vallée ; 3 lit du fleuve ; 4 plateau du sommet ; 5 pied ; 6 terrasse basse ; 7 jardin bas ; 8 terrasse du milieu ; 9 palier 1 ; 10 et 11 terrasse haute, droite et gauche ; 12 maison basse de gauche ; 13 éperon ; 14 replat bas de la grappe ; 15 maison basse de droite ; 16 replat haut de la grappe ; 17 replat des deux oliviers n° 21 ; 18 terrasse de l'auberge ; 19 pan incliné, à gauche de l'auberge ; 20 pied de la falaise de droite ; 21 maison haute ; 22 et 23 replats à 14 et 15,2 ; 24 banc ; 25 crête, le haut de la barre rocheuse ; 26 dalle de la tour ; 27, 28, 30 à 33 volées 1 à 6 ; 29 roche au bord de la volée 2.

```json
{
"land": {
  "line": [[-275,60],[40,62],[66,20],[66,-50],[-90,-480],[-170,-480],[-235,-300]],
  "crops": [],
  "levels": [
    {"way":[[-30.8,39.4,-32],[13.6,-17.3,21.5],[24.6,-31.5,23]],"size":110,"fade":35},
    {"up":-41,"fade":44,"line":[[-60,60],[-58,4],[-60,-26],[-48,-41],[-30,-56],[-26,-75],[-34,-200],[-60,-420],[-100,-800],[-150,-1090],[-340,-1220],[-255,-790],[-215,-620],[-208,-457],[-216,-400],[-228,-353],[-236,-293],[-262,-200],[-310,60]]},
    {"up":-46,"fade":4,"line":[[-175,50],[-150,-30],[-125,-100],[-113,-146],[-105,-179],[-96,-230],[-93,-331],[-136,-802],[-205,-1082],[-272,-1183],[-213,-781],[-170,-620],[-167,-457],[-175,-398],[-187,-353],[-195,-293],[-211,-259],[-222,-200],[-245,-100],[-270,50]]},
    {"up":22.5,"fade":5,"line":[[2,-23],[10,-20.5],[16,-16],[22,-11],[30,-8],[46,-14],[40,-38],[18,-48],[4,-42]]},
    {"up":-1,"fade":0.6,"line":[[-15,9],[-9,12],[-2,14],[2,15.5],[2.6,11],[0,5],[-10,1],[-15,4]]},
    {"up":0,"fade":0.4,"line":[[-14.5,5.2],[-12.3,6.5],[-10,7.4],[-7.9,8.5],[-5.3,9.7],[-4,10],[-2.2,7.8],[-0.5,6],[0,3],[-11,-2],[-13.6,0.5],[-14.2,3.5]]},
    {"up":0.8,"fade":0.6,"line":[[2.8,9.8],[2.1,12.9],[5.4,13],[10.7,14],[14.5,14],[15,8],[8,6],[4,8]]},
    {"up":1.2,"fade":0.4,"line":[[-13.6,1.5],[-10.8,2.9],[-8.5,4.2],[-5.5,5.7],[-2.8,6.9],[-0.4,7.5],[0.5,6.7],[2,3],[-8,-4],[-12.1,0.2]]},
    {"up":1.6,"fade":0.4,"line":[[-0.3,8.8],[0.7,9.6],[2.2,9.6],[3.2,7.6],[2.7,5.4],[1.4,6.6],[0.4,7.7]]},
    {"up":2.6,"fade":0.4,"line":[[-4.6,2.3],[-2.8,3.8],[-1.1,5.1],[0.5,6.9],[1.4,7.6],[3.3,6.7],[4.6,5.2],[3.5,2],[-2,-2],[-5,1]]},
    {"up":3.3,"fade":0.4,"line":[[-9.2,4.1],[-8.7,2.5],[-7.3,3.1],[-5.9,4.8],[-4.4,3.9],[-3.7,2.7],[-4,-1],[-9.5,-1.5]]},
    {"up":4.2,"fade":0.4,"line":[[-14.7,4.4],[-13.1,2.2],[-11.1,0.7],[-9.8,-0.3],[-7.6,0.4],[-5.8,1.4],[-2.2,3.2],[-0.9,2.2],[-3,-3],[-9,-7.5],[-12.7,-5.5],[-14.4,-0.1]]},
    {"way":[[-15.4,-6,4.2],[-15,-1,4.6],[-15.2,3,4],[-15.6,6.6,2.6],[-17,9.5,-1]],"size":2,"fade":1.5},
    {"up":4.2,"fade":0.4,"line":[[-17.4,-8.6],[-16.6,-6.6],[-13,-5.8],[-9,-7],[-11,-12],[-16,-13],[-17.6,-11]]},
    {"up":6,"fade":0.4,"line":[[6.5,7.2],[7.2,8.4],[9.2,9.5],[10.4,11.2],[11.6,12.3],[12.7,12.8],[14.2,12.5],[16.4,11.2],[16.8,9],[15.2,8.6],[11.4,4],[8.4,4.6]]},
    {"up":6.4,"fade":0.3,"line":[[-15.9,-10.2],[-15.2,-9.7],[-12.6,-9],[-11.6,-8.6],[-10.4,-7.8],[-9.2,-8.4],[-9.6,-12],[-15.6,-13]]},
    {"up":8.3,"fade":0.4,"line":[[11.7,4.6],[15.2,9],[18,8],[16,3],[12,1]]},
    {"up":8.8,"fade":0.3,"line":[[-15.6,-12.6],[-14.3,-12],[-11.2,-10.6],[-10.2,-9.8],[-9.6,-7.6],[-8.9,-6.1],[-6.6,-4],[-3.9,-1.4],[-2.4,0.4],[0.8,3],[3.3,4.6],[5.2,5.8],[6.9,4.9],[7.4,4],[10.2,0.9],[-3.4,-10.6],[-9,-14],[-15,-15.5]]},
    {"way":[[-4.4,-18.4,16],[-7.3,-17,14.6],[-9.4,-16,12.8],[-10.9,-15,10.6],[-11.6,-13.8,8.9]],"size":3,"fade":2},
    {"up":9,"fade":1.5,"line":[[18,7.5],[24,5],[30,2],[34,-4],[26,-6],[20,2]]},
    {"up":12.4,"fade":0.4,"line":[[12.7,-2.5],[13.1,0.5],[13.3,2.8],[14.7,4.7],[17.7,5.4],[21.5,3.6],[23.7,0.4],[24.4,-2],[20,-5],[15,-5.5]]},
    {"up":14,"fade":0.6,"line":[[-4.6,-13],[2.2,-9],[6,-6.2],[9.6,-2.8],[12.3,-2.4],[13,-8],[9.3,-12],[2,-16.5],[-5,-17.5]]},
    {"up":15.2,"fade":0.6,"line":[[16.6,-6.6],[18.6,-4.4],[20.9,-0.6],[22.6,-1],[26.3,-1.8],[30,-4],[24,-8],[18,-10]]},
    {"up":16.1,"fade":0.4,"line":[[-5.3,-16.3],[-2.7,-16],[0.5,-13.2],[2.2,-14.6],[6.3,-13.5],[9.3,-10.9],[12.2,-8.2],[13.8,-7.4],[15.4,-9.4],[16,-13],[10,-19],[-5,-21]]},
    {"way":[[-0.6,-21,19.4],[2,-21.4,20.2],[4.6,-20.8,21.2],[8,-20.2,22.1],[11,-19.6,22.2],[13.4,-17.4,21.5],[15.6,-15,21.6],[18.2,-13.4,21.6],[20.6,-11.4,21.4],[23.2,-10,21.7],[26.8,-8,21.8],[32,-6,21]],"size":5,"fade":0.6},
    {"up":23.6,"fade":1,"line":[[7.5,-28],[16,-28.4],[20,-33],[17,-40],[7,-40]]},
    {"way":[[-3.2,9.9,-1],[0.2,8.9,1.6]],"size":1.6,"fade":0.4},
    {"way":[[1.9,8.3,1.5],[7.2,7,5.4]],"size":2,"fade":0.4},
    {"way":[[2.3,9.9,1.4],[6.8,8.8,5.2]],"size":1,"fade":1},
    {"way":[[8.2,6.4,6],[6.2,5.2,8.8]],"size":1.8,"fade":0.4},
    {"way":[[7.5,4.1,8.8],[13.8,-2.2,12.4]],"size":1.6,"fade":0.4},
    {"way":[[15.4,-4,12.4],[13,-7.8,16.1]],"size":1.8,"fade":0.4},
    {"way":[[12.9,-9.1,16.1],[12.4,-11.5,17.9],[11.8,-14.5,19.7],[11.6,-18,21.5],[12.2,-28.2,23.6]],"size":1.8,"fade":0.4}
  ],
  "water": [
    {"up":-44,"line":[[-175,50],[-150,-30],[-125,-100],[-113,-146],[-105,-179],[-96,-230],[-93,-331],[-136,-802],[-205,-1082],[-272,-1183],[-213,-781],[-170,-620],[-167,-457],[-175,-398],[-187,-353],[-195,-293],[-211,-259],[-222,-200],[-245,-100],[-270,50]]}
  ],
  "woods": [
    {"line":[[-122,-100],[-110,-146],[-102,-179],[-93,-230],[-90,-331],[-82,-331],[-84,-230],[-92,-176],[-100,-142],[-112,-98]],"height":11,"trees":60},
    {"line":[[-213,-259],[-198,-292],[-190,-353],[-178,-398],[-170,-457],[-180,-457],[-189,-398],[-201,-353],[-210,-293],[-224,-259]],"height":11,"trees":50},
    {"line":[[-62,-90],[-40,-90],[-40,-260],[-76,-300],[-78,-200]],"height":8,"trees":50},
    {"line":[[-56,50],[-27,30],[-25,-6],[-32,-30],[-56,-38]],"height":5,"trees":70},
    {"line":[[34,24],[62,20],[62,-8],[36,-6]],"height":4,"trees":30}
  ]
},
"pieces": [
    {"name":"auberge","at":[1.2,-2.5],"turn":-38,"up":8.8,"scale":[0.92,0.95,0.97]},
    {"name":"tour","at":[12.5,-31.3],"turn":28,"up":23.6,"scale":[0.6,0.56,0.6]},
    {"name":"maison","at":[18.1,-0.4],"turn":-63,"up":12.4,"scale":[0.82,0.93,0.88]},
    {"name":"maison","at":[11.8,8.2],"turn":-51,"up":6,"scale":[0.8,0.93,0.92]},
    {"name":"maison","at":[-8.1,-2.5],"turn":-42,"up":4.2,"scale":[0.8,0.93,0.8]},
    {"name":"troglodyte","at":[0.6,-16.9],"turn":-41,"up":16.1},
    {"name":"troglodyte","at":[-11.8,-12.1],"turn":-24,"up":6.4,"scale":[0.93,0.88,0.88]},
    {"name":"troglodyte","at":[-13.4,-9.9],"turn":-15,"up":4.2,"scale":[0.75,0.88,0.8]},
    {"name":"escalier","at":[4.6,7.6],"turn":-76,"up":1.6,"scale":[0.72,1.1,0.95]}
]
}
```

**Ce qui change par rapport au plan**

| Pièce | Dans le bloc | Pourquoi |
|---|---|---|
| Tour | avancée sur la même ligne de vue, au bord de la falaise : [12,5 ; −31,3], `up` 23,6 | l'image ne change pas et la tour tient dans les 46 m de sol fin. Sa porte du haut n'a plus que 0,9 m |
| Maisons | 2,6 m de haut | porte de 1,62 m ; un peu plus grandes que sur la photo |
| Grappe | deux `troglodyte` au lieu de trois | le modèle porte déjà l'arche et le volet vert : « haute » et « verte » n'en font qu'un. Portes de 1,58 m |
| Escalier | la volée 2 seulement | les cinq autres volées sont des rampes du sol, en attendant le genre `stairs` |

**Contrôles par le calcul**, avec les fonctions du moteur

| Bâtiment | Écart entre le sol et son pied | Verdict |
|---|---|---|
| Auberge | 0 à +0,06 m | posée |
| Tour | −0,03 à 0 m | posée |
| Trois maisons | 0 m | posées |
| Maison creusée du haut | 0 m au pied de la façade ; 23 % de l'emprise dans la roche | voulu |
| Grappe, deux pièces | 0 à +0,09 m au pied des façades ; 80 % de l'emprise dans la roche | voulu |
| Escalier | −0,08 m au pied, le reste dans la pente | voulu ; la roche dépasse du modèle sur 11 % de sa surface, au bord |

- **Coût** : 15 401 triangles de sol fin, 14 326 sur un carreau plat. La rampe du versant couvre tout le cercle de 46 m : la forme du village ne dépend pas du vrai terrain.
- **Bords d'étages projetés sur la photo** : ils tombent sur ceux de la photo.
- **Essai dans une copie du moteur**, à un lieu provisoire : même composition que la photo.
- **`decor.test.ts` refuse ce bloc en l'état**, pour une raison :
  - toutes les pièces doivent tenir à moins de 23 m du centre (`RADIUS.pieces`) ; la tour va à 33,9 m ;
  - réglé le 2026-12-29 : dans un village à étages, l'abeille se pose dans une cour ou sur un étage, et le sol fin n'est plus compté comme de l'habillage ;
  - au lieu provisoire de l'essai, `land.test.ts` refuse aussi un bois réel mal recoupé par `line` (1 106 m² dessinés pour 856) : à revoir au lieu définitif.

**Ce qui s'écarte encore de la photo**

- La roche du moteur est grise et lisse ; celle de la photo est ocre, en gros blocs ronds : genre `rock` (n° 12 à 14), à faire.
- La façade basse de la grappe est 19 px plus bas que sur la photo, et plus grande : c'est la règle des portes.
- Vu de côté, le versant est un grand flanc nu.
- Au lieu d'essai, une vraie colline dépasse derrière la crête, à droite.

**Règles pour la suite**

- Plantes, lampes, sols et sentiers de « Les places » : **sans `up`**, ils se posent alors sur le sol. 84 points sur 172 avaient leur ancien `up` à plus de 0,5 m de ce sol. Ceux que cela décale à l'image sont à recaler sur la même ligne de vue.
- Les murs de soutènement suivent les bords du bloc, pas l'inverse.

## Les places

Ce que la photo impose :

- quatre niveaux : oliveraie en bas, auberge au milieu, maison du haut et maison creusée au-dessus, tour au sommet ;
- l'auberge est le long volume horizontal du centre, vue de trois quarts, sa façade tournée vers l'avant gauche ;
- l'escalier longe son bout droit et relie tous les niveaux ;
- la tour est seule sur le ciel, à droite de l'axe de l'auberge ;
- le fleuve n'occupe que la gauche, loin en contrebas, et rien ne le cache.

Tirées du plan (relevé du 2026-12-29), en mètres : [droite, devant] ; dans `spots`, le troisième nombre est la hauteur. Le premier mot de chaque nom est le numéro de l'élément. `up` est la hauteur du sol au-dessus du niveau 0 ; `plan.json` ne la
recopie pas, elle est ajoutée ici depuis le relevé. Les étages et les bâtiments sont dans « Le bloc à coller » ; les contours lus sur la photo restent dans le relevé.

- « Vu » : lu sur la photo, sur un sol à la hauteur `up`. « Supposé » : le pied est caché, ou le tracé complète la photo. « Distance supposée » : au-dessus de l'œil, calculé hors de l'outil ; la direction est juste, la distance ne l'est qu'à 10 m près.
- Genres sans forme dans `build/dressing.ts` à ce jour : `annex`, `golden`, `grass` (prendre `tuft`), `pine`. **À réécrire avant de coller** : ici, un `stairs` est la première ou la dernière marche d'une volée, sauf la volée 6 ; le genre attend un seul élément par volée, `line` du pied à la tête, chaque point avec sa hauteur (`litStairs` si elle est éclairée, comme sur la photo de nuit). Roche mesurée sur la photo : palette `rock: ['#b98f62', '#fff2da']`.
- Pour un mur de soutènement (n° 18 et 19), `up` est la hauteur de son **dessus** : il descend de `size` à partir de là. Pour tout le reste, c'est la hauteur du pied.
- Pas de place au sol : n° 3, 5, 8 (deux faces seulement), 13, 30, 35 à 39, 41 à 45, 49 à 53 ; n° 15, 16, 31 à 34 : directions dans « Le relief ».

```json
{
"18 mur de la terrasse basse, face avant (vu)": {"kind":"wall","size":0.9,"line":[[-14,3.6],[-14.5,5.2],[-12.3,6.5],[-10,7.4],[-7.9,8.5],[-5.3,9.7],[-4,10]],"up":0},
"18 mur de la terrasse basse, côté escalier : son dessus monte de 1,6 m (vu)": {"kind":"wall","size":0.9,"line":[[-4,10],[-2.2,7.8],[-0.5,6]],"up":0},
"18 mur de la terrasse du milieu (vu)": {"kind":"wall","size":0.8,"line":[[-12.1,0.2],[-13.6,1.5],[-10.8,2.9],[-8.5,4.2],[-5.5,5.7]],"up":1.2},
"18 mur de la terrasse du milieu, caché par les oliviers (supposé)": {"kind":"wall","size":0.9,"line":[[-5.5,5.7],[-2.8,6.9],[-0.4,7.5]],"up":1.2},
"18 mur du palier, bas et penché (vu)": {"kind":"wall","size":0.4,"line":[[-0.5,8.5],[0.4,7.7],[1.3,6.7]],"up":1.6},
"18 mur de la terrasse haute, moitié droite (vu)": {"kind":"wall","size":0.8,"line":[[-3.3,0.9],[-4.6,2.3],[-2.8,3.8],[-1.1,5.1],[0.5,6.9],[1.4,7.6],[3.3,6.7]],"up":2.6},
"18 mur de la terrasse haute, moitié gauche (vu)": {"kind":"wall","size":0.3,"line":[[-8.7,2.5],[-7.3,3.1],[-5.9,4.8]],"up":3.3},
"19 mur sous la maison basse de gauche (vu)": {"kind":"wall","size":0.8,"line":[[-11.1,0.7],[-9.8,-0.3],[-7.6,0.4],[-5.8,1.4],[-2.2,3.2]],"up":4.2},
"19 mur sous la maison basse de droite (vu)": {"kind":"wall","size":1,"line":[[10.4,11.2],[11.6,12.3],[12.7,12.8]],"up":6.0},
"19 petit mur du palier, le long de l’escalier (vu)": {"kind":"wall","size":0.5,"line":[[6.5,7.2],[7.3,6.8]],"up":6.0},
"19 mur sous l’auberge, posé sur la roche (vu)": {"kind":"wall","size":0.8,"line":[[-4.5,-0.4],[-2.4,1.1],[0.8,3.2],[3.3,4.7],[5.2,5.8]],"up":8.8},
"19 mur sous la maison haute de droite, bout arrondi (vu)": {"kind":"wall","size":0.8,"line":[[13.3,2.8],[14.7,4.7],[17.7,5.4],[21.5,3.6],[23.7,0.4]],"up":12.4},
"18 muret du jardin bas (vu)": {"kind":"wall","size":0.7,"line":[[3.3,9.1],[4.5,9.7],[5.6,10.4]],"up":1.2},
"9 volée 1, pied (vu)": {"kind":"stairs","line":[[-3.6,10.1],[-2.7,9.7]],"up":-1.0},
"9 volée 1, tête (vu)": {"kind":"stairs","line":[[-0.3,8.8],[0.7,9]],"up":1.6},
"10 palier 1 (vu)": {"kind":"yard","line":[[-0.3,8.8],[0.5,8],[1.7,7.1],[2.7,6.3],[2.5,7.8],[1.6,8.8],[0.7,9.2]],"up":1.6},
"9 volée 2, pied : cinq ou six marches cachées par un olivier (supposé)": {"kind":"stairs","line":[[2,6.7],[2.8,7.2]],"up":1.6},
"9 volée 2, tête (vu)": {"kind":"stairs","line":[[6.7,7.2],[7,8.1]],"up":6.0},
"10 palier 2, devant la maison basse de droite (vu)": {"kind":"yard","line":[[6.5,7.2],[7.2,8.4],[9,9],[10,8.4],[9.1,6.3],[7.3,6.8]],"up":6.0},
"9 volée 3, pied (vu)": {"kind":"stairs","line":[[7.4,6.8],[9,6]],"up":6.0},
"9 volée 3, tête (vu)": {"kind":"stairs","line":[[5.6,5.6],[6.7,4.9]],"up":8.8},
"10 palier 3, au coin de l’auberge (vu)": {"kind":"yard","line":[[5.2,5.8],[6.7,4.9],[7.2,4],[6.4,3.2],[5.7,3.8]],"up":8.8},
"9 volée 4, pied (vu)": {"kind":"stairs","line":[[6.4,3.2],[7.2,4.2]],"up":8.8},
"9 volée 4, tête, bout droit caché (vu)": {"kind":"stairs","line":[[12.7,-2.5],[13.9,-3]],"up":12.4},
"9 volée 5, pied (vu)": {"kind":"stairs","line":[[14.6,-3.5],[16.1,-4.5]],"up":12.4},
"29 sentier de la maison basse de droite (vu)": {"kind":"path","size":1.6,"line":[[7.9,7.5],[9.4,9.1],[10.7,10.4],[11.9,11.7],[13.3,12.1]],"up":6.0},
"29 sentier de la maison basse de gauche (vu)": {"kind":"path","size":1.8,"line":[[-11.4,-1.6],[-9.9,-1.2],[-8.3,-0.9],[-6.2,0.3],[-4.3,0.9]],"up":4.2},
"29 sentier de la maison haute de droite (vu)": {"kind":"path","size":3.9,"line":[[13.7,-2],[14.8,0.4],[15.8,2.4],[18,3.6],[21.8,2]],"up":12.4},
"8 annexe, pied de ses deux faces (vu)": {"kind":"annex","size":1.2,"line":[[-7.6,-8.1],[-7.1,-7.8],[-6.2,-4.8]],"up":8.8},
"20 terrasse basse (vu)": {"kind":"olive","spots":[[-12.2,5.3,2.3],[-8.5,7.3,2.6],[-4.7,9,2.9],[-2.1,7.3,1.8]],"up":0},
"20 terrasse du milieu (vu)": {"kind":"olive","spots":[[-11.9,1.4,2],[-7.9,3.6,2.4],[-4.4,5.4,2.1],[-1.1,7.8,2.1]],"up":1.2},
"20 terrasse haute (vu)": {"kind":"olive","spots":[[-5.4,3.1,2.1],[-2.2,3.4,1.4],[0.3,5.9,2.2],[2.2,7.1,1.9]],"up":2.6},
"20 près de la maison basse de gauche (vu)": {"kind":"olive","spots":[[-4.3,0.2,1.6],[-2.3,2.8,1.7],[-12.2,0,2.6]],"up":4.2},
"20 entre la grappe et la maison basse, pied sur la pente (supposé)": {"kind":"olive","spots":[[-11.2,-4.9,2.1],[-16.3,-10.6,1.6]],"up":5.0},
"20 bout gauche de la terrasse de l’auberge (vu)": {"kind":"olive","spots":[[-12.4,-9.8,2],[-9.8,-9.1,1.9]],"up":8.8},
"20 sur la roche, sous le mur de l’auberge (supposé)": {"kind":"olive","spots":[[1.4,2.7,1.5],[3.7,6.6,1.7],[-5.7,2.9,1.6]],"up":7.5},
"20 à droite de la volée 4 (vu)": {"kind":"olive","spots":[[9.8,3,1.5]],"up":8.8},
"21 deux oliviers sur la roche, derrière le toit (supposé)": {"kind":"olive","spots":[[12.1,4.2,1.9],[13.2,6,2]],"up":8.3},
"20 à droite de la maison basse de droite (supposé)": {"kind":"olive","spots":[[16.4,8.8,2],[20.1,7.6,1.6]],"up":6.5},
"20 arbuste mauve au bout de la volée 3 (vu)": {"kind":"olive","spots":[[9.3,6.3,1.1]],"up":6.0},
"20 à droite de la maison haute (vu)": {"kind":"olive","spots":[[22.1,2,1.2]],"up":12.4},
"20 jardin bas de droite (supposé)": {"kind":"olive","spots":[[4.3,7.9,2.5],[7.1,11.6,3],[11.6,10.8,2.6]],"up":0.8},
"27 premier plan, pied sous le bord ou caché (supposé)": {"kind":"olive","spots":[[-0.1,9.8,3.8],[3.9,9.8,2.8],[-10.2,9.8,2.5],[-12.8,8.4,2.7]],"up":-1.5},
"22 devant la terrasse haute, à gauche (vu)": {"kind":"cypress","spots":[[-10,2.9,4.2]],"up":2.6},
"22 sur l’éperon (vu)": {"kind":"cypress","spots":[[-14.3,2.5,3.5]],"up":4.2},
"22 au-dessus de la maison basse de gauche (supposé)": {"kind":"cypress","spots":[[-9.1,-7.7,3]],"up":5.6},
"22 deux, sous la terrasse de droite, pied caché (supposé)": {"kind":"cypress","spots":[[8.9,7.2,4.7],[10.2,7.8,4]],"up":1.5},
"22 devant la maison haute de droite, au pied du mur (supposé)": {"kind":"cypress","spots":[[18,5.9,4.5]],"up":11.2},
"24 petit arbre rond doré, au pied de la falaise (vu)": {"kind":"golden","spots":[[1.5,1.7,2.5]],"up":3.5},
"24 au pied du mur de l’auberge (supposé)": {"kind":"bush","spots":[[-0.6,2.9,1.7]],"up":7.5},
"24 résineux jaune, près des deux cyprès (supposé)": {"kind":"bush","spots":[[11.4,7.3,2]],"up":3.5},
"24 devant les maisons, au pied des murs (vu)": {"kind":"bush","spots":[[9.2,8.4,0.6],[12.2,10.4,0.3]],"up":6.0},
"24 contre les murs de soutènement (supposé)": {"kind":"bush","spots":[[-9.6,-0.8,1.7],[-8.1,-0.2,1.7]],"up":2.9},
"24 sous le mur de la maison haute (supposé)": {"kind":"bush","spots":[[13.4,0.4,1.4],[15.1,1.1,1.1],[16.4,5.9,1.1]],"up":11.2},
"24 grande masse du bord droit (supposé)": {"kind":"bush","spots":[[19.9,7.8,4.1]],"up":8},
"27 broussailles du premier plan (supposé)": {"kind":"bush","size":1.5,"line":[[-15.9,5.6],[-15,3.5],[-10.3,6.3],[-5.4,9.1],[-3.9,9.8],[-14.5,9.9]],"up":-1.5},
"25 lavande au coin de la terrasse basse (supposé)": {"kind":"bed","spots":[[-5.2,10.8,0.7]],"up":-1},
"25 mauves le long des volées 3 et 4 (supposé)": {"kind":"bed","spots":[[10,-2,0.7],[8.2,7.8,0.3],[12.8,-1,0.7]],"up":7.6},
"25 mauves à droite de la maison basse (supposé)": {"kind":"bed","spots":[[16,10.9,0.7]],"up":5.6},
"26 touffe rose et blanche (vu)": {"kind":"grass","spots":[[14,10.6,0.7]],"up":6.0},
"12 falaise sous l’auberge, moitié gauche : deux masses (supposé)": {"kind":"rock","spots":[[-3.9,1.1,3.5],[-2.3,3.2,3.6]],"up":5.0},
"12 falaise sous l’auberge, moitié droite : deux masses (supposé)": {"kind":"rock","spots":[[0.9,2.7,3.7],[4.3,5,3.5]],"up":3.6},
"12 blocs à gauche de la volée 2 (supposé)": {"kind":"rock","spots":[[5.2,4.6,1.8]],"up":3.1},
"12 bloc à droite de la volée 2, sous le palier (supposé)": {"kind":"rock","spots":[[7.7,5.1,2.6]],"up":1.5},
"12 deux blocs à droite de la volée 3 (supposé)": {"kind":"rock","spots":[[8.5,6,3],[10,6.4,2.9]],"up":6.0},
"12 falaise entre les deux maisons de droite (supposé)": {"kind":"rock","spots":[[13.1,0,4.7],[15.1,1.7,4.4],[16.6,5.4,4.4],[18.4,6.1,3.3]],"up":6.6},
"12 roche sous le mur de la maison basse de droite (supposé)": {"kind":"rock","spots":[[12.1,8.7,1.8]],"up":1.8},
"14 éperon : crête, de la terrasse de gauche vers la vallée (supposé)": {"kind":"rock","size":2,"line":[[-11.1,0.9],[-13,2.6],[-14.1,4.7],[-14.7,6.6]],"up":4.2},
"14 éperon : flanc qui plonge (supposé)": {"kind":"rock","spots":[[-16.3,-0.5,3.3],[-17.8,-0.3,4.9],[-18.2,1.5,3.9]],"up":-1},
"47 oliveraie, terrasse basse (vu)": {"kind":"lamp","size":0.3,"spots":[[-12.9,5,0.3],[-9.4,7.1,0.3],[-6.6,8.6,0.3]],"up":0},
"47 oliveraie, terrasse du milieu (vu)": {"kind":"lamp","size":0.3,"spots":[[-12.6,0.6,0.3],[-9.9,2.2,0.3],[-1,7.7,0.3]],"up":1.2},
"47 oliveraie, terrasse haute (vu)": {"kind":"lamp","size":0.3,"spots":[[-3,2.4,0.3],[0,5.6,0.3],[2.6,6.2,0.3]],"up":2.6},
"41 volée 1, milieu (supposé)": {"kind":"lamp","size":0.3,"spots":[[-0.8,9.2,0.3]],"up":0.6},
"41 volée 1, contre le mur (supposé)": {"kind":"lamp","size":0.3,"spots":[[-3.8,10.5,0.3]],"up":-0.5},
"48 palier 1 (vu)": {"kind":"lamp","size":0.3,"spots":[[2.8,8.2,0.3]],"up":1.6},
"48 jardin bas (supposé)": {"kind":"lamp","size":0.3,"spots":[[5.1,7.4,0.3],[7,11.2,0.3],[11.2,9.8,0.3]],"up":0.8},
"48 maison basse de droite (vu)": {"kind":"lamp","size":0.3,"spots":[[7.5,6.4,0.3],[13.3,10.2,0.3],[12.2,10.2,0.3]],"up":6.0},
"48 maison basse de gauche (vu)": {"kind":"lamp","size":0.3,"spots":[[-11.8,0.2,0.3],[-7.1,-1.2,0.3],[-5,-0.6,0.3]],"up":4.2},
"48 au coin de l’auberge (vu)": {"kind":"lamp","size":0.3,"spots":[[6.9,2.6,0.3],[-10.6,-9.5,0.3]],"up":8.8},
"48 au pied du mur de la maison haute (supposé)": {"kind":"lamp","size":0.3,"spots":[[16.3,-1.6,0.3]],"up":11.2},
"40 lumière des cinq baies sur la terrasse (vu)": {"kind":"spill","size":1.8,"spots":[[-4.6,-3.2,1.8],[-2.5,-1.9,1.8],[-0.2,-0.4,1.8],[1.9,0.9,1.8],[3.9,2.4,1.8]],"up":8.8},
"9 volée 6, milieu, de 16,1 à 23,3 (distance supposée)": {"kind":"stairs","up":16.1,"line":[[12.1,-9.1],[12.9,-12.0],[12.5,-15.2],[12.9,-18.2],[12.8,-23.4],[13.5,-28.4]]},
"22 deux cyprès à gauche de la maison creusée (distance supposée)": {"kind":"cypress","up":16.8,"spots":[[-4.0,-20.3,3.8],[-2.6,-21.3,4.5]]},
"23 deux pins au bord gauche (distance supposée)": {"kind":"pine","up":16,"spots":[[-5.3,-17.3,1.9],[-7.2,-15.2,1.4]]},
"20 oliviers du replat (distance supposée)": {"kind":"olive","up":14,"spots":[[4.0,-9.8,1.9],[-3.3,-12.3,1.9],[10.4,-5.4,2.0],[15.4,-3.7,2.3]]},
"20 deux oliviers au pied de la grande falaise (distance supposée)": {"kind":"olive","up":15.2,"spots":[[19.2,-5.4,1.8],[21.5,-4.2,2.0]]},
"23 pins et chênes de la crête (distance supposée)": {"kind":"pine","up":23,"spots":[[3.0,-26.0,1.5],[5.5,-27.8,1.2],[8.5,-31.4,1.5],[16.2,-29.8,1.7],[17.4,-26.3,1.4],[19.4,-23.6,2.3],[20.2,-17.9,1.0],[21.6,-15.2,1.4],[23.1,-13.5,1.0],[26.2,-10.8,1.8],[29.0,-9.1,2.4],[29.8,-7.4,1.9]]},
"46 appliques, hauteur au-dessus du niveau 0 en troisième nombre (distance supposée)": {"kind":"bulbs","up":0,"spots":[[8.2,1.2,10.4],[10.2,-1.3,11.0],[9.4,-0.5,10.7],[10.8,-3.2,13.1],[11.2,-3.1,13.0],[12.0,-2.8,13.1],[12.8,-13.0,17.9],[13.5,-12.9,17.8],[14.3,-11.5,17.2],[13.5,-19.1,19.6],[12.8,-24.4,22.0]]}
}
```

## Ce qui jure, sans être un manque

| | Constat, avant le placement | Correction |
|---|---|---|
| Relief | Le moteur pose une pièce sur le sol du carreau ; ici, tout tient à des plateaux | Réglé par « Le bloc à coller » |
| Taille | Le village s'étage sur 40 m de haut au moins et dépasse le cercle de 17 m | La photo a le droit de dépasser ; mesurer le budget avec le relief et les rochers |
| Pierre | Meshy rend la tour, l'escalier et le toit de l'auberge plus gris que les maisons | Teinter l'ensemble vers `#D5CCB7` dans la fiche de style |
| Budget | L'auberge, la tour, trois maisons, quatre troglodytes, trois escaliers : environ 35 000 triangles, sans les rochers ni les ombres | Garder un seul côté des maisons enfoncées, si besoin |

## Plus tard, par Meshy

| N° | Élément | Image à fournir ou à générer | Crédits estimés | Autres villages qui s'en serviraient |
|---|---|---|---|---|
| 12 | Gros bloc calcaire | un bloc seul | 30 | Lyon, et les villages de falaise |

## Ce qui n'est pas vérifié

- Le nom de l'eau à 170 m de Mirabeau : les carreaux ne disent que « eau ». La Durance est nommée aux km 276,5 et 283,5.
- Le lieu définitif, son `z` et son cap : l'essai dans le moteur s'est fait à un lieu provisoire, de jour, sans habillage complet.
- Le budget du village entier, la nuit et le téléphone.
- Dans « Les éléments », les nombres et les tailles sont lus à l'œil ; ceux du plan et du relief les remplacent.
- Les hauteurs du plan : voir la colonne « Sûr ? » du relief. Rien n'a été comparé au vrai versant de Mirabeau.

## Les tours

| Tour | Manques d'effet fort | Faits | Triangles et appels de dessin |
|---|---|---|---|
| Aucun : inventaire et bâtiments du 2026-12-28, auberge et maison refaites le même jour | | | |
