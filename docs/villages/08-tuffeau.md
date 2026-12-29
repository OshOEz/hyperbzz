# Le Seuil des Blés (08-tuffeau) : fiche d'habillage

Ce que montre la photo, ce que montre le jeu, et le sort de chaque écart. Tenue par le skill `creer-village`. Étapes 1 et 3 faites le 2026-12-29 ; rien n'est posé dans le jeu. Sauf mention contraire, les sorts sont des choix de l'agent.

- **Ligne et lieu** : à choisir à l'étape 2. [lieux.md](lieux.md) propose un plateau de blé au-dessus de l'Eure, sur `chartres-paris`, où il n'y a encore aucune halte
- **Bâtiments** (pièce, modèle, crédits) : auberge et tour depuis les pièces fournies ; maison, longue dépendance et rocher du belvédère refaits d'après la photo ; `village-tuffeau-{auberge,tour,maison,dependance,belvedere}.glb`, vus sur leurs quatre côtés. 158 crédits dépensés
- **Dernière comparaison** : aucune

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
| Auberge | trois marches au lieu de six, donc un rez moins haut sur son soubassement | moyen | `step` devant, ou l'auberge levée de 0,4 m sur une `terrace` |
| Auberge | il manque la flèche d'une tourelle derrière le faîte, au milieu | moyen | n° 6 |
| Auberge | 4,1 m de profondeur seulement ; le côté gauche paraît plus profond sur la photo | moyen | `scale` en profondeur, réglé par l'Architecte |
| Auberge | pierre plus blanche et plus froide que les quatre autres modèles | moyen | `tint` tiré vers 229-208-181 |
| Auberge | pointes des pavillons un peu tordues | faible | aucune |
| Tour | sans pointe : trop fine, la simplification la coupait en morceaux flottants | moyen | n° 7 |
| Maison | porte au ras du sol, seconde lucarne nette là où celle de la photo est à moitié dessinée | faible | aucune ; la photo de nuit en montre bien deux |
| Maison | grosse pour l'auberge si les deux portes font 1,6 m ; sur la photo sa porte est plus petite | moyen | `scale` vers 0,8, réglé par l'Architecte |
| Dépendance | bout droit fermé par un pignon ; sur la photo il se perd dans un raccord bas, à cheminée, contre l'auberge | moyen | n° 5 |
| Dépendance | ardoise neuve et unie, sans les traces claires de la photo | faible | aucune |
| Rocher | terrasse de 4,1 × 4,2 m ; environ 6 m de large sur la photo, à l'œil | fort | `scale` en largeur, réglé par l'Architecte |
| Rocher | parapet plein autour de la terrasse ; la photo a des garde-corps de fer noir entre des piliers de pierre | moyen | n° 23 |
| Rocher | la terrasse part vers l'avant droit, le côté droit est un mur droit au lieu de roche | moyen | tourner le modèle, buissons du n° 41 |
| Rocher | la rampe n'est pas dans le modèle | fort | n° 20 et 21 |

## Le lieu : ce que la photo exige

À vérifier à l'étape 2 sur les vrais carreaux ; `lieux.md` a déjà mesuré deux lieux.

1. **Du blé mûr tout autour**, jusqu'à quelques mètres des murs, et derrière jusqu'au bois ; ses rangs filent en longues lignes.
2. **Un rideau de forêt continu**, sur toute la largeur, à 200 ou 300 m derrière à l'œil, puis d'autres bois et des collines basses, bleues.
3. **Un horizon presque plat.** Il passe au-dessus du faîte de l'auberge ; seule la flèche de la tour et les pointes le dépassent.
4. **Une clairière de prés verts** derrière à gauche, entre le blé et la forêt.
5. **Une butte de roche claire** à droite, seul relief du village.
6. **Ni autre maison, ni route, ni ville.** Un hameau minuscule se devine très loin, au fond à droite.
7. **Un soleil bas venu de la droite et de devant**, chaud ; ciel bleu, rares nuages.

### Le relief et l'eau

De haut en bas, lus à l'œil. **À mesurer par l'Architecte.**

| Niveau | Hauteur au-dessus du chemin | Ce qu'il porte | Ce qui le tient |
|---|---|---|---|
| Dessus de la butte | 5 m | tour, terrasse de bois | le modèle `belvedere` : falaise, pilier, consoles |
| Rampe pavée | de 0,5 m au portail bas à 5 m à la tour, sur 30 m environ | rien : c'est la « chaussée de tuffeau » du village | mur de pierre côté chemin, puis roche ; muret côté cour |
| Cour | 0,5 à 1 m | auberge, dépendance, maison, parterres | mur d'enceinte |
| Potager | un peu sous la cour | carrés de légumes | mur d'enceinte, muret couvert de lierre côté cour |
| Chemin et champs | 0 | blé, chemins de terre | — |

Le champ de droite, derrière le petit escalier, paraît 1 m plus haut que le chemin.

**Aucune eau.** Une tache gris-bleu au milieu du parterre de droite (850–900, 440–450) peut être un petit bassin ou du gravier à l'ombre : illisible.

## L'organisation

*À écrire par l'Architecte (étape 4).*

## Le plan

*À écrire par l'Architecte (étape 4).*

## Les matières

*À mesurer par l'Architecte (étape 4).* La fiche PDF donne cette palette : tuffeau `#E5D7B9`, ardoise `#414E5E`, blé mûr `#C5A04F`, chêne brun `#79583D`, vert prairie `#62764C`. Les relevés de la photo sont dans le tableau des moyennes, plus haut.

## Les éléments

OshOEz, le 2026-12-28 : quand la photo et le vrai terrain se contredisent, la photo gagne. Aucune ligne n'est donc écartée à cause du lieu.
`Genre` : une forme de `build/dressing.ts`, existante ou à écrire. Les places sont en pixels de la photo de 1 536 × 864 ; les tailles sont lues à l'œil, l'Architecte les remesure.

### Les bâtiments

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Grande auberge à deux pavillons, trois lucarnes, trois cheminées | (515–893, 188–448) | jour | absent | fort | réutiliser | modèle `auberge`, une fois | non | à faire |
| 2 | Tour à flèche et son balcon, sur la butte | (1 097–1 258, 70–407) | jour | absent | fort | réutiliser | modèle `tour`, une fois, sur le dessus du rocher | non | à faire |
| 3 | Maison du devant, à deux cheminées, annexe en retour | (342–675, 415–640) | jour | absent | fort | réutiliser | modèle `maison`, une fois, façade vers le blé de gauche, pignon vers l'appareil | non | à faire |
| 4 | Longue dépendance et son appentis | (105–480, 335–510) | jour | absent | fort | réutiliser | modèle `dependance`, une fois | non | à faire |
| 5 | Raccord entre dépendance et auberge : toit bas raide, cheminée, deux petites fenêtres | (470–518, 283–400) | jour | absent | moyen | code | genres `annex` et `chimney`, contre le pavillon gauche | non | à faire |
| 6 | Flèche d'une tourelle derrière l'auberge | (700–730, 150–213) | jour | absent | moyen | code | un cône d'ardoise à quatre pans de 1,5 m, un `rod` | oui | à faire |
| 7 | Pointe de fer de la tour, au-dessus de la boule | (1 150, 55–75) | jour | absent | moyen | réutiliser | un `rod` de 1 m, 3 cm d'épaisseur | non | à faire |
| 8 | Grenier à grain de l'archive | nulle part sur la photo | — | absent | faible | écarté | la photo ne le montre pas ; dans la fiche PDF seulement | non | écarté |

### La cour et ses jardins

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 9 | Cour de sable clair, d'un seul tenant de la dépendance à l'auberge | (270–400, 455–500), (560–880, 420–525) | jour | absent | fort | réutiliser | genre `yard`, beige rosé, sur un étage de `levels` | non | à faire |
| 10 | Perron de six marches et ses bordures fleuries | (708–785, 400–440) | jour | absent | fort | réutiliser | genre `step`, trois de plus, `tuft` et `bush` de 0,5 m des deux côtés | non | à faire |
| 11 | Plates-bandes au pied de l'auberge, bordure de pierre | (590–690, 425–455), (800–890, 390–420) | jour | absent | fort | réutiliser | `bush` de 0,5 à 1 m, `tuft` jaunes et roux, `wall` de 0,1 m | non | à faire |
| 12 | Parterres carrés à murets, gazon et boules de buis | (793–1 000, 418–478) | jour | absent | fort | code | `wall` de 0,5 m, `yard` vert, buis en boule : `bush` rond et serré | non | à faire |
| 13 | Arbre à fleurs blanches et arbre rond dans les parterres | (880–937, 395–452), (935–997, 362–442) | jour | absent | fort | réutiliser | arbres de 2,5 et 3,5 m, fleurs blanches sur le premier | non | à faire |
| 14 | Grand arbre derrière le pavillon droit | (890–935, 310–390) | jour | absent | moyen | réutiliser | arbre de 4 m | non | à faire |
| 15 | Six cyprès : deux derrière l'annexe, un devant le raccord, deux derrière la dépendance, un près de la rampe | (690, 485), (774, 492), (483, 375), (199, 345), (473, 310), (1 022, 385) | jour | absent | fort | réutiliser | genre `cypress`, 2 à 3,5 m | non | à faire |
| 16 | Gros buisson clair à l'angle gauche de l'auberge | (490–568, 398–455) | jour | absent | fort | réutiliser | `bush` de 2 m, vert-jaune | non | à faire |
| 17 | Bosquet sombre, buis et pilier isolé derrière la maison | (565–625, 448–500), (635–660, 475–500) | jour | absent | moyen | réutiliser | `bush`, pilier du n° 26 | non | à faire |
| 18 | Marches, herbe et buissons au pied de la dépendance | (245–400, 440–490) | jour | absent | moyen | réutiliser | `yard` vert étroit, une douzaine de `bush` et `tuft` | non | à faire |
| 19 | Petite table ou caisse de bois contre la dépendance | (308–338, 456–476) | jour et nuit | absent | faible | réutiliser | genre `bench`, ou caisse de 0,6 m | non | à faire |

### La rampe et la butte

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 20 | Rampe pavée de tuffeau, du portail bas jusqu'à la tour | (705–1 145, 405–625) | jour | absent | fort | code | `land.levels` : un `way` montant de 5 m, 3 m de large ; pavés clairs en `path` à écrire | oui | à faire |
| 21 | Mur de la rampe côté chemin, à couronnement plat, qui monte avec elle | (705–1 145, 420–670) | jour | absent | fort | code | `wall` en gros blocs taillés, points de `line` à hauteur : la pierre sèche actuelle est trop rustique | oui | à faire |
| 22 | Falaise de tuffeau sous la rampe, blocs taillés puis roche nue | (880–1 300, 455–600) | jour | absent | fort | réutiliser | modèle `belvedere` au bout ; entre lui et le chemin, `fade` de 0,3 m et la couleur de roche du sol | non | à faire |
| 23 | Terrasse de bois en porte-à-faux : garde-corps de fer, cinq ou six piliers de pierre | (1 160–1 360, 383–445) | jour | absent | fort | réutiliser | dans le modèle ; garde-corps en `rod` noirs au-dessus des parapets | non | à faire |
| 24 | Lierre et buissons qui retombent de la butte | (900–1 230, 420–540) | jour | absent | fort | réutiliser | genre `vine` et `bush` à flanc, une dizaine | non | à faire |
| 25 | Trois arbres et une haie de buissons au pied de la rampe | (858–920, 580–645), (960–1 050, 520–615), (1 130–1 215, 455–575), (750–850, 620–680) | jour | absent | fort | réutiliser | arbres de 2,5, 3,5 et 4,5 m, une douzaine de `bush` | non | à faire |

### L'enceinte et le potager

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 26 | Piliers carrés à chapeau plat, une dizaine | (638–730, 612–695), (570, 678), (788–845, 485–550), (908, 478), (1 005, 432), (404, 432), (612, 467) | jour | absent | fort | code | bloc de 0,6 × 0,6 × 1,8 m et dalle de 0,8 m : genre `post` à écrire | non | à faire |
| 27 | Portail bas à deux battants de chêne, seuil de pierre | (665–703, 625–690) | jour | absent | fort | réutiliser | genre `gate`, plein, 1,6 m | non | à faire |
| 28 | Portail haut, qui ouvre la cour sur la rampe | (800–828, 498–550) | jour | absent | fort | réutiliser | genre `gate`, plein, 1,6 m | non | à faire |
| 29 | Mur de clôture en pierre taillée, du portail bas à l'appentis | (100–560, 495–700) | jour | absent | fort | code | comme le n° 21, 1 m de haut, couronné | oui | à faire |
| 30 | Mur entre cour et rampe, à redans | (672–1 100, 400–575) | jour | absent | fort | code | comme le n° 21, 1,2 m | oui | à faire |
| 31 | Mur bas au fond à droite, derrière les parterres | (890–1 100, 383–415) | jour | absent | moyen | réutiliser | genre `wall`, 0,8 m | non | à faire |
| 32 | Potager : choux bleutés, salades, feuilles rousses, en carrés | (160–340, 505–570) | jour | absent | fort | réutiliser | genre `bed` aux couleurs de légumes : touffes de 0,3 m, bleu-vert et roux | non | à faire |
| 33 | Mur de lierre entre potager et cour, tas de bois | (212–345, 480–545), (195–230, 495–515) | jour | absent | moyen | réutiliser | `wall`, `vine`, quelques `rod` couchés | non | à faire |
| 34 | Jardinet de la maison : gazon, arbre rond, fleurs roses | (530–680, 560–655) | jour | absent | fort | réutiliser | `yard` vert, arbre de 2,5 m, `bush` | non | à faire |
| 35 | Arbres autour de l'appentis | (55–130, 375–500), (130–168, 490–520) | jour | absent | fort | réutiliser | trois arbres de 2 à 4 m | non | à faire |
| 36 | Haie sauvage au pied du mur, tout le long du blé | (40–560, 500–720), (590–640, 660–712) | jour | absent | fort | réutiliser | une trentaine de `bush` et `tuft`, 0,3 à 1 m | non | à faire |

### Le blé et les chemins

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 37 | Trois grands champs de blé mûr au premier plan, tranche droite, sillons visibles | (0–505, 510–840), (110–1 060, 735–864), (865–1 536, 580–864) | jour et nuit | absent | fort | réutiliser | genre `wheatField`, 0,9 m ; la nappe sans trou est demandée dans la fiche de Valensole, n° 55 | non | à faire |
| 38 | Chemin de terre à deux ornières, d'un bord à l'autre | (0–1 420, 565–864) | jour | absent | fort | réutiliser | genres `path` et `ruts`, herbe entre les deux et sur les bords | non | à faire |
| 39 | Second chemin, du portail bas vers l'avant droit ; carrefour de terre claire | (690–870, 690–740), (780–1 160, 720–864) | jour | absent | fort | réutiliser | `path`, `ruts`, `yard` au carrefour | non | à faire |
| 40 | Haie basse le long du second chemin, buissons isolés | (745–1 100, 715–864), (455–500, 700–740) | jour | absent | fort | réutiliser | une vingtaine de `bush`, 0,5 à 1 m | non | à faire |
| 41 | Petit escalier de pierre au bout du chemin, sous la terrasse, et ses buissons | (1 385–1 425, 543–573), (1 295–1 536, 500–590) | jour | absent | moyen | réutiliser | quatre `step`, une dizaine de `bush` | non | à faire |
| 42 | Blé derrière le village, sur toute la largeur | (0–520, 305–440), (890–1 536, 273–550) | jour | partiel : les vrais champs | fort | réutiliser | `land.crops` en blé | non | à faire |
| 43 | Deux haies droites dans ces champs, à droite | (905–1 536, 315–385) | jour | absent | moyen | réutiliser | `bush` de 1,5 m, tous les 2 m | non | à faire |
| 44 | Le blé ondule (fiche PDF) | tous les champs | jour et nuit | à vérifier | moyen | réutiliser | le vent du moteur sur les rangs | non | à faire |

### Le lointain

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 45 | Rideau de forêt continu, arbres ronds | (0–1 536, 195–330) | jour | partiel : à vérifier au lieu choisi | fort | réutiliser | `land.woods`, complété par les vrais bois | non | à faire |
| 46 | Prés verts et grands arbres isolés, derrière à gauche | (40–540, 260–305) | jour | partiel | moyen | réutiliser | `land.crops` en herbe, trois arbres de 12 m | non | à faire |
| 47 | Collines basses et bleues à l'horizon | (0–1 536, 185–210) | jour | partiel : à vérifier | moyen | réutiliser | le lointain du moteur | non | à faire |
| 48 | Ciel bleu, quelques nuages allongés | tout le haut | jour | absent : ciel du jeu | moyen | écarté | le ciel est commun à toute la ligne, comme décidé par OshOEz pour la nuit le 2026-12-28 | non | écarté |
| 49 | Étoiles dorées et pointillés blancs dans le ciel : le « couloir aérien » de la fiche PDF | (460, 143), (961, 143), (1 150, 39), (1 418, 200) | jour | absent | moyen | plus tard | un dessin posé sur la photo, pas un objet ; la voie du jeu tient ce rôle. À montrer à OshOEz | non | à faire |

### La nuit

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 50 | Fenêtres de l'auberge : quatre au rez, cinq à l'étage, trois lucarnes ; deux de plus sur le côté gauche | (540–870, 270–410) | nuit | absent | fort | réutiliser | quatorze `pane` | non | à faire |
| 51 | Deux lanternes de part et d'autre de la porte de l'auberge | (727, 377), (765, 370) | nuit | absent | fort | réutiliser | deux `bulbs`, une `lamp`, `spill` sur le perron | non | à faire |
| 52 | Points de lumière au bout des flèches de l'auberge ; celui de la tour, bien plus fort, en étoile | (601, 188), (716, 156), (830, 187), (1 150, 38) | nuit | absent | fort | réutiliser | trois `bulbs`, un gros pour la tour avec `lamp` | non | à faire |
| 53 | Tour : deux fenêtres hautes, une au milieu, lucarne, porte vitrée | (1 126–1 170, 158–210), (1 126, 286), (1 127, 375) | nuit | absent | fort | réutiliser | quatre `pane`, `lit` pour la porte | non | à faire |
| 54 | Lanterne sur le parapet du balcon | (1 242, 292) | nuit | absent | moyen | réutiliser | `bulbs`, `lamp` | non | à faire |
| 55 | Cinq lampes sur les piliers et la rambarde de la terrasse, plancher éclairé | (1 226, 407), (1 248, 380), (1 291, 417), (1 322, 399), (1 352, 398) | nuit | absent | fort | réutiliser | cinq `bulbs`, deux `lamp`, `spill` | non | à faire |
| 56 | Dépendance : cinq lanternes, une fenêtre, une au pignon, une à l'appentis | (246, 441), (298, 432), (346–355, 418), (408–417, 403), (319, 428), (186, 399), (176, 488) | nuit | absent | fort | réutiliser | cinq `bulbs`, deux `lamp`, trois `pane` | non | à faire |
| 57 | Maison : sept fenêtres, lanterne sur la porte, lanterne de l'annexe | (390–450, 520–605), (543, 533), (620, 570), (418, 589), (654, 564) | nuit | absent | fort | réutiliser | sept `pane`, deux `bulbs`, deux `lamp` | non | à faire |
| 58 | Lanternes des deux portails | (661, 650), (720, 640), (796, 520), (843, 508) | nuit | absent | fort | réutiliser | quatre `bulbs`, deux `lamp`, `spill` sur le seuil et la rampe | non | à faire |
| 59 | Trois bornes carrées de verre et de fer, sur les chemins | (538, 730), (799, 696), (996, 784) | nuit | absent | fort | code | borne de 0,5 m en quatre `rod` et un toit, `glow` dedans, `spill` autour | non | à faire |
| 60 | Spots au ras du sol, sous les arbres et les buissons | (892, 648), (1 022, 614), (720, 680), (640, 445), (865, 415), (1 215, 594) | nuit | absent | fort | réutiliser | genre `lamp` à 0,1 m du sol, une dizaine | non | à faire |
| 61 | Petites lampes dans le mur du potager et les parterres | (148, 535), (299, 591), (852, 462), (912, 472), (619, 462), (665, 505), (717, 510) | nuit | absent | moyen | réutiliser | une dizaine de `bulbs` | non | à faire |
| 62 | Petit escalier du bout du chemin : deux lampes, marches dorées | (1 359, 550), (1 412, 543) | nuit | absent | moyen | réutiliser | deux `bulbs`, une `lamp` | non | à faire |
| 63 | Pleine lune à droite de la tour, blé gris-brun sous la lune | (1 291, 57), tous les champs | nuit | absent | moyen | écarté | OshOEz, le 2026-12-28 : le ciel de nuit du jeu reste tel quel, commun à toute la ligne. Le clair de lune sur les champs suit la fiche de Valensole, n° 45 | non | écarté |

## Les places

Aucune place n'est écrite : elles se mesurent aux étapes 2 et 4. Ce que la photo impose :

- la vue est prise de haut, au-dessus du carrefour des deux chemins, face à la cour ;
- l'auberge est au fond, au milieu, façade vers l'avant droit, son côté gauche visible ;
- la dépendance part de son coin gauche et file vers l'avant gauche ; avec l'auberge et la rampe, elle ferme la cour sur trois côtés ;
- la maison est au premier plan à gauche, façade vers le blé de gauche, pignon et annexe vers l'appareil ; elle cache le bas de la cour ;
- la rampe part du portail bas, presque au milieu du premier plan, longe la cour et monte vers la droite jusqu'à la tour ;
- la tour est seule, à droite, sur la butte ; elle dépasse tout et rien ne passe devant elle ;
- la terrasse de bois est à droite de la tour, au-dessus du chemin et du blé ;
- la cour reste vide au milieu.

```json
{}
```

## Ce qui jure, sans être un manque

| | Constat, avant le placement | Correction |
|---|---|---|
| Taille | De la dépendance à la terrasse, environ 45 m à l'œil, bien plus que le cercle de 17 m | La photo a le droit de dépasser |
| Pierre | Une même pierre sur la photo ; deux tons dans les modèles, l'auberge est la plus claire. La maison et la dépendance ont de gros blocs, l'auberge et la tour des petits | `tint` par pièce |
| Murs | Le genre `wall` fait de la pierre sèche ; ici tous les murs sont en blocs taillés, à couronnement | Une variante « pierre de taille », utile aussi aux quais du Beffroi |

## Plus tard, par Meshy

| N° | Élément | Image à fournir ou à générer | Crédits estimés | Autres villages qui s'en serviraient |
|---|---|---|---|---|
| 8 | Grenier à grain, si OshOEz le veut malgré la photo | la pièce 04, prête | 30 | les villages de plaine |
| 1 | Auberge avec sa flèche de derrière et ses six marches | recadrage (400–920, 130–470) | 34 | aucun |

## Ce qui n'est pas vérifié

- Les modèles n'ont été vus que dans `facades.mjs`, pas dans le jeu.
- Les niveaux, les tailles et les nombres sont lus à l'œil : l'Architecte les mesure.
- Que la tour, son balcon et l'arrivée de la rampe tiennent ensemble sur le dessus du rocher : seule la place a été mesurée.
- Les lieux de `lieux.md` n'ont pas été confrontés à cette liste ; aucune halte n'existe sur `chartres-paris`.

## Les tours

| Tour | Manques d'effet fort | Faits | Triangles et appels de dessin |
|---|---|---|---|
| Aucun : inventaire et cinq bâtiments, le 2026-12-29 | | | |
