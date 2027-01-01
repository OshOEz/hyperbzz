# La Confluence des Arches (01-confluence) : fiche d'habillage

Ce que montre la photo, ce que montre le jeu, et le sort de chaque écart. Tenue par le skill `creer-village`. Posé dans le jeu le 2026-12-29 ; « Le lieu », « Les éléments » et « Les places » datent de l'inventaire, avant la pose. Tous les sorts sont des choix de l'agent.

- **Ligne et lieu** : halte de Lyon (`lyon`, « Traboule-Miel »), première gare de Lyon–Valensole, sur la rive gauche du Rhône (842 829 ; 6 518 697), regard 201°, choix de l'agent, voir [lieux.md](lieux.md). « Le lieu », plus bas, mesure l'ancienne place, Bellecour. Le même village est prévu à Vienne (`villages-3d.json`)
- **Bâtiments** (pièce, modèle, crédits) : Auberge des Deux Rives, Tour de la Confluence, maison basse (dix fois, en deux teintes), maison à passage, haute maison à deux toits, arche en ruine (deux fois) ; `village-confluence-{auberge,tour,maison-basse,maison-passage,maison-croupe,arche}.glb`. `traboule` et `maison` ne servent plus : chaque modèle de plus coûte au moins deux appels de dessin, et la vue tournée en demandait 153 pour 150. Depuis le 2026-12-30, une teinte de plus ne coûte rien ; la maison basse est à 1 500 triangles, et la pire vue tournée à 443 170 triangles et 148 appels. 260 crédits : 120, puis 140 le 2026-12-29 pour quatre pièces refaites avec nano-banana-3 depuis la photo recadrée
- **Fond** : le vrai Rhône et la ville à l'horizon, pas le grand fleuve sauvage de la photo ; seuls les bâtiments au pied du village sont enlevés, et ceux de derrière, à gauche, sont cachés par de grands chênes (OshOEz, 2026-12-29)
- **Dernière comparaison** : 2027-01-01, `--place 2.2,50.2,15.6,2.5,15.3 --ciel soleil` puis `nuit`, à l'œil, à côté de la photo ; le 2026-12-29, à l'ancienne échelle, repères des bâtiments à 1 à 10 px sur 1 536 au calage des échelles
- **Plan plat** : `referentiel/villages/confluence.json`, pour les autres haltes de la région, facteur 1,7 (porte de la maison de façade : 1,04 m dans le plan, 1,75 m posée, choix de l'agent). Sans le fleuve ni la butte ; les deux maisons du fond et la haute maison, plus grandes sur la photo, gardent des portes de 2,6 à 2,9 m
- **Échelle du village posé** : facteur 1,7, sur place au bord du Rhône, quitte à effacer du décor réel (OshOEz, 2027-01-01) ; porte de la maison de façade : 1,77 m. Choix de l'agent : le village recule de 13 m vers la terre et de 12 m vers l'arrière, pour qu'aucune maison ne soit dans l'eau et que la gare garde son sol ; `land.reach` à 62 m, sans quoi la berge est taillée dans les carrés de 10 m du carreau et le fleuve grimpe dessus. Partent en plus le petit bâtiment courbe de devant et un immeuble de 19 m ; restent le fleuve, le tube et la piscine du quai. « Ce que l'agent a choisi en posant » et « Les tours » datent de l'ancienne échelle, sauf mention
- **Budget au facteur 1,7** : en vol libre, 416 249 triangles et 139 appels au plus (29 957 vues) ; vue tournée depuis la voie, à moins d'un kilomètre : 405 028 et 142 sur lyon-valensole, 447 436 et 138 sur chalon-lyon, 449 385 et 139 sur roanne-lyon. **Il ne reste rien à ajouter** sur ces deux dernières

## Les pièces

Ouvertes une par une, de jour et de nuit, puis marges mesurées au pixel sur le fond gris (images de 1 024 px).

| Pièce | Plus petite marge jusqu'au bord | Coupée | À refaire | Crédits de 3D |
|---|---|---|---|---|
| 01 Auberge des Deux Rives | 121 px | non | non | 30 |
| 02 Tour de la Confluence | 121 px | non | non | 30 |
| 03 Maison de traboule | 121 px | non | non | 30 |
| 04 Passage voûté | 121 px | non | non | 30 |
| **Total** | | **aucune** | **0 crédit** | **120** |

- Pour la 3D, prendre les images **de jour** : celles de nuit ont un liseré bleu de détourage, et leurs halos sont posés sur des volets fermés.
- Chaque pièce n'est vue que de trois quarts : Meshy inventera l'arrière et le côté gauche.
- Écarts entre les pièces et la photo : la maison n'a aucune fenêtre sur le côté (n° 20) ; le passage est un tunnel profond à trois marches, alors que les arches de la photo sont minces et sans marches (n° 7) ; l'auberge n'a pas le patio que la photo montre dans son toit (n° 22).

## Le lieu : ce que disent les données

La gare est en hauteur, **pas le village**. Mesuré sur les vrais carreaux, avec les fonctions du moteur :

| Mesure | Lyon | Vienne, pour comparer |
|---|---|---|
| Sorte (`villages.json`) | clairière : planchers à 0,23 à 0,46 m du sol (`air` dans `sites.json`) | lampion : planchers suspendus, 32 m de vide sous l'auberge |
| Hauteur de la ligne au-dessus du sol | 31 m ; l'engin descend 30 m | pas d'engin |
| Dénivelé du sol, dans 17 m puis 45 m autour du village | 1,0 m puis 1,7 m | 22 m puis 53 m |
| Bâti, route large, eau dans ces 45 m | aucun ; quatre arbres, à 38 m et plus ; un sentier | arbres et bâti |
| Eau la plus proche | 276 m à l'ouest-nord-ouest (la Saône), 372 m à l'est-sud-est (le Rhône) | non mesurée |

Aujourd'hui, le jeu montre à Lyon, en planches : la terrasse de l'auberge, **trois** maisons-ruches sur les sept places, la tour de l'engin, sa cabine et son contrepoids.
L'emblème de Lyon est `passage`, « un passage voûté qui ne mène nulle part » (conception des villages, section 3) : c'est la pièce 04. Il n'a pas encore de dessin, et n'est pas affiché.

## L'organisation

- **Ce qui commande** : une place claire et vide au centre. L'auberge la ferme au fond à gauche, de biais, et la tour au fond à droite. La tour est seule à dépasser l'horizon.
- **Côtés** : à gauche, une grappe serrée de six volumes, dont le passage ; à droite, une maison seule ; derrière, un second rang de cinq maisons ; devant, des rochers et des buissons.
- **Arrivée** : deux chemins montent à la place, la ruelle pavée à gauche, le sentier de terre depuis les arches à droite.

Liaisons :

- la ruelle passe sous la chambre jaune, entre la maison gauche du passage et la maison étroite ; un muret bas la borde à gauche ;
- la maison de façade, la maison étroite et la maison blanche s'alignent en escalier, toits en contact ;
- le chemin dallé va de la ruelle au bout gauche du muret, au pied de la maison de façade ;
- le muret en arc entoure un olivier et sépare la place du talus ;
- le sentier passe entre le muret et la maison de droite, longe les rochers, puis les arches ; dix lanternes le suivent, depuis la place ;
- le bâtiment bas relie l'auberge à la tour ; les murs en ruine relient la tour à la maison de droite ;
- l'arche droite est devant l'arche gauche ; elles ne sont pas sur une même ligne.

**Vu, mais hors du plan** : le fleuve occupe toute la droite et passe derrière la tour ; sa pointe boisée est à droite de la tour, la rive habitée à gauche.

**Caché** : le pied de sept maisons, celui du cyprès et des grands arbres, le bord gauche de la grappe derrière les fleurs floues, l'arrière de tout. **Supposé** : que la ruelle rejoint la place derrière la grappe, et que le mur haut en ruine continue derrière l'arbre.

## Le plan

- **Relevé** : `docs/villages/releves/01-confluence.json` ; depuis `explorations/e6-atelier` : `node plan.mjs ../../docs/villages/releves/01-confluence.json ../../fabrique/bruts/plans/01-confluence`
- **Erreur** : 5,6 px sur 63 repères, 16,2 px sur 20 contrôles. Le pire repère est à 11 px. Cinq contrôles passent 20 px (23 à 36), tous sur les toits de la maison blanche, de l'étroite, de celle de façade et de celle à appentis : bien lus, laissés ; ces toits n'ont ni la forme ni l'angle calculés
- **Cadrage de la photo** (`--place`) : `1.3,29.5,9.2,2.5,15.3`, champ 41,8°
- **Horizon** : lu à 25 px, retrouvé à 123 px. La photo est dessinée comme par un objectif plus long : à 25° de champ, l'horizon tombe à 24,5 px et les contrôles à 14,9 px. Le plan garde le champ du jeu : il vaut
  pour la vue du jeu, et serre la profondeur. À 25°, la maison de façade passerait de 9,5 à 16,1 m devant, et la haute maison de 13,8 à 17,5 m derrière
- **Sol** : plat, tout à la hauteur 0. Tailles en largeur × hauteur × profondeur, toit compris, en mètres

| Bâtiment | Place [droite ; devant] | Angle | Taille du modèle | Taille sur la photo | Hauteur à donner | Écart retenu, et pourquoi |
|---|---|---|---|---|---|---|
| auberge (`auberge`) | [-4,1 ; -6,2] | 36° | 8,6 × 4,7 × 4,3 | 9,8 × 5,1 × 7,2 | 6 | porte cochère de 2,5 m : elle n’est pas à l’échelle d’une porte de maison. Le corps de la photo est plus profond, à cause du patio |
| tour (`tour`) | [6,7 ; -6,6] | 44° | 2,6 × 14 × 5 | 1,8 × 11,7 × 3,3 | 10,2 | sur la photo la tour fait 2,3 fois l’auberge ; à ces deux hauteurs, 1,7 fois. Voir « Ce qui ne passe pas » |
| maison de droite (`maison`) | [8,3 ; 2,3] | -49° | 2,7 × 4,6 × 2,5 | 3,4 × 3,5 × 3,4 | 5 | porte 1,77 m. La maison de la photo est aussi large que haute ; le modèle est 1,7 fois plus haut que large |
| maison de façade (`maison`) | [-4 ; 9,5] | 19° | 2,7 × 4,6 × 2,5 | 2,7 × 3,6 × 2,3 | 4,1 | porte 1,44 m, trop basse |
| maison étroite (`maison`) | [-5,2 ; 8,5] | 26° | 2,7 × 4,6 × 2,5 | 2,3 × 3,7 × 1,7 | 3,6 | porte cachée par la maison de façade ; elle la traverse de 0,6 m |
| maison blanche (`maison`) | [-7,5 ; 2,7] | 20° | 2,7 × 4,6 × 2,5 | 2,3 × 3,6 × 2,1 | 3,8 | ni pied ni porte visibles ; angle peu sûr |
| maison gauche du passage (`maison`) | [-10 ; 6,9] | 46° | 2,7 × 4,6 × 2,5 | 2,2 × 3,4 × 2 | 3,6 | ni pied ni porte visibles ; toit croisé que le modèle n’a pas |
| maison basse à cheminée (`maison`) | [-11,6 ; 4,2] | 59° | 2,7 × 4,6 × 2,5 | 3 × 4,5 × 2,8 | 4,9 | trois repères, tous sur le toit : hauteur peu sûre |
| maison à appentis (`maison`) | [-17 ; -15,4] | 33° | 2,7 × 4,6 × 2,5 | 3,7 × 2,5 × 2,2 | 4,1 | traverse la haute maison ; la photo la montre devant |
| haute maison (`maison`) | [-16,1 ; -13,8] | -1° | 2,7 × 4,6 × 2,5 | 5,4 × 6,9 × 4,9 | 8,1 | fenêtres de la photo : 1,1 m environ, donc une grande maison et pas une petite agrandie |
| maison du fond gauche (`maison`) | [-8,8 ; -17,2] | 51° | 2,7 × 4,6 × 2,5 | 4,5 × 6 × 4,1 | 6,9 | même remarque |
| maison du fond droit (`maison`) | [0,9 ; -11,8] | -33° | 2,7 × 4,6 × 2,5 | 5,3 × 6,1 × 4,3 | 7,5 | même remarque ; touche l’auberge de 0,1 m |
| maison derrière la tour (`maison`) | [9,2 ; -6,7] | 33° | 2,7 × 4,6 × 2,5 | 2,5 × 4 × 2,3 | 4,2 | trois repères, tous sur le toit ; à 0,2 m de la tour |
| passage (`traboule`) | [-7,4 ; 7,5] | -1° | 2,6 × 3,2 × 3,6 | 1,7 × 1,9 × 2,2 | 2 | arche seule : 1,1 m de large au sol. La chambre au-dessus n’a pas de modèle |
| arche gauche (`traboule`) | [8,3 ; 10,9] | 18° | 2,6 × 3,2 × 3,6 | 1,7 × 1,9 × 2,3 | 2 | la photo ne montre que 0,8 m d’épaisseur |
| arche droite (`traboule`) | [9,4 ; 12,1] | 24° | 2,6 × 3,2 × 3,6 | 2 × 1,9 × 2,5 | 2,2 | même remarque ; 1,6 m devant l’arche gauche, qu’elle traverse à cause de la profondeur du modèle |

Aucun écart n'est retenu ici : la colonne dit ce que les chiffres cachent, les arrangements suivent.

**Ce qui ne passe pas** (propositions de l'Architecte, choix de l'agent ; les chiffres du plan ne sont pas changés) :

| Constat | Arrangement proposé |
|---|---|
| **Promontoire rendu plat** : les arches sont plusieurs mètres plus bas que la place, d'une hauteur que la photo ne donne pas. Le plan plat les rapproche de l'appareil et les rapetisse : 2 m de haut, à [8,3 ; 10,9] et [9,4 ; 12,1]. Calculées 4 m plus bas, elles font 2,8 et 3 m, à [11,1 ; 2,4] et [12,6 ; 4,1] ; 6 m plus bas, 3,2 et 3,4 m, à [12,6 ; −1,8] et [14,3 ; 0,2] | Garder les places du plan plat, qui gardent l'image vue de l'avant, et la fin du sentier. Ne pas les reculer aux places calculées plus bas : sur un sol plat, elles y toucheraient presque la maison de droite. Une abeille y passe ; si elles semblent petites de près, les monter à 2,5 m sur place |
| **Même cause** : les rochers, le talus, la grève, les blocs ronds et les lanternes du bas sont rapprochés aussi. La falaise sous la maison de droite n'a plus de place : elle n'est pas dans le plan | Garder leur ordre : muret, rochers, sentier, arches, grève. Lanternes toutes à la même hauteur, 0,6 à 0,7 m, au lieu de 0,3 à 0,7 |
| **Haute maison, maisons du fond gauche et droit** : portes de 2,9, 2,5 et 2,6 m | Garder la hauteur, qui fait le second rang. Tourner le modèle d'un demi-tour : sa face à porte passe derrière, sa face nue vers la place, avec des fenêtres `window` à taille humaine. Pour la haute maison, enduit de pierre |
| **Maison de façade** : porte de 1,44 m, et c'est la plus proche | 5 m de haut, comme la maison de droite (porte 1,76 m) ; ou 4,6 m au moins (porte 1,62 m) |
| **Portes de moins de 1,6 m** : étroite et gauche du passage 1,26 m, blanche 1,34 m, à appentis 1,43 m, derrière la tour 1,47 m | Ces portes ne se voient pas sur la photo : même demi-tour, sans changer la hauteur, qui donne l'escalier des toits |
| **Tour trop basse à côté de l'auberge** : une échelle unique ne rend pas leurs deux formes | Tour 11,7 m, auberge 5,5 m : 2,1 fois au lieu de 1,7 |
| **La maison à appentis traverse la haute maison** (1,9 m), alors qu'elle est devant | [−14,3 ; −9], angle inchangé : même direction depuis l'appareil |
| **La grappe** : façade et étroite se traversent de 0,6 m. Les façades disent un angle de 19 à 26°, les toits 35° ou plus | 30° pour façade, étroite et blanche ; façade [−3,8 ; 9,9], étroite [−4,8 ; 8,2], blanche [−7,4 ; 2,7], passage [−7 ; 7,8], gauche du passage [−9,3 ; 7,3]. Les murs se touchent alors à 0,2 m près, comme sur la photo. À recalculer si la maison de façade passe à 5 m |
| **La maison du fond droit touche l'auberge**, celle derrière la tour est à 0,2 m de la tour | [1,2 ; −12,6] et [10 ; −8,2] |
| **Les deux arches se traversent** (0,9 m) : le modèle est un tunnel de 2,3 m, la photo une arche de 0,8 m | Couper le modèle à 0,8 m derrière sa face avant (n° 7) ; les places restent bonnes, avec 0,8 m entre les deux |
| **Hors du cercle de 17 m** : haute maison 21,2 m, maison à appentis 22,9 m (16,9 m une fois avancée), maison du fond gauche 19,3 m | Le sol est libre jusqu'à 38 m à Lyon : élargir le cercle à 24 m pour ce village. À valider par OshOEz ; sinon, retirer d'abord la maison du fond gauche |
| **Au-delà de 45 m** : le grand cyprès et trois grands arbres, dont le pied est supposé ou très loin | Les ramener derrière les maisons, dans la même direction, en gardant leur sommet : cyprès [−16,1 ; −18,4] 9,8 m ; arbres [−23 ; −16,9] 7,9 m, [−13,4 ; −16,9] 7 m, [−5,6 ; −23,1] 7,7 m |
| **Décisions écrites** : `sites.json` prévoit sept maisons de 3,2 × 3,2 m à 5,5 m au moins l'une de l'autre ; ici onze maisons, dont une grappe en contact | Question 4 de la fiche, toujours ouverte. Le plan suppose un village posé au sol, comme à Valensole |
| **La tour de l'engin** (plus de 30 m) n'est pas dans la photo | Question 3. Sa place n'est pas dans ce plan |

## Les matières

Couleurs lues sur la photo de jour, au soleil du soir : elles contiennent sa lumière chaude. Tailles tirées du plan, à 20 % près.

| Surface | Moyenne, sombre, claire | De quoi elle est faite | Ce que le modèle montre d'autre |
|---|---|---|---|
| Auberge, murs | soleil `#e2a264`, `#a16a36`, `#ecb57a` ; ombre `#9e6f4f`, `#926648`, `#a87959` | enduit ocre, nuages de teinte de 0,3 à 1 m ; angles en pierres de 0,2 à 0,4 m, un bandeau par étage, soubassement de pierre de 0,3 m | même enduit, teinte plus unie, sans salissure en bas |
| Maisons roses, murs | façade `#dd9476`, `#c97e61`, `#e8bb9e` ; droite au soleil `#e9a17b`, `#d37c51`, `#f0b28f` ; droite à l'ombre `#9a644f`, `#63442b`, `#a17861` | enduit rose orangé, taches plus claires et plus rouges de 0,2 à 0,8 m | rose plus froid et uni ; côtés et arrière sans fenêtre |
| Chaînes d'angle et encadrements | `#d6b190`, `#a6856b`, `#eac9a8` | blocs de 0,15 à 0,3 m, une longue et une courte en alternance | présents, plus blancs |
| Mur au-dessus du passage | `#af7648`, `#8d5f3d`, `#f1af69` | enduit ocre jaune ; rang de pierre au-dessus de l'arc ; claveaux de pierre blonde, sans brique | le modèle du passage a des claveaux de brique et pas d'enduit |
| Maison blanche | `#e5bc9a`, `#a37659`, `#f0cba9` | enduit clair, un petit jour carré dans le pignon | rose |
| Haute maison | `#ad8766`, `#957151`, `#bd9d7e` | pierre et enduit usé mêlés, mur droit enduit plus clair, plante grimpante à l'angle gauche | rose |
| Toits | auberge `#9a5432`, `#551c0a`, `#dd9a6f` ; droite `#934e2d`, `#4e180a`, `#d28c5e` ; vieux toit `#7c452b`, `#421f0f`, `#e3946a` | tuiles canal en rangs de 0,2 m, tuiles claires et sombres mêlées, creux presque noirs, rive de tuiles plus grosses | maison : tuile rouge vif et unie ; auberge proche de la photo |
| Tour | soleil `#ebc8a1`, `#d9ad7e`, `#f5dcbb` ; ombre `#8b6f56`, `#7a5e45`, `#967f68` ; cordons `#745037`, `#69462f`, `#917259` | moellons irréguliers de 0,2 à 0,5 m, joints à peine visibles ; quatre cordons d'un rang de brique ; pied élargi | assises droites et régulières, joints marqués ; quatre cordons aussi, mais plus bas ; pied droit |
| Arches | pierre `#d3a370`, `#b78754`, `#e7bf8f` ; claveaux `#bb774a`, `#733817`, `#dfb489` | blocs taillés de 0,15 à 0,3 m ; claveaux alternés, deux ou trois briques puis une pierre ; dessus cassé, couvert d'herbe | claveaux de brique groupés par endroits ; dessus plat avec quatre blocs ; trois marches |
| Muret en arc | `#c69d74`, `#7d5938`, `#eccba3` | moellons de 0,1 à 0,25 m en rangs, joints sombres, dessus en dents de 0,2 m | pas de modèle ; genre `wall` |
| Murs en ruine | `#6f5743`, `#292510`, `#8c7055` | mêmes moellons, à l'ombre, pierres tombées au pied | pas de modèle |
| Place | `#dcbea8`, `#a78873`, `#ead3c1` | terre pâle et tassée ; dalles visibles surtout près des lanternes et la nuit, cailloux de moins de 0,1 m ; bord sans bordure, mangé par l'herbe | pas de modèle ; genre `yard` |
| Ruelle | ombre `#504138`, `#302217`, `#6f5f55` ; soleil `#c49d77`, `#6d5528`, `#e7c2a6` | pavés plats irréguliers de 0,15 à 0,35 m, joints creux et sombres | pas de modèle |
| Chemin de la maison de façade | `#d3ac8e`, `#402c0d`, `#e5c6ab` | dalles de 0,2 à 0,5 m, terre entre elles, herbe sur les bords | pas de modèle |
| Sentier | `#97744c`, `#33280b`, `#e4bc9b` | terre sableuse, touffes d'herbe jusqu'au milieu | pas de modèle |
| Rochers | soleil `#9f836c`, `#533f30`, `#d5bea8` ; ombre `#54463a`, `#0c0904`, `#847060` | calcaire gris à fentes dans la longueur, taches de lichen orange de 0,1 à 0,3 m, mousse dans les creux | pas de modèle |
| Grève | `#967e70`, `#594943`, `#ead0be` | sable gris rosé, galets, blocs ronds de 0,4 à 1 m | pas de modèle |
| Plantes | arbres `#524719`, `#292207`, `#9e8b45` ; oliviers `#554e31`, `#221f0c`, `#a18f62` ; herbes `#7a6229`, `#40360b`, `#bd9f75` | arbres vert jaune ; oliviers gris-vert ; herbes sèches semées de fleurs blanches et roses | pas de modèle. Aucune lavande sur la photo |
| Portes et volets | `#6b3f21`, `#452713`, `#875533` | planches verticales de chêne brun | même brun |

## Les éléments

« Attend OshOEz » : le sort écrit est une proposition ; il dépend d'une question de la section suivante. `Genre` : une forme de `build/dressing.ts`. Ces genres ne servent aujourd'hui qu'au village d'arrivée.

### De jour

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Place claire devant l'auberge, en grandes dalles irrégulières usées, bord mangé par l'herbe | centre | jour | absent | fort | code | genre `yard` pour le fond ; dalles : un genre `paving`, polygones irréguliers de 0,4 à 0,9 m à plat dans `earth`, joints plus sombres, moins nombreux vers le bord | non | à faire |
| 2 | Ruelle pavée qui sort du passage et descend vers l'avant | gauche, devant le passage | jour | absent | fort | code | `paving` le long d'une ligne, 1,6 à 2 m de large | non | à faire |
| 3 | Chemin dallé devant la maison rose de gauche, jusqu'à la place | avant gauche | jour | absent | moyen | code | `paving`, 1,5 m de large, dalles plus rares, terre entre elles | non | à faire |
| 4 | Sentier de terre qui descend de la place aux arches | centre droit | jour | absent ; des planches relient les maisons | fort | réutiliser | genre `path`, 1,2 m, sans ornières (`size` sous 2) ; les lanternes du n° 48 le suivent | non | à faire |
| 5 | Muret de pierres en arc, à demi écroulé, autour d'un olivier | centre, devant la place | jour | absent | fort | réutiliser | genre `wall`, de 0,5 à 1,1 m : plusieurs tronçons de hauteurs différentes, pour le profil en ruine | oui | à faire |
| 6 | Murs ruinés en équerre, sur deux niveaux, au pied de la tour | droite de la place | jour | absent | moyen | réutiliser | `wall`, deux tronçons de 0,6 et 1,2 m | oui | à faire |
| 7 | Deux arches antiques côte à côte, pierre blonde, claveaux de brique, dessus cassé et herbu | avant droit, au bord de l'eau | jour | absent ; l'emblème `passage` n'est pas affiché à Lyon | fort | réutiliser | pièce 04, deux fois, comme le demande la fiche PDF. Elle est environ trois fois trop profonde : essayer à l'étape 3 de n'en garder que l'avant (`batiment.mjs --cut`). Si la coupe laisse un trou : arche en `block`, claveaux posés comme dans le genre `door` | oui | à faire |
| 8 | Herbe et touffes sur le dessus des arches | arches | jour | absent | faible | réutiliser | `tuft`, six à dix, accrochées à la pièce par `on` | non | à faire |
| 9 | Passage sous la maison jaune : arc de pierre, voûte, chambre au-dessus avec fenêtre à volets | gauche | jour | absent | fort | plus tard | la « traboule » du nom. Version simple maintenant : pièce 04 entre deux pièces 03, et au-dessus une chambre en `block`, un toit de tuiles comme celui du genre `awning`, une fenêtre `window` | oui | à faire |
| 10 | Maison rose de façade : deux fenêtres, porte ronde, chaînes d'angle blanches | avant gauche | jour | absent ; une maison-ruche | fort | réutiliser | pièce 03 telle quelle | non | à faire |
| 11 | Maisons serrées contre le passage : une rose à gauche, une étroite au milieu, deux basses derrière, toits à des hauteurs différentes | gauche | jour | absent | fort | réutiliser | pièce 03, trois ou quatre fois, tournée, mise à 0,8 à 1,1 fois sa taille, murs en contact | oui | attend OshOEz |
| 12 | Haute maison de pierre blonde, à deux toits | arrière gauche | jour | absent | moyen | réutiliser | `village-valensole-maison.glb`, déjà en pierre : à regarder à côté des autres avant de choisir ; sinon pièce 03 | oui | attend OshOEz |
| 13 | Petite maison rose à appentis, entre la haute maison et le passage | gauche, au milieu | jour | absent | faible | réutiliser | pièce 03 à 0,75 fois sa taille ; appentis : genre `awning` | non | attend OshOEz |
| 14 | Trois maisons roses derrière l'auberge et derrière la tour | arrière | jour | absent | moyen | réutiliser | pièce 03, trois fois | non | attend OshOEz |
| 15 | Maison rose de droite, seule au bord du rocher | droite | jour | absent ; une maison-ruche | fort | réutiliser | pièce 03. Elle ferme la place à droite : elle passe avant les n° 11 à 14 | non | à faire |
| 16 | Bâtiment bas à deux portes rondes, toit de tuiles | entre l'auberge et la tour | jour | absent | moyen | code | murs en `block`, deux portes comme le genre `door`, toit de tuiles comme `awning`. À demi caché par la tour | oui | à faire |
| 17 | Tour carrée de pierre à cordons de brique, dalle en porte-à-faux | droite de la place | jour | partiel : la tour de l'engin, en planches | fort | réutiliser | pièce 02. Environ trois fois l'auberge, soit 12 à 15 m (estimé à l'œil). Sa place et son rôle dépendent de la question 3 | non | attend OshOEz |
| 18 | Six cheminées de pierre à chapeau de tuile | toits | jour | absent | moyen | réutiliser | genre `chimney`, hauteurs variées | non | à faire |
| 19 | Lucarnes et petits jours ronds dans les pignons | maisons | jour | absent | faible | code | un carreau sombre de 0,2 à 0,3 m et un cadre en `block`, un par pignon visible | non | à faire |
| 20 | Fenêtres sur les côtés des maisons | maison de droite, passage | jour | absent | moyen | réutiliser | genre `window`, en brun : sa couleur de volet est celle de Valensole (`SHUTTER`) | oui | à faire |
| 21 | Arcature aveugle, corniche à modillons, bandeau, chaînes d'angle | auberge | jour | absent ; un mur de planches | moyen | réutiliser | déjà dans la pièce 01 | non | à faire |
| 22 | Patio ouvert dans le toit de l'auberge | derrière la façade | jour | absent | faible | plus tard | la pièce 01 ne le montre pas ; il ne se voit que d'en haut. Rien maintenant | oui | à faire |
| 23 | Plantes grimpantes | haute maison de pierre, angle droit de l'auberge, maison basse de gauche | jour | absent | moyen | réutiliser | genre `vine`, trois, deux sans fleurs roses | non | à faire |
| 24 | Pots de terre cuite plantés | portes de la maison de droite et du bâtiment bas, pied de la tour, maison rose de gauche | jour | absent | moyen | réutiliser | genre `pot`, sept environ | non | à faire |
| 25 | Grosse jarre ronde couchée | devant le bâtiment bas | jour | absent | faible | code | trois `rod` de terre cuite emboîtés, 0,7 m | non | à faire |
| 26 | Arbres verts en boule, de 3 à 4 m | bord gauche de la place, devant et derrière la maison de droite | jour | absent | fort | réutiliser | l'`orchard` de `dressing.ts` avec un vert franc : une ligne de couleur de plus à côté de `olive` ; sept environ | non | à faire |
| 27 | Oliviers et arbustes gris-vert | dans le muret en arc, devant le passage, près des arches | jour | absent | fort | réutiliser | genre `olive`, six à huit, de 1,2 à 2,5 m | non | à faire |
| 28 | Deux cyprès | arrière gauche ; derrière la maison de droite | jour | absent | moyen | réutiliser | genre `cypress`, 6 et 4 m | non | à faire |
| 29 | Grands arbres clairs, au tronc visible | derrière les maisons, à gauche | jour | partiel : de vrais arbres à 38 m et plus | moyen | réutiliser | même `orchard`, 5 à 6 m, trois ou quatre ; les vrais arbres de la place font le reste | non | à faire |
| 30 | Buissons ronds verts et gris | pied des murs, le long du sentier, tout le premier plan | jour | absent | fort | réutiliser | genre `bush`, trente à quarante, en groupes | non | à faire |
| 31 | Herbe sauvage et fleurs blanches, roses et lilas | tout le talus, de la place aux arches | jour | absent | fort | code | genre `meadow` : `tuft` de feuilles et de `blossom`, semées dans un contour comme `bed`. Sans lavande | non | à faire |
| 32 | Buissons à fleurs jaunes | premier plan, au centre | jour | absent | faible | réutiliser | six `bush` et leurs `tuft` jaunes | non | à faire |
| 33 | Longue échine de rochers gris, à lichen orangé | premier plan, au centre | jour | absent | fort | code | genre `rock` : blocs de 1 à 3 m à arêtes usées, imbriqués, facettes et teintes variées, taches de lichen par la couleur des sommets. Hauteur : question 2 | oui | attend OshOEz |
| 34 | Rochers entre la place et le sentier | centre, sous le muret | jour | absent | fort | code | `rock`, deux groupes de 1 à 1,5 m | oui | attend OshOEz |
| 35 | Falaise sous la maison de droite | droite | jour | absent : le sol est plat | fort | écarté | proposé : le sol de l'IGN a 1,7 m de dénivelé sur 45 m, une falaise de plusieurs mètres n'y tient pas. Au plus, des `rock` contre le pied de la maison | non | attend OshOEz |
| 36 | Pente du promontoire : village en haut, arches plusieurs mètres plus bas | tout le devant droit | jour | absent : le sol est plat | fort | écarté | proposé : même raison. Les arches se retrouvent au niveau de la place | non | attend OshOEz |
| 37 | Grève : sable, galets, gros blocs ronds au bord de l'eau | avant droit | jour | absent | moyen | code | un `yard` clair, le genre `rubble`, quelques `rock` ronds ; n'a de sens qu'avec de l'eau (question 1) | non | attend OshOEz |
| 38 | Pierres éparses et blocs tombés | pied des murs, sentier, autour des arches | jour | absent | moyen | réutiliser | genre `rubble` le long des n° 4, 5, 6 et 7 | non | à faire |
| 39 | Fleuve large au pied du village | toute la droite | jour | partiel : la Saône et le Rhône sont dessinés, à 276 et 372 m | fort | écarté | proposé : la vraie eau n'est pas au pied de cette place. Trois façons de faire à la question 1 | non | attend OshOEz |
| 40 | Écume et petites vagues sur les blocs | avant droit | jour | absent | faible | écarté | proposé : suit le n° 39. Le matériau `water` sait déjà faire l'écume | non | attend OshOEz |
| 41 | Le Y des deux cours d'eau, et sa pointe boisée | arrière, à droite de la tour | jour | absent de ce point | fort | écarté | la vraie confluence est à environ 3,5 km au sud (de mémoire, non mesuré). On n'en invente pas une autre | non | attend OshOEz |
| 42 | Rives boisées, plages, rive habitée d'en face | arrière | jour | absent : la vraie ville entoure la place | moyen | écarté | la vraie géographie est celle de l'IGN : une grande place de ville | non | écarté |
| 43 | Collines bleues étagées et brume | horizon | jour | partiel : le vrai relief lointain et le voile du ciel | faible | réutiliser | le lointain du moteur, en place | non | fait |
| 44 | Perches fines : une dans l'eau, une sur l'arche de droite | avant droit | jour | absent | faible | code | deux `rod` de 1,5 m ; celle de l'arche porte la flamme du n° 52. Celle de l'eau suit le n° 39 | non | à faire |
| 45 | Fleurs de trèfle roses et feuilles, floues, en très gros plan | bord gauche, coin droit | jour | absent | moyen | plus tard | un effet d'objectif, au ras de l'appareil. Version simple maintenant : des touffes roses au bord avant du talus (n° 31) | oui | à faire |
| 46 | Objets peu lisibles : armature blanche derrière l'auberge, arceau clair près de la maison de droite, tige couchée sur la place | arrière ; droite ; centre | jour | absent | faible | plus tard | sans doute des ratés de l'image : à montrer à OshOEz avec la photo. Rien maintenant | non | à faire |

### De nuit

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 47 | Grand lampadaire de la place, environ 2 m, lanterne à mi-hauteur | entre l'auberge et la tour | nuit | absent | fort | code | genre `lantern` : une tige `rod`, une cage de quatre montants, `bulb` et `pool`. Le genre `lamp` existant est au ras du sol, sans poteau | non | à faire |
| 48 | Dix lanternes sur pied, de la place à la grève, chacune avec sa tache de lumière | en file le long du sentier | nuit | absent | fort | code | `lantern`, 0,6 à 0,9 m, une dizaine le long du n° 4 ; de jour, le pied reste et la flamme s'éteint | non | à faire |
| 49 | Balises qui s'allument de proche en proche à l'envol (fiche PDF, pas sur la photo) | la même file, puis le fleuve | nuit | absent | moyen | plus tard | version simple maintenant : elles s'allument ensemble. Ensuite, un décalage par lanterne dans le matériau `glow`, lancé par le départ | non | à faire |
| 50 | Deux appliques de part et d'autre de la grande porte, lumière sur le mur et au sol | auberge | nuit | absent | fort | réutiliser | deux lampes dans la fiche de style, deux ampoules `bulbs`, une nappe `spill` | non | à faire |
| 51 | Fenêtres de l'auberge, presque toutes allumées, volets ouverts | façade et côté gauche | nuit | absent | fort | code | les volets de la pièce sont fermés : genre `lit` devant chaque baie choisie, et deux battants ouverts. Laisser une ou deux baies sombres | oui | à faire |
| 52 | Flamme sur l'arche de droite, lampe au pied, reflets sur les deux arches | arches | nuit | absent | fort | réutiliser | une ampoule `bulbs`, une `lamp`, et une lampe par arche dans la fiche de style | non | à faire |
| 53 | Passage éclairé de l'intérieur, lumière qui coule sur les pavés | gauche | nuit | absent | fort | réutiliser | deux lampes sous la voûte dans la fiche de style, `bulbs`, et `spill` devant | non | à faire |
| 54 | Fenêtre de la chambre au-dessus du passage, un intérieur visible | gauche | nuit | absent | moyen | réutiliser | genre `window` (n° 9), déjà allumé la nuit ; l'intérieur n'est pas repris | non | à faire |
| 55 | Fenêtres chaudes des maisons, une sur trois éteinte | toutes les maisons | nuit | absent | fort | réutiliser | genres `lit` et `pane` sur la pièce 03, pas les mêmes d'une copie à l'autre | non | à faire |
| 56 | Appliques et lueurs aux portes des maisons du fond | derrière l'auberge, haute maison, maison de droite | nuit | absent | moyen | réutiliser | lampes de la fiche de style de la pièce 03 ; `spill` devant la maison de droite et sa petite lanterne `lamp` | non | à faire |
| 57 | Bâtiment bas : lampe dans la baie ouverte, applique sur le mur | entre l'auberge et la tour | nuit | absent | moyen | réutiliser | deux ampoules `bulbs` et une nappe `spill` | non | à faire |
| 58 | Lanternes posées au sol : pied de la maison rose, sortie du passage, bout du muret, massif du fond | gauche et arrière gauche | nuit | absent | moyen | réutiliser | genre `lamp`, cinq | non | à faire |
| 59 | Porte haute de la tour allumée, quatre ampoules au bord de la dalle | sommet de la tour | nuit | absent | fort | réutiliser | une lampe dans la fiche de style, `bulbs` sur le bord de la dalle | non | attend OshOEz |
| 60 | Guirlande tendue de la dalle vers l'autre rive | de la tour vers la droite | nuit | absent | fort | code | une file de `bulbs` sur une chaînette. Son autre bout est sur l'autre rive : l'accrocher au quai de la gare est une idée, voir la question 3 | non | attend OshOEz |
| 61 | Balises flottantes, une quinzaine, avec leurs longs reflets | sur le fleuve | nuit | absent | moyen | écarté | proposé : suit le n° 39 | non | attend OshOEz |
| 62 | Lumières de la rive d'en face et des collines | arrière | nuit | partiel : les fenêtres des vrais immeubles | faible | réutiliser | matériau `building`, en place | non | fait |
| 63 | Reflet de lune sur l'eau, ciel bleu de nuit | droite ; ciel | nuit | absent : ciel violet | moyen | écarté | OshOEz, le 2026-12-28 : le ciel de nuit du jeu reste tel quel ; il est commun à toute la ligne. Le reflet suit le n° 39 | non | écarté |

## Ce qui ne tenait pas sur l'ancienne place

**Réglé le 2026-12-29** : la halte est au bord du vrai Rhône, modelée sur plusieurs niveaux, et Vienne aura sa propre fiche. Ce qui suit est la liste d'avant. Le mot « halte en hauteur » vaut pour la gare de Lyon ; pour le village lui-même, il ne vaut qu'à Vienne.

1. **L'eau** (n° 37, 39 à 41, 61). La fiche en fait la signature du village : le Y, le quai, « l'eau défile le long du quai ». À Lyon, elle est à 276 m. Trois façons : s'en passer et garder les arches comme
   ruines sur la place ; un bassin ou un canal inventé au pied des arches, sur une vraie place ; un autre emplacement, alors qu'OshOEz a refusé de déplacer les gares.
2. **Le relief** (n° 33 à 36). La photo est un promontoire à plusieurs niveaux, la place de Lyon est plate. Soit tout est au même niveau, avec des rochers bas comme décor ; soit le village apporte sa propre
   butte, posée sur le vrai sol ; soit ni butte ni rochers.
3. **La tour** (n° 17, 59, 60). La sienne fait 12 à 15 m, celle de l'engin en planches en fait plus de 30 et monte à la gare. Soit deux tours voisines ; soit la tour de pierre habille l'engin, étirée ou posée
   sur un socle, et sa dalle d'envol devient le quai ; soit la tour de pierre seulement comme décor, plus loin.
4. **Les planchers** (n° 10 à 17). `sites.json` prévoit une auberge de 4,5 × 5,7 m, sept maisons de 3,2 × 3,2 m à 5,5 m au moins l'une de l'autre, et un emblème ; le jeu n'affiche que trois maisons à Lyon.
   La photo montre une auberge d'une douzaine de mètres et une dizaine de volumes qui se touchent. Le sol est libre sur presque tout le cercle de 45 m : garde-t-on ces places, ou pose-t-on le village au sol
   comme à Valensole ? Et que deviennent la terrasse et la chaise où elle se repose, et la vue qu'elles doivent laisser libre ?
5. **Lyon et Vienne** ont le même village, « un modèle de village par région » (OshOEz). À Vienne, il est suspendu au-dessus de 32 m de vide : ni place, ni sentier, ni rochers, ni arbres au sol n'y tiennent.
   Une conception pour les deux, ou Lyon d'abord et une version réduite pour Vienne ?

## Les places

Ce que la photo impose, vu de l'avant :

- la place vide au centre ; l'auberge au fond, un peu à gauche, sa porte ronde face à la place ;
- la tour à droite de l'auberge, légèrement en retrait de la maison de droite, et seule à dépasser l'horizon ;
- les maisons du passage à gauche, plus près que l'auberge, en grappe serrée ; la maison de droite seule ;
- le sentier part de la place, passe entre le muret et la maison de droite, et finit aux arches, à l'avant droit ;
- les rochers et les buissons ferment l'avant ; le reste des maisons fait un second rang, derrière.

Tirées du plan (relevé du 2026-12-28), en mètres : [droite, devant], les axes de `decor.json` ; dans `spots`, le troisième nombre est la hauteur. Le premier mot de chaque nom est le numéro de l'élément.
« Supposé » : le pied est caché, ou le tracé complète ce que la photo montre. Les bâtiments sont dans « Le plan ». Rien n'est comparé aux vrais arbres ni au sentier de Lyon, et rien ne s'applique avant les réponses aux questions 1 à 4.

- Genres sans forme dans `build/dressing.ts` : `paving`, `arch`, `chamber`, `house`, `jar`, `meadow`.
- Pour `arch`, `size` est l'épaisseur ; pour `chamber` et `house`, la hauteur du sol à la gouttière.
- `33` est tracé au pied supposé de l'échine : la photo n'en montre que la crête, et d'autres rochers coupés par le bord bas.
- Pas de place au sol pour les n° 8, 18 à 23, 44, 50, 51, 53 à 55, 57, 59 et 60, posés sur les bâtiments ; ni pour les n° 35, 36, 39 à 43, 61 à 63, écartés ou lointains.

```json
{
"1 place (vu)": {"kind":"yard","line":[[-6,-1.6],[-3.9,-2.3],[-1.3,-3.4],[1.6,-4.9],[2.4,-7.5],[3.8,-9.6],[5,-8.7],[4.6,-6.2],[3.4,-4.4],[3,-1.4],[3.4,1.6],[4.2,2.5],[3.9,4],[2.8,4.7],[1.5,3.7],[1,3.3],[-0.6,3],[-1.2,5.7],[-1.9,6.7],[-3.1,5],[-4.5,1.7]]},
"2 ruelle (vu)": {"kind":"paving","size":1.1,"line":[[-8.6,5.9],[-7.3,8.7],[-6.5,10.5],[-5.7,12.1],[-5,13.2]]},
"2 muret gauche de la ruelle (vu)": {"kind":"wall","size":0.6,"line":[[-8,8.9],[-7.4,9.9],[-6.9,10.9],[-6.5,11.8]]},
"3 chemin devant la maison de façade (vu)": {"kind":"paving","size":1.3,"line":[[-5.1,12.4],[-3.7,11.6],[-2.4,11.1],[-1.2,10.7]]},
"4 sentier (vu)": {"kind":"path","size":1,"line":[[3.6,3.9],[4.3,5.7],[4.8,7.6],[5.3,9.3],[5.6,10.6],[6.1,11.5],[6.4,12.4],[6.7,13.5],[7,14.4],[7.5,15.4],[7.9,16.3]]},
"5 muret en arc (vu)": {"kind":"wall","size":0.7,"line":[[-1.4,8.7],[-1.1,9.4],[0,9.1],[1.2,8.5],[2,8],[2.3,7.4],[2,6.2],[1,5.8]]},
"5 bout haut du muret, côté place (vu)": {"kind":"wall","size":0.8,"line":[[1,5.8],[2,6.2]]},
"6 mur bas en ruine (vu)": {"kind":"wall","size":1,"line":[[3.2,-1.1],[4.1,0],[4.9,1.1]]},
"6 mur haut en ruine (supposé)": {"kind":"wall","size":0.8,"line":[[4.4,-3.5],[5.5,-2.4]]},
"7 épaisseur de l’arche gauche (vu)": {"kind":"arch","size":0.8,"line":[[7.6,11.4],[7.9,12.1]]},
"7 épaisseur de l’arche droite (vu)": {"kind":"arch","size":0.8,"line":[[9,12.6],[9.1,13.4]]},
"9 mur de la chambre au-dessus du passage, sol à gouttière (vu)": {"kind":"chamber","size":3.2,"line":[[-8.2,8.4],[-6.7,8.4]]},
"16 bâtiment bas, pied de façade et gouttière (vu)": {"kind":"house","size":2,"line":[[2.3,-11.4],[3.7,-10.2],[5,-9.1]]},
"24 pots (vu)": {"kind":"pot","spots":[[7.4,4.9,0.3],[6.4,3.7,0.2],[4.5,-8.8,0.6]]},
"25 jarre (vu)": {"kind":"jar","spots":[[3,-11,0.6]]},
"26 arbres verts vus jusqu’au pied (vu)": {"kind":"tree","spots":[[-2.6,5.7,2.3],[-2.1,9.2,1.8],[5.5,3.5,1.8],[8.8,-11,2.8]]},
"26 arbres verts, pied caché (supposé)": {"kind":"tree","spots":[[5.9,-1.4,1.8],[12.7,-1.4,2.8],[11.2,2.5,1.8],[13.6,0.9,1.8]]},
"27 oliviers (vu)": {"kind":"olive","spots":[[0.1,7.4,1.6],[0.1,13.8,2],[7.1,8.2,1.5],[7,10.9,1.2],[-4,13.3,1.3]]},
"27 oliviers, pied caché (supposé)": {"kind":"olive","spots":[[11.7,6.1,1.9],[11.1,12.8,1.6]]},
"28 cyprès (supposé)": {"kind":"cypress","spots":[[-26.8,-47.8,10.2],[13.8,-15.6,2.7]]},
"29 grands arbres clairs (vu)": {"kind":"tree","spots":[[-39.2,-47.8,7.1]]},
"29 grands arbres clairs, pied caché (supposé)": {"kind":"tree","spots":[[-23.2,-47.8,5.5],[-13.8,-13.9,2.9],[-9.9,-55.3,6.7]]},
"30 buissons (vu)": {"kind":"bush","spots":[[2.9,9,0.7],[4.3,10.6,1],[-2.3,13,0.8],[-5.1,0,0.8],[1.2,-5.3,0.3],[2,-6.4,0.5],[8.4,12.4,0.5],[9.4,14.2,0.5],[-7.8,10.6,1.5],[-1.5,12.8,0.5]]},
"31 herbes et fleurs du talus (vu)": {"kind":"meadow","line":[[2.7,5],[3.9,4.7],[6.4,5],[7.6,6.9],[8.2,9],[7.4,12.4],[8.3,14],[7.8,15.8],[6.6,15.4],[6.3,13.4],[5.4,11.4],[3.4,11],[3.1,9.3],[2.5,7.8]]},
"32 buissons à fleurs jaunes (vu)": {"kind":"bush","spots":[[1.7,12.9,0.6],[3.9,15.5,0.8]]},
"33 échine de rochers (supposé)": {"kind":"rock","size":1.2,"line":[[-4.3,15],[-2.8,15.2],[-1.1,15.4],[0.4,15.6],[1.6,16.1],[3.8,16.7]]},
"34 rocher sous le muret (vu)": {"kind":"rock","size":1.6,"line":[[1.1,10.9],[1.9,12.1],[2.9,12.2]]},
"34 rochers le long du sentier (vu)": {"kind":"rock","size":1,"line":[[3,12.5],[4,13.2],[5,14],[5.7,14.6],[6,15.6]]},
"37 grève (vu)": {"kind":"yard","line":[[8,16.6],[8,15.6],[9.4,14.2],[10.6,12.9],[11.9,12.4],[10.8,14.2],[11,14.7],[10.7,15.6],[9.8,16.9],[8.6,16.9]]},
"37 blocs ronds (vu)": {"kind":"rock","spots":[[12.5,12,0.6],[10.9,14.5,1],[9.6,15.9,0.4]]},
"38 pierres éparses (vu)": {"kind":"rubble","line":[[3.4,0.2],[4.5,1.6],[5.4,2.5]]},
"47 grand lampadaire (vu)": {"kind":"lantern","spots":[[2.6,-1.1,2.3]]},
"48 lanternes du sentier (vu)": {"kind":"lantern","spots":[[2,1.2,0.6],[3.3,4.2,0.5],[4,6.1,0.5],[4.6,8.1,0.7],[5.4,10.1,0.6],[5.4,11.1,0.3],[6.3,11.8,0.3],[6.4,13,0.5],[6.9,14.6,0.6],[7.8,16.6,0.6]]},
"56 et 58 lampes au sol (vu)": {"kind":"lamp","spots":[[-5.3,11.5,0.4],[-2.7,10.8,0.3],[-0.9,9.5,0.3],[6.8,4.7,0.2]]},
"52 lampe au pied de l’arche droite (vu)": {"kind":"lamp","spots":[[9.7,13.2,0.2]]}
}
```

## Ce qui jure, sans être un manque

| | Constat, avant toute 3D | Correction |
|---|---|---|
| Lieu | La photo est une campagne au bord d'un fleuve ; la halte est une grande place de ville, bordée d'immeubles à partir de 56 m | Le cadrage de comparaison ne pourra pas reprendre l'arrière-plan : comparer le village, pas l'horizon |
| Couleurs | `dressing.ts` porte les couleurs de Valensole : volets lavande (`SHUTTER`), porte bleue (`BLUE`), tuile `#b8693f` | Palette dans `Style`, déjà demandée par le skill : pierre `#C5A478`, enduit rose `#C58E7D`, tuile `#974C35`, chêne `#533B30` |
| Lumière | Les lanternes brûlent aussi sur la photo de jour | Le jeu ne les allume que la nuit : garder |
| Répétition | Une seule pièce de maison pour une dizaine de maisons | Tourner, changer d'échelle, varier cheminées, fenêtres et enduit |
| Fiche PDF | Elle parle d'un « quai » et de « bateliers » ; la photo ne montre ni quai bâti, ni bateau | Suivre la photo ; n'ajouter un quai que si OshOEz garde l'eau |

## Ce que l'agent a choisi en posant

- **Niveau** : `z` 167,7, celui du vrai quai haut ; la terrasse de l'abeille monte avec lui, et l'engin descend 7,4 m. Le Rhône, vrai, est 5,6 m plus bas.
- **Immeubles retirés** : ceux du pied, et deux grands immeubles à 75 et 150 m environ, qui remplissaient le haut gauche de l'image. Le contour `land.line` les atteint par une pointe étroite. Les arbres réels perdus avec eux sont replantés par `woods`. Tout le reste de la ville est gardé.
- **Immeubles cachés** : OshOEz a choisi des arbres (2026-12-29). Treize chênes en rameaux, de 9,5 à 17,8 m, en groupes irréguliers de 25 à 47 m derrière le milieu du village ; derrière eux, le bois commence à 54 m au lieu de 32. Aucun immeuble de plus n'est retiré : en vol libre, chacun se voit de quelque part.
- **Replat de la tour**, où l'abeille arrivera : [12,4 ; -10,1], 17,5 m au-dessus de `z` 167,7 (facteur 1,7) : l'abeille, debout, est à 186,0 m d'altitude. À l'ancienne échelle, le sol est plat, de 1,4 × 1,7 m, avec un rebord de 0,2 m. Il est dégagé devant et sur les côtés ; le mur de la tourelle est à 1 m derrière et la dépasse de 1,45 m ; le premier arbre est à plus de 20 m. Une abeille qui part tout droit doit donc partir vers l'avant droit (44°).
- **Terrasse** : le bord du niveau 0 avance vers l'avant droit pour que l'engin se pose juste sous le quai. Deux mètres plus loin, le plongeon de la sortie rapide frôlait un poteau de sa tour.
- **Appentis rose** gardé au fond gauche, à côté de la haute maison : la photo y montre un petit toit de plus.
- **Portes** de 1,8 m environ sur la maison de façade, depuis le facteur 1,7 ; les autres suivent.

## Ce qui n'est pas vérifié

- La fluidité et la mémoire sur un vrai téléphone.
- La neige, la pluie et l'aube sur ce village : seuls le jour, 17 h et la nuit ont été vus.
- L'arrière, le dessus et la vue depuis le replat de la tour n'ont été vus que de jour, sur ordinateur. Rien n'y flotte, mais les grands immeubles du quai se voient tout près, devant et à gauche du village, et des éclats beiges, longs et fins, dépassent sur l'eau contre la rive : cause non cherchée.
- L'arrivée de l'abeille n'a été filmée que de jour, sur ordinateur, en version longue (`capture-animations.mjs --village lyon`, vue tournée de 60° de chaque côté) : le village est derrière elle, dégagé, sans erreur de console, 363 532 triangles et 105 appels au plus. De nuit et sur téléphone : non vue. Tournée de 60° à droite, la vue montre de grands immeubles tout près.

## Les tours

Au cadrage de la photo, `--place 1.3,29.5,9.2,2.5,15.3`, le 2026-12-29.

| Tour | Manques d'effet fort | Faits | Triangles et appels de dessin |
|---|---|---|---|
| 1 | tout | promontoire, rive, rochers, cour, lanternes, bâtiments de la première série | non compté |
| 2 | maisons hautes et étroites, passage et arches épais | maisons larges et basses, passage sous la maison ocre, haute maison à deux toits, deux arches ; tuiles ramenées à la photo | non compté |
| 3 | deux immeubles géants à gauche, arche gauche cachée, prairie en boules | immeubles retirés et arbres remis, rochers plus petits, `ledge`, `paving` et `meadow`, chênes et oliviers | non compté |
| 4, puis la nuit | paille orange, dalles perdues sur un lit brun, façades trop éclairées la nuit | paille pâle, lit clair, rose moins vif, deux lampes par maison au lieu de quatre | 395 058 et 140 ; vue tournée : 418 511 et 153, trop |
| 5, puis la vue depuis sa chaise | cour sans dalles, sol nu devant la terrasse, 153 appels | dalles relevées dans la cour, prairie devant la terrasse, une teinte et un modèle de moins | vue tournée : 426 354 et 149 |
| 6, après la fusion de Zinc et de la Durance | vrais arbres vert clair, en boules à facettes, lie-de-vin la nuit | vrais bois et herbe aux verts de la photo, jour et nuit, jusqu'à 150 m puis de moins en moins jusqu'à 520 m (`light.woods`) ; douze chênes en rameaux devant le premier rang ; sous-bois sec gardé (`grass` de la palette, et `verge` pour le sol fin) | vue tournée : 417 027 et 149 |
| 7, décision d'OshOEz | des immeubles derrière le village, à gauche | treize grands chênes devant eux, bois reculé à 54 m et haut de 12 à 14 m | vue tournée : 420 160 et 149 |

Budget du dernier tour, au km 0, le lieu le plus lourd de la halte. Vue tournée autour d'elle, tous les 10 à 20 m, du km 0 au km 0,3 : 420 160 triangles et 149 appels au plus, pour 450 000 et 150. En vol libre autour du village, 2 989 872 vues (grille de `outils/budget-villages.mjs`) : jamais plus de 435 000 triangles ni de 135 appels, seuils sous lesquels l'outil ne donne pas le chiffre exact. Mesuré avec les grands chênes, après la fusion de Montélimar.
Le genre `grove` donnait le même rang d'arbres, mais avec un appel de plus, 150 en tout : les chênes (`oak`) vont dans un maillage qui existe déjà.
**Assise, depuis la règle commune du 2026-12-29** ([conception](../superpowers/specs/2026-12-28-villages-3d-haltes-design.md), section 3) : la vue descend de 10° et ne tourne pas. La tour se voit en entier, la cour, la maison de droite et le Rhône restent dans l'image. Depuis sa chaise : 392 254 triangles et 136 appels au pire, 408 013 et 145 vue tournée.
**Il reste deux appels de dessin** (2026-12-30) : un modèle de plus doit prendre la place d’un autre ; une teinte de plus ne coûte rien.

Sol fin : `land.flat` reste à 0,3 m. Le village n'a pas de marches, et cette tolérance n'ajoute pas plus de 12 cm de sol au pied d'une maison.

### Ce qui reste, comparé à la photo

Du plus visible au moins visible :

- **Le fond** : la ville et un pont là où la photo a un fleuve en Y et des collines boisées. Décidé par OshOEz. Les vrais arbres ont maintenant les verts de la photo, mais gardent leurs boules à facettes, qui se voient sur le pont et, en volant, derrière les chênes. À gauche, deux éclats de toit rouge de quelques pixels passent encore entre les cimes.
- **Entre l'auberge et la tour** : le bâtiment bas à deux portes rondes (n° 16) ne se voit pas au cadrage de la photo ; on y voit l'herbe du fond.
- **Le premier plan** : ni trèfles flous, ni herbes hautes ; les buissons sont en boules et le sol se voit entre eux.
- **Les rochers** : lisses et beiges, sans lichen ni fentes ; bruns la nuit, bleutés sur la photo.
- **Les maisons** : la même maison dix fois. L'enduit rose est marbré, plus que sur la photo ; pas de volets ; la porte de la façade est plus petite.
- **La nuit** : les murs de l'auberge et de la haute maison sont plus clairs, le ciel est violet (commun, conservé), l'eau n'a pas de reflets de lampes, et la guirlande de la tour (n° 60) n'est pas faite.
