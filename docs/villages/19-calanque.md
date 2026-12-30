# Les Terrasses du Parfum (19-calanque) : fiche d'habillage

Ce que montre la photo, ce que montre le jeu, et le sort de chaque écart. Tenue par le skill `creer-village`. Étapes 1 et 3 faites le 2026-12-29, photo mesurée le même jour ; rien n'est posé dans le jeu. Sauf mention contraire, les sorts sont des choix de l'agent.

- **Ligne et lieu** : aucune ligne construite. L'agent propose le flanc sud du **bec de Sormiou**, à environ 10 km au sud de Marseille (section « Le lieu »)
- **Bâtiments** (pièce, modèle, crédits) : auberge, deux maisons et distillerie refaites d'après la photo, tour et atelier d'après les pièces ; `village-calanque-{auberge,tour,maison-carree,maison-longue,distillerie,atelier}.glb`, vus sur leurs quatre côtés. **200 crédits dépensés**
- **Reste à faire avant la pose** : l'étape 4 (organisation, relief, places), par un Architecte neuf. Aucune 3D ne manque
- **Dernière comparaison** : aucune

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

**Le replat de la tour, où l'abeille se pose** : la plateforme carrée, à y 9,5, tout autour du sommet de pierre ; 1,2 à 1,3 m de large sur chaque face, plate, sans toit au-dessus, bordée d'un parapet de 1 m. Point de pose proposé, côté porte : (0 ; 9,5 ; 1,6), devant elle +Z.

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

Ce que la photo exige : une pointe de calcaire blanc ; une anse turquoise devant ; un versant de roche à gauche ; la mer libre à droite et au fond ; des terrasses juste au-dessus de l'eau. Mesuré sur les altitudes et les bâtiments de l'IGN :

| | **Bec de Sormiou, flanc sud** | Pointe de Castelviel, En-Vau | Cap entre Sormiou et Morgiou |
|---|---|---|---|
| Point (Lambert-93) | (897 250 ; 6 236 910), soit 5,4258 E ; 43,2041 N | (903 430 ; 6 236 390) | (898 290 ; 6 237 240) |
| Mer | à 30 m environ, sur deux côtés | proche | au pied d'à-pics |
| Sol | 15 à 45 m autour du point, puis 85 à 106 m à 50 m au nord | rocheux | falaises de 130 à 160 m, trop raides |
| Vue | regard vers 90 à 105° : versant blanc à gauche, mer ouverte à droite et derrière | fermée par les falaises de Cassis, à 4 ou 5 km | ouverte |
| Bâtiment le plus proche | 628 m | — | — |

- **Bec de Sormiou, recommandé** (choix de l'agent) : c'est la roche et la mer de la photo.
- **Ce qui gêne** : la pente est très forte, 45 à 100 %. La cour, les restanques et le cap sont à tailler dedans. Le lieu est dans le Parc national des Calanques dans la réalité.
- L'étape 2 doit encore choisir le point exact, quand la ligne aura un tracé.

## L'organisation

Lu sur la photo, à compléter par l'Architecte. Tout s'ordonne autour de la **cour dallée** de l'auberge, au ras de la crique. De là partent quatre chemins : les grandes marches vers l'eau ; l'escalier de gauche, qui dessert la maison longue puis la maison carrée ; celui du centre, vers l'atelier et la
distillerie, tout en haut ; celui de droite, en deux volées, jusqu'à la tour, seule sur son cap blanc. Des murets de pierre sèche tiennent chaque étage.

**Caché** : le sol derrière l'auberge, le pied de l'atelier à droite, l'arrière de tout.

## Le plan

- **Relevé** : `docs/villages/releves/19-calanque.json` ; depuis `explorations/e6-atelier` : `node plan.mjs ../../docs/villages/releves/19-calanque.json ../../fabrique/bruts/plans/19-calanque`
- **Erreur** : 7,7 px sur les repères, 12,8 px en médiane sur les contrôles ; quatre points entre 15 et 18 px, trois sur la tour et un sur la maison carrée
- **Cadrage de la photo** (`--place`) : `2.2,49.6,18.4,2.6,18`, champ 41,8°
- **Horizon** : la photo ne montre aucun ciel, il est donc au-dessus de l'image ; le calcul le remet à 65 px, avec l'objectif du jeu. **Dans le jeu, une bande de ciel se verra en haut**, sauf à monter l'appareil. Les bâtiments bougent alors de 1 à 4 m
- **Niveau 0** : la cour. **La mer est supposée à −2,6 m** : douze marches de 0,22 m, comptées sur les grandes marches
- Les hauteurs (`up`) sont calculées en gardant à chaque modèle sa taille en mètres ; l'erreur sur elles n'est pas mesurée

| Bâtiment | Place [droite ; devant] | Sol (`up`) | Angle | Taille du modèle | Taille sur la photo | Hauteur du plan |
|---|---|---|---|---|---|---|
| auberge | [−4,2 ; 0] | 0 | 39° | 13,3 × 7 × 7,8 | 13,3 × 7,5 × 9,8 | 7,7 |
| maison longue | [−14,8 ; −7,6] | 3,1 | −37° | 4,7 × 5,2 × 5,6 | 5,1 × 5,4 × 5,7 | 5,4 |
| maison carrée | [−22,6 ; −14,3] | 6,8 | −36° | 6,9 × 6 × 5,5 | 6,8 × 6,3 × 5 | 5,9 |
| distillerie | [−4,5 ; −19,5] | 10,7 | 53° | 15,5 × 6,4 × 10 | 18,8 × 5,8 × 9,3 | 6,4 |
| tour | [24,9 ; −14,6] | 7 | −65°, porte supposée côté escalier | 4,8 × 13,3 × 4,8 | 4,1 × 13,3 × 4,3 | 12,3 |
| atelier (`atelier`) | coin avant vers [8,3 ; −9,8] | 7, supposé | à donner | 7,3 × 5,5 × 7,3 | mur de 3,9 m au coin | 5 à 5,5, à vérifier |

**Ce qui ne passe pas**, pour l'Architecte :

| Constat | Arrangement proposé |
|---|---|
| Les bâtiments vont à 30 m du centre | Pas de `shrink` : les portes deviendraient trop basses. Modeler le sol sur 45 m |
| La distillerie est 20 % plus longue sur la photo | La garder telle quelle : agrandie, l'alambic serait trop gros |
| Le sol de l'atelier et de l'escalier du centre se lit mal | Le déduire des restanques, une fois leurs hauteurs choisies |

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
| 1 | Auberge à trois arches et toit à quatre pans | centre | jour | absent | fort | réutiliser | modèle `auberge` | non | à faire |
| 2 | Tour blanche à plateforme, seule sur le cap | droite | jour | absent | fort | réutiliser | modèle `tour` | non | à faire |
| 3 | Distillerie en L, alambic de cuivre et cuves | haut, au centre | jour | absent | fort | réutiliser | modèle `distillerie` | non | à faire |
| 4 | Atelier voûté de pierre dorée, porte en arc, haute cheminée carrée | haut, à droite du centre | jour | absent | fort | réutiliser | modèle `atelier` | non | à faire |
| 5 | Maison abricot carrée, à étage | haut gauche | jour | absent | fort | réutiliser | modèle `maison-carree` | non | à faire |
| 6 | Maison abricot longue, à pignon | gauche | jour | absent | fort | réutiliser | modèle `maison-longue` | non | à faire |
| 7 | Tables et chaises sous les arches, une table à droite | auberge | jour et nuit | absent | moyen | réutiliser | genre `table`, une par arche, une dehors | non | à faire |
| 8 | Grande cour dallée claire | centre | jour | absent | fort | réutiliser | genre `yard` ou `court`, 33 × 14 m, contour du relevé | non | à faire |
| 9 | Quai bas dallé, au-dessus des rochers | devant la cour | jour | absent | fort | réutiliser | `yard`, 0,8 m plus bas que la cour | non | à faire |
| 10 | Parapets et murs de pierre blanche de la cour et du quai | bords | jour | absent | fort | réutiliser | genres `parapet` et `wall`, 0,8 m, et 2 à 3,6 m côté eau | non | à faire |
| 11 | Six escaliers de pierre : grandes marches vers l'eau, contrefort, gauche (deux volées), centre, cap (deux volées) | partout | jour | absent | fort | code | genre `stairs`, encore à écrire, le même que pour la Durance ; places dans le relevé | oui | à faire |
| 12 | Sentiers dallés entre les étages | partout | jour | absent | moyen | réutiliser | genre `path`, pierre claire, 1,5 à 2,5 m | non | à faire |
| 13 | Restanques de pierre sèche | derrière l'auberge, sous la distillerie, à droite de la cour | jour | absent | fort | réutiliser | genre `wall`, 1 à 2 m, sur les bords des plateaux | non | à faire |
| 14 | Crique turquoise transparente, fond de rochers visible ; mer bleu dense, écume au pied des roches | bas et droite | jour | partiel : l'eau du moteur | fort | code | matériau `water` : couleur selon la profondeur, bande claire de 12 m, liseré d'écume | oui | à faire |
| 15 | Falaises et blocs de calcaire blanc, pied brun mouillé | cap, quai, tout le bord gauche | jour | absent | fort | réutiliser | genre `rock`, blocs de 2 à 6 m plus hauts que larges, teinte blanche ; bande brune au ras de l'eau | oui | à faire |
| 16 | Une dizaine de bornes blanches percées, comme de petits phares | cap et son chemin | jour et nuit | absent | fort | code | tronc de pyramide de 1,8 m, percé en haut ; six places dans le relevé | non | à faire |
| 17 | Bornes basses de la cour | devant l'auberge | jour | absent | faible | réutiliser | genre `pillar`, 0,65 m, trois | non | à faire |
| 18 | Oliviers gris, isolés ou en pot | cour, quai, talus du cap | jour | absent | fort | réutiliser | genre `olive`, 2 à 3,5 m, une quinzaine | non | à faire |
| 19 | Huit cyprès, fins et hauts | haut et gauche | jour | absent | fort | réutiliser | genre `cypress`, 4 à 7 m ; un de plus derrière l'alambic, dont le pied ne se lit pas | non | à faire |
| 20 | Lauriers-roses en fleur | quatre, près des maisons et de la cour | jour | absent | moyen | réutiliser | genre `shrub`, 3 à 4 m, teinte rose vif | non | à faire |
| 21 | Lavande et massifs mauves | autour des maisons, au-dessus de la cour | jour | absent | moyen | réutiliser | genre `bed` | non | à faire |
| 22 | Pots de terre cuite plantés | pied de l'auberge | jour | absent | faible | réutiliser | genre `pot`, six | non | à faire |
| 23 | Pins maritimes et garrigue sur la roche | gauche et arrière | jour | partiel : la vraie végétation | moyen | réutiliser | arbres du moteur et `bush`, par touffes entre les blocs | non | à faire |
| 24 | Vigne vierge et arbuste jaune contre l'auberge | mur gauche | jour | absent | faible | réutiliser | genre `vine` et un `bush` jaune | non | à faire |
| 25 | Bras de mer étroit et sombre | bas gauche | jour | partiel : la vraie mer | moyen | code | entaille du relief, 5 à 8 m de large, entre deux parois de `rock` | non | à faire |
| 26 | Côte et rochers bas au loin | haut, derrière la distillerie | jour | partiel : le vrai relief | faible | réutiliser | le lointain du moteur | non | à faire |
| 27 | Pins et rocher flous du premier plan | bas gauche | jour | absent | faible | écarté | effet de l'appareil photo | non | écarté |
| 28 | Arches dorées, lampe suspendue sous chacune, lumière sur la cour | auberge | nuit | absent | fort | réutiliser | `lit` au fond (z −0,4), `bulbs`, `spill` par arche | non | à faire |
| 29 | Appliques de l'auberge, six environ, et fenêtres allumées ; un volet reste fermé | auberge | nuit | absent | fort | réutiliser | `sconces` entre les arches et aux angles, `pane` (y 4,5) | non | à faire |
| 30 | Phare de la tour : lanterne vitrée, faisceau doré vers la droite, plateforme éclairée | tour | nuit | absent | fort | code | lampe à y 12 dans les ouvertures du sommet, cône additif | non | à faire |
| 31 | Bornes du cap allumées | cap | nuit | absent | fort | réutiliser | `lit` dans le n° 16 | non | à faire |
| 32 | Lanternes posées : cour, quai, marches, murets, une vingtaine | partout | nuit | absent | fort | réutiliser | genre `lamp` ; quatre places dans le relevé | non | à faire |
| 33 | Appliques et fenêtres de la distillerie, de l'atelier et des maisons ; reflets sur le cuivre | haut | nuit | absent | fort | réutiliser | `sconces` et `pane` | non | à faire |
| 34 | Trois balises en mer, deux vertes et une rouge, avec leur reflet | large, au fond | nuit | absent | moyen | code | trois points de couleur, à 100 à 200 m | non | à faire |
| 35 | Longs reflets dorés sur la crique | bas | nuit | partiel : à vérifier dans le matériau `water` | moyen | réutiliser | le reflet de nuit du moteur | non | à faire |

## Les places

À écrire par l'Architecte, avec le relief. Les places mesurables sont déjà dans le plan calculé depuis le relevé.

## Plus tard, par Meshy

| N° | Élément | Image à fournir ou à générer | Crédits estimés | Autres villages qui s'en serviraient |
|---|---|---|---|---|
| 15 | Gros bloc de calcaire blanc, vertical | un bloc seul | 34 | Doubs, Durance |

## Les tours

| Tour | Manques d'effet fort | Faits | Triangles et appels de dessin |
|---|---|---|---|
| — | rien n'est posé | — | 25 962 triangles prévus |
