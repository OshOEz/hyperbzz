# E1 : essai de rendu (jetable)

Une abeille de remplacement survole le plateau de Valensole en été. La page sert à savoir si le
rendu WebGPU de three.js tient sur téléphone, et ce que coûte chaque technique. Résultat écrit :
[`docs/explorations/e1-rendu.md`](../../docs/explorations/e1-rendu.md).

Ce code sera jeté. Il s'écarte donc volontairement des règles du jeu définitif :

- JavaScript en modules simples, sans build, au lieu de TypeScript ;
- textes de la page en français seulement, écrits en dur, sans système de traduction.

## Lancer

```sh
python3 -m http.server 8811 --directory site
```

Puis ouvrir `http://localhost:8811/` (`?webgl` force le repli WebGL2). La page charge three.js
0.188.0 depuis `cdn.jsdelivr.net` et rien d'autre de l'extérieur. Un navigateur n'ouvre WebGPU qu'en
HTTPS ou sur `localhost` : par l'adresse IP locale, un téléphone aura donc le repli.

## Fichiers

| Chemin | Rôle |
|---|---|
| `site/` | La page à publier telle quelle |
| `site/js/terrain.js` | Calculs purs : relief, thalweg, parcelles |
| `site/js/world.js` | Scène et matériaux TSL, bascule des techniques |
| `site/js/bee.js` | `createBee()`, à remplacer par le GLB de l'abeille |
| `site/js/bench.js` | Statistiques d'images et banc de mesure |
| `site/data/*.json` | Relief de l'IGN, RGE ALTI®, extrait le 26/12/2026, Licence Ouverte 2.0 |
| `outils/fetch-terrain.mjs` | Télécharge une grille d'altitudes (lancé une fois) |
| `outils/check.mjs` | Vérifie les calculs de terrain : `node outils/check.mjs` |
| `outils/capture.mjs` | Captures et console dans un Chromium sans écran (`npm install` d'abord) |
| `outils/bench-check.mjs` | Vérifie le banc de mesure (fin, page quittée, rechargement, carte graphique perdue) |
| `captures/` | Meilleures captures |
