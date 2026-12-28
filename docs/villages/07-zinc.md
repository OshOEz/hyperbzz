# Les Pavillons de Zinc (07-zinc) : fiche d'habillage

Ce que montre la photo, ce que montre le jeu, et le sort de chaque écart. Tenue par le skill `creer-village`. Étapes 1 et 3 faites, plan de l'Architecte fait le 2026-12-29 ; rien n'est posé dans le jeu, et tous les sorts sont des choix de l'agent.

- **Ligne et lieu** : `chartres-paris`, clairière à ouvrir dans la forêt de l'étang de la Tour (620 015 ; 6 843 705), km 53,6, voie à 98 m, façade 180° ; **choix de l'agent**, d'après [lieux.md](lieux.md). Aucune gare sur cette ligne : une halte est à concevoir
- **Bâtiments** (pièce, modèle, crédits) : Auberge à arcades, Tour de l'Allée, Maison à mansarde (six fois), Pavillon d'orangerie. `village-zinc-{auberge,tour,maison,orangerie}.glb`, faits et vus sur leurs quatre côtés (6,3 m, 15 m, 5 m et 3,8 m de haut ; auberge de 12,1 × 6,6 m). 132 crédits, dont 12 pour l'image de l'auberge, refaite depuis la photo
- **Dernière comparaison** : aucune

## Les pièces

Ouvertes une par une, de jour et de nuit. **La marge au bord de l'image ne suffit pas** : elle vaut 121 px ou plus partout, parce que des dessins coupés ont été recentrés sur le fond gris.
La colonne « Bord droit » donne la part du côté de la silhouette qui suit une ligne parfaitement droite, à 3 px près : c'est elle qui trahit une coupe.

| Pièce | Fichier | Bord droit | Coupée | À refaire | Crédits de 3D |
|---|---|---|---|---|---|
| 01 Auberge à arcades | `pieces/jour/01-auberge-jour.png` | à droite, 34 % de la hauteur (nuit : 59 %) | **oui** : toit, corniche et chaîne d'angle tranchés net | **oui** | 30 |
| 02 Tour de l'Allée | `pieces/jour/02-tour-jour.png` | en bas, 46 % de la largeur (nuit : 52 %) | **oui, un peu** : l'angle avant du pied et le seuil de la porte, environ 3 % de la hauteur | **oui**, dans le même lot | 30 |
| 03 Maison à mansarde | `pieces/jour/03-maison-jour.png` | aucun (4 % au plus) | non | non | 30 |
| 04 Pavillon d'orangerie | `pieces/jour/04-module-local-jour.png` | aucun (3 % au plus) | non | non | 30 |
| **Total** | | | **deux** | **deux images** ; prix à lire dans `get_balance` | **120** |

- Les images de nuit ont les mêmes coupes : elles ne peuvent pas servir de secours. Pour la 3D, prendre les images de jour.
- **Refaire l'auberge en suivant la photo**, pas seulement son bord : la pièce a trois arches fermées par des portes et quatre fenêtres ; la photo a six arches ouvertes en façade et trois sur le côté, avec une galerie où l'on s'assoit.
- La maison a un pignon droit et ses lucarnes sur le long pan ; sur la photo, le toit descend aussi sur le petit côté, avec une lucarne au-dessus de deux fenêtres. Écart accepté à l'étape 1, **plus maintenant** : c'est la face que montre la photo, six fois (« Les pièces qui ne ressemblent pas »).
- Le pavillon est ouvert, à deux arches en façade ; l'orangerie de la photo a trois baies vitrées et un corps plus long (n° 5).
- Chaque pièce n'est vue que de trois quarts : Meshy inventera l'arrière.

## Le lieu

**Retenu, choix de l'agent : la forêt de l'étang de la Tour**, (620 015 ; 6 843 705) en Lambert-93, km 53,6 de `chartres-paris`, façade au sud (180°). Mesuré dans [lieux.md](lieux.md) : bois sur 100 % des 45 m et 98 % du champ de la photo, dénivelé de
0,9 m dans 45 m, versants boisés de 45 m derrière, aucun bâtiment à moins de 373 m. La photo gagne sur le vrai terrain : la clairière et l'allée s'ouvrent dans le bois. À y vérifier : le plan demande un sol plat de 160 m du sud au nord sur 40 m de large,
plus 40 m de vue dégagée au sud, au-delà des 45 m mesurés ; et l'eau est à 112 m.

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
- **Erreur** : repères 4,9 px ; contrôles 9,2 px, médiane 7,2. Un seul point dépasse 15 px : le bord droit du toit de la tour (20,7).
- **Objectif de la photo, pas celui du jeu** : le relevé porte `"fov": 20`, contre la consigne (choix de l'Architecte). Par l'objectif du jeu (41,8°), aucune solution ne tient : repères à 11,5 px, orangerie de 43 m de large, posée à 320 m de l'auberge.
  La photo est une vue au téléobjectif : ses murs restent verticaux et ses maisons du fond rapetissent peu.
- **Cadrage de la photo** (`--place`) : `-4.1,119.8,16.1,-2,11.2`. Un objectif plus long ne change pas la perspective, seulement ce que l'image garde : la vue du jeu prise là contient la photo **en son centre**, sur 46 % de la largeur. Pour comparer,
  recadrer ce centre : 591 × 332 px dans une capture `bureau` de 1 280 × 800 ; une capture trois fois plus fine serait lisible.
- **Horizon** : lu à −40 px, au-dessus de l'image, par la fuite de l'allée et des haies ; retrouvé à −55. S'il était à −22 ou à −89, la longueur entre l'auberge et l'orangerie irait de 149 à 120 m : la profondeur vaut à 12 % près, les places de gauche à
  droite à 0,6 m près.

| Bâtiment | Place [droite, devant] | Angle | Taille du modèle | Taille sur la photo | Hauteur à donner | Écart retenu, et pourquoi |
|---|---|---|---|---|---|---|
| Auberge | [−9,9 ; 66,4] | −33° | 12,1 × 6,3 × 6,6 | 12,3 × 6,1 × 7,2 | 6,4 (`scale` 1,02) | ressemble : mêmes arches, balcons, lucarnes et souches. Sa façade +Z est la longue face, à gauche sur la photo |
| Tour | [10,7 ; 35,6] | 40° | 4,2 × 15 × 5,8 | 3,3 × 12,9 × 4,1 | 11,8 (`scale` 0,79) | la plateforme avance à droite, comme sur la photo ; la porte et les six fentes tombent alors à droite, elles sont à gauche sur la photo |
| Maison gauche 1 | [−10,7 ; 38,4] | 89° | 4,8 × 5 × 3,6 | 5,7 × 4,2 × 3,3 | 4,8 (`scale` 0,97) | pied caché : distance peu sûre |
| Maison gauche 2 | [−10,4 ; 17,8] | 88° | 4,8 × 5 × 3,6 | 5,2 × 4,2 × 3,2 | 4,7 (`scale` 0,93) | pied caché : distance peu sûre |
| Maison gauche 3 | [−10 ; −1,7] | 87° | 4,8 × 5 × 3,6 | 4,6 × 4,1 × 3,1 | 4,4 (`scale` 0,88) | pied caché : distance peu sûre |
| Maison droite 1 | [3,4 ; 39,8] | −91° | 4,8 × 5 × 3,6 | 6,3 × 4,3 × 3,2 | 5 (`scale` 1) | pied caché : distance peu sûre |
| Maison droite 2 | [3,8 ; 17,1] | −90° | 4,8 × 5 × 3,6 | 5,8 × 4,3 × 3,2 | 4,9 (`scale` 0,98) | pied caché : distance peu sûre |
| Maison droite 3 | [3,9 ; −3,6] | −89° | 4,8 × 5 × 3,6 | 4,6 × 4 × 3,1 | 4,4 (`scale` 0,88) | pied caché : distance peu sûre |
| Orangerie | [−1,6 ; −66,4] | −6° | 5,6 × 3,8 × 3,4 | 11,5 × 6,3 × 6,4 | 6,9 (`scale` 1,82) | un quart plus large que le modèle à hauteur égale : `scale` [2,05 ; 1,66 ; 1,88] si le modèle reste |

Tailles : largeur × hauteur × profondeur, en mètres. Les six maisons ont la même taille sur la photo à 6 % près : leur donner la même, `scale` 0,94. D'une maison à la suivante : 19,5 à 23 m ; d'une file à l'autre : 14 m.

**Le relief.** Aucun niveau différent ne se lit : ni terrasse, ni marche, ni mur de soutènement entre l'auberge et l'orangerie ; toutes les pièces sont à `up` 0. À droite de l'orangerie, des raies claires pourraient être des marches ou des ombres. Les quatre
pavillons sont en l'air, avec leur `up`. Derrière l'orangerie, la forêt monte jusqu'au haut de l'image : le vrai versant du lieu le donne peut-être, à regarder.

### Les pièces qui ne ressemblent pas

| Pièce | Sur la photo | Sur le modèle | Ce qu'il faudrait refaire |
|---|---|---|---|
| **Maison** (six fois) : ne ressemble pas | petit côté tourné vers nous : deux fenêtres à volets bleus, puis un grand triangle de zinc avec une lucarne à volets ; deux lucarnes sur chacun des deux longs pans ; souche sur le faîte, près de nous | petit côté : une fenêtre et un pignon de pierre nue ; deux lucarnes et la porte sur un seul long pan, l'autre nu ; souche au bout | **à refaire en premier** : image depuis la photo recadrée sur la maison droite 1, puis 3D, 42 crédits. Longueur 1,7 fois la largeur en moyenne (le modèle : 1,35) |
| **Orangerie** : ne ressemble pas | trois baies cintrées vitrées à menuiseries bleues, soubassement bleu, corps plein ; toit à quatre pans avec un faîte de 40 % de la longueur et trois épis | deux arches ouvertes, un côté ouvert, toit en pointe | **à refaire** : 42 crédits. Le vitrage en code (n° 5) sur deux arches laisserait un mauvais compte de baies |
| **Pavillon suspendu** : aucun modèle | plateau à huit côtés, garde-corps, lanternon bas et large, dessous en gradins qui finit en pointe ; celui du fond à droite a une avancée | le haut de la tour est carré, avancé d'un côté, sur un fût | une pièce à lui, 42 crédits (image et 3D), quatre fois |
| Tour : ressemble | porte et six fentes sur la face gauche, quatre petites fenêtres sur la face droite, sous l'avancée | les mêmes faces, mais l'avancée est du côté de la porte | rien : la silhouette compte plus que la porte |
| Auberge : ressemble | | zinc plus sombre et plus bleu | rien |

**Ce qui ne passe pas**

| Constat | Arrangement proposé |
|---|---|
| Les bâtiments vont à 72,8 m du centre, l'habillage à 82 ; `RADIUS` (`build/decor.ts`) vaut 23 et 45 m | Élargir ces deux limites pour ce village (75 et 85 m), ou les mesurer autour de l'allée plutôt que d'un point. `shrink` à 0,62 ferait tenir 45 m, mais avec des portes de 1 m : à écarter |
| Un village tient sur un seul carreau, et `land` met tout au même niveau | Vérifier que 160 m tiennent sans couper un bord de carreau autour de (620 015 ; 6 843 705) ; le niveau unique convient ici |
| 133 m de long pour 14 m entre les files : vue du sol, l'allée est un couloir de 2,5 m de large et 100 m de long, et les choses au sol sont étirées en profondeur (carrés de l'orangerie de 2,3 × 16 m, traverses de 2 m contre 0,5 m pour les contre-allées) | Garder les places, qui font la photo. Ramener la largeur des traverses à 0,6 m. **Variante plus courte, essayée** : un sol qui monte de 6° vers le fond, vu par un objectif de 30°, donne 77 m au lieu de 133, orangerie à 8 m au-dessus de la cour, repères à 7,1 px (moins juste) ; `land` ne sait pas encore faire une pente |
| Portes, une fois à l'échelle : maison 1,3 à 1,5 m, tour 1,3 m ; il faut 1,6 à 1,9 | Maison refaite : demander une porte de 1,75 m pour une façade de 3,2 m. Tour : la laisser, sa porte est petite sur la photo aussi (1,25 m) |
| Baies de l'orangerie : 3,2 m de haut sur la photo | Normal pour une orangerie : garder |
| Les six maisons : pieds cachés, distance et taille liées | Garder l'alignement et le pas régulier de 20 m ; le contrôle de la vue tranchera |
| Souche de la maison : du mauvais côté pour la file de gauche (le modèle est en miroir) | Dans la pièce refaite, mettre la souche au milieu du faîte, ou la séparer avec `--cut` |
| Appareil photo à 16 m de haut, 53 m devant l'auberge, au milieu de la vraie forêt | Dégager les vrais arbres de toute la vue, de l'appareil au village ; les remplacer par les masses basses du n° 18 |
| Arbres de la photo : 3 à 6 m, le plus gros à 8 m ; la tour en a 11,8 | Les vrais bois plus hauts que la tour l'effaceraient : dans la vue, abaisser les couronnes autour du village à 6 m environ, 8 m au plus |
| La cour, seule place vide, est devant l'auberge et sous l'appareil | L'engin et sa table : à droite de l'auberge, vers [−1 ; 64], hors des arches ; la voie dans le bois, hors du champ |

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
| Mur des maisons | `#c2a682`, `#ad8c63`, `#cdb494` | pierre de taille lisse, chaînes d'angle peu marquées | pierre plus blanche |
| Pignon des maisons | `#bdb3ac`, `#a9a29e`, `#c8bfb7` | zinc clair à joints verticaux, lucarne de pierre à fronton | pierre nue : la pièce est à refaire |
| Toit des maisons, pan à l'ombre | `#505a6a`, `#31353f`, `#7c8799` | petites ardoises ou zinc à rangs serrés | joints debout, gris uni |
| Volets des maisons | `#505d6a`, `#3a4957`, `#596674` | planches peintes, bleu gris | bleu nuit, plus sombre |
| Mur de la tour, à l'ombre ; au soleil | `#b89e81`, `#ac8f6f`, `#c2aa8d` ; `#fae2c2`, `#f1d4af`, `#fdedd2` | pierre de taille, pilastres plats aux angles, socle plus large de 2 m de haut | pareil |
| Mur de l'orangerie | `#bfa88c`, `#ae9375`, `#ccb89e` | pierre de taille, quatre pilastres | pierre plus rose |
| Toit de l'orangerie | `#9ca3b2`, `#7b8394`, `#b8bcc6` | zinc clair à joints debout | plus sombre |
| Menuiseries de l'orangerie | `#3a424a`, `#2c363c`, `#3e474d` | bas plein bleu gris, petits bois au-dessus, imposte en éventail | aucune : arches vides |
| Haies, face ; dessus au soleil | `#232a0f`, `#101506`, `#9b9143` ; `#7e7a1d`, `#646113`, `#9f9832` | feuilles serrées, faces droites, arêtes nettes, 0,5 à 0,7 m de haut | sans objet |
| Pelouse des parterres | `#998321`, `#836e19`, `#ac962b` | herbe rase jaune-vert, bordée de buis | sans objet |
| Arbres de l'allée | `#444418`, `#0d1105`, `#aaa141` | boules de feuilles, dessus jaune-vert, dessous presque noir, tronc court | sans objet |
| Grands chênes | `#3e4228`, `#12140c`, `#a29952` | paquets de feuilles au bout de grosses branches visibles | sans objet |
| Cyprès | `#1f220a`, `#050702`, `#65611a` | fuseau plein, bords un peu ébouriffés | sans objet |
| Muret, chaperon ; parement | `#e2c5a6`, `#a4855b`, `#faead1` ; `#e4c391`, `#bf9752`, `#f6e0b6` | dalles plates claires, puis moellons irréguliers de 0,1 à 0,2 m | sans objet |
| Pots | `#8b5a35`, `#6c4527`, `#b97c48` | terre cuite, bord épais | sans objet |
| Sous-bois | `#393a20`, `#171c0e`, `#bca354` | herbe rase et sèche, pierres blanches éparses | sans objet |

## Les éléments

La photo gagne sur le vrai terrain (OshOEz, 2026-12-28) : aucune ligne n'attend plus le choix du lieu. Tailles mesurées par l'Architecte. `Genre` : une forme de `build/dressing.ts`. « Dans le jeu » vaut « absent » partout où rien n'est dit : il n'y a aucun village sur cette ligne.

### De jour

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Auberge à arcades : pierre blonde, toit à la Mansart en zinc, neuf lucarnes visibles, balcons de fer, quatre souches de cheminée | avant gauche | jour | absent | fort | réutiliser | pièce 01 refaite : balcons, lucarnes, mitres et chaînes d'angle sont dans la pièce | non | à faire |
| 2 | Galerie ouverte sous les arcades, portes bleues au fond | rez-de-chaussée de l'auberge, deux côtés | jour | absent | fort | réutiliser | déjà dans le modèle : arches ouvertes, portes bleues au fond | non | à faire |
| 3 | Six maisons à mansarde, trois de chaque côté de l'allée, tournées pareil, volets bleus, mitres de terre cuite | centre, en deux rangs | jour | absent | fort | réutiliser | la pièce 03 ne ressemble pas au côté que montre la photo : à refaire (42 crédits, « Les pièces qui ne ressemblent pas »), puis six fois à la même taille. En attendant, pièce 03 à 0,94 | oui | à faire |
| 4 | Tour carrée très élancée, plateforme en encorbellement à garde-corps de fer, lanternon à toit de zinc et flèche | droite, dans les arbres | jour | absent | fort | réutiliser | pièce 02, 11,8 m, l'avancée vers l'avant droit. Petit socle clair : genre `yard` | non | à faire |
| 5 | Orangerie au bout de l'axe : trois grandes baies cintrées vitrées à menuiseries bleues, long toit de zinc | fond, au centre | jour | absent | fort | code | pièce à refaire (42 crédits) : trois baies au lieu de deux, toit à faîte. En attendant, pièce 04 étirée et un genre `glazing` : vitrage cintré à petits bois en `rod` dans chaque arche | oui | à faire |
| 6 | Quatre pavillons suspendus en l'air : plateau rond, garde-corps, petit toit de zinc, dessous en cône | deux à gauche, deux à droite, au-dessus des arbres | jour | absent | fort | code | flottants, comme sur la photo (choix de l'agent). Un modèle à eux est à faire (42 crédits) ; en attendant, genre `pavilion` : plateau à huit côtés de 2,4 m, garde-corps en `rod`, toit et dessous en cône | oui | à faire |
| 7 | Cour de gravier clair autour de l'auberge | avant | jour | absent | fort | réutiliser | genre `yard`, bords nets | non | à faire |
| 8 | Grande allée droite et claire, de l'auberge à l'orangerie | centre | jour | absent | fort | réutiliser | genre `yard` tout en longueur, 100 m sur 2,3 à 2,8 m ; `path` y creuserait des ornières | non | à faire |
| 9 | Allées secondaires : entre les parterres, devant les maisons, vers la tour, sentiers de forêt | partout | jour | absent | moyen | réutiliser | genre `path`, 0,4 à 2,4 m selon le plan, sans ornières | non | à faire |
| 10 | Double rang d'arbres taillés en boule, sept cimes vues à gauche, huit à droite | bords de l'allée | jour | absent | fort | réutiliser | l'`orchard` de `dressing.ts` avec un vert franc : la même couleur que demande la fiche de Lyon (n° 26) ; 3,2 m, un tous les 6 à 7 m d'après les ombres, donc une quinzaine par côté | non | à faire |
| 11 | Hautes haies taillées au carré, autour des jardins des maisons et de l'orangerie | centre et fond | jour | absent | fort | code | genre `hedge` : un volume de feuilles à dessus plat le long d'une ligne, `size` pour la hauteur, 0,5 à 0,7 m, 1 m au fond | non | à faire |
| 12 | Parterres à la française : bordures de buis basses, gazon, fleurs blanches et gris-vert | devant l'auberge, devant l'orangerie | jour | absent | fort | code | `hedge` à 0,25 m en contours fermés, `tuft` clairs dedans ; `bed` planterait de la lavande | oui | à faire |
| 13 | Forêt de grands chênes serrés, tout autour | tout le pourtour | jour | partiel : les vrais bois de l'IGN, sur 98 % du champ | fort | réutiliser | la vraie forêt du lieu, ouverte par `land` au village, à l'allée et à la vue ; une couronne d'`orchard` de 4 à 6 m en lisière, pour que la tour dépasse | non | à faire |
| 14 | Tables rondes de terrasse et leurs chaises : huit lisibles, une sous chaque arche sauf la quatrième, qui est l'entrée | sous et devant les arcades | jour | absent | moyen | code | genre `table` : plateau et pied en `rod`, trois chaises en `block`, fer sombre | oui | à faire |
| 15 | Pots de terre cuite à boule de buis, dix de 0,6 m et trois petits ; quatre orangers en boule sur tige | pied de l'auberge ; devant l'orangerie | jour | absent | moyen | réutiliser | genre `pot`, avec une boule ronde sans fleurs roses ; tige en `rod` pour les orangers | non | à faire |
| 16 | Ifs et cyprès en cône, six grands et une dizaine de petits | angles de la cour, jardins, côtés de l'orangerie | jour | absent | moyen | réutiliser | genre `cypress`, 0,7 à 3,6 m ; 5,6 m pour les deux de l'orangerie | non | à faire |
| 17 | Grands chênes isolés, tronc et branches visibles | avant droit, bord gauche, derrière la tour | jour | absent | fort | réutiliser | `orchard` de 3,6 à 6 m, sept, et un de 8,4 m au bord gauche ; celui de droite, 5,9 m et très large, ferme l'image | oui | à faire |
| 18 | Arbres moyens et buissons du premier plan | tout le bord avant | jour | absent | moyen | réutiliser | `orchard` à 2 à 4 m et `bush`, par groupes irréguliers | non | à faire |
| 19 | Rond-point planté : allée en anneau autour d'un massif rocailleux | derrière l'auberge, à droite | jour | absent | moyen | réutiliser | `path` en boucle, `ring` de pierres, `bush` au milieu | non | à faire |
| 20 | Muret de pierre à chaperon plat, en équerre | avant droit | jour | absent | moyen | réutiliser | genre `wall`, 0,5 m sur la photo, 0,6 dans le jeu, et une file de `block` plats dessus | oui | à faire |
| 21 | Portail : deux piliers à boule de pierre, petite grille de fer | avant, au bout du muret | jour | absent | moyen | code | piliers en `block`, boule, grille en `rod` ; le genre `gate` est une barrière de champ | non | à faire |
| 22 | Sous-bois : herbe rase, touffes, petites fleurs, pierres éparses | droite et avant droit | jour | partiel : le sol du jeu | faible | réutiliser | genre `rubble` et des `bush` bas | non | à faire |
| 23 | Un gros rocher gris arrondi, et deux petits | droite | jour | absent | faible | réutiliser | le genre `rock` prévu pour Lyon (n° 33), quand il existe ; sinon un `block` très usé | non | à faire |
| 24 | Jarre sombre et petits objets clairs dans les massifs | derrière l'auberge, à droite | jour | absent | faible | réutiliser | la jarre prévue pour Lyon (n° 25) ; les objets clairs, illisibles, ne sont pas repris | non | à faire |
| 25 | Forêt ondulée jusqu'à l'horizon, brume légère | arrière | jour | partiel : le vrai relief et le voile du ciel | faible | réutiliser | le lointain du moteur ; derrière le lieu retenu, des versants boisés montent de 45 m | non | à faire |
| 26 | Éclats blancs semés dans l'herbe | avant droit | jour | absent | faible | écarté | défauts de l'image : ils ne représentent rien de reconnaissable | non | écarté |

### De nuit

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 27 | Neuf lanternes pendues dans les arches, voûtes orangées | auberge | nuit | absent | fort | réutiliser | `bulbs` pour les neuf. Huit lampes au plus par bâtiment : une lampe pour deux arches dans la fiche de style | non | à faire |
| 28 | Nappe de lumière sur le gravier, devant les arcades | cour | nuit | absent | fort | réutiliser | genre `spill`, une nappe par groupe d'arches | non | à faire |
| 29 | Petites appliques sur les piles des arches et à l'étage | auberge, façade | nuit | absent | moyen | réutiliser | `bulbs`, une dizaine, sans lampe | non | à faire |
| 30 | Fenêtres de l'étage et lucarnes allumées ; les deux lucarnes de gauche éteintes | auberge | nuit | absent | fort | réutiliser | genres `lit` et `pane` sur la pièce 01 | non | à faire |
| 31 | Maisons : deux fenêtres et une lucarne allumées par petit côté | les six maisons | nuit | absent | fort | réutiliser | `pane` sur la pièce 03, pas les mêmes d'une copie à l'autre | non | à faire |
| 32 | Orangerie allumée de l'intérieur, trois baies dorées | fond | nuit | absent | fort | réutiliser | une ou deux lampes dans la pièce, `lit` derrière le vitrage du n° 5, `spill` devant | non | à faire |
| 33 | Lanternon de la tour, le point le plus vif de l'image, comme un phare | sommet de la tour | nuit | absent | fort | réutiliser | une lampe forte, une grosse ampoule `bulbs` (`size`), dont le halo suffit ; pas de rayons d'objectif | non | à faire |
| 34 | Fentes de la tour allumées, dessous de la plateforme éclairé | tour | nuit | absent | moyen | réutiliser | `pane` dans les ouvertures ; deux lampes sous l'encorbellement | non | à faire |
| 35 | Pavillons suspendus : vitres dorées, rang d'ampoules sous le plateau | les quatre | nuit | absent | fort | réutiliser | `bulbs` en cercle et une lampe par pavillon | non | à faire |
| 36 | Balises au ras du sol, des deux côtés de l'allée | allée | nuit | absent | fort | réutiliser | genre `lamp`, huit par côté, face à face, une paire tous les 8 à 16 m, au bord de l'allée | non | à faire |
| 37 | Balises des jardins, des haies, des sentiers et de la tour | partout | nuit | absent | moyen | réutiliser | genre `lamp`, vingt-trois relevées, plus rares vers la forêt | non | à faire |
| 38 | Flammes plus vives : portail, bout du muret, parterre de devant | avant | nuit | absent | moyen | réutiliser | `lamp`, quatre ou cinq, plus fortes | non | à faire |
| 39 | Troncs et rocher éclairés d'en bas | lisière droite, gauche des maisons | nuit | absent | faible | réutiliser | une `lamp` au pied de quatre ou cinq arbres du décor : leur lumière est déjà cuite sur les formes `solid` | non | à faire |
| 40 | Balises qui guident l'envol au-dessus des arbres (fiche PDF, pas sur la photo) | de la tour vers la forêt | nuit | absent | moyen | plus tard | version simple maintenant : n° 35 et 36 allumés ensemble. Ensuite, le même décalage que la file de Lyon (n° 49) | non | à faire |
| 41 | Lune, nuages et ciel bleu | en haut à droite | nuit | absent : ciel violet | moyen | écarté | OshOEz, le 2026-12-28 : le ciel de nuit du jeu reste tel quel, commun à toute la ligne | non | écarté |

## Ce que l'agent a tranché, à corriger au besoin

1. **Le lieu** : la forêt de l'étang de la Tour. Il reste à poser les gares de la route et à valider la conception d'une halte, qui est une décision d'OshOEz.
2. **La longueur de l'allée** : celle de la photo, avec six maisons. Les limites de 23 et 45 m du moteur s'élargissent pour ce village, on ne resserre pas.
3. **Les pavillons suspendus** (n° 6, 35) : flottants, sans mât, comme sur la photo.
4. **Les pièces à refaire**, dans l'ordre : maison, orangerie, pavillon suspendu, soit 126 crédits. Rien n'est lancé.

## Les places

Tirées du plan (relevé du 2026-12-29), en mètres : [droite, devant] depuis le milieu entre l'auberge et l'orangerie, les axes de `decor.json` ; dans `spots`, le troisième nombre est la hauteur. Le premier mot de chaque nom est le numéro de l'élément. « Supposé » : le
pied est caché, ou le tracé complète ce que la photo montre. Les bâtiments sont dans « Le plan ». Rien n'est comparé aux vrais arbres ni au relief du lieu.

- `hedge`, `parterre`, `tree`, `table`, `gatePillar`, `rock`, `jar` et `pavilion` sont des genres nouveaux : `tree` peut être un `orchard`. Le `up` des pavillons a été ajouté à la main : `plan.json` ne le rend pas. Leur largeur de 2,4 m est supposée ; à 2 m, ils
  seraient 11 m plus près et 1 à 2 m plus haut.
- Les rangs de l'allée (n° 10) ne portent que les cimes vues ; à compléter à pas de 6,5 m jusqu'à [−5,3 ; −40] à gauche et [0 ; −40] à droite.
- À plus de 45 m du centre, presque tout l'avant l'est : c'est voulu, voir « Ce qui ne passe pas ». Décor lointain, sans mètres : à gauche, un sentier clair en lacet dans le bois (120 à 200 px, 153 à 207 px) ; à droite derrière la tour, des clairières pâles ;
  la forêt continue au-delà de l'orangerie, sur trois ou quatre rangs de cimes jusqu'au haut de l'image.

```json
{
"7 cour de gravier (vu)": {"kind":"yard","line":[[-20.2,64.7],[-18.4,65.6],[-17.3,64.3],[-2.8,60.5],[-0.7,62],[-0.1,61.2],[0.3,65.7],[-0.7,67.9],[-1.4,69.7],[-3.1,71.5],[-3.7,71.4],[-5,73.1],[-5.6,74.7],[-6.3,74.3],[-7.6,73.6],[-10.2,72],[-11.2,71.2],[-11.7,71.8],[-13.2,72.1],[-13.5,70.1],[-15.1,69.1],[-17.2,67.6],[-19.7,67.9],[-20.8,68.8],[-21.5,66.3]]},
"8 grande allée (vu)": {"kind":"yard","line":[[-3.6,-58],[-5,42.9],[-5.2,56.2],[-5.3,62.1],[-2.7,60.9],[-2.6,52.8],[-2.5,41.7],[-0.9,-58]]},
"9 terrasse de gravier de l'orangerie (vu)": {"kind":"yard","line":[[-11.9,-58],[-9,-58.8],[-8.6,-77.5],[5,-77.5],[4.7,-58],[7.1,-58],[6.9,-54.9],[-11.8,-54.9]]},
"9 allée à gauche des parterres de l'orangerie (vu)": {"kind":"path","size":1.2,"line":[[-12.2,-76.5],[-12.1,-61.3],[-12.1,-46.8]]},
"9 allée à droite des parterres de l'orangerie (vu)": {"kind":"path","size":1.2,"line":[[8.2,-76.5],[7.9,-61.3],[7.3,-46.1]]},
"9 contre-allée derrière les arbres de gauche (vu)": {"kind":"path","size":0.4,"line":[[-7.8,-6.6],[-7.7,3.9],[-7.6,14.9],[-7.7,24],[-7.9,31.1],[-8,37.4]]},
"9 contre-allée derrière les arbres de droite (vu)": {"kind":"path","size":0.5,"line":[[1,-6.6],[0.5,14],[0.5,25.2],[0.5,32.3],[0.6,38.3]]},
"9 entrée de la maison gauche 1 (vu)": {"kind":"path","size":1.6,"line":[[-9.2,36.2],[-7.7,36.9]]},
"9 derrière la maison gauche 1 (vu)": {"kind":"path","size":1.8,"line":[[-9.5,25.4],[-7.5,25.7]]},
"9 entrée de la maison gauche 2 (vu)": {"kind":"path","size":2.3,"line":[[-8.8,14.9],[-7.5,15.2]]},
"9 derrière la maison gauche 2 (vu)": {"kind":"path","size":0.6,"line":[[-8.1,3.2],[-7.2,3.6]]},
"9 entrée de la maison gauche 3 (vu)": {"kind":"path","size":0.6,"line":[[-8.5,-5.8],[-7.4,-5.4]]},
"9 entrée de la maison droite 1 (vu)": {"kind":"path","size":2.1,"line":[[0.6,37.9],[2,37.9]]},
"9 derrière la maison droite 1 (vu)": {"kind":"path","size":2.8,"line":[[0.4,25.2],[2.8,26.1]]},
"9 entrée de la maison droite 2 (vu)": {"kind":"path","size":2,"line":[[0.5,14.3],[2.4,14.3]]},
"9 entrée de la maison droite 3 (vu)": {"kind":"path","size":0.6,"line":[[1.1,-6.6],[2.4,-6.6]]},
"9 de l'allée au rond-point (vu)": {"kind":"path","size":2.4,"line":[[-2.7,50.6],[-1.5,52.8],[-0.5,54.8],[0.4,56.3]]},
"9 du rond-point à la cour (vu)": {"kind":"path","size":0.7,"line":[[0.7,56.7],[0.8,59.3],[0.4,61.7],[-0.6,63.5]]},
"9 sentier de la forêt (vu)": {"kind":"path","size":1.4,"line":[[0.7,61.4],[2.6,61.3],[4.2,60.9],[6.8,59.7],[8.6,58.6],[10.5,57.3]]},
"9 du rond-point à la tour (supposé)": {"kind":"path","size":0.6,"line":[[4.6,49],[6.1,48.7],[8.3,46.4],[9.5,43.8],[10.2,41],[10.2,38.5],[9.8,37.2]]},
"9 route d'arrivée (vu)": {"kind":"path","size":2.4,"line":[[-21.1,67.6],[-20.2,67],[-19.1,66.2]]},
"9 route qui remonte dans la forêt à gauche (vu)": {"kind":"path","size":0.9,"line":[[-20.4,65.7],[-20.7,63.6],[-20.9,61.4]]},
"9 petite allée de pierre entre les deux parterres de gauche (vu)": {"kind":"path","size":0.8,"line":[[-15.9,70.6],[-15,69.2]]},
"9 petite allée derrière les parterres de gauche (vu)": {"kind":"path","size":0.4,"line":[[-20,69.9],[-18.9,70.6],[-16.7,70.1],[-15.9,70.7]]},
"9 petite allée devant le grand parterre (vu)": {"kind":"path","size":0.5,"line":[[-11,73.4],[-10,74.3],[-8.8,75.2]]},
"4 socle clair de la tour (vu)": {"kind":"yard","line":[[8,34.7],[9.2,33.1],[12,33.3],[12.5,35],[11.6,36.7],[9.8,38.5],[8.7,36.7]]},
"19 rond-point (supposé)": {"kind":"path","size":1.2,"line":[[0.5,54.5],[1.4,56.5],[3.2,56.3],[4.2,54],[4.5,49],[3,48.2],[1.4,49.6],[0.6,52.2],[0.5,54.5]]},
"19 massif de rocaille du rond-point (vu)": {"kind":"parterre","line":[[0.8,54.6],[1.7,55.9],[3.1,55.9],[3.8,54.5],[3.6,52.4],[2.5,51.7],[1.3,52.4]]},
"19 petit massif ovale derrière (vu)": {"kind":"parterre","line":[[2.2,50],[2.9,51.2],[3.6,50.9],[3.8,49.1],[3.1,48.4],[2.4,48.9]]},
"11 haie devant la maison droite 1 (vu)": {"kind":"hedge","size":0.7,"line":[[1.9,45.9],[6.3,45.9],[6.8,38.6],[6.9,32.7],[6.3,32.1]]},
"11 haie devant la maison droite 2 (vu)": {"kind":"hedge","size":0.7,"line":[[0.9,23.5],[4.5,23.5],[6.1,20.3],[6.9,8.9],[7.5,-11.7],[6.7,-14.9]]},
"11 haies entre la maison droite 1 et la contre-allée (vu)": {"kind":"hedge","size":0.7,"line":[[0.5,35.2],[2.1,35.2]]},
"11 haies entre la maison droite 2 et la contre-allée (vu)": {"kind":"hedge","size":0.5,"line":[[1.1,11.1],[2.6,11.1]]},
"11 devant la maison droite 3 (vu)": {"kind":"hedge","size":0.5,"line":[[0.8,0.7],[2.9,0.7]]},
"11 maison droite 3 (vu)": {"kind":"hedge","size":0.5,"line":[[1.6,-12.2],[2.7,-12.2]]},
"11 haie devant la maison gauche 2 (vu)": {"kind":"hedge","size":0.6,"line":[[-10.3,23.3],[-7.8,23.3]]},
"11 maison gauche 1 (vu)": {"kind":"hedge","size":0.7,"line":[[-9,34.7],[-7.7,34.7]]},
"11 maison gauche 2 (vu)": {"kind":"hedge","size":0.6,"line":[[-8.9,11.7],[-7.6,11.7]]},
"11 maison gauche 3 (vu)": {"kind":"hedge","size":0.6,"line":[[-8.4,-8.7],[-7.4,-8.7]]},
"11 maison gauche 1 2 (vu)": {"kind":"hedge","size":0.6,"line":[[-13.1,34.3],[-14.1,34.3],[-14,26.8],[-13.9,20.6],[-13.8,12.9],[-13.7,4.6],[-13.6,-4.2],[-13.4,-13],[-12.7,-13]]},
"11 longue haie en travers (vu)": {"kind":"hedge","size":0.6,"line":[[-14.2,-38.8],[-5.6,-38.8]]},
"11 longue haie en travers 2 (vu)": {"kind":"hedge","size":0.6,"line":[[1.7,-38.1],[8.4,-38.1]]},
"11 haie du fond (vu)": {"kind":"hedge","size":1,"line":[[-14.5,-79.5],[-7.6,-79.5]]},
"11 haie du fond 2 (vu)": {"kind":"hedge","size":0.8,"line":[[4.2,-81.5],[10.7,-80.5]]},
"12 parterre de gauche (vu)": {"kind":"parterre","line":[[-17.3,67.6],[-15.4,68.7],[-15.1,69.1],[-15.9,70.5],[-16.9,69.9]]},
"12 deuxième parterre de gauche (vu)": {"kind":"parterre","line":[[-15.5,70.7],[-14.6,69.4],[-13.5,69.9],[-13.6,71.5],[-15,71.3]]},
"12 bout de pelouse au bord de la route (vu)": {"kind":"parterre","line":[[-20.7,68.9],[-20.1,68.4],[-19.4,68.8],[-19,70.3],[-20.4,69.9]]},
"12 grand parterre de l'avant (vu)": {"kind":"parterre","line":[[-11.7,71.8],[-11.3,71.2],[-10.2,72],[-7.7,73.6],[-8,74.2],[-8.5,74.9],[-11.1,73.3]]},
"12 angle de pelouse à bordure de pierre (vu)": {"kind":"parterre","line":[[-7.4,74.4],[-7,73.8],[-6.3,74.3],[-7.1,75.4]]},
"12 parterre de droite (vu)": {"kind":"parterre","line":[[-5,73.2],[-3.9,71.5],[-2.7,72.3],[-2.9,73.5],[-4.2,74.2]]},
"12 second parterre de droite (vu)": {"kind":"parterre","line":[[-3.2,71.5],[-3.1,70.5],[-1.9,68.8],[-1.3,69.2],[-1.2,71],[-2,72]]},
"12 plate-bande derrière l'auberge (vu)": {"kind":"parterre","line":[[-2.7,58.8],[-1,59.5],[-0.1,60.9],[-0.7,61.9],[-2.7,60.5]]},
"12 broderie gauche de l'orangerie (vu)": {"kind":"parterre","line":[[-11.5,-55.7],[-3.7,-55.7],[-3.8,-44.7],[-11.6,-44.7]]},
"12 broderie droite de l'orangerie (vu)": {"kind":"parterre","line":[[-0.7,-55.7],[6.9,-55.7],[6.8,-44.7],[-0.9,-44.7]]},
"12 carré du grand if de gauche (vu)": {"kind":"parterre","line":[[-11.1,-75.6],[-8.9,-75.6],[-8.8,-59.7],[-11.3,-59.7]]},
"12 carré du grand if de droite (vu)": {"kind":"parterre","line":[[5.3,-75.6],[7.6,-75.6],[7.2,-59.7],[4.7,-59.7]]},
"10 arbres de l'allée (vu)": {"kind":"tree","spots":[[-5.9,42,3.2]]},
"10 arbres de l'allée (supposé)": {"kind":"tree","spots":[[-5.8,31.5,3.2],[-5.7,18.5,3.2],[-5.7,10.8,3.2],[-5.7,1.4,3.2],[-5.6,-4.6,3.2],[-5.4,-14.9,3.2]]},
"10 arbres de l'allée 2 (supposé)": {"kind":"tree","spots":[[-1.3,44,3.2],[-1.2,36.9,3.2],[-1.1,29.6,3.2],[-0.8,17.1,3.2],[-0.8,11.7,3.2],[-0.6,3.2,3.2],[-0.4,-4.6,3.2],[-0.1,-19.2,3.2]]},
"16 cônes de la cour et du rond-point (vu)": {"kind":"cypress","spots":[[-13.7,72.5,1.6],[-5.2,75.9,1.7],[-2,56,2.7],[-0.3,70,3.5],[4.4,59.1,3.6],[3.1,49.4,1.4]]},
"16 cônes des jardins des maisons (vu)": {"kind":"cypress","spots":[[-8.5,30.7,1.6],[1.4,31.1,1.9],[1.8,7.3,1.6],[-8.2,7.3,1.6],[-9,1.4,0.9],[7.3,43.8,0.9],[2.8,-2.6,0.7]]},
"16 deux grands ifs de l'orangerie (vu)": {"kind":"cypress","spots":[[-10.1,-61.3,5.6],[6.1,-61.3,5.5]]},
"16 deux ifs du fond (supposé)": {"kind":"cypress","spots":[[-14.5,-77.5,2.8],[11,-77.5,2.5]]},
"17 grands chênes dont le pied se voit (vu)": {"kind":"tree","spots":[[11.7,65.5,5.9],[0.1,58.6,3.9],[-15.9,-0.7,5.3],[-18.7,64.6,3.6],[7.4,30.7,4.7],[10.2,51.9,3.6],[9.1,-22.7,4.5]]},
"17 gros chêne coupé par le bord gauche (vu)": {"kind":"tree","spots":[[-22,63.5,8.4]]},
"18 arbres moyens du premier plan et de la lisière droite (vu)": {"kind":"tree","spots":[[-16.9,73.3,2.3],[1.3,64,2],[8.5,60.5,1.9],[-11.6,77,2],[5.9,56.7,3]]},
"18 masses du premier plan (supposé)": {"kind":"bush","spots":[[-15,76.8,1.9],[-17,77.6,2.3],[-7.9,77.5,1.4],[-12.8,77.6,2],[2.6,64.7,1.8],[5.5,71,3],[3.1,70.3,1.9],[-3.2,78.2,1.3],[0.6,78.2,2.2],[5.3,78.2,2.4],[8.4,68.6,1.4]]},
"14 tables de terrasse (vu)": {"kind":"table","size":0.75,"spots":[[-15.8,66.8,0.75],[-14.3,67.9,0.75],[-12.8,68.8,0.75],[-9.6,70.6,0.75],[-8,71.5,0.75],[-6,71.2,0.75],[-4.9,70,0.75],[-3.7,68.8,0.75]]},
"15 pots de terre cuite à boule de buis (vu)": {"kind":"pot","spots":[[-16.8,66.4,0.6],[-12.3,69.2,0.6],[-10.6,70.2,0.6],[-7.4,72.1,0.6],[-6.4,72,0.6],[-5.3,70.6,0.6],[-4.1,69.2,0.6],[-2.9,67.7,0.6],[-1.2,61.9,0.7],[-15.6,69.5,0.6]]},
"15 petits pots sombres au pied des piles (vu)": {"kind":"pot","spots":[[-15.2,67.3,0.4],[-13.8,68.3,0.2],[-9,71.2,0.4]]},
"15 orangers en boule sur tige (vu)": {"kind":"pot","spots":[[-6.4,-63,2.2],[-3.6,-63,2.2],[-0.5,-63,2.2],[2.5,-63,2.2]]},
"20 muret à chaperon plat (vu)": {"kind":"wall","size":0.5,"line":[[2,68.7],[0.8,70.7],[-0.2,71.7],[-1.5,73.3],[-2.7,74.6],[-2.9,74.8]]},
"20 suite du muret à gauche du portail (vu)": {"kind":"wall","size":0.4,"line":[[-3.8,75.6],[-4.5,76.4],[-5.3,77.5],[-6.1,78.2]]},
"20 retour du muret vers la cour (vu)": {"kind":"wall","size":0.6,"line":[[2,68.7],[1,67.7],[0.4,67.1]]},
"21 deux piliers à boule (supposé)": {"kind":"gatePillar","spots":[[-3.8,75.6,1.1],[-3,74.8,1.1]]},
"23 rochers (vu)": {"kind":"rock","spots":[[8.2,70.3,0.7],[8.2,55.8,0.6]]},
"24 jarre sombre (vu)": {"kind":"jar","spots":[[-0.3,60.3,0.4]]},
"6 pavillon suspendu 1 (supposé)": {"kind":"pavilion","up":4.4,"spots":[[-21.6,55,2]]},
"6 pavillon suspendu 2 (supposé)": {"kind":"pavilion","up":9.8,"spots":[[-13.8,45.1,2]]},
"6 pavillon suspendu 3 (supposé)": {"kind":"pavilion","up":10.7,"spots":[[5.8,35.1,1.9]]},
"6 pavillon suspendu 4 (supposé)": {"kind":"pavilion","up":6.7,"spots":[[14.8,51.1,2.1]]},
"36 balises de l'allée (vu)": {"kind":"lamp","size":1,"spots":[[-3.8,-35.7,1],[-4.1,-25.9,1],[-4.2,-17.7,1],[-4.3,-9.5,1],[-4.4,-2.3,1],[-4.4,11.1,1],[-4.5,23.5,1],[-5,39.3,1]]},
"36 balises de l'allée 2 (vu)": {"kind":"lamp","size":1,"spots":[[-1.6,-34.4,1],[-1.7,-25.9,1],[-1.8,-17.2,1],[-2.2,-1.9,1],[-2.4,11.4,1],[-2.7,24,1],[-2.6,38.1,1],[-2.6,44.5,1]]},
"37 balises des jardins (vu)": {"kind":"lamp","size":1,"spots":[[-7.7,25.2,1],[-7.1,25.4,1],[-5.4,39.5,1],[-15.4,-0.4,1],[-15.3,16,1],[-15.2,19.3,1],[-15.3,28.8,1],[8.6,-11.7,1],[8,-6.2,1],[8.2,-4.2,1],[7.8,7.3,1],[1.2,1.4,1],[8.8,38.3,1],[5,60,1],[1.7,63,1],[0.1,55.2,1],[-0.1,56.6,1],[2.3,62.3,1],[8.5,55.3,1],[-20.4,67.9,1],[-20.3,67.3,1],[-15.6,70.4,1],[-21.2,62,1]]},
"38 flammes plus vives (vu)": {"kind":"lamp","size":2,"spots":[[-2.8,74.6,2],[-6.9,75.7,2],[1.3,66.2,2],[2.2,66.7,2],[-2.3,59.5,2]]},
"39 pieds d'arbres et rocher éclairés (vu)": {"kind":"lamp","size":1.5,"spots":[[15.2,31.7,1.5],[10.4,52.4,1.5],[-15.8,-1.9,1.5],[7.9,32.3,1.5]]}
}
```

## Ce qui jure, sans être un manque

| | Constat, avant toute 3D | Correction |
|---|---|---|
| Cadrage | La photo est prise de haut, plus que celles de Valensole et de Lyon | Cadrage mesuré, « Le plan » : 11° de plongée, à recadrer au centre ; vérifier aussi à la hauteur de l'abeille, où les parterres disparaissent |
| Couleurs | `dressing.ts` porte celles de Valensole : volets lavande, porte bleue, tuile, pierre sèche | Palette dans `Style`, déjà demandée par le skill : pierre `#E1CEB0`, zinc `#657482`, volets `#344F69`, vert `#4E603E`, lumière `#E4A954` |
| Régularité | Le skill demande des groupes irréguliers ; ici, tout est aligné et taillé | Suivre la photo dans l'axe et les jardins, l'irrégularité seulement en lisière |
| Budget | Neuf bâtiments font environ 43 000 triangles aux limites du skill, sans les pavillons, au milieu d'un bois | Mesurer le lieu avant d'habiller ; six maisons identiques peuvent partager un même modèle, et la vue du sol n'en montre que deux ou trois |

## Plus tard, par Meshy

Trente crédits par pièce, d'après `SKILL.md`, sans compter l'image à générer.

| N° | Élément | Image à fournir ou à générer | Crédits estimés | Autres villages qui s'en serviraient |
|---|---|---|---|---|
| 3 | Maison à mansarde, refaite | la maison droite 1 de la photo, recadrée | 42, image comprise | aucun connu |
| 5 | Orangerie à trois baies vitrées, refaite | la façade de la photo | 42, image comprise | aucun connu |
| 6 | Pavillon suspendu | un pavillon seul, d'après la photo | 42, image comprise | aucun connu |
| 14 | Table de terrasse et ses chaises | une table seule | 30 | à voir : tous ceux qui ont une auberge |
| 17 | Grand chêne | un arbre seul | 30 | à voir |

## Ce qui n'est pas vérifié

- Le solde Meshy et le prix d'une image refaite : aucun appel n'a été fait.
- Le lieu retenu n'a pas été regardé dans le moteur, et son sol n'est mesuré qu'à 45 m : le plan en demande davantage.
- Les places du premier sondage n'ont été regardées ni sur une photo aérienne, ni dans le moteur ; les arbres comptés sont ceux des carreaux, pas ceux que le moteur plante dans les bois.
- La distance des pavillons et des maisons, la hauteur des masses du premier plan (pieds cachés).
- Le budget de triangles et d'appels de dessin aux trois lieux.

## Les tours

| Tour | Manques d'effet fort | Faits | Triangles et appels de dessin |
|---|---|---|---|
| Aucun : inventaire du 2026-12-28, plan du 2026-12-29 | | | |
