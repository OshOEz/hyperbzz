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
- **Poser** : `node outils/places.mjs --style zinc,tuffeau`, puis `node outils/villages.mjs <ligne>` pour chaque ligne touchée et `node outils/auberges.mjs`. Paris, validé, n'est jamais déplacé. Mêmes données, mêmes places. `--verifie` refait tous les trajets.
- **Une place est refusée** : eau, tube, village à cheval sur deux carreaux, grand monument, plus de 12 m à creuser ou à remblayer au bord ou une pente de plus d'un pour deux, zone de vol trop petite, station qui n'a plus la place de son genre, trajet ou vue qui touche quelque chose entre la station et la tour.
- **Sans place**, dans l'ordre : marge réduite (15 à 5 m), plus loin (480 m au lieu de 320), noyau réduit, noyau réduit et plus loin. Rien ne rétrécit. Une place d'un de ces essais, ou de moins de 0 point, est « avec réserve ». Ce qui échoue encore attend OshOEz.
- **Les miniatures** restent aux haltes qui n'ont pas de village ; une halte posée les perd d'elle-même.
- **Deux villages proches** : un seul est gardé en mémoire à la fois, le plus proche d'elle. Bragny et Verdun-Ciel, à 4,5 km, sont les deux seules haltes à moins de 5 km l'une de l'autre.
- **Les essais longs** ne portent que sur la première halte de chaque plan (`moteur/src/build/tried.fake.ts`) : l'outil a déjà vérifié le trajet de chacune.

### Zinc, 17 haltes

| Résultat | Haltes |
|---|---|
| Déjà validée | Paris |
| Placées (13) | Draveil, Fontainebleau, La Roche-Guyon, Luzarches, Maincy, Mantes, Montereau, Moret, Rambouillet, Rueil, Seine-Port, Stains, Versailles |
| Avec réserve (2) | Chevreuse (15 m de relief sous le village), Poissy (à 228 m de la station, façade tournée de 52°) |
| Sans place (1) | Meulan : le terrain convient, mais à chaque trajet essayé elle, ou la vue, touche la station ou son tube, ou la station perd sa place |
