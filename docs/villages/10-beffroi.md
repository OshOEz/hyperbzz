# L'Écluse du Beffroi (10-beffroi) : fiche d'habillage

Ce que montre la photo, ce que montre le jeu, et le sort de chaque écart. Tenue par le skill `creer-village`. Étapes 1 et 3 faites le 2026-12-29 ; rien n'est posé dans le jeu. Sauf mention contraire, les sorts sont des choix de l'agent.

- **Ligne et lieu** : halte de `lille-amiens` ; à choisir à l'étape 2. Deux lieux sont déjà notés dans [lieux.md](lieux.md), la langue de terre du canal de la Deûle en tête
- **Bâtiments** (pièce, modèle, crédits) : les quatre pièces refaites d'après la photo, plus une seconde maison ; `village-beffroi-{auberge,tour,maison,maison-longue,ecluse}.glb`, vus sur leurs quatre côtés. 170 crédits dépensés
- **Dernière comparaison** : aucune

## Les pièces

Ouvertes de jour, en pleine taille. Aucune n'est coupée : murs entiers, pieds plats.

| Pièce | Face à la photo | Image retenue | Crédits |
|---|---|---|---|
| 01 Auberge des Pignons | six arches, trois pignons, mais celui du milieu bien plus large, sept fenêtres grises à l'étage au lieu de six bleues, ni lucarnes ni fenêtres sous le porche, trois cheminées au lieu de cinq | refaite, puis réparée à la main, `auberge-opaque.png` | 4 + 30 |
| 02 Beffroi d'envol | mêmes baies, mais soubassement deux fois trop bas et droit, brique plus orange | refaite, `tour-opaque.png` | 4 + 30 |
| 03 Maison de quai | il manque la large cheminée au sommet du pignon, la petite fenêtre haute, la lucarne, la fenêtre de côté et le bleu des croisées | refaite, `maison-opaque.png` | 4 + 30 |
| 04 Écluse et porte | porte à un seul panneau, deux fois trop étroite ; piles trop massives | refaite, `ecluse-opaque.png` | 4 + 30 |
| Maison longue (nouvelle) | long mur à fenêtres, toit d'ardoise parallèle au quai, avancée à pignon et tuiles orange | faite d'après la rive droite, `maison-longue-opaque.png` | 4 + 30 |
| **Total** | | | **170** |

Les images sont refaites avec `image_to_image`, modèle `nano-banana-3`, depuis la photo recadrée (`*-cadrage.png`), une fois chacune.
Le détourage avait mangé les six fenêtres de l'auberge et le fond du porche : les vitres ont été reprises de la photo, le mur du fond et ses fenêtres redessinés derrière les arches.

**Les deux sortes de maisons.** La photo en montre une douzaine : sept à pignon sur l'eau, cinq à long toit parallèle au quai. Des deux sortes, une est proche de l'appareil : la maison à porte bleue à gauche, la rangée de droite. D'où deux modèles.

### Les modèles

| Modèle | Largeur × hauteur × profondeur | Triangles (limite) | Poids | Porte |
|---|---|---|---|---|
| `village-beffroi-auberge.glb` | 15,98 × 12,00 × 11,96 m | 7 998 (8 000) | 972 Ko | 1,6 m, sous la quatrième arche |
| `village-beffroi-tour.glb` | 4,41 × 21,00 × 4,44 m | 3 996 (4 000) | 663 Ko | aucune, comme sur la photo |
| `village-beffroi-maison.glb` | 4,55 × 8,00 × 4,19 m | 2 000 (2 000) | 628 Ko | 1,6 m, imposte en plus |
| `village-beffroi-maison-longue.glb` | 11,58 × 9,40 × 6,46 m | 1 994 (2 000) | 612 Ko | 1,6 m, imposte en plus |
| `village-beffroi-ecluse.glb` | 9,09 × 4,70 × 3,79 m, du niveau de l'eau au haut des poteaux | 3 000 (3 000) | 624 Ko | porte d'eau de 3,8 × 3,4 m |

Toutes les façades regardent +Z. Les hauteurs se tiennent entre elles comme sur la photo, à l'œil, l'horizon servant de mesure ; la plus petite échelle qui donne une porte de 1,6 m à l'auberge.

- **Auberge** : façade à z 5,8, mur du fond du porche à z 1,4. Arches de 2,9 m de haut, centrées à x −6,1, −3,7, −1,2, 1,2, 3,7 et 6,1 ; porte à x 0,7. Six fenêtres bleues de l'étage à y 4,9, x −6,1, −3,9, −1,4, 1,3, 3,8 et 6 ; trois fenêtres de pignon à y 7,9, x −5,2, 0 et 5,2. Dos à trois pignons.
- **Tour** : quatre faces pareilles. Chambre des cloches ouverte de part en part, de y 13,1 à 15,3, deux cloches dedans ; galerie de pierre de y 10,7 à 12,5, face à z 2,1 ; deux meurtrières par face, y 4,5 et 7,9 ; soubassement de 2,3 m.
- **Maison** : façade à z 2 ; porte à x −0,8 ; fenêtre du bas à x 1, y 1,5 ; fenêtre de l'étage à x 0, y 3,7 ; petite fenêtre à y 5,3. Lucarne et fenêtre sur le côté gauche. Dos et côté droit nus.
- **Maison longue** : mur à z 2,2, avancée à z 3,1 et x 1,4 à 4,4 ; porte à x 2,9 ; quatre fenêtres à x −3,8 et −0,2, y 1,4 et 4 ; fenêtre de l'avancée à y 4. Six fenêtres au dos, pignons nus.
- **Écluse** : porte à z 0,4, de x −2,1 à 1,8 ; pile gauche jusqu'à z 1,9 ; pile droite jusqu'à z 1,6, marches à droite. Le niveau 0 est l'eau, pas le quai.

Aucun toit n'a été recoloré : l'ardoise n'est pas de la tuile, et `tuiles.mjs` ne touche que le rouge. Moyennes comparées, en RVB, sur la photo puis sur la texture : brique de l'auberge 134-89-65 et 144-88-58, ardoise 66-68-74 et 55-61-69, pierre 171-146-121 et 169-150-129 ; brique du beffroi 134-89-65 et 120-74-55.

### Ce qui s'écarte encore de la photo

| Modèle | Écart | Effet | Correction proposée |
|---|---|---|---|
| Auberge | profondeur de 12 m ; 7 à 9 m sur la photo, estimés à l'œil | moyen | `scale` en profondeur vers 0,7, réglé par l'Architecte |
| Auberge | sur le côté droit, visible de l'appareil, la fenêtre du bas près de la façade est un trou qui donne dans le porche | moyen | une vitre (`pane`) de 1,3 × 1,2 m |
| Auberge | deux bourrelets de pierre courbes entre les fenêtres des deux côtés | faible | un buisson ou une treille devant |
| Auberge | brique tachetée de près, joints perdus à la cuisson | faible | aucune ; à revoir dans le jeu |
| Auberge | côté gauche ouvert par une grande arche | faible | la maison voisine le cache |
| Beffroi | brique 10 % plus sombre ; pointe du toit épaissie | faible | `tint` |
| Maison | fente de 6 cm sous la cheminée, on voit le ciel au travers | faible | la pente du toit la cache depuis l'appareil |
| Maison | ni lierre ni murs patinés | faible | n° 9 |
| Maison longue | un seul modèle pour cinq maisons ; celles de la photo ont des enduits, des longueurs et des toits différents | moyen | `scale` en longueur et `tint`, un enduit ocre pour celle du milieu |
| Écluse | les deux piles ont des fers fins en moins au-dessus de la porte : la simplification en faisait des pointes, ils ont été retirés | faible | aucune |
| Écluse | bois plus sombre | faible | lampes du n° 53 |
| Écluse | la porte ne peut pas être séparée avec `--cut`, qui coupe en profondeur : elle est entre les piles | faible | n° 52 |

## Le lieu : ce que la photo exige

À vérifier à l'étape 2 sur les vrais carreaux ; `lieux.md` a déjà mesuré deux lieux.

1. **De l'eau sur trois côtés de la place**, et partout au même niveau à l'œil : un bras étroit à gauche, un bassin devant, un long canal droit à droite, une quatrième eau derrière le beffroi.
2. **Un canal rectiligne** qui part du bassin et file jusqu'à l'horizon, au fond à droite.
3. **Un pays parfaitement plat**, vert : prés clairs, haies, arbres isolés, un rideau de bois continu à l'horizon. Aucune colline.
4. **Un quai haut d'environ 1,8 m** au-dessus de l'eau ; deux rives bâties en face, à gauche et à droite.
5. **Ni ville, ni route, ni usine.** L'horizon passe au-dessus du faîte de l'auberge, sous la galerie du beffroi.
6. **Une lumière grise et douce**, ciel couvert ; un peu plus de clarté à droite.

### L'eau

| Bras | Où, sur la photo | Largeur, à l'œil | Ce qui le borde |
|---|---|---|---|
| A. Bras de gauche | du fond (165, 390) au bassin (700, 700) | 6 à 8 m | quai de pierre de la place à droite, en bois plus loin ; quai de la maison à porte bleue à gauche |
| B. Bassin | tout le bas, de (280, 860) à (1 170, 860) | 12 m et plus | quais de pierre, algues vertes en surface |
| C. Grand canal | de (950, 500) à l'horizon (1 440, 195) | 12 à 15 m | place et terrasse du treuil à gauche, berge d'herbe à droite |
| D. Petit bras de droite | (1 370–1 536, 610–770) | 3 à 4 m | presqu'île herbue à gauche, quai de bois et barques à droite |
| E. Eau du fond | (840–1 100, 250–285) | 10 m | prés ; rejoint sans doute C derrière la terrasse |

L'écluse tient entre B et C ; un filet d'écume passe sous la porte. Les bras A et D ont l'air de rejoindre B ; la jonction de D est cachée par l'arbre.

### Les niveaux visibles

De haut en bas, lus à l'œil, en pixels de la photo de 1 536 px. **À mesurer par l'Architecte.**

| Niveau | Ce qu'il porte | Ce qui le tient |
|---|---|---|
| Terrasse du treuil, 2 m environ au-dessus de la place | treuil de bois, garde-corps (955–1 265, 265–355) | mur de pierre d'appareil sur trois côtés, deux volées de marches (1 025–1 095, 295–345) |
| Haut des piles de l'écluse, 1,3 m au-dessus de la place | poteaux, lanternes | les piles du modèle, cinq marches à droite, quelques-unes à gauche |
| Place, 1,8 m au-dessus de l'eau | auberge, beffroi, quais ; à la même hauteur, le quai de gauche et la presqu'île de droite | murs de quai verticaux, gros blocs à couronnement |
| Chemin des maisons du fond et rive droite | rangées de maisons, jardins | quai de bois bas, pieux |
| Eau | bras A à E | — |

## L'organisation

*À écrire par l'Architecte (étape 4).*

## Le plan

*À écrire par l'Architecte (étape 4).*

## Les matières

*À mesurer par l'Architecte (étape 4).* La fiche PDF donne cette palette : brique rouge `#9A5040`, grès clair `#C7B397`, ardoise `#465463`, bleu de vanne `#39556A`, vert canal `#546E62`. Relevé sur la photo : brique `#865941` à `#A16B4E`, pierre `#AB9279` à `#BA9F83`, ardoise `#424852`, pierre de l'écluse `#A08D79`.

## Les éléments

OshOEz, le 2026-12-28 : quand la photo et le vrai terrain se contredisent, la photo gagne. Aucune ligne n'est donc écartée à cause du lieu.
`Genre` : une forme de `build/dressing.ts`, existante ou à écrire. Les tailles sont lues à l'œil ; l'Architecte les remesure.

### Les bâtiments

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Grande auberge à trois pignons et six arches | (418–785, 178–437) | jour | absent | fort | réutiliser | modèle `auberge`, une fois | non | à faire |
| 2 | Beffroi carré, seul au milieu de la place | (865–965, 17–388) | jour | absent | fort | réutiliser | modèle `tour`, une fois, à droite de l'auberge et un peu derrière, une arête vers l'appareil | non | à faire |
| 3 | Maison à porte bleue, au premier plan à gauche | (55–230, 358–710) | jour | absent | fort | réutiliser | modèle `maison`, une fois | non | à faire |
| 4 | Maison derrière elle, pignon couvert de lierre, long toit d'ardoise ; bout d'une troisième à tuiles rouges | (0–130, 335–500), (0–50, 285–345) | jour | absent | fort | réutiliser | `maison` une ou deux fois, `maison-longue` pour le toit | non | à faire |
| 5 | Petite maison à pignon contre l'auberge, lucarne sur le côté | (318–418, 275–405) | jour | absent | fort | réutiliser | `maison` ; sans la cheminée du pignon sur la photo | non | à faire |
| 6 | Haute maison à pignon et deux longs toits, un de tuiles rouges, un d'ardoise | (225–410, 203–375) | jour | absent | fort | réutiliser | `maison` agrandie de moitié, `maison-longue` derrière | non | à faire |
| 7 | Trois maisons mitoyennes à lucarnes, tout au fond | (110–240, 217–350) | jour | absent | moyen | réutiliser | `maison-longue` deux fois, en enfilade | non | à faire |
| 8 | Rangée de la rive droite : trois pignons à gradins, tuiles orange, long toit d'ardoise, grosse cheminée | (1 357–1 536, 272–670) | jour | absent | fort | réutiliser | `maison-longue` deux fois, `maison` au bout, coupée par le bord de la photo | non | à faire |
| 9 | Lierre et vigne sur les murs et les pignons | (30–130, 355–470), (175–225, 290–350), (1 378, 430–560) | jour | absent | moyen | réutiliser | genre `vine` | non | à faire |
| 10 | Jardinières aux fenêtres de l'auberge et de la rive droite | (435–715, 345–355), (1 370–1 520) | jour | absent ; peintes dans la texture de l'auberge | moyen | réutiliser | `tuft` et `bush` de 0,2 m au pied des vitres | non | à faire |

### L'écluse, l'eau et les quais

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 11 | Écluse : porte à deux panneaux, poutre, deux piles, marches | (762–1 057, 490–710) | jour | absent | fort | réutiliser | modèle `ecluse`, une fois, pied au niveau de l'eau | non | à faire |
| 12 | Eau sombre, vert-bleu, ridée, qui reflète murs et maisons | bras A à E | jour et nuit | partiel : l'eau du moteur, là où le vrai lieu en a | fort | code | creuser les bras manquants et y mettre l'eau du moteur : le village n'a aujourd'hui aucun genre pour l'eau | oui | à faire |
| 13 | Algues et mousse au pied des murs, nappes vertes en surface | (620–700, 640–660), (850–960, 660–700), (1 100–1 180, 740–800) | jour | absent | faible | code | aplats vert-jaune sur l'eau, teinte verte au bas des murs | non | à faire |
| 14 | Filet d'écume sous la porte | (800–920, 645–690) | jour et nuit | absent | faible | code | un aplat blanc translucide, animé | oui | à faire |
| 15 | Murs de quai en gros blocs à couronnement, un angle arrondi à gauche | (330–762, 470–655), (510, 690–800), (1 000–1 260, 590–770), (950–1 040, 420–490) | jour | absent | fort | réutiliser | genre `wall`, 1,8 m, du niveau de l'eau à la place | non | à faire |
| 16 | Quais de bois : planches, pieux, lisse | (165–330, 380–475), (1 040–1 200, 345–430), (1 365–1 536, 610–700), (90–270, 780–864) | jour | absent | fort | code | genre à écrire : planches debout, un pieu tous les 1,5 m | oui | à faire |
| 17 | Deux grands pieux et une petite vanne de bois, au tout premier plan | (270–357, 727–864) | jour | absent | fort | code | deux `rod` de 0,3 m et des planches | non | à faire |
| 18 | Bollards de fonte noire, une quinzaine | (650, 542), (1 192, 590), (1 191, 655), (883, 485), (1 070, 380), plus petits le long du quai | jour | absent | fort | code | un cylindre à tête ronde, 0,4 à 0,7 m | non | à faire |
| 19 | Deux barques de bois amarrées, bout à bout | (1 410–1 512, 635–715) | jour | absent | fort | code | genre à écrire : coque de 3 m, bancs, posée sur l'eau | oui | à faire |
| 20 | Presqu'île de droite : dallage à motifs, puis herbe | (1 050–1 280, 565–680), (1 170–1 536, 690–864) | jour | absent | fort | réutiliser | `terrace` et `yard` au niveau de la place | non | à faire |
| 21 | Plante d'eau retombante à l'angle du quai | (890–950, 455–510) | jour | absent | faible | réutiliser | `bush` de 1 m et `tuft` | non | à faire |

### La place

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 22 | Pavés gris-bleu et bandes de pierre claire en losanges | (380–1 200, 370–590) | jour | absent | fort | code | genre `yard` pour le fond ; les bandes claires, une dizaine, en `path` étroits | oui | à faire |
| 23 | Trottoir de dalles claires devant et à droite de l'auberge | (400–800, 400–450) | jour | absent | moyen | réutiliser | `yard` clair, 1,5 m de large | non | à faire |
| 24 | Six tables et leurs bancs, une par arche | (445–710, 408–432) | jour et nuit | absent | fort | code | genre `table` et deux `bench` sous chaque arche | non | à faire |
| 25 | Quatre bacs carrés de bois, fleuris | (392, 432), (531, 485), (692, 443), (981, 418) | jour | absent | fort | code | caisse de 0,8 m en `rod`, `bush` et fleurs roses | non | à faire |
| 26 | Pots et tonnelets fleuris au pied de chaque pilier et du côté droit | (422–745, 425–440), (742–778, 385–435) | jour | absent | fort | réutiliser | genre `pot`, une douzaine, 0,4 à 0,6 m | non | à faire |
| 27 | Deux îlots d'herbe ronds, un arbre, des pierres et des fleurs, de part et d'autre du beffroi | (770–865, 235–365), (955–1 050, 290–370) | jour | absent | fort | réutiliser | `yard` vert, arbre de 5 et 3,5 m, `bush`, `rubble` | non | à faire |
| 28 | Sentiers de terre qui contournent les îlots | (830–880, 310–360), (1 030–1 090, 340–370) | jour | absent | moyen | réutiliser | genre `path` | non | à faire |
| 29 | Petit appareil de fer au bord du quai, potence ou pompe | (1 010, 405) | jour | absent | faible | code | trois `rod`, 0,8 m | non | à faire |

### La terrasse du treuil

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 30 | Terrasse de pierre, 2 m de haut, dessus de terre | (955–1 265, 270–355) | jour | absent | fort | réutiliser | genres `terrace` et `wall` | non | à faire |
| 31 | Grand treuil de bois : deux chevalets, longue poutre, tambours et roues dentées | (1 022–1 163, 225–283) | jour | absent | fort | code | version simple en `rod` : deux poteaux de 3 m, contrefiches, poutre de 8 m, deux tambours | oui | à faire |
| 32 | Garde-corps de bois tout autour | (955–1 250, 263–300) | jour | absent | moyen | réutiliser | genre `fence`, 0,9 m | non | à faire |
| 33 | Double volée de marches, muret au milieu | (1 022–1 095, 295–345) | jour | absent | fort | réutiliser | genre `step`, dix par volée | non | à faire |
| 34 | Estacade de bois et petites marches au bord du grand canal | (1 180–1 265, 295–370) | jour | absent | moyen | code | comme le n° 16, en plus haut, avec une rampe | oui | à faire |

### Les rives et les jardins

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 35 | Quai de gauche : dalles, losanges de pavés, bord arrondi | (0–510, 590–790) | jour | absent | fort | réutiliser | comme le n° 22 | non | à faire |
| 36 | Jardinet clos : barrière basse, portillon, deux arbustes | (228–365, 515–690) | jour | absent | fort | réutiliser | `fence` de 0,8 m, `gate`, deux arbres de 2,5 m, haie en `bush` | non | à faire |
| 37 | Bac de roses contre la maison, pots fleuris près de la porte | (10–85, 655–720), (165–230, 670–710) | jour | absent | fort | réutiliser | `bush` à fleurs roses, `pot` | non | à faire |
| 38 | Arbre contre la maison, à gauche | (0–60, 505–665) | jour | absent | fort | réutiliser | arbre de 4 m | non | à faire |
| 39 | Herbes hautes et fleurs, bas à gauche et bas à droite | (0–250, 730–864), (1 170–1 536, 680–864) | jour | absent | fort | réutiliser | `tuft` serrés, `bush`, fleurs blanches et jaunes ; le premier plan | non | à faire |
| 40 | Arbuste isolé et massif blanc sur la presqu'île | (1 255–1 390, 560–740) | jour | absent | fort | réutiliser | arbre de 3,5 m, `bush` à fleurs blanches | non | à faire |
| 41 | Haies et jardins au pied des maisons du fond, un arbre rond devant | (150–420, 340–425), (262–325, 275–375) | jour | absent | fort | réutiliser | une vingtaine de `bush`, un arbre de 5 m | non | à faire |
| 42 | Chemin pavé du fond, puis chemin de terre vers les prés | (60–420, 300–420) | jour | absent | moyen | réutiliser | genre `path` | non | à faire |
| 43 | Rive droite : chemin de halage, berge d'herbe, buissons, piquets | (1 160–1 450, 200–600) | jour | absent | fort | réutiliser | `path`, `bush`, `tuft` | non | à faire |
| 44 | Massifs et pots devant les maisons de droite | (1 320–1 500, 455–650) | jour | absent | moyen | réutiliser | `bush`, `pot` | non | à faire |
| 45 | Sentier et petite silhouette au bout de la terrasse | (1 297, 240) | jour | absent | faible | écarté | un promeneur : le village est peuplé d'abeilles ; le sentier suit le n° 28 | non | écarté |

### Le lointain

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 46 | Prés plats vert clair, haies en lignes | (0–1 536, 185–260) | jour | partiel : les vrais champs | fort | réutiliser | `land.crops` en herbe, haies en `bush` | non | à faire |
| 47 | Grands arbres ronds derrière les maisons et l'auberge, cinq ou six | (0–480, 150–300) | jour | partiel : les vrais arbres | fort | réutiliser | arbres de 10 à 14 m | non | à faire |
| 48 | Arbres alignés le long du grand canal, haie basse sur la berge | (1 165–1 440, 170–290) | jour | partiel | fort | réutiliser | arbres de 8 m tous les 12 m, `bush` | non | à faire |
| 49 | Rideau de bois continu à l'horizon, bleui par la brume | (0–1 536, 160–195) | jour | partiel : à vérifier | fort | réutiliser | le lointain du moteur | non | à faire |
| 50 | Pont ou digue au bout du canal | (1 395–1 465, 190–212) | jour | absent | faible | plus tard | invisible à cette distance dans le jeu ; à revoir si le vrai canal est masqué | non | à faire |
| 51 | Ciel gris, nuages pommelés | tout le haut | jour | absent : ciel du jeu | moyen | écarté | le ciel est commun à toute la ligne, comme décidé par OshOEz pour la nuit le 2026-12-28 | non | écarté |

### Ce qui bouge, et la nuit

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 52 | La porte de l'écluse coulisse (fiche PDF : « peut coulisser si elle est séparée ») | (840–930, 530–670) | jour et nuit | absent | faible | plus tard | séparer la porte par une boîte et non un plan : `batiment.mjs` ne sait pas le faire | non | à faire |
| 53 | Deux lanternes sur les poteaux de l'écluse, une lueur derrière la pile gauche | (827, 492), (945, 518), (795, 517) | nuit | absent | fort | réutiliser | trois `bulbs`, deux `lamp` | non | à faire |
| 54 | Chambre des cloches embrasée, galerie éclairée par-dessous | (875–955, 97–155), (867–965, 155–210) | nuit | absent | fort | réutiliser | deux `lamp` fortes à y 14, une sous la galerie, `glow` dans les baies | non | à faire |
| 55 | Points de lumière sur les arêtes du toit et de la galerie, un à la pointe | (916, 10), (903–933, 43), (885–942, 68), (960, 100), (965, 157) | nuit | absent | moyen | réutiliser | une dizaine de `bulbs` | non | à faire |
| 56 | Porche doré : une lanterne par arche, sept entre les arches | (450–740, 372–390) | nuit | absent | fort | réutiliser | treize `bulbs`, six `lamp`, `spill` sur le trottoir | non | à faire |
| 57 | Fenêtres de l'auberge allumées : six à l'étage, trois aux pignons, une lucarne | (435–715, 310–350), (460–695, 250–282), (520, 232) | nuit | absent | fort | réutiliser | dix `pane` | non | à faire |
| 58 | Lampe au coin droit de l'auberge | (768, 353) | nuit | absent | faible | réutiliser | `bulbs` | non | à faire |
| 59 | Maison à porte bleue : lanterne à gauche de la porte, trois fenêtres, lampe du portillon | (93, 620), (155, 545), (190, 630), (152, 478), (346, 642) | nuit | absent | fort | réutiliser | deux `bulbs`, deux `lamp`, trois `pane`, `spill` | non | à faire |
| 60 | Maisons du fond : cinq ou six appliques, une dizaine de fenêtres | (110–420, 285–395) | nuit | absent | fort | réutiliser | `bulbs`, `pane`, trois `lamp` | non | à faire |
| 61 | Rive droite : cinq lanternes, quatre fenêtres | (1 353, 438), (1 408, 500), (1 440, 525), (1 492, 578), (1 525, 592) | nuit | absent | fort | réutiliser | `bulbs`, `pane`, trois `lamp` | non | à faire |
| 62 | Terrasse : lampe sur chaque poteau du garde-corps, trois sur le treuil, marches éclairées | (960–1 250, 265–285), (1 047, 228), (1 085, 226), (1 140, 228), (1 030, 300) | nuit | absent | fort | réutiliser | une quinzaine de `bulbs`, deux `lamp` | non | à faire |
| 63 | Balises le long du grand canal, sur les deux rives, jusqu'à l'horizon | (1 310–1 410, 195–240), (1 310–1 455, 190–415) | nuit | absent | fort | réutiliser | `bulbs` tous les 8 m, une vingtaine | non | à faire |
| 64 | Longs reflets dorés dans les trois eaux | (220–300, 440–520), (440–740, 560–860), (800, 680–860), (945, 730–820), (1 020–1 330, 270–520), (1 400, 690–730) | nuit | à vérifier : le reflet des lampes sur l'eau du moteur | fort | code | si l'eau ne reflète pas les lampes : une traînée verticale en `glow` sous chaque lampe, ondulée. La fiche PDF y tient | oui | à faire |
| 65 | Ciel bleu nuit, nuages lourds | tout le haut | nuit | absent : ciel violet | moyen | écarté | OshOEz, le 2026-12-28 : le ciel de nuit du jeu reste tel quel, commun à toute la ligne | non | écarté |

## Les places

Aucune place n'est écrite : elles se mesurent aux étapes 2 et 4. Ce que la photo impose :

- la vue est prise de haut, au-dessus du bassin, face à la pointe de la place ; l'horizon passe au-dessus du faîte de l'auberge, seul le beffroi le dépasse ;
- l'auberge est au fond de la place, façade vers l'appareil, son côté droit visible ;
- le beffroi est seul, à droite de l'auberge et un peu derrière, une arête vers l'appareil : rien ne le touche ;
- la terrasse du treuil est derrière le beffroi, à droite, au bord du grand canal ;
- l'écluse est à la pointe avant droite de la place, entre le bassin et le grand canal, porte vers l'appareil ;
- la maison à porte bleue est sur l'autre rive du bras de gauche, au tout premier plan ; la rangée de droite sur l'autre rive du grand canal, coupée par le bord ;
- les maisons du fond suivent le bras de gauche, en file, jusqu'à l'auberge ;
- la place reste vide au milieu.

```json
{}
```

## Ce qui jure, sans être un manque

| | Constat, avant le placement | Correction |
|---|---|---|
| Échelle | Une porte de 1,6 m donne une auberge de 12 m et un beffroi de 21 m, contre 5 à 6 m et 10 à 16 m dans les autres villages | L'Architecte tranche avec `scale` ; réduire tout ensemble garde la photo, mais les portes passent sous 1,6 m |
| Taille | La place, les deux rives et les maisons dépassent de loin le cercle de 17 m | La photo a le droit de dépasser |
| Budget | Les cinq modèles une fois : 19 000 triangles ; avec une douzaine de maisons, environ 39 000 avant l'habillage | Une version allégée des maisons du fond |
| Textures | La maison a de grosses briques, l'auberge et la maison longue de petites | Ne pas agrandir la maison de plus de moitié |

## Plus tard, par Meshy

| N° | Élément | Image à fournir ou à générer | Crédits estimés | Autres villages qui s'en serviraient |
|---|---|---|---|---|
| 31 | Grand treuil de bois | recadrage (1 022–1 163, 225–283), très petit : à redessiner d'abord | 34 | les ports et les carrières |
| 19 | Barque | recadrage (1 410–1 512, 635–715) | 34 | tout village au bord de l'eau |

## Ce qui n'est pas vérifié

- Les modèles n'ont été vus que dans `facades.mjs`, pas dans le jeu.
- Les niveaux, les tailles, la largeur des bras d'eau et les nombres sont lus à l'œil : l'Architecte les mesure.
- Les lieux de `lieux.md` n'ont pas été confrontés à cette liste.
- Le moteur n'a pas été essayé avec une eau creusée au milieu d'un village, ni avec le reflet des lampes.

## Les tours

| Tour | Manques d'effet fort | Faits | Triangles et appels de dessin |
|---|---|---|---|
| Aucun : inventaire et cinq bâtiments, le 2026-12-29 | | | |
