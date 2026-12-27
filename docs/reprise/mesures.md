# Mesures sur le serveur de développement, pour comparer avec le poste local

Tout ce qui suit a été relevé le 2026-12-27 sur le serveur où le projet a été développé jusqu'ici. Refaire les mêmes commandes en
local (section 5) et remplir la colonne vide : c'est la comparaison demandée.

## 1. La machine

| | Serveur |
|---|---|
| Processeur | 4 cœurs AMD EPYC-Milan (machine virtuelle) |
| Mémoire | 7 746 Mo |
| Carte graphique | aucune : rendu logiciel, 1 à 3 images par seconde dans Chromium |
| Disque | 72 Go, 33 libres ; `/tmp` de 1 Go presque plein, d'où `TMPDIR` dans `fabrique/bruts/tmp` |
| Outils | node 22.23.5, npm 10.9.9, Python 3.13.15 |

Deux conséquences qui ont coûté le plus de temps :

- **Une seule capture Chromium à la fois** pour toute la machine (verrou `flock`). Avec cinq lots ouverts, un agent a attendu le
  verrou 30 minutes ; un autre plus de 7 minutes sans l'obtenir. La mini-carte a demandé huit passes de capture, de 26 à 64 minutes
  chacune, attente comprise.
- **Charge de 5 à 12 pour 4 cœurs** dès que deux lots tournent : les mêmes essais passent de 102 s à 196 s.

## 2. Commandes courantes

« Calme » : rien d'autre ne tourne (charge sous 1 au départ ; relevé le 2026-12-27 à 17:35 UTC sur `main` `47509b4`). « Chargé » : d'autres lots tournent (charge 5 à 12).

| Commande | Serveur, calme | Serveur, chargé | Local |
|---|---|---|---|
| `npm ci` | 2,1 s (dépendances déjà en cache) | non relevé | |
| `npm run build` | 0,7 s | 1,2 à 1,5 s (dont Vite 0,6 à 0,75 s) | |
| `npx tsc --noEmit` | 0,9 s | 2 s | |
| `npm test` | 98,9 s (578 essais) | 101 à 196 s (537 à 589 essais) ; 461 s au plus chargé | |
| `node outils/check.mjs` | 113,9 s | 116 à 278 s ; jusqu'à 9 min au plus chargé | |
| Essais de la fabrique (`python3 -m unittest discover -s fabrique/tests -t .`) | 11,4 s | 7,7 s (59 essais) | |
| `git push` avec son contrôle (hook pre-push) | sans objet | 118, 131, 160 et 205 s | |

Relevés de `npm test` un par un, chargé : 101 et 102 s (571 essais, charge 3 à 4), 137 s (537 essais), 140 s (561 essais, charge 8,8),
160 s (554 essais), 170 s (589 essais, en même temps qu'un contrôle), 108 à 196 s (574 essais).

## 3. Captures et mesures dans le navigateur (rendu logiciel)

| Tâche | Serveur | Local |
|---|---|---|
| Une image (`shot.mjs` du lot « villes ») | 69 à 81 s | |
| `node outils/capture.mjs --parcours soir` | 117 s au calme ; environ 2 min chargé | |
| `node outils/capture.mjs --parcours objet` | 345 s | |
| `node outils/capture.mjs --parcours carte` (16 vues) | 9 min 18, verrou obtenu | |
| `node outils/capture.mjs --url <site en ligne>` (8 vues) | environ 14 min | |
| `--rendu paires` (8 images) | 13 min 55 | |
| `--page mesure --tous-les 5km` (64 arrêts) | 39 min 37 | |
| `--tous-les 45km`, ordinateur, rendu réaliste | 10 min 25 | |
| Bascule de rendu (Poly ↔ Texture) | 5 à 8 s | |
| `node outils/budget.mjs` (toute la ligne) | 7 min 59 ; 11 min 15 pendant une capture | |
| `node outils/budget-tour.mjs` | 28 min 46 | |

Avec une vraie carte graphique, ces lignes sont celles qui doivent changer le plus : c'est le rendu logiciel qui coûte.

## 4. Fabrique, mise en ligne, sous-agents

| Tâche | Serveur |
|---|---|
| Un carreau de paysage | 18 s (207 carreaux en 62 min) |
| Une route jusqu'à `ligne.json` | 28 à 31 min ; environ 57 min avec ses contrôles |
| Image du jeu construite par GitHub Actions | environ 1 min (ne dépend pas du poste) |
| Coupure du site à chaque mise en ligne | environ 6 s (ne dépend pas du poste) |

Sous-agents (Opus 5.6, effort élevé). La durée est murale : elle comprend les attentes du verrou de capture et deux coupures de
session, donc elle majore le vrai temps de travail.

| Lot | Jetons | Appels d'outils | Durée |
|---|---|---|---|
| Rendu réaliste, implémenteur | 340 k | 63 | 8 797 s |
| Mini-carte, implémenteur | 353 k | 31 | 6 827 s |
| Mini-carte, tour de correction et reprises du tronc | 245 k | 30 | 4 272 s |
| Objets, implémenteur | 364 k | 108 | 6 473 s |
| Objets, tour 1 de correction | 195 k | 57 | 2 266 s |
| Objets, tour 2 de correction | 286 k | 33 | 3 681 s |
| PostgreSQL, tour 1 | 292 k | 21 | 1 020 s |
| Villes, dernier segment | 254 k | 29 | 2 804 s |
| Réglages (7 points codés) | 96 k | 75 | 1 634 s |
| Traceur de la route Paris → Sens | 127 k | 30 | 3 047 s |
| Relecture des villes | 281 k | 40 | 1 155 s |
| Autres relectures | 167 à 364 k | | 64 à 507 s |

Lecture : le code s'écrit vite (les 7 points des réglages en 27 minutes) ; ce sont les captures, les contrôles avant push et
l'attente du verrou qui font la durée d'un lot.

## 5. Refaire les mesures en local

Depuis la racine du dépôt, sur `main`, rien d'autre ne tournant :

```sh
t() { s=$(date +%s); "$@" > /dev/null 2>&1; echo "$* : code $?, $(( $(date +%s) - s )) s"; }
t npm ci
t npm run build
t npx tsc --noEmit
t npm test
t node outils/check.mjs
t python3 -m unittest discover -s fabrique/tests -t .
t node outils/capture.mjs --parcours soir
```

Chromium : `outils/capture.mjs` lance celui de Playwright ; en local, le verrou `flock` et le fichier d'environnement des
bibliothèques du serveur ne servent plus. Pour savoir si la carte graphique sert vraiment, relever aussi les images par seconde
qu'affiche `--page mesure`.

## 6. Ce qui n'est pas mesuré

- Les images par seconde du jeu : jamais relevées sur une vraie carte graphique depuis le rendu « Texture ».
- `npm ci` sous charge, et tout ce qui touche à WebGPU.
- Les durées des sous-agents sans attente : non isolées.
