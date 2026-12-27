# Rapport : les accessoires sur l'abeille en vol

Branche `feat/accessoires`, arbre `/data/Hyperbzz-plateau`, base `8012465`. Rien n'est poussé.

**Les 25 accessoires que le jeu sait poser ont été regardés et repris un par un.** 1 était bien placé d'emblée, 23 sont corrigés, 1 modèle est à refaire : les bottes.

## Ce qu'il faut regarder

Dossier : `/data/Hyperbzz-plateau/fabrique/bruts/accessoires/` (hors du dépôt).

| Planches | Dossier |
|---|---|
| **Après, en grand** : vue du jeu, vue de la malle, face | `apres/allure/` |
| **Après, cinq tenues complètes** | `apres/tenues-allure/tenues.png` |
| Avant, les mêmes vues, même lumière | `avant/allure/` |
| Sept angles, puis cadrage serré (`-pres`) | `avant/`, `apres/` |
| **Dans le vrai jeu** : la Malle ouverte, puis le vol | `apres/jeu/` |
| Les 20 couples chapeau et lunettes ou masque | `apres/tete/` |
| Ailes en haut et en bas, virages, surplace, café, sommeil | `apres/poses-A` à `E`, `apres/repos-A` à `E`, `dos`, `planches`, `mains`, `pieds`, `buste` |

## La cause commune

Tous les points d'accroche étaient 10 cm trop en arrière. Ils se cherchent sur la surface de l'abeille, mais three.js lisait encore le corps là où il était avant que
le squelette le recentre. Une ligne corrigée, `moteur/src/bee/gear.ts:65`, et la moitié des défauts disparaît : jambes devant les bottes, masque dans le visage,
poitrine à travers la doudoune.

## Tous les objets

| Objet | Ancre | Avant | Corrigé pour ce qui traverse | Changé pour l'allure | Allure | Sous la peau | Écart médian, cm | Ailes : avant → première passe → tour 2 (instants, cm) | Verdict |
|---|---|---|---|---|---|---|---|---|---|
| canotier | head | trop petit, posé comme un couvercle | antennes sorties | 1,05 → 1,35, descendu, penché de 9° | chic, il habille la tête | 12 % → 16 % | 6,8 → 6,1 | jamais | **corrigé** |
| casquette | head | front et antennes dans la calotte | antennes sorties, avancée | descendue, penchée de 6°, visière tournée de 12° | très bien | 7 % → 6 % | 12,3 → 10,1 | 5/10, 1,8 → 6/10, 1,9 → 0 | **corrigé** |
| bob | head | boules des antennes prises | antennes sorties | descendu, penché de 6° | très bien | 16 % → 15 % | 12,4 → 10,4 | 5/10, 6,4 → 9/10, 4,8 → **1/10, 0,4** | **corrigé** |
| bonnet-pompon | head | front à travers le revers | antennes sorties, relevé | descendu aux yeux, penché de 7° | très bien | 20 % → 22 % | 8,5 → 6,8 | 4/10, 4,4 → 5/10, 2,2 → 0 | **corrigé** |
| couronne-miel | head | front à travers le bandeau | antennes entre les pointes | penchée de 12°, un peu plus grande | très bien, espiègle | 18 % → 19 % | 8,7 → 6,1 | jamais | **corrigé** |
| casque-scooter | head | tête à travers un côté | antennes sorties, centré | rien : un casque se porte droit | très bien | 19 % → 22 % | 6,1 → 4,6 | 10/10, 5,0 → 10/10, 4,7 → **9/10, 2,0** | **corrigé** |
| casque-velo | head | trop en arrière | antennes sorties, centré | descendu, 1,5 → 1,55 | bien | 7 % → 3 % | 11,2 → 9,4 | 5/10, 3,2 → 6/10, 3,1 → 0 | **corrigé** |
| masque-concombre | face | englouti dans le visage | sorti du visage | rondelles face aux yeux | très bien, drôle | 82 % → 28 % | -2,3 → 3,5 | jamais | **corrigé** |
| lunettes-aviateur | face | verres dans le visage | verres devant les yeux, sangle autour de la tête | largeur du visage | très bien | 40 % → 18 % | 2,6 → 4,6 | 8/10, 0,4 → 5/10, 0,3 → 0 | **corrigé** |
| casque-audio | head | arceau loin derrière la tête | arceau sur le crâne | resserré, 1,6 → 1,53 | très bien | 20 % → 35 % | 8,0 → 2,6 | 6/10, 7,9 → 4/10, 6,5 → 0 | **corrigé** |
| echarpe | neck | devant du cou à travers | fait le tour du cou | pan tourné de 20°, visible du jeu | bien ; le pan pend, il ne vole pas | 49 % → 41 % | 0,2 → 1,7 | 10/10, 5,0 → 10/10, 5,1 → **8/10, 4,9** | **corrigé** |
| sac-a-dos | back | loin du dos, ailes au travers | contre le dos, ailes écartées | 0,85 → 0,78, suit la pente du dos | très bien | 6 % → 23 % | 10,7 → 4,2 | 2/10, 1,1 → 0 → 0 | **corrigé** |
| jetpack | back | loin du dos, ailes au travers | contre le dos, ailes écartées | 1,1 → 0,8, à la largeur des épaules | bien | 8 % → 27 % | 13,1 → 4,6 | 6/10, 4,7 → 0 → 0 | **corrigé** |
| ordinateur | handL | main dans le clavier, tenu à l'envers | tenu par le bord | toujours droit, l'écran regarde le joueur | très bien de dos ; de face, on n'en voit que le capot | 14 % → 3 % | 8,1 → 20,0 | jamais | **corrigé** |
| pot-miel | handR | pouce dans la paroi, pot renversé | contre le côté de la main, sans prise | toujours debout | bien | 14 % → 15 % | 9,7 → 11,6 | jamais | **corrigé** |
| manette | handR | main dans le boîtier, dos brun vers le jeu | contre le poing, sans doigt qui la tienne | toujours droite, boutons vers le jeu et la malle | bien ; de face, sur la tranche | 32 % → 11 % | 2,2 → 5,5 | jamais | **corrigé** |
| botte | feet | jambe devant, talon et orteils dehors | pied et jambe dedans | rien qui tienne : plus courte, le pied la perce | bien de dos ; de face, la tige bâille | 34 % → 7 % | 1,7 → 5,7 | jamais | **modèle à refaire** |
| basket-montante | feet | jambe devant, orteils dehors | pied dedans | à la taille du pied | très bien | 30 % → 10 % | 2,2 → 4,0 | jamais | **corrigé** |
| chaussure-course | feet | jambe devant, orteils dehors | pied dedans | à la taille du pied | très bien | 34 % → 19 % | 1,6 → 3,1 | jamais | **corrigé** |
| doudoune | torso | poitrine au travers, comme un tablier | fermée devant | rien | bien ; l'abdomen sort par le dos | 33 % → 32 % | 2,8 → 3,4 | 10/10, 2,2 → 0 → 0 | **corrigé** |
| skateboard | underfoot | sur la pointe des pieds, planche en travers | semelles à plat, avec ou sans chaussures | de trois quarts, planche à 23° à gauche du vol | très stylé | 7 % → 2 % | 13,8 → 24,1 | jamais | **corrigé** |
| surf | underfoot | sur la pointe des pieds, planche en travers | semelles à plat, avec ou sans chaussures | de trois quarts, planche à 23° à gauche du vol | très stylé | 3 % → 1 % | 18,3 → 23,7 | jamais | **corrigé** |
| beret | head | boules des antennes prises | antennes sorties | 1,35 → 1,42, tombe de 17° sur le côté | très bien | 19 % → 19 % | 9,7 → 8,7 | 0 → 3/10, 1,1 → 0 | **corrigé** |
| baguette | handR | bien placée | relevée de 20° au lieu de 35° : la première passe la mettait dans l'aile | passe dans le poing, 1,5 → 1,55 | très bien | 13 % → 15 % | 8,9 → 8,4 | 0 → 2/10, 4,7 → 0 | **bien placé d'emblée** |
| bonnet-nuit | head | front à travers le revers | antennes sorties | tourné : le pompon tombe du côté du jeu | très bien | 16 % → 18 % | 12,0 → 8,1 | 5/10, 5,9 → 3/10, 1,5 → 0 | **corrigé** |

« Ailes » : croisière, dix instants d'un battement, 600 points par aile ; à combien d'instants elles entrent dans l'objet, et de combien au plus. Dans son corps nu :
10/10, 6,4 cm. « Jamais » : ni avant, ni après. Le même compte est dans `fit.test.ts`.

« Sous la peau » : la part de l'objet qui est dans le corps. Elle ne tombe pas à zéro pour un objet bien placé : elle compte l'intérieur d'un chapeau ou d'une
semelle, et les tiges des antennes qui le traversent. L'œil a décidé ; les nombres servent au test.

## Le modèle à refaire

**Les bottes.** Le pied et la jambe sont dedans, et de dos, dans le jeu, elles vont bien. Mais leur tige est trop haute et trop large pour des jambes si courtes : de
face, elle bâille autour d'une cheville fine. Plus courte ou plus étroite, le pied perce le cou-de-pied (six autres réglages essayés). Le modèle neuf : une bottine à la
cheville, tige resserrée, cou-de-pied plus haut. En attendant, elles restent portables.

## Ce qui a changé dans le code

| Quoi | Où |
|---|---|
| La cause commune | `gear.ts:65` |
| Les antennes sortent de ce qui couvre la tête ; la planche descend de l'épaisseur des semelles | `gear.ts:127` (`settle`) |
| Les ailes s'écartent de 13 à 15 cm avec un sac ou un jetpack, de 7,5 cm avec un chapeau ou l'écharpe, et descendent de 9 cm (tour 1) | `gear.ts:46`, `158` ; `wings` dans `anchors.json` |
| Ce qu'elle tient reste droit ; l'ordinateur est rangé sur la terrasse | `bee.ts:47` à `50` |
| La posture sur les planches | `poses.ts:29`, `40`, `47`, `49` ; `bee.ts:42` |
| Les réglages : 23 des 25 objets ont changé de valeurs (pas le casque de scooter ni la doudoune, que la cause commune suffit à corriger) | `anchors.json` |
| Le banc | `moteur/tenues.html`, `moteur/src/pages/tenues.ts`, `outils/capture.mjs` (`--page tenues`) |
| Le test : six vérifications, rouges sur la base pour les cinq premières | `moteur/src/bee/fit.test.ts`, `bee.fake.ts` |

Aucun appel de dessin ni triangle de plus : aucun objet n'est ajouté à la scène. Les tests du budget restent verts.

## Choix de l'agent, à corriger au besoin

1. Les chapeaux penchent vers sa droite, du côté d'où le jeu la regarde. Les casques restent droits.
2. Sur une planche, elle se tient de trois quarts, le pied gauche devant, comme sur une vague. Avant, la planche était en travers du vol.
3. L'ordinateur, le pot, la manette et la baguette restent d'aplomb quoi que fassent ses bras, comme sa tasse.
4. L'ordinateur disparaît sur la terrasse : la table est de ce côté et passait à travers l'écran.
5. Le jetpack passe de 1,1 à 0,8 et le canotier de 1,05 à 1,35.

## Ce qui reste imparfait

- L'abdomen sort par le dos de la doudoune, qui n'a pas d'ouverture pour lui.
- Bottes et doudoune ensemble : le haut des bottes mord sur le bas de la doudoune, sur une planche, en surplace et au café.
- Les ailes entrent encore dans l'écharpe (8 instants sur 10, 4,9 cm), le casque de scooter (9 sur 10, 2 cm) et le bob (1 sur 10, 0,4 cm).
- Lunettes d'aviateur et casque de scooter ensemble : la sangle passe sur le casque, puis s'y enfonce.
- Le pan de l'écharpe pend et ne vole pas : le modèle n'a pas d'articulation.
- De face, l'ordinateur montre son capot et la manette sa tranche : ils sont tournés vers la vue du jeu.

## Nombre d'essais

La borne de cinq essais par objet a été dépassée pour les bottes (13, dont les premiers avant de trouver la cause commune) et pour les planches (6 ou 7), quand la consigne
sur l'allure est arrivée.

## Pas vérifié

- Un vrai téléphone, et le rendu WebGPU.
- Les 175 objets sans modèle, et les vêtements qui n'existent que dans `explorations/` : le jeu ne sait pas les poser.
- Toutes les combinaisons : 20 couples de tête et cinq tenues complètes ont été vus, pas les milliers possibles.
- Le plein budget avec une tenue complète : il dépassait déjà en large avant ce travail, et rien n'y change (`docs/passation.md`).

## Contrôles

- `npm test` : 511 réussis sur 511. `npm run build` et `node outils/check.mjs` : verts. Aucune erreur de console sur toutes les planches.
- Dans le vrai jeu, `node outils/capture.mjs --parcours objet` passe ; elle y porte le sac, l'écharpe, les baskets et le béret : `apres/jeu/`.

## Commits

- `9a6f25f` Accroche les accessoires sur l'abeille, et non 10 cm derrière elle
- `afeb065` Fait sortir les antennes par le dessus des chapeaux
- `ddf6021` Écarte les ailes de ce qu'elle porte sur le dos
- `9597f49` Chausse les pieds en entier et rend l'ordinateur à la main
- `f7af8e5` La pose debout sur le skateboard et le surf
- `7bad3da` Mesure ce que chaque accessoire laisse voir et traverse
- `bd4f2bc` Penche les chapeaux, pour l'allure
- `2435e63` Tient droit ce qu'elle a dans les mains
- `831bfbe` La fait surfer de trois quarts, le pied gauche devant
- `f307763` Vérifie que ce qu'elle tient reste droit dans toutes les poses
- `49c9b13` Range l'ordinateur quand elle est sur la terrasse
- `baf1e4f` Un banc pour voir ce qu'elle porte, en planches
- `e94e41f` Fait battre les ailes hors des chapeaux, de l'écharpe et du pain (tour 1)
- `92cfcea` Reprend le tronc (tour 1)
- `bcc052e` Tient la baguette plus haut et dit ce que les ailes traversent (tour 1)
- `e939d34` Note que son bras entre dans la baguette sur une planche (tour 1)

## Tour 1

**Les nombres de cette section sont comptés à 120 points par aile : trop peu, ils ratent des traversées. Les bons sont dans « Tour 2 ».**

**Les ailes ne coupent plus que 2 objets sur 25** (8 à la première passe, 11 avant tout travail), et aucun n'est pire qu'avant. Mesure : croisière, dix instants d'un
battement, 120 points par aile, la même que celle de la relecture. Dans son corps nu, les ailes entrent de 4,6 cm.

| Objet | Avant | Première passe | Tour 1 |
|---|---|---|---|
| écharpe | 10/10, 4,8 cm | 10/10, 4,9 cm | **3/10, 2,5 cm** |
| casque-scooter | 10/10, 5,2 cm | 10/10, 4,7 cm | **1/10, 0,5 cm** |
| bob | 5/10, 5,2 cm | 8/10, 4,5 cm | 0/10 |
| casquette | 4/10, 1,7 cm | 5/10, 1,9 cm | 0/10 |
| casque-velo | 5/10, 3,0 cm | 5/10, 3,3 cm | 0/10 |
| casque-audio | 6/10, 7,9 cm | 3/10, 5,9 cm | 0/10 |
| lunettes-aviateur (non vu par la relecture) | 0/10 | 2/10, 0,1 cm | 0/10 |
| baguette | 0/10 | 2/10, 2,6 cm | 0/10 |

### Ce qui a changé

| Quoi | Où |
|---|---|
| Le champ `wings` a un troisième nombre, la hauteur : la charnière peut descendre | `gear.ts:46`, `49` |
| De tout ce qu'elle porte, l'objet qui écarte le plus les ailes décide. Avant, c'était le premier mis | `gear.ts:158` (`room`) |
| `wings` de 7,5 cm de côté et 9 cm plus bas : casquette, bob, trois casques, lunettes, écharpe | `anchors.json:16`, `17`, `20`, `21`, `23`, `24`, `25` |
| Sac et jetpack : 9 cm plus bas aussi, pour les chapeaux portés avec eux | `anchors.json:26`, `27` |
| Baguette : relevée de 20° au lieu de 35°, même grosseur | `anchors.json:38` |
| Test : les 25 objets, puis chaque chapeau avec chaque sac, dix instants, une borne pour l'écharpe et une pour le casque de scooter, zéro pour le reste | `fit.test.ts`, « her wings beat clear of what she wears » |

Sur les réglages de la première passe, le test est rouge pour les 8 objets du tableau, dont le bob et la baguette ; il est vert maintenant.

### Contrôles

`npm test` : 534 réussis sur 534. `node outils/check.mjs` : vert. Toutes les planches d'`apres/` sont refaites, sans erreur de console, sauf `apres/jeu/`, qui date de la première passe.

### Ce qui reste, en combinaison

| Portés ensemble | Instants | Au plus |
|---|---|---|
| écharpe et doudoune | 10/10 | 2,5 cm ; la racine de l'aile sort de la doudoune |
| bob et doudoune | 10/10 | 1,7 cm ; de même |
| baguette et un chapeau ou les lunettes | 2 ou 3/10 | 2,0 cm |
| baguette et écharpe | 3/10 | 2,5 cm |
| baguette et sac ou jetpack | 3/10 | 3,7 cm |
| écharpe et sac | 2/10 | 0,9 cm |
| chaque chapeau et sac ou jetpack | 0/10 | |

Tout reste sous les 4,6 cm du corps nu. En surplace, l'écharpe garde ses 3 instants ; au café et au sommeil, seule, aucun des 25 objets n'est touché.

### À savoir

- **Baguette** : à plat (10°), elle évitait aussi l'aile avec un chapeau. OshOEz l'a choisie « brandie » (2026-12-26) : 20° garde ce choix.
- **Baguette sur une planche** : son bras droit y entre, 34 % du pain est sous sa peau en croisière, 47 % en virage à droite (`tenues.png`, 3e tenue). C'était 38 % et 38 % à la
  première passe, 29 % et 20 % avec les réglages d'avant sur la bonne accroche. Pas traité : il faudrait un réglage propre à la planche.
- **Racine des ailes** : à 1,4 cm de la peau avec un chapeau ou l'écharpe (0,3 cm nue), 3,3 cm avec un sac, comme avant.
- **Essais** : la borne de cinq par objet est dépassée. Un même réglage a été mesuré sur tous les objets à la fois : 11 pour l'écharpe, le casque de scooter et le bob, 10 pour la
  casquette, le casque de vélo et le casque audio, 6 pour les lunettes. La baguette a eu 14 essais.
- **Tronc** : repris (`92cfcea`). Un seul conflit, `outils/capture.mjs` : la ligne du tronc (parcours `vue`) et les options du banc sont gardées toutes les deux.
- **Mineurs de la relecture** : au journal ; les phrases 2 et 3 de la passation sont corrigées, les autres restent ouverts.

## Tour 2

### 1. La baguette sur une planche

**Jusqu'à 0,7 rad de virage, 13,8 % du pain au plus est sous sa peau, et 10 % tout droit.** À 0,8 rad à droite, le virage le plus serré : 16,8 % en moyenne et 18,7 % au pire,
contre 14,3 % en ligne par la même mesure (celle de la relecture : 600 points, 24 instants). La ligne Lyon → Valensole ne dépasse pas 0,23 rad, seul le vol libre atteint ce virage.
Les nombres du tableau plus bas, et le 14 % du test, viennent d'une mesure moins fine : 200 points, trois instants.

La cause : de trois quarts sur la planche, son bras droit venait le long du pain. Il reste maintenant ouvert sur le côté, à la même hauteur dans tous les virages, comme
celui d'un surfeur (`poses.ts`, `out` et `armR` dans `flight`, puis `turn`). La baguette n'a pas bougé, et rien ne change hors planche.

Le pire de trois instants, sur une planche :

| Objet | Avant le lot | Tour 1 : droite 0,8 / 0,5 / tout droit / gauche 0,5 / 0,8 rad | Tour 2, de même |
|---|---|---|---|
| baguette | 14 % | 43 / 46 / 34 / 14 / 10 % | **14 / 10 / 10 / 10 / 9 %** |
| manette | 31 % | 27 / 26 / 25 / 22 / 22 % | 11 / 11 / 12 / 13 / 15 % |
| pot de miel | 11 % | 17 / 15 / 18 / 17 / 12 % | 8 / 8 / 8 / 7 / 8 % |

Test écrit d'abord : `fit.test.ts`, « on her board, her arm stays out of what she holds ». Rouge avec l'ancienne pose, vert avec la nouvelle. Cinq essais : deux ouvertures du
bras dans le repère du corps, insuffisantes à droite, puis trois dans le repère horizontal.

### 2. Les ailes, à 600 points

| Objet, seul | Avant le lot, croisière | Tour 2, croisière | Avant, virages jusqu'à 0,8 rad | Tour 2, virages |
|---|---|---|---|---|
| corps nu | 10/10, 6,4 cm | le même | 10/10, 9,2 cm | le même |
| écharpe | 10/10, 5,0 cm | **8/10, 4,9 cm** | 10/10, 5,0 cm | 8/10, 4,9 cm |
| casque de scooter | 10/10, 5,0 cm | **9/10, 2,0 cm** | 10/10, 5,3 cm | 10/10, 4,7 cm |
| bob | 5/10, 6,4 cm | **1/10, 0,4 cm** | 10/10, 7,8 cm | 8/10, 2,1 cm |
| casquette | 5/10, 1,8 cm | 0 | 9/10, 1,8 cm | 4/10, 1,6 cm |
| casque de vélo | 5/10, 3,2 cm | 0 | 8/10, 3,5 cm | 3/10, 0,9 cm |
| bonnet à pompon, bonnet de nuit | 4 et 5/10, 4,4 et 5,9 cm | 0 | 9/10, 6,7 et 6,5 cm | 0 |
| béret | 0 | 0 | 5/10, 3,1 cm | 0 |
| casque audio, lunettes, sac, jetpack, doudoune | 2 à 10/10, 0,4 à 7,9 cm | 0 | 2 à 10/10, 0,4 à 7,8 cm | 0 |
| les 12 autres | 0 | 0 | 0 | 0 |

Aucun objet n'est pire qu'avant le lot, en croisière ou en virage. Ce qui a changé : les deux bonnets, le béret et le canotier prennent le `wings` des autres chapeaux
(`anchors.json:15`, `18`, `37`, `39`). Sans lui, le béret (3/10, 1,1 cm) et, en virage, le canotier (0,7 cm) étaient pires qu'avant. Le test compte 600 points, avec une borne mesurée pour l'écharpe, le
casque de scooter et le bob, et zéro pour le reste ; les virages sont mesurés, pas testés.

| Portés ensemble, croisière | Ce que les ailes traversent |
|---|---|
| doudoune et écharpe, bob ou sac | la doudoune, 10/10, 1,7 cm au plus (la racine) ; l'écharpe et le bob comme seuls |
| baguette et bob ou lunettes | 2 ou 3/10, 2,8 cm |
| baguette et sac ou jetpack | 3 ou 4/10, 4,2 cm ; sur une planche, 0 |
| écharpe et sac | l'écharpe, 4/10, 2,3 cm |
| chaque chapeau et sac ou jetpack | 0 |

### 3. Le reste

- **Tronc** repris (`18b3ff3`, sur `e7cea16`). Conflits dans `outils/capture.mjs` : l'aide et la ligne des options. `--rendu` et les options du banc sont gardés tous les deux.
- **Mineurs de la revue 2** : 1, 2, 3 et 5 corrigés. 4 : `up` vaut 0 par défaut (`gear.ts:46`), un ancien `wings` à deux nombres ne fait plus disparaître les ailes.

### Contrôles

`npm test` : 561 réussis sur 561. `node outils/check.mjs` : vert. Construction et `--parcours objet` : verts, sans erreur de console, avec sac, écharpe, baskets et béret.
Images refaites : `apres/jeu/`, `apres/tenues/`, `apres/tenues-allure/`, `apres/mains-planche/` (nouvelle), et tous les gros plans `apres/*-pres*.png`. **Pas refaites depuis le tour 1** :
`apres/allure/`, les planches à sept angles, `tete/`, `poses-*`, `repos-*`, `dos/`, `planches/`, `mains/`, `pieds/`, `buste/`.

## État à l'arrêt

**Le tour 2 est fini** ; rien n'est en cours, l'arbre est propre, rien n'est poussé. Branche `feat/accessoires`, tête `bfa5048`.

| Commit | Ce qu'il fait |
|---|---|
| `18b3ff3` | Reprend le tronc (`e7cea16` : PostgreSQL, « Réaliste (bêta) ») |
| `22f6706` | Le bras droit ouvert sur la planche, et son test |
| `bfa5048` | Les ailes à 600 points, `wings` des quatre derniers chapeaux, la passation |

**Suite, dans l'ordre**

1. Relire `git diff e939d34..bfa5048 -- moteur/src/bee docs/passation.md` (le reste vient du tronc).
2. Reprendre le tronc : `git fetch origin && git merge origin/main`, puis `npm ci`, `npm test`, `node outils/check.mjs`. Conflit probable, les deux fois précédentes : l'aide et la ligne
   `parseArgs` d'`outils/capture.mjs`. Garder les options des deux côtés (`rendu` du tronc ; `tenue`, `pose`, `angle`, `pres`, `vers` du banc).
3. Ouvrir la demande de fusion.
4. Au choix : les mineurs 4 à 8 de la première revue (journal, « Tour 1 »).

**Refaire les images** (hors dépôt, `fabrique/bruts/accessoires/`, 184 Mo) : `node outils/capture.mjs --page tenues --vers apres` pour chaque objet, avec `--pres` pour les gros plans ; une tenue :
`node outils/capture.mjs --page tenues --vers apres/tenues --tenue acc-bob+acc-echarpe --pose virage`. Les scripts de `fabrique/bruts/tmp/` sont jetables : ce qu'ils mesurent est dans `fit.test.ts`.

**Pièges**

- 120 points par aile ratent des traversées ; à 600, le compte est stable sur celles de la revue.
- Un objet tenu reste d'aplomb, pas le bras : toute pose neuve du bras droit se vérifie aussi en virage, à 0,8 rad.
- `--pose virage` seul écrase la planche de croisière du même dossier : donner `--vers`.
- Le dossier `fabrique/bruts/captures/` garde les images des passes précédentes sous d'autres numéros : trier par date.

**Pas vérifié** : un vrai téléphone, WebGPU, une planche ou la baguette dans le vrai jeu (vues au banc), l'orbite du jeu avec une tenue, la tenue en rendu « Réaliste ».

### Temps mesurés sur cette machine

4 cœurs, 7,7 Go, Node 22.23.5, partagée avec d'autres agents : charge de 5 à 13 pendant les mesures.

| Travail | Commande | Temps |
|---|---|---|
| Tests | `npm test` | 128 s (534 tests, tour 1) ; 162 s (561 tests, tour 2) |
| Test des accessoires seul | `node --test moteur/src/bee/fit.test.ts` | 14 s ; 12 s à la fin |
| Contrôle | `node outils/check.mjs` | 205 s |
| Construction | `npm run build` | 1 s |
| Vrai jeu | `node outils/capture.mjs --parcours objet` | 345 s |
| Cinq tenues, deux jeux d'angles | `--page tenues`, 45 images | 12 s |
| Trois tenues en trois poses, puis 25 objets en gros plan | `--page tenues`, 179 images | 17 s |
| Installation | `npm ci` | non mesuré |

Reprises pour instabilité : aucune. Attente du verrou de capture : environ 30 min au tour 2 (16 h 10 à 16 h 41) ; au tour 1, 18 min, attente et planches comprises.


## Reprise du tronc (mini-carte)

Tête `b78ebf5`, rien n'est poussé.

| Commit | Ce qu'il fait |
|---|---|
| `db37773` | Reprend le tronc (`f4bc027`, la mini-carte) |
| `b78ebf5` | `docs/passation.md` : la limite de la baguette sur une planche, au virage le plus serré. La phrase fausse n'y était pas, mais la limite non plus ; elle était dans ce rapport, « Tour 2 », corrigée aussi |

**Un seul fichier en conflit, `outils/capture.mjs`**, sur `JOURNEYS` et la ligne `parseArgs` : la liste du tronc (avec `carte`), les options de la branche (`rendu`, déjà commun, et `tenue`, `pose`, `angle`,
`pres`, `vers`). `docs/passation.md` s'est fusionné seul, les deux sections y sont. La fusion automatique et le commit ne diffèrent que par ce conflit. Rien sous `.github`.

| Commande | Résultat | Durée |
|---|---|---|
| `npm run build` | vert | 1 s |
| `npm test` | 578 sur 578 | 142 s |
| `node outils/check.mjs` | vert, 1 851 fichiers | 140 s |
| `node outils/capture.mjs --parcours objet` | vert, aucune erreur de console | 186 s, après 352 s d'attente du verrou |

`npm ci` : pas refait, `package.json` et `package-lock.json` n'ont pas changé.

**La petite carte et les objets cohabitent** (`apres/jeu/`, téléphone droit) : en haut à gauche du paysage, elle ne touche ni l'abeille habillée ni « Recentrer », et descend sous la phrase
« Touche la lueur… ». Malle ouverte, elle s'efface ; malle fermée, elle revient ; dans le tube, elle n'est pas là.

Ouverts : les mineurs 2 à 4 de la revue 3 (le commentaire du test dit « the steepest turns of the path », alors que ce sont ceux du vol libre), et 4 à 8 de la première.
