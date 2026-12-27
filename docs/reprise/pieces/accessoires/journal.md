# Journal : les objets sur l'abeille en vol

Arbre `/data/Hyperbzz-plateau`, branche `feat/accessoires`, base `8012465`. Dossier d'images : `/data/Hyperbzz-plateau/fabrique/bruts/accessoires/` (`avant/`, `apres/`).

## Portée (vérifiée dans le code)
`createWardrobe().wear` ne pose que ce qui a une entrée dans `anchors.json` (`MOUNTS`) : 25 objets, les mêmes que les 25 `model` du catalogue.
Casquettes, salopettes, pull du pack, armures : dans `explorations/` seulement, ni dans `moteur/public/modeles/` ni dans le catalogue. Hors portée.

| Ancre | Objets |
|---|---|
| head (10) | canotier, casquette, bob, bonnet-pompon, couronne-miel, casque-scooter, casque-velo, casque-audio, beret, bonnet-nuit |
| face (2) | masque-concombre, lunettes-aviateur |
| neck (1) | echarpe |
| torso (1) | doudoune |
| back (2) | sac-a-dos, jetpack |
| handL (1) | ordinateur |
| handR (3) | pot-miel, manette, baguette |
| feet (3) | botte, basket-montante, chaussure-course |
| underfoot (2) | skateboard, surf |

## Outils
- Banc : `node outils/capture.mjs --page tenues` (page `moteur/tenues.html`, `moteur/src/pages/tenues.ts`). Lanceur sous verrou : `fabrique/bruts/tmp/c.sh`.

## Verdicts
**Cause commune trouvée** : `resolveAnchors` (`gear.ts`) lisait un `SkinnedMesh` dont `bindMatrixInverse` datait d'avant `Rig` (qui déplace le modèle de −0,0686 en z).
Toutes les ancres trouvées sur la surface (tête, visage, cou, torse, dos, mains, pieds, sous les pieds) étaient 0,0686 (7 % de sa hauteur, 10 cm en jeu) trop en arrière.
Corrigé par `updateMatrixWorld(true)`. Mesures AVANT : `fabrique/bruts/accessoires/mesure-avant.txt`. Copie de la base pour les planches AVANT : `fabrique/bruts/tmp/base/`.
Outils jetables : `fabrique/bruts/tmp/{vue.ts,vs,mesure.ts,put.py,c.sh}` (vues logicielles sans navigateur, même chemin de code).

### Un par un (vu en vue logicielle après le dernier réglage ; à confirmer sur les planches du navigateur)

| Objet | Ancre | Sous la peau, avant → après | Écart médian (cm), avant → après | Avant | Ce qui se voyait | Après | Réglages propres | Image |
|---|---|---|---|---|---|---|---|---|
| canotier | head | 12 % → 15 % | 6,8 → 4,6 | presque bien | les boules des antennes touchaient le ruban | posé droit, antennes sorties | 0 | vue logicielle `essai/g1…g5.png` |
| casquette | head | 7 % → 3 % | 12,3 → 10,2 | percée | le front et les antennes perçaient la calotte | calotte fermée, visière au-dessus des yeux | 2 | vue logicielle `essai/g1…g5.png` |
| bob | head | 16 % → 14 % | 12,4 → 11,3 | antennes prises | les boules des antennes sortaient à moitié de la calotte | antennes sorties, bord dégagé des yeux | 0 | vue logicielle `essai/g1…g5.png` |
| bonnet-pompon | head | 20 % → 19 % | 8,5 → 7,1 | percé | le front perçait le revers | revers posé au-dessus des yeux | 1 | vue logicielle `essai/g1…g5.png` |
| couronne-miel | head | 18 % → 23 % | 8,7 → 5,0 | percée | le front perçait le bandeau, antennes prises | posée sur le crâne, antennes entre les pointes | 2 | vue logicielle `essai/g1…g5.png` |
| casque-scooter | head | 19 % → 22 % | 6,1 → 4,6 | percé | la tête perçait un côté, antennes prises | fermé des deux côtés, visage dégagé | 0 | vue logicielle `essai/g1…g5.png` |
| casque-velo | head | 7 % → 4 % | 11,2 → 9,3 | mal posé | trop en arrière, antennes prises | posé droit, bord au-dessus des yeux | 1 | vue logicielle `essai/g1…g5.png` |
| masque-concombre | face | 82 % → 28 % | -2,3 → 3,5 | englouti | 82 % du masque sous le visage | masque entier, rondelles sur les yeux | 3 | vue logicielle `essai/g1…g5.png` |
| lunettes-aviateur | face | 40 % → 18 % | 2,6 → 4,6 | englouties | les verres dans le visage | verres devant les yeux, sangle autour de la tête | 3 | vue logicielle `essai/g1…g5.png` |
| casque-audio | head | 20 % → 32 % | 8,0 → 3,2 | flotte | l’arceau flottait loin derrière la tête | arceau sur le crâne, coussins sur les côtés | 2 | vue logicielle `essai/g1…g5.png` |
| echarpe | neck | 49 % → 40 % | 0,2 → 1,5 | déchirée | le devant du cou traversait | fait le tour du cou, pan libre devant | 1 | vue logicielle `essai/g1…g5.png` |
| sac-a-dos | back | 6 % → 23 % | 10,7 → 4,2 | décollé | loin du dos, traversé par les ailes | contre le dos, ailes écartées | 3 | vue logicielle `essai/g1…g5.png` |
| jetpack | back | 8 % → 27 % | 13,1 → 4,6 | décollé | loin du dos, traversé par les ailes | contre le dos, ramené de 1,1 à 0,8, ailes écartées | 2 | vue logicielle `essai/g1…g5.png` |
| ordinateur | handL | 14 % → 1 % | 8,1 → 24,4 | traversé | la main à travers le clavier | tenu par le bord, clavier libre | 1 | vue logicielle `essai/g1…g5.png` |
| pot-miel | handR | 14 % → 7 % | 9,7 → 16,3 | traversé | le pouce dans la paroi | contre la paume | 0 | vue logicielle `essai/g1…g5.png` |
| manette | handR | 32 % → 4 % | 2,2 → 7,0 | traversée | la main dans le boîtier | tenue par l’arrière | 0 | vue logicielle `essai/g1…g5.png` |
| botte | feet | 34 % → 7 % | 1,7 → 5,7 | percée | jambe devant, talon et orteils dehors | pied et jambe dedans | 7 | vue logicielle `essai/g1…g5.png` |
| basket-montante | feet | 30 % → 10 % | 2,2 → 4,0 | percée | jambe devant, orteils dehors | pied dedans, cheville au col | 3 | vue logicielle `essai/g1…g5.png` |
| chaussure-course | feet | 34 % → 19 % | 1,6 → 3,1 | percée | jambe devant, orteils dehors | pied dedans | 3 | vue logicielle `essai/g1…g5.png` |
| doudoune | torso | 33 % → 32 % | 2,8 → 3,4 | percée | la poitrine traversait : un tablier dans le dos | fermée devant ; l’abdomen sort par le dos (pas d’ouverture dans le modèle) | 0 | vue logicielle `essai/g1…g5.png` |
| skateboard | underfoot | 7 % → 3 % | 13,8 → 20,5 | mal posé | sur la pointe des pieds, orteils dans la planche | semelles à plat | 4 | vue logicielle `essai/g1…g5.png` |
| surf | underfoot | 3 % → 2 % | 18,3 → 23,3 | mal posé | sur la pointe des pieds, orteils dans la planche | semelles à plat | 4 | vue logicielle `essai/g1…g5.png` |
| beret | head | 19 % → 20 % | 9,7 → 9,2 | antennes prises | les boules des antennes sortaient à moitié | antennes sorties, bandeau au front | 0 | vue logicielle `essai/g1…g5.png` |
| baguette | handR | 13 % → 16 % | 8,9 → 10,3 | bien placée | rien | inchangée | 0 | vue logicielle `essai/g1…g5.png` |
| bonnet-nuit | head | 16 % → 18 % | 12,0 → 8,8 | percé | le front perçait le revers, la pointe battait dans les ailes | pointe tournée de 60° sur le côté | 1 | vue logicielle `essai/g1…g5.png` |

« Réglages propres » : essais propres à l'objet, en plus de la cause commune. Pour les bottes, 7 dont les premiers, faits avant de trouver la cause commune, ont été annulés.
La part sous la peau compte l'intérieur des chapeaux et des semelles, et depuis la correction les tiges des antennes : elle ne tombe pas à zéro pour un objet bien placé.

Commits : 9a6f25f, afeb065, ddf6021, 9597f49, f7af8e5, 7bad3da. Reste : planches du navigateur (verrou), poses, banc et passation à engager, rapport.

### Précision d'OshOEz, reçue en cours de route
« l'objectif des mesures est de corriger les mauvais placements pour rendre stylé ». Deuxième passe : juger l'allure à l'œil, vue du jeu et vue de la malle d'abord. Planches du navigateur AVANT faites : `avant/`.

### Deuxième passe, pour l'allure (vues logicielles : `essai/h1,h2,r1,r2,r4,p1,f1,k1.png`)
Chapeaux descendus et penchés côté caméra ; canotier 1,05 → 1,35 ; bonnet de nuit 165° (pompon visible du jeu) ; casque audio resserré ; écharpe de côté ; objets des mains toujours droits (`bee.ts`) ; ordinateur et manette tournés vers le jeu ; pot debout ; baguette dans le poing, vers le haut ; planches dans le sens du vol, posture de trois quarts (`poses.ts`). Les 20 couples chapeau × lunettes ou masque vus. Engagés. Reste : planches finales du navigateur, banc et passation à engager, rapport.

### Verdicts finals, sur les planches du navigateur tirées après le dernier réglage de chaque objet

Images : `avant/allure/<ancre>.png` et `apres/allure/<ancre>.png` (sept angles dans `avant/` et `apres/`).

| Objet | Ancre | Avant | Corrigé pour ce qui traverse | Changé pour l'allure | Allure | Sous la peau | Écart médian, cm | Verdict |
|---|---|---|---|---|---|---|---|---|
| canotier | head | trop petit, posé comme un couvercle | antennes sorties | 1,05 → 1,35, descendu, penché de 9° | chic, il habille la tête | 12 % → 16 % | 6,8 → 6,1 | **corrigé** |
| casquette | head | front et antennes dans la calotte | antennes sorties, avancée | descendue, penchée de 6°, visière tournée de 12° | très bien | 7 % → 6 % | 12,3 → 10,1 | **corrigé** |
| bob | head | boules des antennes prises | antennes sorties | descendu, penché de 6° | très bien | 16 % → 15 % | 12,4 → 10,4 | **corrigé** |
| bonnet-pompon | head | front à travers le revers | antennes sorties, relevé | descendu aux yeux, penché de 7° | très bien | 20 % → 22 % | 8,5 → 6,8 | **corrigé** |
| couronne-miel | head | front à travers le bandeau | antennes entre les pointes | penchée de 12°, un peu plus grande | très bien, espiègle | 18 % → 19 % | 8,7 → 6,1 | **corrigé** |
| casque-scooter | head | tête à travers un côté | antennes sorties, centré | rien : un casque se porte droit | très bien | 19 % → 22 % | 6,1 → 4,6 | **corrigé** |
| casque-velo | head | trop en arrière | antennes sorties, centré | descendu, 1,5 → 1,55 | bien | 7 % → 3 % | 11,2 → 9,4 | **corrigé** |
| masque-concombre | face | englouti dans le visage | sorti du visage | rondelles face aux yeux | très bien, drôle | 82 % → 28 % | -2,3 → 3,5 | **corrigé** |
| lunettes-aviateur | face | verres dans le visage | verres devant les yeux, sangle autour de la tête | largeur du visage | très bien | 40 % → 18 % | 2,6 → 4,6 | **corrigé** |
| casque-audio | head | arceau loin derrière la tête | arceau sur le crâne | resserré, 1,6 → 1,53 | très bien | 20 % → 35 % | 8,0 → 2,6 | **corrigé** |
| echarpe | neck | devant du cou à travers | fait le tour du cou | pan tourné de 20°, visible du jeu | bien ; le pan pend, il ne vole pas | 49 % → 41 % | 0,2 → 1,7 | **corrigé** |
| sac-a-dos | back | loin du dos, ailes au travers | contre le dos, ailes écartées | 0,85 → 0,78, suit la pente du dos | très bien | 6 % → 23 % | 10,7 → 4,2 | **corrigé** |
| jetpack | back | loin du dos, ailes au travers | contre le dos, ailes écartées | 1,1 → 0,8, à la largeur des épaules | bien | 8 % → 27 % | 13,1 → 4,6 | **corrigé** |
| ordinateur | handL | main dans le clavier, tenu à l'envers | tenu par le bord | toujours droit, l'écran regarde le joueur | très bien de dos ; de face, on n'en voit que le capot | 14 % → 3 % | 8,1 → 20,0 | **corrigé** |
| pot-miel | handR | pouce dans la paroi, pot renversé | contre la paume | toujours debout | très bien | 14 % → 15 % | 9,7 → 11,6 | **corrigé** |
| manette | handR | main dans le boîtier, dos brun vers le jeu | tenue par l'arrière | toujours droite, boutons vers le jeu et la malle | bien ; de face, sur la tranche | 32 % → 11 % | 2,2 → 5,5 | **corrigé** |
| botte | feet | jambe devant, talon et orteils dehors | pied et jambe dedans | rien qui tienne : plus courte, le pied la perce | bien de dos ; de face, la tige bâille | 34 % → 7 % | 1,7 → 5,7 | **modèle à refaire** |
| basket-montante | feet | jambe devant, orteils dehors | pied dedans | à la taille du pied | très bien | 30 % → 10 % | 2,2 → 4,0 | **corrigé** |
| chaussure-course | feet | jambe devant, orteils dehors | pied dedans | à la taille du pied | très bien | 34 % → 19 % | 1,6 → 3,1 | **corrigé** |
| doudoune | torso | poitrine au travers, comme un tablier | fermée devant | rien | bien ; l'abdomen sort par le dos | 33 % → 32 % | 2,8 → 3,4 | **corrigé** |
| skateboard | underfoot | sur la pointe des pieds, planche en travers | semelles à plat, avec ou sans chaussures | de trois quarts, planche dans le sens du vol | très stylé | 7 % → 2 % | 13,8 → 24,1 | **corrigé** |
| surf | underfoot | sur la pointe des pieds, planche en travers | semelles à plat, avec ou sans chaussures | de trois quarts, planche dans le sens du vol | très stylé | 3 % → 1 % | 18,3 → 23,7 | **corrigé** |
| beret | head | boules des antennes prises | antennes sorties | 1,35 → 1,42, tombe de 17° sur le côté | très bien | 19 % → 19 % | 9,7 → 8,7 | **corrigé** |
| baguette | handR | bien placée | rien à corriger | passe dans le poing, relevée de 35°, 1,5 → 1,55 | très bien | 13 % → 16 % | 8,9 → 9,6 | **bien placé d'emblée** |
| bonnet-nuit | head | front à travers le revers | antennes sorties | tourné : le pompon tombe du côté du jeu | très bien | 16 % → 18 % | 12,0 → 8,1 | **corrigé** |
Combinaisons et poses vues dans le navigateur : `apres/tete` (20 couples), `tenues`, `poses-A…E`, `repos-A…E`, `dos`, `planches`, `mains`, `pieds`, `buste` : bonnes, sauf les réserves du rapport. L'ordinateur traversait la table de la terrasse : rangé (49c9b13). Banc et passation engagés (baf1e4f). npm test 511/511, check vert. Reste : retirer `repos-*` et `mains` après 49c9b13, un passage dans le vrai jeu (`--parcours objet`), message final.
Retirés après 49c9b13 et regardés : `repos-A…E`, `mains`. Vrai jeu : `apres/jeu/`, bon. Rapport écrit. Terminé.

## Tour 1

Ailes sur dix instants, tous les objets : causes, essais et mesures au rapport, « Tour 1 ». Les sept mineurs de la relecture :

| Mineur | État |
|---|---|
| 2. Bottes et doudoune se mêlent sans planche aussi | Phrase de la passation corrigée ; le réglage ne change pas |
| 3. La planche pointe 23° à gauche, nez 11° en bas | Phrase de la passation corrigée ; la pose ne change pas. Virage à 0,8 rad jamais regardé |
| 4. Le test de la planche mêle les deux semelles | Ouvert |
| 5. Bornes sans marge ; le rapport compte des sommets, le test des points de surface | Ouvert |
| 6. `--pose virage` seul écrase la planche de croisière ; une pose inconnue donne la croisière | Ouvert |
| 7. L'ordinateur mis pendant le café ou le sommeil n'apparaît pas | Ouvert |
| 8. Avec un sac, la racine des ailes est à 3,3 cm de la peau | Ouvert ; 1,4 cm avec un chapeau ou l'écharpe |

## Tour 2

Bras droit ouvert sur la planche (22f6706), ailes à 600 points et `wings` des quatre derniers chapeaux (bfa5048). Mesures au rapport, « Tour 2 ». Les mineurs 4 à 8 de la première revue restent ouverts.
