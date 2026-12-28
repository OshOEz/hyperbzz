# Le Moulin des Lavandes (06-valensole) : fiche d'habillage

Ce que montre la photo, ce que montre le jeu, et le sort de chaque écart. Tenue par le skill `creer-village`.

- **Ligne et lieu** : arrivée de Lyon–Valensole, (939 378 ; 6 308 808) en Lambert-93
- **Bâtiments** (pièce, modèle, crédits) : auberge, moulin et ses ailes, maison (deux fois), séchoir ; 4 × 30 crédits, et 20 pour un essai écarté
- **Dernière comparaison** : 2026-12-28, tour 1, vues produites par `node outils/capture.mjs --page village --style valensole`

## Les éléments

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Cour de terre claire, traces de roues | centre, et jusque derrière la petite maison | jour | partiel : la terre est là, mais unie, à bord net, et elle s'arrête au pied des maisons | fort | code | genre `yard` : remplacer son contour par `P1`. Deux ornières de 0,25 m, écartées de 1,1 m, un ton plus sombre (`#c9a878`), du portail à la porte ronde puis vers le séchoir (`P1`). Bord brisé : décaler les points du contour de ±0,4 m | non | à faire |
| 2 | Chemin qui sort de la cour vers l'avant droit, puis longe les champs | avant, à droite | jour | partiel : une langue large qui s'arrête net à 20 m | fort | code | nouveau genre `path`, même technique que `yard` (`fill` et `pen`) : bande de 2,5 m autour de la ligne `P2`, deux ornières. Il finit à 41 m, entre les champs et les vraies plantes à parfum | non | à faire |
| 3 | Chemin qui longe le muret, puis passe derrière la petite maison | devant le muret, puis à gauche | jour | absent | moyen | code | `path` de 1,6 m, ligne `P3`. Il passe sur la jachère, pas sur les rangs | non | à faire |
| 4 | Muret de pierres sèches en arc, qui ferme la cour | devant, de la petite maison au portail | jour | absent : la cour se fond dans l'herbe | fort | code | nouveau genre `wall` : 21,6 m, ligne `P4`. 0,6 m de haut, 0,4 d'épaisseur. Deux assises de `box` de 0,35 à 0,6 m de long, joints décalés, chaque pierre tournée de ±6° et teintée entre `#b99a68` et `#dcc391`, une sur huit dépasse de 0,1 m. Sans face du dessous : 10 triangles la pierre | oui | à faire |
| 5 | Murets du séchoir, et mur entre moulin et maison de droite | droite ; arrière | jour | absent | moyen | code | `wall`, lignes `P5` : deux bouts de 0,8 m de haut à droite du séchoir ; un mur de 2,5 m, haut de 1,2 m (quatre assises), du moulin à la maison | oui | à faire |
| 6 | Portail et barrière de bois | au bout du muret, devant le chemin | jour | absent | moyen | code | nouveau genre `fence`, `box` de bois `#6b4a32`. Clôture : poteaux de 0,12 × 1 m tous les 1,6 m et deux lisses de 0,08 m, ligne `P6`. Portail fermé de 2,6 m : deux montants de 1,15 m, trois lisses, une écharpe | non | à faire |
| 7 | Massif de lavande cerné de pierres, au milieu de la cour | centre | jour | partiel : deux boudins violets de 4,6 m, sans pierres | fort | réutiliser | `wall` fermé d'une seule assise (0,35 m), ligne `P7`, qui remplace le massif (2,4 ; 4). Dedans, neuf touffes `row` de 0,9 à 1,3 m de long, 0,5 à 0,8 m de haut, chacune tournée au hasard, et un buisson de 0,9 m à droite, en (3,1 ; 5,6) | non | à faire |
| 8 | Grand massif étagé de lavande et de fleurs, entre auberge, moulin, maison de droite et séchoir | centre droit | jour | partiel : un boudin violet | fort | réutiliser | `wall` d'une assise, ligne `P8`. Dedans, quatorze touffes `row` comme au n° 7, dont quatre blanc cassé (`#e9e2ee`), et les buissons `P9` « massif droit ». Remplace le massif (6,6 ; −1,6) | non | à faire |
| 9 | Buissons ronds verts | partout : devant le muret, près du séchoir, au pied des murs | jour | absent | fort | réutiliser | nouveau genre `bush` : `trees.push({ shape: 'shrub', … })`, comme `almond`. Quarante, places et hauteurs en `P9`. Ils portent ombre | non | à faire |
| 10 | Oliviers et arbustes gris-vert | gauche de la petite maison, droite du séchoir | jour | absent : les arbres gris-vert du jeu sont les amandiers | fort | réutiliser | nouveau genre `olive` : la forme `fruit` telle quelle, déjà gris-vert. Huit, places `P10` | non | à faire |
| 11 | Amandiers en fleurs, en longue rangée courbe | derrière, sur toute la largeur | jour | partiel : six arbres verts, sans fleurs, collés aux maisons | fort | réutiliser | dix-neuf, places `P11`, à la place des six. Couleur : une forme `almond` de plus dans `treeShapes()` (`build/trees.ts`), le même `fractalTree` que `fruit` avec `['#d9b3b0', '#fff3ee']`. Sans vert, la saison ne la change pas : en fleurs toute l'année, comme la lavande | oui | à faire |
| 12 | Cyprès | contre le moulin, à droite ; un conifère à sa gauche | jour | absent | moyen | code | nouveau genre `cypress` : trois cônes emboîtés à six côtés dans `solid`, largeur 0,18 × la hauteur, de `#24361f` à `#48602f`. Places `P12`. La forme `conifer` du moteur est un pin parasol, elle ne convient pas | non | à faire |
| 13 | Plante grimpante | angle gauche de la façade de l'auberge, et son côté droit | jour | absent | moyen | code | genre `vine` : douze blocs aplatis (icosaèdre de 0,25 à 0,45 m, épaisseur 0,12) dans `solid`, `#3f5a2c` à `#7d9448`, quatre taches roses. Repère de l'auberge : (−5,1 ; z 4,5), 0,8 × 2,4 m ; et (6,1 ; z 2,9), 0,9 × 2,2 m | oui | à faire |
| 14 | Pots de terre cuite fleuris | de part et d'autre de la porte ronde, côté droit de l'auberge | jour | absent | moyen | code | genre `pot` : tronc de cône à huit côtés, `#a8562f`, un rebord, et un `shrub` de même hauteur que le pot. Repère de l'auberge (x ; z ; hauteur) : (−2,4 ; 4,9 ; 0,6), (−1,7 ; 4,9 ; 0,4), (1,7 ; 5 ; 0,5), (6,6 ; 3,4 ; 0,5), (6,6 ; 0,2 ; 0,4) | non | à faire |
| 15 | Bancs de bois | façade de l'auberge, devant le volet droit ; un petit sur son côté droit | jour | absent | moyen | code | genre `bench` : assise 1,7 × 0,4 × 0,07 m à 0,45 m, deux pieds pleins, un dossier bas, `#7a5636`. Repère de l'auberge : (3,4 ; 5,1) le long du mur, et (6,6 ; −1,2) tourné de 90° | non | à faire |
| 16 | Charrette de bois | devant le volet gauche de l'auberge | jour | absent | moyen | plus tard | version simple maintenant, genre `cart` : plateau 1,5 × 0,8 m à 0,6 m, deux ridelles de 0,25 m, deux roues de 0,7 m (huit segments de jante, quatre rayons), deux brancards de 1 m posés au sol. Repère de l'auberge : (−3,7 ; 5,9), le long du mur | oui | à faire |
| 17 | Claies de lavande qui sèche | dans le séchoir, sur les tables | jour | absent : la table est vide | moyen | code | huit touffes `row` couchées, 0,55 × 0,9 m, 0,18 m de haut, sur la table du modèle : dessus à y = 0,94, z de −1,5 à −0,5, x de −2,1 à 2,1 (repère du séchoir) | non | à faire |
| 18 | Champs de lavande et de blé en bandes alternées | tout le devant | jour | partiel : les vraies cultures bordent à gauche et à droite, mais tout le devant est une herbe jaune vide | fort | réutiliser | genres `lavenderField` et `wheatField`, contours `P13`. Rangs `row` coupés par `spans` (`build/ground.ts`), couleurs de `cropOf('LAV')` et `cropOf('BTH')`, tournés de 35° (vers la droite et l'arrière) ; un rang tous les 1,6 m, touffes de 2,4 m, hautes de 0,75 m. Le sol de chaque bande par `fill`. Laisser 2,2 m libres autour du vrai arbre en (4,9 ; 22,1) | non | à faire |
| 19 | Haie basse le long du chemin, et sa bordure de pierres | avant droit | jour | absent | moyen | réutiliser | buissons `P9` « haie », de 0,6 à 1,1 m, et une bordure `wall` d'une assise de 0,2 m, ligne `P14` | non | à faire |
| 20 | Rochers et pierres éparses | au pied des murets, bords de la cour | jour | absent | faible | code | quarante `box` de 0,1 à 0,4 m, tournées au hasard, semées à moins de 0,8 m des lignes `P4`, `P7`, `P8`, `P5`, avec `hash` | non | à faire |
| 21 | Auvent, fenêtre à volets lavande et table de la maison de droite | droite, derrière | jour | absent : c'est la petite maison, à porte bleue | moyen | plus tard | version simple maintenant, dans `solid`, repère de la maison de droite : auvent de tuiles `#b5673c` 2 × 1,3 m contre le flanc droit (x 2,25), de 2,1 à 1,7 m de haut, sur deux piliers de pierre de 0,25 m ; un banc dessous | oui | à faire |
| 22 | Petites fenêtres de l'auberge, sur la façade et le côté droit | auberge | jour et nuit | absent | moyen | plus tard | version simple maintenant, dans `solid` : cadre de pierre, deux volets ouverts, carreau `#3d4258` de 0,6 × 0,9 m à y = 1,5. Repère de l'auberge : façade (−2,1 ; z 4,43) ; côté droit x 6,06, z 2,1 et −1,8. La nuit, une vitre chaude par fenêtre (n° 25) | oui | à faire |
| 23 | Contreforts de pierre | angles de l'auberge | jour | présent, plus petits que sur la photo | faible | réutiliser | déjà dans le modèle | non | fait |
| 24 | Falaise claire et grandes collines bleues | arrière-plan | jour | absent : le vrai plateau, et le vrai bourg sur la crête | moyen | écarté | le relief et les maisons sont ceux de l'IGN : on n'invente pas de falaise. Les amandiers (n° 11) cachent une partie du bourg | non | écarté |
| 25 | Fenêtres et porte ronde chaudes, appliques de part et d'autre | auberge | nuit | partiel : deux appliques et trois ouvertures luisent, mais les volets fermés s'allument en rayures et rien n'éclaire le sol devant la porte | fort | code | vitres du genre `glow` (n° 29) : par volet, un panneau de 0,55 × 1,5 m entre deux battants ouverts, à (±3,6 ; y 1,25 ; z 4,5) ; les trois fenêtres du n° 22 ; une nappe au sol de 1,8 m devant la porte, à (0 ; z 5,4). Dans `styles.ts`, une applique de plus en (−4,9 ; 2 ; 4,45), et retirer les deux lampes des volets | non | à faire |
| 26 | Séchoir éclairé de l'intérieur, lumière qui coule devant | séchoir | nuit | partiel : le fond luit, à demi caché par le toit ; le sol et la table restent sombres | fort | code | le tourner vers l'avant (voir « Ce qui jure »). Quatre ampoules `glow` de 0,12 m à y = 2,1, z −1,2, x −2,1, −0,7, 0,7 et 2,1 ; une nappe au sol de 3 m à (0 ; z 1,6) | non | à faire |
| 27 | Porte basse éclairée au pied du moulin | moulin | nuit | partiel : une tache de lumière sur un mur sans porte | fort | code | la lampe reste en (0 ; 2,2 ; 2,5) ; la porte vient avec le n° 34 ; une ampoule `glow` au-dessus d'elle et une nappe de 1,6 m au sol | non | à faire |
| 28 | Guirlande de petites lampes sur la plateforme | moulin, en haut à droite | nuit | partiel : le dessus de la plateforme est teinté, aucun point | fort | code | quatorze ampoules `glow` de 0,1 m, à y = 10,72, repère du moulin : neuf de x 2,5 à 4 à z 0,75, cinq de z 0,75 à −1,8 à x 4 | non | à faire |
| 29 | Lampes basses le long du muret, du chemin et sous les amandiers | partout au sol | nuit | partiel : huit lanternes sur poteau au milieu de la cour, halos de 6 m, rien autour | fort | code | le matériau n'accepte que huit lampes (`LAMPS`) : ajouter un seul maillage `glow`, technique **additive glow decal** : `#ffb347` × `U.night`, dégradé par les uv, mélange additif, sans écriture de profondeur, invisible le jour. Vingt-deux disques de 1,5 m de rayon, 0,05 m au-dessus du sol, et leur ampoule de 0,12 m : places `P15`. Remplace les huit lanternes sur poteau, que la photo ne montre pas | non | à faire |
| 30 | Fenêtres et applique des deux maisons | maisons | nuit | présent | fort | code | lampes de la fiche de style, en place | non | fait |
| 31 | Jardinet muré contre la petite maison : laurier fleuri, santolines, lavande, petite clôture | à droite de la petite maison | jour | partiel : un boudin violet posé devant, dans la cour | fort | réutiliser | `wall` d'une assise de 0,45 m, ligne `P16` ; cinq touffes `row` dedans et les buissons `P9` « jardinet », dont le laurier de 1,4 m. Derrière, 1,8 m de `fence` de 0,6 m entre (−7,6 ; 3) et (−5,8 ; 2,8). Remplace les massifs (−5,4 ; 8,6) et (−13,6 ; −0,6) | non | à faire |
| 32 | Buissons cernés de pierres au bord de la cour | devant le côté droit de l'auberge ; devant le séchoir | jour | absent | moyen | code | un cercle de sept pierres de 0,25 m, rayon 0,7 m, autour des buissons (4,6 ; −3,2), (4,4 ; −1,2) et (5,8 ; 9,6) | non | à faire |
| 33 | Pierres dressées et petit cairn | à droite du séchoir, derrière et au bout du muret | jour | absent | faible | code | quatre `box` étroites de 0,2 × 0,9 m au bout des murets `P5` ; un cairn de six pierres, 1,4 m, en (15,4 ; 4,2) | non | à faire |
| 34 | Porte basse et escalier au pied du moulin | moulin, en bas à droite | jour et nuit | absent | moyen | code | dans `solid`, repère du moulin : porte de planches 0,9 × 1,7 m, arrondie par trois `box`, contre le mur à z 2,45 ; encadrement de pierre de 0,15 m ; quatre marches de 1,2 × 0,28 × 0,16 m devant. Seuil à y = 0,64 | oui | à faire |
| 35 | Cheminée de la maison de droite | toit de la maison de droite | jour | absent | faible | code | `box` de pierre 0,45 × 0,45 m, de y 2,7 à 3,9, en (−0,8 ; z −1,2), repère de la maison ; un chapeau de tuile. Une seule des deux maisons | non | à faire |
| 36 | Fenêtre éclairée sur le flanc gauche de la petite maison | petite maison | jour et nuit | absent : flanc plein | faible | code | cadre 0,5 × 0,7 m à y 1,5, x −2,25, z 0,6 (repère de la maison), et une vitre `glow` | non | à faire |
| 37 | Fuseaux de blé et de lavande derrière les amandiers | arrière, sur toute la largeur | jour | partiel : la vraie lavande est à gauche, les vraies plantes à parfum à droite ; de l'herbe entre les deux | faible | réutiliser | `wheatField` entre (−2 ; −32), (20 ; −30), (19 ; −39) et (−1 ; −43), rangs tournés de 0°. En dernier, s'il reste du budget | non | à faire |
| 38 | Bois sombre sur la pente gauche | bord gauche | jour | absent | faible | écarté | la vraie parcelle de lavande est à cette place (carreau de l'IGN) | non | écarté |
| 39 | Lavande en très gros plan | tout premier plan, à gauche | jour | absent | moyen | plus tard | un effet d'objectif, au ras de l'appareil. Version simple maintenant : les bandes de `P13` vont jusqu'à 33 m, elle les survole en arrivant | oui | à faire |
| 40 | Herbes sèches et touffes basses | pied du muret, bords des chemins | jour | absent | faible | réutiliser | trente `shrub` de 0,2 à 0,35 m, semés comme les pierres du n° 20 | non | à faire |
| 41 | Pleine lune et nuages | ciel | nuit | absent : un ciel violet uni | moyen | écarté | le ciel est celui de l'heure et du temps réels, commun à toute la ligne ; il ne se règle pas dans un village | non | écarté |
| 42 | Lumières lointaines | collines | nuit | présent : les fenêtres du vrai bourg | faible | réutiliser | matériau `building`, en place | non | fait |

Toutes les colonnes sont remplies, pour chaque ligne. « Effet » : ce que l'œil perd si l'élément n'y est pas. Les genres et les places des lignes 31 à 42 sont des choix de l'agent.

## Les places

En mètres : (droite ; devant) depuis le centre, les axes de `decor.json` ; un troisième nombre est la hauteur. « Repère de l'auberge », « du moulin »… : (x ; z) du modèle, façade vers +z ;
ces objets suivent donc leur bâtiment s'il bouge. Murs mesurés sur les modèles : façade de l'auberge à z 4,41, côté droit à x 6,04 ; moulin à z 2,45 au pied ; maison à x ±2,23.

Places comparées par un calcul aux modèles, au carreau et au vrai semis, avec les bâtiments à leur place actuelle et à la place proposée plus bas : rien à 45 m ou plus,
rien sur une vraie culture en rangs, rien à moins de 1,5 m d'une vraie plante, rien dans un bâtiment. Le mur du moulin touche exprès le moulin.

```json
{
"P1 cour": [[-15,2.4],[-14.4,-1.6],[-12,-5],[-9.9,-2.6],[-9,-1.2],[3.4,-1.2],[4.8,-5.2],[9.6,-6],[9.2,-1.6],[12.6,1.8],[16.4,2],[16.6,5.4],[14.6,7],[14.6,11.2],[11,13],[8,13.4],[7,14.6],[4.2,14.2],[1,12.5],[-6,11.9],[-11,10.9],[-14.2,8.8]],
"P1 ornieres": [[[5.7,14],[4.8,10],[2,8.2],[-1.6,5],[-3,0]],[[4.8,10],[6,6.6],[5.6,2.4],[7,-3.6]]],
"P2 chemin devant": [[5.7,14.4],[7.2,16.6],[9,19],[10,22],[9.8,26],[8.6,31],[7,36],[5.4,41]],
"P3 chemin du muret": [[5.4,14.9],[1,15.3],[-5,15.2],[-10.6,14.5],[-14.9,12.7],[-17.6,9.4],[-18.2,5.2],[-17.2,1],[-14.4,-2.6]],
"P4 muret": [[-15.9,4.2],[-15.6,7.2],[-13.9,9.7],[-11,11.2],[-7,12],[-2.6,12.4],[1.2,12.6]],
"P5 murs": [[[15.2,6.8],[17.2,6.4],[18.2,7.4]],[[13.4,12.2],[15.6,11.4],[17.4,10.2]],[[10,-7.4],[11.6,-5.5]]],
"P6 cloture": [[1.2,12.6],[2.8,13],[4.4,13.3]], "P6 portail": [[4.4,13.3],[7,13.2]],
"P7 massif central": [[-0.9,5.2],[0.6,4.2],[2.4,4.2],[3.6,5],[3.2,6.1],[1.4,6.6],[-0.4,6.3],[-0.9,5.2]],
"P8 massif droit": [[4.4,-3.6],[4,-1.6],[5,0.4],[7,1],[8.6,0.2]],
"P9 devant le muret": [[-15.2,11,1.2],[-13.2,11.9,0.8],[-11.2,12.5,1.1],[-9.3,12.8,0.6],[-6.9,13.2,1.5],[-4.7,13.3,0.7],[-2.9,13.6,0.9],[-0.5,13.7,0.6],[1.8,13.8,0.8]],
"P9 haie": [[9,14.8,1],[10,15.8,0.8],[10.8,16.9,1.1],[11.6,18,0.7],[12.2,19.2,0.9],[12.7,20.5,0.7],[13,21.8,0.8],[13.1,23.2,0.6]],
"P9 jardinet": [[-6.6,5.2,0.9],[-5.4,4.4,1.4],[-7,7.2,0.7]],
"P9 auberge": [[4.6,-3.2,1.2],[-10.4,-0.8,0.8],[-11.4,-1.9,1]],
"P9 massif droit": [[4.4,-1.2,1.1],[8.2,-2.6,0.8],[9.2,0.8,1]],
"P9 sechoir": [[5.8,9.6,1],[5.4,11.4,0.9],[7,12.2,1.2],[8.8,12.9,0.7],[14.8,8.4,1.1],[15.2,6.4,0.9]],
"P9 fond": [[-12.6,-6.6,1],[-10.6,-14.6,0.9],[-7.8,-16.9,1.1],[-4.4,-19.8,0.8],[17.6,-1.2,1.2],[18.4,-5.4,0.9],[18.2,-11.2,1],[13.4,-15.6,1.1]],
"P10 oliviers": [[-16.3,8.4,2.6],[-16.7,5,2.2],[-15.4,1.2,3],[-12.6,-1.4,2.3],[-13.2,-5,2.8],[17,8.6,2.8],[17.4,4.4,2.4],[16.2,12.4,2.6]],
"P11 amandiers": [[-12.9,-8.6,4],[-11.4,-12.6,4.4],[-9.2,-16.4,3.9],[-6.2,-19.8,4.5],[-2.4,-22.2,4.1],[1.8,-23.6,4.4],[6.2,-24,3.8],[10.4,-23.2,4.6],[14.2,-21,4.2],[18.2,-18.6,4],[20.4,-14.8,4.5],[21.4,-10.4,4.1],[21.2,-6,4.4],[20.6,-1.6,3.9],[19.4,2.6,4.2],[-3.8,-27.4,4.2],[1.2,-29.2,3.9],[7,-29.4,4.4],[12.8,-27.8,4]],
"P12 cypres": [[12.6,-9.2,6],[13.9,-10.2,4.6],[3.4,-14.2,3.8]],
"P13 ble": [[[-18.5,14.2],[-15,14.4],[-10.4,15.9],[-20.7,23]],[[2,16.3],[4.2,16.2],[6.4,18.7],[-14,33],[-21.8,33]],[[7.7,25.8],[7.4,28],[6,33],[-2.7,33]]],
"P13 lavande": [[[-10.4,15.9],[-10,16],[-2,16.4],[2,16.3],[-21.8,33],[-23,33],[-21.4,26],[-20.7,23]],[[6.4,18.7],[7,19.4],[8,23],[7.7,25.8],[-2.7,33],[-14,33]]],
"P14 bordure du chemin": [[7.7,15.2],[9.5,17.2],[11,19.6],[11.6,22.2],[11.6,24.6]],
"P15 lampes basses": [[-12.2,12.3],[-5.8,13.2],[-2.4,11.4],[-1.7,13.6],[2.8,13.6],[8.2,14],[11,17.6],[12.6,21],[5,-1.6],[4.2,1.6],[-15,6.6],[-16.6,2.6],[-13.4,-3.2],[-12.2,-8],[-10.6,-11.8],[-8.6,-15.6],[14.2,-19.8],[20,-9.8],[14.4,10],[-9.6,-0.9],[2.6,-0.9],[-7.4,6.9]],
"P16 jardinet": [[-7.4,7.6],[-5.6,7.4],[-4.3,6.2],[-4,4.6],[-4.9,3.4]]
}
```

### Est-ce que cela tient dans le budget ?

Oui sur le papier, à compter pour de vrai avec `outils/budget-plateau.mjs`. Limite : 30 000 triangles et 8 appels de dessin à ajouter, ombres comprises.

| Lot | Triangles, ombres comprises | Appels ajoutés |
|---|---|---|
| Murets, bordures, pierres (60 m, environ 330 pierres à 10 triangles) | 6 800 | 0 : dans `solid` |
| Portail, bancs, pots, charrette, cyprès, vigne, fenêtres, auvent, porte du moulin | 5 000 | 0 : dans `solid` |
| 40 buissons, 5 plantes en pot, 30 touffes basses (20 triangles) | 3 000 | 2 : `shrub` et son ombre |
| 8 oliviers (`fruit`, 136 triangles) | 2 200 | 0 : l'appel des amandiers actuels |
| 19 amandiers en fleurs | 5 200 | 2 : la forme `almond` et son ombre |
| Champs et massifs (environ 170 touffes `row` de 16 triangles, sans ombre) | 2 700 | 0 : dans `row` |
| Chemins et sols des bandes, sur le relief | 1 200 | 0 : dans `earth` |
| Lueurs `glow` | 400 | 1 |
| **Total** | **environ 26 500** | **5** |

Les six amandiers verts et les huit lanternes retirés rendent environ 2 200 triangles. Si cela déborde, couper dans cet ordre : n° 37, 40, 20, puis les quatre amandiers du second rang.

## Ce qui jure, sans être un manque

| | Constat | Correction |
|---|---|---|
| Cadrage | La vue « photo » plonge plus que la photo : l'horizon est à 7 % du haut de l'image, contre environ 23 %. Le village paraît vu d'un toit, et il ne reste que 7 m visibles devant le muret | Essayer `--place=-1,31,9,0,7.5`. Valeur calculée, pas essayée |
| Composition | L'auberge est de face ; sur la photo elle est tournée vers la gauche et montre son côté droit et ses deux fenêtres | Auberge en (−4,5 ; −7), tournée de −15°. Vérifié par calcul : dans le cercle de 17 m, à 1,4 m du moulin |
| Composition | Le séchoir présente son toit et cache la maison de droite | Le tourner de +5° au lieu de −20°, à la même place. Vérifié de même |
| Composition | Les vides entre bâtiments sont un quart plus serrés que sur la photo, à cause du cercle de 17 m | Ne pas y toucher : les amandiers et les champs, plus loin, rendront l'ampleur |
| Échelle | Les vraies maisons du bourg, sur la crête, sont aussi hautes à l'image que le village | Le second rang d'amandiers, de 4 à 4,5 m, au bon endroit |
| Couleur | Lavande des massifs : violet clair saturé et uni (`#976ad5` à l'écran), comme du plastique. Sur la photo, violet sombre et pied vert | Dans les massifs seulement : `#6f55b5` à `#8a6fd0`, une touffe sur trois plus sombre, un `shrub` de 0,3 m entre deux touffes. Garder le bleu au-dessus de 1,3 fois le vert (`VIOLET`) |
| Couleur | Toits orange uni (`#ab642f`), ceux de la photo sont plus clairs et mêlés (`#c7814c`) | Réglage de texture commun aux quatre pièces : à montrer à OshOEz avant de recuire |
| Lumière | Façade de l'auberge à l'ombre, brun olive (`#674a22` contre `#ba8951`) : la photo est prise soleil sur la façade | Capturer aussi une heure où le soleil frappe la façade ; ne rien changer au modèle |
| Lumière de nuit | Hors des halos, tout est trop sombre : pierre du moulin `#352206` contre `#94613b`, cour `#322610` contre `#7f695f`, ciel violet `#210c53` contre bleu `#0a3570` | Le ciel est commun à la ligne : question pour OshOEz. Dans le village, porter le rayon des appliques de 1,5 à 2,5 m et ajouter une lampe au moulin en (0 ; 5 ; 2,2), rayon 4 |
| Matière | Le sol autour est une herbe jaune pâle uniforme ; sur la photo, terre sèche, chaume et touffes | Champs, chemins et cour élargie en couvrent l'essentiel (n° 1, 2, 3, 18, 40) |
| Neige | Deux éclats blancs en pleine porte de l'auberge : la neige se pose sur des faces du seuil tournées vers le haut | Regarder ces faces du modèle ; le seuil peut être caché par une marche de pierre de 2,4 × 0,5 × 0,12 m |

## Plus tard, par Meshy

Trente crédits par pièce, d'après `SKILL.md`. Images à générer à partir de la photo, un objet par image. Aucun de ces éléments n'attend Meshy : chacun a une version simple au-dessus.

| N° | Élément | Image à fournir ou à générer | Crédits estimés | Autres villages qui s'en serviraient |
|---|---|---|---|---|
| 21 | Maison de droite, avec auvent, fenêtre à volets et cheminée | la maison seule, vue de trois quarts | 30 | ceux de Provence |
| 16 | Charrette de bois | la charrette seule, vue de trois quarts | 30 | la plupart des villages de campagne |
| 22, 25 | Auberge à volets ouverts et petites fenêtres | la pièce 01 refaite, avec ses fenêtres | 30 | aucun |
| 4, 5 | Trois modules de muret, à répéter | un tronçon droit, un courbe, un bout | 90 | tous ceux à pierres sèches |
| 11 | Amandier en fleurs | un arbre seul | 30 | aucun connu |
| 13, 34, 39 | Vigne, porte du moulin, brin de lavande | un objet par image | 90 | à voir |

## Les tours

| Tour | Manques d'effet fort | Faits | Triangles et appels de dessin |
|---|---|---|---|
| 1, 2026-12-28 | 15 forts, 15 moyens, 6 faibles | 3 faits, 3 écartés, sur 42 lignes | habillage actuel : environ 2 800 triangles et 6 appels, ombres comprises ; à ajouter, estimé : 26 500 et 5 |
