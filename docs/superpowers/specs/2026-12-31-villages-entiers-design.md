# Le village entier à chaque halte, et la zone jaune — conception (2026-12-31)

**État : les quatre points validés par OshOEz le 2026-12-31 ; les images de Paris (échelle, ressemblance, zone jaune) validées par lui le même jour. Extension à toutes les haltes en cours : zinc est posé, voir la dernière section. La mise en production attend son accord.**

Elle remplace, dans [les villages par région](2026-12-31-villages-par-region-design.md), « Ce qui se pose » : les bâtiments miniatures sur les plateformes. La région de chaque halte (`referentiel/regions.json`) reste.

## Pourquoi

OshOEz, à Paris : « Le village est tout petit par rapport aux immeubles et ça ne ressemble pas du tout aux rendus », « les bâtiments sont bien plus petits que des arbres », « une abeille doit être un peu plus petite qu'une porte », « il faut que toutes les villes soient uniformes ».
Mesuré : l'abeille fait 1,5 m, les portes des miniatures 0,8 à 1 m, celles des villages posés 1,2 à 2 m.

## Ce qui est décidé

1. **Le village complet à chaque halte** : auberge, maisons, tour, place, jardins et arbres du rendu de sa région. Les miniatures disparaissent.
2. **Une seule échelle** : portes de 1,7 à 1,9 m. Un village trop petit est agrandi en entier, d'un seul facteur, pour garder l'image du rendu.
3. **De la place autour** : les immeubles et les arbres réels partent sous le village et juste autour ; le reste de la ville se voit derrière.
4. **La zone jaune** : un repère jaune en haut de chaque tour. Elle s'y pose, le joueur choisit la destination, puis elle s'élève vers le tube. Le choix ne se fait plus qu'à cet endroit ; « Rentrer » y ramène.
5. **Lyon** (OshOEz, 2027-01-01) : le village reste au bord du Rhône et s'agrandit sur place à l'échelle commune, quitte à effacer du décor réel autour.

## Limites acceptées

- Le lac, la falaise ou le fleuve d'un rendu ne sont pas recopiés partout.
- Craie, Granit, Bocage et Estuaire n'ont que leurs bâtiments : leur village reste à composer, après Paris.
- Budget inchangé : 450 000 triangles et 150 appels de dessin par vue.

## Approches

| Approche | Pour, contre |
|---|---|
| **Un village type par région, posé à chaque halte (retenue)** | Ressemble au rendu ; une seule description par région ; place à trouver automatiquement |
| Les bâtiments seuls, à taille réelle | Plus simple, mais sans jardins ni place : pas le rendu |
| Un lieu choisi à la main par halte | Le plus beau, mais 361 lieux à préparer |

## Choix de l'agent

- La description d'un village type n'est écrite qu'une fois ; une halte ne porte que son style, sa place et son orientation.
- Une auberge de fortune, au milieu de la voie, garde son choix de halte habituel : elle n'a pas de tour.
- Au clavier et au lecteur d'écran, « Rentrer » mène à la zone jaune, et le choix s'y ouvre sans geste de précision.

## Ordre

1. Paris (Les Pavillons de Zinc) et la zone jaune, en parallèle. Images à côté du rendu, l'abeille devant une porte. **Arrêt : OshOEz regarde.**
2. Les autres régions qui ont un village, puis l'échelle des villages déjà posés.
3. Les quatre villages à composer.

## Passer d'une halte à toutes (choix de l'agent, à corriger au besoin)

- **Le facteur** est écrit une seule fois, dans le plan : `size` ; `core` dit ce que couvrent les bâtiments et les jardins, `small` (facultatif) la partie qui fait un village à elle seule.
- **Poser** : `node outils/places.mjs --style zinc,tuffeau`, puis `node outils/villages.mjs <ligne>` pour chaque ligne touchée et `node outils/auberges.mjs`. Paris, validé, n'est jamais déplacé. Mêmes données, mêmes places. `--verifie` refait tous les trajets ; `--refaire metz,roanne` ne repose que ces haltes ; `--bois dijon,nice` garde leur place et ne refait que les arbres ôtés sur le trajet.
- **Une place est refusée** : eau, tube, village à cheval sur deux carreaux, grand monument, plus de 12 m à creuser ou à remblayer au bord ou une pente de plus d'un pour deux, zone de vol trop petite, station qui n'a plus la place de son genre, moins de 5,5 m de vide sous la station, village que le quai ne voit pas (la moitié des bâtiments au moins doit se voir, et assez de surface de murs, en degrés carrés, arbres, maisons et collines comptés ; davantage pour la pierre sombre, seuils calés sur les images de 76 haltes), vrais toits ou vraie colline sur le trajet, trajet ou vue qui touche quelque chose entre la station et la tour.
- **Sans place**, dans l'ordre : marge réduite (15 à 5 m), plus loin (480 m au lieu de 320), noyau réduit, noyau et marge réduits, noyau réduit et plus loin. Rien ne rétrécit. Une place d'un de ces essais, ou de moins de 0 point, est « avec réserve ». Ce qui échoue encore attend OshOEz.
- **Le budget** : autour d'un village posé par l'outil, les carreaux sont ceux, allégés, de l'auberge. Là où un bois fait encore dépasser le vol libre, `crowd` (table `CROWD` d'`outils/places.mjs`) réunit les arbres quand les appels manquent, ou les sépare quand ce sont les triangles. Trois haltes ne tiennent qu'avec le petit noyau : Lafrançaise, Lagrasse et Narbonne (`HEAVY`).
- **Les couloirs d'arbres** ouverts vers un village lointain ont des bords irréguliers à quatre haltes où ils traversent un bois : abime, etroits, ponsonnas, saint-nicolas (`frayed`).
- **Les miniatures** restent aux haltes qui n'ont pas de village ; une halte posée les perd d'elle-même.
- **Deux villages proches** : un seul est gardé en mémoire à la fois, le plus proche d'elle. Bragny et Verdun-Ciel, à 4,5 km, sont les deux seules haltes à moins de 5 km l'une de l'autre.
- **Les essais longs** ne portent que sur la première halte de chaque plan (`moteur/src/build/tried.fake.ts`) : l'outil a déjà vérifié le trajet de chacune.

### Compte, sur 361 haltes

| Style | Placées | Avec réserve | Village posé à la main | Sans place |
|---|---|---|---|---|
| Alpes | 13 | 5 | 1 | 1 : chartreuse |
| Beffroi | 15 | 0 | 1 | 0 |
| Bocage | 21 | 0 | 0 | 1 : goulaine |
| Calanque | 11 | 3 | 1 | 4 : chateauvert, roquefavour, roquefort-les-pins, rougon |
| Comtat | 3 | 0 | 1 | 0 |
| Confluence | 7 | 2 | 1 | 0 |
| Coteaux | 3 | 0 | 1 | 0 |
| Craie | 19 | 0 | 0 | 0 |
| Doubs | 38 | 8 | 1 | 0 |
| Durance | 4 | 0 | 1 | 0 |
| Estuaire | 18 | 1 | 0 | 0 |
| Granit | 18 | 2 | 0 | 0 |
| Montélimar | 1 | 0 | 1 | 0 |
| Occitanie | 25 | 11 | 1 | 1 : leucate |
| Tuffeau | 33 | 0 | 0 | 0 |
| Valensole | 2 | 0 | 0 | 0 |
| Volcan | 20 | 5 | 1 | 1 : essertines |
| Vosges | 31 | 4 | 1 | 1 : bourmont |
| Zinc, Paris compris | 14 | 2 | 0 | 1 : meulan |
| **Total** | **296** | **43** | **12** | **10** |

Au petit noyau (8) : castellane, etroits, lafrancaise, lagrasse, la-roche, narbonne, ponsonnas, vienne.

**Sans place, OshOEz décide :**

| Halte | Raison |
|---|---|
| chateauvert, rougon | Une colline sur presque tous les trajets |
| essertines, leucate, roquefort-les-pins | Une colline sur le trajet, ou le village caché du quai |
| meulan, bourmont | Elle, ou la vue, touche la station |
| chartreuse | Gorge : elle touche le tube, ou la station perd sa place |
| roquefavour | Le tube, la station, ou le village caché |
| goulaine | De l'eau partout, et le bocage n'a pas de petit noyau |

**Les réserves les plus fortes :** haut-koenigsbourg (façade tournée de 164°), saint-cezaire (à 456 m), ponsonnas (à 501 m), mont-sainte-odile (façade de 120°), olliergues (façade de 158°), chastellux (à 441 m), saissac (façade de 78°). À 450 m et plus, le trajet du tube à la tour dure 35 à 40 s, contre environ 15 s d'ordinaire.

**Trois haltes mal vues, reposées (choix de l'agent) :**

- **etroits** : gardée à 353 m, au petit noyau, au bout de son couloir d'arbres ; l'ancienne place ne se voyait presque pas du quai.
- **olliergues** : à 229 m, façade tournée de 158° : on voit le village en entier, mais de dos.
- **ponsonnas** : à 501 m, au petit noyau, façade à 38° ; c'est la plus lointaine.

**Budgets, comptés le 2027-01-02 sur le décor réaliste de `dev` :** aucune vue au-dessus de 450 000 triangles ou 150 appels, en vol libre à moins de 700 m des 351 villages, sur les 46 lignes (un passage tous les 20 m) ni autour de Valensole (grille de 10 m, 2 989 872 vues : 440 361 triangles, 137 appels). Les plus lourdes : Montech 449 957 triangles, une fois son village glissé de 16 m (450 313 avant), Mont-Sainte-Odile 448 011, Saint-Nicolas 446 829 ; Norrois 150 appels. Le mode Texture dessine ces mêmes triangles, plus les touffes, que `TUFTS` (`moteur/src/budget.ts`) plafonne à part : 66 000 triangles et 3 appels au plus. Avec elles, une vue de Texture peut donc aller jusqu'à 516 000 triangles et 153 appels ; cette marge vient de `dev`, pas des villages.
