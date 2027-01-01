# Les Terrasses du Parfum (19-calanque) : fiche d'habillage

Ce que montre la photo, ce que montre le jeu, et le sort de chaque écart. Tenue par le skill `creer-village`. Étapes 1 et 3 faites le 2026-12-29, étape 4 (lieu, plan, relief) et pose dans le jeu, de jour et de nuit, le 2026-12-30, en huit tours. Sauf mention contraire, les sorts et les choix sont des **choix de l'agent**.

- **Ligne et lieu** : `nice-valensole`, rive du **lac de Sainte-Croix, presqu'île du Galetas, (959 812 ; 6 305 928)**, façade 23°, regard 203°. Halte `aiguines`, avancée au km 135,2 ; `roumoules` avance au km 150,3. Ni ligne, ni raccord, ni `version` ne changent
- **Bâtiments** (pièce, modèle, crédits) : auberge, deux maisons et distillerie refaites d'après la photo, tour et atelier d'après les pièces ; `village-calanque-{auberge,tour,maison-carree,maison-longue,distillerie,atelier}.glb`, vus sur leurs quatre côtés. **200 crédits dépensés**
- **Posé** : `referentiel/lignes/nice-valensole/decor.json` fait foi pour le relief et les places ; style `calanque` dans `moteur/src/build/styles.ts`
- **Dernière comparaison** : 2026-12-30, tour 8, `--place=2.1,47,17.4,2.6,17.9,41.8`, ciels `soleil@16` et `nuit`, par l'agent qui a posé le village
- **Plan plat** : `referentiel/villages/calanque.json`, pour les autres haltes de la région, facteur 1 (portes de maison de 1,75 et 1,77 m, choix de l'agent). Une crique d'eau plate turquoise devant l'auberge, bordée de rochers blancs ; au plus 435 277 triangles et 137 appels à `belgentier`, 403 390 et 138 à `chateauvert`, le 2027-01-01. Pas d'étages : la falaise et les rives y sont des rochers blancs, les terrasses des murets. La tour y est à pleine largeur, 2,5 m plus près
- **Reste à faire** : la comparaison par un œil neuf, le `ledge` de la tour à poser dans `styles.ts` à la réunion avec le vol libre, l'essai sur téléphone

## Les pièces

| Pièce | Sort | Pourquoi | Crédits |
|---|---|---|---|
| Auberge | refaite depuis la photo | la pièce avait 3 fenêtres et un parapet ; la photo a 3 arches, 4 fenêtres et un toit à quatre pans | 4 + 30 |
| Tour | servie telle quelle | entière, et fidèle à la photo de jour | 30 |
| Maisons abricot, carrée et longue | refaites, les deux sur une seule image | la pièce n'avait qu'un niveau, sans porte ; la photo montre deux maisons différentes | 4 + 30 + 30 |
| Distillerie et son alambic | image nouvelle | absente des pièces ; bâtiment en L, alambic de cuivre et trois cuves | 4 + 30 |
| Atelier | pièce gardée, pierre dorée et fenêtre bleue reprises à la main | deux essais d'image non retenus : trame de points, puis cheminée déplacée | 4 + 4 + 30 |
| **Total** | | | **200** |

### Les modèles

| Modèle | Largeur × hauteur × profondeur | Triangles | Poids | Porte |
|---|---|---|---|---|
| `village-calanque-auberge.glb` | 13,31 × 7,00 × 7,81 m | 8 000 | 1 009 Ko | trois arches ouvertes ; fond de la galerie à z −0,4, façade à z 3,6 |
| `village-calanque-tour.glb` | 4,79 × 13,30 × 4,75 m | 4 000 | 560 Ko | sur +Z ; plateforme de y 9,3 à 10,3 |
| `village-calanque-maison-carree.glb` | 6,91 × 6,00 × 5,55 m | 2 984 | 667 Ko | sur +Z, au milieu ; une autre, plus petite, sur +X et −X, sous une fenêtre à volets ouverts |
| `village-calanque-maison-longue.glb` | 4,73 × 5,20 × 5,57 m | 3 000 | 609 Ko | sur +Z, sous le pignon, 1,8 m environ |
| `village-calanque-distillerie.glb` | 15,48 × 6,40 × 9,97 m | 4 980 | 796 Ko | dans l'angle du L, derrière l'alambic (x 0,3, z 2,1) |
| `village-calanque-atelier.glb` | 7,33 × 5,50 × 7,28 m | 2 998 | 783 Ko | sur +Z, au milieu, en arc, 2,5 m ; fenêtre bleue et cheminée sur +X |

**Où l'abeille se pose** : sur le sommet de pierre de la tour, pas sur la plateforme (section « Le replat »).

Aucun trou vu. Ce qui s'écarte encore de la photo :

| Modèle | Écart | Effet |
|---|---|---|
| Deux maisons | enduit plus orange que la photo (235-182-130 au soleil, 193-123-82 à l'ombre) ; à corriger à la pose avec `tint`, sans toucher aux volets | moyen |
| Auberge | volets vert très sombre ; gris-bleu sur la photo | moyen |
| Maison longue | une file de tuiles faîtières en biais sur le pan droit, cheminée percée ; tourner ce pan vers le fond | faible |
| Maison carrée | les ouvertures sont répétées en miroir de l'autre côté | faible |
| Atelier | tuiles ramenées de 157-99-53 à 212-146-98, comme l'auberge ; faîtage plus court que sur la photo | faible |
| Tour | la photo de nuit lui donne une lanterne vitrée, celle de jour un sommet de pierre : le jour gagne, la lampe se fera par le code | faible |
| Distillerie | le bec de l'alambic part vers l'arrière, comme sur la photo, mais plus court | faible |

## Le lieu

La photo exige : 1. la mer libre à droite et au fond ; 2. une pointe de calcaire blanc, avec une anse turquoise devant ; 3. un versant de roche blanche à gauche ; 4. des terrasses juste au-dessus de l'eau.

**Pourquoi pas la vraie côte** : les lignes ne longent la mer que sur leurs premiers kilomètres (Marseille et Nice, 0 à 12 ; Toulon, 0 à 1). Une ligne a sa première halte au km 0 et la suivante 15 km plus loin au moins : aucun quai ne peut donc desservir un point de la côte qui ressemble à la photo.

Balayé sur les carreaux le long de `marseille-manosque`, `toulon-valensole` et `nice-valensole`, noté sur 7 d'après l'eau, le relief et les maisons :

| | **Sainte-Croix, Galetas : retenu** | Esparron | Bimont | Marseille | Nice |
|---|---|---|---|---|---|
| Point | **(959 812 ; 6 305 928)** | (938 090 ; 6 297 170) | (906 150 ; 6 275 470) | (891 770 ; 6 246 990) | (1 044 870 ; 6 297 630) |
| Note | 5,6, à 200 m de là | 5,5 | 5,2 | 6,8 | 6,7 |
| Eau | lac, 8 km d'eau libre à droite | lac, l'autre rive à 1 ou 2,5 km ferme la vue | lac | mer | mer |
| Voie | 267 m | 234 m | non relevé | 259 m, km 2,6 | 97 m, km 1 |
| Quai possible | oui, au km 135 | oui | oui, mais quatre haltes à déplacer et plus de 25 km entre deux | **non** : halte à 1 003 m, fixée au km 0 | **non** : halte à 756 m, fixée au km 0 |

- **Pourquoi Sainte-Croix** : l'horizon d'eau tombe au bon endroit, la colline est à gauche et la pointe au milieu. Le quai est droit devant la façade : ce qu'on voit du quai est presque la photo, et la voie reste derrière l'appareil.
- **Ce qu'il perd** : un lac et non la mer, avec des collines basses au fond. La vraie presqu'île est boisée et douce, 13° environ : le versant blanc, la pointe et les terrasses sont modelés.
- **Maisons** : quatre sont dans `line`, donc retirées. Les plus proches qui restent sont à 310 à 376 m, derrière l'appareil ; dans le champ, aucune à moins de 870 m.

**Le détour, à trancher par OshOEz** (non étudié plus loin). Il apporterait la vraie mer ; la blancheur de la roche à ces deux points n'est pas vérifiée.

| Voie | Ce que ça coûte |
|---|---|
| Faire partir la ligne de Nice ou de Marseille à côté du village | la halte de la ville bouge de 0,8 à 1 km, avec le début de la ligne et tous ses raccords ; nouvelle `version` des trajets |
| Poser le village à Nice sans halte, vu de la voie à 97 m, comme Tuffeau et Zinc | rien ne bouge, mais aucun quai n'y mène ; la ville est tout autour |

### Les haltes déplacées

| Halte | Avant | Après | Sorte |
|---|---|---|---|
| `aiguines` | 133 420 | **135 200** | `barge` devient **`stilts`** |
| `roumoules` | 148 440 | **150 300** | `clearing`, inchangée |

- **Pourquoi deux** : 15 km au moins entre deux haltes. Écarts obtenus : Rougon 22 km ; Aiguines 15,1 ; Roumoules 16,3 ; Valensole. Le trajet `nice` suit la ligne depuis le km 0 : ses mètres sont les mêmes.
- **Pourquoi pas le mètre 135 000 du plan** : `outils/villages.mjs --controle` l'acceptait, `outils/villages.test.mjs` non. Un arbre y touche un coin de l'auberge des abeilles, et la vue depuis sa chaise s'y arrête à 30° alors que le village est à 79° : aucun bâtiment ne se voyait. Au mètre 135 200, la vue tourne tout autour et fait face au village.
- **Ce que ça coûte** : le quai est à 410 m du village, au lieu de 289.
- **Les autres choix au mètre 135 000** : seule la cime (`canopy`) y voit le village, à 289 m ; la ligne aurait alors quatre villages dans les arbres, 33 % en bas et 56 % entre deux, hors de la règle. Du mètre 135 188 au mètre 135 300, `stilts` et `barge` conviennent tous les deux.
- **Nom** : la halte s'appelle « Turquoise-au-Miel ». Pour porter celui du village, écrire « Terrasses-du-Parfum » : l'outil refuse un nom qui commence par un article. Sans réponse d'OshOEz, garder le nom actuel.

## L'organisation

**Ce que la photo montre**

- Tout s'ordonne autour de la **cour dallée** de l'auberge, au ras de la crique. Les bâtiments montent derrière elle en arc : maison longue, maison carrée, distillerie, atelier. La tour est seule sur son cap blanc, à droite.
- L'eau ferme le bas et la droite ; le versant blanc ferme la gauche. **Vides à garder** : le milieu de la cour, la crique, la mer entre l'atelier et la tour, et tout ce qui est à droite de la tour.
- **Devant** : les grandes marches descendent de la cour vers l'eau, le quai bas à leur gauche, l'escalier du contrefort à leur droite.
- **À gauche** : un escalier mène de la cour à la maison longue, un palier puis deux volées à la maison carrée.
- **Au centre** : un escalier monte vers l'atelier ; un autre, court, vers la cour de l'alambic.
- **À droite** : deux volées et un sentier mènent de la cour au sommet du cap ; un sentier du haut relie aussi l'atelier à la tour.

**Qui cache quoi** : l'auberge cache le sol derrière elle et le pied de l'escalier du centre ; la maison longue cache la restanque du milieu ; la distillerie cache la côte ; le cap cache le pied de ses propres bornes du fond.

**Supposé** : l'arrière de tout, la forme du cap côté large, les blocs du versant (vus, mais à distance peu sûre).

## Le plan

- **Relevé** : `docs/villages/releves/19-calanque.json` ; depuis `explorations/e6-atelier` : `node plan.mjs ../../docs/villages/releves/19-calanque.json ../../fabrique/bruts/plans/19-calanque`
- **Erreur** : 7,2 px sur les repères, 12,9 px en médiane sur les contrôles. Un seul contrôle passe 20 px : le haut droit de l'atelier (44 px), dont la cheminée est sur la droite dans le modèle et cache ce coin
- **Cadrage de la photo** (`--place`) : `2.1,47,17.4,2.6,17.9`, champ 41,8°
- **Horizon** : retrouvé à 66 px. La photo ne montre aucun ciel ; **dans le jeu, une bande de ciel et de collines se verra en haut**
- **Niveau 0** : la cour, à 477,8 m. L'eau est à −2,6, le niveau du lac dessiné (475,2 m)
- **Hauteurs corrigées le 2026-12-30** : avec les anciennes (tour et atelier 7, maisons 6,8 et 3,1, distillerie 10,7), les escaliers dépassaient 45°. L'erreur du plan a baissé avec les nouvelles

| Bâtiment | Place [droite ; devant] | `up` | Angle | Échelle | Écart mesuré avec la photo, au pied puis au toit |
|---|---|---|---|---|---|
| auberge | [−4 ; 0,1] | 0 | 39° | 1,04 | 25 et 13 px ; 21 px |
| maison longue | [−14,1 ; −7,4] | 2,9 | −37° | 1 | 5 px ; 9 px |
| maison carrée | [−22,5 ; −16,1] | 6 | −36° | 0,97 | 12 px |
| distillerie | [−4,9 ; −22,6] | 9,7 | 53° | 1,05 | 18 px ; 20 px |
| atelier | [8,4 ; −14,4] | 6,5 | −50° | 1,08 | 8 px |
| tour | [24 ; −15,9] | 5,8 | −65° | 0,88 en largeur, 1 en hauteur | 23 px ; 17 px à la plateforme |

**Contrôlé par une image** : le plan (relief modelé par `build/land.ts`, modèles, murs, escaliers, plantes, vrai lointain) dessiné au cadrage de la photo, puis fondu avec elle : `overlay-relief.png`, dans `fabrique/bruts/plans/19-calanque`, non versionné, avec `plan-dessus.png`. Les six bâtiments, la cour, les murs, les escaliers, la rive et le cap tombent sur ceux de la photo à 25 px au plus.

## Le relief

Hauteurs au-dessus de `z` = 477,8 m. `line` a une forme sans creux ; `drained` retire le vrai lac à l'intérieur, et `water` le remet au même niveau.

| Niveau | Hauteur | Bord | Remarque |
|---|---|---|---|
| Fond de la crique | −6 | 2,5 m | 3,4 m d'eau |
| Versant blanc, à gauche | 21, crête à 26 | 15 et 11 m | la paroi de la photo, au-dessus du vrai bois |
| Pied des roches, tout le tour | −1,2 | 1,1 m | la rive de la photo |
| Rocher de devant, à gauche | 0,4 | 1,6 m | sépare le bras étroit de la crique |
| Cap : bas, puis sommet | 2,2, puis 5,8 | 1,8 et 2 m | falaise de 8,4 m |
| Restanques derrière l'auberge | 2,9 ; 5,4 ; 7,5 ; 9,6 | 0,3 à 0,8 m | un mur devant chacune |
| Quai | −0,8 | 0,3 m | mur de 2,6 m, pied dans l'eau |
| Cour | 0 | 0,3 m | |

**Terrassement** : c'est surtout du remblai, le vrai sol étant presque plat. Au centre de chaque bâtiment, il manque 1 m sous l'auberge, 2 m sous la maison longue, 3,8 m sous la maison carrée, 8,6 m sous la tour, 9,3 m sous l'atelier et 11,5 m sous la distillerie ; la tour et l'atelier sont sur ce qui est aujourd'hui le bord du lac.

**Le relief posé est dans `decor.json`.** Ce qui a changé par rapport au plan (choix de l'agent) :

- `crags`, clé nouvelle des niveaux : le bord d'un niveau est fait de blocs verticaux (Voronoi cells), avancés ou reculés, fendus entre eux ; de 0,6 à 4 m selon le niveau. Le rocher de devant n'en a pas : ses pointes lisses se voyaient de trop près.
- `flat` à 0,3 m : l'écart permis au sol fin. Sous les dalles, il est de 6 cm : sinon le sol passait par-dessus.
- Le pied des roches recule derrière le mur de la crique, entre les grandes marches et le contrefort.
- `shore` ne longe que la crique : au pied du cap, l'eau est sombre, comme sur la photo.

**Escaliers** (hauteurs dans les tracés) : 30 à 41°, une largeur de 1,4 à 1,7 m ; grandes marches, 7 m de large en haut et 4 m en bas.

L'ordre compte, le dernier niveau gagne : fond, versant, rives, étages du plus grand au plus petit, socles, cour, escaliers.

## Les matières

Relevées sur la photo de jour par `plan.mjs`.

| Surface | Moyenne, sombre, claire | De quoi elle est faite | Ce que le modèle montre d'autre |
|---|---|---|---|
| Toit de l'auberge | `#e99557`, `#a44f24`, `#fac689` | tuiles canal orange clair, rangs nets | ramené de 166-84-38 à 212-146-98 ; proche |
| Mur de l'auberge, soleil et ombre | `#f0dbc6` et `#a58c76` | pierre de taille blanche, joints fins | proche |
| Enduit, soleil et ombre | `#fbc18a` et `#cf8153` | enduit abricot lisse, usé par endroits, chaînes d'angle blanches | plus orange : `tint` |
| Volets | `#1390dc`, `#1a6ba8`, `#6ab4e3` | bois peint bleu vif | plus sombre, bon ton |
| Tour, soleil | `#f6e4d3`, `#b59b85`, `#fcf2e4` | pierre blanche appareillée | proche, un peu plus grise |
| Cuivre | `#7d3e17`, `#3a1907`, `#cb825a` | cuivre brun poli, un reflet vertical | proche |
| Dalles de la cour | `#f9e3ce`, `#9c795a`, `#fdf5e7` | grandes dalles irrégulières, joints fins | — |
| Roche | `#bda591`, `#42371a`, `#f8f1e8` | calcaire blanc en gros blocs verticaux fissurés, pied brun au ras de l'eau | — |
| Crique et mer | `#02a3d0` et `#377abf` | turquoise transparent sur fond clair, bleu dense au large | — |

## Les éléments

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Auberge à trois arches et toit à quatre pans | centre | jour | absent | fort | réutiliser | modèle `auberge` | non | posé |
| 2 | Tour blanche à plateforme, seule sur le cap | droite | jour | absent | fort | réutiliser | modèle `tour` | non | posé |
| 3 | Distillerie en L, alambic de cuivre et cuves | haut, au centre | jour | absent | fort | réutiliser | modèle `distillerie` | non | posé |
| 4 | Atelier voûté de pierre dorée, porte en arc, haute cheminée carrée | haut, à droite du centre | jour | absent | fort | réutiliser | modèle `atelier` | non | posé |
| 5 | Maison abricot carrée, à étage | haut gauche | jour | absent | fort | réutiliser | modèle `maison-carree` | non | posé |
| 6 | Maison abricot longue, à pignon | gauche | jour | absent | fort | réutiliser | modèle `maison-longue` | non | posé |
| 7 | Tables et chaises sous les arches, une table à droite | auberge | jour et nuit | absent | moyen | réutiliser | genre `table`, une par arche, une dehors | non | posé |
| 8 | Grande cour dallée claire | centre | jour | absent | fort | réutiliser | `flagstones`, genre nouveau : dalles irrégulières, joints creux | non | posé |
| 9 | Quai bas dallé, au-dessus des rochers | devant la cour | jour | absent | fort | réutiliser | `flagstones`, 0,8 m plus bas que la cour | non | posé |
| 10 | Parapets et murs de pierre blanche de la cour et du quai | bords | jour | absent | fort | réutiliser | `masonry`, genre nouveau : moellons en rangs, joints sombres, couronnement, têtes de mur garnies ; 1,2 à 3,2 m | non | posé ; ni parapet de la cour ni seconde épaisseur |
| 11 | Six escaliers de pierre : grandes marches vers l'eau, contrefort, gauche (deux volées), centre, cap (deux volées) | partout | jour | absent | fort | réutiliser | `stairs`, dix volées ; plus de 3,5 m de large, chaque marche est faite de pierres de 1,1 m | non | posé ; les grandes marches gardent des pierres un peu inégales |
| 12 | Sentiers dallés entre les étages | partout | jour | absent | moyen | réutiliser | genre `path`, pierre claire, 1,5 à 2,5 m | non | posé |
| 13 | Restanques de pierre sèche | derrière l'auberge, sous la distillerie, à droite de la cour | jour | absent | fort | réutiliser | `masonry`, 1,3 à 2,1 m | non | posé |
| 14 | Crique turquoise transparente, fond de rochers visible ; mer bleu dense, écume au pied des roches | bas et droite | jour | partiel : l'eau du moteur | fort | code | `shore`, teinte `shoal` du style, caustics, et `foam` : un ruban blanc le long du rivage, plus un liseré autour des blocs | non | posé ; le fond de rochers ne se devine que par des taches sombres |
| 15 | Falaises et blocs de calcaire blanc, pied brun mouillé | cap, quai, tout le bord gauche | jour | absent | fort | réutiliser | `crag`, genre nouveau : prismes verticaux fendus, un petit contre chaque gros ; `crags` du relief ; bande brune (`foot`) au ras de l'eau | non | posé ; des blocs séparés là où la photo a de hautes parois continues |
| 16 | Une dizaine de bornes blanches percées, comme de petits phares | cap et son chemin | jour et nuit | absent | fort | code | `borne`, genre nouveau, sept places | non | posé |
| 17 | Bornes basses de la cour | devant l'auberge | jour | absent | faible | réutiliser | genre `pillar`, 0,65 m, trois | non | posé |
| 18 | Oliviers gris, isolés ou en pot | cour, quai, talus du cap | jour | absent | fort | réutiliser | `greyOlive`, genre nouveau, et `silverOlive`, douze places | non | posé |
| 19 | Huit cyprès, fins et hauts | haut et gauche | jour | absent | fort | réutiliser | genre `cypress`, 4 à 9 m, huit places | non | posé |
| 20 | Lauriers-roses en fleur | quatre, près des maisons et de la cour | jour | absent | moyen | code | `oleander`, genre nouveau, cinq places | non | posé |
| 21 | Lavande et massifs mauves | autour des maisons, au-dessus de la cour | jour | absent | moyen | réutiliser | `lavenderBed`, six massifs | non | posé |
| 22 | Pots de terre cuite plantés | pied de l'auberge | jour | absent | faible | réutiliser | `pot`, quinze | non | posé |
| 23 | Pins maritimes et garrigue sur la roche | gauche et arrière | jour | partiel : la vraie végétation | moyen | réutiliser | `oak` pour les pins, `maquis`, genre nouveau : des buissons bas qui se touchent, 150 places environ | non | posé ; les pins ont la forme d'un chêne sur tronc |
| 24 | Vigne vierge et arbuste jaune contre l'auberge | mur gauche | jour | absent | faible | réutiliser | `vine` et `goldenBush` | non | posé |
| 25 | Bras de mer étroit et sombre | bas gauche | jour | partiel : la vraie mer | moyen | code | entaille du relief entre deux rangs de `crag` | non | posé |
| 26 | Côte et rochers bas au loin | haut, derrière la distillerie | jour | partiel : le vrai relief | faible | réutiliser | le lointain du moteur | non | posé, sans rien ajouter |
| 27 | Pins et rocher flous du premier plan | bas gauche | jour | absent | faible | écarté | effet de l'appareil photo | non | écarté |
| 28 | Arches dorées, lampe suspendue sous chacune, lumière sur la cour | auberge | nuit | absent | fort | réutiliser | `bulbs`, `spill` par arche, lampes du style | non | posé |
| 29 | Appliques de l'auberge, six environ, et fenêtres allumées ; un volet reste fermé | auberge | nuit | absent | fort | réutiliser | `sconces` et `pane`, un volet reste fermé | non | posé ; le haut du mur reste froid |
| 30 | Phare de la tour : lanterne vitrée, faisceau doré vers la droite, plateforme éclairée | tour | nuit | absent | fort | code | `searchlight`, `pane` et `bulbs` sur le sommet | non | posé ; faisceau plus gris que doré, sa couleur sert aussi au Départ des Cimes |
| 31 | Bornes du cap allumées | cap | nuit | absent | fort | réutiliser | `borne`, une lampe dans chacune | non | posé |
| 32 | Lanternes posées : cour, quai, marches, murets, une vingtaine | partout | nuit | absent | fort | réutiliser | `lamp`, dix-huit | non | posé |
| 33 | Appliques et fenêtres de la distillerie, de l'atelier et des maisons ; reflets sur le cuivre | haut | nuit | absent | fort | réutiliser | `sconces` et `pane` | non | posé |
| 34 | Trois balises en mer, deux vertes et une rouge, avec leur reflet | large, au fond | nuit | absent | moyen | code | `greenBuoy` et `redBuoy`, genres nouveaux, à 500 à 700 m : c'est là que la photo les met | non | posé, sans long reflet |
| 35 | Longs reflets dorés sur la crique | bas | nuit | partiel : à vérifier dans le matériau `water` | moyen | réutiliser | `shimmer`, genre nouveau : trente éclats par lampe, d'inégales largeurs | non | posé, huit reflets |

## Les places

```json
"halt": "aiguines", "style": "calanque", "x": 959812, "y": 6305928, "heading": 23
```

Noms des modèles : `auberge`, `tour`, `distillerie`, `atelier`, `maisonCarree`, `maisonLongue`. Une `line` d'escalier porte ses hauteurs ; le reste se pose sur le relief.

**Les places sont dans `decor.json`**, un élément par ligne ; les bâtiments suivent le tableau du plan.

**Genres écrits** (dans `build/dressing.ts`, réutilisables) :

| Genre | Forme | Triangles |
|---|---|---|
| `flagstones` | `line` : un contour plat ; `rows` : l'angle des rangs. Dalles inégales sur un lit sombre | 2 par dalle |
| `masonry` | `line` et `size` : un mur de moellons en rangs, vu de sa droite, sous un couronnement | 2 par pierre |
| `crag` | `spots` et `size` : blocs de roche verticaux ; avec `up`, ils sortent de l'eau à cette hauteur, bordés d'écume | 50 par bloc |
| `foam` | `line` : un contour ; un ruban d'écume suit le rivage à la hauteur `up` (marching squares) | 550 en tout |
| `maquis` | garrigue : deux ou trois buissons bas et une touffe sèche | 65 à 100 |
| `oleander`, `greyOlive` | laurier-rose en fleur ; olivier gris sur tronc | 250 ; 220 |
| `borne` | petite balise de pierre blanche, une lampe dans la tête | 86 |
| `greenBuoy`, `redBuoy` | balise au large, un feu la nuit | 16 |
| `shimmer` | reflet d'une lampe sur l'eau, brisé en éclats | 60 par lampe |

- **Style** : `foot`, la couleur de la roche mouillée ; `shoal`, celle de l'eau peu profonde ; `rock` dans `light`, ce que la roche garde de la lune. Tous facultatifs : sans eux, rien ne change ailleurs.
- **Soleil de l'image** : `soleil@16`, la lumière de la photo vient de devant à droite.
- **De nuit** : roche bleutée et sombre, lampes `#ffb552`.

## Ce qui ne passe pas

| Constat | Solution |
|---|---|
| Un lac, des collines basses et une bande de ciel en haut, au lieu de la mer jusqu'au bord | Garder le vrai fond. Seul le détour vers la côte le changerait |
| Le vrai bois de la presqu'île se voit derrière la distillerie, là où la photo a la côte basse | Les cyprès et le pin en cachent le bas ; `cleared` si la comparaison le demande |
| Falaise du cap de 8,4 m, un peu basse à côté de la photo | L'eau n'a qu'un niveau et les grandes marches comptent douze marches : garder. `crag` de 6 à 8,7 m, de l'eau au sommet, sur la face droite |
| La distillerie est 20 % plus longue sur la photo | La garder : agrandie, l'alambic serait trop gros |
| La plateforme de la tour déborde de 5 px à droite et tombe 12 à 17 px trop bas | Largeur ramenée à 0,88 ; le sommet tombe juste |
| La cheminée de l'atelier est à gauche de celle de la photo | Rien, elle est dans le modèle |
| L'auberge est 25 px trop à gauche à son coin avant | Le modèle est moins profond que sur la photo |
| Le quai est à 410 m du village | « Les haltes déplacées » dit pourquoi. La durée du trajet est à remesurer (section suivante) |

## Le replat

Mesuré sur `village-calanque-tour.glb`, tous les 20 cm.

```ts
ledge: { at: [0, 13.3, 0.5], way: 0 } // `tour`, dans build/styles.ts
```

- **C'est le sommet de pierre**, plat, 1,9 m de côté, sans rien au-dessus. Elle y regarde la crique, le village derrière elle.
- **La plateforme, proposée avant, ne convient pas** : 1,2 m de large, entre le sommet et un parapet de 1 m que son envol heurte sur les quatre faces.
- **Vérifié sur une copie du vol libre** (branche `feat/vol-libre-villages`), village posé à l'essai : dans `perch.test.ts`, sol plat, envol, retour, vue, et trajets du quai au replat passent, sans toit, mur ni arbre.
- **Durée du trajet**, mesurée depuis le quai du mètre 135 000, à 300 m, **à refaire depuis le mètre 135 200** : de 24 à 28,8 s à l'aller, de 21,8 à 24,5 s au retour, selon la façon. C'est plus long que pour les Alpes (18 à 23 s).
- **Le phare (n° 30)** : ses vitres et ses ampoules sont sous elle, à 11,7 et 12 m, pas dessus.

## Le budget

Limite : 450 000 triangles et 150 appels de dessin, jamais relevée. Mesuré le 2026-12-30 sur le village posé, `thin` à 0,5, `ledge` compris, dans une copie réunie avec le vol libre (`fe44f45e`).

| Vue, au pire | Triangles | Appels |
|---|---|---|
| Depuis la voie, km 133,2 à 137 | 354 810 | 120 |
| Depuis la voie, vue tournée | 375 516 | 136 |
| Vol libre, à moins de 800 m du village | 395 838 | 141 |
| Vol libre, toute la zone, 76 037 vues | **443 937** | **145** |

- **Aucune vue ne dépasse.** Les deux pires sont à plus de 1,5 km du village, qui n'y change presque rien : le lieu est lourd par lui-même. Marge : 6 063 triangles et 5 appels.
- **Le village : 96 914 triangles** (modèles 26 000, sol fin et rochers 27 100, petites plantes et pierres 25 700, le reste 18 100). Près de lui, il reste 54 000 triangles : on peut encore ajouter.

## Ce qui n'est pas vérifié

- Un téléphone.
- L'avis d'un œil neuf : c'est l'agent qui a posé le village qui l'a comparé.
- La durée du trajet du quai à la tour depuis le mètre 135 200. Passent dans la copie du vol libre, `ledge` posé : `perch.test.ts` en entier, trajet du quai au replat compris, sans toit, mur ni arbre.
- Les autres ciels que `soleil@16` et `nuit`, et la neige.
- La réunion avec la tête de `feat/vol-libre-villages` et de `feat/villages-3d-alpes` : elle a des conflits dans `dressing.ts`, `styles.ts` et `materials.ts`.

## Plus tard, par Meshy

| N° | Élément | Image à fournir ou à générer | Crédits estimés | Autres villages qui s'en serviraient |
|---|---|---|---|---|
| 15 | Gros bloc de calcaire blanc, vertical | un bloc seul | 34 | Doubs, Durance |

## Les tours

| Tour | Manques d'effet fort | Faits | Triangles et appels de dessin |
|---|---|---|---|
| 1, 2026-12-30 | rochers en coussins, terrasses nues, eau trop claire autour du cap | relief, six bâtiments, murs, escaliers, dalles, première nuit | village 79 945 ; vol libre 444 033 et 145 |
| 2 | blocs du bord de l'eau en collier régulier, maisons jaunes, caustics trop marquées | `crag` à la place de `rock` | village 77 641 |
| 3 | sol fin par-dessus les dalles, pied brun trop haut | cap cassé en blocs inégaux, écume autour des blocs, terrasses plantées, teintes | village 83 542 |
| 4 | reflets de nuit en gros points orangés, eau claire autour du cap | sol tenu à 6 cm sous les dalles, rocher de devant sans pointes | village 84 463 |
| 5 | tête de mur nue, rocher lisse au fond de la crique | nuit plus dorée, reflets en éclats fins, `shore` réduite à la crique | village 85 790 |
| 6 | corniche nue au coin du quai | têtes de mur en pierres, mur de la crique dégagé | village 87 924 |
| 7 | parois du cap en blocs plutôt qu'en hautes faces | murs droits d'un angle à l'autre, garrigue du versant, pots | village 96 914 ; vol libre 444 033 et 145 |
| 8 | le même | enduit des maisons moins vif | inchangé |
