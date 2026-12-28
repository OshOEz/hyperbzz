# Les Balcons de la Durance (05-durance) : fiche d'habillage

Ce que montre la photo, ce que montre le jeu, et le sort de chaque écart. Tenue par le skill `creer-village`. Étapes 1 et 3 faites le 2026-12-28 ; rien n'est posé dans le jeu. Sauf mention contraire, les sorts sont des choix de l'agent.

- **Ligne et lieu** : halte de `lyon-valensole`, à choisir à l'étape 2 entre Mirabeau, Mérindol et Manosque. L'agent recommande **Mirabeau** (section « Le lieu »)
- **Bâtiments** (pièce, modèle, crédits) : Auberge du Balcon et maison bâtie, refaites d'après la photo ; Tour de l'Éperon, Maison sous Roche, Escalier de Falaise, d'après les pièces ; `village-durance-{auberge,maison,tour,troglodyte,escalier}.glb`, vus sur leurs quatre côtés. 204 crédits dépensés
- **Dernière comparaison** : aucune

## Les pièces

Ouvertes une par une, de jour et de nuit, puis bords mesurés au pixel (images de 1 024 px). « Bord droit » : la part du côté de la silhouette qui suit une ligne droite, à 3 px près.

| Pièce | Fichier | Bord droit | Coupée | Crédits de 3D |
|---|---|---|---|---|
| 01 Auberge du Balcon | `pieces/jour/01-auberge-jour.png` | à gauche, 32 % de la hauteur : c'est l'angle du rez-de-chaussée, l'étage est en retrait derrière lui | non | 30 |
| 02 Tour de l'Éperon | `pieces/jour/02-tour-jour.png` | aucun (8 % au plus) | non | 30 |
| 03 Maison sous Roche | `pieces/jour/03-maison-jour.png` | aucun (14 % au plus) | non | 30 |
| 04 Escalier de Falaise | `pieces/jour/04-escalier-jour.png` | aucun (7 % au plus) | non | 30 |
| Auberge, refaite depuis la photo recadrée | `auberge-opaque.png` | — | non | 12 + 30 |
| Maison bâtie, faite depuis la photo recadrée | `maison-batie-opaque.png` | — | non | 12 + 30 |
| **Total** | | | **aucune** | **204** |

La pièce 01 et la pièce 03 ne ressemblaient pas à la photo (tableau plus bas) : l'auberge a été refaite, et les maisons ont reçu un modèle à elles. Le détourage de Meshy avait rendu l'étage de l'auberge à moitié transparent ; la couleur a été
retrouvée par calcul, et un pan de mur entre les fenêtres 4 et 5 recouvert avec le pan voisin. Le premier modèle d'auberge, à trois baies, reste dans les bruts sous `auberge-trois-baies.glb`.

### Les modèles

| Modèle | Largeur × hauteur × profondeur | Triangles (limite) | Poids | Porte |
|---|---|---|---|---|
| `village-durance-auberge.glb` | 17,09 × 5,20 × 4,78 m | 8 000 (8 000) | 700 Ko | baies de 1,65 m |
| `village-durance-maison.glb` | 6,38 × 2,80 × 3,01 m | 2 000 (2 000) | 552 Ko | 1,74 m |
| `village-durance-troglodyte.glb` | 3,40 × 2,60 × 4,34 m | 1 998 (2 000) | 469 Ko | 1,80 m |
| `village-durance-tour.glb` | 5,68 × 15,50 × 7,14 m, plateforme comprise | 4 000 (4 000) | 539 Ko | 1,62 m, en haut |
| `village-durance-escalier.glb` | 2,65 × 4,00 × 5,87 m | 3 000 (3 000) | 488 Ko | aucune ; marches de 0,24 m environ, passage de 1,45 m |

Toutes les façades regardent +Z. Aucun trou vu. Ce que Meshy a inventé, et ce qu'il faut en faire :

- **Auberge** : une petite fenêtre aussi sur le côté gauche ; le dos est un mur nu, à plaquer contre la falaise. Le fond des baies est à z 1,2, la façade à z 2,3.
- **Maison** : le dos a une marche là où les tuiles dépassent les lauzes ; à adosser à la pente. Volets plus sombres que sur la photo.
- **Troglodyte** : l'arrière est un gros rocher rond, le côté droit un mur sans fenêtre. À enfoncer dans la paroi, pas à poser seul.
- **Escalier** : le dos et le côté droit sont en gros blocs réguliers, moins naturels que le côté gauche. Tourner le côté gauche vers la vue, enterrer les autres.
- **Tour** : les quatre faces sont bonnes. La porte et la plateforme sont sur la façade ; la plateforme avance jusqu'à z 3,5.

### Pièces et photo : ce qui ne se ressemblait pas, et ce qu'il en reste

Mesuré à l'œil sur la photo agrandie, avec la perspective.

| Élément | Sur la pièce d'origine | Sur la photo | Écart qui reste |
|---|---|---|---|
| Auberge | 3 baies, 3 fenêtres ; façade 1,8 fois plus longue que haute ; gros rocher sur le toit | 5 baies, 5 fenêtres, deux lucarnes ; 3,6 fois plus longue que haute ; toit de lauzes à un pan, tuiles aux deux bouts, falaise derrière | **refaite** : tout y est. Moellons plus petits et plus ronds que les grosses assises de la photo. Faible |
| Maison | 1 porte, 1 volet, façade presque carrée, masse de rocher autour | bâtie, deux fois plus longue que haute, lucarne à gauche, fenêtre sur le côté droit, toit à moitié en tuiles | **refaite** : tout y est ; le pan de tuiles est d'un seul tenant, celui de la photo est troué. Faible |
| Tour | 1 porte en haut ; largeur sur hauteur 0,47 | 2 ouvertures en haut, **2 portes au pied** ; plus trapue (0,58, soit un cinquième plus large) | moyen, voir n° 3 |
| Escalier | 2 volées dans le même sens, entre deux parapets de roche, 3 niches | **6 volées en lacets**, ouvertes, avec un muret bas d'un seul côté par endroits ; des dizaines de points de lumière | moyen, voir n° 9 |

La Maison sous Roche ressemble aux maisons creusées de la photo : elle sert à celle d'en haut à gauche (n° 6) et à la grappe de gauche (n° 7), sous le nom `troglodyte`.

## Le lieu : trois haltes comparées

Ce que la photo exige : un fleuve large à gauche, en contrebas ; un versant rocheux qui monte à droite et derrière ; une vue dégagée sur la vallée et des collines bleues ; pas de ville au pied.
Mesuré sur les vrais carreaux, autour de l'auberge de `sites.json`, avec les fonctions du moteur :

| | **Mirabeau** (km 281,0) | Mérindol (km 242,0) | Manosque (km 301,6) |
|---|---|---|---|
| Sorte actuelle | grand mât : l'engin descend 122 m | vire : l'engin descend 18 m | toits : l'engin descend 7 m |
| Dénivelé dans 17, 45, 150 m | 2,0 ; **33,8** ; **166,9 m** | 5,9 ; 6,0 ; 23,3 m | 1,2 ; 2,3 ; 15,6 m |
| Versant | à droite de la ligne : 32 m de haut à 45 m, 63 m à 80 m, 155 m à 150 m | à gauche : 18 m à 150 m, puis plat | aucun |
| Eau | à 170 m, à gauche, 3 à 7 m sous la place | tout autour, au ras de la place : 42 % du sol dans 45 m | aucune à 900 m |
| Bâti dans 45, 150 m | 0 % ; 0 % | 0 % ; 0 % | 61 % ; 56 % |
| Ce qui gêne | une route occupe 19 % du sol dans 45 m ; la place actuelle est au pied du versant, pas dessus | la falaise manque : tout serait à modeler | la ville |

- **Mirabeau, recommandé, de loin.** En regardant dans le sens de la ligne, la rivière est à gauche et le versant à droite : c'est déjà la composition de la photo. Il reste à monter le village de 45 à 80 m vers la droite, sur la pente, pour
  retrouver la vue plongeante, puis à y modeler les terrasses et la roche. La gare n'a pas besoin de bouger pour essayer.
- **Mérindol, second choix** : la plus belle eau, mais il faudrait inventer toute la falaise.
- **Manosque, à écarter pour ce village** : ni eau, ni versant, et plus de la moitié du sol est bâti.
- L'étape 2 doit encore choisir le point exact, et regarder d'autres places le long de la ligne, comme le skill le demande.

## L'organisation

*À écrire par l'Architecte (étape 4).*

## Le plan

*À écrire par l'Architecte (étape 4).*

## Les matières

*À mesurer par l'Architecte (étape 4).* La fiche PDF donne cette palette : calcaire blanc `#D5CCB7`, strate beige `#AC9A7E`, vert olivier `#6D7553`, bleu Durance `#638FA2`, bois brun `#755941`.

## Les éléments

OshOEz, le 2026-12-28 : quand la photo et le vrai terrain se contredisent, la photo gagne. Aucune ligne n'est donc écartée à cause du lieu.
`Genre` : une forme de `build/dressing.ts`, existante ou à écrire. « Dans le jeu » : « partiel » suppose Mirabeau. Les tailles viennent de la photo, à l'œil, la porte d'une maison comptée pour 1,75 m ; l'Architecte les remesure.

### Les bâtiments et le relief

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Auberge longue et basse, cinq baies profondes, adossée à la falaise | centre | jour | absent | fort | réutiliser | modèle `auberge`, refait d'après la photo : cinq baies, 17 m | non | à faire |
| 2 | Tour en fruit à plateforme en surplomb, seule sur le ciel | sommet, à droite du centre | jour | absent | fort | réutiliser | pièce 02, environ 12 à 15 m, sur une dalle de pierre au point le plus haut | non | à faire |
| 3 | Deux portes au pied de la tour, une ouverture de plus en haut | tour | jour | absent | moyen | réutiliser | genre `door`, 0,9 × 1,75 m, sans ses marches, sur deux faces ; `pane` étroit en haut à gauche | non | à faire |
| 4 | Trois maisons bâties, longues, porte cintrée, volets verts, toit de lauzes et de tuiles | droite en haut, droite en bas, gauche en bas | jour | absent | fort | réutiliser | modèle `maison`, refait d'après la photo, trois fois, le dos contre la pente | non | à faire |
| 5 | Lucarne à gauche de la porte, fenêtre à volet vert sur le côté droit, pan de tuiles | les trois maisons du n° 4 | jour | absent | moyen | réutiliser | déjà dans le modèle `maison` | non | à faire |
| 6 | Maison creusée dans la falaise, porte et petite fenêtre | en haut à gauche, sous les deux cyprès | jour | absent | moyen | réutiliser | modèle `troglodyte`, une fois, enfoncé jusqu'à la façade | non | à faire |
| 7 | Grappe creusée sur deux étages : arche, portes, volet vert, œil rond ; trois ouvertures dessous | bord gauche, au-dessus de la vallée | jour | absent | fort | réutiliser | modèle `troglodyte`, trois fois, décalés et enfoncés ; les ouvertures en plus avec `door` (n° 3) | oui | à faire |
| 8 | Petite annexe à porte cintrée et toit de tuiles | contre le bout gauche de l'auberge | jour | absent | faible | code | genre `annex` : un bloc de pierre de 1,2 × 2 m, une arche, un `awning` | non | à faire |
| 9 | Escalier en six volées et lacets, du bas de l'oliveraie à la tour | du bas au centre jusqu'au sommet | jour | absent | fort | réutiliser | pièce 04 pour les volées où l'on passe entre deux roches ; les autres avec un genre `stairs` (code) : marches de 0,22 × 0,4 m, 1,75 m de large, 15 à 20 par volée, muret bas d'un côté | oui | à faire |
| 10 | Paliers dallés entre les volées et devant chaque porte | le long du n° 9 | jour | absent | moyen | réutiliser | genre `yard` clair, 2 à 4 m, un par changement de sens | non | à faire |
| 11 | Versant rocheux en gradins, du fleuve au sommet | toute la moitié droite | jour | partiel : le vrai versant, en pente lisse | fort | code | relief modelé : quatre à cinq plateaux de 6 à 12 m de profondeur, séparés par des parois de 4 à 8 m ; le terrain du carreau est déformé dans la zone du village, avec raccord progressif au bord | oui | à faire |
| 12 | Falaise de gros blocs calcaires ronds, fissurés, clairs, taches ocre | entre tous les étages, et toute la droite en haut | jour | absent | fort | code | genre `rock` prévu pour Lyon (n° 33) : blocs de 2 à 6 m imbriqués, dessus gris, creux ocre, posés contre les parois du n° 11 | oui | à faire |
| 13 | Longues assises de roche taillée, horizontales | derrière et au-dessus du toit de l'auberge | jour | absent | moyen | code | `rock` allongés et plats, 3 à 5 × 1 m, bout à bout | non | à faire |
| 14 | Éperon rocheux qui descend en crête vers la vallée | bord gauche, sous la grappe | jour | absent | moyen | code | file de `rock` pointus de 1 à 3 m, en descendant | non | à faire |
| 15 | Fleuve large et bleu, en courbe, éclats de soleil | gauche, du bas au milieu | jour | partiel : la vraie Durance est à 170 m, plus proche, et seulement 3 à 7 m plus bas que la place | fort | réutiliser | l'eau du moteur (matériau `water`), élargie à 60 à 80 m et menée en courbe jusqu'au lointain ; le village monté sur la pente donne la plongée | non | à faire |
| 16 | Plage claire et rives boisées, petite île ou pointe | bords du fleuve | jour | partiel | moyen | réutiliser | bande `yard` de sable de 2 à 4 m au bord de l'eau ; arbres du moteur en rideau continu | non | à faire |

### Les terrasses et les plantes

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 17 | Oliveraie en trois terrasses étagées | avant, au centre | jour | absent | fort | code | trois plateaux du n° 11, de 12 à 18 m de long et 5 à 7 m de profondeur, décalés d'environ 1 m de haut, sol de terre sèche et d'herbe rase | non | à faire |
| 18 | Murets de pierre sèche à chaperon plat, qui tiennent ces terrasses, angles droits | bords du n° 17 | jour | absent | fort | réutiliser | genre `wall`, 0,8 à 1,2 m, une file de pierres plates dessus | non | à faire |
| 19 | Hauts murs de soutènement sous l'auberge et les deux maisons de droite | centre et droite | jour | absent | fort | réutiliser | `wall` de 1,5 à 2,5 m, en suivant le bord du plateau ; celui de la maison du haut est arrondi au bout | non | à faire |
| 20 | Oliviers gris-vert, tronc noueux : une quinzaine dans les terrasses, une vingtaine ailleurs | partout | jour | absent | fort | réutiliser | genre `olive`, 2 à 4 m, 35 environ ; en rangs lâches dans le n° 17, isolés ailleurs | non | à faire |
| 21 | Deux oliviers sur le toit de la maison basse de droite | droite | jour | absent | faible | réutiliser | `olive` plantés sur le plateau, juste derrière le toit | non | à faire |
| 22 | Cyprès : deux en haut à gauche, un contre la maison du haut, un au centre gauche, deux en bas à droite, deux vers la grappe | dispersés | jour | absent | fort | réutiliser | genre `cypress`, huit, de 3 à 7 m | non | à faire |
| 23 | Pins et chênes verts en ligne sur la crête, plus gros à droite | sommet, de la tour au bord droit | jour | partiel : les vrais arbres du versant | moyen | réutiliser | arbres du moteur, 2 à 5 m, une douzaine, en groupes inégaux | non | à faire |
| 24 | Arbustes vert-jaune, dont un petit arbre rond doré | pied de la falaise, au centre ; bord droit | jour | absent | moyen | réutiliser | genre `bush`, 0,8 à 2 m, une teinte dorée à ajouter ; le rond avec la forme `olive`, même teinte | non | à faire |
| 25 | Garrigue : touffes de lavande et de thym, mauves et grises, au bord des marches et sur les replats | partout, surtout à droite | jour | absent | moyen | réutiliser | genre `bed` par petits lits de 1 à 2 m, `bush` gris entre eux | non | à faire |
| 26 | Grande touffe d'herbe rose et blanche | droite, au pied de la maison basse | jour | absent | faible | réutiliser | une touffe `wheatField` teintée, 0,8 m | non | à faire |
| 27 | Broussailles du premier plan, mêlées d'oliviers bas | tout le bord avant | jour | absent | moyen | réutiliser | `bush` et `olive` de 1 à 2 m, en groupes irréguliers | non | à faire |
| 28 | Terrasse de terre battue devant l'auberge, qui file à gauche jusqu'à la grappe | centre | jour | absent | fort | réutiliser | genre `yard`, 18 à 22 m de long, 2,5 à 3 m de large, élargi à gauche | non | à faire |
| 29 | Sentiers de terre devant les maisons, jusqu'aux escaliers | droite et gauche | jour | absent | moyen | réutiliser | genre `path`, 1 à 1,5 m | non | à faire |
| 30 | Pierres tombées, éclats | pied des falaises et des murets | jour | absent | faible | réutiliser | genre `rubble` | non | à faire |
| 31 | Plaine cultivée : champs verts et blonds, haies | gauche, au-delà du fleuve | jour | partiel : la vraie vallée | moyen | réutiliser | champs et haies du carreau ; compléter avec `wheatField` et les haies d'arbres là où il en manque | non | à faire |
| 32 | Hameaux à toits rouges | gauche, dans la plaine | jour | partiel : le vrai bâti | faible | réutiliser | les maisons du moteur ; en grouper huit à dix de l'autre côté de l'eau si aucune ne se voit | non | à faire |
| 33 | Colline à barre rocheuse claire, de l'autre côté du fleuve | gauche | jour | partiel : le vrai relief en face, à comparer | moyen | code | si le vrai relief ne suffit pas : une colline boisée de 60 à 100 m, une bande de `rock` clairs sous sa crête | non | à faire |
| 34 | Trois ou quatre rangs de montagnes bleues | horizon | jour | partiel : le lointain du moteur | moyen | réutiliser | le lointain et le voile du ciel, en place ; vérifier depuis la vue du plan | non | à faire |
| 35 | Ciel bleu franc, petits nuages fins | haut | jour | présent selon l'heure et le temps réels | faible | réutiliser | le ciel du moteur | non | à faire |
| 36 | Branches d'olivier floues en très gros plan, olives vertes | coins avant gauche et droit | jour et nuit | absent | faible | écarté | effet de l'appareil photo, collé à l'objectif ; les oliviers bas du n° 27 en tiennent lieu | non | écarté |
| 37 | Petites formes claires peu lisibles : près de la tour, au bord du fleuve | sommet ; gauche | jour | absent | faible | réutiliser | genre `menhir`, 0,8 m, près de la tour ; une barque de 3 m en `block` sur l'eau | non | à faire |

### De nuit

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 38 | Cinq baies de l'auberge ouvertes et dorées, tables à l'intérieur | auberge | nuit | absent | fort | code | les portes de la pièce sont pleines : `lit` au fond de chaque baie (z 1,2), deux ou trois tables en `block` devant, une lampe pour deux baies | oui | à faire |
| 39 | Fenêtres de l'étage et petites lucarnes allumées ; celle du côté droit reste sombre | auberge | nuit | absent | fort | réutiliser | genre `pane` | non | à faire |
| 40 | Lumière des baies sur la terrasse | devant l'auberge | nuit | absent | fort | réutiliser | genre `spill`, une nappe de 1,5 à 2 m par baie | non | à faire |
| 41 | Escalier éclairé marche par marche, du bas au sommet : la ligne la plus forte de l'image | les six volées | nuit | absent | fort | code | lumière cuite sur les marches du genre `stairs` (n° 9), une `lamp` toutes les trois ou quatre marches ; `bulbs` dans les trois niches de la pièce 04 | non | à faire |
| 42 | Ouvertures de la tour allumées en haut et au pied, dessous de la plateforme doré | tour | nuit | absent | fort | réutiliser | deux lampes au pied, une dans la porte du haut (y 14, z −0,3), une sous la plateforme (y 12, z 2,5) ; `lit` dans les ouvertures | non | à faire |
| 43 | Mur et dalle sous la tour, largement éclairés | sommet | nuit | absent | moyen | réutiliser | trois `lamp` contre le muret, `spill` | non | à faire |
| 44 | Fenêtres de face et de côté allumées, porte éclairée d'en haut | les trois maisons | nuit | absent | fort | réutiliser | `pane` sur le volet, une ampoule `bulbs` dans l'arc de la porte, une lampe | non | à faire |
| 45 | Ouvertures des maisons creusées, dorées | grappe de gauche et maison du haut | nuit | absent | moyen | réutiliser | `lit` et `pane`, une lampe par étage ; une porte et le volet vert restent sombres | non | à faire |
| 46 | Appliques et ampoules nues sur la roche, une dizaine, allumées aussi de jour | falaise au-dessus et à droite de l'auberge | jour et nuit | absent | moyen | réutiliser | `bulbs` à 1,5 ou 2 m du sol, contre les `rock` | non | à faire |
| 47 | Lampes basses au pied des oliviers et le long des murets | oliveraie | nuit | absent | fort | réutiliser | genre `lamp`, une vingtaine | non | à faire |
| 48 | Lampes au pied des murs de soutènement, des arbres et des buissons de droite | droite et gauche | nuit | absent | moyen | réutiliser | `lamp`, une dizaine, plus rares vers les bords | non | à faire |
| 49 | Niches de l'escalier qui s'allument de proche en proche jusqu'à la plateforme (fiche PDF) | tout l'escalier | nuit | absent | moyen | plus tard | version simple maintenant : allumées ensemble. Ensuite, le décalage par lanterne prévu pour Lyon (n° 49) | non | à faire |
| 50 | Lumières des hameaux et de la ville au loin | vallée | nuit | partiel : les vraies fenêtres | faible | réutiliser | matériau `building`, en place | non | à faire |
| 51 | Reflet de la lune sur le fleuve | gauche | nuit | partiel : à vérifier dans le matériau `water` | moyen | réutiliser | l'eau du n° 15, avec le reflet de nuit du moteur | non | à faire |
| 52 | Pleine lune et ciel bleu nuit | en haut à gauche | nuit | absent : ciel violet | moyen | écarté | OshOEz, le 2026-12-28 : le ciel de nuit du jeu reste tel quel, commun à toute la ligne | non | écarté |
| 53 | Feuillage qui bouge au vent (fiche PDF) | oliviers | jour et nuit | présent pour les arbres du jeu | faible | réutiliser | vérifier que le genre `olive` suit le même vent | non | à faire |

## Les places

Aucune place n'est écrite : elles se mesurent aux étapes 2 et 4. Ce que la photo impose :

- quatre niveaux : oliveraie en bas, auberge au milieu, maison du haut et maison creusée au-dessus, tour au sommet ;
- l'auberge est le long volume horizontal du centre, vue de trois quarts, sa façade tournée vers l'avant gauche ;
- l'escalier longe son bout droit et relie tous les niveaux ;
- la tour est seule sur le ciel, à droite de l'axe de l'auberge ;
- le fleuve n'occupe que la gauche, loin en contrebas, et rien ne le cache.

```json
{}
```

## Ce qui jure, sans être un manque

| | Constat, avant le placement | Correction |
|---|---|---|
| Relief | Le moteur pose une pièce sur le sol du carreau ; ici, tout tient à des plateaux qui n'existent pas | Le n° 11 passe avant toute place ; les plateaux se tirent du plan de l'Architecte |
| Taille | Le village s'étage sur 40 m de haut au moins et dépasse le cercle de 17 m | La photo a le droit de dépasser ; mesurer le budget avec le relief et les rochers |
| Pierre | Meshy rend la tour, l'escalier et le toit de l'auberge plus gris que les maisons | Teinter l'ensemble vers `#D5CCB7` dans la fiche de style |
| Budget | L'auberge, la tour, trois maisons, quatre troglodytes, trois escaliers : environ 35 000 triangles, sans les rochers ni les ombres | Garder un seul côté des maisons enfoncées, si besoin |

## Plus tard, par Meshy

| N° | Élément | Image à fournir ou à générer | Crédits estimés | Autres villages qui s'en serviraient |
|---|---|---|---|---|
| 12 | Gros bloc calcaire | un bloc seul | 30 | Lyon, et les villages de falaise |

## Ce qui n'est pas vérifié

- Le nom de l'eau à 170 m de Mirabeau : les carreaux ne disent que « eau ». La Durance est nommée aux km 276,5 et 283,5.
- La vue depuis Mirabeau, la vraie pente à l'endroit du village, les ombres et le budget : rien n'a été regardé dans le moteur.
- Les nombres d'arbres et les tailles en mètres sont lus à l'œil.
- Les modèles n'ont été vus que dans `facades.mjs`, pas dans le jeu.

## Les tours

| Tour | Manques d'effet fort | Faits | Triangles et appels de dessin |
|---|---|---|---|
| Aucun : inventaire et bâtiments du 2026-12-28, auberge et maison refaites le même jour | | | |
