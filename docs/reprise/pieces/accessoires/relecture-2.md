# Revue 2 : tour 1 sur les ailes

Tête `e939d34`, arbre `/data/Hyperbzz-plateau`, lecture seule. Ni tests, ni Chromium, ni capture. Mesures avec des scripts node hors du dépôt, sur trois versions extraites : la base
`8012465`, la première passe `baf1e4f` et la tête.

## Verdict : APPROVED

Critique : 0. Important : 0. Mineur : 5. L'Important 1 du tour précédent est levé.

**Une correction à ma propre mesure.** Mes 120 points par aile, repris par l'arbitrage, le test et les documents, sont trop peu : ils ratent des traversées. Avec 600 points :

| Objet, en croisière | Base, 600 points | Tête, 120 points | Tête, 600 points |
|---|---|---|---|
| corps nu (la limite) | 10/10, 6,4 cm | 10/10, 4,6 cm (mesuré sur la base) | 10/10, 6,4 cm |
| écharpe | 10/10, 5,0 cm | 3/10, 2,5 cm | **8/10, 4,9 cm** |
| casque-scooter | 10/10, 5,0 cm | 1/10, 0,5 cm | 9/10, 2,0 cm |
| bonnet-pompon | 4/10, 4,4 cm | 0 | 5/10, 2,2 cm |
| bonnet-nuit | 5/10, 5,9 cm | 0 | 3/10, 1,5 cm |
| béret | 0 | 0 | 3/10, 1,1 cm |
| bob | 5/10, 6,4 cm | 0 | 1/10, 0,4 cm |
| baguette, casquette, casque de vélo, casque audio | 0 ; 5/10 ; 5/10 ; 6/10 | 0 | 0 |

À mesure égale, tout reste sous le corps nu (6,4 cm), et l'arbitrage tient : bob à 1/10, baguette à 0. D'où l'accord. Mais les phrases des documents sont trop belles (Mineur 1).

## 1. Les chiffres du rapport

**Ils tiennent.** À 120 points, je retrouve exactement ceux du tableau, pour les huit objets et les trois colonnes. Les 20 couples chapeau et sac sont à 0. Les combinaisons aussi :
baguette et chapeau 2/10, 2,0 cm ; baguette et sac 3/10, 3,7 cm ; baguette et jetpack 3/10, 3,5 cm ; écharpe et sac 2/10, 0,9 cm.

## 2. La charnière des ailes

**Elle est juste partout, et rien ne reste en arrière.**

- Un seul appel pour le vol, la Malle, le vol libre, la terrasse et le rejeu : `scene.ts:267`, puis `bee.ts:45`. `room` est relu à chaque image d'après ce qui est accroché.
- Onze tenues à la suite (bob, béret, sac et bob, bob et sac, lunettes et écharpe, rien…), chacune en croisière, virage, surplace, café et sommeil : la charnière suit la tenue, l'ordre
  ne compte pas, et elle revient à zéro quand tout est enlevé, même pendant un chargement.
- Au café et au sommeil, aucun objet seul n'est touché. Les ailes, plus basses, restent 5 cm au-dessus du siège. Avec un chapeau, elles entrent moins dans son corps qu'avant.
- La racine est à 1,4 cm de la peau avec un chapeau, 3,1 à 3,3 cm avec un sac ou le jetpack : comme annoncé.

## 3. Le test étendu

**Rouge sur les anciens réglages, comme annoncé.** Même calcul et mêmes bornes que le test sur `baf1e4f` : huit objets dépassent (casquette, bob, casques de scooter, de vélo et audio, lunettes,
écharpe, baguette). Il passe les 25 objets sur dix instants. Je n'ai pas lancé le test lui-même.

## 4. Le rapport et la passation

Les trois points ouverts sont écrits : le bras dans la baguette sur une planche, l'aile dans la baguette en combinaison, la racine dans la doudoune. Les restes sont dans les Mineurs 1 à 3.

## 5. La fusion

**Rien de perdu.** J'ai rejoué la fusion à part : l'arbre automatique et `92cfcea` ne diffèrent que par les lignes en conflit de `outils/capture.mjs`. Le parcours `vue` du tronc et les options
du banc y sont tous.

## Mineurs

**1. `docs/passation.md:567` à `570` : « les 23 autres objets, portés seuls, ne sont jamais touchés » est faux.** En croisière, à 600 points, les deux bonnets, le béret et le bob le sont. En
virage de 0,5 rad, même à 120 points : bonnet à pompon 9/10, béret 7/10, bob 3/10, et le casque de scooter 10/10 jusqu'à 2,3 cm (3,6 cm à 0,8 rad). Le rapport dit « jamais » pour le béret. Phrase
proposée : « En croisière, les ailes entrent encore dans l'écharpe (8 instants sur 10, 4,9 cm), le casque de scooter (2 cm), les deux bonnets et le béret (1 à 2 cm) ; en virage, le casque de scooter
va jusqu'à 3,6 cm. Dans son corps nu, elles entrent de 6,4 cm. » Le même `wings` que le bob, sur les deux bonnets et le béret, réduirait sans doute le reste (non essayé).

**2. Baguette sur une planche : c'est pire que le jeu en ligne, et le rapport ne le dit pas.** Pain sous la peau : **14 %** sur la base, 38 % à la première passe, 34 % maintenant ; en virage à
droite, 14 %, 38 %, 46,5 %. Le rapport compare à « 29 % et 20 % avec les réglages d'avant sur la bonne accroche », jamais aux 14 % réels. Cela se voit dans la vue du jeu : `apres/tenues-allure/tenues.png`,
3e tenue, le bras noir coupe le pain en morceaux. À montrer au mainteneur, ou à régler par une valeur propre à la planche.

**3. `docs/passation.md:568` et `569` et le tableau des combinaisons : la doudoune se voit attribuer les 2,5 cm de l'écharpe.** Ensemble : doudoune 10/10, 1,7 cm ; écharpe 3/10, 2,5 cm. La racine n'entre donc
pas de 2,5 cm dans la doudoune. Même mélange pour « baguette et écharpe » : la baguette est à 2/10, 2,0 cm.

**4. `gear.ts:46`, `59` : un `wings` à deux nombres fait disparaître les ailes, et le test reste vert.** Essayé hors du dépôt avec `[0.05, 0]` sur le bob : la hauteur vaut `undefined`, tous les points de l'aile
sont `NaN`, et `box.containsPoint` les écarte du compte (`fit.test.ts:84`). Scénario : un nouvel accessoire recopié sur l'ancien format. Typer `wings` en triplet ne suffit pas pour du JSON :
donner 0 par défaut à `up`.

**5. `fit.test.ts:83` : 120 points par aile ne voient pas les traversées de la première table.** Monter à 600 et reprendre les bornes, ou dire dans le commentaire que le compte est approché.

## Hors tour

- Les mineurs 4 à 8 de la première revue restent ouverts, comme le journal le dit.
- `apres/jeu/` date de la première passe : aucune image du vrai jeu ne montre la nouvelle charnière. Le rapport le dit.
- Le tronc apporte une vue que le joueur fait tourner autour d'elle : la face et les côtés, où la manette et l'ordinateur sont moins réussis, se verront plus souvent.
