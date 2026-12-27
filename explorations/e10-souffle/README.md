# E10 : la course au souffle (jetable)

Une course contre un adversaire simulé, sur un seul téléphone : on souffle dans le micro, ou on touche
l'écran en rythme. Résultat écrit : [`docs/explorations/e10-souffle.md`](../../docs/explorations/e10-souffle.md).

Page privée : https://claude.ai/artifact/6kv996uohe9HK6gVuhuX8c. À ouvrir dans Safari ou Chrome : le micro
ne marche pas dans l'application Claude.

Ce code sera jeté : JavaScript sans étape de build, textes en français écrits en dur.

## Lancer

```sh
python3 -m http.server 8860 --directory site
```

Puis ouvrir `http://localhost:8860/`. Le micro n'est donné que sur `localhost` ou en HTTPS : par
l'adresse du réseau local, un téléphone ne l'aura pas. La page charge three.js 0.188.0 depuis
`cdn.jsdelivr.net`, et rien d'autre de l'extérieur.

## Structure

| Chemin | Rôle |
|---|---|
| `site/` | La page à publier telle quelle |
| `site/js/blow.js` | Calculs purs : du son à quelques nombres, puis à une poussée de 0 à 1 |
| `site/js/mic.js` | Le seul fichier qui touche au micro |
| `site/js/race.js` | Calculs purs : mouvement, adversaire simulé, toucher en rythme |
| `site/js/scene.js` | Le stade, le tube et les deux abeilles, en formes simples |
| `site/js/main.js` | Les écrans, le réglage du micro, la course, les mesures |
| `outils/check.mjs` | Vérifie mouvement, détection et vie privée, sans navigateur : `node outils/check.mjs` |
| `outils/capture.mjs` | Une course complète dans un Chromium sans écran, avec un micro simulé |
| `outils/sons-reels.mjs` | Passe le détecteur sur 48 vrais sons, téléchargés le temps de l'essai |
| `captures/` | Une planche de quatre captures |

`capture.mjs` et `sons-reels.mjs` prennent `playwright-core` et three.js dans `../e1-rendu`
(`npm install` là-bas), et le chemin d'un Chromium dans la variable `CHROMIUM`.

Aucun son n'est gardé dans le dépôt. Aucun modèle non plus : les abeilles sont dessinées par le code.
