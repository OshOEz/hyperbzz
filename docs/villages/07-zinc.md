# Les Pavillons de Zinc (07-zinc) : fiche d'habillage

Ce que montre la photo, ce que montre le jeu, et le sort de chaque écart. Tenue par le skill `creer-village`. Posé dans le jeu le 2026-12-29, en onze tours, puis comparé et corrigé par un autre agent en six tours ; tous les sorts sont des choix de l'agent.

- **Ligne et lieu** : `chartres-paris`, clairière ouverte dans la forêt de l'étang de la Tour, (619 505 ; 6 843 145), km 52,9, voie à 73 m du village, façade 185°, facteur 1,5 depuis le 2026-12-31 ; **choix de l'agent**, voir « Le lieu ». Aucune gare sur cette ligne : le village n'est pas une halte (`"halt": null`), il se voit en vol
- **Bâtiments** (pièce, modèle, crédits) : Auberge à arcades, Tour de l'Allée, Maison à mansarde (six fois), Orangerie, Pavillon suspendu (quatre fois). `village-zinc-{auberge,tour,maison,orangerie,pavillon}.glb`, vus sur leurs quatre côtés (6,3 m, 15 m, 4,3 m, 6,8 m et 2,4 m de haut).
  242 crédits : 132 le 2026-12-28, puis 110 le 2026-12-29 pour refaire la maison et l'orangerie et faire le pavillon, depuis la photo
- **Dernière comparaison** : 2026-12-29, `--page village --ligne chartres-paris --style zinc --place=-4.2,124.8,16.4,-1.9,11.1,20 --ciel soleil@8` et `nuit` (sans `--ligne`, aucun carreau ne vient et l'image est vide) ; le soleil de 8 h vient de l'avant droit comme sur la photo, celui de 10 h éclaire la façade de face. Places inchangées depuis le tour 11 : coins des bâtiments à 4,9 px en moyenne sur 1 536, médiane 4,3, au pire 14,9 (la plateforme de la tour), 60 points

## Les pièces

Ouvertes une par une, de jour et de nuit. **La marge au bord de l'image ne suffit pas** : elle vaut 121 px ou plus partout, parce que des dessins coupés ont été recentrés sur le fond gris.
La colonne « Bord droit » donne la part du côté de la silhouette qui suit une ligne parfaitement droite, à 3 px près : c'est elle qui trahit une coupe.

| Pièce | Fichier | Bord droit | Coupée | À refaire | Crédits de 3D |
|---|---|---|---|---|---|
| 01 Auberge à arcades | `pieces/jour/01-auberge-jour.png` | à droite, 34 % de la hauteur (nuit : 59 %) | **oui** : toit, corniche et chaîne d'angle tranchés net | **oui** | 30 |
| 02 Tour de l'Allée | `pieces/jour/02-tour-jour.png` | en bas, 46 % de la largeur (nuit : 52 %) | **oui, un peu** : l'angle avant du pied et le seuil de la porte, environ 3 % de la hauteur | **oui**, dans le même lot | 30 |
| 03 Maison à mansarde | `pieces/jour/03-maison-jour.png` | aucun (4 % au plus) | non | **faite** depuis la photo (`03-maison-refaite.png`) : elle ne ressemblait pas | 30, et 4 d'image |
| 04 Orangerie, l'ancien pavillon ouvert | `pieces/jour/04-module-local-jour.png` | aucun (3 % au plus) | non | **faite** depuis la photo (`04-orangerie-refaite.png`) : deux arches au lieu de trois | 30, et 4 d'image |
| 05 Pavillon suspendu | aucune pièce fournie | | | **faite** depuis la photo (`05-pavillon-refait-3.png`, troisième essai) | 30, et 12 d'image |
| **Total des quatre pièces fournies** | | | **deux** | **deux images** | **120** |

- Les images de nuit ont les mêmes coupes : elles ne peuvent pas servir de secours. Pour la 3D, prendre les images de jour.
- **Refaire l'auberge en suivant la photo**, pas seulement son bord : la pièce a trois arches fermées par des portes et quatre fenêtres ; la photo a six arches ouvertes en façade et trois sur le côté, avec une galerie où l'on s'assoit.
- La maison et l'orangerie fournies montraient d'autres façades que la photo : refaites le 2026-12-29, voir « Les pièces face à la photo ».
- Le détourage de Meshy avait vidé deux vitrages de l'orangerie et la joue d'une lucarne de la maison : rebouchés sur un fond gris clair (`…-fond.png`) avant la 3D.
- Chaque pièce n'est vue que de trois quarts : Meshy inventera l'arrière.

## Le lieu

**Déplacé de 73 m le 2026-12-31 en (619 505 ; 6 843 145), façade 185°, choix de l'agent** : au facteur 1,5, le village mesure 258 m et ne tenait plus dans son carreau. Ce qui suit décrit le premier lieu.

**Posé d'abord en (619 575 ; 6 843 125), façade 195°, choix de l'agent**, à 730 m du premier point retenu : celui-ci, (620 015 ; 6 843 705), est à 15 m du bord de son carreau et dans une retenue d'eau que le moteur dessine. Le nouveau est entièrement boisé, à 66 m au moins de
chaque bord, sans eau ; `land` y rabote environ 3 m de relief, et s'arrête à 195 m derrière le milieu, où le vrai sol descend. L'abeille y arrive presque dans l'axe de la photo.

### Le premier choix

**La forêt de l'étang de la Tour**, (620 015 ; 6 843 705) en Lambert-93, km 53,6 de `chartres-paris`, façade au sud (180°). Mesuré dans [lieux.md](lieux.md) : bois sur 100 % des 45 m et 98 % du champ de la photo, dénivelé de
0,9 m dans 45 m, versants boisés de 45 m derrière, aucun bâtiment à moins de 373 m. La photo gagne sur le vrai terrain : la clairière et l'allée s'ouvrent dans le bois. À y vérifier : le plan demande un sol plat de 170 m du sud au nord sur 42 m de large,
plus 42 m de vue dégagée au sud, au-delà des 45 m mesurés ; et l'eau est à 112 m.

### L'étude d'avant : trois possibilités

Gardée pour mémoire : elle cherchait une place déjà libre, ce que la règle « la photo gagne » ne demande plus.

OshOEz a confirmé « le même village pour tous » : les haltes d'une région partagent leurs pièces. La question est donc : **lequel des trois en premier ?**

**Ce qui est vrai pour les trois.** `chartres-paris` a son tracé, ses 358 carreaux et ses lieux, mais ni `villages.json`, ni `sites.json`, ni `decor.json` : aucune halte, aucun village.
`reseau.json` la dit « relue », pas en ligne ; `docs/passation.md` demande de le confirmer. `paris-sens` est « fabriquée », sans halte non plus, et ne touche que Paris, son point de départ.
La règle des gares demande cinq à sept villages sur `chartres-paris`.

| | Paris | Versailles | Rambouillet |
|---|---|---|---|
| Place sur la ligne | km 114,2 : l'arrivée, devant Notre-Dame ; aussi le départ de `paris-sens` | km 86,6 à 93 ; château au km 92,4 | km 42,8 à 44,6 ; château au km 44,4 |
| Ce que le moteur sait faire | un village d'arrivée, au sol : **oui, comme à Valensole** | une halte : conception à valider d'abord | une halte : conception à valider d'abord |
| Places libres et plates trouvées (sondage) | 37, dont aucune à moins de 1,3 km de l'arrivée ; une seule dans les 2 premiers km de `paris-sens` | 172, dans le parc et les bois (km 85,5 à 92,4) | 17, dans le parc (km 42,8 à 44,9) |
| Bois, de 45 à 160 m autour des meilleures | 22 % au plus | 77 à 81 % | 56 à 78 % |
| Bâti, au même endroit | 0 à 28 % | 0 % | 0 à 4 % |
| Dénivelé dans 17 m, puis 45 m | 0,1 à 0,7 m, puis 0,3 à 3,4 m | 1,0 à 1,5 m, puis 2,5 à 3,8 m | 0,8 à 1,4 m, puis 2,8 à 3,8 m |
| Sortes permises par `outils/villages.mjs --autour` | en bout de ligne : sol, toits, air | km 91,7 à 92 : sol, arbres, air | km 43,8 à 44,2 : sol, arbres, air, par endroits pilotis |
| Face à la photo | les toits de zinc, oui ; la forêt, non | l'axe, les parterres et l'orangerie, oui ; mais le vrai château, son parc et sa vraie orangerie sont à côté | la forêt, l'allée et les pavillons isolés, oui ; un vrai château aussi, dans un parc boisé |

Sondage : une grille de 30 m, à 400 m environ au plus de la ligne, sur les vrais carreaux. Une place est libre si le sol a 1,5 m de dénivelé au plus dans 17 m, sans bois, culture, arbre isolé ni route large, et s'il n'y a ni bâtiment ni eau
dans 45 m. Le chiffre ne remplace pas l'étape 2. Bois, bâti et dénivelés sont ceux des cinq meilleures places de chaque lieu ; pour Paris, des dix regardées.

- **Rambouillet, recommandé.** La photo est « une allée de forêt » (fiche PDF) : c'est le seul des trois où le décor de la photo peut être le vrai paysage, sans se mesurer à un monument plus grand que lui. Meilleure place du sondage :
  (612 510 ; 6 838 470), km 43,9, à 359 m de la ligne, 78 % de bois autour. Coût : poser les gares de la route et valider la conception d'une halte. Limite : 17 places seulement dans le parc. Repli : 434 autres entre l'étang de la Tour et Vieille-Église (km 46,5 à 53,6), moins boisées (45 % au plus), hors de la commune.
- **Versailles, second choix.** Il a les plus boisées des places plates, près de la tête du Grand Canal (km 91,8). Mais notre petite orangerie y serait une copie à côté de l'original. Même coût que Rambouillet.
- **Paris, le plus rapide, le moins ressemblant.** Pas de halte à concevoir, mais aucune place libre près de l'arrivée, et ni forêt ni allée : les lignes d'effet fort 8, 10, 13 et 17 y perdraient leur sens. La fiche dirait surtout « écarté ».

## L'organisation

**Ce que la photo montre**

- Un axe droit commande tout : la grande allée part de la cour, file vers le fond et finit au milieu de l'orangerie, seule et face à nous.
- L'auberge domine l'avant gauche, de trois quarts, hors de l'axe : ses six arches regardent l'avant gauche, ses trois arches de côté l'avant droit. Elle est de loin le plus gros volume.
- Le gravier de la cour entoure ses deux façades vues ; les parterres, puis le muret en équerre et son portail, séparent la cour du bois à l'avant droit.
- Un rang serré d'arbres en boule de chaque côté relie la cour aux parterres de l'orangerie ; il cache les pieds, les jardins ne se voient qu'entre rang et maisons.
- Derrière chaque rang : une contre-allée étroite, puis trois maisons alignées, petit côté vers nous, long côté vers l'allée. Des haies en travers font un jardin par maison ; une haie extérieure ferme chaque file du côté du bois.
- La tour est à droite, hors de l'axe, à la hauteur de la première maison ; un sentier la relie au rond-point, et le rond-point à l'allée et à la cour.
- La forêt touche tout, sans autre vide que ces lieux ; quatre pavillons flottent dessus, deux à gauche, deux à droite.
- L'auberge cache le début de l'allée et le pied de la première maison de gauche ; les haies et les maisons cachent les pieds des cinq autres.

**Ce qui est supposé** : le début de l'allée derrière l'auberge, les pieds des arbres de l'allée sauf un, le côté gauche du rond-point, le milieu du sentier de la tour, le dos de chaque maison, la distance des pavillons.

## Le plan

- **Relevé** : `docs/villages/releves/07-zinc.json`. Depuis `explorations/e6-atelier` :
  `node plan.mjs ../../docs/villages/releves/07-zinc.json ../../fabrique/bruts/plans/07-zinc`
- **Erreur**, avec les modèles refaits : repères 4,5 px (4,9 avant) ; contrôles 8,8 px, médiane 8,2 (9,2 et 7,2 avant, sans les deux bouts du faîte de l'orangerie, ajoutés depuis). Un seul point dépasse 15 px : le bord droit du toit de la tour (20,6).
- **Objectif de la photo, pas celui du jeu** : le relevé porte `"fov": 20`, contre la consigne (choix de l'Architecte). Par l'objectif du jeu (41,8°), aucune solution ne tenait avec les premiers modèles : repères à 11,5 px, orangerie de 43 m de large, posée à 320 m de l'auberge.
  La photo est une vue au téléobjectif : ses murs restent verticaux et ses maisons du fond rapetissent peu.
- **Cadrage de la photo** (`--place`) : `-4.2,124.8,16.4,-1.9,11.1`. Un objectif plus long ne change pas la perspective, seulement ce que l'image garde : la vue du jeu prise là contient la photo **en son centre**, sur 46 % de la largeur. Pour comparer,
  recadrer ce centre : 591 × 332 px dans une capture `bureau` de 1 280 × 800 ; une capture trois fois plus fine serait lisible.
- **Horizon** : lu à −40 px, au-dessus de l'image, par la fuite de l'allée et des haies ; retrouvé à −50. S'il était à −23 ou à −89, la longueur entre l'auberge et l'orangerie irait de 154 à 125 m : la profondeur vaut à 11 % près, les places de gauche à
  droite à 0,3 m près.

| Bâtiment | Place [droite, devant] | Angle | Taille du modèle | Taille sur la photo | Hauteur à donner | Écart retenu, et pourquoi |
|---|---|---|---|---|---|---|
| Auberge | [−10,2 ; 70,1] | −34° | 12,1 × 6,3 × 6,6 | 12,7 × 6,2 × 7,4 | 6,6 (`scale` 1,05) | ressemble : mêmes arches, balcons, lucarnes et souches. Sa façade +Z est la longue face, à gauche sur la photo |
| Tour | [11 ; 38,1] | 40° | 4,2 × 15 × 5,8 | 3,4 × 13,3 × 4,3 | 12,1 (`scale` 0,81) | la plateforme avance à droite, comme sur la photo ; la porte et les six fentes tombent alors à droite, elles sont à gauche sur la photo |
| Maison gauche 1 | [−11 ; 40,6] | 89° | 5,2 × 4,3 × 3,5 | 6,4 × 4,2 × 3,4 | 4,5 (`scale` 1,05) | pied caché : distance peu sûre |
| Maison gauche 2 | [−10,7 ; 18,9] | 89° | 5,2 × 4,3 × 3,5 | 6,1 × 4,1 × 3,3 | 4,4 (`scale` 1,02) | pied caché : distance peu sûre |
| Maison gauche 3 | [−10,3 ; −1,9] | 87° | 5,2 × 4,3 × 3,5 | 5,3 × 4 × 3,3 | 4,2 (`scale` 0,97) | pied caché : distance peu sûre |
| Maison droite 1 | [3,6 ; 41,8] | −91° | 5,2 × 4,3 × 3,5 | 6,9 × 4,2 × 3,3 | 4,6 (`scale` 1,07) | pied caché : distance peu sûre |
| Maison droite 2 | [4 ; 17,8] | −91° | 5,2 × 4,3 × 3,5 | 6,6 × 4,1 × 3,4 | 4,5 (`scale` 1,06) | pied caché : distance peu sûre |
| Maison droite 3 | [4,2 ; −4,1] | −90° | 5,2 × 4,3 × 3,5 | 5,3 × 3,8 × 3,3 | 4,1 (`scale` 0,95) | pied caché : distance peu sûre |
| Orangerie | [−1,7 ; −70,1] | −5° | 11,1 × 6,8 × 6,2 | 11,8 × 7 × 6,7 | 7,2 (`scale` 1,05) | ressemble : `scale` 1,05 suffit |

Tailles : largeur × hauteur × profondeur, en mètres. La façade +Z de la maison est son long côté, comme avant ; ses deux petits côtés portent les deux fenêtres et la lucarne, donc les deux files montrent la bonne face.
Les six maisons ont la même taille sur la photo à 7 % près : leur donner la même, `scale` 1,02, ou [1,18 ; 0,95 ; 0,96] pour la longueur de la photo (6,1 m en moyenne, contre 5,2). D'une maison à la suivante : 21 à 24 m ; d'une file à l'autre : 14,5 m.
Le modèle de l'orangerie est à sa vraie taille, plus grand que l'ancien : tout le plan a grandi de 5 %, de 133 à 140 m.

**Le relief.** Aucun niveau différent ne se lit : ni terrasse, ni marche, ni mur de soutènement entre l'auberge et l'orangerie ; toutes les pièces sont à `up` 0. À droite de l'orangerie, des raies claires pourraient être des marches ou des ombres. Les quatre
pavillons sont en l'air, avec leur `up`. Derrière l'orangerie, la forêt monte jusqu'au haut de l'image : le vrai versant du lieu le donne peut-être, à regarder.

### Les pièces face à la photo

Maison, orangerie et pavillon refaits depuis la photo recadrée le 2026-12-29, jugés sur les vues `facades.mjs`, pas dans le jeu.

| Pièce | Sur la photo | Sur le modèle | Écart qui reste |
|---|---|---|---|
| Maison (six fois) : ressemble | petit côté tourné vers nous : deux fenêtres à volets bleus, puis un grand triangle de zinc avec une lucarne à volets ; deux lucarnes sur chacun des deux longs pans ; souche sur le faîte, près de nous | la même face, aux deux bouts ; deux lucarnes sur chaque long pan ; une porte au milieu de chaque long côté | longueur 1,5 fois la largeur, 1,85 sur la photo ; souche au milieu du faîte ; mitres en pointe à 2 000 triangles ; volets plus sombres |
| Orangerie : ressemble | trois baies cintrées vitrées à menuiseries bleues, soubassement bleu, corps plein ; toit à quatre pans avec un faîte de 40 % de la longueur et trois épis | la même façade, répétée à l'arrière ; toit à quatre pans, faîte de 44 % et trois épis ; petits côtés à arche aveugle | zinc et menuiseries plus sombres ; vitres opaques, presque noires |
| Pavillon suspendu : ressemble | plateau à huit côtés, garde-corps, verrière basse, toit de zinc à lanternon, dessous en gradins qui finit en pointe ; celui du fond à droite a une avancée | la même silhouette, garde-corps à jour | **dix côtés au lieu de huit** (l'image refaite les avait déjà) ; aussi haut que large, contre 1,2 fois plus large que haut : `scale` [1 ; 0,84 ; 1] ; pas d'avancée |
| Tour : ressemble | porte et six fentes sur la face gauche, quatre petites fenêtres sur la face droite, sous l'avancée | les mêmes faces, mais l'avancée est du côté de la porte | rien : la silhouette compte plus que la porte |
| Auberge : ressemble | | zinc plus sombre et plus bleu | rien |

**Ce qui ne passe pas**

| Constat | Arrangement proposé |
|---|---|
| Les bâtiments vont à 76,5 m du centre, l'habillage à 86 ; `RADIUS` (`build/decor.ts`) vaut 23 et 45 m | Élargir ces deux limites pour ce village (80 et 90 m), ou les mesurer autour de l'allée plutôt que d'un point. `shrink` à 0,59 ferait tenir 45 m, mais avec des portes de 1 m : à écarter |
| Un village tient sur un seul carreau, et `land` met tout au même niveau | Vérifier que 170 m tiennent sans couper un bord de carreau autour de (620 015 ; 6 843 705) ; le niveau unique convient ici |
| 140 m de long pour 14,5 m entre les files : vue du sol, l'allée est un couloir de 2,5 m de large et 105 m de long, et les choses au sol sont étirées en profondeur (carrés de l'orangerie de 2,3 × 16 m, traverses de 2 m contre 0,5 m pour les contre-allées) | Garder les places, qui font la photo. Ramener la largeur des traverses à 0,6 m. **Variante plus courte, essayée avec les premiers modèles** : un sol qui monte de 6° vers le fond, vu par un objectif de 30°, donne 77 m au lieu de 133, orangerie à 8 m au-dessus de la cour, repères à 7,1 px (moins juste) ; `land` ne sait pas encore faire une pente |
| Portes, une fois à l'échelle : maison 1,3 m, tour 1,3 m ; il faut 1,6 à 1,9 | Sur la photo, aucune porte de maison ne se voit : elles sont sur les longs côtés, que cachent les arbres. Les garder à la taille de la photo, ou grandir les six maisons (`scale` 1,25) si l'abeille doit s'y mesurer. Tour : la laisser, sa porte est petite sur la photo aussi (1,25 m) |
| Baies de l'orangerie : 3,2 m de haut sur la photo | Normal pour une orangerie : garder |
| Les six maisons : pieds cachés, distance et taille liées | Garder l'alignement et le pas régulier de 20 m ; le contrôle de la vue tranchera |
| Appareil photo à 16 m de haut, 55 m devant l'auberge, au milieu de la vraie forêt | Dégager les vrais arbres de toute la vue, de l'appareil au village ; les remplacer par les masses basses du n° 18 |
| Arbres de la photo : 3 à 6 m, le plus gros à 8 m ; la tour en a 12,1 | Les vrais bois plus hauts que la tour l'effaceraient : dans la vue, abaisser les couronnes autour du village à 6 m environ, 8 m au plus |
| La cour, seule place vide, est devant l'auberge et sous l'appareil | L'engin et sa table : à droite de l'auberge, vers [−1 ; 67], hors des arches ; la voie dans le bois, hors du champ |

## Les matières

Couleurs de la photo de jour, zones nues, soleil rasant venu de l'avant droit. Le modèle est jugé sur les vues `facades.mjs`, sous un autre éclairage.

| Surface | Moyenne, sombre, claire | De quoi elle est faite | Ce que le modèle montre d'autre |
|---|---|---|---|
| Mur de l'auberge, à l'ombre ; au soleil | `#bca68d`, `#8c7255`, `#c3b09a` ; `#f8e0bd`, `#f0d0a6`, `#fbe8ca` | pierre de taille lisse, assises de 0,3 à 0,4 m, joints fins ; bossages de 0,4 à 0,5 m aux angles, bandeau et corniche | même dessin, relief plus bosselé |
| Toit de l'auberge, versant du haut ; brisis à l'ombre ; au soleil | `#7c8193`, `#686b7d`, `#adb0b9` ; `#484f5f`, `#323640`, `#606879` ; `#848282`, `#5a565a`, `#d8cfc7` | feuilles de zinc à joints debout, un tous les 0,3 à 0,4 m, reflets clairs sur les joints | bleu plus sombre, reflets plus faibles |
| Balcons, garde-corps | `#3d3833`, `#131314`, `#8c8a80` | fer noir, barreaux verticaux et volutes | pareil |
| Mitres | `#a95f2c`, `#3a1c0b`, `#f8efd6` | terre cuite orange, trois ou quatre par souche | deux par souche |
| Gravier de la cour, au soleil ; à l'ombre | `#e8caab`, `#ddbb99`, `#f1d9b8` ; `#a49183`, `#8f7d6c`, `#af9f90` | gravier fin et clair, sans ornière ; bordure de pierre basse au pied des parterres | sans objet |
| Grande allée, au soleil ; sous l'ombre | `#efcca6`, `#745e46`, `#f5d7b4` ; `#a08b76`, `#87715a`, `#b39e89` | sable clair ; ombres des arbres en travers, une tous les 6 m environ | sans objet |
| Mur des maisons | `#c2a682`, `#ad8c63`, `#cdb494` | pierre de taille lisse, chaînes d'angle peu marquées | même pierre, un peu plus grise |
| Pignon des maisons | `#bdb3ac`, `#a9a29e`, `#c8bfb7` | zinc clair à joints verticaux, lucarne de pierre à fronton | même zinc clair, même fronton |
| Toit des maisons, pan à l'ombre | `#505a6a`, `#31353f`, `#7c8799` | petites ardoises ou zinc à rangs serrés | joints debout, gris uni |
| Volets des maisons | `#505d6a`, `#3a4957`, `#596674` | planches peintes, bleu gris | même bleu, plus sombre |
| Mur de la tour, à l'ombre ; au soleil | `#b89e81`, `#ac8f6f`, `#c2aa8d` ; `#fae2c2`, `#f1d4af`, `#fdedd2` | pierre de taille, pilastres plats aux angles, socle plus large de 2 m de haut | pareil |
| Mur de l'orangerie | `#bfa88c`, `#ae9375`, `#ccb89e` | pierre de taille, quatre pilastres | même pierre |
| Toit de l'orangerie | `#9ca3b2`, `#7b8394`, `#b8bcc6` | zinc clair à joints debout | plus sombre |
| Menuiseries de l'orangerie | `#3a424a`, `#2c363c`, `#3e474d` | bas plein bleu gris, petits bois au-dessus, imposte en éventail | même dessin, plus sombre |
| Haies, face ; dessus au soleil | `#232a0f`, `#101506`, `#9b9143` ; `#7e7a1d`, `#646113`, `#9f9832` | feuilles serrées, faces droites, arêtes nettes, 0,5 à 0,7 m de haut | sans objet |
| Pelouse des parterres | `#998321`, `#836e19`, `#ac962b` | herbe rase jaune-vert, bordée de buis | sans objet |
| Arbres de l'allée | `#444418`, `#0d1105`, `#aaa141` | boules de feuilles, dessus jaune-vert, dessous presque noir, tronc court | sans objet |
| Grands chênes | `#3e4228`, `#12140c`, `#a29952` | paquets de feuilles au bout de grosses branches visibles | sans objet |
| Cyprès | `#1f220a`, `#050702`, `#65611a` | fuseau plein, bords un peu ébouriffés | sans objet |
| Muret, chaperon ; parement | `#e2c5a6`, `#a4855b`, `#faead1` ; `#e4c391`, `#bf9752`, `#f6e0b6` | dalles plates claires, puis moellons irréguliers de 0,1 à 0,2 m | sans objet |
| Pots | `#8b5a35`, `#6c4527`, `#b97c48` | terre cuite, bord épais | sans objet |
| Sous-bois | `#393a20`, `#171c0e`, `#bca354` | herbe rase et sèche, pierres blanches éparses | sans objet |

## Les éléments

La photo gagne sur le vrai terrain (OshOEz, 2026-12-28) : aucune ligne n'attend plus le choix du lieu. Tailles mesurées par l'Architecte avec les premiers modèles ; celles des « Places », recalculées, font foi (3 à 5 % de plus). `Genre` : une forme de `build/dressing.ts`. « Dans le jeu » vaut « absent » partout où rien n'est dit : il n'y a aucun village sur cette ligne.

### De jour

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Auberge à arcades : pierre blonde, toit à la Mansart en zinc, neuf lucarnes visibles, balcons de fer, quatre souches de cheminée | avant gauche | jour | posée, `scale` [1,04 ; 0,99 ; 1,12] | fort | réutiliser | pièce 01 refaite : balcons, lucarnes, mitres et chaînes d'angle sont dans la pièce | non | fait |
| 2 | Galerie ouverte sous les arcades, portes bleues au fond | rez-de-chaussée de l'auberge, deux côtés | jour | présent | fort | réutiliser | déjà dans le modèle : arches ouvertes, portes bleues au fond | non | fait |
| 3 | Six maisons à mansarde, trois de chaque côté de l'allée, tournées pareil, volets bleus, mitres de terre cuite | centre, en deux rangs | jour | posées, `scale` [1,18 ; 0,95 ; 0,96] | fort | réutiliser | `village-zinc-maison`, refaite depuis la photo, six fois à `scale` 1,02 | non | fait |
| 4 | Tour carrée très élancée, plateforme en encorbellement à garde-corps de fer, lanternon à toit de zinc et flèche | droite, dans les arbres | jour | posée, `scale` [0,73 ; 0,88 ; 0,71], socle au genre `court` | fort | réutiliser | pièce 02, 12,1 m, l'avancée vers l'avant droit. Petit socle clair : genre `yard` | non | fait |
| 5 | Orangerie au bout de l'axe : trois grandes baies cintrées vitrées à menuiseries bleues, long toit de zinc | fond, au centre | jour | posée, `scale` 1,05 | fort | réutiliser | `village-zinc-orangerie`, refaite depuis la photo, à `scale` 1,05 : baies vitrées et petits bois sont dans la pièce, sans genre `glazing` | non | fait |
| 6 | Quatre pavillons suspendus en l'air : plateau rond, garde-corps, petit toit de zinc, dessous en cône | deux à gauche, deux à droite, au-dessus des arbres | jour | posés, `scale` [1 ; 0,84 ; 1], modèle recuit à 1 200 triangles | fort | réutiliser | flottants, comme sur la photo (choix de l'agent). `village-zinc-pavillon`, 2,4 m de large, quatre fois dans `pieces` avec son `up` et `scale` [1 ; 0,84 ; 1] ; l'avancée du troisième n'est pas reprise | non | fait |
| 7 | Cour de gravier clair autour de l'auberge | avant | jour | présente | fort | réutiliser | genre `court`, nouveau : un contour de gravier à bords nets | non | fait |
| 8 | Grande allée droite et claire, de l'auberge à l'orangerie | centre | jour | présente | fort | réutiliser | genre `court` | non | fait |
| 9 | Allées secondaires : entre les parterres, devant les maisons, vers la tour, sentiers de forêt | partout | jour | présentes | moyen | réutiliser | genre `alley`, nouveau : gravier sans ornière ; les traverses à 0,6 m | non | fait |
| 10 | Double rang d'arbres taillés en boule, sept cimes vues à gauche, huit à droite | bords de l'allée | jour | seize par côté | fort | réutiliser | genre `oak`, nouveau, de 3,5 m, un tous les 6 m | non | fait |
| 11 | Hautes haies taillées au carré, autour des jardins des maisons et de l'orangerie | centre et fond | jour | présentes | fort | code | genre `hedge`, nouveau, hauteur du relevé × 1,3 | non | fait |
| 12 | Parterres à la française : bordures de buis basses, gazon, fleurs blanches et gris-vert | devant l'auberge, devant l'orangerie | jour | présents ; bande de fleurs blanches et de feuilles grises au milieu, boules de buis ; fleurs moins denses que sur la photo | fort | code | genre `parterre`, nouveau, avec sa broderie quand il est grand | oui | fait |
| 13 | Forêt de grands chênes serrés, tout autour | tout le pourtour | jour | présente dans tout le cadre | fort | réutiliser | genres `undergrowth` et `grove`, nouveaux : des couronnes de chêne en rameaux dressés, sans ombre portée ; autour, de vrais bois du moteur par `land.woods` | non | fait |
| 14 | Tables rondes de terrasse et leurs chaises : huit lisibles, une sous chaque arche sauf la quatrième, qui est l'entrée | sous et devant les arcades | jour | présentes ; les chaises se lisent, les plateaux moins | moyen | code | genre `table`, nouveau | oui | fait |
| 15 | Pots de terre cuite à boule de buis, dix de 0,6 m et trois petits ; quatre orangers en boule sur tige | pied de l'auberge ; devant l'orangerie | jour | présents | moyen | réutiliser | genre `boxPot`, nouveau | non | fait |
| 16 | Ifs et cyprès en cône, six grands et une dizaine de petits | angles de la cour, jardins, côtés de l'orangerie | jour | présents | moyen | réutiliser | genre `yew`, nouveau : plus trapu que `cypress` | non | fait |
| 17 | Grands chênes isolés, tronc et branches visibles | avant droit, bord gauche, derrière la tour | jour | présents ; branches cachées par les feuilles | fort | réutiliser | genre `oak` | oui | fait |
| 18 | Arbres moyens et buissons du premier plan | tout le bord avant | jour | présents | moyen | réutiliser | genre `shrub`, nouveau : un jeune chêne à partir de 1,6 m, un buisson en dessous | non | fait |
| 19 | Rond-point planté : allée en anneau autour d'un massif rocailleux | derrière l'auberge, à droite | jour | présent | moyen | réutiliser | genres `alley` et `parterre` | non | fait |
| 20 | Muret de pierre à chaperon plat, en équerre | avant droit | jour | présent ; pierres plus grosses que sur la photo | moyen | réutiliser | genre `parapet`, nouveau | oui | fait |
| 21 | Portail : deux piliers à boule de pierre, petite grille de fer | avant, au bout du muret | jour | présent | moyen | code | genres `pillar` et `grille`, nouveaux | non | fait |
| 22 | Sous-bois : herbe rase, touffes, petites fleurs, pierres éparses | droite et avant droit | jour | présent, plus lisse que sur la photo | faible | réutiliser | genres `undergrowth`, `rubble` et `shrub` bas | non | fait |
| 23 | Un gros rocher gris arrondi, et deux petits | droite | jour | présents | faible | réutiliser | genre `rock`, nouveau | non | fait |
| 24 | Jarre sombre et petits objets clairs dans les massifs | derrière l'auberge, à droite | jour | présente | faible | réutiliser | genre `jar`, nouveau | non | fait |
| 25 | Forêt ondulée jusqu'à l'horizon, brume légère | arrière | jour | présent ; une bande de forêt du moteur, plus verte, dépasse au bord haut | faible | réutiliser | le lointain du moteur ; derrière le lieu retenu, des versants boisés montent de 45 m | non | fait |
| 26 | Éclats blancs semés dans l'herbe | avant droit | jour | absent | faible | écarté | défauts de l'image : ils ne représentent rien de reconnaissable | non | écarté |

### De nuit

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 27 | Neuf lanternes pendues dans les arches, voûtes orangées | auberge | nuit | présentes, huit lampes au plus | fort | réutiliser | `bulbs` pour les neuf. Huit lampes au plus par bâtiment : une lampe pour deux arches dans la fiche de style | non | fait |
| 28 | Nappe de lumière sur le gravier, devant les arcades | cour | nuit | présente | fort | réutiliser | genre `spill`, une nappe par groupe d'arches | non | fait |
| 29 | Petites appliques sur les piles des arches et à l'étage | auberge, façade | nuit | présentes, huit points de lumière | moyen | réutiliser | `bulbs` de 0,055 m, sans lampe | non | fait |
| 30 | Fenêtres de l'étage et lucarnes allumées ; les deux lucarnes de gauche éteintes | auberge | nuit | présentes, sauf les deux lucarnes de gauche | fort | réutiliser | genres `lit` et `pane` sur la pièce 01 | non | fait |
| 31 | Maisons : deux fenêtres et une lucarne allumées par petit côté | les six maisons | nuit | présentes, pareilles sur les six | fort | réutiliser | `pane` sur la pièce 03, pas les mêmes d'une copie à l'autre | non | fait |
| 32 | Orangerie allumée de l'intérieur, trois baies dorées | fond | nuit | présente | fort | réutiliser | genre `bay`, nouveau : une grande vitre cintrée allumée | non | fait |
| 33 | Lanternon de la tour, le point le plus vif de l'image, comme un phare | sommet de la tour | nuit | présent ; le mur du lanternon est plus clair que sur la photo, et le point de lumière s'en détache moins | fort | réutiliser | une lampe forte, une grosse ampoule `bulbs` (`size`), dont le halo suffit ; pas de rayons d'objectif | non | fait |
| 34 | Fentes de la tour allumées, dessous de la plateforme éclairé | tour | nuit | présentes | moyen | réutiliser | `pane` dans les ouvertures ; deux lampes sous l'encorbellement | non | fait |
| 35 | Pavillons suspendus : vitres dorées, rang d'ampoules sous le plateau | les quatre | nuit | présents | fort | réutiliser | `bulbs` en cercle et une lampe par pavillon | non | fait |
| 36 | Balises au ras du sol, des deux côtés de l'allée | allée | nuit | présentes | fort | réutiliser | genre `lamp`, huit par côté, face à face, une paire tous les 8 à 16 m, au bord de l'allée | non | fait |
| 37 | Balises des jardins, des haies, des sentiers et de la tour | partout | nuit | présentes | moyen | réutiliser | genre `lamp`, vingt-trois relevées, plus rares vers la forêt | non | fait |
| 38 | Flammes plus vives : portail, bout du muret, parterre de devant | avant | nuit | présentes | moyen | réutiliser | `lamp`, quatre ou cinq, plus fortes | non | fait |
| 39 | Troncs et rocher éclairés d'en bas | lisière droite, gauche des maisons | nuit | présents | faible | réutiliser | une `lamp` au pied de quatre ou cinq arbres du décor : leur lumière est déjà cuite sur les formes `solid` | non | fait |
| 40 | Balises qui guident l'envol au-dessus des arbres (fiche PDF, pas sur la photo) | de la tour vers la forêt | nuit | absent | moyen | plus tard | version simple maintenant : n° 35 et 36 allumés ensemble. Ensuite, le même décalage que la file de Lyon (n° 49) | non | à faire |
| 41 | Lune, nuages et ciel bleu | en haut à droite | nuit | absent : ciel violet | moyen | écarté | OshOEz, le 2026-12-28 : le ciel de nuit du jeu reste tel quel, commun à toute la ligne | non | écarté |

## Ce que l'agent a tranché, à corriger au besoin

1. **Le lieu** : la forêt de l'étang de la Tour, au km 52,9. Le village se voit en vol ; en faire une halte demanderait les gares de la route, une décision d'OshOEz.
2. **La longueur de l'allée** : celle de la photo, avec six maisons. Un village qui a son terrain (`land`) n'a plus la limite de 23 m, et les distances d'affichage comptent depuis son bord (`awayFrom`) : on ne resserre pas.
3. **Les pavillons suspendus** (n° 6, 35) : flottants, sans mât, comme sur la photo.
4. **Les pièces refaites** : maison, orangerie et pavillon suspendu, 110 crédits. Le pavillon garde ses dix côtés : le refaire coûterait 34 crédits, pour un objet de 80 px sur la photo.

## Les places

Tirées du plan (relevé du 2026-12-29, recalculé avec les modèles refaits), en mètres : [droite, devant] depuis le milieu entre l'auberge et l'orangerie, les axes de `decor.json` ; dans `spots`, le troisième nombre est la hauteur. Le premier mot de chaque nom est le numéro de l'élément. « Supposé » : le
pied est caché, ou le tracé complète ce que la photo montre. Les bâtiments sont dans « Le plan ». Rien n'est comparé aux vrais arbres ni au relief du lieu.

- `hedge`, `parterre`, `tree`, `table`, `gatePillar`, `rock` et `jar` sont des genres nouveaux : `tree` peut être un `orchard`. `pavilion` n'en est plus un : ses quatre places vont dans `pieces`, avec `village-zinc-pavillon`. Leur largeur de 2,4 m est supposée, leur
  `up` (le bas de la pointe) en découle ; à 2 m, ils seraient 11 m plus près et 1 à 2 m plus haut.
- Les rangs de l'allée (n° 10) ne portent que les cimes vues ; à compléter à pas de 6,5 m jusqu'à [−5,5 ; −42] à gauche et [0 ; −42] à droite.
- À plus de 45 m du centre, presque tout l'avant l'est : c'est voulu, voir « Ce qui ne passe pas ». Décor lointain, sans mètres : à gauche, un sentier clair en lacet dans le bois (120 à 200 px, 153 à 207 px) ; à droite derrière la tour, des clairières pâles ;
  la forêt continue au-delà de l'orangerie, sur trois ou quatre rangs de cimes jusqu'au haut de l'image.

```json
{
"7 cour de gravier (vu)": {"kind":"yard","line":[[-20.7,68.3],[-18.9,69.2],[-17.8,67.9],[-2.9,63.9],[-0.7,65.4],[-0.1,64.7],[0.3,69.3],[-0.7,71.5],[-1.4,73.4],[-3.2,75.2],[-3.9,75.2],[-5.2,77],[-5.8,78.6],[-6.5,78.2],[-7.8,77.4],[-10.5,75.8],[-11.5,75],[-12.1,75.6],[-13.5,75.9],[-13.9,73.8],[-15.5,72.8],[-17.7,71.3],[-20.3,71.5],[-21.3,72.5],[-22.1,70]]},
"8 grande allée (vu)": {"kind":"yard","line":[[-3.7,-60.6],[-5.1,45.7],[-5.3,59.5],[-5.4,65.6],[-2.7,64.3],[-2.7,55.9],[-2.6,44.4],[-0.9,-60.6]]},
"9 terrasse de gravier de l'orangerie (vu)": {"kind":"yard","line":[[-12.4,-60.6],[-9.4,-61.5],[-8.9,-81.4],[5.3,-81.4],[4.9,-60.6],[7.5,-60.6],[7.3,-57.3],[-12.2,-57.3]]},
"9 allée à gauche des parterres de l'orangerie (vu)": {"kind":"path","size":1.2,"line":[[-12.7,-80.4],[-12.5,-64.1],[-12.5,-48.6]]},
"9 allée à droite des parterres de l'orangerie (vu)": {"kind":"path","size":1.2,"line":[[8.6,-80.4],[8.2,-64.1],[7.7,-47.9]]},
"9 contre-allée derrière les arbres de gauche (vu)": {"kind":"path","size":0.5,"line":[[-8,-6.1],[-8,4.9],[-7.8,16.4],[-7.9,26],[-8.1,33.4],[-8.2,40]]},
"9 contre-allée derrière les arbres de droite (vu)": {"kind":"path","size":0.5,"line":[[1,-6.1],[0.5,15.5],[0.5,27.2],[0.6,34.6],[0.7,40.9]]},
"9 entrée de la maison gauche 1 (vu)": {"kind":"path","size":1.7,"line":[[-9.5,38.6],[-7.9,39.4]]},
"9 derrière la maison gauche 1 (vu)": {"kind":"path","size":1.9,"line":[[-9.8,27.5],[-7.8,27.7]]},
"9 entrée de la maison gauche 2 (vu)": {"kind":"path","size":2.4,"line":[[-9.1,16.4],[-7.7,16.7]]},
"9 derrière la maison gauche 2 (vu)": {"kind":"path","size":0.6,"line":[[-8.4,4.2],[-7.4,4.6]]},
"9 entrée de la maison gauche 3 (vu)": {"kind":"path","size":0.6,"line":[[-8.8,-5.3],[-7.7,-4.8]]},
"9 entrée de la maison droite 1 (vu)": {"kind":"path","size":2.2,"line":[[0.6,40.5],[2,40.5]]},
"9 derrière la maison droite 1 (vu)": {"kind":"path","size":2.9,"line":[[0.5,27.2],[2.9,28.2]]},
"9 entrée de la maison droite 2 (vu)": {"kind":"path","size":2.1,"line":[[0.5,15.8],[2.5,15.8]]},
"9 entrée de la maison droite 3 (vu)": {"kind":"path","size":0.6,"line":[[1.2,-6.1],[2.5,-6.1]]},
"9 de l'allée au rond-point (vu)": {"kind":"path","size":2.5,"line":[[-2.7,53.6],[-1.5,55.9],[-0.5,58],[0.4,59.6]]},
"9 du rond-point à la cour (vu)": {"kind":"path","size":0.7,"line":[[0.7,60],[0.8,62.7],[0.4,65.1],[-0.6,67]]},
"9 sentier de la forêt (vu)": {"kind":"path","size":1.4,"line":[[0.7,64.9],[2.7,64.8],[4.3,64.3],[7,63.1],[8.9,62],[10.8,60.6]]},
"9 du rond-point à la tour (supposé)": {"kind":"path","size":0.6,"line":[[4.7,52],[6.2,51.7],[8.5,49.3],[9.8,46.6],[10.5,43.7],[10.5,41.1],[10.1,39.8]]},
"9 route d'arrivée (vu)": {"kind":"path","size":2.5,"line":[[-21.7,71.3],[-20.8,70.6],[-19.6,69.8]]},
"9 route qui remonte dans la forêt à gauche (vu)": {"kind":"path","size":0.9,"line":[[-20.9,69.3],[-21.3,67.2],[-21.5,64.9]]},
"9 petite allée de pierre entre les deux parterres de gauche (vu)": {"kind":"path","size":0.8,"line":[[-16.3,74.4],[-15.4,72.9]]},
"9 petite allée derrière les parterres de gauche (vu)": {"kind":"path","size":0.4,"line":[[-20.5,73.7],[-19.4,74.4],[-17.2,73.9],[-16.3,74.4]]},
"9 petite allée devant le grand parterre (vu)": {"kind":"path","size":0.5,"line":[[-11.3,77.3],[-10.3,78.1],[-9,79.1]]},
"4 socle clair de la tour (vu)": {"kind":"yard","line":[[8.2,37.1],[9.5,35.5],[12.4,35.7],[12.9,37.5],[11.9,39.2],[10.1,41.1],[9,39.2]]},
"19 rond-point (supposé)": {"kind":"path","size":1.2,"line":[[0.5,57.7],[1.4,59.8],[3.2,59.6],[4.3,57.1],[4.7,52],[3.1,51.1],[1.4,52.7],[0.6,55.3],[0.5,57.7]]},
"19 massif de rocaille du rond-point (vu)": {"kind":"parterre","line":[[0.8,57.9],[1.8,59.1],[3.1,59.1],[3.9,57.7],[3.7,55.5],[2.6,54.8],[1.4,55.5]]},
"19 petit massif ovale derrière (vu)": {"kind":"parterre","line":[[2.3,53.1],[3,54.3],[3.7,54],[3.9,52.1],[3.2,51.4],[2.5,51.8]]},
"11 haie devant la maison droite 1 (vu)": {"kind":"hedge","size":0.7,"line":[[1.9,48.8],[6.5,48.8],[7,41.2],[7.1,35.1],[6.5,34.4]]},
"11 haie devant la maison droite 2 (vu)": {"kind":"hedge","size":0.7,"line":[[0.9,25.5],[4.7,25.5],[6.3,22.1],[7.1,10.1],[7.9,-11.5],[6.9,-14.8]]},
"11 haies entre la maison droite 1 et la contre-allée (vu)": {"kind":"hedge","size":0.8,"line":[[0.6,37.7],[2.1,37.7]]},
"11 haies entre la maison droite 2 et la contre-allée (vu)": {"kind":"hedge","size":0.6,"line":[[1.1,12.4],[2.7,12.4]]},
"11 devant la maison droite 3 (vu)": {"kind":"hedge","size":0.6,"line":[[0.8,1.6],[3.1,1.6]]},
"11 maison droite 3 (vu)": {"kind":"hedge","size":0.5,"line":[[1.7,-12],[2.8,-12]]},
"11 haie devant la maison gauche 2 (vu)": {"kind":"hedge","size":0.7,"line":[[-10.6,25.2],[-8,25.2]]},
"11 maison gauche 1 (vu)": {"kind":"hedge","size":0.7,"line":[[-9.3,37.1],[-8,37.1]]},
"11 maison gauche 2 (vu)": {"kind":"hedge","size":0.7,"line":[[-9.2,13.1],[-7.9,13.1]]},
"11 maison gauche 3 (vu)": {"kind":"hedge","size":0.6,"line":[[-8.7,-8.3],[-7.6,-8.3]]},
"11 maison gauche 1 2 (vu)": {"kind":"hedge","size":0.7,"line":[[-13.5,36.7],[-14.5,36.7],[-14.4,28.9],[-14.4,22.4],[-14.2,14.3],[-14.1,5.7],[-14,-3.6],[-13.8,-12.9],[-13.1,-12.9]]},
"11 longue haie en travers (vu)": {"kind":"hedge","size":0.6,"line":[[-14.7,-40.1],[-5.8,-40.1]]},
"11 longue haie en travers 2 (vu)": {"kind":"hedge","size":0.7,"line":[[1.8,-39.4],[8.8,-39.4]]},
"11 haie du fond (vu)": {"kind":"hedge","size":1,"line":[[-15.1,-83.5],[-7.9,-83.5]]},
"11 haie du fond 2 (vu)": {"kind":"hedge","size":0.9,"line":[[4.5,-85.7],[11.3,-84.6]]},
"12 parterre de gauche (vu)": {"kind":"parterre","line":[[-17.8,71.3],[-15.9,72.4],[-15.5,72.8],[-16.4,74.2],[-17.4,73.6]]},
"12 deuxième parterre de gauche (vu)": {"kind":"parterre","line":[[-16,74.4],[-15,73.1],[-13.9,73.7],[-14,75.2],[-15.4,75]]},
"12 bout de pelouse au bord de la route (vu)": {"kind":"parterre","line":[[-21.3,72.6],[-20.7,72.1],[-19.9,72.5],[-19.5,74],[-21,73.6]]},
"12 grand parterre de l'avant (vu)": {"kind":"parterre","line":[[-12.1,75.6],[-11.6,75],[-10.5,75.8],[-7.9,77.4],[-8.2,78],[-8.7,78.8],[-11.4,77.2]]},
"12 angle de pelouse à bordure de pierre (vu)": {"kind":"parterre","line":[[-7.6,78.3],[-7.2,77.7],[-6.5,78.2],[-7.3,79.4]]},
"12 parterre de droite (vu)": {"kind":"parterre","line":[[-5.2,77],[-4,75.2],[-2.8,76.2],[-3,77.4],[-4.3,78]]},
"12 second parterre de droite (vu)": {"kind":"parterre","line":[[-3.3,75.2],[-3.2,74.3],[-2,72.5],[-1.3,72.9],[-1.3,74.8],[-2.1,75.8]]},
"12 plate-bande derrière l'auberge (vu)": {"kind":"parterre","line":[[-2.8,62.2],[-1,62.9],[-0.1,64.3],[-0.7,65.3],[-2.8,63.9]]},
"12 broderie gauche de l'orangerie (vu)": {"kind":"parterre","line":[[-12,-58.1],[-3.8,-58.1],[-3.9,-46.4],[-12.1,-46.4]]},
"12 broderie droite de l'orangerie (vu)": {"kind":"parterre","line":[[-0.7,-58.1],[7.3,-58.1],[7.1,-46.4],[-0.9,-46.4]]},
"12 carré du grand if de gauche (vu)": {"kind":"parterre","line":[[-11.5,-79.3],[-9.3,-79.3],[-9.1,-62.3],[-11.7,-62.3]]},
"12 carré du grand if de droite (vu)": {"kind":"parterre","line":[[5.6,-79.3],[8,-79.3],[7.5,-62.3],[5,-62.3]]},
"10 arbres de l'allée (vu)": {"kind":"tree","spots":[[-6.1,44.7,3.3]]},
"10 arbres de l'allée (supposé)": {"kind":"tree","spots":[[-6,33.8,3.3],[-5.9,20.2,3.3],[-5.8,12.1,3.3],[-5.8,2.3,3.3],[-5.8,-4,3.3],[-5.6,-14.8,3.3]]},
"10 arbres de l'allée 2 (supposé)": {"kind":"tree","spots":[[-1.4,46.8,3.3],[-1.3,39.4,3.3],[-1.1,31.9,3.3],[-0.9,18.8,3.3],[-0.8,13.1,3.3],[-0.6,4.2,3.3],[-0.4,-4,3.3],[-0.1,-19.4,3.3]]},
"16 cônes de la cour et du rond-point (vu)": {"kind":"cypress","spots":[[-14.1,76.3,1.6],[-5.4,79.9,1.7],[-2,59.2,2.7],[-0.3,73.7,3.5],[4.5,62.5,3.7],[3.2,52.4,1.4]]},
"16 cônes des jardins des maisons (vu)": {"kind":"cypress","spots":[[-8.7,32.9,1.7],[1.4,33.4,1.9],[1.9,8.5,1.7],[-8.4,8.5,1.6],[-9.3,2.3,0.9],[7.5,46.6,0.9],[3,-2,0.7]]},
"16 deux grands ifs de l'orangerie (vu)": {"kind":"cypress","spots":[[-10.5,-64.1,5.8],[6.4,-64.1,5.7]]},
"16 deux ifs du fond (supposé)": {"kind":"cypress","spots":[[-15.1,-81.4,2.9],[11.5,-81.4,2.6]]},
"17 grands chênes dont le pied se voit (vu)": {"kind":"tree","spots":[[12,69.1,6.1],[0.1,62,4],[-16.4,0,5.5],[-19.2,68.1,3.7],[7.7,32.9,4.9],[10.5,55,3.7],[9.5,-23.1,4.6]]},
"17 gros chêne coupé par le bord gauche (vu)": {"kind":"tree","spots":[[-22.6,67,8.7]]},
"18 arbres moyens du premier plan et de la lisière droite (vu)": {"kind":"tree","spots":[[-17.4,77.2,2.4],[1.3,67.5,2.1],[8.7,63.9,2],[-11.9,81,2],[6.1,60,3.1]]},
"18 masses du premier plan (supposé)": {"kind":"bush","spots":[[-15.4,80.8,2],[-17.4,81.6,2.3],[-8.1,81.5,1.5],[-13.1,81.6,2],[2.6,68.3,1.8],[5.6,74.8,3.1],[3.2,74.1,1.9],[-3.3,82.2,1.3],[0.6,82.2,2.3],[5.4,82.2,2.4],[8.6,72.3,1.4]]},
"14 tables de terrasse (vu)": {"kind":"table","size":0.75,"spots":[[-16.3,70.4,0.75],[-14.7,71.5,0.75],[-13.1,72.5,0.75],[-9.9,74.4,0.75],[-8.3,75.3,0.75],[-6.2,75,0.75],[-5,73.7,0.75],[-3.8,72.5,0.75]]},
"15 pots de terre cuite à boule de buis (vu)": {"kind":"pot","spots":[[-17.3,70,0.6],[-12.7,72.9,0.6],[-10.9,73.9,0.7],[-7.6,75.9,0.7],[-6.6,75.8,0.6],[-5.4,74.4,0.6],[-4.2,72.9,0.6],[-3,71.4,0.6],[-1.3,65.3,0.7],[-16,73.2,0.6]]},
"15 petits pots sombres au pied des piles (vu)": {"kind":"pot","spots":[[-15.6,71,0.4],[-14.2,72,0.2],[-9.3,75,0.4]]},
"15 orangers en boule sur tige (vu)": {"kind":"pot","spots":[[-6.6,-65.9,2.3],[-3.7,-65.9,2.3],[-0.4,-65.9,2.3],[2.7,-65.9,2.3]]},
"20 muret à chaperon plat (vu)": {"kind":"wall","size":0.6,"line":[[2,72.4],[0.8,74.4],[-0.2,75.5],[-1.5,77.1],[-2.8,78.4],[-3,78.7]]},
"20 suite du muret à gauche du portail (vu)": {"kind":"wall","size":0.5,"line":[[-4,79.5],[-4.7,80.3],[-5.5,81.5],[-6.3,82.2]]},
"20 retour du muret vers la cour (vu)": {"kind":"wall","size":0.6,"line":[[2,72.4],[1,71.4],[0.4,70.8]]},
"21 deux piliers à boule (supposé)": {"kind":"gatePillar","spots":[[-4,79.5,1.2],[-3.1,78.7,1.2]]},
"23 rochers (vu)": {"kind":"rock","up":-0.4,"spots":[[8.4,74,1],[8.4,59,1]]},
"24 jarre sombre (vu)": {"kind":"jar","spots":[[-0.3,63.7,0.5]]},
"6 pavillon suspendu 1 (supposé)": {"kind":"pavilion","up":5.1,"spots":[[-21.4,61.5,1.9]]},
"6 pavillon suspendu 2 (supposé)": {"kind":"pavilion","up":10.3,"spots":[[-13.8,50.5,2]]},
"6 pavillon suspendu 3 (supposé)": {"kind":"pavilion","up":11,"spots":[[6,37,2]]},
"6 pavillon suspendu 4 (supposé)": {"kind":"pavilion","up":7.4,"spots":[[14.2,57.9,2]]},
"36 balises de l'allée (vu)": {"kind":"lamp","size":1,"spots":[[-4,-36.8,1],[-4.2,-26.5,1],[-4.3,-17.8,1],[-4.4,-9.2,1],[-4.5,-1.5,1],[-4.5,12.4,1],[-4.6,25.5,1],[-5.1,42,1]]},
"36 balises de l'allée 2 (vu)": {"kind":"lamp","size":1,"spots":[[-1.6,-35.5,1],[-1.7,-26.5,1],[-1.8,-17.3,1],[-2.2,-1.1,1],[-2.5,12.7,1],[-2.8,26,1],[-2.7,40.7,1],[-2.7,47.3,1]]},
"37 balises des jardins (vu)": {"kind":"lamp","size":1,"spots":[[-8,27.2,1],[-7.4,27.5,1],[-5.6,42.1,1],[-15.9,0.4,1],[-15.8,17.6,1],[-15.7,21,1],[-15.8,31,1],[8.9,-11.5,1],[8.3,-5.7,1],[8.5,-3.6,1],[8.1,8.5,1],[1.3,2.3,1],[9,40.9,1],[5.1,63.4,1],[1.7,66.5,1],[0.1,58.4,1],[-0.1,59.9,1],[2.4,65.8,1],[8.7,58.6,1],[-20.9,71.5,1],[-20.8,71,1],[-16,74.2,1],[-21.8,65.4,1]]},
"38 flammes plus vives (vu)": {"kind":"lamp","size":2,"spots":[[-2.9,78.5,2],[-7.1,79.6,2],[1.3,69.8,2],[2.3,70.4,2],[-2.4,62.9,2]]},
"39 pieds d'arbres et rocher éclairés (vu)": {"kind":"lamp","size":1.5,"spots":[[15.7,34,1.5],[10.6,55.5,1.5],[-16.4,-1.1,1.5],[8.2,34.6,1.5]]}
}
```

## Ce qui jure, sans être un manque

| | Constat, avant toute 3D | Correction |
|---|---|---|
| Cadrage | La photo est prise de haut, plus que celles de Valensole et de Lyon | Cadrage mesuré, « Le plan » : 11° de plongée, à recadrer au centre ; vérifier aussi à la hauteur de l'abeille, où les parterres disparaissent |
| Couleurs | `dressing.ts` porte celles de Valensole : volets lavande, porte bleue, tuile, pierre sèche | Palette dans `Style`, déjà demandée par le skill : pierre `#E1CEB0`, zinc `#657482`, volets `#344F69`, vert `#4E603E`, lumière `#E4A954` |
| Régularité | Le skill demande des groupes irréguliers ; ici, tout est aligné et taillé | Suivre la photo dans l'axe et les jardins, l'irrégularité seulement en lisière |
| Budget | Treize bâtiments, pavillons compris, font environ 43 000 triangles, au milieu d'un bois | Mesurer le lieu avant d'habiller ; six maisons identiques peuvent partager un même modèle, et la vue du sol n'en montre que deux ou trois |

## Plus tard, par Meshy

Trente crédits par pièce, d'après `SKILL.md`, sans compter l'image à générer.

| N° | Élément | Image à fournir ou à générer | Crédits estimés | Autres villages qui s'en serviraient |
|---|---|---|---|---|
| 14 | Table de terrasse et ses chaises | une table seule | 30 | à voir : tous ceux qui ont une auberge |
| 17 | Grand chêne | un arbre seul | 30 | à voir |

## Ce qui n'est pas vérifié

- La fluidité sur un vrai téléphone : seuls les triangles et les appels sont comptés.
- Le passage en vol en continu : le village n'a été vu que sur des images fixes, dont une de jour et une de nuit à la hauteur de la voie (km 52,82).
- La pluie, le brouillard, l'aube et le crépuscule ; seuls le soleil de 8 h et de 10 h, la nuit et la neige au sol ont été regardés. Le passage des vrais arbres d'une couleur à l'autre n'a pas été vu en automne, de jour.
- Les places du premier sondage n'ont été regardées ni sur une photo aérienne, ni dans le moteur ; les arbres comptés sont ceux des carreaux, pas ceux que le moteur plante dans les bois.
- La distance des pavillons et des maisons, la hauteur des masses du premier plan (pieds cachés).

## Les tours

| Tour | Manques d'effet fort | Faits | Triangles et appels de dessin |
|---|---|---|---|
| 1, 2026-12-29 | 1 à 13 absents | lieu déplacé, terrain, treize bâtiments, cour et allées | non compté |
| 2 | forêt trop claire, pavillons cachés | `grove`, hauteurs des pavillons, haies et parterres | non compté |
| 3 | tour et auberge trop grandes | échelles recalées au pixel, tables, pots, parapet, portail | 491 000 : trop |
| 4 et 5 | nuit sans vitres ni lampes | vitres, baies, balises, ampoules ; les bois ne portent plus d'ombre | 442 257 et 123 |
| 6 | avant droit vide, sable trop clair | buissons, rocaille, teintes | 434 503 et 123 |
| 7 | vu de la voie, une plaque brune nue autour du bois | sous-bois au plus près des arbres, vrais bois jusqu'au bord, pavillon recuit | 427 745 et 123 |
| 8 | verts tous pareils, buissons en brosse | deux verts mêlés par arbre, jeunes chênes, gravier plus gris, lampes des maisons et de la tour resserrées | 440 855 et 129 |
| 9 et 10, après la lumière commune des villages | murs trop clairs et plats, nuit trop dorée puis trop blanche | cinq modèles recuits avec leur ombre, pierre de taille sans moellons (`rubble: 0`), teintes et lampes recalées, un peu de bleu dans les verts | 439 784 et 129 ; vue tournée : 465 965, trop |
| 11 | budget dépassé quand le joueur tourne la vue | bois du village resserré sur le champ de la photo, vrais bois plus clairsemés, moins de feuilles par chêne | 432 375 et 129 ; vue tournée : 438 852 et 129 |
| 12, comparateur | nuit : murs presque blancs, forêt verte ; jour : murs à l'ombre trop clairs, toits gris | lumière propre au village (`light` de la fiche de style), teinte à part pour le zinc (`metal`), assises de pierre (`ashlar`) | non compté |
| 13 | feuillage en brosse, terre claire et dents de scie vues de la voie | rameaux dressés (`bough`), sous-bois à bord fondu, sol de bois sur tout le terrain, lisière aux verts du vrai bois | 418 748 et 118, compte rapide |
| 14 | parterres vides, lampes trop jaunes | bande de fleurs, boules de buis, appliques, lampes orange | non compté |
| 15 | chênes trop bruns, forêt de nuit trop claire, orangerie sombre | verts, lune et teinte recalés | 418 729 et 129 ; vue tournée : 436 945 et 128 |
| 16 | face droite de la tour sombre ; deux verts différents vus de la voie | une lampe contre le fût ; les vrais arbres et l'herbe prennent les couleurs du village jusqu'à 150 m, puis de moins en moins jusqu'à 520 m (`woods`) | non compté |
| 17 | vrais arbres lie-de-vin la nuit, plaques de terre orange | teinte prise avant la saison, terre seulement assombrie ; la lisière du tour 13 est retirée | 417 123 et 129 ; vue tournée : 437 288 et 128 |
| 18, après la fusion des autres villages | aucun nouveau : bâtiments, forêt et nuit inchangés ; le rocher prend la nouvelle matière de roche | images du suivi refaites | 417 043 et 129 ; vue tournée : 437 208 et 129 |
| 19, vol libre | 471 366 triangles au pire autour du village, hors de la voie | vrais bois proches coupés en groupes de 60 arbres au plus, à moins de 260 m (`crowd`, `crowdWithin`) ; aucun arbre retiré ni déplacé | 398 404 et 136 ; vue tournée : 433 369 et 145 ; vol libre : 442 803 et 142 |

Budget du dernier tour : `countLine` du km 50 au km 56, tous les 50 m, sur les cinq écrans : 398 404 triangles au plus (km 52,2), 136 appels au plus (km 52,55), aucun lieu au-dessus. Vue tournée autour d'elle, du km 52,3 au km 53,6, tous les 25 m : 433 369 (km 53,25) et 145 au plus (km 52,95).
La marge la plus faible est de 7 200 triangles, en vol libre, et de 5 appels, vue tournée sur la voie : ce qui s'ajoute ici doit prendre la place d'autre chose.

**En vol libre, le village tient dans le budget** (OshOEz, 2026-12-29 : « On va faire du vol libre dans tous les villages »). Grille de `outils/budget-villages.mjs`, limitée à ce village : tous les 10 m jusqu'à 470 m, à 3 et 8 m au-dessus de ce qui se dresse, tous les 5°, aux trois zooms, sur ordinateur :
442 803 triangles au plus, à 406 m au sud-ouest, et 142 appels au plus, à 280 m à l'ouest ; aucune vue au-dessus. Avant, tous les 20 m : 471 366 et 122. À la pire vue, deux groupes de 61 et 78 vrais arbres étaient détaillés en entier dès que l'un d'eux était proche.
`land.crowd` 60 les coupe en quatre, et `land.crowdWithin` 260 ne le fait qu'à moins de 260 m du village : sur les 600 m habituels, les appels montaient à 155. Aucun arbre n'est retiré ni déplacé. Au cadrage de la photo, 0,77 % des pixels changent de jour et 0,49 % de nuit (plus de 25 sur 255, pollen et vent compris) : aucune différence à l'œil.

### Photo, avant, après

Couleurs moyennes par zone, avant le tour 12 et après le tour 17 ; le jour, avant à 10 h, après à 8 h.

| Zone | Nuit : photo, avant, après | Jour : photo, avant, après |
|---|---|---|
| Auberge, étage à droite | `#b68264`, `#a48982`, `#c07744` | `#f8dfbb`, `#f8cfa4`, `#f8cc9f` |
| Auberge, piles des arches ; étage à gauche, à l'ombre | `#c17732`, `#bb9899`, `#cb7c51` | `#b59c7f`, `#f2c697`, `#c8a88c` |
| Mur de la première maison de droite | `#614c45`, `#c49a8e`, `#6b4f37` | `#928165`, `#e8c7a1`, `#9e8b7a` |
| Toit de la première maison de gauche | `#24365d`, `#696582`, `#484659` | `#7e818b`, `#baaa99`, `#888893` |
| Tour, face droite | `#c7916e`, `#a08378`, `#db854a` | `#ebd2af`, `#f1ca9b`, `#ddba93` |
| Lanternon | `#d09865`, `#f6b580`, `#fabc88` | `#b19c81`, `#b99b78`, `#9a8672` |
| Forêt, à gauche | `#141e21`, `#161d09`, `#0e212b` | `#504f28`, `#464b22`, `#5a5920` |
| Forêt, au fond | `#0e1c29`, `#1a200c`, `#0d202c` | `#626038`, `#515739`, `#525836` |

Vu de la voie, bois du village puis vrais arbres proches : `#5b5e2b` et `#626323` le jour (les vrais étaient `#6a894d`), `#0d202b` et `#0d1f2a` la nuit (`#11080d`).

### Essayé, puis retiré

- **Une lisière aux verts du vrai bois** (genre `fringe`, tour 13) : une fois les vrais arbres teints, elle était la seule bande trop verte. Un bois ordinaire la remplace.
- **Teindre l'herbe et la terre du même facteur** (tour 17) : les plaques de terre nue viraient à l'orange. La terre est assombrie sans changer de teinte.
- **Teindre après la saison** (tour 16) : en automne et la nuit, les vrais arbres restaient lie-de-vin à côté de chênes verts.
- **Deux lampes à 3 m de la tour** (tour 12) : presque sans effet, et refusées par le test des lampes.

### Ce qui reste, comparé à la photo

- **Moyen, la nuit** : le mur du lanternon est trop clair, `#fabc88` pour `#d09865` ; le sous-bois reste brun rouge là où la photo est vert sombre ; pas de lune dans le cadre, le ciel est commun.
- **Moyen, le jour** : le sous-bois est lisse, sans touffes ni ombres ; les murs de l'orangerie sont un peu sombres et gris ; les troncs et les branches des grands chênes ne se voient guère.
- **Moyen, vu de la voie** : les vrais arbres gardent leurs grosses facettes à côté des rameaux du village. Leur couleur ne s'en distingue plus, leur forme si ; aucune photo ne montre cet endroit.
- **Faible** : des plaques de terre grise dans l'herbe des vrais bois, de jour ; un pan sombre et droit derrière le bois, vu de loin : la canopée lointaine du moteur ; le socle de la tour est trop clair la nuit.
- **Moyen, en vol libre** : derrière le village et d'en haut, on voit mieux les grosses facettes des vrais arbres, le pan sombre et droit de la canopée lointaine, et des cœurs sombres sous le feuillage des chênes les plus proches. Rien n'est ouvert, troué ou flottant, hors les quatre pavillons, suspendus comme sur la photo.
- **L'automne et l'hiver** : autour du village, les vrais arbres gardent leurs feuilles, comme ses chênes, jusqu'à 150 m, puis rejoignent la saison ; choix de l'agent, à revoir si les villages prennent un jour les saisons.
