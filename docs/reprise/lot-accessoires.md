# Lot « objets sur l'abeille » : chaque objet bien placé, en vol comme au repos

**En ligne depuis le 2026-12-27, 17:29 UTC** (`main` `47509b4`). Branche `feat/accessoires`, tête `b78ebf5`, fusionnée par `dev`.
Il ne reste rien à livrer : cette fiche garde ce qui a été remis à plus tard.

## Ce qu'OshOEz a demandé (mot pour mot)

> En sous agent sur du long terme affiche les différents objets sur l'abeille en vol et vérifie qu'ils sont bien placés
> l'objectif des mesures est de corriger les mauvais placements pour rendre stylé

## Ce qui existe

- Un banc d'essai sans jeu : `node outils/capture.mjs --page tenues` (options `--tenue`, `--pose`, `--angle`, `--pres`, `--vers`)
  sort chaque objet sur l'abeille, sous plusieurs angles et dans plusieurs poses, en 12 à 17 s pour 45 à 179 images.
- Une mesure de ce qui traverse : `moteur/src/bee/fit.test.ts` (part de l'objet sous la peau, profondeur des ailes dans l'objet).
- Les 25 objets replacés un par un ; les ailes rattachées pour ne plus traverser sept d'entre eux ; le bras qui tient un objet
  écarté sur une planche (skate, surf).

## Vérifié avant la mise en ligne

- Trois relectures : un important au départ (les ailes traversaient sept objets), deux tours de correction, puis approuvé
  (`pieces/accessoires/relecture-1.md` à `-3.md`).
- Porté seul, aucun objet n'est pire qu'avant le lot (mesure à 600 points, refaite par le relecteur).
- Dans le vrai jeu (captures locales) : béret, écharpe, sac à dos, bottes sur l'abeille en vol ; la petite carte s'efface quand
  la malle s'ouvre.
- `npm test` 578 sur 578 et `node outils/check.mjs` verts sur `b78ebf5`. En ligne : `/api/version` rend `47509b4`, un seul 503
  pendant la bascule, la ruchée témoin est identique, le fichier servi a la même empreinte que la construction locale.

## Ce qui reste (décisions pour OshOEz au bilan, rien de bloquant)

1. **Les bottes** : modèle à refaire (tige trop haute et trop large ; il faut une bottine à la cheville). Portables en attendant.
2. **La doudoune** : l'abdomen sort par le dos ; avec les bottes, le haut des bottes mord sur le bas de la doudoune.
3. **Les ailes entrent encore** dans l'écharpe (4,9 cm), le casque de scooter (2 cm) et le bob (0,4 cm, une fois sur dix).
4. **La baguette sur une planche, au virage le plus serré du vol libre** (0,8 rad) : 16,8 % sous la peau en moyenne, 18,7 % au
   pire, contre 14,3 % avant le lot. Jusqu'à 0,7 rad : 13,8 % au plus. La ligne ne dépasse pas 0,23 rad. Correction possible :
   écarter un peu plus la main dans ce virage (`moteur/src/bee/poses.ts:43-56`).
5. **Le test ne voit pas ce dépassement** (`fit.test.ts:79-82` : trois instants, 200 points) et son commentaire parle à tort des
   virages « of the path ». Les autres mineurs sont dans les trois relectures.

Aussi : lunettes d'aviateur et casque de scooter ensemble (la sangle s'enfonce), le pan de l'écharpe ne vole pas (modèle sans
articulation), et les planches d'images d'avant le tour 1 n'ont pas été refaites.

## Pour reprendre

`pieces/accessoires/consigne.md`, puis `rapport.md` (sections « État à l'arrêt » et « Reprise du tronc ») et `journal.md` (les
essais objet par objet, cinq au plus par objet). Règles fixées pendant le lot : aucun recul par rapport à l'existant ; une
traversée est acceptée si elle ne dépasse pas celle du corps nu.

## Pas vérifié

Un objet porté sur le site en ligne (la ruchée qui sert de témoin n'en possède aucun). Un vrai téléphone, WebGPU, la carte et une tenue sur ordinateur ou téléphone couché, une image du vrai jeu avec une planche ou
la baguette (seulement le banc).
