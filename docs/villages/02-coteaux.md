# Les Trois Restanques (02-coteaux) : fiche d'habillage

Ce que montre la photo, ce que montre le jeu, et le sort de chaque écart. Tenue par le skill `creer-village`. Étapes 1, 3, 4 et 5 faites le 2026-12-29 : **le village est posé à la halte de Gervans**, de jour et de nuit. Sauf mention contraire, les sorts sont des choix de l'agent.

- **Ligne et lieu** : halte de `lyon-valensole`, **les vignes de Gervans** (844 340 ; 6 446 930), km 74,4 : choix de l'agent, voir « Le lieu ». Mesures dans [lieux.md](lieux.md)
- **Bâtiments** (pièce, modèle, crédits) : Tour des Terrasses, d'après la pièce ; auberge, maison longue, cabanon et escalier refaits d'après la photo ; `village-coteaux-{auberge,tour,maison-longue,cabanon,escalier}.glb`, vus sur leurs quatre côtés. 170 crédits dépensés
- **Dernière comparaison** : 2026-12-29, à l'œil, `--place 3.2,39.9,10,4.6,2.4 --ciel soleil@16 --ciel nuit`, par qui l'a construit
- **Plan plat** : `referentiel/villages/coteaux.json`, facteur 1 (porte de la maison longue : 1,87 m). Les terrasses deviennent des murets bas sur le plat, la tour passe derrière l'auberge ; sans pente, l'escalier disparaît. Partie seule : l'auberge, la tour et les trois maisons de gauche. (choix de l'agent)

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

**Lieu retenu : les vignes de Gervans** (choix de l'agent), lieu A de [lieux.md](lieux.md) : façade à 15°, regard à 195°. Ce que la photo exige est plus bas ; ce que Gervans n'a pas, mesuré contre le plan de l'Architecte :

| La photo | Gervans, d'après `lieux.md` | À faire |
|---|---|---|
| Coteau qui monte de 24 m entre le premier rang de vigne (−2,6) et la crête (21 à 26), en 60 m de profondeur | dénivelé 16,5 m dans 17 m, 34 m dans 45 m ; monte de 42 m à gauche | rien d'autre que les terrasses : la pente est la bonne |
| Sept niveaux, murs de 0,8 à 2,1 m | aucune terrasse notée | les modeler, section « Le relief » |
| Fleuve à 200 m à droite, qui file vers le fond, large de 125 à 150 m | Rhône à 760 m, 54 m plus bas, large de 170 à 270 m | rapprocher la rive de 550 m environ, ou accepter un fleuve plus loin et plus mince |
| Autre rive : quai planté, plaine, bourg à clocher à 1,1 km | non décrite, un seul bâtiment dans le champ | n° 41 à 43, à construire |
| Collines : la plus haute à 4° au-dessus de la plaine, les autres de 2 à 3° | +264 m à 9 km, soit 1,7° | plus de deux fois trop basses : les relever, ou les rapprocher |
| Verger d'amandiers, oliviers, cyprès | vraies vignes sur 59 % du champ | n° 28 à 33, à planter |
| Bord de la voie | voie courbée jusqu'au village ; Tain passe au km 74,4, Sarras au km 59,3 | fait, voir `lieux.md` |

Posé le 2026-12-29 (choix de l'agent) : `z` 168, façade à 15°.

- **Gardés vrais** : le Rhône, l'autre rive et son bourg, les collines, la plaine. La fausse vallée, le lit du fleuve et la crête du plan (étages 2 à 4) ont été essayés sans : seule une butte à l'arrière, sous la tour, a été remise.
- **Modelés** : le versant sous le village, les terrasses, les sentiers et la grande volée, dans un contour de 200 m sur 190 m.
- **Retirés** : les vrais bois de trois contours (`cleared`), un sur la rive, qui cachaient le Rhône, un à gauche et un au nord, sous la ligne, pour le budget. Le sol, les champs et les maisons y restent vrais.

1. **Un coteau raide qui monte vers la gauche et vers le fond**, coupé en terrasses : sept niveaux visibles (plus bas).
2. **Un grand fleuve à droite**, bien plus bas, qui part du bord droit et s'enfonce vers le centre en tournant à gauche.
3. **Une plaine sur l'autre rive**, avec un bourg ancien et son clocher à mi-distance, et des alignements d'arbres sur la berge.
4. **Des collines bleues** en deux ou trois plans, longues et douces, tout à droite et au centre ; la plus haute à droite du milieu.
5. **La vue dégagée** à droite ; la crête du coteau ferme la gauche, la tour seule sur le ciel.
6. **La lumière du soir**, venue de la droite et de l'avant : les façades de droite sont dorées, les pignons de gauche dans l'ombre.

### Les niveaux visibles

De bas en haut, lus à l'œil à l'étape 1. Entre parenthèses, les pixels de la photo de 1 536 px. Les hauteurs et les contours mesurés sont dans « Le relief », qui remplace cette table en cas d'écart.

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

Écrit par l'Architecte le 2026-12-29, sur la photo de jour ; la nuit a servi pour les lampes et les marches.

- **Ce qui commande** : l'auberge, long volume clair au centre, posée sur une terrasse que tient un mur droit. Au-dessus et loin derrière, la tour est seule sur le ciel ; au-dessous, les murs de pierre rayent tout le coteau.
- **La diagonale** : l'escalier, seule ligne oblique, du bas centre au milieu droit. Il coupe les murs du bas et finit au pied du bastion, bout arrondi de la terrasse de l'auberge.
- **Côtés** : à gauche le coteau monte et ferme ; à droite le vide, la pente boisée, le fleuve en contrebas et la plaine. Devant, le verger blanc ferme tout l'avant, plus bas que le premier mur.
- **Vide central** : la grande terrasse de vigne, entre le long mur et la cour ; rien n'y dépasse 1,5 m.

Liaisons :

- la cour dallée relie la maison longue, la loggia et le portail ; deux oliviers la coupent ; un parapet la borde et cache le pied de la loggia ;
- quelques marches passent entre le mur de la cour et le bastion, du portail au pied du mur ;
- l'escalier part du verger, longe le bout du long mur, arrive au niveau 3 ; de là une volée monte droit au palier du cabanon de droite, une autre, basse et courbe, tourne à gauche vers le bastion ;
- le sentier pavé part du pied de l'escalier, longe le bord du niveau 2 et bute sur le pignon du cabanon bas, à mi-hauteur : la porte de ce cabanon est une terrasse plus bas ;
- l'auberge cache le pied du cabanon de derrière, le bout droit des murs 6 et 7 et tout ce qui les relie à droite ; les oliviers cachent le pied de presque tous les murs.

**Caché** : le pied du long mur et du verger, le dos de tous les bâtiments, l'accès à la tour et aux cabanons d'en haut. **Supposé** : que les murs 6 et 7 finissent derrière l'auberge ; que le cabanon de derrière est sur la crête, plus loin que la tour ;
que la pente à droite descend sans marche jusqu'au fleuve.

## Le plan

- **Relevé** : `docs/villages/releves/02-coteaux.json` ; depuis `explorations/e6-atelier` : `node plan.mjs ../../docs/villages/releves/02-coteaux.json ../../fabrique/bruts/plans/02-coteaux`
- **Erreur** : 5,1 px sur les repères, 5,6 px sur les contrôles, 5,2 en médiane. Aucun repère au-delà de 15 px. Un repère de la tour a été renommé : l'arête du socle vue à (466, 268) est l'angle avant gauche du modèle, pas son milieu
- **Cadrage de la photo** (`--place`) : `3.2,39.9,10,4.6,2.4`, champ 41,8°, celui du jeu : la photo remplit toute l'image. La hauteur 10 se compte depuis le niveau 0
- **Deux horizons dans la photo** : le village en a un à 384,7 px (les gouttières de la loggia et de la maison longue y sont à plat, vers 388 px) ; le fleuve et la plaine en ont un autre, vers 345 px. Relevé à 312, comme le veut la consigne pour des
  collines. Le plan suit celui du village. **Au cadrage de la photo, le fleuve, la plaine et les collines tomberont donc environ 40 px plus bas que sur l'image**
- **Limite de cette erreur** : elle ne juge pas les hauteurs. Une dizaine de calculs, tous pour les choisir
- **Niveau 0** : le pied de l'escalier. `[0 ; 0]` est 3,4 m devant le milieu de l'auberge. Tailles en largeur × hauteur × profondeur, en mètres

| Bâtiment | Place [droite ; devant] | Sol (`up`) | Angle | `scale` | Taille du modèle | Taille sur la photo | Hauteur du plan | Hauteur à donner | Écart retenu, et pourquoi |
|---|---|---|---|---|---|---|---|---|---|
| auberge (`auberge`) | [0 ; −3,4] | 6,5 | 47° | 1,03 | 17,6 × 6,1 × 8,5 | 20,9 × 6,4 × 7,5 | 6,3 | 6,2 | aucun ; portes de 1,65 m (loggia) et 2,3 m (portail). Sur la photo elle est 17 % plus longue et 12 % moins profonde : `scale` [1,19 ; 1,05 ; 0,88] colle mieux que 1,03 |
| tour (`tour`) | [−17,2 ; −39,6] | 18 | 51° | 1,01 | 5,4 × 16 × 6,2 | 5,3 × 16 × 6,5 | 16,2 | 16 | aucun ; porte du haut de 1,65 m. Distance tirée de sa seule taille |
| maison longue (`maison-longue`) | [−21,9 ; −7,3] | 6,7 | 66° | 1,1 | 5,6 × 3,6 × 4,2 | 5,8 × 4,2 × 4,6 | 3,9 | 3,6 | porte de 1,98 m au chiffre du plan, 1,8 m à 3,6 m de haut. Sur la photo les murs sont plus hauts et le toit plus plat |
| cabanon haut (`cabanon`) | [−32,6 ; −38,4] | 20,5 | 62° | 0,98 | 4,7 × 4 × 5,1 | 4,7 × 3,9 × 5 | 3,9 | 4 | porte de 1,55 m, 1,6 m à 4 m. Distance choisie pour cette taille |
| cabanon de derrière (`cabanon`) | [3,5 ; −53,5] | 15 | 43° | 0,99 | 4,7 × 4 × 5,1 | 4,8 × 3,9 × 5,1 | 4 | 4 | même chose ; pied caché par le toit de l’auberge |
| cabanon de droite (`cabanon`) | [15,4 ; −7,7] | 5 | 49° | 0,75 | 4,7 × 4 × 5,1 | 3,6 × 3 × 3,7 | 3 | 4, voir plus bas | **porte de 1,2 m** au chiffre du plan |
| cabanon du bas (`cabanon`) | [23,1 ; −2,5] | −1,6 | 43° | 0,9 | 4,7 × 4 × 5,1 | 4 × 3,5 × 4,9 | 3,6 | 4 | porte de 1,4 m ; pignon 20 % plus large que la façade sur la photo |
| escalier (`escalier`) | [8,1 ; 5,2] | 0 | 31° | 1,29 | 5,8 × 3,2 × 1,6 | 9,8 × 4,1 × 1,7 | 4,1 | 4,1 | 17 marches de 0,24 m ; `scale` [1,69 ; 1,29 ; 1,03] : le modèle est trop raide de 6° |

« Hauteur à donner » est une proposition de l'Architecte. Aucun modèle n'est en miroir : façade à droite, pignon ou loggia à gauche, partout comme sur la photo ; toutes les façades regardent l'avant droit, vers le fleuve.

**Ce qui ne passe pas** (propositions de l'Architecte, choix de l'agent ; les chiffres du plan ne sont pas changés) :

| Constat | Arrangement proposé |
|---|---|
| **Hors du cercle de 17 m** : les bâtiments vont à 56,7 m, à cause du cabanon de derrière, de la tour et du cabanon haut ; les cinq autres tiennent dans 26 m | Pas de `shrink` : 0,29 donnerait des portes de 0,5 m. Modeler 30 m autour du centre, plus 60 m vers l'arrière gauche. La photo gagne |
| **Porte du cabanon de droite : 1,2 m**, du cabanon bas : 1,4 m | Échelle [0,85 ; 1 ; 0,85] pour celui de droite, [0,95 ; 1 ; 1,05] pour celui du bas, l'angle avant gauche gardé à sa place : portes de 1,6 m ; à l'image, 33 % et 11 % plus hauts. À 3,5 m de haut (porte de 1,4 m), celui de droite ne serait que 17 % plus haut |
| **La tour et les deux cabanons du fond** : distance tirée de leur taille, rien ne la confirme | Les garder : c'est la distance qui donne des portes de 1,6 m sans changer l'image. Pour réduire le sol à modeler, les avancer sur la même ligne de vue en les rapetissant : la porte baisse d'autant |
| **L'auberge touche presque son parapet** : 1 m environ à l'angle avant gauche de la loggia | Le garder : la photo pose le pilier contre le mur. Le parapet, 0,7 m au-dessus de la cour à cet endroit, cache le pied de la loggia comme sur l'image |
| **Horizon relevé à 312 px, retrouvé à 384,7** | Voir plus haut. Si le fleuve disparaît derrière la pente, le relever ou l'élargir plutôt que pencher la vue |
| **L'escalier n'a aucun pied de mur relevé** : son pied est dans le verger | Distance donnée par ses marches ; il bute bien sur le bout du long mur. Reculer ce mur de 0,5 m s'il mord dans la volée |
| **Pente de l'escalier** : le modèle monte à 32°, la photo à 26° | L'échelle à trois nombres du tableau. Les volées courtes passent par le genre `stairs` |
| **Arbres et broussailles au-delà de 45 m** : cyprès (50 à 56 m), chênes de la crête (53 à 69 m), bas de la pente (46 m) | Ils dessinent la ligne de ciel et la rive : les garder, en version simple |
| **Rien ne se place bien à hauteur d'œil dans l'outil** (hauteur 10) : un pixel y vaut plus de 2 m | Niveaux 6 et 7, pente à droite et crête calculés à part, même caméra, distance supposée : fin du bloc JSON, et « Le relief » |
| **Décision écrite** : `sites.json` place à Tain une auberge et sept maisons presque de plain-pied, à 29 m sous le tube ; la photo a sept bâtiments étagés sur 22 m, et aucun engin | La photo gagne. L'engin et sa table : sur la cour, à gauche du portail, ou sur le palier du cabanon de droite ; à trancher avec le lieu |

## Le relief

À modeler avant toute place. Hauteurs en mètres au-dessus du pied de l'escalier (0) ; axes [droite ; devant], et la hauteur en troisième nombre quand elle varie. Les contours à construire sont dans « Le bloc à coller », qui gagne en cas d'écart.

**D'où viennent les hauteurs.** Une photo n'en donne aucune seule. Trois sources, dans cet ordre : la **taille des portes et de l'auberge**, qui fixe l'œil 3,5 m au-dessus de la cour ; les **marches comptées**, quinze à dix-sept dans la grande volée, six dans la volée haute ; la **hauteur vue des murs**.
Tout le versant peut être 15 % plus haut ou plus bas : l'image resterait la même.

| Niveau | Hauteur | Comment | Sûr ? |
|---|---|---|---|
| 0 bis, vigne du coin droit | **−2,6**, descend à −3 vers l'avant | son mur, 0,9 m vu | mesuré, à 0,4 près |
| Verger, devant | de +1,2 à gauche à −2,3 à droite | taille des amandiers, 3 m | supposé, à 1 près |
| 1, bande de vigne et esplanade du cabanon bas | **−1,6** | mur du niveau 2, 2,1 m vu au bout droit | mesuré, à 0,4 près |
| Pied de l'escalier | **0** | niveau de référence | — |
| 2, oliveraie et sentier pavé | **0,6** | deux ou trois marches au-dessus du pied | mesuré, à 0,2 près |
| 3, grande terrasse ; à droite, palier et vigne | **4,1** ; 4,4 sur le bord gauche, 4,9 au pied du mur suivant | 15 marches vues, 17 dans le modèle, de 0,24 m | mesuré, à 0,4 près |
| Palier haut et terrasse du cabanon de droite | **5,2** ; 5 sous le cabanon | 6 marches de 0,18 m | mesuré, à 0,3 près |
| 4, banquette | **5,8** à gauche, **6,2** sous la loggia, où elle n'a plus que 1 m de large | mur de la cour, 0,9 m vu | mesuré, à 0,3 près |
| 5, cour, auberge ; maison longue à 6,7 | **6,5** | bastion de 1,3 m au-dessus du palier haut, plus 3 ou 4 marches au portail | mesuré, à 0,3 près |
| 6, deux rangs de vigne | **11** au bord, 13 au pied du mur suivant | ligne de vue juste au-dessus de l'œil, distance supposée | supposé, à 1 près |
| 7, vigne palissée | **16,4** au bord à gauche, 15,6 à droite ; 18 à l'arrière | même méthode | supposé, à 2 près |
| Pied de la tour | **18** | sa taille de 16 m | supposé, à 2 près |
| Cabanon haut ; cabanon de derrière | **20,5** ; **15** | leur porte de 1,6 m | supposé, à 3 près |
| Crête | 26 à gauche, 21 derrière la tour, 16 derrière le cabanon de derrière | ligne de ciel, distance supposée | supposé, à 3 près |

Aucun bâtiment n'est en surplomb. Trois niveaux ont un arrière caché, à prolonger :

- **niveau 5** (supposé) : [−19,7 ; 2,6] [−11,6 ; 4,1] [−6,5 ; 6,5] [−3,8 ; 8] [2,7 ; 7,3] [6,7 ; 5,5] [9,8 ; 2,2] [10,4 ; −0,3] [10,8 ; −8,5] [4,5 ; −15] [−10,5 ; −1,5] [−16 ; −9,5] [−24,5 ; −12] [−27 ; −6]. Il porte l'auberge et la maison longue en entier ;
- **niveau 1** : 6 m de plus derrière le cabanon bas, jusqu'à [20 ; −3] et [24 ; −7] ;
- **palier haut** : 6 m de plus derrière le cabanon de droite, jusqu'à [13 ; −12] et [20 ; −11].

**Les murs de soutènement**, dessus, de bas en haut. Hauteur vue au-dessus du feuillage ; la vraie est plus grande. Pierre sèche, dessus plat, sans pente.

| Mur | Hauteur | Tracé du dessus |
|---|---|---|
| Niveau 1 | 0,9 m | dans le bloc JSON |
| Niveau 2 | 1,5 m à gauche, 2,1 m à droite | dans le bloc JSON |
| Niveau 3, le plus long | 1,7 à 2 m vus ; le sol devant est entre 3 à gauche et 1,3 à droite | [−9,5 ; 15,2 ; 4,4] [−7,9 ; 14,5 ; 4,4] [−4,6 ; 13,1 ; 4,4] [−2 ; 11,6 ; 4,35] [1,1 ; 9,4 ; 4,2] [4,7 ; 6,7 ; 4,1] [9,1 ; 4,4 ; 4,1] |
| Niveau 3, à droite | 1 m | dans le bloc JSON |
| Niveau 4 | 1,5 m à gauche, 0,8 m à droite | [−15,5 ; 9,3 ; 5,7] [−13,1 ; 9,7 ; 5,7] [−10 ; 9,4 ; 5,8] [−7 ; 8,6 ; 6] [−2,5 ; 8,9 ; 6,2] [1,3 ; 7,9 ; 6,2] |
| Cour : il dépasse la cour de 0,3 à 0,7 m | 0,9 m vu | [−19,7 ; 2,6 ; 6,8] [−11,6 ; 4,1 ; 6,9] [−6,5 ; 6,5 ; 7,1] [−3,8 ; 8 ; 7,2] [2,7 ; 7,3 ; 7,2] |
| Bastion, suite du précédent après les marches | 1,3 m, plus 0,5 m au bout droit | dans le bloc JSON |
| Niveau 6, de la maison longue à la loggia ; la suite est cachée | 1,7 m | [−30 ; −11,1 ; 11,2] [−27,2 ; −12,1 ; 11,2] [−20,8 ; −13,1 ; 11] [−18,1 ; −15,1 ; 11] [−15,3 ; −17,1 ; 10,9] |
| Niveau 6, à droite de l'auberge | 1,4 m | [5,9 ; −17,1 ; 11,4] [8,3 ; −18,1 ; 11,4] [11,2 ; −18,1 ; 11,4] |
| Niveau 7 | 1,7 m | [−33,8 ; −17,1 ; 16,4] [−28,3 ; −19,1 ; 16,3] [−24,6 ; −21,1 ; 16,3] [−19,8 ; −24,1 ; 16] [−16,1 ; −27,1 ; 15,9] [−12,1 ; −30,1 ; 15,8] [−7,7 ; −34,1 ; 15,6] |

Les tracés de cette table suivent la hauteur point par point ; ils remplacent les tronçons du bloc JSON, où l'outil n'admet qu'une hauteur par trait et laisse des sauts de 1 à 2 m.

**Entre les murs** : le niveau 3 monte de 0,5 m vers l'arrière, le 6 de 2 m, le 7 de 2 à 4 m (13°). Derrière la cour, entre 6,7 et 9, un talus caché par l'auberge et la maison longue.

**Ligne de ciel**, de gauche à droite : [−57,4 ; −50,1 ; 26,1] [−50,3 ; −50,1 ; 25,3] [−41,4 ; −48,1 ; 24,6] [−30,6 ; −48,1 ; 23,3] [−23 ; −47,1 ; 21,9] [−15 ; −47,1 ; 21] [−8,8 ; −52,1 ; 19,7] [−2,4 ; −54,1 ; 18,2] [7,2 ; −56,1 ; 16,1]. Lande de buissons, pente naturelle, aucun mur.

**Pente à droite de l'auberge** : trois rangs de vigne à 11,8, 9,3 et 7,7, puis des arbres ; elle descend du niveau 6 vers le cabanon de droite. Sous les cabanons, versant boisé : 0 à [30 ; −14], −2,5 à [32 ; −9], −3 à [45 ; −34], −5 à [38 ; −13], puis jusqu'au fleuve.

**Les volées.** Le bloc JSON donne la première et la dernière marche de chacune.

| Volée | De → à | Marches | Pente |
|---|---|---|---|
| Grande | 0 → 4,1 | 15 vues, une ou deux dans le verger | 26°, 8,4 m de long, 1,7 m de large |
| Haute | 4,1 → 5,2 | 6 | 31°, 1,5 m de large |
| Basse, tournante | 4,2 → 4,8 | 4 | courbe, à gauche, vers le pied du bastion ; ses deux dernières marches se perdent dans les blocs |
| Portail | 6 → 6,5 | 3 ou 4 | douce, 1,4 m de large, entre le parapet et le bastion |

**L'eau** (40). Placée avec l'horizon du paysage (345 px) et le niveau du Rhône à Gervans, 54 m sous le village ; à −34, tout est un tiers plus près. L'ordre et la direction comptent, pas les mètres.

- Rive proche : [204 ; −256] [205 ; −322] [202 ; −427] [247 ; −722] [378 ; −1277]. Une pointe boisée la cache au fond.
- Rive lointaine : [327 ; −436] [352 ; −539] [378 ; −630] [429 ; −865] [464 ; −1041] [523 ; −1352].
- Donc un fleuve presque droit, dans le sens de la vue, à 200 m à droite, large de 125 à 150 m ; il ne tourne à gauche qu'au-delà de 1,3 km. De la cour à la rive, le versant descend de 60 m en 200 m, 17° en moyenne.
- Sur l'autre rive : quai et file d'arbres ronds au bord même, champs, puis le bourg vers [640 ; −1090]. Au-delà, collines en trois plans : à gauche 2,8° au-dessus de la plaine, au centre droit 4°, devant elles 2,5°.

**Dans le jeu** : l'outil de relief sait poser ces étages, sur la branche `feat/villages-3d-relief`. Les murs dont le dessus monte ne sont pas vérifiés.

## Les matières

Couleurs lues sur la photo de jour ; elles contiennent sa lumière, un soleil bas venu de l'avant droit. Tailles tirées du plan, à 20 % près. La fiche PDF donne de son côté granit chaud `#A09786`, terre cuite `#A46047`, vert vigne `#667347`, fleur de verger `#EEE5D9`, bleu du Rhône `#637783`.

| Surface | Moyenne, sombre, claire | De quoi elle est faite | Ce que le modèle montre d'autre |
|---|---|---|---|
| Auberge, murs | soleil `#ccaa81`, `#83613f`, `#efd9b8` ; ombre `#625448`, `#47382b`, `#75685b` | moellons de 0,2 à 0,6 m en assises à peu près droites, joints creux ; encadrements et arcs en pierre de taille lisse ; bandeau à l'étage ; corbeaux sous la gouttière tous les 0,5 m | mêmes parties ; pierre plus grise, plus pâle |
| Auberge, toit | `#8a613d`, `#5a311a`, `#ceab76` ; loggia à l'ombre `#57453c`, `#3f2e26`, `#6f5e4f` | tuiles canal en rangs de 0,2 m, brunes ; plaques de mousse jaune-vert de 0,5 à 2 m, surtout au centre droit | rouge brique uni, sans mousse |
| Tour | droite `#a28b72`, `#645243`, `#e6cda9` ; gauche `#4e4b46`, `#342e29`, `#63625a` | petits moellons de 0,1 à 0,3 m presque noyés, trous carrés de 0,2 m tous les 1 à 2 m ; trois cordons | assises régulières de 0,3 m, sans trous |
| Tour, socle | `#bb9d7c`, `#584429`, `#e7cfaf` | blocs bruts de 0,5 à 1,5 m, l'escalier posé dessus | mur taluté appareillé |
| Maison longue, murs | soleil `#e7c396`, `#aa7f52`, `#fcedcc` ; pignon `#534a41`, `#392e23`, `#645d57` | moellons de 0,2 à 0,5 m, chaînes d'angle ; linteaux d'une pièce | plus gris, joints plus marqués |
| Toits des petites maisons | longue `#8c5531`, `#502510`, `#e4b080` ; droite `#ad6e4a`, `#4f3220`, `#d29164` ; bas `#9d613d`, `#643019`, `#dbaa7f` | tuiles canal, tuiles claires isolées, rive à deux rangs | plus rouges ; plus ondulées sur la maison longue |
| Cabanons, murs | haut `#dfbb91`, `#a88358`, `#f4d9b2` ; bas `#e8c194`, `#9b744a`, `#fbe1b8` ; pignon `#75614f`, `#59442d`, `#8a7864` | celui du bas : grosses pierres de 0,3 à 0,7 m, joints clairs au ras ; celui du haut : enduit et moellons mêlés | un seul modèle pour les quatre, moellons de 0,2 à 0,4 m |
| Bois | portail `#513521`, `#261a10`, `#725237` ; volet `#a86f40`, `#623819`, `#b77f50` ; porte `#a66c3c`, `#58391f`, `#be8350` | planches verticales ; portail presque noir, volets et portes miel | portes des cabanons plus grises |
| Murs de soutènement | cour `#b79268`, `#62462a`, `#e7c79d` ; long mur `#7a6349`, `#352718`, `#d5b589` ; bastion `#c49e73`, `#482e15`, `#edcda1` ; niveau 2 `#a07e55`, `#3c2b16`, `#d8b786` ; niveau 7 `#a78661`, `#5f452b`, `#e7c79d` | pierre sèche de 0,2 à 0,5 m, assises irrégulières, joints noirs ; couronnement de pierres plates arrondies de 0,5 à 0,8 m ; gros blocs de 1 m au pied du bastion | pas de modèle ; genre `wall` |
| Escalier | dessus `#ccb196`, `#684f3c`, `#ebd0b6` ; contremarches `#695645`, `#4c3b2d`, `#c9b49b` ; mur `#e2bd92`, `#9f7952`, `#f4d7ad` | marches de deux ou trois blocs, nez arrondi ; mur en blocs taillés de 0,3 à 0,5 m | marches plus nettes, plus brunes |
| Sols de pierre | cour `#616568`, `#524f4d`, `#76797c` ; sentier `#726762`, `#312f1d`, `#ae947f` ; esplanade `#d5b290`, `#675525`, `#e7c9a6` | grandes dalles lisses, grises à l'ombre, sans joint visible à cette distance ; sentier en pavés plats de 0,3 à 0,6 m, herbe entre eux | pas de modèle ; genres `yard` et `path` |
| Terrasses de vigne | herbe `#55502d`, `#313019`, `#938258` ; terre du coin droit `#886339`, `#44351c`, `#bf9663` ; feuilles `#4e441c`, `#22200c`, `#afa76b` | niveaux 3, 4 et 6 : herbe rase, sèche au bord des murs ; coin droit : terre ocre nue ; feuilles vert sombre, bouts jaunes ; ceps bruns tous les 1 à 1,5 m, de 1,1 à 1,5 m de haut en tout | pas de modèle |
| Arbres | olivier `#6f6540`, `#252211`, `#ada479` ; amandier `#c7a274`, `#634720`, `#f8e8cf` ; cyprès `#353410`, `#0e1407`, `#827731` ; lande `#756235`, `#383017`, `#beac81` | oliviers gris-vert de 2,5 à 4 m ; amandiers en fleurs denses de 2,5 à 3,3 m, bois noir ; lande dorée et brune | pas de modèle |
| Fleuve | milieu `#9ab2c9`, `#8eabc7`, `#a4b8cc` ; loin `#8eaac6`, `#89a6c3`, `#96afc9` | eau lisse, sans vague | pas de modèle |
| Lointain | champ `#66767d`, `#445e73`, `#a29a87` ; bourg `#77727c`, `#435a72`, `#c1a79f` ; collines devant `#6b8eb3`, `#668bb0`, `#7493b6`, au fond `#90adcc`, `#88a9cb`, `#98b2cf` | la distance bleuit tout ; murs du bourg rose clair | pas de modèle |

## Les éléments

OshOEz, le 2026-12-28 : quand la photo et le vrai terrain se contredisent, la photo gagne. Aucune ligne n'est donc écartée à cause du lieu.
`Genre` : une forme de `build/dressing.ts`, existante ou à écrire. Les tailles sont lues à l'œil ; l'Architecte les remesure.

### Les bâtiments, les murs et la montée

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Auberge à deux niveaux : portail cintré, trois arcs aveugles, loggia à gauche, porche à droite | centre (383–915, 303–482) | jour | absent | fort | réutiliser | modèle `auberge`, une fois, angle avant gauche vers la vue | non | fait |
| 2 | Tour élancée, plateforme en saillie tournée vers le fleuve, escalier au pied | crête (425–523, 36–265) | jour | absent | fort | réutiliser | modèle `tour`, plateforme à droite | non | fait |
| 3 | Seconde ouverture en haut de la tour, face gauche | (447–455, 45–60) | jour et nuit | absent | faible | code | cadre sombre de 0,5 × 0,8 m, `pane` la nuit | non | à faire |
| 4 | Blocs éboulés et rocher au pied de la tour | (425–445, 230–262) | jour | absent | moyen | réutiliser | `rubble` et quelques `block` de 0,5 à 1 m, `bush` entre eux | non | fait |
| 5 | Maison longue, volet et porte, pignon à fente | gauche (66–265, 358–472) | jour | absent | fort | réutiliser | modèle `maison-longue`, une fois | non | fait |
| 6 | Quatre cabanons : crête, derrière l'auberge, à droite sur le fleuve, en bas à droite | (193–300, 167–237), (730–812, 273–322), (998–1 114, 428–506), (1 205–1 383, 590–710) | jour | absent | fort | réutiliser | modèle `cabanon`, quatre fois ; celui du bas élargi au pignon (`scale` 1 × 0,85 × 1,2) | non | fait |
| 7 | Porte cintrée du cabanon de derrière l'auberge | (793, 312) | jour | absent | faible | plus tard | la porte du modèle est droite ; invisible à cette distance | non | à faire |
| 8 | Longs murs de pierre sèche, sept rangs, un peu courbes, couronnés de grosses pierres plates | voir « Les niveaux » | jour | absent | fort | réutiliser | terrain modelé, puis `wall` de 1 à 2,5 m contre chaque marche ; c'est la silhouette du village, la fiche PDF la nomme en premier | non | fait |
| 9 | Bastion arrondi au bout de la terrasse de l'auberge | (810–970, 465–520) | jour | absent | fort | réutiliser | genre `terrace` ou `wall` en arc de cercle | non | fait |
| 10 | Grande volée d'escalier en diagonale, mur à redans à droite | (770–1 055, 560–740) | jour | absent | fort | réutiliser | modèle `escalier`, une fois ; il coupe les murs des niveaux 2 et 3 | non | fait |
| 11 | Volée haute, six ou sept marches | (950–1 040, 515–555) | jour | absent | fort | réutiliser | modèle `escalier` enterré à moitié | non | fait |
| 12 | Volée basse tournante au pied du bastion ; cinq marches devant le portail | (945–990, 535–555) et (755–820, 482–505) | jour | absent | moyen | code | genre `stairs` prévu pour la Durance, volées de quatre et cinq marches | non | fait |
| 13 | Cour dallée claire de la maison longue à la loggia, qui passe devant le portail | (215–760, 465–482) | jour | absent | fort | réutiliser | genre `yard`, bande de 4 à 6 m | non | fait |
| 14 | Sentier pavé, de l'escalier au cabanon bas, et son esplanade | (1 040–1 240, 635–700), (1 290–1 380, 705–720) | jour | absent | moyen | réutiliser | genre `path`, 1 à 1,5 m, puis `yard` | non | fait |
| 15 | Toits de tuiles brunis, taches de mousse | partout | jour | absent | moyen | code | teinte par pièce dans la fiche de style | non | partiel : pierre réchauffée, tuiles encore rouges |

### Ce qui vit autour des murs

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 16 | Fauteuils, canapé et table en osier sous la loggia | (430–590, 455–477) | jour et nuit | absent | fort | code | genre `wicker` : assise, dossier courbe et accoudoirs de 0,7 m, quatre fauteuils et une table basse | oui | partiel : une table, trois chaises et un banc, sans osier |
| 17 | Grandes jarres et pots de terre cuite, une douzaine, le long de la façade et du bastion | (455, 465), (620–700, 465), (770–800, 470), (870–920, 460) | jour | absent | fort | réutiliser | genre `pot`, 0,3 à 0,8 m | non | fait |
| 18 | Arbustes en pot et massifs au pied de la façade | (610–870, 455–482) | jour | absent | moyen | réutiliser | `pot` avec `bush`, 0,4 à 1 m | non | fait |
| 19 | Plante suspendue et petite treille à l'angle de la loggia ; touffe accrochée près du portail | (605, 420), (630, 450), (775, 433) | jour | absent | faible | réutiliser | genre `vine`, 1,5 m ; un `bush` de 0,3 m au mur | non | à faire |
| 20 | Pots, billot et pierres devant la maison longue ; buisson contre son mur | (165–210, 450), (270, 458) | jour | absent | moyen | réutiliser | trois `pot`, un `bush` de 0,9 m | non | fait |
| 21 | Buissons, pots et pierre de seuil au pied des cabanons de droite et du bas | (1 010–1 060, 490), (1 355–1 390, 690) | jour | absent | moyen | réutiliser | `bush` de 0,4 à 0,8 m, `pot` | non | fait |
| 22 | Grimpante jaune et fleurie sur le mur, à gauche du cabanon bas | (1 235–1 280, 640–690) | jour | absent | moyen | réutiliser | genre `vine`, 1,8 m, teinte paille | non | fait |
| 23 | Rosiers et massifs gris-rose au pied de l'escalier | (965–1 000, 660–690), (1 085–1 110, 625–660) | jour | absent | faible | réutiliser | `bed` et `bush`, teintes grises et roses | non | fait |
| 24 | Rochers dans l'oliveraie | (1 095–1 140, 650–665) | jour | absent | faible | réutiliser | genre `rubble` ou `cairn` | non | fait |

### Vignes, vergers et arbres

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 25 | Vignes en rangs le long des terrasses : ceps bas à tronc nu, houppe de feuilles tombantes, un cep par mètre | niveaux 3, 4 et 6 | jour | absent | fort | code | genre `vineyard` : tronc de 0,5 m en `rod`, touffe de feuilles de 0,6 m, le long d'une `line` ; le code culture `VRC` ne donne aujourd'hui aucun rang de vigne à cette échelle, à vérifier | oui | fait |
| 26 | Vigne palissée du haut, piquets de bois clair tous les deux ceps | niveau 7 (40–650, 215–280) | jour | absent | moyen | code | option de `vineyard` : piquets de 1,3 m | non | fait |
| 27 | Vigne du bas à droite, quatre rangs serrés qui fuient vers le fleuve | (1 210–1 536, 705–850) | jour | absent | fort | code | `vineyard`, quatre lignes parallèles | non | fait |
| 28 | Oliviers gris-bleu : trois gros à l'avant, un groupe entre la maison longue et la loggia, un isolé au-dessus | (735, 645), (1 040, 630), (1 155, 600), (1 085, 715) ; (330, 410), (400, 445) ; (125, 270) | jour | absent | fort | réutiliser | genre `silverOlive`, 2 à 4 m, une quinzaine | non | fait |
| 29 | Verger en fleurs blanches, houppes serrées, tout l'avant | (400–1 200, 670–864) | jour et nuit | absent | fort | réutiliser | genre `almond`, 2 à 3 m, une vingtaine en contrebas ; c'est le premier plan de la photo | non | fait |
| 30 | Un arbre blanc isolé à gauche, sur la terrasse 6 | (25, 280) | jour | absent | faible | réutiliser | `almond`, 2 m | non | fait |
| 31 | Buissons verts et jaunes mêlés au verger | (600–760, 690–850), (90–280, 590–680) | jour | absent | moyen | réutiliser | `bush` de 1 à 1,8 m | non | fait |
| 32 | Cyprès : deux à gauche de la tour, un à droite, cinq sur la pente du fleuve | (350, 190), (372, 190), (722, 262) ; (1 025, 390), (1 305, 520), (1 321, 517), (1 407, 555), (1 517, 670) | jour | absent | fort | réutiliser | genre `cypress`, 3 à 7 m | non | fait |
| 33 | Chênes et pins ronds sur la crête | (30, 160), (90, 175), (150, 168), (622, 247), (685, 265) | jour | absent | moyen | réutiliser | `olive` au vert plus sombre, 3 à 5 m | non | fait |
| 34 | Lande de la crête : buissons bruns, dorés et verts | (0–440, 170–240), (510–720, 235–300) | jour | absent | moyen | réutiliser | `bush` serrés, `tuft` | non | fait |
| 35 | Pente boisée qui descend au fleuve, oliviers et buissons | (1 110–1 536, 420–760) | jour | partiel : les vrais arbres du carreau, à vérifier | fort | réutiliser | arbres du moteur, `olive` et `bush` en complément | non | fait |
| 36 | Grand arbre gris qui ferme le bord gauche | (0–65, 310–460) | jour | absent | moyen | réutiliser | `olive`, 5 m | non | fait |
| 37 | Herbes sèches et fleurs jaunes au pied des murs et entre les rangs | partout | jour | absent | moyen | réutiliser | `tuft`, touffes contre les murs | non | à faire |
| 38 | Branche de fleurs blanches en très gros plan, boutons roses | coin avant gauche | jour et nuit | absent | faible | écarté | effet de l'appareil photo, collé à l'objectif ; le verger du n° 29 vient jusqu'au bord | non | écarté |
| 39 | Deux vraies abeilles : une sur la fleur, une en vol | (330, 700), (543, 667) | jour | présent : l'abeille du joueur | faible | réutiliser | l'abeille du jeu tient ce rôle | non | fait |

### Le fleuve et le lointain

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 40 | Grand fleuve bleu, large, qui tourne vers la gauche au loin | (1 040–1 536, 355–590) | jour | partiel : le vrai Rhône, plus loin que sur la photo (`lieux.md`) | fort | réutiliser | matériau `water` ; élargir et rapprocher la rive au modelage si le lieu ne suffit pas | non | le vrai Rhône, bois de la rive ouverts : plus mince que sur la photo |
| 41 | Berge d'en face : quai bas, alignement d'arbres ronds | (1 180–1 536, 375–490) | jour | partiel | moyen | réutiliser | arbres du moteur en file, `path` clair | non | le vrai lointain, gardé |
| 42 | Bourg ancien, murs roses et clocher | (1 320–1 536, 365–410) | jour | partiel : le vrai bâti | moyen | code | une vingtaine de blocs à toit rose, un clocher de 25 m, si le vrai lieu n'en a pas | oui | le vrai bourg, sans clocher |
| 43 | Plaine en champs verts et blonds, haies | (1 000–1 536, 330–460) | jour | partiel : la vraie plaine | moyen | réutiliser | champs du carreau, `land.crops` en complément | non | le vrai lointain, gardé |
| 44 | Collines bleues en trois plans | (815–1 536, 262–340) | jour | partiel : le vrai relief, à vérifier | fort | réutiliser | le lointain du moteur, brume bleue | non | le vrai lointain, gardé |
| 45 | Lointaine boucle du fleuve et sa rive boisée, à gauche | (930–1 085, 355–400) | jour | partiel | faible | réutiliser | le terrain et l'eau du carreau | non | le vrai lointain, gardé |
| 46 | Ciel bleu, nuages blancs dorés en bas | haut | jour | présent selon l'heure et le temps réels | faible | réutiliser | le ciel du moteur | non | fait |

### De nuit

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 47 | Phare de la tour : lampe vive dans l'ouverture du haut et faisceau doré vers la droite, au-dessus du fleuve | (487, 47), faisceau jusqu'à (840, 20) | nuit | absent | fort | code | une ampoule forte à y 14,7 ; un cône translucide additif de 25 à 30 m, qui s'éteint au bout ; le repère d'arrivée des abeilles | oui | partiel : feu dans l'ouverture, sans faisceau |
| 48 | Lueur sous la plateforme et dans l'ouverture gauche | (450, 52), (492, 78) | nuit | absent | faible | réutiliser | un `bulbs`, un `pane` | non | partiel : dessous de la plateforme éclairé |
| 49 | Deux projecteurs au pied de la tour, la pierre rugueuse éclairée d'en bas | (455, 235), (487, 245) | nuit | absent | fort | réutiliser | deux `lamp` au sol | non | fait |
| 50 | Loggia dorée : trois appliques, murs et meubles éclairés | (400–610, 390–477) | nuit | absent | fort | réutiliser | trois `bulbs` à 1,9 m sur les murs du fond et de côté, une lampe par baie, `spill` sur le sol ; la fiche PDF la nomme | non | fait |
| 51 | Fenêtres de l'auberge : une à gauche en haut, deux à droite en haut, deux à droite en bas, une petite près du portail | façade | nuit | absent | fort | réutiliser | `pane` ; le deuxième volet du haut reste fermé et sombre | non | fait |
| 52 | Trois arcs aveugles éclairés du dedans | (712–770, 360–393) | nuit | absent | fort | réutiliser | une petite ampoule derrière chaque appui, `lit` au fond | non | fait |
| 53 | Applique entre les fenêtres du bas ; lampes au pied du portail et du pilier de la loggia | (823, 433), (763, 470), (600, 475) | nuit | absent | moyen | réutiliser | une `bulbs`, deux `lamp` au sol | non | fait |
| 54 | Porche de droite éclairé | (870–915, 395–465) | nuit | absent | moyen | réutiliser | une `bulbs` sous le toit | non | fait |
| 55 | Maison longue : deux appliques, une lampe au coin du mur, seuil doré | (173, 412), (209, 410), (140, 462) | nuit | absent | fort | réutiliser | deux `bulbs`, une `lamp`, `spill` ; fenêtre et porte restent sombres | non | fait |
| 56 | Cabanons : deux appliques de part et d'autre de la porte, une au pignon des deux de gauche | les quatre | nuit | absent | fort | réutiliser | deux ou trois `bulbs` chacun, une lampe pour les deux de droite | non | fait |
| 57 | Balises au ras des murs : petites lampes posées sur le couronnement ou dans l'herbe, une vingtaine | murs des sept niveaux : (232–455, 262–285), (290, 360), (352, 363), (218, 537), (280, 620), (443, 613), (600, 603), (808, 575), (1 105–1 230, 540–555), (1 190, 763)… | nuit | absent | fort | réutiliser | genre `lamp`, une tous les 5 à 8 m ; c'est ce qui dessine les terrasses la nuit. Elles s'allument **du coteau vers l'aval**, dit la fiche PDF | non | fait |
| 58 | Escalier éclairé marche à marche | (840–1 000, 520–715) | nuit | absent | fort | réutiliser | six à huit `lamp` sur le côté des marches | non | fait |
| 59 | Lanternes au pied des oliviers et au bord du sentier | (942, 695), (1 040, 685) | nuit | absent | moyen | réutiliser | trois `lamp`, dont une sur piquet | non | fait |
| 60 | Lampes dans la vigne et le verger du bas | (1 050, 790), (1 360, 848) | nuit | absent | faible | réutiliser | deux `lamp` | non | fait |
| 61 | Bourg allumé, clocher en lumière | (1 320–1 536, 365–410) | nuit | partiel : les vraies fenêtres | moyen | réutiliser | matériau `building` ; une lampe au clocher du n° 42 | non | le vrai bourg, tel quel |
| 62 | Quai éclairé, longs reflets dorés dans le fleuve | (1 200–1 460, 390–490) | nuit | absent | fort | code | file de points sur la berge ; reflets en traînées verticales dans le matériau `water` | oui | à faire |
| 63 | Points de lumière au fond de la vallée | (930–1 300, 340–370) | nuit | partiel | faible | réutiliser | matériau `building`, en place | non | fait |
| 64 | Ciel bleu nuit, bandes de nuages | haut | nuit | absent : ciel violet | moyen | écarté | OshOEz, le 2026-12-28 : le ciel de nuit du jeu reste tel quel, commun à toute la ligne | non | écarté |
| 65 | Vignes et vergers qui bougent doucement au vent (fiche PDF) | n° 25 à 29 | jour et nuit | présent pour les arbres du jeu | moyen | réutiliser | le vent du moteur, étendu aux feuilles de `vineyard` | non | à faire |

## Le bloc à coller

Écrit le 2026-12-29 pour l'outil de relief (« Conception des haltes 3D ») ; tout est un **choix de l'agent**, à partir du plan. **Dépassé : ce que le jeu dessine est dans `decor.json`**, repris de ce bloc sans les étages 2 à 4. À coller dans `decor.json`, en ajoutant le lieu : `x`, `y`, `heading`, et `land.z`, l'altitude du niveau 0.

- **Le dernier étage de la liste gagne** : garder l'ordre. `up` et le troisième nombre d'un `way` se comptent depuis le niveau 0.
- Chaque étage passe **sous** ses bâtiments et sous l'étage suivant ; seul son bord visible suit la photo.
- Ordre des 24 étages : 1 versant ; 2 vallée ; 3 lit du fleuve ; 4 crête ; 5 verger ; 6 pied du long mur ; 7 niveau 0, pied de l'escalier ; 8 niveau 0 bis ; 9 niveau 1 ; 10 niveau 2 ; 11 niveau 3, ses deux moitiés ; 12 palier haut ; 13 niveau 4 ; 14 cour, niveau 5 ; 15 maison longue ; 16 pente à droite de l'auberge ; 17 et 18 niveau 6, bord et arrière ; 19 et 20 niveau 7, bord et arrière ; 21 cabanon haut ; 22 cabanon de derrière ; 23 grande volée ; 24 volée haute.

```json
{
"land": {
  "line": [[-66,30],[-30,60],[440,60],[500,-680],[290,-680],[-66,-80]],
  "crops": [],
  "levels": [
    {"way":[[24.5,42.1,-7],[6.5,11.2,-1],[-22.5,-38.7,18.1]],"size":120,"fade":45},
    {"up":-52,"fade":110,"line":[[128,80],[128,-40],[102,-110],[76,-200],[76,-330],[120,-540],[230,-1000],[390,-1580],[900,-1580],[740,-980],[640,-640],[600,-300],[620,80]]},
    {"up":-56,"fade":4,"line":[[205,60],[205,-150],[219.6,-276.3],[241.9,-359.4],[259.7,-473.9],[296.3,-645.4],[378.3,-987.4],[492.6,-1487],[722.3,-1486.9],[578.4,-987.3],[483.7,-665.5],[440,-450],[410,-200],[410,60]]},
    {"way":[[-51.3,-41.1,24.5],[-45,-41.1,23.8],[-36.9,-40.5,23.2],[-27.2,-42,22.3],[-21.9,-43.6,21.4],[-14.3,-43.6,20.4],[-7.6,-42.9,18.7],[-1.8,-44.7,17.4],[6.8,-46.5,15.5],[13,-43,13],[18,-39,11]],"size":6,"fade":12},
    {"way":[[-16,21,1.4],[-4,18,1],[6,13.5,-1.6],[18,15,-2.6]],"size":9,"fade":5},
    {"way":[[-13,16.5,3],[-6,14.6,2.8],[0,11,1.8],[3.4,8.8,1]],"size":3,"fade":4},
    {"up":0,"fade":0.6,"line":[[2.4,8.6],[4.4,9.9],[8,8],[8,4],[3,6]]},
    {"up":-2.6,"fade":0.6,"line":[[11,10.5],[13.5,14],[24,13],[32,4],[33,-2],[28,-5],[20,0],[12,6]]},
    {"up":-1.6,"fade":0.4,"line":[[7.6,9.4],[11.9,8.9],[12.9,8.4],[16.3,6.3],[20.5,3.8],[25.8,0.4],[27.4,-2.2],[27.2,-4.2],[23.1,-7.4],[18.6,-3.6],[15,0],[8.9,5]]},
    {"up":0.6,"fade":0.4,"line":[[7.6,7.9],[9.5,6.8],[11.4,6.4],[14.7,4.5],[16.8,3.2],[19.2,1.4],[19.2,-1.4],[18.2,-3.4],[14,-3],[10,3]]},
    {"up":4.1,"fade":0.4,"line":[[-14,14.5],[-9.6,14.2],[-8.2,13.4],[-4.7,12.3],[-0.3,9.6],[1.5,8.2],[3.2,6.3],[10.6,1.8],[12.8,2.2],[16.3,1.1],[18.4,0],[18.9,-4],[21.6,-6.8],[22.5,-10],[16,-10],[10,-6],[4,0],[-10,5],[-18,9]]},
    {"up":5.1,"fade":0.4,"line":[[10.2,0.2],[12.4,-0.6],[14.4,-0.9],[16.1,-2.5],[18.3,-3.9],[19.4,-7.5],[18.6,-9.6],[15,-12.4],[11,-9],[9.6,-3]]},
    {"up":6,"fade":0.4,"line":[[-20,9],[-14.2,11],[-12,11.3],[-9.4,10.5],[-7,9],[-2.5,8.9],[1.3,7.9],[2.5,5.5],[-3,4],[-20,1],[-26,3]]},
    {"up":6.5,"fade":0.3,"line":[[-24,-1],[-19.7,3],[-11.6,4.1],[-6.5,6.5],[-4.3,7.8],[0,5.6],[2.8,3.4],[5.4,1.6],[7.6,0.1],[9.4,-1.8],[10.3,-4],[10.9,-8.8],[4.4,-14.8],[-4,-7],[-14,-6],[-17,-11],[-23,-13],[-27.5,-6]]},
    {"up":6.7,"fade":2,"line":[[-20.6,-2.9],[-17.9,-9.2],[-22.9,-11.7],[-26,-5.4]]},
    {"up":9.2,"fade":2.5,"line":[[10.5,-20],[16,-20.5],[19,-25],[13,-30],[8,-26]]},
    {"up":11,"fade":0.4,"line":[[-36,-10],[-30,-11.1],[-27.2,-12.1],[-20.8,-13.1],[-18.1,-15.1],[-15.3,-17.1],[-6,-18],[0,-17],[5.9,-17.1],[8.3,-18.1],[11.2,-18.1],[12,-20],[6,-26],[-6,-36],[-20,-26],[-38,-20]]},
    {"up":13.4,"fade":4,"line":[[-40,-14.8],[-27.6,-16],[-20.9,-18.2],[-14.6,-21.4],[-8.5,-24.4],[2,-26],[2,-34],[-10,-36],[-24,-24],[-40,-20]]},
    {"up":16.1,"fade":0.4,"line":[[-44,-16],[-33.8,-17.1],[-28.3,-19.1],[-24.6,-21.1],[-19.8,-24.1],[-16.1,-27.1],[-12.1,-30.1],[-7.7,-34.1],[-3,-38],[-6,-43],[-20,-42],[-44,-34]]},
    {"up":17.5,"fade":3,"line":[[-46,-24],[-30,-25.5],[-24,-28],[-18,-30.4],[-14.6,-30.8],[-10.8,-35],[-12,-44],[-24,-46],[-46,-40]]},
    {"up":18.9,"fade":5,"line":[[-46,-25],[-26.6,-23.7],[-23.4,-27],[-26,-44],[-46,-44]]},
    {"up":13.4,"fade":2,"line":[[-2.4,-34],[3.4,-29.6],[8.6,-33],[10,-44],[-1,-44]]},
    {"way":[[4.4,7.4,0],[11.8,3,3.8]],"size":1.2,"fade":0.4},
    {"way":[[12,1.9,4.1],[11.4,0,5.1]],"size":1.6,"fade":0.3}
  ],
  "water": [
    {"up":-54,"line":[[205,60],[205,-150],[219.6,-276.3],[241.9,-359.4],[259.7,-473.9],[296.3,-645.4],[378.3,-987.4],[492.6,-1487],[722.3,-1486.9],[578.4,-987.3],[483.7,-665.5],[440,-450],[410,-200],[410,60]]}
  ],
  "woods": [
    {"line":[[192,-60],[192,-150],[206,-276],[228,-360],[246,-474],[282,-645],[290,-645],[254,-474],[236,-360],[214,-276],[200,-150],[200,-60]],"height":10,"trees":70},
    {"line":[[415,-200],[445,-450],[488,-660],[496,-660],[453,-450],[423,-200]],"height":10,"trees":45},
    {"line":[[56,-14],[110,-20],[120,-150],[60,-120],[46,-50]],"height":5,"trees":60}
  ]
},
"pieces": [
    {"name":"auberge","at":[0,-3.4],"turn":47,"up":6.5,"scale":[1.19,1.05,0.88]},
    {"name":"tour","at":[-16,-34.8],"turn":51,"up":17.5,"scale":0.94},
    {"name":"maison-longue","at":[-21.9,-7.3],"turn":66,"up":6.7,"scale":[1.03,1.05,1.08]},
    {"name":"cabanon","at":[-27.6,-27.4],"turn":62,"up":18.9,"scale":[0.86,1,0.86]},
    {"name":"cabanon","at":[3.4,-34.8],"turn":43,"up":13.4,"scale":[0.8,0.98,0.8]},
    {"name":"cabanon","at":[15.3,-8.1],"turn":49,"up":5.1,"scale":[0.85,1,0.85]},
    {"name":"cabanon","at":[23.1,-2.8],"turn":43,"up":-1.6,"scale":[0.95,1,1.05]},
    {"name":"escalier","at":[8.1,5.2],"turn":31,"up":0,"scale":[1.69,1.29,1.03]}
]
}
```

**Ce qui change par rapport au plan**

| Pièce | Dans le bloc | Pourquoi |
|---|---|---|
| Tour | [−16 ; −34,8], `up` 17,5, échelle 0,94 | avancée sur la même ligne de vue : l'image ne change pas et elle tient dans les 46 m de sol fin. Porte de 1,55 m |
| Cabanon haut | [−27,6 ; −27,4], `up` 18,9 | même raison |
| Cabanon de derrière | [3,4 ; −34,8], `up` 13,4 | même raison |
| Cabanon de droite, cabanon du bas | 4 m de haut | portes de 1,6 m, au lieu de 1,2 et 1,4 m |
| Crête | 41 à 47 m derrière le centre au lieu de 47 à 56 | avancée aussi : la ligne de ciel ne bouge pas |
| Fleuve | eau à −54, rive proche entre 205 et 300 m à droite | la vallée se creuse jusqu'à −52 pour que rien ne le cache |

**Contrôles par le calcul**, avec les fonctions du moteur

| Bâtiment | Écart entre le sol et son pied | Verdict |
|---|---|---|
| Auberge | −0,03 à 0 m | posée |
| Tour | −0,05 à +0,08 m | posée |
| Maison longue | −0,04 à 0 m | posée |
| Quatre cabanons | −0,05 à +0,04 m | posés |
| Escalier | 0 m à la première marche, le dos dans les terrasses | voulu ; le sol dépasse du modèle sur 1 % |

- **Coût** : 14 486 triangles de sol fin, 14 072 sur un carreau plat. La rampe du versant couvre tout le cercle de 46 m : la forme du village ne dépend pas du vrai terrain.
- **Bords d'étages projetés sur la photo** : ils tombent sur ceux de la photo.
- **Essai dans une copie du moteur**, à un lieu provisoire : même composition que la photo.
- **`decor.test.ts` refuse ce bloc en l'état**, pour une raison :
  - toutes les pièces doivent tenir à moins de 23 m du centre (`RADIUS.pieces`) ; la tour va à 39,9 m, le cabanon haut et celui de derrière dépassent aussi ;
  - réglé le 2026-12-29 : dans un village à étages, l'abeille se pose dans une cour ou sur un étage, et le sol fin n'est plus compté comme de l'habillage.

**Ce qui s'écarte encore de la photo**

- L'horizon est environ 40 px plus bas que sur la photo, comme annoncé dans « Le plan ».
- Le cabanon de droite est 33 % plus haut que sur la photo : c'est la règle des portes.
- Là où aucun mur n'est posé, le bord d'un étage montre de la roche grise ; la photo a de la pierre sèche partout.
- Au lieu d'essai, un vrai ruisseau à sec traverse le village : l'outil enlève les routes, pas les ruisseaux. À regarder au lieu définitif.

**Règles pour la suite**

- Plantes, lampes, sols et sentiers de « Les places » : **sans `up`**, ils se posent alors sur le sol. 113 points sur 260 avaient leur ancien `up` à plus de 0,5 m de ce sol. Ceux que cela décale à l'image sont à recaler sur la même ligne de vue.
- Les murs de soutènement suivent les bords du bloc, pas l'inverse.

## Les places

Ce que la photo impose :

- le coteau monte vers la gauche et vers le fond ; le fleuve est à droite, en bas ;
- l'auberge est au centre, au niveau 5, vue par son angle avant gauche ; elle coupe la pente et cache le pied du cabanon de derrière ;
- la tour est seule sur le ciel, à gauche de l'auberge et bien plus haut ; sa plateforme et son phare regardent le fleuve ;
- la maison longue est sur la même terrasse que l'auberge, à sa gauche ; un groupe d'oliviers les sépare ;
- l'escalier est la seule diagonale : il coupe les longs murs horizontaux et arrive sous le bastion ;
- les cabanons s'échelonnent du haut gauche au bas droit ; le dernier est le plus proche de l'œil ;
- le verger blanc ferme tout l'avant, plus bas que le premier mur.

Tirées du plan (relevé du 2026-12-29), en mètres : [droite, devant] ; dans `spots`, le troisième nombre est la hauteur de l'objet. Le premier mot de chaque nom est le numéro de l'élément. `up` est la hauteur du sol au-dessus du niveau 0 ; absent, c'est 0. Les étages et les bâtiments sont dans « Le bloc à coller » ; les contours lus sur la photo restent dans le relevé.

- « Vu » : lu sur la photo, sur un sol à la hauteur `up`. « Supposé » : le pied est caché, ou le tracé complète la photo.
- « Distance supposée » : à hauteur d'œil ou plus haut, calculé hors de l'outil. Ces entrées ont `points3` : [droite, devant, hauteur du sol], puis la taille pour un arbre ou une lampe. La direction est juste, la distance à 10 m près.
- Genres sans forme dans `build/dressing.ts`, ou à vérifier : `vineyard`, `wicker`, `oak`. **À réécrire avant de coller** : ici, un `stairs` est la première ou la dernière marche d'une volée ; le genre attend un seul élément par volée, `line` du pied à la tête, chaque point avec sa hauteur (`litStairs` si elle est éclairée).
- Pour un mur de soutènement, `up` est la hauteur de son **dessus** : il descend de `size` à partir de là.
- Pas de place au sol : n° 3, 7, 15, 19, 37 (partout au pied des murs), 38, 39, 41 à 48, 50 à 52, 54, 56, 61 à 65 ; n° 40 à 45 : directions dans « Le relief ».
- Les pots et massifs de la façade ont été avancés de 2 à 3 m : sur la photo le pied de l'auberge est plus haut que là où le plan le met.

```json
{
"8 mur du niveau 1, dessus (vu)": {"kind":"wall","up":-1.6,"size":0.9,"line":[[12.1,8.9],[12.9,8.4],[16.3,6.3],[20.5,3.8],[25.8,0.4]]},
"8 mur du niveau 2, dessus, de l’escalier à l’olivier (vu)": {"kind":"wall","up":0.6,"size":1.5,"line":[[4.7,8.9],[5.8,8.5],[7.3,7.8],[9.5,6.8],[11.4,6.4]]},
"8 mur du niveau 2, dessus, de l’olivier au cabanon bas (vu)": {"kind":"wall","up":0.6,"size":2.1,"line":[[11.4,6.4],[14.7,4.5],[16.8,3.2],[19.3,1.4]]},
"8 long mur du niveau 3, dessus, à gauche (vu)": {"kind":"wall","up":4.4,"size":1.7,"line":[[-7.8,14.5],[-6.3,13.7],[-4.6,13.1],[-2,11.9]]},
"8 long mur du niveau 3, dessus, jusqu’à l’escalier (vu)": {"kind":"wall","up":4.1,"size":2,"line":[[1.1,9],[4.8,6.8],[9.2,4.4]]},
"8 long mur du niveau 3, prolongé à gauche derrière les fleurs (supposé)": {"kind":"wall","up":4.4,"size":2,"line":[[-9.5,15.2],[-7.8,14.5]]},
"8 mur du niveau 3 à droite, dessus (vu)": {"kind":"wall","up":4.1,"size":1,"line":[[12.8,2.4],[14.8,1.9],[19.5,0.8]]},
"8 mur du niveau 4, dessus, partie nue (vu)": {"kind":"wall","up":5.8,"size":1.5,"line":[[-15.1,10],[-12.7,10.4],[-10,9.4]]},
"8 mur du niveau 4, dessus, derrière la vigne (vu)": {"kind":"wall","up":6,"size":0.8,"line":[[-9.4,10.9],[-7,8.6],[-5.4,8.2]]},
"8 mur du niveau 4, dessus, sous la loggia (vu)": {"kind":"wall","up":6.2,"size":0.8,"line":[[-3.5,9.1],[-2.5,8.9],[1.3,8]]},
"8 petit mur du palier haut, dessus (vu)": {"kind":"wall","up":5.2,"size":1,"line":[[12.4,-0.9],[14.4,-0.9]]},
"8 muret derrière le cabanon de droite et ses pots (vu)": {"kind":"wall","up":5.2,"size":0.4,"line":[[16.1,-3.5],[17.2,-3.5],[18.3,-3.9]]},
"8 mur de la cour, dessus, moitié gauche : un parapet, 0,4 m au-dessus du sol (vu)": {"kind":"wall","up":6.9,"size":0.9,"line":[[-19,3.8],[-11.6,4.2]]},
"8 mur de la cour, dessus, moitié droite : un parapet, 0,7 m au-dessus du sol (vu)": {"kind":"wall","up":7.2,"size":0.9,"line":[[-6.1,7.7],[-3.8,8],[2.8,7.3]]},
"9 bastion, dessus : parapet de 0,7 m (vu)": {"kind":"wall","up":7.2,"size":1.3,"line":[[4.2,5.9],[4.9,5.9],[6.7,5.5],[8.7,3.9],[9.8,2.2],[10.4,-0.3],[9.4,-3.1]]},
"9 bloc bas entre le bastion et le palier (vu)": {"kind":"wall","up":5.2,"size":0.7,"line":[[9.4,0.1],[10.8,0.1]]},
"10 grande volée, première marche (vu)": {"kind":"stairs","line":[[3.4,8],[4.5,8.4]]},
"10 grande volée, dernière marche (vu)": {"kind":"stairs","up":4.1,"line":[[10.7,3.4],[11.3,3.6]]},
"11 volée haute, première marche (vu)": {"kind":"stairs","up":4.1,"line":[[11.5,2.2],[12.6,1.7]]},
"11 volée haute, dernière marche (vu)": {"kind":"stairs","up":5.2,"line":[[10.8,0.6],[12.2,-0.2]]},
"12 volée basse, première marche (vu)": {"kind":"stairs","up":4.2,"line":[[10,1],[11,0.8]]},
"12 volée basse, dernière marche (supposé)": {"kind":"stairs","up":4.8,"line":[[9.4,0.8],[10.1,0.3]]},
"12 marches du portail, première (vu)": {"kind":"stairs","up":6,"line":[[3.8,3.5],[5.1,3.2]]},
"12 marches du portail, dernière (vu)": {"kind":"stairs","up":6.5,"line":[[3,-0.1],[4.3,-0.5]]},
"12 sentier de terre, de la volée basse à la vigne du niveau 3 (vu)": {"kind":"path","up":4.1,"size":3.3,"line":[[10.5,2.4],[9.4,3],[8.4,4]]},
"12 passage du portail au palier haut, au pied du bastion (supposé)": {"kind":"path","up":5.6,"size":1,"line":[[4.4,3.7],[6.4,4.7],[8.6,4.7]]},
"13 cour dallée, de la maison longue à la loggia et au portail (vu)": {"kind":"yard","up":6.5,"line":[[-20.5,-9.2],[-17.3,-5.8],[-13.4,-0.1],[-8.4,6.2],[-3.9,7.6],[2.7,7.6],[4.2,5.6],[6.8,-2.7],[2.5,1.5],[-1.4,5.3],[-4.4,7],[-9.1,2.9],[-14.5,-5.8],[-19.4,-10.5]]},
"14 sentier pavé, de l’escalier au cabanon bas (vu)": {"kind":"path","up":0.6,"size":3.5,"line":[[9.7,6.6],[11.9,5.6],[14.4,3.5],[16.8,1.1],[19.2,-1]]},
"14 esplanade du cabanon bas (vu)": {"kind":"yard","up":-1.6,"line":[[20.2,3.7],[20.8,1.6],[23.2,0.4],[26.2,-2.3],[27,-2.4],[25.8,0.3],[22.8,2.4]]},
"sol dallé en haut de la volée haute (vu)": {"kind":"yard","up":5.2,"line":[[10.8,0.6],[12.2,-0.2],[12.5,-1.5],[10.3,-0.5]]},
"16 fauteuil au bout de la loggia (vu)": {"kind":"wicker","up":6.7,"spots":[[-6.5,1.8,0.9]]},
"16 salon sous la baie de façade (vu)": {"kind":"wicker","up":6.7,"spots":[[-4.7,0.2,0.8],[-4,-0.3,0.7],[-3.2,1,0.7]]},
"16 deux fauteuils au fond, à gauche (supposé)": {"kind":"wicker","up":6.7,"spots":[[-9.6,-1.2,0.7]]},
"17 jarres de la loggia (vu)": {"kind":"pot","up":6.7,"spots":[[-7.5,1,0.7],[-10,-1.2,0.7]]},
"17 pots de la façade, à gauche du portail (vu)": {"kind":"pot","up":6.5,"spots":[[-1.3,4,0.4],[-0.8,3.3,0.3],[0.4,2.2,0.3],[1,1.5,0.4]]},
"17 pots entre le portail et les fenêtres (vu)": {"kind":"pot","up":6.5,"spots":[[3.6,-1.4,0.4],[3.9,-1.4,0.3],[4.2,-1.8,0.4],[6,-3.7,0.4],[6.4,-4.2,0.4]]},
"17 deux grandes jarres du bastion (vu)": {"kind":"pot","up":6.5,"spots":[[7.3,-3.7,0.9],[9,-4.7,0.6]]},
"18 massifs au pied de la façade (vu)": {"kind":"bush","up":6.5,"spots":[[-1,3.6,1.5],[-0.6,3.3,0.7],[0.1,2.6,0.9],[0.4,2.2,0.6],[3.8,-1.4,0.4],[6,-3.7,0.5],[5,-2.7,0.4]]},
"20 pots devant la maison longue (vu)": {"kind":"pot","up":6.7,"spots":[[-19.2,-5.2,0.4],[-17.1,-4.7,0.5],[-16.2,-3.6,0.5],[-16.7,-5.8,0.9]]},
"20 buisson contre la maison longue (vu)": {"kind":"bush","up":6.7,"spots":[[-19.9,-4.7,1.1],[-17.5,-3.1,0.4]]},
"21 buissons du cabanon de droite (vu)": {"kind":"bush","up":5.1,"spots":[[13.6,-3,1.1],[13,-4.4,1.1],[15.5,-3.7,0.8]]},
"21 pots du cabanon de droite (vu)": {"kind":"pot","up":5.1,"spots":[[16.6,-4.1,0.3],[17.4,-4.4,0.6]]},
"21 buissons du cabanon bas (vu)": {"kind":"bush","up":-1.6,"spots":[[23.5,0.4,0.8]]},
"21 pots du cabanon bas (vu)": {"kind":"pot","up":-1.6,"spots":[[25.3,-0.6,0.5],[25.9,-0.8,0.7]]},
"22 grimpante jaune, à gauche du cabanon bas (vu)": {"kind":"vine","up":-1.6,"spots":[[20.3,0.9,2.8]]},
"23 massifs gris-rose au pied de l’escalier (vu)": {"kind":"bush","up":0.6,"spots":[[9.2,5.9,0.9],[10.1,5.2,1.3],[11,4.7,0.9]]},
"23 massif gris près de la première marche (supposé)": {"kind":"bush","up":0.5,"spots":[[3.2,8.9,0.9]]},
"24 rochers de l’oliveraie (vu)": {"kind":"cairn","up":0.6,"spots":[[14.5,2.8,0.6],[15.3,2.4,0.5]]},
"23 rosier dressé entre les rochers (vu)": {"kind":"bush","up":0.6,"spots":[[14.7,1.1,1.2]]},
"25 niveau 4, un rang (vu)": {"kind":"vineyard","up":6,"size":1.1,"line":[[-14.3,9.9],[-12.2,8.9],[-10.5,7.5],[-7.8,6.3]]},
"25 niveau 3, rang avant (vu)": {"kind":"vineyard","up":4.5,"size":1.4,"line":[[-7.6,13.9],[-6.5,13.7],[-4.7,12.8],[-2.6,11.1],[0.5,9.6],[3.6,7.9],[5.8,6.8]]},
"25 niveau 3, rang arrière (supposé)": {"kind":"vineyard","up":4.9,"size":1.4,"line":[[-7.6,12.9],[-7.3,12.3],[-5.5,11.6],[-3.3,12.5],[0.1,9.8],[3.3,9.3],[7.2,7.5]]},
"27 vigne du coin droit, rang 1 (vu)": {"kind":"vineyard","up":-2.5,"size":1.4,"line":[[15.9,8.4],[20.7,5.4],[26.5,1.3]]},
"27 vigne du coin droit, rang 2 (vu)": {"kind":"vineyard","up":-2.7,"size":1.4,"line":[[17.9,8.6],[23.2,4.7],[28.7,0.4]]},
"27 vigne du coin droit, rang 3 (vu)": {"kind":"vineyard","up":-2.9,"size":1.4,"line":[[20.2,8.6],[24,6.1],[29.2,1.9]]},
"27 vigne du coin droit, rang 4 (supposé)": {"kind":"vineyard","up":-3,"size":1.4,"line":[[23.3,8.6],[26.7,6]]},
"25 bande du niveau 1 (vu)": {"kind":"vineyard","up":-1.6,"size":1.5,"line":[[9.6,8.1],[12,8.7],[14.7,6.6],[17.1,5],[21.3,2]]},
"25 vigne du cabanon de droite, rang avant (vu)": {"kind":"vineyard","up":4.2,"size":1.4,"line":[[15.9,0.8],[18,-0.5],[20.4,-1.8]]},
"25 vigne du cabanon de droite, rang arrière (supposé)": {"kind":"vineyard","up":4.3,"size":1.4,"line":[[16.7,-3],[18.9,-3.9],[21.3,-5.5]]},
"28 devant le long mur (vu)": {"kind":"olive","up":1.3,"spots":[[2.3,9.5,3.1]]},
"28 oliveraie du niveau 2 (vu)": {"kind":"olive","up":0.6,"spots":[[11.9,4.5,3],[16.5,1.1,3.3]]},
"28 devant le mur du niveau 2 (vu)": {"kind":"olive","up":-1.6,"spots":[[11.9,8.8,3.4]]},
"28 cour, entre la maison longue et la loggia (vu)": {"kind":"olive","up":6.5,"spots":[[-12.5,-1,4],[-10,0.7,2.5]]},
"28 au-dessus de la maison longue (supposé)": {"kind":"olive","up":13.1,"spots":[[-26,-11.3,2.9]]},
"28 sur le bastion (vu)": {"kind":"olive","up":6.5,"spots":[[9.8,-3.7,2.8]]},
"28 devant le petit mur du palier haut (vu)": {"kind":"olive","up":4.1,"spots":[[14.5,0.6,1.7]]},
"28 à droite du cabanon de droite (supposé)": {"kind":"olive","up":4.6,"spots":[[19.9,-10.2,2.7]]},
"36 bord gauche, deux masses (supposé)": {"kind":"olive","up":7,"spots":[[-24.3,-1.6,5.7]]},
"35 pente à droite (supposé)": {"kind":"olive","spots":[[25.1,-12,2.7],[29.5,-14.5,2.4]]},
"35 pente à droite, plus bas (supposé)": {"kind":"olive","up":-2.5,"spots":[[32.1,-10.8,3.4],[31.6,-7.3,3]]},
"35 broussailles de la pente (supposé)": {"kind":"bush","up":1.5,"spots":[[29.3,-30.4,3.1],[32.3,-33.2,2.3],[31,-25.6,2.3],[27.5,-14.3,3.4]]},
"35 broussailles, plus bas (supposé)": {"kind":"bush","up":-1,"spots":[[36.7,-21.5,3.6],[37,-17.2,2.6],[35.7,-11.2,1.6],[25.2,3.9,1.1],[27.9,2.3,1.5]]},
"29 verger, à gauche (vu)": {"kind":"almond","up":1.2,"spots":[[-2,17.8,2.9],[-3.1,16.4,2.7]]},
"29 verger, à gauche, pied caché (supposé)": {"kind":"almond","up":1.2,"spots":[[-3.9,17.3,2.6],[-0.8,17.3,2.4]]},
"29 verger, au centre et à droite (vu)": {"kind":"almond","up":-2,"spots":[[6.2,12.1,3]]},
"29 verger, au centre et à droite, pied caché ou sous le bord (supposé)": {"kind":"almond","up":-2.3,"spots":[[4.1,10.6,3.3],[8.6,12.4,3],[10.1,13,2.8],[12.3,13.5,2.1],[15.7,13.5,1.8],[18.3,13.5,1.6]]},
"30 arbre blanc isolé (supposé)": {"kind":"almond","up":13.3,"spots":[[-28.8,-8.4,2]]},
"31 buissons jaunes et verts du verger (supposé)": {"kind":"bush","spots":[[1.5,15.4,3.3],[0.1,14.8,2.7]]},
"31 buissons à gauche, au pied du mur du niveau 4 (supposé)": {"kind":"bush","up":4.2,"spots":[[-9.2,16.9,1.5],[-8,16.1,2]]},
"31 buisson contre le long mur, à gauche (supposé)": {"kind":"bush","up":3,"spots":[[-4.6,14.4,0.9]]},
"31 buisson contre le long mur, au milieu (supposé)": {"kind":"bush","up":2,"spots":[[0,11.2,1]]},
"31 buisson contre le long mur, près de l’escalier (supposé)": {"kind":"bush","up":1.5,"spots":[[5.4,7,1.7]]},
"32 deux à gauche de la tour (supposé)": {"kind":"cypress","up":21,"spots":[[-24.5,-35.6,3.6],[-26.2,-44.6,6.6]]},
"32 à droite de la tour (supposé)": {"kind":"cypress","up":16.3,"spots":[[-0.4,-50.5,6.6]]},
"32 deux au-dessus du fleuve (supposé)": {"kind":"cypress","spots":[[37.3,-31.3,3],[38.3,-31.3,3.1]]},
"32 au-dessus du fleuve, plus bas (supposé)": {"kind":"cypress","up":-3,"spots":[[45.2,-33.8,3.2]]},
"32 bord droit (supposé)": {"kind":"cypress","up":-5,"spots":[[38.5,-12.6,2.9]]},
"33 crête, à gauche (supposé)": {"kind":"oak","up":25,"spots":[[-52.1,-45.6,3.1]]},
"33 crête, près du cabanon haut (supposé)": {"kind":"oak","up":22.6,"spots":[[-41.4,-41.6,4.8],[-41.7,-36.1,2.5],[-40.6,-45,4.2]]},
"33 crête, à droite de la tour (supposé)": {"kind":"oak","up":19.5,"spots":[[-8.6,-52.3,2.9]]},
"33 crête, près du cyprès (supposé)": {"kind":"oak","up":17.3,"spots":[[-3.5,-52.1,3.9],[-2,-55.2,4.2]]},
"4 blocs éboulés au pied de la tour (vu)": {"kind":"rubble","up":18,"size":1,"line":[[-19.6,-34.7],[-19,-38.5],[-17.8,-39.2],[-14.2,-37.8]]},
"57 mur du niveau 4 (vu)": {"kind":"lamp","up":5.8,"size":0.3,"spots":[[-11.6,9.6,0.3]]},
"57 long mur du niveau 3, à gauche (vu)": {"kind":"lamp","up":4.4,"size":0.3,"spots":[[-8,14.1,0.3],[-4.6,12.9,0.3]]},
"57 long mur du niveau 3, à droite (vu)": {"kind":"lamp","up":4.1,"size":0.3,"spots":[[-1.2,10,0.3],[4.4,6.6,0.3]]},
"57 mur du niveau 3 à droite (vu)": {"kind":"lamp","up":4.1,"size":0.3,"spots":[[14.8,1.5,0.3],[18.5,0.1,0.3],[20.4,-1.7,0.3]]},
"57 et 60 niveau 1 (vu)": {"kind":"lamp","up":-1.6,"size":0.3,"spots":[[16.2,5.7,0.3],[11.2,8.5,0.3],[18.3,4,0.3]]},
"58 grande volée, bas (vu)": {"kind":"lamp","up":0.6,"size":0.3,"spots":[[5.5,8.3,0.3]]},
"58 grande volée, milieu (vu)": {"kind":"lamp","up":2.4,"size":0.3,"spots":[[7.8,7.8,0.3]]},
"58 grande volée, haut (vu)": {"kind":"lamp","up":3,"size":0.3,"spots":[[9.1,6.8,0.3]]},
"58 pied du mur, près de la volée (supposé)": {"kind":"lamp","up":3.2,"size":0.3,"spots":[[9.3,3.7,0.3]]},
"58 volée basse (vu)": {"kind":"lamp","up":4.4,"size":0.3,"spots":[[10.6,1.9,0.3]]},
"58 volée haute (vu)": {"kind":"lamp","up":4.7,"size":0.3,"spots":[[13.1,-1.6,0.3]]},
"59 oliveraie et sentier (vu)": {"kind":"lamp","up":0.6,"size":0.3,"spots":[[8.4,6.8,0.3],[11.6,5.5,0.3]]},
"60 vigne du bas (vu)": {"kind":"lamp","up":-2.9,"size":0.3,"spots":[[19.6,9.2,0.3]]},
"49 pied de la tour (vu)": {"kind":"lamp","up":18,"size":0.3,"spots":[[-18,-37.2,0.3],[-16.1,-38.5,0.3]]},
"53 pied du portail et du pilier (vu)": {"kind":"lamp","up":6.5,"size":0.3,"spots":[[3.1,-0.5,0.3],[-2,4.9,0.3]]},
"55 coin de la maison longue (vu)": {"kind":"lamp","up":6.7,"size":0.3,"spots":[[-20.7,-3.1,0.3]]},
"8 mur du niveau 6, dessus (distance supposée)": {"kind":"wall","size":1.7,"points3":[[-30,-11.1,11.2],[-27.2,-12.1,11.2],[-20.8,-13.1,11],[-18.1,-15.1,11],[-15.3,-17.1,10.9]]},
"8 mur du niveau 6, à droite de l’auberge, dessus (distance supposée)": {"kind":"wall","size":1.4,"points3":[[5.9,-17.1,11.4],[8.3,-18.1,11.4],[11.2,-18.1,11.4]]},
"8 mur du niveau 7, dessus (distance supposée)": {"kind":"wall","size":1.7,"points3":[[-33.8,-17.1,16.4],[-28.3,-19.1,16.3],[-24.6,-21.1,16.3],[-19.8,-24.1,16],[-16.1,-27.1,15.9],[-12.1,-30.1,15.8],[-7.7,-34.1,15.6]]},
"25 niveau 6, rang avant (distance supposée)": {"kind":"vineyard","size":1.5,"points3":[[-29.6,-13.1,12.1],[-27.2,-14.1,11.6],[-20,-15.1,11.4],[-15.6,-18.1,11.3]]},
"25 niveau 6, rang arrière (distance supposée)": {"kind":"vineyard","size":1.5,"points3":[[-27.6,-16.6,13.1],[-20.9,-18.6,13],[-14.6,-21.6,12.9],[-8.5,-24.1,13]]},
"26 niveau 7, rang palissé avant, piquets de 1,9 m (distance supposée)": {"kind":"vineyard","size":1.9,"points3":[[-34,-19.1,17.3],[-30.4,-20.1,17],[-27.8,-21.6,16.8],[-22.4,-25.1,16.8],[-16.7,-29.1,16.3]]},
"26 niveau 7, rang palissé arrière (distance supposée)": {"kind":"vineyard","size":1.9,"points3":[[-29.7,-27.1,18.1],[-26.2,-30.1,18],[-21.1,-33.1,17.7]]},
"26 niveau 7, au pied de la tour (distance supposée)": {"kind":"vineyard","size":1.4,"points3":[[-13.8,-32.1,16.3],[-10.3,-34.1,16.1],[-5.6,-38.1,15.8],[-0.6,-42.1,15.7]]},
"25 pente à droite de l’auberge, rang du haut (distance supposée)": {"kind":"vineyard","size":1.6,"points3":[[6.1,-20.1,11.8],[10.5,-20.1,11.7]]},
"25 pente à droite, rang du milieu (distance supposée)": {"kind":"vineyard","size":1.6,"points3":[[10.7,-22.1,9.3],[15.1,-22.1,9.3]]},
"25 pente à droite, rang du bas (distance supposée)": {"kind":"vineyard","size":1.6,"points3":[[11.5,-20.1,7.7],[13.9,-23.1,7.7],[19.4,-26.1,7.6]]},
"34 lande de la crête, à gauche (distance supposée)": {"kind":"bush","size":1.2,"points3":[[-45.3,-32.1,20.9],[-40.9,-33.1,21.1],[-35.4,-36.1,21.1],[-40.4,-46.1,24.2],[-51.1,-50.1,25.6],[-57.4,-50.1,25.7]]},
"34 lande, des cyprès à la tour (distance supposée)": {"kind":"bush","size":1.2,"points3":[[-29.7,-40.1,20.3],[-20.7,-38.1,18.9],[-23.3,-48.1,22],[-30.6,-48.1,23.3]]},
"34 lande, de la tour au cyprès (distance supposée)": {"kind":"bush","size":1.2,"points3":[[-14.6,-40.1,18.2],[-9.2,-44.1,17.8],[-2.8,-48.1,17],[-2.4,-54.1,18.4],[-8.8,-52.1,19.9],[-15,-47.1,21.2]]},
"32 cyprès, pente à droite de l’auberge (distance supposée)": {"kind":"cypress","points3":[[18.6,-28.1,8.6,2.2]]},
"35 arbres de la pente, à droite de l’auberge (distance supposée)": {"kind":"olive","points3":[[15.6,-26.1,9.1,2.9],[21,-20.1,6.6,2.2]]},
"57 mur du niveau 7 (distance supposée)": {"kind":"lamp","points3":[[-25.5,-21.1,16.4,0.3],[-22.5,-22.6,16.2,0.3],[-15.4,-27.6,15.9,0.3]]},
"57 mur du niveau 6 (distance supposée)": {"kind":"lamp","points3":[[-19.6,-14.1,11.1,0.3],[-17.2,-15.6,11,0.3]]}
}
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

- Un vrai téléphone : fluidité et mémoire.
- L'écart des bâtiments avec la photo en pixels : comparés à l'œil.
- Une comparaison par un agent qui ne l'a pas construit.
- Dans « Les éléments », les tailles et les nombres sont lus à l'œil ; ceux du plan et du relief les remplacent.
- Les hauteurs du plan : voir la colonne « Sûr ? » du relief.
- La tour, le cabanon haut, celui de derrière, les niveaux 6 et 7 et la crête : direction mesurée, distance supposée.

## Les tours

| Tour | Manques d'effet fort | Faits | Triangles et appels de dessin |
|---|---|---|---|
| 1 | terrain et bâtiments seuls | bloc du plan posé sans la fausse vallée ; bâtiments aux places de la photo | — |
| 2 et 3 | murs, vignes et verger absents ou décalés | tout posé par lancer de rayon depuis les pixels de la photo ; genre `vineyard` | — |
| 4 | crête et oliviers masqués, pierre grise et moellons doublés, herbe verte entre les murs | bois retirés (`cleared`), teinte miel, garrigue jusqu'à la roche | — |
| 5 | la nuit : façades noires, terrasses éteintes | fenêtres, loggia, appliques, feu de la tour, volées et balises des murs | 522 021 et 134 appels, vue droite |
| 6 | budget | gros murs à rangs de 0,36 m, vignes sans ombre portée, plants cachés retirés, bois ouverts au nord et à gauche, lande peinte sur le sol (`heath`) | 445 399 triangles au pire, vue tournée (km 74,4), et 138 appels |
| 7 | oliviers trop verts, taillés en parasol | `silverOlive`, venu de la Durance | inchangé, à 3 000 triangles près |
| 8 | depuis la ligne : une tache brune autour du village et un buisson géant devant le verger | lande fondue sur 14 m, buisson ramené à 2,6 m | inchangé |
| 9 | vol libre : cœur sombre des gros murs visible à leurs angles et à leurs bouts ; ampoule de la tour en l'air au-dessus du replat | cœur retiré, la roche de la terrasse est derrière ; ampoule rentrée dans l'ouverture | vue tournée : 442 329 et 138 ; en vol libre : jamais plus de 435 000 ni 135 |

### Vol libre et arrivée sur la tour

- **Budget en vol libre** : 2 989 872 vues sur ordinateur, la grille d'`outils/budget-villages.mjs` limitée à ce village (tous les 10 m et 5°, à 3 et 8 m de haut). Aucune ne dépasse 435 000 triangles ni 135 appels, seuils sous lesquels l'outil ne donne pas le chiffre exact. `crowd` n'a pas servi. Compté avant le retrait du cœur des murs, qui n'a fait qu'enlever des triangles.
- **L'arrière**, regardé de trois côtés : rien d'ouvert, de troué ni de flottant. Le dos de l'auberge a cinq volets, celui des cabanons une fenêtre ; les terrasses y finissent en roche.
- **Le replat de la tour** est dégagé, et un essai le tient (`coteaux.test.ts`). Son milieu, dans le modèle : [0 ; 13,70 ; 1,65]. Sur le plan : 14,8 m à gauche, 33,8 m derrière, 30,4 m au-dessus du niveau 0 (altitude 198,4 m).
- **Sa taille** : environ 1,5 m de large entre deux rebords de 0,6 m, 2,5 m de long, ouvert au bout, adossé à l'ouverture de la tour. Assez pour se poser, **pas pour une caméra derrière elle** : elle doit se tenir au-dessus ou devant.
- **Où elle se pose** (`ledge` dans `styles.ts`) : [0 ; 13,70 ; 2,6], vers le bout ouvert, `way` 0. **Choix de l'agent** : au milieu, la tour la cachait à la caméra qui la regarde de derrière (`perch.test.ts`) ; de 2,3 à 2,6 devant, tout passe.
- **La vue du replat** : il s'ouvre au cap 324° sur le vrai bourg, le toit de l'auberge et le verger dessous, le Rhône à gauche.

**Assise, le village est en face d'elle** : `faces` `[15, −15]`. Elle est au pied du verger ; au-dessus, l'auberge, ses arcs et la tour qui dépasse du toit. Regardé sur ordinateur et sur un téléphone droit, où la tour est au bord gauche.

### Ce qui reste, comparé à la photo

Du plus gros au plus petit. Aucun ne demande un autre modèle, sauf le mobilier d'osier.

- **Le Rhône** : le vrai, plus loin et nettement plus mince que sur la photo ; pas de quai éclairé ni de reflets la nuit, pas de clocher au bourg d'en face.
- **Les murs** : pierres plus grosses et plus bombées ; sur la photo, des assises fines. C'est le prix du budget.
- **Le verger** : couronnes en boules serrées, un peu roses, mauves la nuit ; pas de branche en gros plan (n° 38, écarté).
- **Les toits** : tuiles rouge brique, sans mousse.
- **La tour** : pas de faisceau la nuit, il demande du code ; pas de seconde ouverture à gauche.
- **La loggia** : table, chaises et banc, sans osier ; le portail reste plus sombre que sur la photo.
- **Le fond à gauche** : la vraie colline, chauve et jaune, derrière la crête.
- **Le ciel de nuit** : violet, commun à la ligne (décidé).
