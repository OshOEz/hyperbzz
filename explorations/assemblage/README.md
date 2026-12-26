# Assemblage : l'abeille au-dessus du vrai Valensole (jetable)

L'abeille articulée de E6 survole le vrai tronçon de E3, dessiné avec les techniques de E1.
Résultat écrit : [`docs/explorations/assemblage-valensole.md`](../../docs/explorations/assemblage-valensole.md).

Ce code sera jeté : JavaScript sans étape de build, textes en français écrits en dur.

## Lancer

```sh
python3 -m http.server 8851 --directory site
```

Puis ouvrir `http://localhost:8851/` (`?moteur=webgl` force le repli WebGL2). La page charge
three.js 0.188.0 depuis `cdn.jsdelivr.net`, et rien d'autre de l'extérieur.

Les deux fichiers `site/modeles/*.glb` sont ignorés par git (`explorations/.gitignore`). Dans un
clone neuf, les recopier depuis `explorations/e6-squelette/site/modeles/`.

## Structure

| Chemin | Rôle |
|---|---|
| `site/` | La page à publier telle quelle (1,1 Mo) |
| `site/data/troncon-valensole.json` | Le tronçon de E3, inchangé |
| `site/data/plateau.json`, `horizon.json` | Le relief lointain de E1, inchangé |
| `site/js/tile.js` | Calculs purs : lecture du tronçon, découpe sur les facettes, axe des rangs |
| `site/js/world.js` | La scène. Les tables du haut disent comment chaque code est dessiné |
| `site/js/buildings.js` | Murs, toits et fenêtres à partir d'un contour et d'une hauteur |
| `site/js/bee.js` | Charge l'abeille, choisit la pose, applique les options |
| `site/js/rig.js`, `gear.js`, `poses.js` | Repris de E6 ; `poses.js` réduit à trois poses, le roulis vient du trajet |
| `site/js/shapes.js` | Repris de E1, avec une version légère de chaque arbre |
| `outils/check.mjs` | Vérifie les calculs : `node outils/check.mjs` |
| `outils/capture.mjs` | Captures et console dans un Chromium sans écran (dépendances de `../e1-rendu`) |
| `captures/` | Six captures |

Mentions à garder avec les données : voir [`../e3-troncon/SOURCES.md`](../e3-troncon/SOURCES.md) et
« Sources des données » dans la page.
