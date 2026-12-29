# La Boucle des Tuiles (09-doubs) : fiche d'habillage

Ce que montre la photo, ce que montre le jeu, et le sort de chaque écart. Tenue par le skill `creer-village`. Étapes 1 et 3 faites le 2026-12-29, photo mesurée le même jour ; rien n'est posé dans le jeu. Sauf mention contraire, les sorts sont des choix de l'agent.

- **Ligne et lieu** : aucune ligne construite. L'agent propose l'éperon de **Laissey**, dans une boucle du Doubs, à environ 15 km au nord-est de Besançon (section « Le lieu »)
- **Bâtiments** (pièce, modèle, crédits) : auberge et pont refaits d'après la photo, tour et maison d'après les pièces ; maison haute et terrasse en surplomb d'après deux images nouvelles ; `village-doubs-{auberge,tour,maison,pont,maison-haute,terrasse}.glb`, vus sur leurs quatre côtés. **196 crédits dépensés**
- **Reste à faire avant la pose** : l'étape 4 (organisation, relief, places), par un Architecte neuf. Aucune 3D ne manque
- **Dernière comparaison** : aucune

## Les pièces

| Pièce | Sort | Pourquoi | Crédits |
|---|---|---|---|
| Auberge | refaite depuis la photo | coupée au bord droit | 4 + 30 |
| Tour | servie telle quelle | pied tranché bien à plat : elle se pose au sol | 30 |
| Maison | servie telle quelle | entière, et proche de la maison du premier plan | 30 |
| Pont | refait depuis la photo | sur la pièce, la chaussée est fermée aux deux bouts | 4 + 30 |
| Maison haute du hameau | image nouvelle | la photo montre une seconde sorte de maison, à deux étages | 4 + 30 |
| Terrasse crénelée en surplomb, sur son arc | image nouvelle | absente des pièces, et c'est elle qui fait la silhouette de droite | 4 + 30 |
| **Total** | | | **196** |

### Les modèles

| Modèle | Largeur × hauteur × profondeur | Triangles | Poids | Porte |
|---|---|---|---|---|
| `village-doubs-auberge.glb` | 16,19 × 10,00 × 10,26 m | 7 992 | 991 Ko | trois portes en arc sur +Z : x −4,8, −0,2 et 3,7 |
| `village-doubs-tour.glb` | 4,69 × 18,00 × 4,68 m | 4 996 | 735 Ko | sur +Z, 1,6 à 1,7 m ; galerie ouverte vers y 13 |
| `village-doubs-maison.glb` | 6,61 × 6,10 × 6,92 m | 3 000 | 752 Ko | sur +Z, sous la gouttière, 1,9 m environ |
| `village-doubs-pont.glb` | 11,51 × 5,00 × 4,10 m | 2 998 | 697 Ko | aucune ; arc de 7,4 m d'ouverture |
| `village-doubs-maison-haute.glb` | 10,61 × 8,50 × 8,31 m | 3 000 | 783 Ko | sur +Z, à gauche (x −2,8), 1,15 m environ |
| `village-doubs-terrasse.glb` | 10,19 × 5,00 × 6,12 m | 3 000 | 662 Ko | aucune ; sol à y 4,2 environ, ouvert vers −X, consoles vers +X |

**Le replat de la tour, où l'abeille se pose** : cette tour n'a pas de replat en saillie, ni sur la photo ni sur le modèle. Son seul sol plat en hauteur est celui de la galerie, à y 12,6, sous le toit, dans un carré de 2,8 m de côté, ouvert par les arcs des quatre faces. Se poser là, ou sur la terrasse crénelée au pied de la tour, reste à choisir (OshOEz).

Aucun trou vu. Ce qui s'écarte encore de la photo :

| Modèle | Écart | Effet |
|---|---|---|
| Maison | tuiles vernissées en grandes taches ; la photo a un damier de petites tuiles | moyen |
| Maison | 25 à 35 % moins haute que celle de la photo, pour la même largeur | moyen |
| Maison haute | porte de 1,15 m, plus basse que la règle de 1,6 m : l'agrandir ferait une maison de 12 m ; à cacher par une marche ou un arbre, comme sur la photo | moyen |
| Maison haute | plus longue que celle de la photo (10,6 m contre 6 à 7) ; damier en taches | faible |
| Terrasse | pierre plus brune que la photo ; à éclaircir à la pose avec `tint`. Un jour qui traversait le parapet a été bouché | faible |
| Pont | chaussée plate ; sur la photo elle monte vers la cour | moyen |
| Auberge | toit un peu plus rouge et plus vif que la photo (128-69-34 contre 147-100-69) ; laissé, les couleurs du damier sont justes | faible |

## Le lieu

Ce que la photo exige : un éperon entre un grand méandre à droite et un bras d'eau à gauche ; des falaises calcaires sur l'autre rive ; des vignes en pente ; des collines boisées partout. Mesuré sur les altitudes, l'eau et les bâtiments de l'IGN :

| | **Laissey, boucle du Doubs** | Mailly-le-Château, près d'Auxerre | Citadelle de Besançon |
|---|---|---|---|
| Point (Lambert-93) | (942 650 ; 6 693 820), soit 6,2121 E ; 47,3003 N | (747 700 ; 6 721 800) | dans la boucle de la ville |
| Rivière | 254 m d'altitude, 42 m plus bas, à 264 m ; elle passe devant puis à droite, et s'éloigne | boucle de l'Yonne | boucle du Doubs |
| Autre rive | paroi jusqu'à 460 m environ, à 700 à 900 m, à droite | falaise | — |
| Bâtiments | le plus proche à 387 m | un vrai village sur la place | entièrement bâtie |

- **Laissey, recommandé** (choix de l'agent) : regard vers 235° depuis le nord-est. C'est la composition de la photo : l'eau à droite, la paroi derrière elle, les bois à gauche.
- **Manque** : la butte de roche elle-même, car le vrai éperon est une pente d'herbe de 25 à 35 % ; le petit bras d'eau sous le pont ; les vignes. Tout cela est à modeler.
- L'étape 2 doit encore choisir le point exact, quand la ligne aura un tracé.

## L'organisation

Lu sur la photo, à compléter par l'Architecte. L'auberge, large, ferme une **cour de gravier** au sommet de l'éperon. La tour est au coin droit de la cour, et la terrasse crénelée part d'elle au-dessus du vide. À gauche, un chemin descend de la cour au pont, qui franchit le bras d'eau jusqu'à la maison du
premier plan et son jardin rond. Derrière, à gauche, quatre maisons du hameau se perdent dans les arbres. Un seul motif relie tout : les tuiles vernissées rouges, jaunes et vertes.

**Caché** : le pied des maisons du hameau, le bout gauche du pont, l'arrière de tout, le pied droit de l'arc de la terrasse. Un morceau de toit dépasse aussi entre deux arbres du hameau.

## Le plan

- **Relevé** : `docs/villages/releves/09-doubs.json` ; depuis `explorations/e6-atelier` : `node plan.mjs ../../docs/villages/releves/09-doubs.json ../../fabrique/bruts/plans/09-doubs`
- **Erreur** : 5,8 px sur les repères, 17,2 px en médiane sur les contrôles. **C'est la moins sûre des trois photos** : le pied gauche du pont est à 58 px, le faîtage d'une maison du hameau à 41, le pied droit de la maison du premier plan à 39
- **Cadrage de la photo** (`--place`) : `3.6,57.8,15.8,3.6,16.9`, champ 41,8°
- **Horizon** : lu au bord haut de l'image, retrouvé à 88 px. Le grand méandre au loin sort donc du plan : sur la photo il monte plus haut que l'horizon calculé
- **Niveau 0** : la cour. **L'eau est supposée à −10 m**, d'après la taille du pont ; la vraie rivière de Laissey est 42 m plus bas
- Les hauteurs (`up`) sont calculées en gardant à chaque modèle sa taille en mètres, puis reprises à la main pour le pont, la maison du premier plan et le hameau ; l'erreur sur elles n'est pas mesurée

| Bâtiment | Place [droite ; devant] | Sol (`up`) | Angle | Taille du modèle | Taille sur la photo | Hauteur du plan |
|---|---|---|---|---|---|---|
| auberge | [−4,8 ; −14,1] | 0 | 32° | 16,2 × 10 × 10,3 | 18,1 × 10,8 × 11,8 | 11,1 |
| tour | [10,5 ; −3,8] | 0 | 42° | 4,7 × 18 × 4,7 | 4,3 × 16,8 × 4,2 | 16,5 |
| pont | [−16,2 ; 7] | −10 | 47° | 11,5 × 5 × 4,1 | 9,9 × 6,4 × 4,2 | 5,2 |
| maison du premier plan (`maison`) | [−24,3 ; 12,6] | −7 | 58° | 6,6 × 6,1 × 6,9 | 6,6 × 8,2 × 6,7 | 6,7 |
| hameau, milieu (`maison`) | [−33,8 ; −25,5] | −2,1 | 71° | 6,6 × 6,1 × 6,9 | 5,8 × 7,3 × 6,3 | 6 |
| hameau, droite (`maison`) | [−20,1 ; −17,7] | −1,3 | 87° | 6,6 × 6,1 × 6,9 | 6,5 × 6,1 × 6,6 | 6 |
| hameau, bas (`maison`) | [−41,1 ; −18,1] | −6 | 64° | 6,6 × 6,1 × 6,9 | 5,6 × 5,8 × 6,4 | 5,5 |
| maison haute (`maison-haute`) | vers [−46 ; −34] | −0,3, supposé | à donner | 10,6 × 8,5 × 8,3 | — | à donner |
| terrasse (`terrasse`) | de [7,3 ; 1,6] à [15,5 ; 6,5] puis [21,7 ; −0,4] | 0 pour son sol, donc −4,2 | à donner | 10,2 × 5 × 6,1 | 9,6 m en façade, 9,3 m de côté | à donner |

**Ce qui ne passe pas**, pour l'Architecte :

| Constat | Arrangement proposé |
|---|---|
| Les bâtiments vont à 48 m du centre, à cause du hameau ; à 27 m sans lui | Pas de `shrink`. Rapprocher le hameau le long de ses lignes de vue |
| La maison du premier plan et le pont se traversent de 0,4 m | Reculer la maison de 1 m vers la gauche |
| La maison de la photo est plus haute que le modèle | La mettre à 7 à 7,5 m : porte de 2,2 m environ, encore juste |
| La chaussée du pont monte sur la photo | Pencher le pont de 3 à 5°, ou faire monter le chemin juste après |

## Les matières

Relevées sur la photo de jour par `plan.mjs`.

| Surface | Moyenne, sombre, claire | De quoi elle est faite | Ce que le modèle montre d'autre |
|---|---|---|---|
| Toit de l'auberge | `#885243`, `#39232b`, `#f4c965` | tuiles vernissées en écaille, damier rouge sombre, jaune et vert noir | proche, plus vif |
| Mur de l'auberge, soleil et ombre | `#c6a074` et `#8d6f50` | moellons dorés, encadrements lisses | un peu plus clair |
| Tour, soleil et ombre | `#e3ba86` et `#9b7346` | pierre de taille dorée, assises fines | proche |
| Maison, façade | `#e0c29d`, `#966a3a`, `#f6e8ce` | moellons clairs, chaînes d'angle | un peu plus blanche |
| Gravier de la cour | `#e0cbb8`, `#958881`, `#f0e1ce` | gravier clair, usé au milieu | — |
| Falaise de l'éperon | `#95846e`, `#2f291c`, `#ebdfd0` | calcaire gris et ocre, en piliers verticaux | — |
| Falaise de l'autre rive | `#747473`, `#253531`, `#a19d9d` | longue barre claire, bleuie par la distance | — |
| Rivière | `#6e8da8`, `#5f7f98`, `#809fb8` | eau lisse bleu-gris, reflets sombres des bois | — |
| Feuillage et vigne | `#4a4c0d` et `#575315` | vert jaune au soleil | — |

## Les éléments

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Auberge à trois portes en arc, grand toit vernissé, deux épis de faîtage | centre | jour | absent | fort | réutiliser | modèle `auberge` | non | à faire |
| 2 | Tour carrée à galerie et toit vernissé | centre droit | jour | absent | fort | réutiliser | modèle `tour` | non | à faire |
| 3 | Maison du premier plan, porte de bois, deux marches | gauche, en bas | jour | absent | fort | réutiliser | modèle `maison`, 7 à 7,5 m ; genre `step` | non | à faire |
| 4 | Hameau : trois maisons basses et une maison haute, un bout de toit entre deux arbres | haut gauche | jour | absent | fort | réutiliser | modèles `maison` trois fois et `maison-haute` | non | à faire |
| 5 | Terrasse crénelée en surplomb, portée par un arc, au-dessus de la rivière | droite de la tour | jour | absent | fort | réutiliser | modèle `terrasse` | non | à faire |
| 6 | Pont de pierre à une arche | gauche | jour | absent | fort | réutiliser | modèle `pont` | non | à faire |
| 7 | Éperon rocheux : sommet plat, flancs raides | centre | jour | absent | fort | code | relief modelé : plateau de 36 × 20 m, 10 m au-dessus de l'eau, flancs à 60° | oui | à faire |
| 8 | Cour de gravier clair | devant l'auberge | jour | absent | fort | réutiliser | genre `yard`, contour du relevé | non | à faire |
| 9 | Parapets de pierre à créneaux, bas | bord avant et arrière de la cour | jour | absent | fort | réutiliser | genre `parapet`, 1 m | non | à faire |
| 10 | Murs courbes de soutènement, à gauche de la cour et au-dessus du bras d'eau | gauche et centre | jour | absent | fort | réutiliser | genre `wall`, 1,8 à 2,2 m, ligne arrondie | non | à faire |
| 11 | Chemin de gravier en pente, du pont à la cour, deux bornes de pierre à l'entrée | gauche du centre | jour | absent | fort | réutiliser | genre `path`, 3,5 m ; `pillar` deux fois | non | à faire |
| 12 | Jardin rond de la maison : muret courbe, deux massifs de fleurs roses | bas gauche | jour | absent | moyen | réutiliser | `wall` de 1,2 m et `bed` rose | non | à faire |
| 13 | Falaises en piliers gris et ocre, touffes entre elles, éboulis au bord de l'eau | flanc de l'éperon, surtout à droite | jour | absent | fort | réutiliser | genre `rock`, 3 à 8 m, plus hauts que larges ; `rubble` en bas | oui | à faire |
| 14 | Bras d'eau sombre sous le pont | bas, au centre | jour | absent : à Laissey il n'existe pas | fort | code | entaille du relief, 5 à 12 m de large, matériau `water` | non | à faire |
| 15 | Grand méandre, large et lisse | droite, puis fond au centre | jour | partiel : le vrai Doubs, plus bas et plus loin | fort | réutiliser | la vraie rivière ; la rapprocher ne se décidera qu'à l'étape du lieu | oui | à faire |
| 16 | Arbres ronds : deux dans la cour, une dizaine dans le hameau, rideau au bord de l'eau | partout | jour | partiel : les vrais bois | fort | réutiliser | arbre `broadleaf` du moteur, 5 à 11 m | non | à faire |
| 17 | Deux cyprès sur le flanc, un troisième dans la vigne d'en face | centre, et droite | jour | absent | moyen | réutiliser | genre `cypress`, 8, 5 et 5 m | non | à faire |
| 18 | Vigne en rangs dans la pente, sous l'éperon, avec son chemin | bas droit | jour | absent | fort | réutiliser | rangs de vigne du moteur, sens du relevé, `path` de 1,5 m | non | à faire |
| 19 | Vignes en terrasses sur l'autre rive, murets, chemin blanc | droite | jour | absent | fort | réutiliser | les mêmes rangs, quatre parcelles, `wall` entre elles | oui | à faire |
| 20 | Longue barre de falaise claire sur l'autre rive, une seconde plus loin | haut, droite et centre | jour | partiel : le vrai relief | fort | réutiliser | la vraie paroi de Laissey ; `rock` en file si elle se lit mal | oui | à faire |
| 21 | Collines boisées à perte de vue, prés clairs, route qui longe l'eau | fond | jour | partiel : le vrai relief | moyen | réutiliser | le lointain du moteur | non | à faire |
| 22 | Buissons et arbustes accrochés aux flancs | éperon | jour | absent | moyen | réutiliser | `bush` et `shrub`, une trentaine | non | à faire |
| 23 | Feuilles de vigne floues au premier plan ; muret dessous | bas gauche | jour et nuit | absent | faible | écarté | effet de l'appareil photo ; garder le muret, en `wall` | non | écarté |
| 24 | Appliques entre les trois portes, portes éclairées de rouge, fenêtres allumées | auberge | nuit | absent | fort | réutiliser | `sconces`, quatre ; `pane` (y 4,3) ; `spill` sur la cour | non | à faire |
| 25 | Galerie de la tour en feu, pied et porte éclairés | tour | nuit | absent | fort | réutiliser | `lit` dans la galerie (y 13), deux lampes au pied | non | à faire |
| 26 | Dessous de l'arche du pont doré, reflet dans l'eau noire | pont | nuit | absent | fort | code | lampe sous la voûte, lumière cuite sur la pierre | non | à faire |
| 27 | Dessous de la terrasse et roche dorés | droite | nuit | absent | fort | code | comme le n° 26, avec le n° 5 | non | à faire |
| 28 | Fenêtres et portes des maisons, appliques de la maison du premier plan | gauche | nuit | absent | fort | réutiliser | `pane`, `sconces` | non | à faire |
| 29 | Lampes au bord du grand méandre, une douzaine, avec leur long reflet | fond et droite | nuit | absent | fort | réutiliser | `bulbs` tous les 30 à 50 m le long de la rive | non | à faire |
| 30 | Lampes du chemin de la cour, des vignes et de la route lointaine | partout | nuit | absent | moyen | réutiliser | genre `lamp` près du village, `bulbs` au loin | non | à faire |
| 31 | Reflet de la lune dans le méandre | droite | nuit | partiel : à vérifier dans le matériau `water` | moyen | réutiliser | le reflet de nuit du moteur | non | à faire |

## Les places

À écrire par l'Architecte, avec le relief. Les places mesurables sont déjà dans le plan calculé depuis le relevé.

## Plus tard, par Meshy

| N° | Élément | Image à fournir ou à générer | Crédits estimés | Autres villages qui s'en serviraient |
|---|---|---|---|---|
| 13 | Pilier de falaise calcaire | un bloc seul | 34 | Calanque, Durance |

## Les tours

| Tour | Manques d'effet fort | Faits | Triangles et appels de dessin |
|---|---|---|---|
| — | rien n'est posé | — | 33 986 triangles prévus |
