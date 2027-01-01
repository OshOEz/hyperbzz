# Le village entier à chaque halte, et la zone jaune — conception (2026-12-31)

**État : les quatre points validés par OshOEz le 2026-12-31 ; les images de Paris (échelle, ressemblance, zone jaune) validées par lui le même jour. Extension à toutes les haltes en cours. La mise en production attend son accord.**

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
