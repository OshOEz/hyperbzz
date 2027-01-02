# Les Marches de l'Estuaire (15-estuaire) : fiche d'habillage

Ce que montre la photo, ce que montre le jeu, et le sort de chaque écart. Tenue par le skill `creer-village`. Étapes 1 et 3 faites le 2026-12-29, photo mesurée le même jour ; plan du village entier composé le 2026-12-31, haltes posées le 2027-01-01 (`referentiel/haltes.json`). Sauf mention contraire, les sorts sont des choix de l'agent.

- **Ligne et lieu** : aucune ligne construite. L'agent propose la **baie de Txingudi, à Hendaye**, à 25 km au sud-ouest de Bayonne (section « Le lieu »)
- **Bâtiments** (pièce, modèle, crédits) : auberge, tour et maison basse d'après les pièces ; maison haute et maison longue refaites d'après la photo ; `village-estuaire-{auberge,tour,maison,maison-haute,maison-longue}.glb`, vus sur leurs quatre côtés. **154 crédits dépensés**
- **Reste à faire** : le regard d'OshOEz sur le plan
- **Dernière comparaison** : le 2027-01-01, par l'agent qui a composé le plan, à la halte `langoiran` (`bordeaux-agen`)

## Le village entier

Plan : `referentiel/villages/estuaire.json`, facteur 1 (portes de 1,7 à 1,9 m). Choix de l'agent, à valider par OshOEz.

- **Terrain plat** : Le bassin est une nappe d'eau plate devant le quai, avec deux barques, des pieux et les reflets des lampes ; le quai n'a que 0,75 m de haut, sans ses escaliers. L'estuaire derrière n'est pas repris. Partie seule (`small`) : sans la maison haute la plus à gauche.
- **Tour** : lanterne reculée de 0,9 m, galerie large devant (`replat.mjs lanterne`) ; la zone jaune y tient
- **Nuit** : murs dorés par la lumière renvoyée du sol (`light` du style), toits laissés sombres
- **Budget** à `langoiran` (`bordeaux-agen`), le 2027-01-01 : au plus 320 697 triangles et 123 appels, pour 450 000 et 150

## Les pièces

| Pièce | Sort | Pourquoi | Crédits |
|---|---|---|---|
| Auberge | servie telle quelle | entière, et fidèle à la photo : cinq arches, une sixième sur le côté | 30 |
| Tour | servie telle quelle | entière, avec sa galerie | 30 |
| Maison basse | servie telle quelle | entière, volets rouges, trois marches à ajouter | 30 |
| Maison haute et maison longue | refaites, les deux sur une seule image | absentes des pièces ; la photo montre trois maisons différentes | 4 + 30 + 30 |
| Escaliers du quai | pas de 3D | des marches droites : le genre `stairs` du moteur les fait | 0 |
| **Total** | | | **154** |

### Les modèles

| Modèle | Largeur × hauteur × profondeur | Triangles | Poids | Porte |
|---|---|---|---|---|
| `village-estuaire-auberge.glb` | 12,02 × 10,40 × 9,21 m | 8 000 | 955 Ko | cinq arches ouvertes sur +Z, une arche et une porte sur +X ; fond de la galerie à z 1,4, façade à z 4,4 |
| `village-estuaire-tour.glb` | 5,46 × 15,00 × 5,50 m | 4 998 | 718 Ko | sur +Z, 1,64 m |
| `village-estuaire-maison.glb` | 7,26 × 4,40 × 5,26 m | 3 996 | 778 Ko | sur +Z, à x 0,8, 1,8 m |
| `village-estuaire-maison-haute.glb` | 7,16 × 7,20 × 6,10 m | 3 996 | 658 Ko | sur +Z, au milieu, 1,8 m |
| `village-estuaire-maison-longue.glb` | 10,98 × 6,80 × 8,18 m | 4 000 | 695 Ko | deux sur +Z, à x −0,65 et 1,9, 1,8 m |

Aucun trou vu. Ce qui s'écarte encore de la photo :

| Modèle | Écart | Effet |
|---|---|---|
| Maison longue | sur la photo, un plan en L : long côté à l'ombre, pignon au soleil ; le modèle a ses deux portes sur la même façade | moyen |
| Maison longue et maison haute | murs arrière sans fenêtre : visibles en vol libre, acceptés par le coordinateur | faible |
| Auberge et tour | pierre plus sombre que la photo ; à éclaircir à la pose avec `tint` | moyen |
| Tour | 15 m, contre 12,3 m sur la photo : voir « Le plan » | moyen |
| Maison haute | la cheminée de droite manque | faible |

**Le replat de la tour** (où l'abeille se pose en arrivant) : la **galerie de pierre**, plate, à **y 11,0**, en saillie sur les quatre côtés.

- Passage libre : **1,0 m environ** entre la lanterne (± 1,3 m) et le parapet (± 2,3 m, haut à y 11,7). La lanterne a été rétrécie de 15 % pour l'obtenir (`replat.mjs`).
- Point proposé : **[0 ; 11,0 ; 1,8]** dans le repère du modèle, côté **+Z**, celui de la porte. Rien ne l'encombre.

## Le lieu

Ce que la photo exige : une eau calme et claire devant, avec des bancs de sable ; un quai à 3,6 m au-dessus d'elle ; une colline de pins et de vignes derrière ; l'eau encore à droite, puis les Pyrénées. Mesuré sur les altitudes et les bâtiments de l'IGN :

| | **Baie de Txingudi, Hendaye** | Baie de Loya, Hendaye | Talmont-sur-Gironde |
|---|---|---|---|
| Point | (312 961 ; 6 263 479) en Lambert-93, soit −1,7753 E ; 43,3651 N | (315 191 ; 6 265 134), soit −1,7491 E ; 43,3812 N | −0,91 E ; 45,535 N |
| Sol | plat, 0 à 3 m sur 100 à 200 m | grève au pied d'un versant de 35 à 47 m à 100 m | éperon de 0 à 9 m |
| Eau | baie fermée, de 0 à −2 m, du sud au nord par l'ouest | mer ouverte au nord et à l'est | estuaire ouvert, du sud-est à l'ouest |
| Derrière | colline de 14 à 45 m, entre 400 et 1 000 m, du nord-est au sud-est | versant tout proche | plat |
| Montagnes | 300 m à 10 km et 603 m à 15 km au sud | 400 m à 10 km au sud | aucune |
| Bâtiment le plus proche | 376 m | 324 m | non mesuré |

- **Baie de Txingudi, recommandée** (choix de l'agent, à valider) : c'est la seule à réunir l'eau abritée, la colline derrière et les Pyrénées à droite. Regard proposé vers l'est, 90 à 110°.
- **Ce qui gêne** : Hendaye est bâtie de 400 à 1 000 m derrière, il faudra des pins devant ces maisons. La rive d'en face est en Espagne : l'IGN n'y donne presque aucune altitude, ce lointain manquera ou sera à faire.
- **Non mesuré** : la nature exacte de ce terre-plein, et le fond de l'eau, que les altitudes ne donnent pas partout.
- La ligne prévue s'arrête à Bayonne : elle est à prolonger.

## L'organisation

Lu sur la photo, à compléter par l'Architecte. Un **quai dallé** entoure de trois côtés un **bassin d'eau turquoise**, 3,6 m plus bas ; quatre escaliers y descendent. L'auberge est au fond, au milieu, sur le quai ; la tour garde le coin droit, au bord de la mer. À gauche, la maison haute, puis la maison basse sur trois
marches, regardent le bassin ; une autre maison dépasse derrière elles. La maison longue est entre l'auberge et la tour.

**Caché** : l'arrière de tout, le pied de la maison du fond, le bord gauche de la maison haute, coupée par la photo.

## Le plan

- **Relevé** : `docs/villages/releves/15-estuaire.json` ; depuis `explorations/e6-atelier` : `node plan.mjs ../../docs/villages/releves/15-estuaire.json ../../fabrique/bruts/plans/15-estuaire`
- **Erreur** : 8,6 px sur les repères, **22,4 px en médiane sur les contrôles** ; cinq points dépassent 15 px : faîtage de la maison basse (40), cheminée de la maison longue (27,5), trois sur la tour (22, 16 et 15). Ce sont surtout des modèles qui n'ont pas les proportions de la photo
- **Cadrage de la photo** (`--place`) : `4.3,36.2,10.6,6.7,14.4`, champ 41,8°
- **Horizon** : celui de la mer se voit, à 140 px ; le calcul le met à 141
- **Niveau 0** : le quai. **L'eau est à −3,6 m**, vérifié par le coin du quai, dont le pied tombe juste
- Les bâtiments vont à 32 m du centre

| Bâtiment | Place [droite ; devant] | Sol (`up`) | Angle | Taille du modèle | Taille sur la photo | Hauteur du plan |
|---|---|---|---|---|---|---|
| auberge | [−2,3 ; −9] | 0 | −28° | 12 × 10,4 × 9,2 | 14,3 × 10,8 × 7,9 | 10,6 |
| tour | [18,7 ; −4,8] | 0 | 36° | 5,5 × 15 × 5,5 | 4,9 × 12,3 × 4 | 12,3 |
| maison basse | [−18,6 ; −9,9] | 0,5 | 60° | 7,3 × 4,4 × 5,3 | 6,8 × 5,5 × 7,5 | 5,2 |
| maison haute | [−27,2 ; −8] | 0 | 73° | 7,2 × 7,2 × 6,1 | 7,6 × 8,6 × 13 | 9,9 |
| maison du fond, même modèle que la haute | [−16,9 ; −16,9] | 0, supposé | 74° | 7,2 × 7,2 × 6,1 | 6,7 × 7 × 5,7 | 6,8 |
| maison longue | [10,7 ; −12,3] | 0 | −17° | 11 × 6,8 × 8,2 | 7,2 × 6 × 6,3 | 5,2 |

**Ce qui ne passe pas**, pour l'Architecte :

| Constat | Arrangement proposé |
|---|---|
| La tour fait 15 m, 12,3 sur la photo | `scale` à trois nombres, [1 ; 0,82 ; 1] : la hauteur baisse, la galerie garde sa largeur. Le replat passe alors à y 9,0 |
| La maison longue est trop large de 3,8 m | un `scale` de 0,85, portes à 1,53 m ; ou la reculer |
| La maison basse et celle du fond se croisent de 0,1 m ; la haute est à 0,6 m de la basse | reculer celle du fond de 1 m, son pied est caché |
| La maison haute est trop peu profonde et trop basse sur la photo | l'agrandir de 1,2 : la porte fait alors 2,2 m |

## Les matières

Relevées sur la photo de jour par `plan.mjs`.

| Surface | Moyenne, sombre, claire | De quoi elle est faite | Ce que le modèle montre d'autre |
|---|---|---|---|
| Toit de l'auberge, façade | `#c58352`, `#582e1d`, `#f9c986` | tuiles canal rousses, inégales | recoloré, proche |
| Toit de l'auberge, côté au soleil | `#dc894e`, `#805134`, `#f2bc89` | les mêmes | proche |
| Pierre de l'auberge, ombre et soleil | `#b49371` et `#f4d6af` | pierre de taille blonde, joints fins | plus sombre : `tint` |
| Tour, soleil | `#efd1ad`, `#b59168`, `#f9e6ca` | la même pierre, en assises régulières | plus sombre : `tint` |
| Enduit des maisons | `#f2e3d3`, `#ad9081`, `#fdf8f0` | chaux blanche lisse, chaînes d'angle de pierre | proche |
| Volets, ombre | `#5c1712`, `#430b07`, `#997062` | bois peint rouge basque | éclairci, proche |
| Porte de la maison basse | `#a03d27`, `#5f1e13`, `#b95139` | le même rouge, au soleil | proche |
| Dalles du quai | `#e5caae`, `#846c55`, `#f7e7d1` | grandes dalles irrégulières, joints fins | — |
| Mur du quai, sec | `#766755`, `#302417`, `#938979` | gros blocs gris-brun | — |
| Bas du mur | `#292707`, `#0c0c03`, `#49441f` | mousse et algues sombres, bande de 1 m environ | — |
| Eau du bassin | `#55838e`, `#3c6d75`, `#749da7` | turquoise transparent, fond visible | — |
| Eau du large | `#80a0ba`, `#6c879b`, `#b5c4d4` | bleu-gris pâle | — |
| Bancs de sable | `#c5a37c`, `#9b7d58`, `#e2c19d` | sable blond mouillé | — |

## Les éléments

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Auberge à cinq arches, toit de tuiles | centre | jour | absent | fort | réutiliser | modèle `auberge` | non | à faire |
| 2 | Tour à galerie et lanterne | droite, au coin du quai | jour | absent | fort | réutiliser | modèle `tour` | non | à faire |
| 3 | Maison basse blanche, volets rouges, sur trois marches | gauche | jour | absent | fort | réutiliser | modèle `maison`, `stairs` | non | à faire |
| 4 | Maison haute, et sa voisine du fond | bord gauche ; derrière la maison basse | jour | absent | fort | réutiliser | modèle `maison-haute`, deux fois | non | à faire |
| 5 | Maison longue à deux portes | entre l'auberge et la tour | jour | absent | fort | réutiliser | modèle `maison-longue` | non | à faire |
| 6 | Bassin d'eau turquoise, fond visible | bas, au centre | jour | partiel : l'eau du moteur | fort | code | matériau `water` : couleur selon la profondeur, fond de sable et de roche | oui | à faire |
| 7 | Quai dallé clair sur trois côtés | partout | jour | absent | fort | réutiliser | genre `yard`, contour du relevé | non | à faire |
| 8 | Haut mur du quai, 3,6 m, mousse et algues au pied | autour du bassin | jour | absent | fort | réutiliser | genre `wall`, gros blocs, bande sombre de 1 m au ras de l'eau | oui | à faire |
| 9 | Quatre escaliers qui plongent dans l'eau | gauche, milieu, coin, droite | jour | absent | fort | réutiliser | genre `stairs`, 3,4 m de dénivelé, places dans le relevé | non | à faire |
| 10 | Sept bornes de pierre au bord du quai | bord du bassin | jour et nuit | absent | moyen | réutiliser | genre `pillar`, 0,8 à 0,9 m, une lampe sur chacune la nuit | non | à faire |
| 11 | Gros pilier carré | bout du quai, à droite | jour | absent | moyen | réutiliser | genre `pillar`, 1,9 m | non | à faire |
| 12 | Huit paires de pieux de bois | contre le mur, dans l'eau | jour | absent | moyen | réutiliser | genre `beam` debout, 4 à 5 m, bas noirci | non | à faire |
| 13 | Jardinières de pierre plantées d'arbustes | pied des maisons | jour | absent | moyen | réutiliser | genre `wall` bas, 0,8 à 1,1 m, et `bush` dedans | non | à faire |
| 14 | Plante grimpante sur la maison haute | bord gauche | jour | absent | faible | réutiliser | genre `vine` | non | à faire |
| 15 | Tables et chaises sous les arches | auberge | jour et nuit | absent | moyen | réutiliser | genre `table`, une par arche | non | à faire |
| 16 | Murets de part et d'autre de la tour, rampe de pierre vers la mer | droite | jour | absent | moyen | réutiliser | genres `wall` et `path` | non | à faire |
| 17 | Rochers couverts d'algues | bas gauche, au ras de l'eau | jour | absent | moyen | réutiliser | genre `rock`, 0,5 à 2 m, brun-vert | non | à faire |
| 18 | Gros bloc de pierre du premier plan | bas gauche | jour | absent | faible | réutiliser | angle du quai, un `rock` taillé | non | à faire |
| 19 | Arbres ronds derrière les maisons | derrière l'auberge et la maison longue | jour | absent | fort | réutiliser | arbres du moteur, 6 à 10 m | non | à faire |
| 20 | Colline de pins parasols, rangs de vigne sur sa pente | haut gauche et centre | jour | partiel : le vrai relief | fort | réutiliser | pins et vignes du moteur ; cachent aussi Hendaye | oui | à faire |
| 21 | Deux villas blanches sur la colline | haut, au centre | jour | absent | faible | réutiliser | modèle `maison-haute`, à 200 m ou plus | non | à faire |
| 22 | Bancs de sable et chenaux | haut, à droite de l'auberge | jour | absent | fort | code | relief à −0,2 m dans l'eau, matière sable | oui | à faire |
| 23 | Pyrénées bleutées | haut droite | jour | partiel : le vrai relief, coupé à la frontière | fort | réutiliser | le lointain du moteur ; à prolonger côté Espagne | oui | à faire |
| 24 | Balise verte sur sa pile | dans l'eau, à droite, [39 ; −17,1] | jour et nuit | absent | moyen | code | pile et lanterne, 5,7 m, feu vert la nuit | non | à faire |
| 25 | Balise du large | loin à droite, [78 ; −84] | jour et nuit | absent | faible | code | la même, feu orange la nuit | non | à faire |
| 26 | Arches dorées, une lampe sous chacune, lumière sur les dalles | auberge | nuit | absent | fort | réutiliser | `lit` au fond (z 1,4), `bulbs`, `spill` par arche | non | à faire |
| 27 | Appliques et fenêtres allumées | auberge et maisons | nuit | absent | fort | réutiliser | `sconces` et `pane` | non | à faire |
| 28 | Lanterne allumée au sommet de la tour | tour | nuit | absent | fort | réutiliser | `lit` dans la lanterne, au-dessus de y 11,7, halo `glow` | non | à faire |
| 29 | Petites lampes au bord des marches | escaliers | nuit | absent | moyen | réutiliser | genre `lamp`, deux par escalier | non | à faire |
| 30 | Lampadaire près de la tour | droite | nuit | absent | faible | réutiliser | genre `lamp` | non | à faire |
| 31 | Longs reflets dorés sur le bassin | bas | nuit | partiel : à vérifier dans `water` | fort | réutiliser | le reflet de nuit du moteur | non | à faire |
| 32 | Lumières de l'autre rive | haut | nuit | absent | faible | code | une vingtaine de points dorés, à 1 ou 2 km | non | à faire |

## Les places

À écrire par l'Architecte, avec le relief. Les places mesurables sont déjà dans le plan calculé depuis le relevé.

## Plus tard, par Meshy

Rien d'indispensable. Les rochers à algues (n° 17) pourraient prendre un modèle partagé avec la Calanque et la Durance.

## Les tours

| Tour | Manques d'effet fort | Faits | Triangles et appels de dessin |
|---|---|---|---|
| — | rien n'est posé | — | 28 986 triangles prévus, la maison haute comptée deux fois |
