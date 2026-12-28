# Le Moulin des Lavandes (06-valensole) : fiche d'habillage

Ce que montre la photo, ce que montre le jeu, et le sort de chaque écart. Tenue par le skill `creer-village`.

- **Ligne et lieu** : arrivée de Lyon–Valensole, (939 378 ; 6 308 808) en Lambert-93
- **Bâtiments** (pièce, modèle, crédits) : auberge, moulin et ses ailes, maison (deux fois), séchoir ; 4 × 30 crédits, et 20 pour un essai écarté
- **Dernière comparaison** : 2026-12-28, tour 2, par le comparateur, sur les vues « photo », « cour » et « arrière » de 22 h, produites par `node outils/capture.mjs --page village --style valensole`

## L'organisation

**Ce que la photo montre**

- La cour de terre claire, vide au centre, commande tout. L'auberge la ferme au fond à gauche et la regarde ; les quatre autres bâtiments en occupent les coins.
- L'arrivée se fait par l'avant droit : le chemin longe la haie en diagonale, passe devant le portail et entre dans la cour entre le portail et le séchoir.
- La tour du moulin domine, derrière l'angle droit de l'auberge. Rien d'autre ne dépasse l'horizon.
- Le muret en arc ferme l'avant, de l'olivier de gauche à la barrière ; la barrière relie le muret au portail. L'arc ne remonte pas autour du cabanon.
- Un chemin passe entre le muret et les champs ; un autre, derrière le muret, passe devant le cabanon et sort à gauche en lacet vers les amandiers.
- Un mur de terrasse relie le moulin à la maison de droite ; l'escalier du moulin descend de cette terrasse. Le massif étagé remplit l'espace entre auberge, terrasse, maison et séchoir.
- Les champs de devant sont des bandes obliques, blé et lavande alternés, dont les rangs suivent les bords : de l'arrière droit vers l'avant gauche.
- L'auberge cache le pied gauche du moulin, le toit du séchoir cache le passage vers la maison de droite, le cabanon cache le bord gauche de la cour.

**Ce qui est supposé** : ce passage derrière le séchoir, la suite du chemin de gauche sous les oliviers, l'arrière des massifs, le pied du conifère. La lavande en gros plan (n° 39) est contre l'appareil : sans place au sol.

## Le plan

- **Relevé** : `docs/villages/releves/06-valensole.json`. Depuis `explorations/e6-atelier` :
  `node plan.mjs ../../docs/villages/releves/06-valensole.json ../../fabrique/bruts/plans/06-valensole`
- **Erreur** : repères 5,2 px ; contrôles 23,1 px, donc au-dessus du seuil de 20. L'écart vient du seul moyeu des ailes (50,8 px) ; les autres contrôles sont à 20,5 px au plus.
- **Cadrage de la photo** (`--place`) : `-4,45.2,7.3,-5.1,7.4`
- **Horizon** : lu à 230 px, retrouvé à 285. Les lignes des murs disent une caméra plus basse que le paysage. Selon l'horizon choisi (200, 285 ou aucun), le séchoir et le cabanon bougent
  de 0,7 à 2,7 m vers l'avant ou l'arrière, le moulin d'autant dans l'autre sens ; les angles, de 1° ; les places de gauche à droite, de 1,2 m au plus.

| Bâtiment | Place [droite, devant] | Angle | Taille du modèle | Taille sur la photo | Hauteur à donner | Écart retenu, et pourquoi |
|---|---|---|---|---|---|---|
| Auberge | [−5,8 ; −6,6] | −27° | 13,1 × 4,2 × 10,2 | 19,1 × 5,2 × 13,9 | 5,6 | la porte de la photo est 20 px à droite du milieu ; celle du modèle est au milieu |
| Moulin | [8 ; −13,9], pied à 1,5 m | 1° | 7 × 14,7 × 5,6 | 7 × 14,7 × 5,5 | 14,5 | angle lu sur la plateforme ; le moyeu de la photo est à 2,3 m à gauche de l'axe, celui du modèle presque sur l'axe |
| Cabanon à porte bleue | [−14,3 ; 11,4] | −16° | 5 × 3,6 × 4,8 | 3,7 × 2,8 × 3,2 | 2,7 | la photo montre à la fois ses deux murs de côté, ce qu'aucune boîte ne permet ; la ligne des pieds désigne l'angle droit comme le plus proche, le bord gauche du toit n'est donc pas un repère |
| Maison de droite | [14,3 ; −9,4] | 36° | 5 × 3,6 × 4,8 | 5,5 × 4,6 × 5,8 | 4,3 | son pignon à porte regarde vers la droite, son long mur à volets vers la cour |
| Séchoir | [8,5 ; 13,9] | 19° | 6 × 3,5 × 4,4 | 6,6 × 2,5 × 3,6 | 3 | son pignon ouvert est à gauche ; celui du modèle est à droite |

Tailles : largeur × hauteur × profondeur, en mètres. Le mètre du plan vient de la moyenne des cinq modèles : seuls les rapports entre bâtiments sont mesurés.

**Ce qui ne passe pas**

| Constat | Arrangement proposé |
|---|---|
| Les angles des bâtiments vont à 20,6 m du centre ; la limite est 17 | Tout réduire ensemble, sol et hauteurs compris : retirer [−0,2 ; 0,2] puis multiplier par 0,83. L'image ne change pas si le cadrage devient `-3.2,37.5,6.1,-5.1,7.4`. Hauteurs : auberge 4,7 ; moulin 12,1 ; cabanon 2,3 ; maison 3,6 ; séchoir 2,5 |
| Portes, avant puis après cette réduction : auberge 1,96 et 1,63 m ; cabanon 1,43 et 1,19 ; maison de droite 2,3 et 1,92 | Le cabanon seul reste trop petit : lui donner 3 m de haut, soit une porte de 1,6 m, et rapprocher son centre de la cour de 0,5 m environ (à recalculer). Il paraîtra 30 % plus grand que sur la photo |
| `decor.json` ne porte aucune hauteur : les modèles y sont tous à leur taille d'origine | Ajouter `height` aux pièces ; sans elle, l'auberge reste trop petite devant le cabanon |
| Le moulin est sur une terrasse de 1,4 m ; le terrain du jeu est presque plat | Le poser au sol et lui donner 16 m, soit 13,3 après réduction : sa pointe reste où la photo la montre. Porte et escalier à 1,5 m de haut |
| Le portail mesure 0,8 × 0,5 m, la barrière 0,6 m, le muret 0,5 m : petits devant une abeille de 1 m | Garder leur place ; portail de 1,6 m de large et 0,9 m de haut au plus, muret à 0,6 m |
| Au-delà de 45 m : tous les amandiers de droite, la suite de ceux de gauche, le conifère, le blé F3, le bout de F1 | Après réduction, F1 tient presque. Poser les amandiers sur le cercle de 44 m, dans la direction où le cadrage les montre, plus petits vers le fond |
| À gauche, au-delà de 18 m environ, le jeu a un vrai champ de lavande ; à droite, de vrais rangs (vu sur une capture du 2026-12-28) | L3 est remplacé par ce vrai champ. F1 et F2 ne se posent que s'ils évitent les vrais rangs : à calculer |
| Moulin et maison de droite : 2,3 m entre les deux ; aucun bâtiment n'en touche un autre | Rien à changer |
| Les angles et les places du document de conception (section 5) diffèrent | Ce document laisse le constructeur ajuster à l'image : aucune décision à rouvrir, sauf la limite de 17 m, gardée ici |

### Les écarts avec le jeu

`decor.json`, lu après les mesures. « Recalée » : la place du plan après la réduction proposée, celle que le constructeur peut poser.

| Élément | Dans le jeu | D'après le plan | Recalée | Ce qui change |
|---|---|---|---|---|
| Auberge | [−4,5 ; −7], −15°, haute de 4,2 | [−5,8 ; −6,6], −27°, 5,6 | [−4,7 ; −5,7], 4,7 | 1,3 m vers l'avant ; tourner de 12° de plus vers la gauche ; 12 % plus grande |
| Moulin | [7,6 ; −9], 0°, 14,7 | [8 ; −13,9], 1°, 14,5 | [6,8 ; −11,8], 12,1 | 2,9 m vers l'arrière ; angle bon ; plus bas de 9 à 17 % selon la terrasse |
| Cabanon | [−11 ; 5,2], 25°, 3,6 | [−14,3 ; 11,4], −16°, 2,7 | [−11,8 ; 9,3], 2,3 à 3 | 4,2 m vers l'avant ; 41° d'écart : il se tourne du mauvais côté ; trop grand |
| Maison de droite | [13,1 ; −2], −25°, 3,6 | [14,3 ; −9,4], 36°, 4,3 | [12,1 ; −8], 3,6 | 6,1 m vers l'arrière ; 61° d'écart : son pignon à porte se tourne du mauvais côté |
| Séchoir | [10,2 ; 7,6], 5°, 3,5 | [8,5 ; 13,9], 19°, 3 | [7,3 ; 11,4], 2,5 | 4,8 m vers l'avant gauche ; 14° de plus ; trop haut de 40 % |
| Muret en arc | de [−15,9 ; 4,2] à [1,2 ; 12,6], 21,6 m | de [−21,1 ; 11,9] à [−1,5 ; 18], 21,5 m | de [−17,4 ; 9,8] à [−1,1 ; 14,9], 18 m | plus plat et plus en avant ; il s'arrête à gauche au lieu de remonter |
| Portail | [4,4 à 7 ; 13,2], 2,6 m | [0 à 0,8 ; 18,4], 0,8 m | [0,2 à 0,8 ; 15,2] | 5 m vers la gauche : l'entrée de la cour est à sa droite, ouverte |
| Chemin de l'avant droit | part de [5,7 ; 14,4] vers l'avant jusqu'à [5,4 ; 41], large de 2,5 | de [−0,1 ; 18,8] à [9,1 ; 26,5], large de 1,3 | de [0,1 ; 15,5] à [7,8 ; 22], 1,1 | il part en diagonale, à 50° vers la droite, au lieu d'aller droit devant ; moitié moins large |
| Chemin de gauche | un seul, devant le muret, puis autour du cabanon | deux : devant le muret, et derrière lui | | en ajouter un, entre le muret et le cabanon |
| Massif du milieu | centre [1,4 ; 5,4], 4,5 × 2,4 m | centre [−1,8 ; 10,8], 5,7 × 5 m, arrière supposé | [−1,3 ; 8,8], 4,8 × 4 | 4,4 m vers l'avant gauche ; environ trois fois plus de surface |
| Champs de devant, sens | bandes à 55°, mais rangs à 35° | bords et rangs entre 53 et 61° | pareil | les rangs du jeu coupent leurs propres bords ; `rows` à 55 |
| Lavande L1 | centre [−13,4 ; 22,4], 160 m² | [−7,2 ; 24,2], 48 m² visibles | [−5,8 ; 20], 33 m² | trop à gauche, trop grande |
| Lavande L2 | centre [3,2 ; 23,9], 106 m², creusée autour d'un vrai arbre | [1,2 ; 28,1], 41 m² visibles | [1,2 ; 23,3], 28 m² | bien placée après réduction ; la partie proche est coupée par le cadre |
| Blé B1, entre les deux | centre [−4,6 ; 23,4], 124 m² | [−1,6 ; 24,5], 42 m² | [−1,2 ; 20,3], 29 m² | trop grand, 3,4 m trop à gauche |
| Blé à droite de la haie (B3) | [13,5 ; 21,6], bande de 28 m² | [8,8 ; 20,7], 40 m², jusqu'au séchoir | [7,5 ; 17,1], 28 m² | 7,5 m vers l'arrière gauche : il touche la cour du séchoir |
| Lavande F1 et blés F2, F3, à droite au fond | absents | bandes derrière la maison de droite, rangs à 173° | F1 autour de [26,5 ; −19,5] | la bande violette derrière la maison manque ; le jeu a à la place un blé plein arrière, à [9 ; −33,6] |

## Les matières

Couleurs de la photo : zone nue, milieu de journée. « Modèle » : couleur moyenne lue sur les vues `facades.mjs`, sous un autre éclairage, donc indicative.

| Surface | Moyenne, sombre, claire | De quoi elle est faite | Ce que le modèle montre d'autre |
|---|---|---|---|
| Mur de l'auberge, au soleil | `#edba74`, `#c78c45`, `#f9d69a` | moellons irréguliers de 0,2 à 0,4 m, joints clairs au ras ; bande lisse de 0,5 m sous le toit ; pierres taillées de 0,5 à 0,8 m aux angles | `#b29465` ; rangs réguliers d'environ 0,15 m, ni bande lisse, ni pierres d'angle |
| Mur de l'auberge, à l'ombre | `#9d7347`, `#7b552e`, `#ae895d` | le même ; deux petites fenêtres | aucune fenêtre |
| Toit de l'auberge | `#cc824b`, `#82411c`, `#f8c588` | tuiles canal, un rang tous les 0,25 m environ, tuiles pâles mêlées aux rouges, bord dentelé | `#8f5a35`, teinte presque unie |
| Volets de l'auberge | `#875a35`, `#543219`, `#a17145` | deux battants de planches verticales, deux ferrures noires en travers | `#4c3212`, plus sombre |
| Mur du moulin, au soleil ; à l'ombre | `#e7b069`, `#aa743e`, `#fbda9d` ; `#9f7144`, `#88592d`, `#b1865a` | moellons de 0,2 à 0,5 m sans rangs suivis, quelques pierres orange | `#8e7552` ; rangs horizontaux de blocs égaux |
| Toit du moulin | `#713a27`, `#632d1e`, `#894d33` | cône à rayures fines, bord droit | `#9c4017`, uni et plus orange |
| Bois des ailes | `#8e6a4c`, `#563d27`, `#b38e6a` | quatre planches pleines fendues dans leur longueur, bouts rongés | non comparé |
| Mur du cabanon | `#d89a4d`, `#a86d2b`, `#f2c27a` | moellons de 0,1 à 0,4 m, blocs taillés aux angles et autour de la porte ; mur gauche troué, contrefort | `#bb9a64` ; pierres en relief, soubassement lisse de 0,3 m ; ni trou ni contrefort |
| Porte du cabanon | `#555784`, `#464970`, `#61628e` | quatre ou cinq planches verticales, bleu gris violacé | `#3d4e82`, plus bleu |
| Toit du cabanon | `#dc905a`, `#a55c32`, `#f4b981` | tuiles canal déplacées, taches pâles, rive de grandes tuiles | `#c06f42`, rangs alignés |
| Mur de la maison de droite | `#f3c27a`, `#bb8948`, `#fbd999` | enduit usé qui laisse voir des moellons de 0,2 à 0,3 m ; fenêtre à volets `#9a7969`, d'un mauve gris | le modèle du cabanon : pierres nues, long mur sans fenêtre |
| Toit de la maison de droite | `#b47043`, `#6c3c22`, `#eab079` | tuiles canal, ombre de la cheminée en travers | sans cheminée ni auvent |
| Mur du séchoir | `#f5c37c`, `#d49d55`, `#fcdea4` | pignon de moellons, piliers de blocs taillés de 0,4 à 0,6 m, poutre de bois sous le toit | `#b89b6c` ; briques égales |
| Toit du séchoir | `#cd854f`, `#884625`, `#f9c586` | tuiles canal, un rang tous les 0,2 m ; bout droit en croupe, faîte cassé vers x = 1240 px | `#985c2c` ; deux pignons, faîte continu |
| Claies du séchoir | `#3d2a24`, `#120a04`, `#7e5d44` | bouquets gris violet, tiges coupées en rang au bord, tables de bois | une table nue |
| Sol de la cour | `#f1c793`, `#a57f57`, `#fadbae` | terre battue, cailloux de 0,05 à 0,2 m, plaques de roche à fleur de sol au milieu | sans objet |
| Chemin devant le muret | `#f9d4a4`, `#e3b377`, `#fbe0b8` | terre plus claire et plus lisse que la cour, touffes au bord | sans objet |
| Chemin de l'avant droit | `#c98d59`, `#6d4833`, `#f1ba7c` | terre orangée, pierres plates au bord ; bordure d'un seul rang côté champs | sans objet |
| Pierre du muret, au soleil ; à l'ombre | `#b68448`, `#63421f`, `#f2c98e` ; `#8a6139`, `#583b1f`, `#cfa270` | pierres sèches de 0,1 à 0,4 m, trois ou quatre rangs, dessus de pierres plates claires, joints noirs | sans objet |
| Lavande L1, L2, F1 | `#6f5064`, `#68495d`, `#7a5b6d` ; clairs `#a27d7e` à `#9b7a7b` | rangs de touffes rondes soudées, terre orangée entre elles, touffes séparées à l'avant | sans objet |
| Blé B1, B2, B3, F2 | `#dba159`, `#e0a04e`, `#e2a759`, `#eaad5d` ; sombres `#9f672f` à `#a56b2a` | nappe continue, sans rang visible ; tranche orange et verticale au bord | sans objet |
| Buissons, haie | `#483a16`, `#766337` | boules de petites feuilles, dessus clair, dessous presque noir | sans objet |
| Oliviers, cyprès | `#59491e`, `#181805` | feuillage en paquets, gris vert au soleil ; cyprès en fuseau plein | sans objet |
| Fleurs des amandiers | `#b59678`, `#5f4b3c`, `#ead2b2` | grappes blanc rosé par paquets, bois sombre visible entre elles | sans objet |

## Les places d'après le plan

Mesurées sur la photo, en mètres du plan, **avant** la réduction proposée plus haut : `[droite, devant]`, puis une hauteur. Le constructeur les réduit, puis remplace « Les places ». `n` : numéro de
l'élément et ce que c'est ; `vu` : faux quand la place est supposée. Genres absents du moteur : `conifer` et `steps`. `cart` et `bench` portent leurs deux bouts ; le moteur attend un milieu et un angle.
L1, L2, B1, B2 : la partie visible seulement, coupée par le premier plan ou le cadre. Les lampes sont lues sur la photo de nuit, leur troisième nombre est un défaut de l'outil, pas une mesure.
Le sol est supposé plat : ce qui est sur la terrasse du moulin (n° 5, 8, 34) est un peu trop loin.

```json
[
{"n":"1 cour","vu":true,"item":{"kind":"yard","line":[[1.4,17.5],[-1.5,17.9],[-5.2,17.9],[-9.3,17.3],[-12.5,15.9],[-15.7,14.4],[-20.3,11.1],[-23.1,7.9],[-19.9,8.6],[-25.8,-3.1],[-26.6,-8.9],[-26,-13.2],[-24.8,-18.2],[-20.9,-12.4],[-16.6,-4.9],[-7.3,-1.7],[-0.4,2.3],[4.3,-3.1],[7.7,-4.6],[6.9,-1.2],[2.7,3.2],[1.7,7.2],[3.5,9.2],[7,6.1],[5.8,10.5],[3.9,11.9],[2.3,15.7]]}},
{"n":"1 cour devant le séchoir","vu":true,"item":{"kind":"yard","line":[[3.9,12.9],[5,13.4],[6,16.4],[12.1,14.4],[13.5,14.2],[10.9,16.9],[8.9,17.9],[6.4,18.8],[6.3,17.2],[5.1,16],[3.8,14.5]]}},
{"n":"1 devant la maison de droite","vu":true,"item":{"kind":"yard","line":[[11.5,-0.1],[13.6,-4],[17.2,-6.2],[19.7,-8.6],[19,-4],[16.1,-2.3]]}},
{"n":"1 ornières du portail au fond de la cour","vu":true,"item":{"kind":"ruts","line":[[1.2,17.7],[1.9,15.1],[2.8,12.6],[4.2,10.5],[6.5,7.2]]}},
{"n":"1 ornières vers l'auberge","vu":true,"item":{"kind":"ruts","line":[[3.3,11.7],[2.1,9.7],[0.5,7],[-1.4,4.7]]}},
{"n":"1 passage du séchoir à la maison de droite, caché par le toit du séchoir","vu":false,"item":{"kind":"path","size":4,"line":[[5,8.6],[7.5,4.9],[12.9,-1.7],[16.5,-4.3]]}},
{"n":"1 passage du portail à la cour du séchoir","vu":true,"item":{"kind":"path","size":1.2,"line":[[1.5,17.4],[2.7,18.1],[4,18.7],[5.2,19.3],[6.4,18.7]]}},
{"n":"2 chemin de l'avant droit","vu":true,"item":{"kind":"path","size":1.3,"line":[[-0.1,18.8],[0.7,19.7],[1.4,20.5],[2.3,21.6],[3.3,22.5],[4.2,23.4],[5.3,24.2],[6.3,24.9],[7.4,25.7],[8.3,26.1],[9.1,26.5]]}},
{"n":"3 chemin devant le muret, moitié droite","vu":true,"item":{"kind":"path","size":1.2,"line":[[0.5,19.3],[-1.3,19],[-3.3,19.5],[-5.6,19.8],[-7.5,19.5]]}},
{"n":"3 chemin devant le muret, moitié gauche","vu":true,"item":{"kind":"path","size":0.7,"line":[[-7.5,19.5],[-8.9,19.2],[-11.6,18.8],[-12.9,18.7],[-14.4,18.4],[-15.9,17.9],[-17.1,17.4],[-18,16.7]]}},
{"n":"3 chemin derrière le muret, devant le cabanon, puis en lacet vers les amandiers","vu":true,"item":{"kind":"path","size":2.1,"line":[[-12.8,14.6],[-14.3,14.2],[-16.1,13.3],[-18.1,11.8],[-20.6,9.7],[-23,7.7],[-24.9,6.6],[-26.4,5.1],[-27.5,3.2],[-28.6,0.1]]}},
{"n":"3 suite cachée par les oliviers","vu":false,"item":{"kind":"path","size":1.5,"line":[[-28.6,0.1],[-29.7,-4],[-30.5,-7.5],[-29.8,-11.6],[-27.7,-11.6]]}},
{"n":"4 muret en arc, pied","vu":true,"item":{"kind":"wall","size":0.5,"line":[[-21.1,11.9],[-18.7,14.5],[-17.8,15.1],[-16.4,15.9],[-15,16.6],[-13.4,17.1],[-11.8,17.4],[-9.7,17.9],[-7.2,18.1],[-5.2,18.3],[-3.2,18.3],[-1.5,18]]}},
{"n":"5 mur de la terrasse, du moulin à la maison de droite","vu":true,"item":{"kind":"wall","size":1.4,"line":[[6.8,-15.9],[8,-13.2],[9,-12.4],[10,-11.6],[10.8,-10.4]]}},
{"n":"5 mur derrière le séchoir","vu":true,"item":{"kind":"wall","size":0.8,"line":[[12.6,13.4],[13.4,14],[14.2,14.5]]}},
{"n":"5 barrière au bout de ce mur","vu":true,"item":{"kind":"fence","size":0.8,"line":[[14,14.3],[14.2,16]]}},
{"n":"5 mur devant, à droite du séchoir","vu":true,"item":{"kind":"wall","size":0.6,"line":[[10.8,17.3],[11.9,17.4],[13.4,16.7],[14.9,15.9]]}},
{"n":"5 petit mur à gauche du séchoir","vu":true,"item":{"kind":"wall","size":0.4,"line":[[3.8,14],[4.9,13.9]]}},
{"n":"5 mur derrière le cabanon","vu":true,"item":{"kind":"wall","size":0.5,"line":[[-20.9,8.1],[-19.6,8.2]]}},
{"n":"6 barrière entre muret et portail","vu":true,"item":{"kind":"fence","size":0.6,"line":[[-1.4,18],[-0.1,18.1]]}},
{"n":"6 portail","vu":true,"item":{"kind":"gate","size":0.5,"line":[[0,18.2],[0.8,18.6]]}},
{"n":"7 massif du milieu","vu":true,"item":{"kind":"bed","size":1.4,"line":[[-4.8,10.5],[-4.1,11.9],[-2.6,12.2],[-1.6,12.4],[-0.8,13.3],[0.1,13.4],[0.7,12.4],[0.9,10.5],[-0.3,8.9],[-1.4,8.1],[-2.9,7.2],[-4.4,8.6]]}},
{"n":"7 sa bordure","vu":true,"item":{"kind":"wall","size":0.4,"line":[[-4.8,10.5],[-4.1,11.9],[-2.6,12.2],[-1.6,12.4],[-0.8,13.3],[0.1,13.4]]}},
{"n":"7 buisson à son bout droit","vu":true,"item":{"kind":"bush","spots":[[0.4,12.4,0.9]]}},
{"n":"8 lit bas, avant gauche","vu":true,"item":{"kind":"bed","size":1,"line":[[2.2,7.2],[2.5,8.6],[3.1,8.7],[3.9,7.7],[4.9,3.2],[3.4,3.2]]}},
{"n":"8 grand lit derrière le muret","vu":true,"item":{"kind":"bed","size":1.3,"line":[[4.2,6.6],[5.1,7.2],[6.4,6.2],[7.9,2.7],[9.2,0.9],[9.8,-2.5],[8.6,-2.8],[6.4,-0.9]]}},
{"n":"8 muret du grand lit","vu":true,"item":{"kind":"wall","size":0.5,"line":[[4.2,6.6],[5.1,7.2],[6.4,6.2]]}},
{"n":"8 muret haut, sous la maison de droite","vu":true,"item":{"kind":"wall","size":0.5,"line":[[9.4,-6.2],[10.6,-5.5],[11.6,-5.2]]}},
{"n":"8 lit le long de la maison de droite","vu":true,"item":{"kind":"bed","size":0.9,"line":[[9.6,-1.2],[11.3,-0.6],[13.2,-2.5],[13.8,-5.5],[11.9,-5.5]]}},
{"n":"8 lit au pied de la terrasse","vu":true,"item":{"kind":"bed","size":0.8,"line":[[6.1,-6.9],[8,-5.9],[8.6,-4],[9.9,-10],[7.2,-11.6]]}},
{"n":"31 jardinet du cabanon","vu":true,"item":{"kind":"bed","size":0.7,"line":[[-12.9,13.7],[-11.6,13.9],[-10.8,13.4],[-9.7,13.2],[-9,11.9],[-8.8,10.8],[-9.5,8.9],[-11.4,8.2],[-12.8,8.2]]}},
{"n":"31 son mur","vu":true,"item":{"kind":"wall","size":0.5,"line":[[-10.8,13.4],[-9.7,13.2],[-9,11.9],[-8.8,10.9],[-9.1,9.2]]}},
{"n":"31 laurier fleuri, boule, santolines","vu":true,"item":{"kind":"bush","spots":[[-10.1,10.5,1.2],[-11.8,8.6,0.5],[-11.4,13.9,0.7],[-11.9,13.7,0.6]]}},
{"n":"31 petite clôture","vu":true,"item":{"kind":"fence","size":0.5,"line":[[-12.9,7.7],[-12.6,7.7],[-11.4,8.2]]}},
{"n":"9 devant le muret","vu":true,"item":{"kind":"bush","spots":[[-18,15.4,0.7],[-16.2,17.4,0.9],[-15.4,17.7,0.6],[-14.5,18,0.6],[-13.7,18.3,0.5],[-12.7,18.5,1.2],[-11.5,18.8,0.4],[-11,18.7,0.5],[-9.7,18.5,0.3],[-8.9,18.9,0.7],[-7.9,19.1,0.5],[-7,19.3,0.4],[-6,19.1,1.3],[-4.8,19.1,0.3],[-3.7,18.7,0.2],[-2.6,18.8,0.2]]}},
{"n":"9 dans la cour, le long du muret","vu":true,"item":{"kind":"bush","spots":[[-8.9,15.9,0.4],[-8.4,15.1,0.3],[-8,15.2,0.2],[-5.1,15.7,0.2],[-1.3,15.9,0.3]]}},
{"n":"9 à gauche du muret","vu":true,"item":{"kind":"bush","spots":[[-18.6,16.2,1.4],[-26,3.2,1.9],[-30.2,-12.8,0.9],[-29.3,-18.2,1.4]]}},
{"n":"9 entre portail et séchoir","vu":true,"item":{"kind":"bush","spots":[[0.9,19.5,0.3],[1.6,19.8,0.8],[2.8,17.2,0.9],[5,18.7,0.4],[5.4,18.8,0.7]]}},
{"n":"32 à droite de l'auberge, cerné de pierres","vu":true,"item":{"kind":"bush","spots":[[1.6,5.3,1.4]]}},
{"n":"32 ses pierres","vu":true,"item":{"kind":"ring","size":1.2,"spots":[[1.6,5.5,1.2]]}},
{"n":"10 oliviers à gauche","vu":true,"item":{"kind":"olive","spots":[[-23.1,6.6,2.3],[-21,8.1,1.2],[-21,13.5,1.6],[-19.6,-7.9,3.2]]}},
{"n":"10 oliviers à droite, dont le petit à gauche du séchoir","vu":true,"item":{"kind":"olive","spots":[[3.7,14.9,1.3],[17.3,8.6,1.9],[15.3,16.2,2.1]]}},
{"n":"11 rangée de gauche, les plus proches","vu":true,"item":{"kind":"almond","spots":[[-31,-10.4,3.9],[-30.3,-15.9,3.8],[-29.1,-21.9,4],[-28.4,-29.9,4.3],[-28.5,-53.3,4.3]]}},
{"n":"11 rangée de droite, les plus proches","vu":true,"item":{"kind":"almond","spots":[[48.2,-34.3,4.4],[47.4,-45.7,4.2],[47.4,-58.3,4.9],[47.4,-76.6,5]]}},
{"n":"11 suite vers l'horizon","vu":true,"item":{"kind":"almond","spots":[[-27,-84.2,4.7],[-26.2,-117.2,5.1],[-23.5,-161.6,6],[-17.9,-190.9,6.4],[-12.8,-239.2,7],[47,-88.4,4.8],[46,-92.8,5.2],[45.2,-108.2,5.5],[46.6,-134.7,5.2]]}},
{"n":"12 cyprès","vu":true,"item":{"kind":"cypress","spots":[[15.1,-30.6,6.5]]}},
{"n":"12 conifère à gauche du moulin, pied caché","vu":false,"item":{"kind":"conifer","spots":[[9.1,-49.9,4.5]]}},
{"n":"13 plantes grimpantes","vu":true,"item":{"kind":"vine","spots":[[-17.2,-7.5,2.9],[4,-3.7,2.7]]}},
{"n":"14 pots","vu":true,"item":{"kind":"pot","spots":[[-10.1,-1.7,0.9],[-8.9,-1.2,0.6],[-6.5,-0.1,0.8],[0.4,1.8,0.9],[3.8,-3.4,0.4]]}},
{"n":"15 banc, d'un bout à l'autre","vu":true,"item":{"kind":"bench","size":0.6,"line":[[-5,0.9],[-2.9,1.6]]}},
{"n":"16 charrette, d'un bout à l'autre","vu":true,"item":{"kind":"cart","size":0.8,"line":[[-12.6,0.9],[-10.8,0.9]]}},
{"n":"19 haie du chemin","vu":true,"item":{"kind":"bush","spots":[[2,20.4,0.5],[2.7,21,0.6],[3.1,21.6,0.5],[3.6,21.9,0.7],[4.2,22.3,0.4],[4.6,22.9,0.5],[5.4,23.3,0.5],[5.8,23.8,0.5],[6.2,24,0.5],[6.5,24.1,0.6],[6.9,24.6,0.5],[7.6,24.8,0.4],[8.1,25.4,0.5],[8.6,25.4,0.4],[8.9,26,0.5],[9.5,25.9,0.4]]}},
{"n":"19 bordure de pierres du chemin, côté champs","vu":true,"item":{"kind":"wall","size":0.2,"line":[[0.8,20.1],[1.4,20.9],[2.2,21.8],[3.1,22.5],[3.7,22.9]]}},
{"n":"20 bordure de pierres devant le séchoir","vu":true,"item":{"kind":"rubble","line":[[3.7,16.2],[4.6,17.3],[5.3,18.3]]}},
{"n":"33 cairn derrière le séchoir","vu":true,"item":{"kind":"cairn","spots":[[17.3,1.4,1.7],[18,4.9,0.7]]}},
{"n":"33 pierre dressée au bout du mur","vu":true,"item":{"kind":"menhir","spots":[[10.7,17.5,0.8]]}},
{"n":"34 escalier du moulin","vu":true,"item":{"kind":"steps","spots":[[8.5,-12.8,1]]}},
{"n":"29 lampes basses","vu":true,"item":{"kind":"lamp","spots":[[-21.8,12.6,1],[-21,8.6,1],[-16.9,16.9,1],[-30.2,-12.8,1],[-28.8,-14.5,1],[-29.9,-29.9,1],[-26.4,3.6,1],[-33.4,-3.4,1],[-32.5,-0.6,1],[-8.5,18.7,1],[-4.4,15.4,1],[-4,18.8,1],[-0.5,17.9,1],[0.9,5.7,1],[3.1,7.9,1],[2.4,20.8,1],[5.3,23,1],[8,25.3,1],[15.3,13.9,1]]}},
{"n":"18 L1 lavande du milieu","vu":true,"item":{"kind":"lavenderField","rows":53,"line":[[-7.5,21],[-4.7,21.6],[-2.6,21.9],[-1,22.9],[-2.2,23.8],[-4,25.2],[-5.4,26.5],[-7.2,27.8],[-8.3,27.8],[-10.9,25.9],[-12.8,25.4],[-13.2,24.1],[-11.2,22.7],[-9.6,21.6]]}},
{"n":"18 L2 lavande de l'avant droit","vu":true,"item":{"kind":"lavenderField","rows":61,"line":[[3.6,24.3],[4.1,24.8],[5.3,25.7],[6.4,26.4],[7.7,27.1],[4,29.1],[1,30.9],[0,31.6],[-1.6,31.6],[-3.8,30.2],[-4.7,29.5],[-3.8,28.9],[-1.9,27.9],[0.8,26.1]]}},
{"n":"18 L3 lavande de gauche","vu":true,"item":{"kind":"lavenderField","rows":20,"line":[[-30.4,7],[-28.9,2.7],[-27.6,3.6],[-25.5,7.5],[-23.1,11.5],[-23.3,13.3],[-23.1,14.5],[-24.4,15.9]]}},
{"n":"18 L4 bande fine de gauche","vu":true,"item":{"kind":"lavenderField","rows":102,"line":[[-21.8,19.7],[-18.9,20],[-16.4,20.4],[-13.9,21.1],[-14.9,22.2],[-16.8,22.5],[-19.9,22.5]]}},
{"n":"18 B1 blé du milieu","vu":true,"item":{"kind":"wheatField","rows":59,"line":[[-2.4,20.5],[-1,20],[0.6,20.6],[2.2,22.1],[3.3,23.1],[3.7,24.1],[0.8,26.1],[-1.9,27.8],[-4.1,28.9],[-5.7,29.5],[-7.6,28.4],[-5.4,26.5],[-4,25.2],[-2.2,23.8],[-0.9,22.9],[-1.8,21.9]]}},
{"n":"18 B2 blé de l'avant droit","vu":true,"item":{"kind":"wheatField","rows":61,"line":[[8,27],[9.1,26.8],[5.8,31.6],[0,31.6],[1,30.9],[4,29.1]]}},
{"n":"18 B3 blé à droite de la haie","vu":true,"item":{"kind":"wheatField","rows":129,"line":[[5.3,20.7],[6.2,19.5],[8.8,18.2],[10.5,17.7],[13.2,17],[14.4,18.9],[10,25.3],[8.8,24.1],[7.8,23],[6.3,21.9],[5.2,21.3]]}},
{"n":"18 B4 blé en langue, entre L1 et L4","vu":true,"item":{"kind":"wheatField","rows":57,"line":[[-8.1,20],[-8.9,19.4],[-11.3,19.3],[-12.7,19.6],[-13.8,21.1],[-15,22.5],[-14.2,24.1],[-12.8,23.3],[-11.3,22.4],[-9.5,21.1]]}},
{"n":"18 B5 blé de gauche, sous le muret","vu":true,"item":{"kind":"wheatField","rows":96,"line":[[-24,16.4],[-21,15.9],[-17.8,17],[-15.5,18.2],[-14.2,18.8],[-13.9,19.7],[-14.5,20.5],[-17,20],[-21.9,19.6]]}},
{"n":"18 B6 bande derrière L3","vu":true,"item":{"kind":"wheatField","rows":19,"line":[[-32.5,3.8],[-31.2,1.1],[-30.5,-3.4],[-28.8,0.9],[-29.1,2.3],[-30.7,6.6]]}},
{"n":"37 F1 lavande derrière la maison de droite","vu":true,"item":{"kind":"lavenderField","rows":173,"line":[[32.9,-43.7],[35.8,-39.2],[37.4,-28.5],[38.7,-17.3],[28.3,-1.7],[28,-11.6],[26.1,-20.8],[25.6,-23]]}},
{"n":"37 F2 blé devant F1","vu":true,"item":{"kind":"wheatField","rows":174,"line":[[25.7,-19.8],[27.6,-10.8],[27.9,-1.2],[22.5,6.8],[21.7,3.2],[22.3,-1.2],[21.2,-5.9],[22.5,-11.6]]}},
{"n":"37 F3 blé derrière F1","vu":true,"item":{"kind":"wheatField","rows":173,"line":[[44.3,-71.4],[46.9,-45.7],[48.2,-31.3],[39.1,-17.7],[37.8,-29.2],[33.3,-44.7]]}}
]
```

## Les éléments

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Cour de terre claire, traces de roues | centre, et jusque derrière la petite maison | jour | présent : terre claire, bord brisé, ornières en pointillés, plus légères que sur la photo | fort | code | genre `yard` : remplacer son contour par `P1`. Deux ornières de 0,25 m, écartées de 1,1 m, un ton plus sombre (`#c9a878`), du portail à la porte ronde puis vers le séchoir (`P1`). Bord brisé : décaler les points du contour de ±0,4 m | non | fait |
| 2 | Chemin qui sort de la cour vers l'avant droit, puis longe les champs | avant, à droite | jour | présent : 2,5 m de large, deux ornières, jusqu'à 41 m | fort | code | nouveau genre `path`, même technique que `yard` (`fill` et `pen`) : bande de 2,5 m autour de la ligne `P2`, deux ornières. Il finit à 41 m, entre les champs et les vraies plantes à parfum | non | fait |
| 3 | Chemin qui longe le muret, puis passe derrière la petite maison | devant le muret, puis à gauche | jour | présent ; la terre va du muret au chemin, sans bande d'herbe | moyen | code | `path` de 1,6 m, ligne `P3`. Il passe sur la jachère, pas sur les rangs | non | fait |
| 4 | Muret de pierres sèches en arc, qui ferme la cour | devant, de la petite maison au portail | jour | présent : pierres à arêtes usées, toutes différentes, trois assises hors de terre, grain droit. Ne porte pas d'ombre | fort | code | nouveau genre `wall` : 21,6 m, ligne `P4`. 0,6 m de haut, 0,4 d'épaisseur. Deux assises de `box` de 0,35 à 0,6 m de long, joints décalés, chaque pierre tournée de ±6° et teintée entre `#b99a68` et `#dcc391`, une sur huit dépasse de 0,1 m. Sans face du dessous : 10 triangles la pierre | oui | simple fait, Meshy plus tard |
| 5 | Murets du séchoir, et mur entre moulin et maison de droite | droite ; arrière | jour | présent | moyen | code | `wall`, lignes `P5` : deux bouts de 0,8 m de haut à droite du séchoir ; un mur de 2,5 m, haut de 1,2 m (quatre assises), du moulin à la maison | oui | simple fait, Meshy plus tard |
| 6 | Portail et barrière de bois | au bout du muret, devant le chemin | jour | présent | moyen | code | nouveau genre `fence`, `box` de bois `#6b4a32`. Clôture : poteaux de 0,12 × 1 m tous les 1,6 m et deux lisses de 0,08 m, ligne `P6`. Portail fermé de 2,6 m : deux montants de 1,15 m, trois lisses, une écharpe | non | fait |
| 7 | Massif de lavande cerné de pierres, au milieu de la cour | centre | jour | présent : touffes de lavande en épis, pied vert, cernées de pierres. Plus petit que sur la photo | fort | réutiliser | `wall` fermé d'une seule assise (0,35 m), ligne `P7`, qui remplace le massif (2,4 ; 4). Dedans, neuf touffes `row` de 0,9 à 1,3 m de long, 0,5 à 0,8 m de haut, chacune tournée au hasard, et un buisson de 0,9 m à droite, en (3,1 ; 5,6) | non | fait |
| 8 | Grand massif étagé de lavande et de fleurs, entre auberge, moulin, maison de droite et séchoir | centre droit | jour | présent : lit bas, muret, lit haut derrière, lit le long de la maison de droite. Les étages se lisent mieux depuis la cour que sur la vue « photo » | fort | réutiliser | `wall` d'une assise, ligne `P8`. Dedans, quatorze touffes `row` comme au n° 7, dont quatre blanc cassé (`#e9e2ee`), et les buissons `P9` « massif droit ». Remplace le massif (6,6 ; −1,6) | non | fait |
| 9 | Buissons ronds verts | partout : devant le muret, près du séchoir, au pied des murs | jour | présent, bien réparti ; posé sur la terre, plus de « bol » la nuit | fort | réutiliser | nouveau genre `bush` : `trees.push({ shape: 'shrub', … })`, comme `almond`. Quarante, places et hauteurs en `P9`. Ils portent ombre | non | fait |
| 10 | Oliviers et arbustes gris-vert | gauche de la petite maison, droite du séchoir | jour | présent | fort | réutiliser | nouveau genre `olive` : la forme `fruit` telle quelle, déjà gris-vert. Huit, places `P10` | non | fait |
| 11 | Amandiers en fleurs, en longue rangée courbe | derrière, sur toute la largeur | jour | présent : dix-neuf, en fleurs toute l'année, en courbe derrière le village | fort | réutiliser | dix-neuf, places `P11`, à la place des six. Couleur : une forme `almond` de plus dans `treeShapes()` (`build/trees.ts`), le même `fractalTree` que `fruit` avec `['#d9b3b0', '#fff3ee']`. Sans vert, la saison ne la change pas : en fleurs toute l'année, comme la lavande | oui | simple fait, Meshy plus tard |
| 12 | Cyprès | contre le moulin, à droite ; un conifère à sa gauche | jour | présent : trois | moyen | code | nouveau genre `cypress` : trois cônes emboîtés à six côtés dans `solid`, largeur 0,18 × la hauteur, de `#24361f` à `#48602f`. Places `P12`. La forme `conifer` du moteur est un pin parasol, elle ne convient pas | non | fait |
| 13 | Plante grimpante | angle gauche de la façade de l'auberge, et son côté droit | jour | présent : deux vignes, l'une à fleurs roses | moyen | code | genre `vine` : douze blocs aplatis (icosaèdre de 0,25 à 0,45 m, épaisseur 0,12) dans `solid`, `#3f5a2c` à `#7d9448`, quatre taches roses. Repère de l'auberge : (−5,1 ; z 4,5), 0,8 × 2,4 m ; et (6,1 ; z 2,9), 0,9 × 2,2 m | oui | simple fait, Meshy plus tard |
| 14 | Pots de terre cuite fleuris | de part et d'autre de la porte ronde, côté droit de l'auberge | jour | présent : cinq pots ; quelques fleurs roses, peu visibles de loin | moyen | code | genre `pot` : tronc de cône à huit côtés, `#a8562f`, un rebord, et un `shrub` de même hauteur que le pot. Repère de l'auberge (x ; z ; hauteur) : (−2,4 ; 4,9 ; 0,6), (−1,7 ; 4,9 ; 0,4), (1,7 ; 5 ; 0,5), (6,6 ; 3,4 ; 0,5), (6,6 ; 0,2 ; 0,4) | non | fait |
| 15 | Bancs de bois | façade de l'auberge, devant le volet droit ; un petit sur son côté droit | jour | présent : deux à l'auberge, un sous l'auvent | moyen | code | genre `bench` : assise 1,7 × 0,4 × 0,07 m à 0,45 m, deux pieds pleins, un dossier bas, `#7a5636`. Repère de l'auberge : (3,4 ; 5,1) le long du mur, et (6,6 ; −1,2) tourné de 90° | non | fait |
| 16 | Charrette de bois | devant le volet gauche de l'auberge | jour | présent, à demi cachée par le jardinet depuis la cour, et par la petite maison sur la vue « photo » | moyen | plus tard | version simple maintenant, genre `cart` : plateau 1,5 × 0,8 m à 0,6 m, deux ridelles de 0,25 m, deux roues de 0,7 m (huit segments de jante, quatre rayons), deux brancards de 1 m posés au sol. Repère de l'auberge : (−3,7 ; 5,9), le long du mur | oui | simple fait, Meshy plus tard |
| 17 | Claies de lavande qui sèche | dans le séchoir, sur les tables | jour | présent : bottes de lavande sur la table du séchoir | moyen | code | huit touffes `row` couchées, 0,55 × 0,9 m, 0,18 m de haut, sur la table du modèle : dessus à y = 0,94, z de −1,5 à −0,5, x de −2,1 à 2,1 (repère du séchoir) | non | fait |
| 18 | Champs de lavande et de blé en bandes alternées | tout le devant | jour | présent : bandes de gauche, du milieu, et le blé à droite de la haie. Le blé blanchit sous la neige | fort | réutiliser | genres `lavenderField` et `wheatField`, contours `P13`. Rangs `row` coupés par `spans` (`build/ground.ts`), couleurs de `cropOf('LAV')` et `cropOf('BTH')`, tournés de 35° (vers la droite et l'arrière) ; un rang tous les 1,6 m, touffes de 2,4 m, hautes de 0,75 m. Le sol de chaque bande par `fill`. Laisser 2,2 m libres autour du vrai arbre en (4,9 ; 22,1) | non | fait |
| 19 | Haie basse le long du chemin, et sa bordure de pierres | avant droit | jour | présent, sur sa bande de terre ; plus de « bol » la nuit | moyen | réutiliser | buissons `P9` « haie », de 0,6 à 1,1 m, et une bordure `wall` d'une assise de 0,2 m, ligne `P14` | non | fait |
| 20 | Rochers et pierres éparses | au pied des murets, bords de la cour | jour | présent, peu | faible | code | quarante `box` de 0,1 à 0,4 m, tournées au hasard, semées à moins de 0,8 m des lignes `P4`, `P7`, `P8`, `P5`, avec `hash` | non | fait |
| 21 | Auvent, fenêtre à volets lavande et table de la maison de droite | droite, derrière | jour | partiel : porte de bois, auvent sur piliers et banc. Pas de volets lavande à la fenêtre ; le séchoir en cache la moitié sur la vue « photo » | moyen | plus tard | version simple maintenant, dans `solid`, repère de la maison de droite : auvent de tuiles `#b5673c` 2 × 1,3 m contre le flanc droit (x 2,25), de 2,1 à 1,7 m de haut, sur deux piliers de pierre de 0,25 m ; un banc dessous | oui | simple fait, Meshy plus tard |
| 22 | Petites fenêtres de l'auberge, sur la façade et le côté droit | auberge | jour et nuit | présent : une en façade, deux à droite, volets ouverts, vitre chaude la nuit | moyen | plus tard | version simple maintenant, dans `solid` : cadre de pierre, deux volets ouverts, carreau `#3d4258` de 0,6 × 0,9 m à y = 1,5. Repère de l'auberge : façade (−2,1 ; z 4,43) ; côté droit x 6,06, z 2,1 et −1,8. La nuit, une vitre chaude par fenêtre (n° 25) | oui | simple fait, Meshy plus tard |
| 23 | Contreforts de pierre | angles de l'auberge | jour | présent, plus petits que sur la photo | faible | réutiliser | déjà dans le modèle | non | fait |
| 24 | Falaise claire et grandes collines bleues | arrière-plan | jour | absent : le vrai plateau, et le vrai bourg sur la crête | moyen | écarté | le relief et les maisons sont ceux de l'IGN : on n'invente pas de falaise. Les amandiers (n° 11) cachent une partie du bourg | non | écarté |
| 25 | Fenêtres et porte ronde chaudes, appliques de part et d'autre | auberge | nuit | présent : appliques, vitres et portes-fenêtres chaudes, volets ouverts la nuit, lumière au sol. La porte ronde luit un peu trop uniformément | fort | code | vitres du genre `glow` (n° 29) : par volet, un panneau de 0,55 × 1,5 m entre deux battants ouverts, à (±3,6 ; y 1,25 ; z 4,5) ; les trois fenêtres du n° 22 ; une nappe au sol de 1,8 m devant la porte, à (0 ; z 5,4). Dans `styles.ts`, une applique de plus en (−4,9 ; 2 ; 4,45), et retirer les deux lampes des volets | non | fait |
| 26 | Séchoir éclairé de l'intérieur, lumière qui coule devant | séchoir | nuit | présent : fond et table éclairés, lumière qui coule devant, quatre ampoules | fort | code | le tourner vers l'avant (voir « Ce qui jure »). Quatre ampoules `glow` de 0,12 m à y = 2,1, z −1,2, x −2,1, −0,7, 0,7 et 2,1 ; une nappe au sol de 3 m à (0 ; z 1,6) | non | fait |
| 27 | Porte basse éclairée au pied du moulin | moulin | nuit | présent | fort | code | la lampe reste en (0 ; 2,2 ; 2,5) ; la porte vient avec le n° 34 ; une ampoule `glow` au-dessus d'elle et une nappe de 1,6 m au sol | non | fait |
| 28 | Guirlande de petites lampes sur la plateforme | moulin, en haut à droite | nuit | présent : une ligne de points, que les ailes cachent presque toute sur la vue « photo » | fort | code | quatorze ampoules `glow` de 0,1 m, à y = 10,72, repère du moulin : neuf de x 2,5 à 4 à z 0,75, cinq de z 0,75 à −1,8 à x 4 | non | fait |
| 29 | Lampes basses le long du muret, du chemin et sous les amandiers | partout au sol | nuit | présent : lampes au ras du sol, herbe, terre et pierres éclairées autour ; les deux de la cour sont au pied du massif droit | fort | code | le matériau n'accepte que huit lampes (`LAMPS`) : ajouter un seul maillage `glow`, technique **additive glow decal** : `#ffb347` × `U.night`, dégradé par les uv, mélange additif, sans écriture de profondeur, invisible le jour. Vingt-deux disques de 1,5 m de rayon, 0,05 m au-dessus du sol, et leur ampoule de 0,12 m : places `P15`. Remplace les huit lanternes sur poteau, que la photo ne montre pas | non | fait |
| 30 | Fenêtres et applique des deux maisons | maisons | nuit | présent : appliques, et une vitre à quatre carreaux allumée dans la petite fenêtre de façade. De jour, c'est toujours le volet du modèle | fort | code | lampes de la fiche de style, en place | non | fait |
| 31 | Jardinet muré contre la petite maison : laurier fleuri, santolines, lavande, petite clôture | à droite de la petite maison | jour | présent ; le grand buisson y prend plus de place que la lavande | fort | réutiliser | `wall` d'une assise de 0,45 m, ligne `P16` ; cinq touffes `row` dedans et les buissons `P9` « jardinet », dont le laurier de 1,4 m. Derrière, 1,8 m de `fence` de 0,6 m entre (−7,6 ; 3) et (−5,8 ; 2,8). Remplace les massifs (−5,4 ; 8,6) et (−13,6 ; −0,6) | non | fait |
| 32 | Buissons cernés de pierres au bord de la cour | devant le côté droit de l'auberge ; devant le séchoir | jour | présent | moyen | code | un cercle de sept pierres de 0,25 m, rayon 0,7 m, autour des buissons (4,6 ; −3,2), (4,4 ; −1,2) et (5,8 ; 9,6) | non | fait |
| 33 | Pierres dressées et petit cairn | à droite du séchoir, derrière et au bout du muret | jour | présent ; celle du bout du muret, en (12,8 ; 12,6), se lit comme une planche plantée. Le cairn est caché par le séchoir sur la vue « photo » | faible | code | quatre `box` étroites de 0,2 × 0,9 m au bout des murets `P5` ; un cairn de six pierres, 1,4 m, en (15,4 ; 4,2) | non | fait |
| 34 | Porte basse et escalier au pied du moulin | moulin, en bas à droite | jour et nuit | présent : porte, arc de pierre et marches. Le haut est en escalier, pas arrondi | moyen | code | dans `solid`, repère du moulin : porte de planches 0,9 × 1,7 m, arrondie par trois `box`, contre le mur à z 2,45 ; encadrement de pierre de 0,15 m ; quatre marches de 1,2 × 0,28 × 0,16 m devant. Seuil à y = 0,64 | oui | simple fait, Meshy plus tard |
| 35 | Cheminée de la maison de droite | toit de la maison de droite | jour | présent | faible | code | `box` de pierre 0,45 × 0,45 m, de y 2,7 à 3,9, en (−0,8 ; z −1,2), repère de la maison ; un chapeau de tuile. Une seule des deux maisons | non | fait |
| 36 | Fenêtre éclairée sur le flanc gauche de la petite maison | petite maison | jour et nuit | présent : fenêtre à volets sur le flanc, éclairée la nuit | faible | code | cadre 0,5 × 0,7 m à y 1,5, x −2,25, z 0,6 (repère de la maison), et une vitre `glow` | non | fait |
| 37 | Fuseaux de blé et de lavande derrière les amandiers | arrière, sur toute la largeur | jour | partiel : une bande de blé derrière les amandiers, sans lavande | faible | réutiliser | `wheatField` entre (−2 ; −32), (20 ; −30), (19 ; −39) et (−1 ; −43), rangs tournés de 0°. En dernier, s'il reste du budget | non | fait |
| 38 | Bois sombre sur la pente gauche | bord gauche | jour | absent | faible | écarté | la vraie parcelle de lavande est à cette place (carreau de l'IGN) | non | écarté |
| 39 | Lavande en très gros plan | tout premier plan, à gauche | jour | partiel : les bandes vont jusqu'à 33 m, rien au ras de l'appareil | moyen | plus tard | un effet d'objectif, au ras de l'appareil. Version simple maintenant : les bandes de `P13` vont jusqu'à 33 m, elle les survole en arrivant | oui | simple fait, Meshy plus tard |
| 40 | Herbes sèches et touffes basses | pied du muret, bords des chemins | jour | présent : touffes et pierres posées sur la terre, peu nombreuses, aucune sur le chemin de devant | faible | réutiliser | trente `shrub` de 0,2 à 0,35 m, semés comme les pierres du n° 20 | non | fait |
| 41 | Pleine lune et nuages | ciel | nuit | absent : un ciel violet uni. OshOEz, le 2026-12-28 : le ciel de nuit du jeu reste tel quel | moyen | écarté | le ciel est celui de l'heure et du temps réels, commun à toute la ligne ; il ne se règle pas dans un village | non | écarté |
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

Écarts entre cette liste et `decor.json`, qui fait foi (choix de l'agent) :

- `P1` cour : le bord arrière passe sous l'auberge, par (−9,6 ; −4), (−4 ; −5), (1,2 ; −3,6) et (3,4 ; −6,5). La deuxième ornière contourne le massif droit.
- `P3`, 6e point : (−18 ; 5,2). Un amandier de `P11` passe de x 20 à 19. Tous deux touchaient une vraie culture.
- `P13` lavande de droite : échancrée autour du vrai arbre qui se tient en (4,9 ; 22,1).

### Est-ce que cela tient dans le budget ?

**Mesuré au tour 3 : oui.** Habillage : 26 854 triangles, 36 456 ombres comprises, en 4 appels et 1 d'ombre. Vue la plus lourde à moins de 420 m : 444 913 triangles pour 450 000, jamais plus de 135 appels pour 150,
sur une grille de 10 m, tous les 5°, à 3 et 8 m (`outils/budget-villages.mjs`, lancé par `outils/budget-plateau.mjs`). Sol et lueurs ne sont dessinés qu'à moins de 420 m, plantes basses, murets et petits objets à moins de 200 m,
et l'habillage ne porte ombre qu'à moins de 100 m (`NEAR` dans `build/decor.ts`). L'estimation d'avant, pour mémoire :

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

| | Constat, au tour 2 | Correction |
|---|---|---|
| Cadrage | Réglé : `0,40,12,0,7.5`, horizon vers 22 % du haut. La valeur calculée, `-1,31,9,0,7.5`, coupait les champs du premier plan | Aucune |
| Composition | Réglé : auberge à −15°, séchoir à +5°. Le départ regarde 7° à gauche du village, pour que l'abeille ne cache plus le moulin | Aucune. Choix de l'agent : `BESIDE` dans `fabrique/make.py` |
| Composition | Le séchoir cache encore la moitié de la maison de droite | Le cercle de 17 m : ne pas y toucher |
| Composition | L'abeille ne descend à moins de 4 m que dans la moitié avant de la cour : l'auberge tournée avance, et `raiseTops` garde du champ autour | À juger en jeu |
| Échelle | Un vrai arbre du référentiel, à grosses facettes, au tout premier plan devant le portail | Commun à la ligne : question pour OshOEz |
| Couleur | Vraie lavande voisine : violet vif, comme du plastique, à côté de celle du village, plus sombre | Commune à la ligne : question pour OshOEz |
| Couleur | Toits orange uni, ceux de la photo sont plus clairs et mêlés | Réglage de texture commun aux quatre pièces : à montrer à OshOEz avant de recuire |
| Couleur | Réglé : porte bleue, `#555381` à l'écran contre `#595b89` sur la photo | Aucune |
| Lumière | Façade de l'auberge à l'ombre à midi ; au soleil du matin, elle a la couleur de la photo | Capturer avec `--ciel soleil@6` (heure UTC) |
| Lumière de nuit | Village réglé. Le ciel violet reste | OshOEz : on n'y touche pas |
| Neige | Réglé : deux pierres de seuil cachent les faces qui blanchissaient dans la porte de l'auberge | Aucune |

Ajouts du comparateur, au tour 2 :

| | Constat | Correction |
|---|---|---|
| Pose | La terre est dessinée 0,12 m au-dessus du terrain (`LIFT`), et tout ce qui s'y pose part du terrain : murets, bordures, touffes, bancs et pots y sont enfoncés de 12 à 15 cm | A |
| Matière | Hachures obliques, toutes dans le même sens, sur les pierres des murets et sur le bois : grain étiré | D |
| Façade | Les deux maisons ont la même façade, au bleu de la porte près | Aucune : la charrette et l'auvent les distinguent assez |
| Arrière | Le mur arrière de l'auberge est nu et flou | Aucune : elle arrive par l'avant |

## Les corrections du dernier passage

**Faites toutes les cinq, au tour 3.** Choix de l'agent pour tenir le budget : bordures de massif en une assise, blé du n° 37 réduit de moitié, amandiers et buissons un peu moins feuillus, murets, bancs, pots et charrette sans ombre portée.

Dans l'ordre. Lignes contrôlées contre le vrai terrain par un calcul : aucune culture, plante ou maison touchée. Il ne reste qu'environ 1 100 triangles sous la limite : B et C en demandent environ 1 000
(estimé, pas mesuré). Si cela déborde, réduire le blé du n° 37, que la photo montre à peine.

**A. Poser les objets sur la terre, pas dessous** (n° 4, 9, 19, 40). Dans `dress()` de `build/dressing.ts`, ajouter `LIFT` à la hauteur du sol là où un `yard` ou un `path` le couvre, pour `on` et pour ceux
qui appellent `ground.height` : `stones`, `rubble`, `bed`, `fence`, `gate`. Le « bol » de nuit est la part d'un buisson qui reste sous la nappe `pool`, à 0,14 m. Il faut donc aussi de la terre sous ces buissons :
avancer le bord avant de la cour jusqu'au chemin, et poser un `path` de 1,6 m sous la haie. Cela retire la bande d'herbe pâle du n° 3.

**B. Étager le massif droit** (n° 8). Garder le muret `P8`. Remplacer son `bed` par un lit bas devant (0,6 m), un muret de 0,35 m derrière, un lit haut (1 m) au-dessus, et un lit de 0,9 m
le long de la maison de droite.

**C. Semer le blé à droite de la haie** (n° 18). Un `wheatField` de plus, rangs à 35°.

**D. Remettre le grain des pierres droit.** Dans `dressed` de `scene/materials.ts`, `across` mélange x, y et z : sur les murs tournés vers l'avant, il ne varie presque plus dans un sens. Technique :
**triplanar mapping**, trois lectures (xy, zy, xz) pesées par la normale.

**E. Deux lumières** (n° 29, 30). Lampes (5 ; −1,6) et (4,2 ; 1,6) à passer en (3,6 ; −2,2) et (6,4 ; 1,3), au pied du massif droit. Aux deux maisons, une vitre `panes` de 0,46 × 0,5 m, deux rangs, devant la petite
fenêtre de façade, vers (1 ; z 2,17 ; y 1,25), à caler sur le modèle ; et la portée de la lampe `[1, 1.7, 2.15, 1]` de `styles.ts` ramenée à 0,6.

```json
{
"A cour, bord avant (remplace les points de [7,14.6] a [-14.2,8.8], et [-15,2.4])": [[7,14.6],[1,14.6],[-5,14.5],[-10.3,13.8],[-14.4,12.1],[-16.9,9.1],[-17.3,5.2],[-16.5,1.2]],
"A terre sous la haie": [[9,14.8],[10.8,16.9],[12.2,19.2],[13,21.8],[13.1,23.2]],
"B lit bas": [[4.8,-3.4],[4.4,-1.7],[5.3,0],[7,0.6],[8.3,-0.1],[8.5,-1],[7,-0.8],[5.9,-1.6],[5.6,-3.2]],
"B muret haut": [[5.7,-3.6],[6,-1.8],[7,-1.1],[8.6,-1.3]],
"B lit haut": [[6,-3.8],[6.3,-2],[7.1,-1.4],[8.7,-1.6],[8.8,-2.6],[7,-4]],
"B lit de la maison": [[8.9,-0.3],[9.2,-1.1],[10,-2.8],[10.8,-4.5],[10,-4.9],[9,-3]],
"C ble de droite": [[12.2,14.4],[16.8,14.2],[15.8,18],[14.7,22],[14.2,23.8],[13.2,27],[12.3,29.3],[11.6,29],[12.6,26],[13.9,23.4],[13.9,21.6],[13.5,19.6],[12.6,17.6],[11.8,16]]
}
```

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
| 2, 2026-12-28 | 3 forts, tous partiels (n° 8, 18, 30) ; 2 moyens (21, 39) ; 2 faibles (37, 40) ; aucun absent hors écartés | 32 présents, 7 partiels, 3 écartés, sur 42 lignes ; quatre présents ont un défaut de pose ou de lumière (n° 4, 9, 19, 29) | habillage : 47 297 triangles, ombres comprises, et 5 appels ; vue la plus lourde près du village : 448 859 et 138 |
| 3, 2026-12-28, vu par qui l'a construit | 0 fort ; partiels : n° 21, 37, 39 | 36 présents, 3 partiels, 3 écartés, sur 42 lignes | habillage : 36 456 triangles, ombres comprises, et 5 appels ; vue la plus lourde à moins de 420 m : 444 913 triangles, jamais plus de 135 appels (2,4 millions de vues) |
