# Essai E6 : le squelette de l'abeille

Essai jetable. Il compare le squelette posé par Meshy et un squelette maison, puis anime les deux
avec les mêmes poses écrites par le code. Les conclusions sont dans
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

Dans le JSON, l'unité est celle du modèle, haut de 1 environ, pieds à y = 0, L = gauche de l'abeille :

| Champ | Rôle |
|---|---|
| `joints` | position de chaque articulation |
| `ends` | bout de chaque membre, qui donne sa direction |
| `blend` | demi-largeur de la zone pliée autour d'une articulation |
| `radius` | épaisseur de chaque os, pour `--fusionne` seulement |
| `anchors` | point d'accroche des accessoires et os qui les porte |
| `shift` | facultatif : déplace une coquille entière (dard détaché du corps) |
| `shells` | nom de chaque coquille, de la plus grosse à la plus petite |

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
node captures.mjs yeux            # une planche : comparaison, yeux, facettes, mesures
```
