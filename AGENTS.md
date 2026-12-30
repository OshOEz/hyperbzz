# Hyperbzz — consignes pour les agents

Hyperbzz est un jeu web contemplatif et open source : une abeille 3D traverse la France par
un hyperloop à abeilles, jusqu'à la lavande du plateau de Valensole. Un voyage d'abeille
s'appelle une « O-BEE-SSÉE ».

## Avant de proposer quoi que ce soit

Lis, dans cet ordre :

1. `docs/passation.md` : où en est le projet, la prochaine action, les questions ouvertes.
2. `docs/superpowers/specs/2026-12-26-hyperbzz-orientations-design.md` : toutes les
   décisions. Ne rouvre pas ce qui y est décidé ; si une décision te semble fausse, dis-le
   au mainteneur avec ta raison, ne la contourne pas.

Il n'y a aucune échéance : on vise le meilleur jeu, pas le plus vite livré.

## Process Git & CI

- Flux : `feat/<sujet>` → `dev` → `main`. `main` est la production, `dev` l'intégration.
  Aucune autre branche d'environnement.
- Ne pousse jamais sur `main`. N'ouvre aucune PR vers `main` sans demande explicite du
  mainteneur.
- `dev` → `main` se fusionne en merge commit, jamais en squash ni en rebase.
- Commande de CI : `node outils/check.mjs`, lancée par `.githooks/pre-push`. Active le hook une
  fois par clone : `git config core.hooksPath .githooks`. Elle doit être verte avant chaque
  push ; n'utilise jamais `--no-verify`.
- Regroupe tes commits : un commit par changement cohérent.
- N'ajoute ni ne modifie aucun workflow GitHub Actions sans l'accord du mainteneur.

## Règles du dépôt

- Le dépôt est public. N'y écris aucun nom de personne ni détail personnel : le mainteneur
  est désigné par son identifiant GitHub, OshOEz. Deux exceptions, décidées par OshOEz le
  2026-12-26 : les auteurs d'études cités dans les bibliographies des documents de recherche ;
  le nom et le sigle de Nobori Partners, pour le pack d'accessoires à ses couleurs.
- Les documents sont en français, avec tous leurs accents. Le code et ses commentaires sont
  en anglais.
- Aucun texte affiché au joueur n'est écrit en dur : tout passe par les fichiers de
  traduction, en français et en anglais.
- Un texte d'interface dit une donnée ou une action, en le moins de mots possible : ni ce que fait
  l'abeille (« Elle se pose dans »), ni ce que fait un bouton, ni un calcul (« 25 − 13 = »), ni ce que
  l'écran montre déjà. Un malus s'écrit signé, avec sa cause : « Vent de face, −13 km/h ». Le détail
  attend une touche. Les répliques des abeilles gardent leur ton.
- Pour le rendu 3D, nomme la technique précise (« flow map », « particle system »), jamais un
  adjectif (« plus beau », « cinématique »). Le lexique est en section 7.1 du document
  d'orientations ; complète-le quand tu adoptes une technique.
- Les données géographiques viennent de l'IGN. N'ajoute aucune donnée ni aucun modèle dont
  la licence interdit la republication.
- La référence visuelle « Weatherglass » est une inspiration : ne copie pas son code, son
  auteur et sa licence sont inconnus.
- Un tronçon dit ce qu'il y a et où, jamais comment le dessiner.
- Un village d'abeilles en 3D se fait avec le skill `.claude/skills/creer-village/SKILL.md` ; sa fiche est dans
  `docs/villages/`.

## Travailler avec le mainteneur

- Le travail passe toujours par des sous-agents ou par des tickets Escouade.
- Commence par la réponse ou la prochaine action. Sois bref.
- Une seule question à la fois. Quand les choix se nomment, présente-les avec ce que chacun
  coûte et dis lequel tu recommandes.
- Ce que le mainteneur n'a pas décidé lui-même est marqué « choix de l'agent » dans les
  documents, pour qu'il puisse le corriger.
- Chaque décision est inscrite dans le document d'orientations, ou dans la conception de
  l'étape en cours.
- Dis ce que tu n'as pas vérifié. Les vérifications se font en amont, avant de construire.
- Tiens `docs/passation.md` à jour quand l'état du projet change.
