# La carte du voyage : revue 2 (ciblée)

Objet : `5ddb71b..667f183`, branche `feat/minicarte`. Les lignes citées sont celles de `667f183`.

## Verdict : APPROVED

Critical : 0. Important : 0. Minor : 3, plus une liste « hors tour ».

Ni tests, ni Chromium, ni capture. Une seule vérification exécutée, dans une copie hors du dépôt : la prochaine ville et la commune du tableau, comparées
tous les 25 m sur toute la ligne.

## 1. Les trois constats Important

| Constat | État | Preuve |
|---|---|---|
| I1, arrivée rejouée | Corrigé | `game.ts:167` passe `phaseOf(past.rest)` (`moment.ts:39`), qui distingue repos et arrivée. `carte-12` : « Au-dessus de Valensole », « Elle est à Valensole », ligne entière |
| I2, nuits à venir | Corrigé | `map.ts:40` ne garde que `night.s <= s` ; `map.ts:59` réserve `tonight` à la nuit issue de `ahead` |
| I3, `relief.json` | Corrigé | `test_tile.py:224` rejoue `make_relief` sans écrire et compare tout le texte au fichier publié |

Les tests échoueraient-ils sur l'ancien code ?

- **I2 : oui.** `map.test.ts:65` lit la classe des ronds. L'ancien code rendait deux `tonight` au kilomètre 30 ; le test attend une liste vide. Le faux DOM
  garde maintenant les attributs, ce qui règle aussi M2 pour ces ronds.
- **I3 : oui**, si un carré lointain ou une constante de `far.py` change sans que le fichier soit refait.
- **I1 : en partie.** `moment.test.ts:57` tient `phaseOf`. Le branchement dans `game.ts` n'est tenu que par la capture (`capture.mjs:632`), qui attend « Elle
  est à Valensole » : elle échouerait sur l'ancien code. Voir m1.

## 2. M1 : le lieu et la distance

- **Une seule source.** `placeWords` (`deck.ts:32`) sert au tableau (`deck.ts:79`) et à la carte (`map.ts:90`). L'ancien calcul du tableau a été déplacé, pas
  copié. La décision du contrôleur est respectée.
- **La distance est cohérente.** `nextTown` (`chart.ts:32`) compte jusqu'à `s`, l'entrée dans la commune, comme `communeAt`. Sur toute la ligne, tous les
  25 m : jamais la commune annoncée « dans N km » n'est celle du titre, et c'est toujours la plus proche devant elle.
- Au-dessus de Valensole, la ligne de distance disparaît, et la contradiction M3 avec elle. Le rapport et la passation le disent.

## 3. La fusion du tronc

- **Rien du tronc n'est perdu.** `main.ts`, `touch.ts`, `scene/`, `ui/buttons.ts`, `ui/trunk.ts`, `ui/credits.ts` et `ui/replay.ts` sont identiques à
  `d3a6242`. « Recentrer », l'orbite, la Malle depuis le paysage et « Crédits » sur la carte du vol sont donc ceux du tronc. Les règles du lien météo que le
  tronc avait retirées ne sont pas revenues.
- **Rien de la branche n'est perdu.** `map.ts`, `chart.ts`, leurs tests, la fabrique et `relief.json` sont inchangés par la fusion elle-même.
- **« Recentrer » et la petite carte.** Le bouton est dans le flux sur un téléphone, et sa marge négative annule sa hauteur. Le passage de `+` à `~`
  (`style.css:137`) est juste, puisqu'il se place entre les nouvelles et la carte.
- **Malle ouverte.** La petite carte passe à `opacity: 0` (`style.css:283`). La Malle est une boîte modale : tout ce qui est derrière est inerte, donc le
  bouton invisible ne reçoit ni focus ni appui. Il reste dans la page et garde son nom, posé une fois. À la fermeture, le navigateur rend le focus au bouton
  « Malle ».
- **Glissé et appui.** `bindTouch` n'écoute que l'image (`touch.ts:31`), et la petite carte n'en est pas une enfant. Un glissé parti d'elle ne tourne donc pas
  la vue, et un appui l'ouvre. La capture vérifie le glissé avec un vrai toucher (`capture.mjs:573`), et ouvre la carte par un clic de script.

## 4. Les images

Regardées avant la coupure : `carte-1`, `2`, `4`, `5`, `8`, `11`, `12`. Elles soutiennent le rapport.

- `carte-8` : la petite carte finit à 134 px et « Recentrer » commence à 294 px, comme annoncé. Les deux passent sous l'encoche simulée.
- `carte-2` et `carte-11` : le titre du tableau, puis « Montélimar, dans 2,7 km » et « dans 3,5 km ».
- `carte-1`, `carte-4`, `carte-8` : « Malle », « Tube », « Tableau de vol » en bas, sans chevauchement.

**À savoir :** les images `carte-*.png` ne sont plus dans `fabrique/bruts/captures/` à 15 h 50. Je ne les ai pas effacées, et je n'ai donc pas pu voir `carte-9`
ni `carte-14`. À refaire si elles doivent être montrées.

## Minor

- **m1.** Aucun test de `npm test` ne tient le branchement de `game.ts:167`. Si quelqu'un y remet `'resting'`, seule `--parcours carte` le verra.
- **m2.** La petite carte cachée par la Malle n'est ni testée ni photographiée. Lu dans le code seulement.
- **m3.** `docs/passation.md:600` dit encore que les mots de la carte viennent de `journeyWords` ; le titre vient de `placeWords`. La ligne 605 le dit bien.

## Hors tour

- Restent du premier tour, sans être bloquants : M4 (la nuit qui vient de tomber manque sur une carte restée ouverte), M5 (villes sans place sur un
  téléphone couché), M6 (courbes de niveau qui se croisent, encore visibles sur `carte-2`, `5` et `11`), M7 (poids du code non écrit), M8 (`svg` exporté par
  `map.ts`).
- Cas rare : le joueur touche un objet, puis ouvre la carte avant la réponse. Le tampon s'affiche par-dessus la carte, et la Malle ouverte depuis lui cache
  l'abeille qu'on habille. Fermer la carte à ce moment suffirait.

## ⚠️ Invérifiable ici

- Les 542 tests, `check.mjs` et la capture sans erreur : lus dans le rapport.
- La nouvelle fusion en cours dans l'arbre de travail : hors de cette revue.
- Un vrai téléphone, Safari, Firefox, un lecteur d'écran.
