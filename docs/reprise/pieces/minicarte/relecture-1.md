# La carte du voyage : revue 1

Objet : `8012465..5ddb71b`, branche `feat/minicarte`. Les lignes citées sont celles de `5ddb71b`.
Vérifié hors du dépôt, dans une copie extraite de `5ddb71b` : `relief.json` refabriqué, deux rejeux joués avec le vrai `createMap`, le poids du code. La
suite de tests, Chromium et les captures n'ont pas été lancés.

## Conformité à la demande

❌ **Deux écarts.**

1. La carte dit faux dans certains rejeux (I1, I2). Le brief demande qu'elle reste juste « in a replay if the landscape view exists there ».
2. `relief.json` est un fichier fabriqué, et aucun test ne le compare à ce que produit `fabrique/make.py` (I3).

Le reste est là :

| Exigence | Constat |
|---|---|
| Petite carte dans le paysage | Vrai `<button>` nommé par i18n (`map.ts:77`), 112 px, focus visible (`carte-4`, `carte-7`), marge sûre en haut et à gauche (`style.css:132`) |
| Grande carte | `showModal`, cap vers le haut, tiers bas (`chart.ts`, `frameOf`), deux cadrages, « Fermer », Échap, retour du focus (`map.ts:100`) |
| Même source que le tableau de vol | Position par `liveS`, « reste », étapes et heure par `journeyWords`. La prochaine ville n'existe pas au tableau ; sa distance part du même `liveS` |
| Mouvement réduit | Aucune animation, pour personne |
| Coût 3D | Aucun objet three.js ajouté, `BUDGET` absent du diff |
| Pas de service extérieur, pas de tuile | Le relief vient de `referentiel/lointain/`, déjà au dépôt. Source déclarée dans `SOURCES.md` |
| Textes | Cinq clés, fr et en. Aucun texte en dur |
| Fichiers réservés à l'autre branche | Un seul touché, `deck.ts`, d'un mot |

Rien de superflu. Les limites annoncées (étapes futures inconnues, villes posées sur la ligne, pas de carte au vol libre) sont dites dans le rapport et la passation.

## Points forts

- La géométrie est pure et séparée du dessin (`chart.ts`). Elle est testée au départ, en virage, au dernier kilomètre, tous les 5 km, et sur une ligne de
  hameaux.
- Rien n'est lu avant le premier paysage. Le dessin est refait au plus une fois par seconde, et seulement après un pixel de déplacement (`map.ts:41`).
- La carte s'ouvre sans son relief et sans le carnet, et c'est testé.
- `relief.json`, refabriqué dans la copie, est **identique à l'octet près** au fichier du dépôt : 125 courbes, 5 220 points, 32 836 octets, 9 689 en gzip.

## Constats

### Critical

Aucun.

### Important

**I1. Rejouer l'arrivée annonce « Valensole dans 1 étape, si tu la réveilles au lever ».** `moteur/src/pages/game.ts:167`, `moteur/src/ui/map.ts:92`
- Scénario : l'abeille est arrivée. Le joueur ouvre le carnet, touche la ligne « arrivée », puis la petite carte. Le bandeau jaune affiche cette phrase, avec
  « reste 0 », alors qu'elle est à Valensole.
- Cause : `game.ts:167` traduit tout instant posé par `phase: 'resting'`, même quand `past.rest` vaut `'arrived'`. Au bout de la ligne, `nextTown` rend
  `null` et le bandeau prend `words.stages`. `journeyWords` y compte une étape de plus pour une abeille au repos.
- Reproduit : `['Valensole dans 1 étape, si tu la réveilles au lever', '0 km.', '', '']`.
- Correction : passer `'arrived'` quand `past.rest === 'arrived'`, et tester ce cas. Vérifier alors que la carte ouvre bien sur la ligne entière.

**I2. Dans un rejeu, les nuits suivantes apparaissent, en jaune, comme « ce soir ».** `moteur/src/ui/map.ts:58`, `:107`
- Scénario : au troisième jour, le joueur rejoue un instant du premier jour, ouvre la carte et touche « Toute la ligne ». Les nuits 1 et 2 sont devant elle,
  toutes deux en jaune, la couleur réservée à la nuit à venir.
- Cause : `slept` prend toutes les nuits du carnet, sans tenir compte de l'instant rejoué, et la couleur dépend seulement de `at > s`.
- Reproduit au kilomètre 30, avec des nuits aux kilomètres 61 et 124 : les deux ronds ont la classe `tonight`.
- Le commentaire de `game.ts:167` promet « nothing of what came next », et le rapport « sans les heures à venir ». `carte-10` ne montre pas le défaut : la
  nuit 2 y est déjà derrière elle.
- Correction : ne garder que les nuits déjà passées (`at <= s`), et donner la classe `tonight` à la seule nuit issue de `ahead`.

**I3. Aucun test ne tient `relief.json` à la fabrique.** `commun/referentiel.test.ts:81-91`
- La contrainte du projet est explicite : un fichier fabriqué doit correspondre à ce que produit `make.py`, avec un test. Celui-ci vérifie le poids, les
  altitudes et la distance à la ligne, pas la correspondance.
- Scénario : on refabrique un carré lointain, ou on change `LEVELS`, `ROUGH` ou `SHORTEST` dans `far.py`. `make.py carreaux` ne relance pas `relief`. La carte
  garde l'ancien relief et tout reste vert.
- Correction : dans `fabrique/tests/`, recalculer `far.contours(far.smooth(docs))` depuis `referentiel/lointain/` et comparer au fichier. Aucun réseau n'est
  nécessaire. Le fichier actuel passerait.

### Minor

**M1. Le tableau de vol dit « Au-dessus de Valensole » quand la carte dit « Valensole, dans 10 km ».** `moteur/src/ui/chart.ts:30` lit `at` (le plus près du
centre), `communeAt` (`commun/line.ts:29`) lit `s` (l'entrée dans la commune). L'écart touche presque toutes les villes annoncées : 10 km pour Valensole,
5,8 pour Cavaillon, 5,0 pour Bollène, 3,6 pour Montélimar. Ce n'est pas un calcul qui dérive, et viser le centre se défend. Mais les deux écrans semblent se
contredire, et ni le rapport ni la passation ne le disent. À décider, puis à écrire.

**M2. Le « point jaune, testé » du rapport ne l'est pas.** `moteur/src/ui/map.test.ts:46-55` cherche seulement les textes « 1 » et « 2 ».
`dom.fake.ts` a un `setAttribute` vide : aucune couleur, aucun tracé, aucune rotation de l'abeille n'est vérifié. C'est ce qui a laissé passer I2.

**M3. Au dernier kilomètre, deux chiffres se contredisent.** « Valensole, dans 0,4 km » et « 0 km. » sur le même écran. Le test `map.test.ts` fige cet état.

**M4. La nuit qui vient de tomber disparaît d'une carte restée ouverte.** `map.ts:40` retire `tonight` dès qu'elle se pose, et `slept` n'est lu qu'à
l'ouverture (`map.ts:107`). Fermer puis rouvrir la carte suffit à la retrouver.

**M5. Des noms disparaissent sans rien dire sur un téléphone couché.** `chart.ts`, `namesIn` : une ville sans place perd aussi son point. Voir `carte-6` plus
bas.

**M6. Des courbes de niveau se croisent.** `fabrique/far.py:83` simplifie chaque courbe seule, jusqu'à 150 m. Deux altitudes voisines peuvent se couper, ce
qu'une carte ne fait jamais. Visible sur `carte-2`, `carte-5` et `carte-10`, à droite de Châteauneuf-du-Rhône.

**M7. Le poids du code n'est pas donné.** Le rapport donne celui de `relief.json`, pas celui que reçoit chaque joueur au chargement. Mesuré ici pour
`chart.ts` et `map.ts` : 7,1 Ko minifiés, 3,3 Ko en gzip, plus environ 3 Ko de CSS avant compression. C'est petit ; il reste à l'écrire.

**M8. L'outil `svg` est exporté par `ui/map.ts` (`:20`) et importé par `pages/demo.ts` (`:16`).** La démonstration dépend ainsi de la carte du jeu, dont elle
ne se sert pas. Un petit fichier commun serait plus juste.

## Ce que montrent les images, et que le rapport ne dit pas

Les 13 images annoncées existent et correspondent au rapport. Elles sont postérieures au dernier commit.

- **`carte-6` (téléphone couché, toute la ligne)** : Cruas, Mallemort et Jouques manquent, nom et point. « Manosque » est écrit juste à droite du point de
  Cavaillon, si bien qu'on lit que ce point est Manosque.
- **`carte-7` (petite carte, 360 px)** : « Volx » est écrit sur la ligne et cache une partie du chemin devant elle. Le nom « Manosque » est loin de son point.
- **`carte-2`, `3`, `5`, `6`, `10`** : le rond de la nuit 2 touche l'abeille ou passe dessous. Sur `carte-2`, « Savasse » est écrit en travers de la ligne.
- **Les ronds « 1 » et « 2 »** n'ont aucune légende : rien n'explique au joueur que ce sont ses nuits.
- **`carte-5`, `6`, `12`, `13` (écrans larges)** : la colonne de gauche est vide aux deux tiers environ, et la carte n'a que le reste de l'écran.
- **Toutes les grandes cartes** : le premier bouton porte l'anneau épais du focus dès l'ouverture, et paraît enfoncé. Le script clique sans doigt : à regarder
  sur un vrai téléphone.
- **Images périmées** : `carte-9-paysage-bureau.png`, `carte-10-suivre-bureau.png` et `carte-11-ligne-bureau.png` (12 h 10) restent à côté des bonnes et
  portent les mêmes numéros.

## ⚠️ Invérifiable depuis le diff

1. Safari, Firefox, un vrai téléphone, un écran à encoche, un lecteur d'écran : le rapport le dit aussi.
2. La réunion avec la branche de « Recentrer » et « Malle » : `style.css`, `game.ts` et `capture.mjs` sont touchés des deux côtés. À reprendre en photo après
   la fusion, à 360 px, droit et couché.
3. Un objet au bord du chemin qui passerait sous la petite carte : aucune image ne montre les deux ensemble.
4. L'arrivée, le repos et la nuit à venir : sur aucune image. I1 et I2 sont dans cette zone.
5. Les 519 tests, `check.mjs` et la capture sans erreur : lus dans le rapport, non rejoués.

## Verdict

**Qualité : à corriger.** Le dessin, le découpage et le coût sont bons. I1 et I2 tiennent chacun en une ligne ou deux, I3 en un test. Ajouter aux tests de la
carte les deux rejeux décrits ici, en vérifiant la classe des ronds.
