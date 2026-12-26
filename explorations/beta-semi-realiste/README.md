# Bêta semi-réaliste : le même kilomètre, un autre habillage (jetable)

Le vrai tronçon de Valensole, celui de E3 sans un champ de plus, montré à facettes puis en
semi-réaliste, avec la même caméra. Résultat écrit :
[`docs/explorations/beta-semi-realiste.md`](../../docs/explorations/beta-semi-realiste.md).

Ce code sera jeté : JavaScript sans étape de build, textes en français écrits en dur.

## Lancer

```sh
python3 -m http.server 8893 --directory site
```

Puis ouvrir `http://localhost:8893/` (`?moteur=webgl` force le repli WebGL2). La page charge
three.js 0.188.0 depuis `cdn.jsdelivr.net`, et rien d'autre de l'extérieur.

## Structure

| Chemin | Rôle |
|---|---|
| `site/` | La page à publier telle quelle (1,4 Mo) |
| `site/js/world.js` | Copie de l'assemblage : le rendu à facettes, inchangé, qui prête ses placements |
| `site/js/realistic.js` | L'habillage semi-réaliste : matériaux et géométries |
| `site/js/cover.js` | Calculs purs : la carte de contrôle, un texel par mètre |
| `site/js/textures.js` | Textures procédurales et masques alpha, fabriqués au chargement |
| `site/js/bench.js` | `FrameStats` de E1 et comparaison des trois habillages |
| `site/js/` (les autres), `site/modeles/` | Repris de [`../assemblage`](../assemblage/README.md) sans changement |
| `site/data/orthophoto-valensole.jpg` | Photo aérienne de l'IGN : un fichier de l'habillage, pas du tronçon |
| `outils/check.mjs` | Vérifie les calculs : `node outils/check.mjs` |
| `outils/capture.mjs`, `planche.mjs` | Captures et planche de comparaison (dépendances de `../e1-rendu`) |

Sources et mentions : [`SOURCES.md`](SOURCES.md). Licence des modèles : [`../MODELES.md`](../MODELES.md).
