# La carte du voyage : rapport

Branche `feat/minicarte`, dossier `/data/Hyperbzz-vue`, partie de `8012465`. Rien n'est poussé.

## Ce que voit le joueur

1. **Dans le paysage**, une petite carte de 112 px en haut à gauche : la ligne, en jaune devant elle et en lavande derrière, l'abeille en flèche tournée
   vers son cap, deux ou trois villes, les courbes de niveau. Le nord est en haut.
2. **Il la touche** : la carte s'ouvre en plein écran. Elle est au tiers bas, son cap vers le haut. En tête, « Montélimar, dans 6,3 km ». En bas, la borne
   « reste 186 », « Valensole aujourd'hui », « Elle arrive dans 6 h 06 ». Une boussole dit où est le nord.
3. **« Toute la ligne »** montre le voyage de Lyon à Valensole, nord en haut, avec les nuits passées, numérotées. « Suivre » revient à elle. « Fermer » ou
   Échap referment, et le focus revient à la petite carte.

## Les choix de l'agent, et pourquoi

- **36 km de côté pour la petite carte**, pas la ligne entière : 318 km dans 112 px ne disent rien. 25 km devant elle sur la grande.
- **La prochaine ville** : une commune sans plus grande qu'elle à moins de 10 km le long de la ligne. 19 de Lyon à Valensole, tous les 18 km environ.
  « Toute la ligne » ne nomme que celles-là. Pas de seuil d'habitants : la règle marche sur une ligne de hameaux (testé).
- **Des courbes de niveau**, tirées des 179 carrés lointains du dépôt : sans elles, la carte n'était qu'une ligne et des noms. 33 Ko, 10 Ko compressé, lus au
  premier paysage. Elles s'effacent vers 40 km de la ligne : le relief connu s'arrête en carrés de 16 km.
- **Aucune animation, pour personne** : à 25 km/h, la grande carte avance d'un pixel toutes les sept secondes. Le réglage « moins d'animations » est donc
  respecté d'office.
- **Arrivée, elle ouvre sur la ligne entière.** Dans un rejeu, la carte montre le lieu rejoué, sans les heures à venir.
- **Pas de petite carte au vol libre ni dans la démonstration.** Le plateau fait 5 km, à côté de la ligne ; la démonstration a déjà sa carte.

## Ce que les données ne permettent pas

- **La position des villes** n'est pas dans `lieux.json` : chaque ville est posée sur la ligne, là où elle passe au plus près.
- **Les étapes à venir** ne sont pas connues de la page : elle sait où elle se pose ce soir (point jaune), et combien d'étapes suivent, pas où.
- **Les rivières** ne sont dans le dépôt qu'à moins de 1 km de la ligne, **les limites de département** pas du tout. Rien n'a été dessiné à leur place.

## Ce qui a changé

| Où | Quoi |
|---|---|
| `moteur/src/ui/chart.ts` | Nouveau : la géométrie, la prochaine ville (`:30`), les trois cadrages (`:39`), la place des noms (`:61`) |
| `moteur/src/ui/map.ts` | Nouveau : la petite carte, la grande, le dialogue (`:27`). Les mots viennent de `journeyWords` |
| `moteur/src/pages/game.ts` | `:65` la crée, `:90` la place, `:167-168` la nourrissent, `:72` et `:149` la ferment |
| `moteur/src/style.css` | `:131` et suivantes, `:297` pour un écran large ; la règle des rejeux laisse passer la carte |
| `moteur/src/ui/deck.ts` | Un mot : `MARKER` est exporté |
| `moteur/src/pages/demo.ts` | Son petit outil `svg` vient maintenant de `map.ts` |
| `fabrique/far.py:43`, `:57`, `make.py:174` | `python3 fabrique/make.py relief <ligne>` écrit `relief.json`. À lancer pour chaque nouvelle ligne |
| `outils/capture.mjs:421` | `--parcours carte` |
| `traductions/`, `referentiel/SOURCES.md`, `docs/passation.md` | Cinq textes, la source du relief, la section « La carte du voyage » |

## Ce qu'une couche de plus apporterait

Proposition, rien n'est téléchargé. Les poids sont des estimations, pas des mesures.

1. **Les grandes rivières** (Rhône, Isère, Drôme, Durance) : la couche la plus utile, la ligne les suit. BD TOPO de l'IGN, Licence Ouverte, déjà une source
   du dépôt. De l'ordre de 5 à 15 Ko.
2. **Les limites de département** : ADMIN EXPRESS de l'IGN, même licence, déjà une source. De l'ordre de 10 Ko. Moins utile : la ligne passe d'une rive du
   Rhône à l'autre, donc d'un département à l'autre, une vingtaine de fois.

## Commits

- `ca62614` Tire les courbes de niveau de la carte des carrés lointains
- `3a42c2e` Pose la carte du voyage sur le paysage, et l'ouvre en plein écran
- `212cdb3` Photographie la carte du voyage, et la note dans la passation
- `5ddb71b` Attend du rejeu le lieu de la dernière ligne du carnet

## Vérifications, sur `5ddb71b`

- `node outils/check.mjs` : vert, 1 834 fichiers suivis. Il lance `npm test` (519 tests, 0 échec), les types et les tests de `fabrique/`.
- Nouveaux tests : 7 pour la géométrie, 6 pour la carte elle-même (ouverture, fermeture, focus, repos, arrivée, dernier kilomètre, rejeu, sans réseau),
  1 pour `relief.json`, 3 pour les courbes.
- `outils/capture.mjs --parcours carte` : 13 images, aucune erreur. Il vérifie aussi que rien ne couvre la petite carte, que les boutons font au moins 44 px,
  et qu'Échap ferme la carte et rend le focus.
- Trois passages avaient échoué avant celui-ci : deux sur des erreurs de mon script ou du dessin, corrigées ; un parce que la page est tombée au chargement,
  avant tout affichage. La machine manquait alors de mémoire (huit calculs d'un autre agent) : cause probable, pas prouvée. Le même code est passé ensuite.

## Les images

Dans `/data/Hyperbzz-vue/fabrique/bruts/captures/`, toutes regardées :

| Écran | Paysage | Suivre | Toute la ligne |
|---|---|---|---|
| Téléphone droit, 390 × 844 | `carte-1-paysage.png` | `carte-2-suivre.png` | `carte-3-ligne.png` |
| Téléphone couché, 844 × 390 | `carte-4-paysage-couche.png` | `carte-5-suivre-couche.png` | `carte-6-ligne-couche.png` |
| Petit téléphone, 360 × 640 | `carte-7-paysage-petit.png` | `carte-8-suivre-virage.png` (le virage de Manosque) | |
| Rejeu, 360 × 640 | `carte-9-rejeu.png` | `carte-10-rejeu-suivre.png` | |
| Ordinateur, 1280 × 800 | `carte-11-paysage-bureau.png` | `carte-12-suivre-bureau.png` | `carte-13-ligne-bureau.png` |

## Ce qui n'est pas vérifié

- Un vrai téléphone, Safari, Firefox, un lecteur d'écran, un écran à encoche.
- Le point jaune de la nuit à venir : testé, mais sur aucune image (dans la capture, elle arrive le jour même).
- L'arrivée et le repos : testés, pas photographiés.
- La réunion avec la branche qui ajoute « Recentrer » en haut à droite et « Malle » en bas. La petite carte est en haut à gauche, hors de leur chemin, mais
  `style.css`, `game.ts` et `capture.mjs` sont touchés des deux côtés.

## Reprise du tronc

`d478be9` « Reprend le tronc » fusionne `origin/main` (`d3a6242`). Rien du tronc n'est retiré. Quatre conflits : `style.css`, `outils/capture.mjs`,
`fr.json`, `en.json` ; les deux côtés sont gardés.

- **« Recentrer » est dans le flux sur un téléphone**, entre le bandeau des nouvelles et la petite carte. Sa marge négative annule sa hauteur, donc il ne la
  déplace pas ; la règle de la petite carte sous un bandeau est passée de `+` à `~`, sans quoi elle ne s'appliquait plus.
- **Un glissé qui part de la petite carte** ne tourne pas la vue : `bindTouch` n'écoute que l'image, et la petite carte est un bouton au-dessus.
- **La Malle s'ouvre maintenant depuis le paysage** : la petite carte s'efface avec elle, comme « Recentrer ».
- `--parcours carte` vérifie à 360 px, avec une encoche simulée de 47 px : le glissé depuis la carte, l'écart avec « Recentrer », la carte qui ne bouge pas.

`npm test` 542/542 et `check.mjs` (1 840 fichiers) passent sur cette fusion.

## Tour 1

| Constat | Commit | Correction | Test |
|---|---|---|---|
| I1 | `6d9bc97` | `phaseOf`, à côté de `restOf` : un instant rejoué est un vol, un repos ou une arrivée | `moment.test.ts`, `map.test.ts` |
| I2 | `c2e780b` | Seules les nuits déjà passées à l'instant montré ; le jaune va à la seule nuit de ce soir | `map.test.ts`, sur la classe des ronds |
| I3 | `1973e1e` | `make_relief` rejoué et comparé au fichier, à l'octet près, en 1,4 s | `fabrique/tests/test_tile.py`, rouge si `LEVELS` change |
| M1 | `560d9ce` | `placeWords`, la seule source du titre du tableau et de la carte | `deck.test.ts`, `map.test.ts` |

**M1, à savoir.** Le tableau de vol n'a pas d'« entre deux » : les communes se suivent bord à bord, et il dit toujours « Au-dessus de X ». Il n'a pas non
plus de distance à une ville. La carte a donc toujours le même titre que lui, et garde dessous « Valence, dans 12 km », comptée jusqu'au bord de la
commune. Au-dessus de Valensole, les dix derniers kilomètres, cette ligne disparaît : il reste « 0 à 10 km » sur la borne. M3 disparaît avec elle.

**Vérifié** sur `560d9ce` : `npm test` et `check.mjs`. Après lui, `667f183` ne change que `outils/capture.mjs` (`node --check` passe).
`--parcours carte` : 15 images, « console: no error ». À 360 px avec encoche, la petite carte finit à 134 px et « Recentrer » commence à 294 px ; elle ne
bouge pas, et le glissé parti d'elle ne tourne pas la vue. Le script compare aussi, dans la page, le titre du tableau et celui de la carte.
Une première passe s'est arrêtée à l'arrivée rejouée : l'étape inventée par le script n'avait pas de départ. Corrigé dans le dernier commit.

## Seconde reprise du tronc

- `93673d1` « Reprend le tronc » fusionne `origin/main` (`e7cea16`) : les données dans PostgreSQL et l'interrupteur « Réaliste (bêta) ». Tout le tronc
  est gardé ; `serveur/` est identique au sien. Deux conflits : `ui/dom.fake.ts`, `outils/capture.mjs`. Le parcours `carte` attend maintenant la base,
  devenue asynchrone.
- `4fce06f` ne change que `outils/capture.mjs` : la place de la petite carte se mesure sans le bandeau du réseau.

**Vérifié** sur `4fce06f` : `npm test` 571/571, `check.mjs` sans erreur (1 847 fichiers), `--parcours carte` : 16 images, « console: no error ».

| Demande | Constat |
|---|---|
| Rangée de boutons et petite carte | Ne se touchent ni debout (360 et 390 px), ni couché, ni sur ordinateur (`alone`) |
| La grande carte recouvre l'interrupteur | Oui, debout et couché (`covers`) |
| Bascule du rendu | Petite carte à 22,4 ; 11,2 px avant et après, 112 px de large, et à jour après un saut de 165 km (`carte-7`) |
| Encoche de 47 px, 360 px | La petite carte finit à 134 px, « Recentrer » commence à 294 px |

**Ce qui a accroché**

- Première passe : « the small map moved when the look changed ». La page affichait « Pas de réseau » (visible sur `carte-6`), un bandeau qui pousse la
  petite carte vers le bas, et la place de référence a sans doute été prise à ce moment. Mesurée sans le bandeau, elle ne bouge pas.
- Seconde passe : **`carte-1` n'a pas de décor**, et le script ne l'a pas signalé. La passe précédente, avec le même code de page, le montre au même
  endroit (`carte-1-paysage-passe-precedente.png`), et `carte-4` l'a deux minutes plus tard. Cause probable, non prouvée : `ready` lit
  `data-tiles=ready` laissé par l'endroit d'avant, tant que la page n'a pas dessiné le nouveau. À corriger dans `fly` si cela revient.
- Un premier `check.mjs` rouge : `serveur/find.test.ts:111` a dépassé ses 60 s, machine chargée. Seul, il prend 18 s ; `check.mjs` est vert depuis.
- À 390 px la rangée fait trois boutons puis un (« Tableau de vol » seul). À 360 px, deux et deux. C'est la règle du tronc, laissée telle quelle.

Pas vérifié : un vrai téléphone, Safari, Firefox, un lecteur d'écran, la grande carte ouverte pendant une bascule, un rejeu en réaliste.

### Temps mesurés sur cette machine

Quatre cœurs, 7,6 Go de mémoire, partagés avec d'autres agents : charge moyenne de 5 à 9. Les écarts viennent surtout de là.

| Tâche | Temps |
|---|---|
| `npm ci` | 9 s au plus (contrôle des types compris) |
| `npm run build` | 1 à 2 s |
| `npm test` | 102 s, 167 s et 461 s, selon la charge |
| `node outils/check.mjs` | 116 s et environ 3 min 20 ; jusqu'à 9 min au plus chargé |
| `python3 fabrique/make.py relief lyon-valensole` | 1,6 s |
| Tests de la fabrique (59) | 7,7 s |
| `--parcours carte`, verrou obtenu | 9 min 18 (16 images). Une passe de 15 images : 5 min 13, attente éventuelle comprise |
| Attente du verrou de capture | 5 min 58 mesurées ; environ 29 min estimées pour la passe d'avant |
| Quatre premières passes, attente comprise | 64, 51, 26 et 58 min ; part de l'attente non mesurée |

Huit passes `--parcours carte` en tout. Reprises : défauts de dessin vus sur les images, attentes fausses du script, une page tombée faute de mémoire
(cause probable), une étape inventée sans départ, puis le bandeau du réseau.
