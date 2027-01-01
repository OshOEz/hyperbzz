# Les Pommiers de Craie (11-craie) : fiche d'habillage

Ce que montre la photo, ce que montre le jeu, et le sort de chaque écart. Tenue par le skill `creer-village`. Étapes 1 et 3 faites le 2026-12-29, photo mesurée le même jour ; plan du village entier composé le 2026-12-31, aucune halte posée encore. Sauf mention contraire, les sorts sont des choix de l'agent.

- **Ligne et lieu** : aucune ligne construite. L'agent propose le **plateau de Varengeville-sur-Mer**, à 8 km à l'ouest de Dieppe (section « Le lieu »)
- **Bâtiments** (pièce, modèle, crédits) : auberge d'après la pièce ; tour, pressoir, chaumière et maison refaits d'après la photo ; `village-craie-{auberge,tour,chaumiere,maison,pressoir}.glb`, vus sur leurs quatre côtés. **162 crédits dépensés**
- **Reste à faire** : le regard d'OshOEz sur le plan, puis ses haltes
- **Dernière comparaison** : le 2026-12-31, par l'agent qui a composé le plan, à la halte d'essai `ande` (`rouen-paris`), non gardée

## Le village entier

Plan : `referentiel/villages/craie.json`, facteur 1 (portes de 1,7 à 1,9 m). Choix de l'agent, à valider par OshOEz.

- **Terrain plat** : La falaise et la mer ne sont pas reprises : à leur place, une prairie, des buissons et quelques rochers de craie. Partie seule (`small`) : l'auberge, la tour, le pressoir et les deux maisons de devant ; les deux chaumières du fond tombent.
- **Tour** : garde-corps abaissé à 1 m (`replat.mjs garde-corps`) ; la zone jaune y tient
- **Budget** à la halte d'essai : au plus 351 871 triangles et 131 appels, pour 450 000 et 150

## Les pièces

| Pièce | Sort | Pourquoi | Crédits |
|---|---|---|---|
| Auberge | servie telle quelle | entière, et fidèle à la photo | 30 |
| Tour | refaite depuis la photo, vue d'en haut | il fallait voir le sol de la plateforme, où l'abeille se pose | 4 + 30 |
| Chaumière et maison | refaites, les deux sur une seule image | la pièce montrait une autre maison ; la photo a trois chaumières de moellons et une petite maison à colombages | 4 + 30 + 30 |
| Pressoir | refait depuis la photo | la pièce montrait une autre grange ; la photo a une longue travée ouverte, la presse et ses cuves dedans | 4 + 30 |
| **Total** | | | **162** |

### Les modèles

| Modèle | Largeur × hauteur × profondeur | Triangles | Poids | Porte |
|---|---|---|---|---|
| `village-craie-auberge.glb` | 9,98 × 8,80 × 6,26 m | 8 000 | 965 Ko | sur +Z, à x 0,4, 2,2 m ; une petite au dos |
| `village-craie-tour.glb` | 6,04 × 14,00 × 4,60 m | 5 000 | 675 Ko | aucune : un petit jour au ras du sol, comme sur la photo |
| `village-craie-chaumiere.glb` | 10,99 × 6,00 × 5,76 m | 4 000 | 677 Ko | sur +Z, à x 1, 1,8 m, sous un pignon de chaume |
| `village-craie-maison.glb` | 9,22 × 6,20 × 6,36 m | 3 996 | 734 Ko | sur +Z, à x −0,2, 1,85 m |
| `village-craie-pressoir.glb` | 12,16 × 5,00 × 5,87 m | 5 000 | 747 Ko | travée ouverte sur +Z, de x −2,8 à 3 ; fond à z 0 environ ; une porte à x −5 |

Aucun trou vu. Ce qui s'écarte encore de la photo :

| Modèle | Écart | Effet |
|---|---|---|
| Chaumière | elle a des poteaux de bois dans ses murs, surtout au dos ; la photo n'en montre presque pas | faible |
| Chaumière | deux cheminées partout ; sur la photo, celle du bas n'en a qu'une, celle du haut en a une à chaque bout | faible |
| Chaumière et pressoir | murs arrière sans fenêtre : visibles en vol libre, acceptés par le coordinateur | faible |
| Tour | les petites marches du pied manquent : genre `stairs` | faible |
| Maison | plus grande que sur la photo : voir « Le plan » | moyen |

**Le replat de la tour** (où l'abeille se pose en arrivant) : la **plateforme de bois**, plate et vide, à **y 12,3**, en saillie sur les quatre côtés.

- Place libre : **3,5 × 3,5 m**, entre des garde-corps pleins de 1,6 m (haut à y 13,9). Il n'y a pas de toit au-dessus.
- Point proposé : **[0 ; 12,3 ; 0]** dans le repère du modèle. Les garde-corps cachent la vue au ras du sol : lever l'appareil au-dessus de y 14.
- La nuit, la photo y met un feu : le poser contre un angle, pas au milieu.

## Le lieu

Ce que la photo exige : un plateau d'herbe presque plat, coupé net par une falaise de craie ; la mer à droite et au fond ; une petite anse derrière, puis d'autres falaises à gauche de l'horizon. Mesuré sur les altitudes et les bâtiments de l'IGN :

| | **Varengeville, au-dessus d'une valleuse** | Varengeville, 1,6 km plus à l'ouest | Étretat, plateau d'aval |
|---|---|---|---|
| Point (Lambert-93) | (554 749 ; 6 981 752), soit 0,9790 E ; 49,9177 N | (553 092 ; 6 981 616), soit 0,9560 E ; 49,9161 N | (497 652 ; 6 959 755), soit 0,1960 E ; 49,7045 N |
| Sol | 77 m ; 78 à 82 m au sud, sur 150 m | 79 m, plat à 1 m près sur 100 m, du nord-est à l'ouest par le sud | 71 m ; 73 à 77 m au sud |
| Bord et mer | descend dès 30 m au nord, 57 m d'altitude à 60 m, mer à 150 m | mer à 250 m au nord-ouest, pente plus douce | mer à 250 m au nord |
| Derrière, vers l'ouest | un vallon, 45 m d'altitude à 250 m, puis le plateau | mer | plateau |
| Bâtiment le plus proche | 160 m | 162 m | 175 m |
| Ligne | Dieppe–Rouen, à 8 km | la même | loin des lignes prévues |

- **Varengeville, premier point, recommandé** (choix de l'agent, à valider). Regard proposé **vers l'ouest** : la mer est alors à droite, la côte et ses falaises filent au fond à gauche, avec un vallon entre les deux.
- **Ce qui gêne** : dans ces altitudes, le bord est une pente raide de 77 m à 0 sur 120 m, pas un à-pic ; la falaise du premier plan est à tailler. Des maisons sont à 160 m au sud, derrière l'appareil ou à gauche : les cacher par des haies.
- **Non mesuré** : la forme exacte des falaises, que les altitudes lissent.

## L'organisation

Lu sur la photo, à compléter par l'Architecte. Tout tourne autour du **verger**, un ovale de 32 × 20 m clos de bois et de pierre sèche, dont le portail à deux battants s'ouvre vers l'appareil. Un chemin de terre en fait le tour. L'auberge est derrière lui, au milieu ; à droite, le pressoir et la petite maison ferment une cour
de terre ; à gauche, trois chaumières s'alignent le long du chemin qui monte. Un autre chemin part du carrefour, longe la falaise et finit à la tour, seule sur le bord.

**Caché** : l'arrière de tout, le pied des chaumières derrière leurs haies, le bas de la falaise au premier plan.

## Le plan

- **Relevé** : `docs/villages/releves/11-craie.json` ; depuis `explorations/e6-atelier` : `node plan.mjs ../../docs/villages/releves/11-craie.json ../../fabrique/bruts/plans/11-craie`
- **Erreur** : 7 px sur les repères, 9,9 px en médiane sur les contrôles ; six points entre 17 et 20 px : quatre cheminées, plus hautes ou plus basses que sur la photo, et deux angles de la tour
- **Cadrage de la photo** (`--place`) : `5.5,39.6,14.9,8,18.7`, champ 41,8°
- **Horizon** : celui de la mer se voit, à 48 px ; le calcul le met à 48,5. Le haut de la tour touche l'horizon
- **Niveau 0** : le verger et la cour. Tous les bâtiments sont supposés au même niveau. **La mer est supposée 30 m plus bas**, pour la photo ; dans la réalité, 77 m
- Les bâtiments vont à 57 m du centre

| Bâtiment | Place [droite ; devant] | Sol (`up`) | Angle | Taille du modèle | Taille sur la photo | Hauteur du plan |
|---|---|---|---|---|---|---|
| auberge | [−1,7 ; −12,8] | 0 | −22° | 10 × 8,8 × 6,3 | 13,1 × 10,3 × 7,8 | 10,8 |
| tour | [34,8 ; −24,4] | 0 | −61° | 6 × 14 × 4,6 | 5,5 × 14,7 × 4 | 13,2 |
| pressoir | [14,9 ; −14,4] | 0 | −45° | 12,1 × 5 × 5,9 | 14,2 × 5,3 × 7,5 | 5,8 |
| maison | [17,6 ; 2,6] | 0 | −51° | 9,2 × 6,2 × 6,4 | 6,3 × 4,3 × 4,7 | 4,4 |
| chaumière du bas | [−29,9 ; −17,7] | 0 | 78° | 11 × 6 × 5,8 | 9,4 × 5,9 × 5,5 | 5,6 |
| chaumière du milieu | [−26,9 ; −32,2] | 0 | 60° | 11 × 6 × 5,8 | 10,5 × 4,8 × 5,2 | 5,4 |
| chaumière du haut | [−22,7 ; −45,1] | 0 | 68° | 11 × 6 × 5,8 | 14 × 7,3 × 7,4 | 7,5 |

**Ce qui ne passe pas**, pour l'Architecte :

| Constat | Arrangement proposé |
|---|---|
| La photo dessine la petite maison à 0,7 fois sa taille, porte de 1,3 m | `scale` 0,85 au moins, porte de 1,57 m, et la reculer un peu vers la clôture |
| L'auberge est 1,23 fois plus grande sur la photo | `scale` 1,15 à 1,2 : sa porte fait alors 2,5 m |
| La chaumière du haut est à 50 m du centre et 1,25 fois trop grande : le terrain monte sans doute là-bas | la rapprocher de 10 m et la poser 1 m plus haut, à taille normale |
| Les bâtiments vont à 57 m du centre | pas de `shrink` ; modeler le sol sur 65 m côté tour |

## Les matières

Relevées sur la photo de jour par `plan.mjs`.

| Surface | Moyenne, sombre, claire | De quoi elle est faite | Ce que le modèle montre d'autre |
|---|---|---|---|
| Chaume de l'auberge | `#98714b`, `#6e4e32`, `#c09768` | chaume épais, brins couchés, faîtage cousu | recoloré, un peu plus roux |
| Chaume du pressoir et de la maison | `#745639` et `#72573d` | le même, à l'ombre | recoloré, proche |
| Chaume des chaumières | `#a07c59`, `#604831`, `#caa782` | plus gris, usé | recoloré, proche |
| Torchis, ombre | `#b29981`, `#564437`, `#c9b6a3` | chaux crème, tachée au pied | proche |
| Colombages | `#675344`, `#2e1f13`, `#97816d` | chêne brun-gris fendu | proche, un peu plus sombre |
| Moellons des chaumières, soleil | `#caa881`, `#8d6d4b`, `#fae6cb` | pierres irrégulières, joints larges | plus gris |
| Tour, ombre et plein soleil | `#857867` et `#f5e4d3` | gros moellons de craie, joints creux | proche |
| Bois de la plateforme | `#5a4c43`, `#3d3129`, `#9d8a75` | planches verticales grises | plus sombre |
| Falaise | `#efe1d3`, `#736137`, `#fdfcf8` | craie blanche, failles verticales, herbe en surplomb | — |
| Falaises du lointain | `#bab6b7`, `#747c82`, `#fefcfa` | la même, bleutée | — |
| Terre du chemin | `#b29465`, `#5c5624`, `#daba93` | deux ornières claires, herbe au milieu | — |
| Herbe, premier plan et prairie | `#7e7634` et `#857e3d` | herbe haute jaunie, touffes | — |
| Mer | `#457ca9`, `#316a97`, `#588cb7` | bleu franc, courtes vagues, écume au pied | — |

## Les éléments

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Auberge à colombages et toit de chaume | centre | jour | absent | fort | réutiliser | modèle `auberge` | non | à faire |
| 2 | Tour de craie à plateforme de bois | droite, au bord de la falaise | jour | absent | fort | réutiliser | modèle `tour` | non | à faire |
| 3 | Pressoir ouvert, presse et cuves | à droite de l'auberge | jour | absent | fort | réutiliser | modèle `pressoir` | non | à faire |
| 4 | Trois chaumières de moellons, alignées | gauche | jour | absent | fort | réutiliser | modèle `chaumiere`, trois fois, deux `tint` proches | non | à faire |
| 5 | Petite maison à colombages | droite, devant le pressoir | jour | absent | fort | réutiliser | modèle `maison` | non | à faire |
| 6 | Grande falaise blanche | tout le bord droit et bas droite | jour | absent | fort | code | relief taillé en à-pic, matière craie à failles verticales, 30 m au moins | oui | à faire |
| 7 | Falaises blanches au loin, anse et plage | haut, au centre | jour | partiel : le vrai relief | fort | code | la même matière craie sur le lointain, là où la pente dépasse 45° | oui | à faire |
| 8 | Mer bleue, écume au pied des falaises | droite et fond | jour | partiel : l'eau du moteur | fort | réutiliser | matériau `water`, liseré d'écume | oui | à faire |
| 9 | Clôture de bois en ovale | autour du verger | jour | absent | fort | réutiliser | genre `fence`, 0,9 à 1,1 m, deux lisses ; tracé dans le relevé | non | à faire |
| 10 | Muret de pierre sèche sous la clôture | devant le verger | jour | absent | fort | réutiliser | genre `wall`, 0,7 à 1 m | non | à faire |
| 11 | Portail de bois à deux battants, ouvert | devant le verger | jour | absent | moyen | code | quatre poteaux de 1,3 m, deux battants à traverse oblique | non | à faire |
| 12 | Onze pommiers, chargés de pommes rouges | verger | jour | absent | fort | code | arbre du moteur à couronne basse, 3,5 à 4,7 m, plus des pommes instanciées ; places dans le relevé | oui | à faire |
| 13 | Chemins de terre à deux ornières | autour du verger, vers la tour, vers les chaumières | jour | absent | fort | réutiliser | genre `path`, 2,5 à 3 m, bande d'herbe au milieu | non | à faire |
| 14 | Cour de terre battue | entre l'auberge, le pressoir et la maison | jour | absent | fort | réutiliser | genre `court` | non | à faire |
| 15 | Muret et clôture derrière la maison, petites clôtures, muret des chaumières | droite, gauche | jour | absent | moyen | réutiliser | genres `wall` et `fence`, tracés dans le relevé | non | à faire |
| 16 | Longue clôture au bord de la falaise | derrière le pressoir, jusqu'à la tour | jour | absent | moyen | réutiliser | genre `fence`, 60 m environ | non | à faire |
| 17 | Haies et buissons devant les chaumières et autour de la maison | gauche, droite | jour | absent | moyen | réutiliser | genre `bush`, 1 à 2,5 m, une vingtaine | non | à faire |
| 18 | Herbe haute, buissons et fleurs blanches du premier plan | bas | jour | partiel : l'herbe du moteur | moyen | réutiliser | herbe du moteur, jaunie, `bush` par touffes | non | à faire |
| 19 | Touffes d'herbe et blocs de craie en surplomb | bord de la falaise | jour | absent | moyen | réutiliser | genres `rock` blanc et `bush`, une quinzaine | non | à faire |
| 20 | Prairies et haies du plateau | haut gauche | jour | partiel : la vraie végétation | moyen | réutiliser | prairie du moteur, haies sombres par lignes | non | à faire |
| 21 | Cuves et paniers devant le pressoir, tas de bois derrière la maison | cour | jour | absent | faible | réutiliser | genre `pot` teinté bois, trois | non | à faire |
| 22 | Petites marches au pied de la tour | tour | jour | absent | faible | réutiliser | genre `stairs`, deux volées de quatre marches | non | à faire |
| 23 | Points rouges et ligne blanche pointillée | falaise, fond | jour | absent | faible | écarté | repères de carte dessinés sur l'image, pas des objets | non | écarté |
| 24 | Feu sur la plateforme de la tour | tour | nuit | absent | fort | réutiliser | `glow` et `bulbs` contre un angle, y 12,8 ; le milieu reste libre pour l'abeille | non | à faire |
| 25 | Fenêtres allumées, lampes de chaque côté des portes | tous les bâtiments | nuit | absent | fort | réutiliser | `pane` et `sconces` | non | à faire |
| 26 | Travée du pressoir éclairée de l'intérieur | pressoir | nuit | absent | fort | réutiliser | `lit` au fond, deux `bulbs`, `spill` sur la cour | non | à faire |
| 27 | Une quinzaine de lanternes posées au bord des chemins | partout | nuit | absent | fort | réutiliser | genre `lamp`, 0,5 m ; douze places dans le relevé | non | à faire |
| 28 | Tour éclairée d'en bas | tour | nuit | absent | moyen | réutiliser | deux `lamp` au pied, `spill` | non | à faire |
| 29 | File de sept feux en mer, avec leur reflet | fond | nuit | absent | moyen | code | points dorés, à 150 à 400 m, sans la corde | non | à faire |
| 30 | Pleine lune et son reflet | haut, au centre | nuit | partiel : le ciel commun | faible | écarté | le ciel de nuit est le même pour tout le jeu | non | écarté |

## Les places

À écrire par l'Architecte, avec le relief. Les places mesurables sont déjà dans le plan calculé depuis le relevé.

## Plus tard, par Meshy

| N° | Élément | Image à fournir ou à générer | Crédits estimés | Autres villages qui s'en serviraient |
|---|---|---|---|---|
| 12 | Pommier chargé de pommes, si l'arbre du moteur déçoit | un arbre seul | 34 | Bocage |

## Les tours

| Tour | Manques d'effet fort | Faits | Triangles et appels de dessin |
|---|---|---|---|
| — | rien n'est posé | — | 33 996 triangles prévus, la chaumière comptée trois fois |
