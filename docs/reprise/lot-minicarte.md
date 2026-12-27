# Lot « mini-carte » : la petite carte du paysage et la carte qui guide

**En ligne depuis le 2026-12-27, 17:07 UTC** (`main` `f4bc027`). Branche `feat/minicarte`, tête `4fce06f`, fusionnée par `dev`.
Il ne reste rien à livrer : cette fiche garde ce qui a été remis à plus tard.

## Ce qu'OshOEz a demandé (mot pour mot)

> Il faut ajouter une mini map sur l'écran de vision
> Et quand on clique dessus on a la map en mode gps

## Ce qui existe

- Une petite carte en haut à gauche du paysage : 36 km de côté, le nord en haut, l'abeille, la ligne, les villes proches.
- Touchée, elle ouvre la carte qui guide : la commune survolée, la prochaine ville et sa distance, ce qui reste jusqu'à
  Valensole, l'heure d'arrivée. Un bouton passe de « Suivre » à « Toute la ligne ».
- Aucune dépendance, aucun service extérieur : du SVG, et `referentiel/lignes/lyon-valensole/relief.json` (33 Ko) tiré des
  carreaux lointains par `python3 fabrique/make.py relief lyon-valensole` (1,6 s ; à relancer pour chaque nouvelle ligne).

Le code : `moteur/src/ui/chart.ts` (géométrie, sans page), `moteur/src/ui/map.ts` (les deux cartes), `fabrique/far.py`. Les choix
de l'agent sont listés dans `docs/passation.md`, section « La carte du voyage ».

## Vérifié avant la mise en ligne

- Relecture : un tour de correction (3 importants, 1 mineur traités), puis approuvée (`pieces/minicarte/relecture-1.md`, `-2.md`).
- `npm test` 571 sur 571 et `node outils/check.mjs` verts sur `4fce06f` ; `--parcours carte` : 16 vues, console sans erreur.
- Images regardées : 360 px debout, couché, encoche de 47 px avec « Recentrer », après une bascule de rendu, carte qui guide.
- En ligne : `/api/version` rend `f4bc027`, un seul 503 pendant la bascule, la ruchée témoin est identique, `relief.json` est servi.

## Ce qui reste (rien de bloquant)

1. **Le parcours de capture a pris une image sans décor** (`carte-1-paysage`) sans le signaler. Cause probable, non prouvée :
   `ready` lit `data-tiles=ready` laissé par l'endroit d'avant. À corriger dans `fly` de `outils/capture.mjs` si cela revient.
2. **Le test du rejeu de l'arrivée ne couvre pas `moteur/src/pages/game.ts:167`** (mineur de la seconde relecture).
3. **`serveur/find.test.ts:111` peut dépasser ses 60 s** sur une machine chargée (18 s seul). À revoir si cela arrive en local.
4. **À 390 px, la rangée fait trois boutons puis « Tableau de vol » seul** ; à 360 px, deux et deux. C'est la règle du tronc ; le
   lot « réglages » refait cette rangée et doit absorber la petite carte (`lot-reglages.md`).
5. Les sept mineurs de la première relecture, dans `pieces/minicarte/relecture-1.md`.

## Pas vérifié

Un vrai téléphone, Safari, Firefox, un lecteur d'écran, la grande carte ouverte pendant une bascule de rendu, un rejeu en rendu
réaliste, WebGPU.
