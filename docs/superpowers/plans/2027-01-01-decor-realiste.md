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
| 3. Arbres | `feat/decor-realiste` | Fait, validé par OshOEz le 2027-01-01 : `build/leafy.ts`, `tree` dans `scene/materials.ts` |
| 4. Roche | à faire sur l'ordinateur | À faire |
| 5. Blé et autres cultures | `feat/decor-realiste` | Fait, validé par OshOEz le 2027-01-01 : `scene/sown.ts` |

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
docs/superpowers/plans/2027-01-01-decor-realiste.md, et fais le lot 4. »

## Budget

`moteur/src/budget.ts` : 450 000 triangles et 150 appels de dessin par image, presque atteints en plusieurs lieux.
Poly garde cette limite. En Texture, les plantes proches de l'œil ont leur part à elles (`TUFTS` : 66 000
triangles et 3 appels au plus), la lavande d'abord, les autres cultures ensuite. Les arbres et la roche doivent tenir dans la limite commune.

## Lot 3 : les arbres (fait)

- **Texture** : `moteur/src/build/leafy.ts` donne à chaque espèce un tronc ramifié et des lobes de cartes de feuillage,
  tirées de l'image de `scene/foliage.ts`. Un test tient chaque forme au poids de celle de Poly, que le budget compte.
- **Dans les deux modes** : le vertex shader de `tree` (`scene/materials.ts`) change la largeur, les bosses, le penchant
  et la teinte de chaque arbre, à partir de `instanceData`. Aucun appel de dessin de plus.
- **EZ-Tree n'a pas servi** (choix de l'agent) : ses arbres pèsent de 7 200 à 22 566 triangles, contre 200 ici, et les
  rameaux du jeu suffisaient. Aucun code ni réglage de lui n'est dans le dépôt.
- **Reste** : au-delà de 250 m, les arbres sont toujours des pyramides à facettes (`canopy`) ; le passage de l'une à
  l'autre forme se voit. Les silhouettes d'une même espèce partent d'un seul squelette, déformé arbre par arbre.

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

## Lot 5 : le blé et les autres cultures (fait)

Demande d'OshOEz, le 2027-01-01 : « on voit l'affichage des lavandes c'est moche », « tu as pas fait la même chose sur le
blé et les autres ». Le reste est « choix de l'agent ».

- **Lavande** : les touffes poussent une à une entre 50 et 14 m de l'œil, par-dessus les touffes simples, qui ne partent
  qu'une fois cachées. Plus de ligne qui avance avec l'abeille.
- **Semis** (`moteur/src/scene/sown.ts`) : blé, prés, tournesol, maïs, vigne et herbe sèche des terres nues, en trois cartes
  croisées par plante. Chacune disparaît à sa propre distance, de 18 à 100 m : le champ s'éclaircit peu à peu. Si les
  triangles manquent, toutes partent un peu plus tôt.
- **Blé** : en Texture, le vertex shader de `row` remonte les flancs des talus en une nappe continue, d'où sortent les épis.
- **Bords des cartes** : leur alpha laissait voir le fond de la page et salissait chaque bord, arbres compris (`CUT` dans
  `scene/materials.ts`).
- **Dans les deux modes** : la vigne a des rangs peints, et le tournesol lointain est plus jaune.
- **Reste** : au-delà de 100 m, ces cultures sont encore des aplats ; le bord d'un champ suit une grille de 2 m ; autour de
  nos villages, les terres nues n'ont pas d'herbe semée, leur décor a la sienne.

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
