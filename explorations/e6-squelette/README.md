# Essai E6 : le squelette de l'abeille

Essai jetable. Il compare le squelette posé par Meshy et un squelette maison, puis anime les deux
avec les mêmes poses écrites par le code. Le Méca, un robot, et l'Exo, une
armure en corps entier, tous deux 1,5 fois plus grands que l'abeille, y portent le même squelette, plus
deux os d'épaulière, et les mêmes poses. Les conclusions sont dans
[`docs/explorations/e6-squelette.md`](../../docs/explorations/e6-squelette.md).

Les textes de la page sont écrits en dur, en français : il n'y a pas de système de traduction ici.
Le jeu, lui, passera par ses fichiers de traduction.

## Squeletter un nouveau modèle

```sh
npm ci
node squeletter.mjs bruts/mon-abeille.glb
```

1. Le script propose les articulations et les écrit dans `articulations/mon-abeille.json`.
2. Il écrit le modèle squeletté et ses ancres dans `site/modeles/`.
3. Ajouter une ligne `<option>` dans `site/index.html`, puis cocher « Afficher les os ».
4. Corriger le JSON à la main si un os tombe à côté, puis relancer la même commande.

Le modèle doit être debout, regarder vers +z, bras écartés, et fait de coquilles séparées (tête,
torse, bras, jambes), ce que donne Meshy T3. `--proposer` recalcule les articulations et **écrase
les corrections**. `--fusionne` traite un corps d'un seul tenant, à partir d'un JSON déjà écrit :
c'est un essai, le résultat va dans `bruts/`. `--test` lance l'auto-test.

`--rigide` accepte dans `shells` le nom d'un os à la place d'un nom de membre : la coquille entière suit
cet os, sans se plier. C'est pour un robot, fait de pièces dures ; le JSON s'écrit alors à la main, le
script ne sait pas nommer ces pièces.

```sh
node squeletter.mjs --rigide bruts/meca-robot-t3.glb
```

`cuts`, dans le JSON, découpe les membres d'une peau soudée, sans option : c'est le cas de l'Exo, dont le
torse, les bras et les jambes ne font qu'une coquille. Chaque découpe part d'un point du membre
(`seed`) et gagne de proche en proche sur la surface, sans passer un plan (`plane` : point, normale)
ni entrer dans une sphère (`sphere` : centre, rayon), ni reprendre une découpe précédente. Le JSON
s'écrit à la main ; les coupes se placent sur les joints noirs de l'armure, qui cachent les plis.

```sh
node squeletter.mjs bruts/exo-robot-t3.glb
```

Dans le JSON, l'unité est celle du modèle, haut de 1 environ, pieds à y = 0, L = gauche de l'abeille :

| Champ | Rôle |
|---|---|
| `joints` | position de chaque articulation |
| `ends` | bout de chaque membre, qui donne sa direction |
| `blend` | demi-largeur de la zone pliée autour d'une articulation |
| `normals` | facultatif : direction du pli d'une articulation, quand elle n'est pas la bissectrice |
| `cuts` | facultatif : membres à découper dans une peau soudée ; `blend` est la demi-largeur du raccord |
| `radius` | épaisseur de chaque os, pour `--fusionne` seulement |
| `anchors` | point d'accroche des accessoires et os qui les porte |
| `shift` | facultatif : déplace une coquille entière (dard détaché du corps) |
| `shells` | nom de chaque coquille, de la plus grosse à la plus petite |
| `scale` | facultatif : taille affichée, 1 étant celle de l'abeille |
| `doubleSided` | facultatif : `true` si une coquille est restée ouverte |
| `limits` | facultatif : butée d'une articulation vers l'avant, en radians |
| `follow` | facultatif : plaque qui prend une part (`share`) de la rotation d'un autre os (`bone`), jusqu'à `most` radians |
| `glow` | facultatif : zone lumineuse, contour convexe en (abs(x), y), profondeur minimale `back`, couleurs `rim` et `core`, `intensity`, largeur du dégradé `fade` ; une liste pour plusieurs zones |
| `finitions` | facultatif : le métal, même forme que dans l'atelier |
| `glow[].verre` | facultatif, de 0 à 1 : la zone devient du verre, avec un dégradé rond et un reflet |

## Voir la page

```sh
python3 -m http.server 8813 --directory .
```

Puis ouvrir `http://localhost:8813/site/`. `?moteur=webgl` force WebGL 2. Seul `site/` est à publier.

## Le squelette de Meshy n'est pas ici

Il appartient à Meshy et ne se republie pas. `bruts/` est ignoré par git. Pour comparer en local,
y poser `rig-meshy-r3a-athlete.glb`, puis lancer `node squeletter.mjs bruts/rig-meshy-r3a-athlete.glb` :
la copie allégée reste dans `bruts/`. Sans elle, la page affiche « non disponible ici ».

## Refaire les planches et les mesures

Avec le serveur ci-dessus et un Chromium de Playwright (ou `CHROMIUM=/chemin/vers/chrome`) :

```sh
node captures.mjs                 # tout
node captures.mjs yeux            # une planche : comparaison, yeux, facettes, meca, exo, mesures
```
