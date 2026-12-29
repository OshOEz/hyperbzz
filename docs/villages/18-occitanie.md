# La Porte des Étangs (18-occitanie) : fiche d'habillage

Ce que montre la photo, ce que montre le jeu, et le sort de chaque écart. Tenue par le skill `creer-village`. Étapes 1 à 3 faites le 2026-12-29, photo mesurée le même jour ; rien n'est posé dans le jeu. Sauf mention contraire, les sorts sont des choix de l'agent.

- **Ligne et lieu** : aucune ligne construite ; Perpignan–Narbonne à venir. L'agent propose l'étang de Bages-Sigean, à **Peyriac-de-Mer** (section « Le lieu »)
- **Bâtiments** (pièce, modèle, crédits) : tour, maison et porte d'après les pièces ; auberge et maison longue refaites d'après la photo ; `village-occitanie-{auberge,tour,maison-longue,maison,porte}.glb`, vus sur leurs quatre côtés. **158 crédits dépensés**
- **Reste à faire avant la pose** : l'étape 4 (organisation, relief, places), par un Architecte neuf. Le rempart se fait par le code
- **Dernière comparaison** : aucune

## Les pièces

| Pièce | Sort | Pourquoi | Crédits |
|---|---|---|---|
| Auberge | refaite depuis la photo | coupée au bord droit | 4 + 30 |
| Tour | servie telle quelle | entière, balcon compris | 30 |
| Maison | servie telle quelle | entière | 30 |
| Porte | servie telle quelle | entière | 30 |
| Maison longue, à porte sous la gouttière | image nouvelle | la plus fréquente sur la photo, absente des pièces | 4 + 30 |
| Rempart | par le code | un mur droit et ses contreforts : `wall` et `pillar` suffisent | 0 |
| **Total** | | | **158** |

### Les modèles

| Modèle | Largeur × hauteur × profondeur | Triangles | Poids | Porte |
|---|---|---|---|---|
| `village-occitanie-auberge.glb` | 20,73 × 10,00 × 10,71 m | 7 998 | 967 Ko | six arches sur +Z, une sur +X ; portes au fond de la galerie |
| `village-occitanie-tour.glb` | 8,28 × 29,30 × 9,06 m | 6 000 | 791 Ko | aucune |
| `village-occitanie-maison-longue.glb` | 7,81 × 4,50 × 6,97 m | 3 000 | 660 Ko | sur +Z (x 0) et sur −Z, sous les gouttières, 1,8 m |
| `village-occitanie-maison.glb` | 4,79 × 5,20 × 5,74 m | 2 984 | 751 Ko | sur +Z, à gauche (x −0,9), sous le pignon, 1,8 m |
| `village-occitanie-porte.glb` | 8,33 × 8,00 × 3,53 m | 4 000 | 664 Ko | passage selon Z, 3,4 m de large, 4,5 m de haut |

**Le replat de la tour, où l'abeille se pose** : le balcon de pierre de la photo, **du côté +Z**. Sol plat à y 10,85, de x −2,6 à 2,5, à ciel ouvert ; parapet de 1,25 m tout autour. Il fait 0,7 m de profondeur au milieu (z 3,3 à 3,95) et environ 1 m dans chaque coin, où il contourne la tour. Points de pose : au milieu **(0 ; 10,85 ; 3,6)**, ou plus à l'aise dans un coin (2,2 ; 10,85 ; 3,2), tourné vers +Z. La vue dépend du parapet : la caméra doit passer au-dessus de y 12,1.

Aucun trou vu. Ce qui s'écarte encore de la photo :

| Modèle | Écart | Effet |
|---|---|---|
| Tour | balcon à 40 % de la hauteur ; à 50 % sur la photo, où la tour est aussi un peu plus grosse | moyen |
| Tour | pas de porte ; la photo n'en montre pas, mais le pied est visible en vol : une porte plaquée ou un buisson | faible |
| Auberge | mur arrière aveugle, sans fenêtre | moyen, en vol |
| Auberge, maison longue | traces sombres au pied des murs et sur les tuiles | faible |
| Toits | plus orange que la photo ; à revoir sous la lumière du jeu | faible |
| Grande maison à deux toits, maison basse en croix | formes uniques sur la photo, montées avec `maison` et `maison-longue` | moyen |

## Le lieu

Ce que la photo exige : un étang avec des îlots à gauche, à quelques mètres du rempart ; une garrigue rocheuse qui monte à droite ; une chaîne basse et bleue au loin. Altitudes et eau lues à l'IGN ; **les bâtiments n'ont pas été vérifiés**.

| | **Peyriac-de-Mer, étang de Bages-Sigean** | Leucate, côté étang |
|---|---|---|
| Point | 2,955 E ; 43,085 N | 3,03 E ; 42,91 N |
| Altitude | 11 m | 23 m |
| Eau | à 400 à 800 m, du nord-est au sud-est | étang de Salses-Leucate, distance non mesurée |
| Relief | butte de 44 m à 400 m au sud-est ; 139 à 182 m à 6 km, du nord à l'ouest | plateau |

- **Peyriac-de-Mer, recommandé** (choix de l'agent, à valider) : étang, îlots, garrigue et basses collines, tout y est.
- **Manque** : le point est à rapprocher de la rive, car sur la photo l'eau est à 5 m du rempart ; la pente de droite, à modeler si le point choisi est plat.

## L'organisation

Lu sur la photo, à compléter par l'Architecte. Un hameau fermé, posé à plat entre l'eau et la garrigue. La **porte** au milieu du mur de devant ; le chemin de terre la traverse, longe la **cour** de l'auberge et va jusqu'à la tour. L'auberge et ses six arches regardent la cour ; les maisons basses se serrent à droite du chemin et au fond, trois autres à gauche. Un seul motif : la brique rose aux angles de pierre claire.

**Caché** : le pied de presque toutes les maisons de droite, le mur du fond, l'arrière de tout, la rive sous le coin gauche du rempart.

## Le plan

- **Relevé** : `docs/villages/releves/18-occitanie.json` ; depuis `explorations/e6-atelier` : `node plan.mjs ../../docs/villages/releves/18-occitanie.json ../../fabrique/bruts/plans/18-occitanie`
- **Erreur** : 5,4 px sur les repères, 9,1 px en médiane sur les contrôles. Les deux coins du balcon sont à 42 et 44 px : c'est l'écart de hauteur noté plus haut
- **Cadrage de la photo** (`--place`) : `2.5,57.1,16.6,2.5,12.3`, champ 41,8°
- **Horizon** : vrai horizon de l'eau, lu à 185 px et retrouvé à 185,7. La photo se tient
- **Niveau 0** : tout le hameau, à plat. **L'eau est supposée à −3 m**

| Bâtiment | Place [droite ; devant] | Angle | Taille du modèle | Taille sur la photo | Hauteur du plan |
|---|---|---|---|---|---|
| auberge | [−3,3 ; −13,4] | −29° | 20,7 × 10 × 10,7 | 22,1 × 10,3 × 11,5 | 10,6 |
| tour | [19,8 ; −39,1] | 24° | 8,3 × 29,3 × 9,1 | 9,5 × 30,1 × 10,3 | 32,1 |
| porte | [4 ; 25,8] | −19° | 8,3 × 8 × 3,5 | 8,4 × 7,5 × 3,4 | 7,8 |
| maison près de la porte (`maison-longue`) | [−6,2 ; 9,8] | −39° | 7,8 × 4,5 × 7 | 9,3 × 5,3 × 7,5 | 5,1 |
| maison ouest (`maison-longue`) | [−20,2 ; −2,8] | −34° | 7,8 × 4,5 × 7 | 8,5 × 4,7 × 6,8 | 4,6 |
| maisonnette (`maison-longue`) | [−21,1 ; −19,6] | 51° | 7,8 × 4,5 × 7 | 4,9 × 3,2 × 4,8 | 3,1 |
| maison de la cour (`maison-longue`) | [12,1 ; −23,1] | 59° | 7,8 × 4,5 × 7 | 7,5 × 4,8 × 6,3 | 4,4 |
| maison de la tour (`maison-longue`) | [17,1 ; −59,8] | 43° | 7,8 × 4,5 × 7 | 9,5 × 5,6 × 8,4 | 5,4 |
| fond 1 (`maison-longue`) | [15,3 ; −103,1] | −35° | 7,8 × 4,5 × 7 | 8,1 × 4,6 × 7,4 | 4,6 |
| fond 2 (`maison-longue`) | [3,5 ; −83,2] | 46° | 7,8 × 4,5 × 7 | 8,3 × 4,8 × 7,5 | 4,8 |
| fond 3 (`maison-longue`) | [29,3 ; −61,2] | 51° | 7,8 × 4,5 × 7 | 10,1 × 6 × 9 | 5,8 |
| est 1 (`maison-longue`) | [36,2 ; −47,8] | −45° | 7,8 × 4,5 × 7 | 8,8 × 4,7 × 8,1 | 5 |
| est 2 (`maison-longue`) | [28,6 ; −31,5] | 30° | 7,8 × 4,5 × 7 | 7,1 × 4,1 × 6,1 | 4 |
| est 3 (`maison-longue`) | [35,8 ; −28,4] | 30° | 7,8 × 4,5 × 7 | 7 × 4 × 5,7 | 3,9 |
| grande maison (`maison`) | [19 ; −3,1] | −51° | 4,8 × 5,2 × 5,7 | 7,7 × 6,5 × 9,1 | 7,6 |
| son aile (`maison`) | [27,6 ; −9,6] | 9° | 4,8 × 5,2 × 5,7 | 4,9 × 4,5 × 5,4 | 4,9 |
| maison basse (`maison`) | [13,9 ; 3,3] | 16° | 4,8 × 5,2 × 5,7 | 4,3 × 3,3 × 4 | 3,9 |
| maison basse, son corps (`maison-longue`) | [11,1 ; 0,6] | 41° | 7,8 × 4,5 × 7 | 4,6 × 3,1 × 4,3 | 2,9 |
| maison du rempart (`maison-longue`) | [36,2 ; −9,1] | −54° | 7,8 × 4,5 × 7 | 7,2 × 6 × 8,1 | 5 |

**Ce qui ne passe pas**, pour l'Architecte :

| Constat | Arrangement proposé |
|---|---|
| Les bâtiments vont à 109 m du centre, à cause des maisons du fond ; à 46 m sans les cinq plus lointaines | Pas de `shrink`. Rapprocher tour et maisons du fond le long de leurs lignes de vue, ou laisser de côté fond 1 et fond 2, vues par leur seul toit |
| Dix-neuf bâtiments font environ 66 000 triangles | Une version de `maison-longue` à 1 500 triangles pour le fond et l'est : environ 12 000 de moins |
| Maisonnette et maison basse : portes de 1,2 m à l'échelle de la photo | Les monter à 4 m |
| Maison de la tour et fond 3 se touchent, est 2 et est 3 sont à 0,3 m, les deux corps de la maison basse se traversent | Écarter les deux premières d'un mètre ; laisser la dernière, c'est une seule maison |
| Six maisons n'ont aucun pied visible : distance peu sûre | Se fier à la vue du jeu plutôt qu'aux mètres |

## Les matières

Relevées sur la photo de jour par `plan.mjs`.

| Surface | Moyenne, sombre, claire | De quoi elle est faite | Ce que le modèle montre d'autre |
|---|---|---|---|
| Toit de l'auberge | `#b05e2c`, `#672409`, `#f2a661` | tuiles canal, joints sombres | plus orange |
| Toit des maisons | `#c36932`, `#6c3218`, `#f4a965` | tuiles canal | proche, taches plus noires |
| Mur de l'auberge, soleil et ombre | `#ec9f70` et `#966050` | brique rose, enduit usé | un peu plus rouge |
| Brique de la tour, soleil et ombre | `#f59555` et `#85482d` | brique fine orange, bandeaux de pierre | proche |
| Brique et pierre de la porte | `#da824d` et `#915833` | brique, chaînes de gros blocs | pierre plus grise |
| Rempart, soleil et ombre | `#f4a56e` et `#7c544c` | brique rose, couronnement de blocs clairs | — |
| Chemin | `#f7c38d`, `#d29461`, `#fdd8a9` | terre blonde, deux ornières | — |
| Garrigue | `#8f6929`, `#392c12`, `#edbb81` | herbe sèche, touffes sombres, roche claire | — |
| Eau de l'étang | `#8faac4`, `#6e93b3`, `#a9bbcc` | petites rides, or vers le soleil | — |
| Collines du fond | `#98a8c5`, `#8ba0c0`, `#b8b7c5` | ligne basse bleuie | — |

## Les éléments

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Auberge à six arches | centre | jour | absent | fort | réutiliser | modèle `auberge` | non | à faire |
| 2 | Tour octogonale à balcon et clocher ouvert | centre droit | jour | absent | fort | réutiliser | modèle `tour` | non | à faire |
| 3 | Porte à créneaux | bas, au centre | jour | absent | fort | réutiliser | modèle `porte` | non | à faire |
| 4 | Treize maisons longues | partout | jour | absent | fort | réutiliser | modèle `maison-longue`, tailles du plan | non | à faire |
| 5 | Trois maisons à pignon | droite | jour | absent | fort | réutiliser | modèle `maison` | non | à faire |
| 6 | Terrain plat entre l'eau et la pente | partout | jour | absent | fort | code | relief modelé, plat à 3 m au-dessus de l'eau | oui | à faire |
| 7 | Pente rocheuse | haut droit | jour | partiel : le vrai relief | fort | code | relief modelé si le lieu est plat | oui | à faire |
| 8 | Chemin de terre à deux ornières | de la porte à la tour | jour | absent | fort | réutiliser | genre `path`, 2,5 m | non | à faire |
| 9 | Cour de terre de l'auberge | centre | jour | absent | fort | réutiliser | genre `yard`, contour du relevé | non | à faire |
| 10 | Rempart de brique à couronnement de pierre | gauche, droite, fond | jour | absent | fort | réutiliser | genre `wall`, 3,6 à 4 m, brique rose ; quatre lignes | oui | à faire |
| 11 | Contreforts carrés du rempart | le long du mur | jour | absent | fort | réutiliser | genre `pillar`, huit | non | à faire |
| 12 | Murets, appentis et potager | derrière la porte, à droite | jour | absent | moyen | réutiliser | `wall` de 1,4 à 1,8 m, `shed` | non | à faire |
| 13 | Cyprès | coin gauche | jour | absent | moyen | réutiliser | genre `cypress`, 5,5 m | non | à faire |
| 14 | Arbres ronds, dont un grand à droite de la porte | dans les murs et sur la pente | jour | absent | fort | réutiliser | genre `tree`, 3 à 7,5 m | non | à faire |
| 15 | Garrigue : touffes vertes, jaunes et grises | tout autour | jour | absent | fort | réutiliser | `bush` et `shrub`, une centaine | non | à faire |
| 16 | Étang, rive et îlots plats | gauche et fond | jour | partiel : le vrai étang | fort | réutiliser | la vraie eau ; matériau `water` | oui | à faire |
| 17 | Rochers clairs de la rive et de la garrigue | gauche, droite | jour | absent | moyen | réutiliser | genre `rock`, 1 à 2 m | non | à faire |
| 18 | Chaîne basse et bleue | fond | jour | partiel : le vrai relief | moyen | réutiliser | le lointain du moteur | non | à faire |
| 19 | Lumière sous chaque arche, fenêtres de l'étage | auberge | nuit | absent | fort | réutiliser | `lit` sept fois, `pane`, `spill` sur la cour | non | à faire |
| 20 | Couronne de lampes au balcon, faisceaux en haut de la tour | tour | nuit | absent | fort | réutiliser | `bulbs` au balcon, `lit` dans le clocher | non | à faire |
| 21 | Appliques des maisons, de la porte et du rempart | partout | nuit | absent | fort | réutiliser | `sconces` | non | à faire |
| 22 | Lune et son reflet dans l'étang, feux de l'autre rive | gauche | nuit | partiel : à vérifier dans le matériau `water` | moyen | réutiliser | le reflet de nuit du moteur, `bulbs` au loin | non | à faire |

## Les places

À écrire par l'Architecte, avec le relief. Les places mesurables sont déjà dans le plan calculé depuis le relevé.

## Plus tard, par Meshy

| N° | Élément | Image à fournir ou à générer | Crédits estimés | Autres villages qui s'en serviraient |
|---|---|---|---|---|
| 10 | Pan de rempart de brique et son contrefort, si le mur par le code se lit mal | un pan seul | 34 | aucun |

## Les tours

| Tour | Manques d'effet fort | Faits | Triangles et appels de dessin |
|---|---|---|---|
| — | rien n'est posé | — | 65 950 triangles prévus, 19 bâtiments |
