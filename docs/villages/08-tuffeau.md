# Le Seuil des Blés (08-tuffeau) : fiche d'habillage

Ce que montre la photo, ce que montre le jeu, et le sort de chaque écart. Tenue par le skill `creer-village`. Posé dans le jeu le 2026-12-29, en quinze tours. Sauf mention contraire, les sorts sont des choix de l'agent.

- **Ligne et lieu** : `chartres-paris`, commune de Villiers-le-Morhier, lisière de bois dans la plaine à blé, (594 760 ; 6 835 230), km 22,9, voie à 83 m, façade 230° ; **choix de l'agent**, voir « Le lieu ». Le village n'est pas une halte (`"halt": null`), il se voit en vol
- **Bâtiments** (pièce, modèle, crédits) : auberge et tour depuis les pièces fournies ; maison, longue dépendance et rocher du belvédère refaits d'après la photo ; `village-tuffeau-{auberge,tour,maison,dependance,belvedere}.glb`, vus sur leurs quatre côtés. 158 crédits dépensés
- **Dernière comparaison** : 2026-12-29, `--place=2,45.8,12,2.5,11.8 --ciel soleil@13` : coins des bâtiments à 6,0 px en moyenne sur 1 536, au pire 19,7 (la dépendance), 83 points ; un essai de `build/decor.test.ts` refait la mesure et tient 8 et 24

## Les pièces

Ouvertes de jour, en pleine taille. Aucune n'est coupée : murs entiers, pieds plats.

| Pièce | Face à la photo | Image retenue | Crédits |
|---|---|---|---|
| 01 Auberge du Seuil | mêmes baies (une, trois, une), mêmes trois lucarnes, trois cheminées et deux pavillons. Il manque la flèche de derrière, trois marches et deux soupiraux | la pièce fournie | 30 |
| 02 Tour à flèche | la même : huit pans, deux bandeaux, lucarne, balcon sur consoles, porte à fronton | la pièce fournie | 30 |
| 03 Maison de tuffeau | une cheminée au lieu de deux, une lucarne au lieu de deux, et pas d'annexe en retour | refaite, `maison-opaque.png` | 2 + 30 |
| 04 Grenier à grain | **absent de la photo** : aucun bâtiment à étage aveugle et à toit à quatre pans | aucune | 0 |
| Longue dépendance (nouvelle) | aile basse à gauche de l'auberge, deux portes doubles, appentis au bout | faite d'après la photo, `dependance-opaque.png` | 2 + 30 |
| Rocher du belvédère (nouveau) | la butte de roche sous la tour, son dessus pavé, la terrasse de bois en porte-à-faux et son pilier | fait d'après la photo, `belvedere-opaque.png` | 4 + 30 |
| **Total** | | | **158** |

Les images sont refaites avec `image_to_image`, modèle `nano-banana-3`, depuis la photo recadrée. La maison et la dépendance l'ont été **en une seule image**, coupée en deux ensuite : 4 crédits au lieu de 8.
Leur socle de pierre, ajouté par le modèle, a été effacé à la main avant la 3D.

**Le grenier** : la fiche PDF en fait la « pièce signature » et dit qu'il s'éclaire la nuit. La photo ne le montre pas, et la photo gagne : ses crédits sont allés au rocher, qui se voit bien plus. Choix de l'agent ; le refaire un jour coûte 30 crédits.

### Les modèles

| Modèle | Largeur × hauteur × profondeur | Triangles (limite) | Poids | Porte |
|---|---|---|---|---|
| `village-tuffeau-auberge.glb` | 13,36 × 8,10 × 4,09 m | 4 000 (8 000) | 665 Ko | 1,6 m |
| `village-tuffeau-tour.glb` | 7,45 × 15,00 × 4,24 m, boule comprise, sans la pointe | 1 900 (6 000) | 498 Ko | 1,6 m |
| `village-tuffeau-maison.glb` | 7,36 × 6,00 × 8,05 m, annexe comprise | 1 800 (4 000) | 515 Ko | 1,6 m, imposte comprise |
| `village-tuffeau-dependance.glb` | 12,60 × 4,20 × 4,27 m | 1 200 (5 000) | 483 Ko | deux, de 1,6 m |
| `village-tuffeau-belvedere.glb` | 12,43 × 5,60 × 11,21 m | 1 900 (5 000) | 565 Ko | aucune |

En tout 10 800 triangles, chaque modèle posé une fois : la photo n'en répète aucun. La maison à 1 400 et la dépendance à 900 perdaient le faîtage et les bords de fenêtres : elles restent au-dessus.

Toutes les façades regardent +Z. Places utiles aux lampes et à l'habillage, en mètres dans les axes du modèle, lues à 10 cm près :

- **Auberge** : corps à z 1,3, pavillons à z 1,8. Porte à x 0, seuil à y 0,4. Fenêtres du rez à y 1,4, de l'étage à y 3,1, x −5, −2,2, 2,2 et 5 ; une de plus à l'étage à x 0. Lucarnes à y 4,5, z 1,4, x −2,2, 0 et 2,2. Pointes des pavillons à y 8,1, x −5 et 5. Deux fenêtres sur chaque côté, huit au dos.
- **Tour** : porte à x −1,6, z 1,8 ; fenêtres à y 5 et 8,3, lucarne à y 10,7, au-dessus de la porte ; boule du toit à y 15. Balcon à droite, de x 0,4 à 3,6, face à z 0,9, haut du parapet à y 5,5 ; porte du balcon sur le côté droit.
- **Maison** : façade à z 3,8 ; porte à x 0 ; fenêtres à y 1,2, x −1,6 et 1,6 ; lucarnes à y 3,3, mêmes x. Côté droit : petite fenêtre haute du pignon, puis l'annexe et sa fenêtre à volets, à l'arrière. Dos nu.
- **Dépendance** : façade à z 1,7 ; portes à x −2,1 et 2,5 ; volets à x 0,2 et 4,7, y 1,5 ; appentis de x −6,3 à −4,2, sa fenêtre à x −5,1, y 0,9 ; petite fenêtre en haut de chaque pignon.
- **Rocher** : dessus plat à y 5,1, libre sur 12 × 5,9 m (z −5,6 à 0,3), la tour y tient ; terrasse de bois à y 5, de x 2,1 à 6,2 et de z 1,3 à 5,5 ; parapets à y 5,6. Falaise devant et à gauche de la terrasse ; côtés et dos en mur d'appareil droit, à cacher.

L'ardoise sortait presque noire. `tuiles.mjs --slate`, option écrite pour ce village, la ramène vers la photo ; sans l'option, l'outil rend le même fichier qu'avant.

| Moyenne, en RVB | Photo | Texture brute | Texture finie |
|---|---|---|---|
| Ardoise de l'auberge | 97-100-111 sur le long pan, 30-37-44 à l'ombre, 143-139-142 au soleil | 43-46-54 | 80-84-94 |
| Ardoise de la maison | 55-59-67 | 57-62-71 | 81-85-95 |
| Faîtage de terre cuite | 163-120-94 et 126-82-55 | 125-81-55 et 119-79-52 | 150-106-80 |
| Pierre de l'auberge | 229-208-181 au soleil, 159-139-117 à l'ombre | 229-218-201 | la même |
| Pierre de la tour, de la maison et de la dépendance | 228-202-172, 222-195-155 et 248-225-193 au soleil | 203-192-174 | la même |
| Roche | 200-174-138 | 180-166-145 | la même |

### Ce qui s'écarte encore de la photo

| Modèle | Écart | Effet | Correction proposée |
|---|---|---|---|
| Auberge | trois marches au lieu de six, donc un rez moins haut sur son soubassement | moyen | réglé : à 1,6 le seuil est à 0,67 m ; deux `step` devant suffisent |
| Auberge | il manque la flèche d'une tourelle derrière le faîte, au milieu | moyen | n° 6 |
| Auberge | 4,1 m de profondeur seulement ; le côté gauche paraît plus profond sur la photo | moyen | réglé : 6,5 m à l'échelle 1,6, 7 sur la photo |
| Auberge | pierre plus blanche et plus froide que les quatre autres modèles | moyen | `tint` tiré vers 229-208-181 |
| Auberge | pointes des pavillons un peu tordues | faible | aucune |
| Tour | sans pointe : trop fine, la simplification la coupait en morceaux flottants | moyen | n° 7 |
| Maison | porte au ras du sol, seconde lucarne nette là où celle de la photo est à moitié dessinée | faible | aucune ; la photo de nuit en montre bien deux |
| Maison | grosse pour l'auberge si les deux portes font 1,6 m ; sur la photo sa porte est plus petite | moyen | réglé : c'est l'auberge qui passe à 1,6, la maison reste à 1 |
| Dépendance | bout droit fermé par un pignon ; sur la photo il se perd dans un raccord bas, à cheminée, contre l'auberge | moyen | n° 5 |
| Dépendance | ardoise neuve et unie, sans les traces claires de la photo | faible | aucune |
| Rocher | terrasse de 4,1 × 4,2 m ; 5 m de large sur la photo, mesurés | fort | réglé : `scale` de 1,17 en largeur, donc 4,8 m |
| Rocher | parapet plein autour de la terrasse ; la photo a des garde-corps de fer noir entre des piliers de pierre | moyen | n° 23 |
| Rocher | la terrasse part vers l'avant droit, le côté droit est un mur droit au lieu de roche | moyen | tourner le modèle, buissons du n° 41 |
| Rocher | la rampe n'est pas dans le modèle | fort | n° 20 et 21 |

## Le lieu : ce que la photo exige

**Posé en (594 760 ; 6 835 230), façade 230°, à 83 m de la voie, choix de l'agent.** C'est le lieu proposé plus bas, décalé de 22 m et tourné de 20° : la vraie forêt tombe derrière et à gauche comme sur la photo, un vrai chemin passe devant, et le carreau garde 66 m au moins de chaque côté.

OshOEz, le 2026-12-29 : rester dans le vrai paysage quand on peut. Donc :

- **Gardés tels quels** : le grand champ de blé où le village est posé, sa forêt, ses autres champs et son relief, sauf la cour et ses abords, mis à plat.
- **Modelés** : le rocher, la rampe, la cour, l'enceinte, les deux chemins, et trois champs de blé serré au premier plan.
- **Raccord** : le blé de `land.crops` a le code et l'axe du vrai champ (`BTH`, 74,3°) ; ses rangs traversent la limite sans s'arrêter.
- **`land.thin` : 0,65.** Les vrais bois de ce carreau gardent 65 % de leurs arbres, pour tenir le budget.

La clairière de prés et le second bois du tableau ne sont donc pas ouverts. Ce qui suit est l'étude d'avant la pose.

**Proposé, choix de l'agent : une lisière de bois dans la plaine à blé**, `[0 ; 0]` du plan en (594 750 ; 6 835 250) en Lambert-93, km 22,7 de `chartres-paris`, voie à 67 m, façade 210°, regard 30°. Il remplace le lieu A de `lieux.md`, 8,7 km plus au sud. Relu sur les carreaux IGN, depuis l'œil de la photo.

**Pourquoi quitter le lieu A.** La forêt y commence entre 316 et 530 m au lieu de 135 à 220, avec un trou à gauche, et le coteau monte jusqu'à 50 px au-dessus de l'horizon de la photo : il passerait derrière la corniche de la tour, qui doit se dresser seule sur le ciel. Le plan y a aussi 4 m de pente.

| La photo | Le lieu, vu ainsi | À modeler |
|---|---|---|
| Rideau de forêt continu, pied à 135–220 m, entre 300 et 332 px | bois sur toute la largeur, pied de 154 à 205 m, entre 321 et 342 px, cimes de 203 à 237 px | rien |
| Horizon presque plat, crête à 188 px | crête de 176 à 184 px | rien |
| Blé mûr jusqu'aux murs et jusqu'au bois | blé tendre d'hiver sur 77 % de ce qu'on voit du sol, bois sur 23 % | rien |
| Prés verts derrière à gauche | absents : le bois les cache | ouvrir une clairière de 90 × 70 m, de −34 à −12° ; second bois derrière |
| Terrain plat | 123,8 à 127,4 m sur 90 m : il descend de 3 m vers le fond | cour à 127,2 m ; creuser le devant de 1,6 m au plus, remblayer le champ du fond de 2,3 m au plus, raccord sur 30 m |
| Butte de roche, rampe, cour en terrasse | rien | tout : c'est l'œuvre du village, voir « Le relief » |
| Ni maison ni route | aucun bâtiment à moins de 253 m, aucun dans la vue | rien |

- **La voie traverse le ciel de la vue** : 12 m au-dessus de l'œil, 24 m au-dessus de la cour. Elle entre à −38°, à 132 m, et s'éloigne jusqu'à 20°, à 1,5 km. C'est la place du pointillé doré de la photo (n° 49), mais un tube au lieu d'un trait : **à montrer à OshOEz**.
- **Repli** : (594 800 ; 6 835 200), façade 200°, km 22,6, voie à 130 m. Un peu plus plat, forêt de 167 à 250 m, mais un trou de 10° à droite à fermer par 100 m de bois.
- **Aucune halte n'existe sur cette ligne** : la créer est une décision du mainteneur.
- Le soleil de la photo vient de 45° à droite de la façade, donc du sud-sud-est ici. Celui du jeu n'a pas été comparé.

### Ce que la photo exige

1. **Du blé mûr tout autour**, jusqu'à quelques mètres des murs, et derrière jusqu'au bois ; ses rangs filent en longues lignes.
2. **Un rideau de forêt continu**, sur toute la largeur, à 135 m de l'appareil sur les bords et 220 au milieu, puis d'autres bois et des collines basses, bleues.
3. **Un horizon presque plat.** Il passe au-dessus du faîte de l'auberge ; seule la flèche de la tour et les pointes le dépassent.
4. **Une clairière de prés verts** derrière à gauche, entre le blé et la forêt.
5. **Une butte de roche claire** à droite, seul relief du village.
6. **Ni autre maison, ni route, ni ville.** Un hameau minuscule se devine très loin, au fond à droite.
7. **Un soleil bas venu de la droite et de devant**, chaud ; ciel bleu, rares nuages.

### Le relief et l'eau

Mesurés par le plan, en mètres au-dessus de la cour (0). Les contours sont dans le bloc JSON, genre `level`, dans l'ordre où `land.levels` doit les lire : du plus large au plus précis. Ils sont fermés sous les bâtiments.

| Étage | Hauteur | Au-dessus du chemin | Ce qu'il porte | Ce qui le tient | Sûr ? |
|---|---|---|---|---|---|
| 1. Chemin et blés de devant | −1,45 | 0 | trois champs, deux chemins | — | mesuré, à 0,2 près : le dessus du mur d'enceinte tombe à −0,4 à ses deux bouts |
| 2. Champs de derrière et de droite | −0,45 | 1 | blé, haies, forêt | à droite, un muret de 1 m et l'escalier de quatre marches | mesuré à droite ; **supposé** derrière et à gauche |
| 3. Potager, maison, jardinet, entrée de la rampe | −1 | 0,45 | maison, légumes | mur d'enceinte ; vers la cour, mur de lierre de 1,05 m et dos de la maison | potager mesuré à −0,8, à 0,2 près |
| 4. **Cour** | **0** | 1,45 | auberge, dépendance, parterres | les murs du n° 30 et du n° 33 | niveau de référence |
| 5. Rampe pavée | de −1 à 3,55 | de 0,45 à 5 | rien | mur, puis falaise, côté chemin ; murs à redans côté cour | mesuré |
| 6. Dessus de la butte | 3,55 | **5** | tour, terrasse | modèle `belvedere` | mesuré, à 0,2 près |

- **La rampe** : 19 à 20 m de long et non 30, droite, vers −36°. Pente de 23 à 24 %, soit 13°. Pavé de 2,7 m, 3,1 m avec les bordures. Elle passe au niveau de la cour exactement au portail haut. En bas, elle s'évase en parvis de 5 m derrière le portail bas. `way` de 2,8 m : `[0.8,11.8,-1]`, `[4.4,9.2,0]`, `[8.5,6.3,1.17]`, `[11.9,3.8,2.15]`, `[14.9,1.6,3.03]`, `[16.7,0.3,3.55]`.
- **Le portail bas** s'ouvre dans le mur qui prolonge celui de la rampe : ce mur est plat, à 0,4, sur ses six premiers mètres, puis monte avec elle, 0,45 m au-dessus du pavé.
- **Tous les bords sont des murs** : `fade` de 0,3. Deux talus seulement : le chemin de gauche, qui monte de −1,45 à −0,45 derrière l'appentis, et l'herbe des bas-côtés.
- **L'appentis** dépasse au-dessus du potager par un angle, [−22 ; 3,4] : un soubassement de pierre de 1 m dessous.
- **Pays plat** : le reste à −0,45, jusqu'à l'horizon.
- **Aucune eau.** La tache gris-bleu du parterre de droite (850–900, 440–450) reste illisible, même agrandie.

**Le lointain**, en degrés de l'axe de la vue, à droite (+) ou à gauche (−) ; l'image va de −34 à 34° :

| Quoi | Direction | Distance de l'œil et hauteur |
|---|---|---|
| Rideau de forêt, à gauche | −34° à −12° | 135 à 145 m, arbres de 11 m environ |
| Prés verts, derrière ce rideau et à côté | −34° à −12° | de 150 à 200 m, puis un second bois |
| Grand arbre isolé | −21° | 145 m, 6 à 7 m |
| Rideau de forêt, à droite | 6° ; 24° ; 34° | 222 m ; 158 m ; 138 m : il se rapproche vers le bord droit |
| Deux haies droites | 12° à 34° | de 60 à 130 m, 1,5 m |
| Collines basses, bleuies | −34° à 34° | 0,3° au-dessus de l'horizon |

## L'organisation

**Ce que la photo montre**

- La cour est un vide de sable au milieu, tenue sur trois côtés : dépendance à gauche, auberge au fond, rampe à droite. La maison ferme le quatrième, au premier plan.
- La rampe est la seule grande oblique claire. Elle part du portail bas, presque au milieu du bas de l'image, et mène l'œil jusqu'au pied de la tour.
- L'auberge pèse au centre gauche, large de 21 m ; la tour répond seule à droite, deux fois plus fine et plus haute dans le ciel. Rien ne les relie que la rampe.
- L'horizon passe juste au-dessus du faîte de l'auberge. Seules la tour et les pointes le dépassent.
- Le blé arrive jusqu'aux murs de tous les côtés ; le chemin de terre le coupe devant, en biais, et souligne le pied du village.

**Les liaisons**

- La façade de l'auberge et celle du rocher sont parallèles (41 et 39°) ; la dépendance s'ouvre à 58°, la maison leur est perpendiculaire (−39°), la rampe suit à peu près la direction de la maison (−36°).
- La dépendance rejoint le pavillon gauche de l'auberge par le raccord au toit raide.
- Le mur d'enceinte longe le blé de l'appentis au pilier d'angle, passe à 0,3 m devant la façade de la maison, puis touche le portail bas ; le mur de la rampe le prolonge jusqu'à la falaise.
- Le portail haut relie la cour à la rampe là où elles sont au même niveau.
- Le petit escalier, sous la terrasse, monte du chemin au champ de droite.

**Ce que la photo cache, et qui est supposé** : le pied de la maison, sauf un angle, et celui de la dépendance ; le dos de l'auberge, donc la place de la flèche (n° 6) ; l'arrière de la tour et de la butte ; le niveau des champs de derrière ; tout ce qui est à droite du cadre.

## Le plan

- **Relevé** : `docs/villages/releves/08-tuffeau.json`. Depuis `explorations/e6-atelier` :
  `node plan.mjs ../../docs/villages/releves/08-tuffeau.json ../../fabrique/bruts/plans/08-tuffeau`
- **Erreur** : repères 5,7 px ; contrôles 6,1 px, médiane 5,1 ; aucun au-delà de 15 px. L'auberge seule : 2,9 px, et elle retrouve l'horizon sans qu'on le lui donne.
- **Objectif du jeu** (41,8°) : pas de `fov` dans le relevé.
- **Cadrage de la photo** (`--place`) : `2,45.8,12,2.5,11.8`. En 16:9, la vue du jeu prise là est la photo entière. L'œil est à 12 m au-dessus de la cour, 13,5 m au-dessus du chemin.
- **Horizon** : 196 px, tenu (`horizon_sure`).
- **`[0 ; 0]`** est dans la cour, au pixel (720, 490). Tailles en largeur × hauteur × profondeur, en mètres. `shrink` vaut 1,09 : il **agrandit** le plan pour que les portes de la maison et de la dépendance fassent 1,6 m au moins ; l'image ne change pas. Les `up` du relevé sont avant cet agrandissement.

| Bâtiment | Place [droite ; devant] | Sol (`up`) | Angle | Taille du modèle | Taille sur la photo | Échelle à donner (`scale`) | Porte | Écart retenu, et pourquoi |
|---|---|---|---|---|---|---|---|---|
| auberge | [−0,8 ; −16,6] | 0 | 41° | 13,4 × 8,1 × 4,1 | 21 × 13 × 7 | **1,6** (13 m de haut) | 2,5 m | 4,8 px ; seuil à 0,67 m |
| tour | [18,9 ; −2,2] | 3,5 | −37° | 7,4 × 15 × 4,2 | 6 × 14 × 3,7 | **[0,85 ; 0,93 ; 0,88]** | 1,5 m | 7,5 px ; plus élancée que le modèle. À 1, elle se trompe de 17 px |
| maison | [−6,4 ; 10,4] | −1 | −39° | 7,3 × 6 × 8 | 7,3 × 6,1 × 7,6 | **1** | 1,64 m | 6,9 px |
| dépendance | [−19,1 ; −4] | 0 | 58° | 12,6 × 4,2 × 4,3 | 15,8 × 5,2 × 4,2 | **[1,26 ; 1,15 ; 1]** | 1,86 m | 9,3 px ; sur la photo ses murs sont plus hauts de 0,3 m |
| belvedere | [15,4 ; 4,4] | −1,45 | 39° | 12,4 × 5,6 × 11,2 | 14,6 × 5,8 × 10,4 | **[1,17 ; 1 ; 0,93]** | — | 6,1 px |

### La maison face à l'auberge : c'est l'auberge qui grandit

**Oui, la maison était trop grosse : elle vaut 0,62 fois l'échelle de l'auberge.** Les quatre autres modèles disent la même chose, chacun calculé à part : tour 0,58, maison 0,60 à 0,62, dépendance 0,66, rocher 0,59 à 0,62. Les quatre sont donc justes entre eux, et l'auberge seule était trop petite.
Réduire la maison à 0,62 lui ferait une porte de 1 m. On garde donc les quatre à leur taille et l'auberge passe à **1,6**. Sa porte de 2,5 m est celle de la photo, une porte de maître.

L'auberge n'a besoin ni d'être levée ni d'être approfondie : à 1,6 son seuil est à 0,67 m et sa profondeur à 6,5 m, contre 7 sur la photo.

### Le rocher et sa terrasse

- **La terrasse fait 5 m de large au bord avant**, entre les deux estimations de 4 et 6. Côté gauche 2,1 m entre piliers, côté droit 5,7 m jusqu'au mur de la tour. Le modèle à 1,17 en donne 4,8.
- **Le plancher est à 5 m au-dessus du chemin**, comme lu à l'œil.
- **La tour** se pose à gauche et en arrière de la terrasse, au bout de la rampe. Son balcon regarde vers la droite, au-dessus de la terrasse, sans la toucher. Le rocher fait donc 5,6 m de haut et non davantage.

### Ce qui ne passe pas

Propositions de l'Architecte, choix de l'agent ; les chiffres du plan ne sont pas changés.

| Constat | Arrangement proposé |
|---|---|
| **La moitié gauche du rocher est trop haute** : son dessus plat longe la rampe sur 7 à 8 m, or la rampe y est 1,9 m plus bas | Abaisser le modèle à gauche de x 0,3 : hauteur × (1 − 0,053 × (0,3 − x)), soit 0,66 au bout gauche ; ou l'y couper. Sans crédit. Sinon il cache la rampe |
| **La tour déborde du rocher** de 1,5 à 1,8 m à droite et de 1 m derrière | L'étage 6 du relief se prolonge sous elle, à 3,55 ; buissons sur le bord |
| **`tour` et `belvedere` se traversent de 2,2 m** | Voulu : la tour est posée dessus |
| **Hors du cercle de 17 m** : les bâtiments vont à 26,3 m | `shrink` de 0,7 refusé : portes de 1,1 m. La photo a le droit de dépasser |
| **Portes** : tour 1,5 m, auberge 2,5 m, hors de 1,6 à 1,9 | Garder : c'est la photo, et la porte de la tour est loin et en hauteur |
| **La façade de la maison** passe à 0,3 m du mur d'enceinte | Pousser ce mur de 0,5 m vers le blé. Reculer la maison de 0,8 m coûterait 20 px |
| **Maison et dépendance sans pied de mur** visible | Distance et taille liées ; leur échelle commune avec la tour et le rocher les confirme |
| **Le perron** : six marches pour 0,67 m, 0,11 chacune | Cinq de 0,13 m ; le modèle en a déjà trois |
| **Au-delà de 45 m** : champs, haies, prés, forêt | Seuls l'ordre et la direction comptent ; voir « Le lointain » |

**Corrigé dans l'inventaire** : la rampe a 20 m et non 30 (n° 20) ; le « pilier » à (404, 432) est la cheminée gauche de la maison (n° 26) ; il y a une porte de bois à gauche de l'appentis (n° 29) et une bordure de pierre entre le potager et la petite cour dallée de la maison (n° 32) ; les cyprès ont 2,9 à 4,7 m dans la cour, 7 m derrière la dépendance (n° 15) ; la flèche de derrière monte à 14 m (n° 6) ; la forêt est à 135–220 m, non 200–300 (n° 45) ; l'arbre isolé des prés a 6 à 7 m, non 12 (n° 46).

## Les matières

Couleurs lues sur la photo de jour, sous un soleil bas et chaud ; elles contiennent sa lumière. Tailles tirées du plan, à 20 % près. La fiche PDF donne de son côté : tuffeau `#E5D7B9`, ardoise `#414E5E`, blé mûr `#C5A04F`, chêne brun `#79583D`, vert prairie `#62764C`.

| Surface | Moyenne, sombre, claire | De quoi elle est faite | Ce que le modèle montre d'autre |
|---|---|---|---|
| Auberge, pierre | soleil `#fae6ca`, `#f4d8b6`, `#fcf0da` ; ombre `#a48c73`, `#997f64`, `#ac9881` | blocs taillés en rangs réguliers, joints fins ; chaînes d'angle et encadrements à peine plus clairs | plus blanche et plus froide |
| Auberge, toit | long pan `#656874`, `#555866`, `#797e87` ; pavillon droit `#9d999b`, `#7d787e`, `#c2c0be` ; faîtage `#c69476`, `#695149`, `#f8d3ad` | petites ardoises en rangs, reflet clair au soleil ; tuiles de faîtage en terre cuite | ardoise plus unie |
| Auberge, bois | volet `#af6e37`, `#8e572a`, `#c8874e` ; porte `#9a5d29`, `#371e08`, `#b2733a` | planches debout, chêne miel | proche |
| Tour | face de la porte, à l'ombre `#ac9377`, `#8d7457`, `#b8a084` ; face de droite, au soleil `#cdb69c`, `#b89e83`, `#e2cab0` ; ardoise `#5a5c65`, `#494a55`, `#929092` | mêmes blocs que l'auberge ; deux bandeaux en saillie | plus grise |
| Maison | pignon `#f4d8b2`, `#8e6533`, `#fcecce` ; façade à l'ombre `#b48f6a`, `#a6815a`, `#bb9874` ; ardoise `#3e4148`, `#292c34`, `#4f5156` | blocs un peu plus gros ; ardoise presque noire, à l'ombre | ardoise plus claire et bleue |
| Dépendance | pierre `#f9e3c5`, `#f1d4af`, `#fcedd2` ; ardoise `#6b6c73`, `#52535d`, `#aaaaab`, à l'ombre `#545863`, `#253445`, `#6d7179` ; porte `#a5652d`, `#774c29`, `#b8763a` | ardoise vieillie, traînées claires de lichen | ardoise neuve |
| Mur d'enceinte | face, à l'ombre `#675d48`, `#3d3b28`, `#80725b` ; dessus `#65605d`, `#2e2b27`, `#7e756e` | blocs taillés en trois assises, couronnement plat qui déborde | pas de modèle |
| Murs de la rampe et de la cour | rampe `#f3d8b3`, `#d0ae80`, `#fbeacb` ; cour `#eed3a9`, `#5e581d`, `#fcefd9` | gros blocs taillés à joints fins, dalle de couronnement | pas de modèle |
| Rampe, pavés | `#f3dec8`, `#e9d0b8`, `#faead3` | petites dalles de tuffeau en rangs serrés, presque blanches, usées au milieu | pas de modèle |
| Falaise | au soleil `#f6d8b3`, `#a47f53`, `#fdefd2` ; pilier `#e5be8b`, `#806748`, `#faead2` | blocs taillés en haut, puis roche nue à fissures ; lierre par plaques | un peu plus grise |
| Terrasse, plancher | `#dbaa82`, `#5c432f`, `#ecc39f` | planches rosées ; garde-corps de fer noir fin | parapet plein |
| Cour | `#e0c1a3`, `#c5a377`, `#ead0b4` | sable stabilisé rosé, cailloux rares, aucune herbe | genre `yard` |
| Chemin de terre | `#f5d0aa`, `#ddb287`, `#fadbb8` | terre claire tassée, deux ornières, herbe rase entre elles et au bord | genres `path`, `ruts` |
| Blé | au soleil `#eaaa4f`, `#ba7c30`, `#facd74` ; tranche `#997931`, `#5c4314`, `#d2a554` ; derrière `#eaae59`, `#8c6940`, `#f6d297` | épis de 0,85 à 0,95 m, serrés ; tranche droite et brune au bord du chemin ; sillons en longues lignes | genre `wheatField` |
| Verdure | herbe `#837e24`, `#43440c`, `#e8bf8c` ; buisson `#4c4f14`, `#151b03`, `#b0a64b` ; cyprès `#363805`, `#090c00`, `#7c7d1d` ; choux `#717542`, `#22280b`, `#d0d4ad` | herbes folles jaunies ; buissons ronds et sombres ; choux bleutés | pas de modèle |
| Lointain | forêt proche `#5a6247`, `#294043`, `#9b9564`, lointaine `#6b8491`, `#4c656d`, `#b6b1ad` ; prés `#9e9a5b`, `#8e9255`, `#c0a76b` | arbres ronds, bleuis par la distance | les bois du carreau |
| Ciel | `#a0c7ee`, `#9ac4ed`, `#a6caee` | bleu uni, quelques nuages | ciel du jeu |

## Les éléments

OshOEz, le 2026-12-28 : quand la photo et le vrai terrain se contredisent, la photo gagne. Aucune ligne n'est donc écartée à cause du lieu.
`Genre` : une forme de `build/dressing.ts`, existante ou à écrire. Les places sont en pixels de la photo de 1 536 × 864 ; les tailles sont lues à l'œil, l'Architecte les remesure.

### Les bâtiments

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Grande auberge à deux pavillons, trois lucarnes, trois cheminées | (515–893, 188–448) | jour | présent | fort | réutiliser | modèle `auberge`, une fois | non | fait |
| 2 | Tour à flèche et son balcon, sur la butte | (1 097–1 258, 70–407) | jour | présent | fort | réutiliser | modèle `tour`, une fois, sur le dessus du rocher | non | fait |
| 3 | Maison du devant, à deux cheminées, annexe en retour | (342–675, 415–640) | jour | présent | fort | réutiliser | modèle `maison`, une fois, façade vers le blé de gauche, pignon vers l'appareil | non | fait |
| 4 | Longue dépendance et son appentis | (105–480, 335–510) | jour | présent | fort | réutiliser | modèle `dependance`, une fois | non | fait |
| 5 | Raccord entre dépendance et auberge : toit bas raide, cheminée, deux petites fenêtres | (470–518, 283–400) | jour | présent | moyen | code | genres `annex` et `chimney`, contre le pavillon gauche | non | fait |
| 6 | Flèche d'une tourelle derrière l'auberge | (700–730, 150–213) | jour | présent | moyen | code | un cône d'ardoise à quatre pans de 1,5 m, un `rod` | oui | fait |
| 7 | Pointe de fer de la tour, au-dessus de la boule | (1 150, 55–75) | jour | présent | moyen | réutiliser | un `rod` de 1 m, 3 cm d'épaisseur | non | fait |
| 8 | Grenier à grain de l'archive | nulle part sur la photo | — | absent | faible | écarté | la photo ne le montre pas ; dans la fiche PDF seulement | non | écarté |

### La cour et ses jardins

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 9 | Cour de sable clair, d'un seul tenant de la dépendance à l'auberge | (270–400, 455–500), (560–880, 420–525) | jour | présent | fort | réutiliser | genre `yard`, beige rosé, sur un étage de `levels` | non | fait |
| 10 | Perron de six marches et ses bordures fleuries | (708–785, 400–440) | jour | présent | fort | réutiliser | genre `step`, trois de plus, `tuft` et `bush` de 0,5 m des deux côtés | non | fait |
| 11 | Plates-bandes au pied de l'auberge, bordure de pierre | (590–690, 425–455), (800–890, 390–420) | jour | présent | fort | réutiliser | `bush` de 0,5 à 1 m, `tuft` jaunes et roux, `wall` de 0,1 m | non | fait |
| 12 | Parterres carrés à murets, gazon et boules de buis | (793–1 000, 418–478) | jour | présent | fort | code | `wall` de 0,5 m, `yard` vert, buis en boule : `bush` rond et serré | non | fait |
| 13 | Arbre à fleurs blanches et arbre rond dans les parterres | (880–937, 395–452), (935–997, 362–442) | jour | présent | fort | réutiliser | arbres de 2,5 et 3,5 m, fleurs blanches sur le premier | non | fait |
| 14 | Grand arbre derrière le pavillon droit | (890–935, 310–390) | jour | présent | moyen | réutiliser | arbre de 4 m | non | fait |
| 15 | Six cyprès : deux derrière l'annexe, un devant le raccord, deux derrière la dépendance, un près de la rampe | (690, 485), (774, 492), (483, 375), (199, 345), (473, 310), (1 022, 385) | jour | présent | fort | réutiliser | genre `cypress`, 2 à 3,5 m | non | fait |
| 16 | Gros buisson clair à l'angle gauche de l'auberge | (490–568, 398–455) | jour | présent | fort | réutiliser | `bush` de 2 m, vert-jaune | non | fait |
| 17 | Bosquet sombre, buis et pilier isolé derrière la maison | (565–625, 448–500), (635–660, 475–500) | jour | présent | moyen | réutiliser | `bush`, pilier du n° 26 | non | fait |
| 18 | Marches, herbe et buissons au pied de la dépendance | (245–400, 440–490) | jour | présent | moyen | réutiliser | `yard` vert étroit, une douzaine de `bush` et `tuft` | non | fait |
| 19 | Petite table ou caisse de bois contre la dépendance | (308–338, 456–476) | jour et nuit | présent | faible | réutiliser | genre `bench`, ou caisse de 0,6 m | non | fait |

### La rampe et la butte

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 20 | Rampe pavée de tuffeau, du portail bas jusqu'à la tour | (705–1 145, 405–625) | jour | présent | fort | code | `land.levels` : un `way` montant de 4,55 m sur 20 m, 2,8 m de large ; pavés clairs en `path` à écrire | oui | fait |
| 21 | Mur de la rampe côté chemin, à couronnement plat, qui monte avec elle | (705–1 145, 420–670) | jour | présent | fort | code | `wall` en gros blocs taillés, points de `line` à hauteur : la pierre sèche actuelle est trop rustique | oui | fait |
| 22 | Falaise de tuffeau sous la rampe, blocs taillés puis roche nue | (880–1 300, 455–600) | jour | présent | fort | réutiliser | modèle `belvedere` au bout ; entre lui et le chemin, `fade` de 0,3 m et la couleur de roche du sol | non | fait |
| 23 | Terrasse de bois en porte-à-faux : garde-corps de fer, cinq ou six piliers de pierre | (1 160–1 360, 383–445) | jour | présent | fort | réutiliser | dans le modèle ; garde-corps en `rod` noirs au-dessus des parapets | non | fait |
| 24 | Lierre et buissons qui retombent de la butte | (900–1 230, 420–540) | jour | présent : buissons à flanc, sans lierre | fort | réutiliser | genre `vine` et `bush` à flanc, une dizaine | non | partiel |
| 25 | Trois arbres et une haie de buissons au pied de la rampe | (858–920, 580–645), (960–1 050, 520–615), (1 130–1 215, 455–575), (750–850, 620–680) | jour | présent | fort | réutiliser | arbres de 2,5, 3,5 et 4,5 m, une douzaine de `bush` | non | fait |

### L'enceinte et le potager

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 26 | Piliers carrés à chapeau plat, une dizaine | (638–730, 612–695), (570, 678), (788–845, 485–550), (908, 478), (1 005, 432), (1 070, 395), (612, 467) | jour | présent | fort | code | bloc de 0,6 × 0,6 × 1,8 m et dalle de 0,8 m : genre `post` à écrire | non | fait |
| 27 | Portail bas à deux battants de chêne, seuil de pierre | (665–703, 625–690) | jour | présent | fort | réutiliser | genre `gate`, plein, 1,6 m | non | fait |
| 28 | Portail haut, qui ouvre la cour sur la rampe | (800–828, 498–550) | jour | présent | fort | réutiliser | genre `gate`, plein, 1,6 m | non | fait |
| 29 | Mur de clôture en pierre taillée, du portail bas à l'appentis | (100–560, 495–700) | jour | présent | fort | code | comme le n° 21, 1 m de haut, couronné | oui | fait |
| 30 | Mur entre cour et rampe, à redans | (672–1 100, 400–575) | jour | présent | fort | code | comme le n° 21, 1,2 m | oui | fait |
| 31 | Mur bas au fond à droite, derrière les parterres | (890–1 100, 383–415) | jour | présent | moyen | réutiliser | genre `wall`, 0,8 m | non | fait |
| 32 | Potager : choux bleutés, salades, feuilles rousses, en carrés | (160–340, 505–570) | jour | présent | fort | réutiliser | genre `bed` aux couleurs de légumes : touffes de 0,3 m, bleu-vert et roux | non | fait |
| 33 | Mur de lierre entre potager et cour, tas de bois | (212–345, 480–545), (195–230, 495–515) | jour | mur et lierre ; pas de tas de bois | moyen | réutiliser | `wall`, `vine`, quelques `rod` couchés | non | partiel |
| 34 | Jardinet de la maison : gazon, arbre rond, fleurs roses | (530–680, 560–655) | jour | présent | fort | réutiliser | `yard` vert, arbre de 2,5 m, `bush` | non | fait |
| 35 | Arbres autour de l'appentis | (55–130, 375–500), (130–168, 490–520) | jour | présent | fort | réutiliser | trois arbres de 2 à 4 m | non | fait |
| 36 | Haie sauvage au pied du mur, tout le long du blé | (40–560, 500–720), (590–640, 660–712) | jour | présent | fort | réutiliser | une trentaine de `bush` et `tuft`, 0,3 à 1 m | non | fait |

### Le blé et les chemins

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 37 | Trois grands champs de blé mûr au premier plan, tranche droite, sillons visibles | (0–505, 510–840), (110–1 060, 735–864), (865–1 536, 580–864) | jour et nuit | présent | fort | réutiliser | genre `wheatField`, 0,9 m ; la nappe sans trou est demandée dans la fiche de Valensole, n° 55 | non | fait |
| 38 | Chemin de terre à deux ornières, d'un bord à l'autre | (0–1 420, 565–864) | jour | présent | fort | réutiliser | genres `path` et `ruts`, herbe entre les deux et sur les bords | non | fait |
| 39 | Second chemin, du portail bas vers l'avant droit ; carrefour de terre claire | (690–870, 690–740), (780–1 160, 720–864) | jour | présent | fort | réutiliser | `path`, `ruts`, `yard` au carrefour | non | fait |
| 40 | Haie basse le long du second chemin, buissons isolés | (745–1 100, 715–864), (455–500, 700–740) | jour | présent | fort | réutiliser | une vingtaine de `bush`, 0,5 à 1 m | non | fait |
| 41 | Petit escalier de pierre au bout du chemin, sous la terrasse, et ses buissons | (1 385–1 425, 543–573), (1 295–1 536, 500–590) | jour | présent | moyen | réutiliser | quatre `step`, une dizaine de `bush` | non | fait |
| 42 | Blé derrière le village, sur toute la largeur | (0–520, 305–440), (890–1 536, 273–550) | jour | présent : le vrai champ, prolongé jusqu'aux murs | fort | réutiliser | `land.crops` en blé | non | fait |
| 43 | Deux haies droites dans ces champs, à droite | (905–1 536, 315–385) | jour | absent | moyen | réutiliser | `bush` de 1,5 m, tous les 2 m | non | plus tard |
| 44 | Le blé ondule (fiche PDF) | tous les champs | jour et nuit | pas vérifié | moyen | réutiliser | le vent du moteur sur les rangs | non | à vérifier |

### Le lointain

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 45 | Rideau de forêt continu, arbres ronds | (0–1 536, 195–330) | jour | présent : la vraie forêt, feuillage à facettes du moteur | fort | réutiliser | `land.woods`, complété par les vrais bois | non | fait |
| 46 | Prés verts et grands arbres isolés, derrière à gauche | (40–540, 260–305) | jour | absent : le vrai champ de blé est gardé | moyen | réutiliser | `land.crops` en herbe, deux arbres de 6 à 7 m | non | plus tard |
| 47 | Collines basses et bleues à l'horizon | (0–1 536, 185–210) | jour | présent : le lointain du moteur | moyen | réutiliser | le lointain du moteur | non | fait |
| 48 | Ciel bleu, quelques nuages allongés | tout le haut | jour | absent : ciel du jeu | moyen | écarté | le ciel est commun à toute la ligne, comme décidé par OshOEz pour la nuit le 2026-12-28 | non | écarté |
| 49 | Étoiles dorées et pointillés blancs dans le ciel : le « couloir aérien » de la fiche PDF | (460, 143), (961, 143), (1 150, 39), (1 418, 200) | jour | absent | moyen | plus tard | un dessin posé sur la photo, pas un objet ; la voie du jeu tient ce rôle. À montrer à OshOEz | non | à faire |

### La nuit

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 50 | Fenêtres de l'auberge : quatre au rez, cinq à l'étage, trois lucarnes ; deux de plus sur le côté gauche | (540–870, 270–410) | nuit | présent | fort | réutiliser | quatorze `pane` | non | fait |
| 51 | Deux lanternes de part et d'autre de la porte de l'auberge | (727, 377), (765, 370) | nuit | présent | fort | réutiliser | deux `bulbs`, une `lamp`, `spill` sur le perron | non | fait |
| 52 | Points de lumière au bout des flèches de l'auberge ; celui de la tour, bien plus fort, en étoile | (601, 188), (716, 156), (830, 187), (1 150, 38) | nuit | présent | fort | réutiliser | trois `bulbs`, un gros pour la tour avec `lamp` | non | fait |
| 53 | Tour : deux fenêtres hautes, une au milieu, lucarne, porte vitrée | (1 126–1 170, 158–210), (1 126, 286), (1 127, 375) | nuit | présent | fort | réutiliser | quatre `pane`, `lit` pour la porte | non | fait |
| 54 | Lanterne sur le parapet du balcon | (1 242, 292) | nuit | présent | moyen | réutiliser | `bulbs`, `lamp` | non | fait |
| 55 | Cinq lampes sur les piliers et la rambarde de la terrasse, plancher éclairé | (1 226, 407), (1 248, 380), (1 291, 417), (1 322, 399), (1 352, 398) | nuit | présent | fort | réutiliser | cinq `bulbs`, deux `lamp`, `spill` | non | fait |
| 56 | Dépendance : cinq lanternes, une fenêtre, une au pignon, une à l'appentis | (246, 441), (298, 432), (346–355, 418), (408–417, 403), (319, 428), (186, 399), (176, 488) | nuit | présent | fort | réutiliser | cinq `bulbs`, deux `lamp`, trois `pane` | non | fait |
| 57 | Maison : sept fenêtres, lanterne sur la porte, lanterne de l'annexe | (390–450, 520–605), (543, 533), (620, 570), (418, 589), (654, 564) | nuit | présent | fort | réutiliser | sept `pane`, deux `bulbs`, deux `lamp` | non | fait |
| 58 | Lanternes des deux portails | (661, 650), (720, 640), (796, 520), (843, 508) | nuit | présent | fort | réutiliser | quatre `bulbs`, deux `lamp`, `spill` sur le seuil et la rampe | non | fait |
| 59 | Trois bornes carrées de verre et de fer, sur les chemins | (538, 730), (799, 696), (996, 784) | nuit | présent | fort | code | trois `lantern` | non | fait |
| 60 | Spots au ras du sol, sous les arbres et les buissons | (892, 648), (1 022, 614), (720, 680), (640, 445), (865, 415), (1 215, 594) | nuit | présent | fort | réutiliser | genre `lamp` à 0,1 m du sol, une dizaine | non | fait |
| 61 | Petites lampes dans le mur du potager et les parterres | (148, 535), (299, 591), (852, 462), (912, 472), (619, 462), (665, 505), (717, 510) | nuit | trois lampes seulement | moyen | réutiliser | une dizaine de `bulbs` | non | partiel |
| 62 | Petit escalier du bout du chemin : deux lampes, marches dorées | (1 359, 550), (1 412, 543) | nuit | présent | moyen | réutiliser | deux `bulbs`, une `lamp` | non | fait |
| 63 | Pleine lune à droite de la tour, blé gris-brun sous la lune | (1 291, 57), tous les champs | nuit | absent | moyen | écarté | OshOEz, le 2026-12-28 : le ciel de nuit du jeu reste tel quel, commun à toute la ligne. Le clair de lune sur les champs suit la fiche de Valensole, n° 45 | non | écarté |

## Les places

Ce que la photo impose :

- la vue est prise de haut, au-dessus du carrefour des deux chemins, face à la cour ;
- l'auberge est au fond, au milieu, façade vers l'avant droit, son côté gauche visible ;
- la dépendance part de son coin gauche et file vers l'avant gauche ; avec l'auberge et la rampe, elle ferme la cour sur trois côtés ;
- la maison est au premier plan à gauche, façade vers le blé de gauche, pignon et annexe vers l'appareil ; elle cache le bas de la cour ;
- la rampe part du portail bas, presque au milieu du premier plan, longe la cour et monte vers la droite jusqu'à la tour ;
- la tour est seule, à droite, sur la butte ; elle dépasse tout et rien ne passe devant elle ;
- la terrasse de bois est à droite de la tour, au-dessus du chemin et du blé ;
- la cour reste vide au milieu.

Tirées du plan (relevé du 2026-12-29), en mètres : [droite, devant] ; dans `spots`, le troisième nombre est la hauteur. Le premier nombre de chaque nom est le numéro de l'élément. `up` est la hauteur du sol au-dessus de la cour. Les bâtiments sont dans le tableau de « Le plan ».

- « Vu » : lu sur la photo, sur un sol à la hauteur `up`. « Supposé » : le pied est caché, ou le tracé complète la photo ; les étages 1 à 4 et 6 le sont parce qu'ils se ferment sous les bâtiments.
- Dans une `line`, un troisième nombre est la hauteur de ce point.
- Pour un mur « dessus », `up` ou le troisième nombre est la hauteur du **dessus** : il descend de `size` à partir de là. « Son pied » : il monte.
- Genres sans forme dans `build/dressing.ts` à ce jour : `level`, `cliff`, `deck`, `woodpile`, `house`, `spire`, `hedge`, `woods`. `post` est un piquet de bois : les piliers de pierre de ce village attendent le leur.
- Pas de place au sol : n° 7, 8, 44, 47 à 58, 62 et 63. Les lumières se posent sur les modèles.

```json
{
"étage 1 : chemin et blés de devant, −1,45 (supposé)": {"kind":"level","up":-1.45,"line":[[-46,28],[-24,40],[0,42],[24,40],[46,24],[46,8],[30,11],[24,8],[0,8],[-30,4],[-46,0]]},
"étage 2 : champs de derrière et de droite, −0,45, 1 m au-dessus du chemin (supposé)": {"kind":"level","up":-0.45,"line":[[23.2,2.2],[24.6,5.4],[25.7,6.7],[27.3,8.6],[28,10],[46,17],[46,-46],[-46,-46],[-46,-9],[-32,-5.4],[-27,-3.5],[-10,-4],[10,-4]]},
"étage 3 : potager, maison, jardinet et entrée de la rampe, −1 (supposé)": {"kind":"level","up":-1,"line":[[-28.1,-0.5],[-24.9,1.8],[-23.6,2.2],[-22.3,3.4],[-18.9,5.9],[-14.5,9.4],[-11.6,11.3],[-6.3,15.2],[-3.8,17.1],[-3.3,17.3],[-1.2,17.2],[0.7,16.4],[4.3,12.5],[5.4,10.7],[3.6,8.1],[-0.6,9.8],[-0.9,9.5],[-3.9,7.1],[-5.5,9.4],[-8.6,7.1],[-14,4.6],[-16.4,2.8],[-18.6,1.3],[-21.9,-1.3],[-24.9,-1.6],[-28.6,-2.6]]},
"étage 4 : la cour, 0, fermé sous l’auberge et la dépendance (supposé)": {"kind":"level","line":[[-24.9,2],[-22.2,3.5],[-20,0.4],[-18.6,1.3],[-16.4,2.8],[-14,4.6],[-8.6,7.1],[-5.5,9.4],[-3.9,7.1],[-0.9,9.5],[0.4,9.7],[2.9,8.2],[4.2,7.3],[7.5,4.3],[11.1,1.4],[13.2,-0.8],[16.6,-5.5],[17.3,-12],[14.5,-14],[11.5,-17.2],[9.8,-21.2],[5,-26.8],[-11.5,-13],[-15.5,-13],[-20,-8],[-26,1.5]]},
"étage 5 : la rampe, `way` : milieu du pavé, de −1 à 3,55, 2,8 m de large (vu)": {"kind":"level","size":2.8,"line":[[0.8,11.8,-1],[4.4,9.2,0],[8.5,6.3,1.17],[11.9,3.8,2.15],[14.9,1.6,3.03],[16.7,0.3,3.55]]},
"étage 6 : le dessus de la butte, 3,55, sous la tour et derrière la terrasse (supposé)": {"kind":"level","up":3.55,"line":[[15.1,-1],[15.4,-4.4],[16.8,-5.6],[18.7,-6.2],[21.6,-4.2],[23.2,-1.9],[23.4,0.4],[20.6,2.8],[18.2,4.4],[16.2,5.4],[17.2,2]]},
"20 rampe pavée, son milieu (vu)": {"kind":"path","size":2.7,"line":[[0.8,11.8,-1],[4.4,9.2,0],[8.5,6.3,1.17],[11.9,3.8,2.15],[14.9,1.6,3.03],[16.7,0.3,3.55]]},
"20 entrée pavée, du portail bas au pied de la rampe (vu)": {"kind":"yard","up":-1,"line":[[-3.1,15.2],[-1.7,13.4],[-0.2,11.3],[0,10.7],[1.6,12.9],[0.1,13.9],[-1.2,14.6]]},
"20 bordure de pierre de la rampe, côté cour, dessus (vu)": {"kind":"wall","size":0.15,"line":[[4.2,7.6,0.29],[7.6,5.2,1.27],[11,2.7,2.24],[14.1,0.5,3.13],[15.9,-0.8,3.65]]},
"21 mur de la rampe côté chemin, dessus : à plat depuis le portail bas (vu)": {"kind":"wall","size":1.8,"line":[[1.3,15.9,0.4],[4.3,12.5,0.35],[5.5,10.7,0.45]]},
"21 mur de la rampe côté chemin, dessus : il monte avec elle, 0,45 m au-dessus du pavé (vu)": {"kind":"wall","size":1.6,"line":[[5.4,10.6,0.45],[9.4,7.7,1.62],[12.9,5.2,2.59],[15.9,3,3.48],[17.7,1.7,4]]},
"22 pied de la falaise et du soubassement (vu)": {"kind":"cliff","up":-1.45,"size":4.5,"line":[[1.2,15.9],[2.9,14.9],[5.4,13.4],[8.1,12],[11.1,10.1],[13.9,8.4],[17.4,6.5],[20.1,5.3],[22,4.4],[22.7,3.9]]},
"23 terrasse de bois, contour du plancher (vu)": {"kind":"deck","up":3.55,"line":[[19,5.3],[20.6,6.7],[24.6,3.4],[23.8,-0.1],[22.3,-1.8],[21,-0.8],[18.2,1.2]]},
"23 garde-corps de fer, entre les piliers (vu)": {"kind":"fence","up":3.55,"size":0.6,"line":[[19,5.3],[20.6,6.7],[24.6,3.4],[23.8,-0.1],[22.3,-1.8],[21.7,-2.5]]},
"23 cinq piliers de la terrasse, 0,6 m de côté (vu)": {"kind":"post","up":3.55,"spots":[[19,5.1,0.8],[20.6,6.5,0.7],[24.2,3.6,0.8],[23.8,-0.1,0.6],[22.3,-1.8,0.6]]},
"24 lierre et buissons au-dessus de la falaise (vu)": {"kind":"vine","up":2.4,"spots":[[18.4,3.9,1.4],[15.7,6.3,1.1],[14,7.5,0.8],[11.8,10.4,0.9],[10.8,12.2,0.9]]},
"24 buissons accrochés, plus bas (vu)": {"kind":"vine","up":0.6,"spots":[[11.9,7.5,1],[10,8.4,0.7],[7.2,13,0.9],[6.8,13.2,0.7],[4.6,15.8,0.5]]},
"25 trois arbres au pied de la rampe (vu)": {"kind":"tree","up":-1.45,"spots":[[5.7,13.3,2.1],[10,10.6,3.2],[16.7,6.6,4.5]]},
"25 buissons au pied du mur et de la falaise (vu)": {"kind":"bush","up":-1.45,"spots":[[1.1,16.5,0.7],[2.1,15.7,1.3],[3.3,14.6,1.4],[4.8,14.2,0.6],[6.8,13.2,0.9],[7.7,12.5,1.1],[10.8,10.5,0.9],[12.3,9.5,1],[14.3,8.4,1],[15.1,8,1.3],[17.2,6.6,0.6],[18.5,6.1,1.4],[19.3,5.8,1.8],[20.7,5.1,1.6],[21,6.3,0.5],[22.9,4.9,0.9]]},
"26 piliers du portail bas et de l’angle, chapeau plat (vu)": {"kind":"post","up":-1.45,"spots":[[-3.3,17.3,1.4],[-1.2,17.2,2.3],[0.7,16.4,2.3]]},
"26 piliers du portail haut (vu)": {"kind":"post","up":-0.4,"spots":[[2.6,8.6,2.4],[4.5,7.1,2.4]]},
"26 pilier isolé de la cour (vu)": {"kind":"post","spots":[[-4.4,1,2.1]]},
"26 pilier dans le mur de la rampe (vu)": {"kind":"post","up":0.83,"spots":[[7.2,5.3,2]]},
"26 pilier au milieu de la rampe (vu)": {"kind":"post","up":1.95,"spots":[[11.6,1,1]]},
"26 pilier du bout, près de la tour (vu)": {"kind":"post","up":2.85,"spots":[[14.9,-1.6,1.3]]},
"27 portail bas, deux battants pleins (vu)": {"kind":"gate","up":-1.05,"size":1.5,"line":[[-0.7,17],[0.2,16.4]]},
"27 deux marches devant le portail bas (vu)": {"kind":"step","up":-1.45,"size":0.2,"line":[[-0.5,17],[0.6,16.1]]},
"28 portail haut, deux battants pleins (vu)": {"kind":"gate","size":1.6,"line":[[3.2,8.3],[4.1,7.7]]},
"29 mur de clôture, dessus, du pilier d’angle au potager (vu)": {"kind":"wall","up":-0.4,"size":1.05,"line":[[-3.8,17.1],[-6.3,15.2],[-11.6,11.3],[-14.5,9.4],[-18.9,5.9],[-22.3,3.4]]},
"29 mur de clôture, dessus, devant l’appentis (vu)": {"kind":"wall","up":-0.4,"size":1.05,"line":[[-23.6,2.2],[-24.9,1.8],[-25.5,1.4],[-28.1,-0.5]]},
"29 mur de clôture, dessus, entre le pilier d’angle et le portail bas (vu)": {"kind":"wall","up":-0.2,"size":1.25,"line":[[-2.8,17.4],[-1.4,16.4]]},
"29 porte de bois à gauche de l’appentis (vu)": {"kind":"gate","up":-1,"size":1.6,"line":[[-26,-1.1],[-24.7,-0.2]]},
"30 mur entre cour et rampe, dessus : du coin de l’annexe au portail haut (vu)": {"kind":"wall","size":1.9,"line":[[-1,11,1.2],[2.5,8.4,1.25]]},
"30 mur entre cour et rampe, dessus : du portail haut au premier pilier (vu)": {"kind":"wall","size":1.7,"line":[[4.9,6.9,1.75],[6.7,5.5,2.05]]},
"30 mur entre cour et rampe, dessus : du premier au deuxième pilier (vu)": {"kind":"wall","size":2.2,"line":[[7.8,3.7,2.05],[11.2,1.3,2.3]]},
"30 mur entre cour et rampe, dessus : au-delà (vu)": {"kind":"wall","size":2.6,"line":[[12.1,0.4,2.65],[14.4,-1.5,3]]},
"31 mur bas du fond, son pied (vu)": {"kind":"wall","size":0.9,"line":[[9.2,-19],[11.5,-17.2],[14.5,-14],[16.8,-12.4]]},
"32 potager, carrés de choux et de salades (vu)": {"kind":"bed","up":-1,"rows":127,"line":[[-22.5,1.8],[-22,-0.6],[-18.9,0.9],[-16.7,2.5],[-14.3,4.8],[-13.8,6],[-15.1,7.7],[-17.9,5.8],[-20.3,3.9]]},
"32 bordure de pierre entre potager et cour de la maison (vu)": {"kind":"wall","up":-0.75,"size":0.25,"line":[[-14.9,8.5],[-13.3,6.9]]},
"32 petite cour dallée derrière la maison (vu)": {"kind":"yard","up":-1,"line":[[-14.8,8.2],[-13.5,6.6],[-12,10.5],[-12.9,9.7]]},
"33 mur de lierre, dessus, au ras de la cour (vu)": {"kind":"wall","up":0.05,"size":1.05,"line":[[-21.9,-1.3],[-18.6,1.3],[-16.4,2.8],[-14,4.6]]},
"33 lierre sur ce mur (vu)": {"kind":"vine","up":-1,"spots":[[-20,-0.2,1],[-17.6,1.6,1],[-16.8,2,1.1],[-15.8,2.7,1.3]]},
"33 tas de bois (vu)": {"kind":"woodpile","up":-1,"spots":[[-21.3,0,0.7]]},
"34 gazon du jardinet (vu)": {"kind":"yard","up":-1,"line":[[-5.9,14.3],[-4.4,15.5],[-3.2,15],[-1.8,13.2],[-0.2,11.2],[-0.5,10.8],[-1.4,10.8],[-2.6,12.2],[-4.4,12.9],[-5.4,13.9]]},
"34 arbre rond du jardinet (vu)": {"kind":"tree","up":-1,"spots":[[-4,14.6,2.7]]},
"34 fleurs et buissons du jardinet (vu)": {"kind":"bush","up":-1,"spots":[[-5.2,14.6,0.3],[-2.9,13.2,0.5],[-2.7,12.1,0.5],[-2,11.5,0.4],[-1.3,11,0.8],[-0.5,10.8,0.8],[0.6,10.1,0.9]]},
"35 arbres autour de l’appentis (vu)": {"kind":"tree","up":-1,"spots":[[-26.7,-0.8,3.3],[-23.2,1.5,1.5]]},
"35 arbres derrière la dépendance et au bout du chemin (supposé)": {"kind":"tree","up":-0.45,"spots":[[-32.5,-4.8,2.1],[-31.1,-12,3.4]]},
"36 haie sauvage au pied du mur (vu)": {"kind":"bush","up":-1.45,"spots":[[-28.1,-0.5,1.1],[-26.2,1,1.1],[-23.9,2.8,0.4],[-21.9,4.3,0.6],[-20.3,5.1,0.9],[-19.5,6.1,0.8],[-18.6,6.3,0.6],[-16.9,7.8,0.9],[-15.4,9,0.6],[-13.5,10.4,0.8],[-12.8,10.9,0.9],[-11.9,11.4,1.1],[-10.3,12.8,1.1],[-9.1,13.7,1],[-8.3,14.5,0.6],[-7,15.3,0.5],[-6.3,16,0.7],[-5.4,16.9,0.5],[-4.9,16.7,0.5],[-4.4,17,0.8],[-3.5,18,0.5],[-2.7,18.4,0.7],[-2.1,17.8,1.5],[-1.5,17.4,0.6],[-0.8,17.4,0.4]]},
"5 raccord entre dépendance et auberge : toit raide, égout à 3,8 m, faîte à 5,5 m (supposé)": {"kind":"house","size":5.5,"line":[[-13.4,-9.6],[-9.6,-9.2],[-11,-12.6],[-14.5,-13.2]]},
"5 cheminée du raccord (supposé)": {"kind":"chimney","spots":[[-13,-12,7.6]]},
"6 flèche derrière l’auberge, pointe de fer comprise (supposé)": {"kind":"spire","spots":[[-1.2,-22.5,14]]},
"9 cour de sable clair, visible (vu)": {"kind":"yard","line":[[-18.3,-0.2],[-17,-3.5],[-16.7,-4.9],[-15.4,-7.2],[-13.5,-11.6],[-12.5,-10.9],[-8.8,-6.5],[-4.7,-4.3],[-1.3,-7.2],[0.6,-9.9],[3.2,-12.4],[3.7,-14],[8.5,-18.1],[9.1,-17.5],[12.4,-14],[14.1,-11.9],[11.3,-14],[7.9,-12.1],[5.2,-9.4],[3.3,-7.6],[3,-5.5],[4.8,-3.5],[7.6,-2.1],[8.1,-2.8],[5.4,0],[3.3,1.6],[2.6,3.8],[-1.3,7],[-2.8,1.6],[-4.7,2.3],[-7,-1.7],[-12.2,-6.5],[-14.1,-2.1],[-14.1,4.3],[-16.6,2.5]]},
"10 perron, du seuil au sable, six marches (vu)": {"kind":"stairs","size":2.2,"line":[[0.7,-14.8,0.67],[1.7,-10.9,0]]},
"10 bordures fleuries du perron (vu)": {"kind":"bush","spots":[[0,-10.9,1.9],[-0.3,-9.9,0.8],[2,-15.7,1.1],[2.5,-12.4,0.5]]},
"11 plate-bande de gauche, au pied de l’auberge (vu)": {"kind":"bed","line":[[-7.3,-6.5],[-4.8,-5.1],[-1.4,-7.8],[-2,-10.4],[-4.4,-9.2],[-6.4,-8.1]]},
"11 buissons de la plate-bande de gauche (vu)": {"kind":"bush","spots":[[-5.9,-8.3,0.9],[-4.6,-8.5,1.1],[-3.9,-9,0.9],[-2.9,-9.9,0.8],[-6.8,-6.5,0.7]]},
"11 plate-bande de droite (vu)": {"kind":"bed","line":[[3.9,-15.4],[5.5,-14],[8.9,-18.4],[9.2,-20.7],[5.5,-16]]},
"11 buissons de la plate-bande de droite (vu)": {"kind":"bush","spots":[[4.6,-16,1.2],[6,-16,0.6],[6.6,-16.9,1],[7.8,-18.1,1.1]]},
"12 petit parterre, muret, son pied (vu)": {"kind":"wall","size":0.55,"line":[[3.2,-6.1],[4.6,-4.1],[5.1,-6.5],[3.8,-8.3],[3.2,-6.1]]},
"12 grand parterre, muret, son pied (vu)": {"kind":"wall","size":0.6,"line":[[5,-7],[7.6,-2.6],[8.5,-3.5]]},
"12 grand parterre, bordure basse du fond (vu)": {"kind":"wall","size":0.2,"line":[[5,-7],[7.9,-12.1],[11.3,-14.3],[14,-11.4]]},
"12 gazon des parterres (vu)": {"kind":"yard","line":[[5.5,-7.6],[7.8,-11.4],[11.2,-13.5],[13.7,-11.1],[12.8,-9],[10.3,-7.2],[8,-4.5]]},
"12 quatre buis en boule (vu)": {"kind":"bush","spots":[[4.3,-6.5,0.8],[6.6,-8.7,1],[-3,1.6,0.9],[-3.4,1.1,0.4]]},
"13 arbre à fleurs blanches, arbre rond (vu)": {"kind":"tree","spots":[[8.6,-5.9,3],[11.9,-9.4,4]]},
"14 grand arbre derrière le pavillon droit (supposé)": {"kind":"tree","up":-0.45,"spots":[[10.5,-24.6,5.2]]},
"15 cyprès de la cour (vu)": {"kind":"cypress","spots":[[-0.8,7,3.8],[2.3,4.5,2.9],[-13.6,-14.8,4.7],[15.6,-13.7,3.9]]},
"15 cyprès derrière la dépendance, pied caché (supposé)": {"kind":"cypress","up":-0.45,"spots":[[-25.3,-7,6.9]]},
"15 cyprès derrière la dépendance, pied caché, 2 (supposé)": {"kind":"cypress","up":-0.45,"spots":[[-14.7,-17,7]]},
"16 gros buisson clair, angle gauche de l’auberge (vu)": {"kind":"tree","spots":[[-9.3,-6.3,2.7]]},
"17 bosquet sombre derrière la maison (vu)": {"kind":"bush","spots":[[-5.2,1.6,1.5],[-6,1.6,1.2]]},
"18 herbe au pied de la dépendance (vu)": {"kind":"yard","line":[[-20.7,-1.4],[-18.6,0.2],[-17,-3.5],[-17,-5.1],[-17.9,-5.5],[-18.8,-3]]},
"18 buissons au pied de la dépendance (vu)": {"kind":"bush","spots":[[-20,-1,0.9],[-18.6,-2.1,0.9],[-16.9,-5.1,1],[-14.8,-10.9,0.6],[-14.1,-11.4,1.5],[-13.8,-12.9,1.3],[-21.3,-1.7,0.4]]},
"18 marches des deux portes, quatre (vu)": {"kind":"stairs","size":1.6,"line":[[-19.5,-1.5,0.5],[-18.4,-0.5,0]]},
"19 caisse de bois et bûches (vu)": {"kind":"crate","spots":[[-17.6,-2.4,0.8],[-17.2,-2.8,0.6]]},
"37 blé de gauche (vu)": {"kind":"wheatField","up":-1.45,"rows":118,"line":[[-29.2,1.4],[-22,6.2],[-14.4,11.9],[-9.8,15.9],[-7,17.7],[-4.7,19.1],[-4.8,18.9],[-6.2,19.8],[-9,21.6],[-11.7,23],[-13.9,24.1],[-16.5,25.4],[-34.7,4.9]]},
"37 blé du milieu (vu)": {"kind":"wheatField","up":-1.45,"rows":57,"line":[[-11.3,25.4],[-7.7,24.4],[-3.6,22.2],[-1,21],[0.1,20.8],[1.3,21.2],[4.8,23.6],[7.4,25.7],[8.9,26],[-1.1,27.2]]},
"37 blé de droite (vu)": {"kind":"wheatField","up":-1.45,"rows":65,"line":[[4.6,18.5],[8.6,15.8],[17.5,11.3],[23.2,9.7],[26.3,11.9],[30.3,13.6],[18.3,26],[15.1,25.4],[11.8,22.5],[8.8,21],[6.1,19.3],[4.6,18]]},
"38 grand chemin de terre, son milieu (vu)": {"kind":"path","up":-1.45,"size":2,"line":[[-15,24.9],[-13,24.2],[-10.8,22.5],[-8.1,20.6],[-5.2,19.6],[-2.3,18.8],[0.7,17.5],[4.4,15.5],[9.2,12.9],[14.8,10.1],[20.9,7.6],[25.1,6.5]]},
"38 ses deux ornières (vu)": {"kind":"ruts","up":-1.45,"size":1.2,"line":[[-13,24.2],[-10.8,22.5],[-8.1,20.6],[-5.2,19.6],[-2.3,18.8],[0.7,17.5],[4.4,15.5],[9.2,12.9],[14.8,10.1],[20.9,7.6],[25.1,6.5]]},
"38 chemin du bord gauche, qui file derrière l’appentis (vu)": {"kind":"path","up":-1.1,"size":2.2,"line":[[-34.2,-3.1],[-32.7,-3.7],[-31.9,-4.9],[-31.3,-5.9]]},
"39 second chemin (vu)": {"kind":"path","up":-1.45,"size":1.5,"line":[[1.8,17.8],[4.3,19.3],[6.6,20.8],[8.4,22.4],[10.2,24],[11.4,25.2]]},
"39 ses ornières (vu)": {"kind":"ruts","up":-1.45,"size":1.1,"line":[[2.6,18.3],[4.3,19.3],[6.6,20.8],[8.4,22.4],[10.2,24],[11.4,25.2]]},
"39 carrefour de terre claire (vu)": {"kind":"yard","up":-1.45,"line":[[-0.6,17.4],[0.5,16.7],[2.1,16.9],[4.4,15.6],[2.7,17.5],[4.3,19.3],[2.1,18.7],[0.3,18.8],[-2.3,19],[-0.3,18]]},
"40 haie basse le long du second chemin (vu)": {"kind":"bush","up":-1.45,"spots":[[1.9,19.6,0.9],[2.7,20,0.6],[3,20.3,0.6],[3.9,20.8,0.8],[4.4,21.3,0.8],[5.1,21.5,0.8],[5.7,21.7,0.5],[6.2,22.2,0.5],[6.7,22.5,0.6],[7.4,22.9,0.6],[7.1,23.4,0.7],[7.6,23.9,0.6],[8.2,24.3,1],[8.6,24.5,0.7],[9,24.9,0.6],[9.4,25,0.6]]},
"40 buissons isolés (vu)": {"kind":"bush","up":-1.45,"spots":[[-5.4,19.6,1.2],[3.6,17.9,0.5],[-4.3,19.6,0.4]]},
"41 petit escalier de quatre marches (vu)": {"kind":"stairs","size":1.6,"line":[[25,6.4,-1.45],[25.4,6.1,-0.45]]},
"41 mur bas du champ de droite, dessus (vu)": {"kind":"wall","up":-0.45,"size":1,"line":[[23.2,3.2],[24.6,5.6],[25.7,6.7],[27.3,8.6],[27.8,9.6]]},
"41 buissons de l’escalier (vu)": {"kind":"bush","up":-1.45,"spots":[[22.4,4.3,2],[23.9,5.5,2],[25.2,5.6,0.7],[26.7,7.2,1.8],[27.3,7.4,1.5],[28.4,8.4,1.3]]},
"42 blé de derrière, partie proche, à droite (supposé)": {"kind":"wheatField","up":-0.45,"rows":152,"line":[[23.6,1.2],[25,4.8],[26.5,7],[28.1,9.2],[31.5,11.9],[62.7,-26.8],[57.1,-34.4],[43.1,-49.9],[32.1,-56.2],[15.5,-69.6],[9.8,-23.8],[19.3,-19.8],[27.8,-14.6]]},
"42 blé de derrière, partie proche, à gauche (supposé)": {"kind":"wheatField","up":-0.45,"line":[[-33.8,-5.4],[-30.5,-4.6],[-34.8,-23.8],[-27.4,-61.6],[-32.4,-89.4],[-50,-79.8],[-63.1,-64.2],[-68.6,-57.7]]},
"42 blé de derrière, seconde bande à droite (vu)": {"kind":"wheatField","up":-0.45,"line":[[16.1,-74.5],[44.5,-53.3],[58.4,-36.3],[86.6,-78.7],[64.9,-102.1],[52.5,-127.2],[21.7,-138.4]]},
"43 première haie droite (vu)": {"kind":"hedge","up":-0.45,"size":1.5,"line":[[15.8,-72.5],[25,-65.9],[32.7,-58.4],[43.9,-51.9],[52.1,-43.2],[57.7,-35.3]]},
"43 bande d’herbe et seconde haie, au pied du bois (vu)": {"kind":"hedge","up":-0.45,"size":1.5,"line":[[22.3,-143.2],[54.4,-133.7],[66.8,-106.9],[78.2,-90.7],[88.8,-82.1]]},
"45 pied du rideau de forêt, à gauche (vu)": {"kind":"woods","up":-0.45,"line":[[-70.1,-60],[-64.7,-66.8],[-58.5,-74.5],[-50.9,-82.1],[-33,-92.1]]},
"45 second rideau à gauche, derrière les prés (vu)": {"kind":"woods","up":-0.45,"line":[[-127.3,-156.6],[-108.5,-168.6],[-42.2,-175.2]]},
"45 pied du rideau de forêt, à droite (vu)": {"kind":"woods","up":-0.45,"line":[[25.6,-175.2],[59.4,-151],[69,-111.9],[82,-97.6],[93.7,-89.4]]},
"46 prés verts derrière la première haie, à gauche (vu)": {"kind":"yard","up":-0.45,"line":[[-127.3,-156.6],[-108.5,-168.6],[-42.2,-175.2],[-29,-108.5],[-45,-99.1],[-70.2,-93.4]]},
"46 grand arbre isolé et son voisin (vu)": {"kind":"tree","up":-0.45,"spots":[[-49.5,-89.4,6.6],[-34,-93.4,5.8]]},
"59 trois bornes de verre et de fer (vu)": {"kind":"lantern","up":-1.45,"spots":[[-3.8,19.5,0.7],[2.8,17.4,0.6],[7.2,22.1,0.6]]},
"60 spots au ras du sol (vu)": {"kind":"lamp","up":-1.45,"size":0.1,"spots":[[5.8,13.6,0.1],[10.3,10.8,0.1],[0.8,15.8,0.1],[17.4,8.9,0.1]]},
"60 et 61 spots de la cour (vu)": {"kind":"lamp","size":0.1,"spots":[[-4.3,-8.3,0.1],[7.5,-16.6,0.1],[-2.2,1.1,0.1],[0,3.4,0.1],[5.9,-4.7,0.1],[3.6,-14,0.1],[-0.8,-10.1,0.1]]}
}
```

## Ce qui jure, sans être un manque

| | Constat, avant la pose | Correction |
|---|---|---|
| Taille | De la dépendance à la terrasse, 50 m, bien plus que le cercle de 17 m | La photo a le droit de dépasser |
| Pierre | Une même pierre sur la photo ; deux tons dans les modèles, l'auberge est la plus claire. La maison et la dépendance ont de gros blocs, l'auberge et la tour des petits | `tint` par pièce |
| Murs | Le genre `wall` fait de la pierre sèche ; ici tous les murs sont en blocs taillés, à couronnement | Une variante « pierre de taille », utile aussi aux quais du Beffroi |

## Plus tard, par Meshy

| N° | Élément | Image à fournir ou à générer | Crédits estimés | Autres villages qui s'en serviraient |
|---|---|---|---|---|
| 8 | Grenier à grain, si OshOEz le veut malgré la photo | la pièce 04, prête | 30 | les villages de plaine |
| 1 | Auberge avec sa flèche de derrière et ses six marches | recadrage (400–920, 130–470) | 34 | aucun |

## Ce qui n'est pas vérifié

- La fluidité sur un vrai téléphone : seuls les triangles et les appels sont comptés.
- Le passage en vol en continu : le village n'a été vu que sur des images fixes.
- La pluie, le brouillard, l'aube et le crépuscule ; seuls le soleil de 10 h à 14 h, la nuit et la neige au sol ont été regardés.
- Le vol libre n'est compté que sur une grille lâche, fine seulement autour des pires vues.
- Ce que la photo cache reste supposé : l'arrière de l'auberge et la place de sa flèche, l'arrière de la butte, les champs de derrière.
- Le vent sur le blé (n° 44).

## Les tours

| Tour | Manques d'effet fort | Faits | Triangles et appels de dessin |
|---|---|---|---|
| 1 à 6, 2026-12-29 | tout absent ; puis pierre trop brune, sol vert menthe, talus gris, vue tournée à 484 000 triangles | lieu, étages du sol, rampe, cinq bâtiments recuits avec leur ombre, pierre de taille, blés, lumières ; bas-côtés et roche aux couleurs du style, sol allégé | trop, vue tournée |
| 7 et 8 | la neige et l'arrière, jamais regardés ; flèche de derrière sans appui | tourelle sous la flèche | non noté |
| 9 | vu de la voie, un disque de blé étranger au vrai champ | blé de raccord au code et à l'axe du vrai champ, vraie forêt gardée | non noté |
| 10 et 11 | rangs coupés à la limite, budget de la vue tournée | rangs sans coupure, vrais bois à 70 %, faîtages de terre cuite | 350 263 et 118 ; vue tournée : 441 496 et 133 ; en vol libre : 457 087, trop |
| 12 | budget dépassé en vol libre, blé doré collé au vrai champ derrière la terrasse | ce champ rendu au vrai blé, éboulis ôtés, un quart des choux en moins, blocs de mur de 1,45 m, vrais bois à 65 % | 350 229 et 118 ; vue tournée : 441 510 et 133 ; en vol libre : 449 421 et 135 au plus |
| 13 à 15 | la nuit : blé du premier plan mauve, vrai blé orange ; forêt gris-bleu de jour ; 446 632 triangles en vol libre | vrai blé sous la lune et le gris du village, plantes et forêt reteintées, lampe de la tour réduite ; rangs en cellules fines ; après la fusion de la Durance, sol fin réglé à 8 cm (`land.flat`), sans quoi les marches du portail étaient enterrées | 304 540 et 121 ; vue tournée : 396 691 et 139 ; en vol libre : 435 814 et 139 au plus |

Budget du dernier tour, pour 450 000 triangles et 150 appels permis :

- **Dans l'axe du vol**, sur les cinq écrans, du km 21,5 au km 24,5, tous les 50 m : 304 540 triangles et 121 appels au plus.
- **Vue tournée** autour d'elle, du km 21,9 au km 23,9, tous les 100 m : 396 691 triangles (km 23) et 139 appels (km 22,9) au plus.
- **En vol libre**, sur ordinateur, à 3 et 8 m au-dessus de ce qui se dresse, jusqu'à 470 m : 435 814 triangles et 139 appels au plus, à 240 m au nord. Compté tous les 20 m et 15°, puis tous les 5 m et 5° autour des trois vues les plus lourdes et de celle qui a le plus d'appels. Une vue un peu plus lourde peut se cacher entre deux points de la grille.

Marge : 14 000 triangles et 11 appels.

Écart des coins, par bâtiment : auberge 4,2 px, belvédère 4,8, maison 6,0, tour 6,5, dépendance 9,5.

Pour revoir la comparaison, depuis la racine, après `npm run build` :
`node outils/capture.mjs --page village --style tuffeau --ligne chartres-paris --place=2,45.8,12,2.5,11.8 --ciel soleil@13 --ciel nuit`

### Genres et options ajoutés

- **`build/dressing.ts`** : `flags` (dallage), `ashlar` (mur de pierre de taille à couronnement, qui peut monter), `pier` (pilier à chapeau plat), `deck` (plancher), `lodge` (petit corps à toit d'ardoise), `spire` (flèche), `tilled` (terre bêchée), `cabbage` (choux) ; `undergrowth` prend une taille.
- **`build/styles.ts`** : la palette peut porter `leaf`, `grass`, `verge` et `wheat`.
- **`land.thin`** : la part des arbres que gardent les vrais bois du carreau. **`land.flat`** : l'écart permis au sol fin, 30 cm sans lui ; 8 ici, pour les marches basses.
- **`build/crops.ts`** : un rang ne s'arrête plus à la limite entre deux morceaux du même champ.

- **`build/styles.ts`, `light`** : la lumière du village, le mécanisme des Pavillons de Zinc, plus `wheat`, la teinte du vrai blé autour ; la nuit, il prend la lune et le gris des plantes du village, sans quoi il reste orange.
- **`build/crops.ts`, `build/decor.ts`** : à moins de 600 m d'un village vu en vol et posé au milieu des champs, les rangs restent en cellules de 62 m (`nearArrival`, `rows`), comme autour de Valensole. Seuls les plus proches gardent leur forme détaillée : 45 000 triangles de moins dans la pire vue, le même nombre d'appels. Pas autour de Zinc, en forêt, où les appels manquent.

Les marches sont en `stairs`, les bornes des chemins en `lantern`.

### Ce qui reste, comparé à la photo

Du plus gros au plus petit. Aucun ne se règle par une teinte ou une place.

1. **La forêt** : arbres à facettes et troncs visibles, là où la photo a un rideau touffu. Ce sont les arbres du moteur, communs à toute la ligne. La nuit, elle est plus sombre et moins bleue que la photo.
2. **Le ciel** : sans nuages de jour ; violet et sans lune la nuit, là où la photo est bleue. Il est commun à toute la ligne, décision d'OshOEz.
3. **Les champs** : le grain du vrai blé est plus gros que celui des trois champs du premier plan. Ni haies droites (n° 43) ni prés à gauche (n° 46).
4. **La cour, la nuit** : plus sombre et plus grise que celle de la photo, que les lampes dorent en entier.
5. **Les buissons** : des boules plus régulières que les vrais ; le potager a moins de feuilles.
6. **La maison** : deux lucarnes entières au lieu d'une et demie.
7. **Vus de derrière**, la tourelle, le raccord et le dos du rocher sont gris à l'ombre, là où l'auberge reste claire ; aucune photo ne montre ce côté.
