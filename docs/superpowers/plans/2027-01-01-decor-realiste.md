# Décor plus réaliste : reprise

Branche : `feat/decor-realiste`, partie de `dev` (`d3134956`). Ouvert le 2027-01-01.

## La demande d'OshOEz

- « la lavande est trop similaire, bouge toute en même temps et est pas naturelle »
- « les arbres se ressemblent tous »
- « les bâtiments automatiques sont tous les mêmes et un peu carrés »
- « j'aimerais faire plus réaliste », et la roche aussi.

Il juge sur images, après coup : ne pas lui poser de questions de cadrage. Ce qui suit est « choix de l'agent »,
sauf ces citations.

## Où on en est

| Lot | Branche d'origine | État |
|---|---|---|
| 1. Lavande et vent | `feat/decor-lavande` | Fait, réuni ici : `scene/tufts.ts`, `gust` dans `scene/materials.ts` |
| 2. Bâtiments par région | `feat/decor-batiments` | Fait, réuni ici : `build/houses.ts`, `build/buildings.ts`, `scene/facades.ts` |
| 3. Arbres | à faire sur l'ordinateur | À faire |
| 4. Roche | à faire sur l'ordinateur | À faire |
| 5. Blé | à faire sur l'ordinateur | À faire |

## Reprendre sur un ordinateur

```sh
git clone https://github.com/OshOEz/Hyperbzz.git && cd Hyperbzz   # ou git fetch dans un clone existant
git switch feat/decor-realiste
git config core.hooksPath .githooks
npm ci                                                            # node 22.18 ou plus
npm run dev
```

Puis ouvrir `?page=mesure` ou `?depart=4850` (lavande) à l'adresse affichée ; `&rendu=poly` montre le mode léger.
Première consigne à donner à l'agent : « Lis AGENTS.md puis
docs/superpowers/plans/2027-01-01-decor-realiste.md, et fais le lot 3. »

## Budget

`moteur/src/budget.ts` : 450 000 triangles et 150 appels de dessin par image, presque atteints en plusieurs lieux.
Poly garde cette limite. En Texture, les touffes de lavande et d'aromatiques ont leur part à elles (`TUFTS` : 66 000
triangles et 2 appels au plus). Les arbres et la roche doivent tenir dans la limite commune.

## Lot 3 : les arbres

**Aujourd'hui** (`moteur/src/build/trees.ts`) : une seule forme par espèce, et la plupart des feuillus sont
`broadleaf`. Triangles, de près puis de loin : `broadleaf` 166 / 23, `broadleafWide` 198 / 23, `fruit` 136 / 23,
`conifer` 200 / 23, `fir` 87 / 23, `shrub` 20 / 20.

**Piste : [EZ-Tree](https://github.com/dgreenheck/ez-tree)**, licence MIT, comme générateur et non comme
dépendance du jeu. Mesuré le 2027-01-01 avec three.js 0.188 :

| Préréglage | Triangles d'origine | Son niveau le plus lointain |
|---|---|---|
| Ash Medium | 20 000 | 4 156 |
| Aspen Medium | 7 200 | 1 200 |
| Oak Medium | 13 806 | 3 782 |
| Oak Large | 22 566 | 5 364 |
| Pine Medium | 19 872 | 3 456 |
| Bush 1 | 13 872 | 2 742 |

Il ne peut donc pas être posé tel quel, et son vent passe par `onBeforeCompile`, fait pour `WebGLRenderer` :
garder le vent du jeu (`materials.ts`).

1. Générer des squelettes par espèce avec plusieurs graines, peu de branches et peu de côtés ; remplacer les
   feuilles une à une par quelques cartes de feuillage découpées (**alpha masking**, **normal transfer**).
   `scene/foliage.ts` dessine déjà de telles cartes par le code ; l'essai
   `explorations/beta-semi-realiste/site/js/trees.js` en a aussi.
2. Une forme de plus coûte un appel de dessin par cellule. Chercher d'abord la variété sans appel : échelle
   non uniforme dans la matrice, déformation de la couronne dans le vertex shader selon la place de l'arbre,
   teinte. Même tirage de près et de loin.
3. Garder : saisons (`habitOf`), neige, arbre secoué au toucher, ombres (`withShades`), attribut `crown`,
   arbres des villages.
4. Si du code ou des réglages d'EZ-Tree entrent dans le dépôt, garder sa mention MIT. Ses écorces viennent
   d'ambientCG (CC0) ; ses feuilles sont sous la licence du projet.

## Lot 4 : la roche

**Aujourd'hui** : falaises et blocs des villages lisent une seule image calculée, `rockTexture`
(`moteur/src/scene/materials.ts`), en **triplanar mapping** à deux échelles (12 m et 3,1 m), dans les deux modes.

1. La remplacer par une matière photographiée **CC0**, par exemple `rock_face_03` de
   [Poly Haven](https://polyhaven.com/a/rock_face_03) ; vérifier la licence sur la page, et noter l'origine
   dans un `SOURCES.md` et dans `LICENSE-CONTENU.md`.
2. N'en prendre que le relief et le grain : les couleurs de chaque village restent celles de `styles.ts`.
3. Mesurer le poids téléchargé et la mémoire graphique. Aucun triangle de plus.
4. **Pas de Megascans dans ce dépôt** : le résumé de la licence Fab interdit de redistribuer un asset seul, et
   ce dépôt est public. Le texte complet n'a pas été lu.

## Lot 5 : le blé

Un premier essai de touffes de blé laissait voir les anciens blocs au travers ; il a été retiré. Les céréales gardent donc
leurs rangs à facettes, qui jurent de près avec la nouvelle lavande. Un vrai champ de blé n'a pas de rangs aussi
écartés : viser une nappe continue d'épis près de l'œil (`scene/tufts.ts` sert déjà à la lavande), qui remplace
les blocs au lieu de s'y ajouter, dans le même budget.

## Ce qui reste raté dans les lots 1 et 2

- Un immeuble moderne peut tomber dans un centre ancien ; un bâtiment en U garde un seul toit ; les débords n'ont pas de dessous.
- Des bâtiments très étroits ressemblent à des colonnes, visibles en Alsace. Ils étaient déjà là.
- Trois vues dépassent encore 450 000 triangles, moins qu'avant : Montpellier → Avignon aux km 66,28 et 66,30, Lille → Amiens au km 152,55.
- Au pied des rangs de lavande, quelques épis sombres sont presque couchés.

## À vérifier avant `dev`

- **Mémoire** : `outils/villages.test.mjs` occupe environ 3,9 Go. Ne pas lancer deux suites de tests à la fois sur une petite machine.

- `node outils/check.mjs`, vert ; `node outils/budget.mjs` sur toute la ligne ;
- la fluidité en mode Texture sur un vrai téléphone : jamais mesurée, le serveur n'a pas de carte graphique ;
- l'avis d'OshOEz sur les images avant / après.
