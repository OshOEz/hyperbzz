# L'Anse des Brisants (12-granit) : fiche d'habillage

Ce que montre la photo, ce que montre le jeu, et le sort de chaque écart. Tenue par le skill `creer-village`. Étapes 1 et 3 faites le 2026-12-29, photo mesurée le même jour ; plan du village entier composé le 2026-12-31, haltes posées le 2027-01-01 (`referentiel/haltes.json`). Sauf mention contraire, les sorts sont des choix de l'agent.

- **Ligne et lieu** : aucune ligne construite. L'agent propose **Les Rospects**, au nord de la pointe Saint-Mathieu, à 20 km à l'ouest de Brest (section « Le lieu ») ; à valider par OshOEz
- **Bâtiments** : `village-granit-{auberge,tour,longere,maison,maison-pignon,digue}.glb`, vus sur leurs quatre côtés. **204 crédits dépensés**
- **Replat de la tour** : galerie ronde à **9,4 m** du sol, 1,15 m de large d'origine, près de **1,9 m** devant depuis que la lanterne est reculée
- **Reste à faire** : le regard d'OshOEz sur le plan
- **Dernière comparaison** : le 2027-01-01, par l'agent qui a composé le plan, à la halte `paule` (`brest-rennes`)

## Le village entier

Plan : `referentiel/villages/granit.json`, facteur 1 (portes de 1,7 à 1,9 m). Choix de l'agent, à valider par OshOEz.

- **Terrain plat** : L'anse est une nappe d'eau plate derrière un mur courbe de pierre taillée, bordée de rochers et d'écume ; la bruyère reste autour. Le large, les rochers de la côte et le modèle `digue` ne sont pas repris. Partie seule (`small`) : sans les maisons les plus à gauche.
- **Tour** : lanterne reculée de 0,7 m, galerie large devant (`replat.mjs granit`) ; la zone jaune y tient
- **Nuit** : murs dorés par la lumière renvoyée du sol (`light` du style), toits laissés sombres
- **Budget** à `paule` (`brest-rennes`), le 2027-01-01 : au plus 360 704 triangles et 133 appels, pour 450 000 et 150

## Les pièces

| Pièce | Sort | Pourquoi | Crédits |
|---|---|---|---|
| Auberge | refaite depuis la photo, deux images | la photo a un toit à quatre pans, quatre lucarnes et deux rangs de cinq fenêtres ; la première image avait un plan de travers | 8 + 30 |
| Tour-phare et sa jetée | refaite depuis la photo | la photo a une lanterne de pierre fermée et une jetée basse à droite | 4 + 30 |
| Longère à quatre portes, avec son aile basse | image nouvelle | absente des pièces, bien visible à droite de la cour | 4 + 30 |
| Maison basse à une cheminée | servie telle quelle | fidèle à la maison du premier plan | 30 |
| Maison à pignon et deux cheminées | image nouvelle, deux essais | absente des pièces ; ardoises déchirées sur le premier essai | 8 + 30 |
| Bout de la digue et ses marches | servie telle quelle | le reste de la digue se fera par le code | 30 |
| **Total** | | | **204** |

### Les modèles

| Modèle | Largeur × hauteur × profondeur | Triangles | Poids | Porte |
|---|---|---|---|---|
| `village-granit-auberge.glb` | 11,57 × 7,80 × 6,37 m | 8 000 | 947 Ko | sur +Z, au milieu, sous un linteau en saillie (z 3,1) |
| `village-granit-tour.glb` | 11,13 × 12,00 × 5,84 m, jetée comprise | 6 000 | 757 Ko | sur +Z (x −3 ; z 1,8) ; jetée vers +X, dessus plat à 2,5 m |
| `village-granit-longere.glb` | 20,25 × 6,20 × 5,81 m | 4 000 | 687 Ko | trois sur +Z (x −7 ; −3 ; 2), une sur l'aile (x 7) |
| `village-granit-maison.glb` | 6,24 × 5,30 × 4,55 m | 3 000 | 575 Ko | sur +Z, au milieu |
| `village-granit-maison-pignon.glb` | 8,45 × 6,60 × 6,12 m | 3 000 | 632 Ko | sur +Z, au milieu |
| `village-granit-digue.glb` | 11,48 × 3,20 × 4,35 m | 1 500 | 484 Ko | aucune ; marches au bout +X |

Aucun trou vu. Ce qui s'écarte encore de la photo :

| Modèle | Écart | Effet |
|---|---|---|
| Tour | galerie plus large que sur la photo, **exprès** : il faut un replat où se poser | faible |
| Tour | la photo de nuit lui donne une lanterne vitrée, celle de jour un dôme de pierre : le jour gagne, la lampe se fera par le code | moyen |
| Longère | quelques ardoises plus claires en haut du toit, surtout vers l'arrière | faible |
| Auberge | la photo la montre environ 16 % plus grande que le modèle : l'agrandir à la pose | moyen |
| Maisons du fond | la photo en montre sept, toutes différentes ; deux modèles les remplacent toutes | moyen |

### Le replat de la tour

- **Point** : (−2,6 ; 9,4 ; 2,0) dans le modèle, du côté de la porte (+Z). En mètres, mesuré par une grille de hauteurs vue de dessus.
- **Forme** : un anneau autour de la lanterne, axe en (−2,6 ; 0), de 1,45 à 2,6 m de rayon. Il déborde du fût **de tous les côtés**, et l'abeille peut aussi se poser ailleurs sur l'anneau.
- **Libre** : 1,15 m entre la lanterne et les créneaux, hauts de 0,4 m seulement ; rien au-dessus.

## Le lieu

Ce que la photo exige : une côte de granit ; une petite anse ; la lande à gauche et la mer ouverte à droite ; deux phares au large ; aucun bâtiment moderne en vue. Mesuré sur les altitudes et les bâtiments de l'IGN :

| | **Les Rospects, Plougonvelin** | Presqu'île Saint-Laurent, Porspoder |
|---|---|---|
| Point | −4,7738 E ; 48,3372 N, soit (124 853 ; 6 832 433) en Lambert-93 | −4,77 E ; 48,51 N environ |
| Mer | à 85 à 100 m à l'ouest ; une encoche du rivage à 100 à 200 m au sud | tout autour |
| Sol | 22,4 m, presque plat, puis la falaise | 4 à 18 m |
| Vue | regard vers 170 à 270° : lande à gauche, horizon de mer à droite | mer de tous côtés, sans lande derrière |
| Phares réels | Pierres Noires à 10,6 km (253°), Saint-Mathieu à 1,1 km (153°), Kermorvan à 2,7 km (341°) | le Four, au large |
| Bâtiment le plus proche | 294 m | 580 m |

- **Les Rospects, recommandé** (choix de l'agent, **à valider**) : la lande et la mer y sont du bon côté, et de vrais phares se voient au large. La ligne Brest–Rennes part de Brest, à 20 km à l'est.
- **Ce qui gêne** : la vraie falaise a 20 m, celle de la photo 5 à 6 m. L'anse et la digue sont à tailler plus bas, dans l'encoche du sud.
- L'étape 2 doit encore choisir le point exact, quand la ligne aura un tracé.

## L'organisation

Lu sur la photo, à compléter par l'Architecte. Tout s'ordonne autour de la **grande cour dallée**, mouillée de pluie. L'auberge la ferme au fond, la longère à droite. La **digue** part du bout de la longère, tourne autour de l'anse et finit en marches dans l'eau : c'est la grande courbe de l'image. Le sentier de la tour
suit la côte, vers la droite, jusqu'au cap rocheux où la tour est seule. À gauche, cinq maisons s'étagent dans la lande, entre des murets de pierre sèche.

**Caché** : l'arrière des maisons du fond, le pied de la digue côté lande, le bas de la rampe.

## Le plan

- **Relevé** : `docs/villages/releves/12-granit.json` ; depuis `explorations/e6-atelier` : `node plan.mjs ../../docs/villages/releves/12-granit.json ../../fabrique/bruts/plans/12-granit`
- **Erreur** : 5,2 px sur les repères, 7,6 px en médiane sur les contrôles ; aucun point au-delà de 15 px
- **Cadrage de la photo** (`--place`) : `7.3,61.6,17.9,6.7,16.3`, champ 41,8°
- **Horizon** : celui de la mer, à 101 px, retrouvé à 101,3
- **Niveau 0** : la cour. La mer est supposée à −4,5 m, le pied de la digue à −3 m

| Bâtiment | Place [droite ; devant] | Sol (`up`) | Angle | Taille du modèle | Taille sur la photo | Hauteur du plan |
|---|---|---|---|---|---|---|
| auberge | [−5,2 ; −12,8] | 0 | −11° | 11,6 × 7,8 × 6,4 | 13,9 × 9,4 × 7 | 9 |
| longère | [14,7 ; −9,1] | 0 | −29° | 20,2 × 6,2 × 5,8 | 18,6 × 6 × 5,2 | 5,7 |
| tour et jetée | [37,2 ; −11,3] | 2 | −22° | 11,1 × 12 × 5,8 | 13,6 × 14,7 × 6,7 | 14,3 |
| maison de l'avant (`maison`) | [−11,8 ; 19,5] | −0,5 | −28° | 6,2 × 5,3 × 4,5 | 7 × 5,4 × 4,1 | 5,3 |
| maison de gauche (`maison-pignon`) | [−24 ; 8,9] | −0,5 | 80° | 8,4 × 6,6 × 6,1 | 6,1 × 6 × 5,5 | 5,6 |
| bout de la digue | [10,9 ; 23,9] | −3 | −35° | 11,5 × 3,2 × 4,3 | 13,8 × 3,2 × 2,4 | 2,8 |

**Ce qui ne passe pas**, pour l'Architecte :

| Constat | Arrangement proposé |
|---|---|
| La tour est à 39 m du centre, sa jetée à 46 m | Pas de `shrink` : les portes deviendraient trop basses. Modeler le sol sur 50 m, ou rapprocher la tour de 5 m |
| L'auberge et la tour sont 16 à 20 % plus grandes sur la photo | Les agrandir à la pose, de 1,15 chacune ; le replat monte alors à 10,8 m |
| Les quatre maisons du fond n'ont que des places devinées | Partir des contours du relevé, puis les caler sur l'image |

## Les matières

Relevées sur la photo de jour par `plan.mjs`.

| Surface | Moyenne, sombre, claire | De quoi elle est faite | Ce que le modèle montre d'autre |
|---|---|---|---|
| Toit de l'auberge | `#494c59`, `#2e303b`, `#8c888a` | ardoise gris-bleu, petits rangs, taches de lichen | proche |
| Toit de la maison de l'avant | `#434c61`, `#292b38`, `#636e84` | ardoise bleue, rangs nets | proche |
| Mur de l'auberge, ombre | `#6d625e`, `#463e3c`, `#898079` | moellons de granite, joints creux | un peu plus doré |
| Mur au soleil | `#ac927a`, `#44372f`, `#dac6ad` | le même granite, doré par le soleil bas | maison accordée à l'auberge par `teinte.mjs` |
| Digue | `#787070`, `#293333`, `#c8bebb` | gros blocs taillés, dessus clair | accordée de même |
| Dalles de la cour | `#83726a`, `#645249`, `#ac9e97` | dalles irrégulières mouillées, reflets du ciel et des murs | — |
| Rocher gris | `#525057`, `#323337`, `#a79991` | granite en grandes dalles penchées | — |
| Algues au ras de l'eau | `#3e2f25`, `#161210`, `#b5a18b` | goémon brun, bande de 1 m environ | — |
| Bruyère et lande | `#50292d` et `#533c22` | touffes violettes, herbe rousse | — |
| Ajonc | `#867510`, `#302a02`, `#bba635` | fleurs jaunes serrées | — |
| Anse et mer | `#425865` et `#7389a1` | vert-bleu sombre dans l'anse, bleu-gris au large | — |

## Les éléments

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Auberge à quatre lucarnes et toit à quatre pans | centre | jour | absent | fort | réutiliser | modèle `auberge`, agrandi de 1,15 | non | à faire |
| 2 | Tour-phare et sa jetée, seules sur le cap | droite | jour | absent | fort | réutiliser | modèle `tour`, agrandi de 1,15 | non | à faire |
| 3 | Longère à quatre portes et son aile basse | droite du centre | jour | absent | fort | réutiliser | modèle `longere` | non | à faire |
| 4 | Maison basse à ardoises bleues | bas gauche | jour | absent | fort | réutiliser | modèle `maison` | non | à faire |
| 5 | Maison à pignon et deux cheminées | gauche | jour | absent | fort | réutiliser | modèle `maison-pignon` | non | à faire |
| 6 | Quatre autres maisons, dont une à lucarnes avec une aile | fond gauche, derrière la longère | jour | absent | moyen | réutiliser | `maison-pignon` deux fois, `maison` deux fois, tournées autrement | non | à faire |
| 7 | Digue courbe en gros blocs, dessus plat | tout le centre bas | jour | absent | fort | code | genre `wall`, 1,5 m d'épaisseur, 3,8 m de haut, tracé du relevé ; bout : modèle `digue` | oui | à faire |
| 8 | Cour dallée mouillée | centre | jour et nuit | absent | fort | code | genre `yard`, contour du relevé ; rugosité basse (0,25) par flaques, pour les reflets | oui | à faire |
| 9 | Murets de pierre sèche des jardins | gauche et est de la cour | jour | absent | fort | réutiliser | genre `wall`, 0,8 à 1,5 m ; cinq tracés dans le relevé | non | à faire |
| 10 | Rampe dallée et petite voûte sombre au pied de la digue | centre bas | jour | absent | moyen | réutiliser | genre `path`, 1,9 m | non | à faire |
| 11 | Sentier de la tour et quatre marches | droite | jour | absent | moyen | réutiliser | genres `path` et `stairs`, de 0 à 2 m | non | à faire |
| 12 | Sentier de terre du premier plan | bas | jour | absent | moyen | réutiliser | genre `path`, 2,6 m, terre rousse | non | à faire |
| 13 | Grandes dalles de granite gris penchées | bas, et toute la côte du fond | jour | absent | fort | réutiliser | genre `rock`, blocs de 2 à 5 m, plus longs que hauts, teinte `#525057` | oui | à faire |
| 14 | Rochers du cap, pied brun d'algues | droite | jour | absent | fort | réutiliser | genre `rock`, bande brune de 1 m au ras de l'eau | oui | à faire |
| 15 | Bruyère violette en touffes | bas et tout le fond gauche | jour | absent | fort | réutiliser | genre `bed`, teinte violette, par grandes nappes | non | à faire |
| 16 | Lande rousse | gauche | jour | partiel : l'herbe du moteur | fort | réutiliser | teinte du sol `#533c22` à `#a2855b` | non | à faire |
| 17 | Ajoncs en fleur | bas, au pied de la digue | jour | absent | moyen | réutiliser | genre `bush`, teinte jaune, une dizaine | non | à faire |
| 18 | Deux arbustes couchés par le vent | gauche | jour | absent | faible | réutiliser | genre `bush`, 3 m | non | à faire |
| 19 | Mer agitée : écume au pied des roches, eau vert sombre dans l'anse | droite et bas | jour | partiel : l'eau du moteur | fort | code | matériau `water` : liseré d'écume le long de la rive, crêtes blanches au large | oui | à faire |
| 20 | Deux phares en mer sur leur rocher, un feu vert et un feu rouge | horizon | jour et nuit | absent | fort | code | deux troncs de cône de 12 m environ, à 300 à 600 m, lampe au sommet | non | à faire |
| 21 | Ciel de grains, rayons de soleil sur la mer | haut | jour | partiel : le ciel du moteur | moyen | réutiliser | la météo du jeu, sans la forcer | non | à faire |
| 22 | Lanterne de la tour allumée, dorée | tour | nuit | absent | fort | code | lampe à y 10,5 autour du dôme, halo additif | non | à faire |
| 23 | Fenêtres et lucarnes allumées, une lanterne à chaque porte | tous les bâtiments | nuit | absent | fort | réutiliser | `pane` et `sconces` | non | à faire |
| 24 | Lanternes posées sur la digue, les murets et les sentiers, une vingtaine | partout | nuit | absent | fort | réutiliser | genre `lamp` | non | à faire |
| 25 | Reflets dorés dans les dalles et dans l'anse | cour, anse | nuit | partiel : à vérifier dans le matériau `water` | fort | réutiliser | le reflet de nuit du moteur, et le n° 8 | non | à faire |
| 26 | Guirlande de petits feux au ras de la mer, entre les deux phares | horizon | nuit | absent | faible | code | une vingtaine de points | non | à faire |

## Les places

À écrire par l'Architecte, avec le relief. Les places mesurables sont déjà dans le plan calculé depuis le relevé.

## Plus tard, par Meshy

| N° | Élément | Image à fournir ou à générer | Crédits estimés | Autres villages qui s'en serviraient |
|---|---|---|---|---|
| 6 | Maison à lucarnes et son aile | une image refaite depuis la photo | 34 | Bocage |
| 13 | Grand bloc de granite gris penché | un bloc seul | 34 | Corse, Volcan |

## Les tours

| Tour | Manques d'effet fort | Faits | Triangles et appels de dessin |
|---|---|---|---|
| — | rien n'est posé | — | 25 500 triangles prévus, une fois chaque modèle |
