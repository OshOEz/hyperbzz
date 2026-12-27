# Accessoires, revue du tour 3 (tête bfa5048)

**Verdict : APPROUVÉ.** 0 critique, 0 important, 4 mineurs.

**Une réserve à connaître.** Le seuil « 14 % du pain au plus, virages compris » n'est **pas** tenu partout selon ma mesure. Au virage à droite le plus serré (0,8 rad), j'obtiens 16,8 % en moyenne et 18,7 % au pire. Je le classe en mineur : ce virage n'existe qu'en vol libre, jamais sur la ligne (voir le point 1).

Mesures faites avec mes propres scripts, hors du dépôt. Rien n'a été modifié dans `/data/Hyperbzz-plateau`.

## 1. La baguette sur une planche

### Part du pain sous la peau

600 points par objet, 24 instants, skateboard. Le jeu en ligne (8012465), mesuré de la même façon, donne 14,3 % partout.

| Roulis (rad) | Moyenne | Maximum |
|---|---|---|
| -0,8 (à droite, le plus serré) | **16,8 %** | **18,7 %** |
| -0,7 | 11,8 % | 13,8 % |
| -0,6 et -0,5 | 9,9 % | 10,3 % |
| 0 | 10,3 % | 10,7 % |
| +0,8 | 10,7 % | 11,0 % |

- Le défaut du tour 2 est corrigé : au commit e939d34, c'était 34 à 38 % tout droit et 42 à 47 % en virage à droite.
- À 200 points et aux trois instants du test, je retrouve bien les 14,0 % du rapport. L'écart vient des autres instants et d'une mesure plus fine.
- Ce qui dépasse à -0,8 : le bout du pain entre dans **sa tête**. Ce n'est plus le bras qui le traverse. La profondeur vaut celle du jeu en ligne (5,6 cm contre 5,7 cm).
- Où ce virage arrive : sur la ligne Lyon–Valensole, le roulis reste entre -0,23 et +0,19 rad (relevé tous les 5 m). En vol libre, `free/pilot.ts:80` le borne à 0,8. Les ordres de cap et de destination peuvent atteindre cette borne ; l'ordre `turn` plafonne à 0,68, donc sous le seuil.

### La nouvelle pose du bras

- **Hors planche, rien ne change.** 11 880 poses comparées entre e939d34 et bfa5048 : seul `armR` diffère, seulement sur une planche, seulement en vol droit et en virage.
- **Pot de miel :** 7 à 9 % (14 à 19,5 % au tour 2, 12,5 % en ligne). Il gagne, comme le dit le rapport.
- **Manette :** 11 à 13,5 % en général, 14,3 % au pire (22 à 27 % au tour 2, 32,2 % en ligne). Elle gagne aussi.
- **Les mains vides :** le bras n'entre ni dans la planche, ni dans le sac, le jetpack ou les bottes.
- **Les ailes** ne touchent ni la baguette, ni le pot, ni la manette sur une planche, sac au dos compris.
- **Partout où la pose se voit :** le vol, la malle, le vol libre et le replay passent par le même appel (`scene.ts:268`). La pose y est donc la même. Au repos, la planche est cachée.
- **Quand elle monte sur la planche ou en descend :** le pain passe de 14 à 8 % sans pic, et le bras revient exactement à sa place.

## 2. Les chiffres à 600 points

Ils concordent tous avec le rapport et `docs/passation.md`. Ailes dans l'objet porté seul, sur dix instants :

| Objet | En vol droit | Au pire en virage | En ligne, vol droit |
|---|---|---|---|
| Écharpe | 8/10, 4,9 cm | 8/10, 4,9 cm | 10/10, 5,0 cm |
| Casque de scooter | 9/10, 2,0 cm | 10/10, 4,7 cm | 10/10, 5,0 cm |
| Bob | 1/10, 0,4 cm | 8/10, 2,1 cm | 5/10, 6,4 cm |
| Bonnet à pompon | 0 | 0 | 4/10, 4,4 cm |
| Bonnet de nuit | 0 | 0 | 5/10, 5,9 cm |
| Béret | 0 | 0 | 0 (5/10, 3,1 cm en virage) |
| Canotier | 0 | 0 | non relevé ici |

- La phrase fausse (« Les 23 autres objets… ne sont jamais touchés ») a disparu de `docs/passation.md`.
- **Porté seul, aucun objet n'est pire qu'avant la tâche**, ni en vol droit ni en virage.
- Les combinaisons annoncées (doudoune, baguette, écharpe avec sac, chapeaux avec sac ou jetpack) concordent aussi.

## 3. La fusion

**Rien n'est perdu.** J'ai rejoué la fusion de e939d34 et e7cea16 à part. Le résultat automatique et 18b3ff3 ne diffèrent que dans les deux conflits de `outils/capture.mjs` (l'aide et la ligne `parseArgs`). `--rendu` et toutes les options du banc (`tenue`, `pose`, `angle`, `pres`, `vers`) sont là, avec leurs contrôles et leur code.

## Mineurs

1. **Le virage à droite le plus serré dépasse 14 %** (`poses.ts:43-56`). Correction : écarter un peu plus la main dans ce virage, ou écrire la limite. La phrase « 14 % du pain au plus… virages compris » du rapport (ligne 201) est à corriger dans les deux cas.
2. **Le test ne voit pas ce dépassement** (`fit.test.ts:79-82`) : trois instants, 200 points, et une borne à 0,14 sans marge. Son commentaire « the steepest turns of the path » est inexact : ce sont ceux du vol libre.
3. **Le bras entre un peu plus dans la doudoune** sur une planche, à +0,8 rad : 2,2 cm au lieu de 1,6 cm.
4. **`--rendu` ne fait rien avec `--page tenues`**, alors que l'aide dit « with any of the others ». Sans conséquence.

## Hors tour

- Les planches d'images non refaites depuis le tour 1 (`allure/`, `tete/`, `poses-*`, `repos-*`, vues à sept angles) montrent encore l'ancienne attache des ailes pour le canotier, les deux bonnets et le béret.
- Les mineurs 4 à 8 de la revue 1 restent ouverts, sauf ceux que le rapport dit corrigés.

## Pas vérifié

- Les tests n'ont pas été relancés, comme demandé. Le journal lu (`fabrique/bruts/tmp/test.log`) indique 561 réussis, 0 échec.
- Aucune capture faite. Aucune image du vrai jeu ne montre une planche ou la baguette ; je n'ai vu que celles du banc.
- WebGPU et un vrai téléphone.
