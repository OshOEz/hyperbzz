# E9 : combat au rythme, énergie et vol libre (jetable)

Une embuscade et un vol piloté au-dessus du vrai tronçon de Valensole, pour juger au pouce.
Résultat écrit : [`docs/explorations/e9-combat.md`](../../docs/explorations/e9-combat.md).

Ce code sera jeté : JavaScript sans étape de build, textes en français écrits en dur.

## Lancer

```sh
python3 -m http.server 8861 --directory site
```

Puis ouvrir `http://localhost:8861/` (`?moteur=webgl` force le repli WebGL2). La page charge
three.js 0.188.0 depuis `cdn.jsdelivr.net`, et rien d'autre de l'extérieur.

## Structure

| Chemin | Rôle |
|---|---|
| `site/js/rhythm.js` | Cercles, tolérance, combos, énergie, sans aucun dessin. Les valeurs des règles sont dans `DEFAULTS` |
| `site/js/gestures.js`, `modes.js` | Passe 3, sans aucun dessin : lecture des gestes ; règles de « Enchaîne puis regarde » et de « Gestes » |
| `site/js/duel.js`, `blows.js`, `sparks.js` | Mise en scène du duel ; poses clés des coups de l'abeille ; éclats |
| `site/js/pilot.js` | Le vol libre, sans aucun dessin : trois sortes d'ordres, sol, plafond, demi-tour au bord |
| `site/js/main.js` | La page : deux modes, caméra, toucher, réglages, relevé |
| `site/js/hud.js`, `hornets.js`, `stats.js` | Cercles dessinés en 2D, adversaires, cadence d'images |
| `site/js/` (le reste), `site/data/` | Repris de `../assemblage`, avec deux poses de plus |
| `site/modeles/` | Copies : une abeille de `../e6-squelette`, deux frelons et la Reine de `../e6-atelier`. Licence : [`../MODELES.md`](../MODELES.md) |
| `outils/check.mjs` | Vérifie rythme, énergie et vol, puis simule des joueurs : `node outils/check.mjs` |
| `outils/test/` | Les tests de la passe 3, lancés par `check.mjs` |
| `outils/essai.mjs` | Joue la page avec de vrais événements tactiles dans un Chromium sans écran |
| `captures/` | Captures en 390 × 844 |

Mentions à garder avec les données : voir [`../e3-troncon/SOURCES.md`](../e3-troncon/SOURCES.md) et
« Sources des données et des modèles » dans la page.
