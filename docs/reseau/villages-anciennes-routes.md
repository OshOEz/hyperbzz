# Relecture des villages d'abeilles posés ou déplacés sur les anciennes routes

**Approuvée.** Aucun défaut critique, aucun défaut important, huit mineurs. Le premier mérite d'être lu avant la mise en production, parce qu'une gare n'y bouge plus : à
Moret, 20 m plus loin, la passerelle passerait de 34 à 20 m.

Relue le 2026-12-29, sur le diff `origin/dev...HEAD`, au commit `ab658366`. Trente villages : 25 sur les cinq routes qui n'en avaient pas (`gap-sisteron`, `sisteron-valensole`,
`toulon-valensole`, `chartres-paris`, `paris-sens`), et cinq déplacés (Chartreuse, Leschaux, Lorette, Longes, Fontfroide). Les tracés, les lignes et les carreaux n'ont pas été relus.

## Ce qui a été vérifié

| Point | Résultat |
|---|---|
| `villages.mjs --controle` | Relancé sur les neuf routes : « every check holds », code 0 partout. Trois notes sans refus, toutes à un nœud : Chartres 6,1°, Paris 5,5°, Annecy 801 m |
| Les planchers | Recalculés contre les cimes et les toits tels que le moteur les dessine : aucun dedans, sur les neuf routes. Vue au repos dégagée partout ; la plus basse passe à 0,7 m, à Fontfroide |
| Les raisons des cinq déplacements | Refaites aux anciennes places : Chartreuse, l'auberge, les sept maisons et la cabine dans la forêt ; Leschaux, la cabine ; Lorette, l'auberge et la maison 1 ; Longes, les maisons 5 et 6 ; Fontfroide, la maison 7. Tout est vrai |
| « Aucune corniche libre » | Vrai du km 104,3 au km 109 près de la Chartreuse et du km 54,2 au km 56,16 à Lorette, au pas de 40 m ; du km 46,4 au km 47,2 à Longes, au pas de 20 m |
| Les communes | Le point de chaque gare demandé au découpage communal de `geo.api.gouv.fr` : les trente sont dans la commune citée |
| Les lieux cités | Comparés aux kilomètres des tableaux de lieux et à `lieux.json` : justes, sauf les mineurs 3 et 4. Ce qui vient de mémoire est dit : vergers de Curbans, laiterie de Rambouillet, sucre d'orge de Moret, flottage du bois sur l'Yonne |
| Les noms | Comparés à tous les `villages.json` des arbres en cours : aucun doublon de nom ni d'`id`. Ni personne, ni marque. Les nœuds sont ceux de la liste commune |
| Les sortes | Jamais deux fois de suite, ni sur une route, ni d'une route à l'autre à un nœud, dans les deux sens. Les quatre arrivées à Valensole diffèrent |
| La répartition et les écarts | Dans la règle partout, de 15,05 à 25,0 km. Les sortes des cinq routes neuves sont bien celles que propose `--options` |
| Les vues de dessus | Les trente régénérées et regardées. Aucun plancher dans l'eau, sur une route ou dans un bois quand la sorte ne le veut pas |
| Le diff | Seulement les fichiers permis des neuf routes. Ni nom de personne vivante, ni chemin personnel, ni nom de machine |
| `check.mjs` | Un seul rouge, celui déjà connu de `outils/villages.test.mjs`, sur le nom d'arrivée inventé à Paris |

## Les défauts

### Critiques

Aucun.

### Importants

Aucun.

### Mineurs

1. **`paris-sens`, Moret, km 103 : la passerelle fait 34 m, et la raison donnée est fausse.** C'est sous la limite de l'outil (36 m) et le rapport le dit, mais c'est la plus longue des neuf routes. Le rapport écrit que « les toits ne
   tiennent qu'au km 103 » : ils tiennent aussi du km 102,82 au km 102,86, puis du km 102,94 au km 103,08. Au km 103,02, la passerelle fait 20 m, avec sept maisons, aucun plancher dans un toit, et une vue au repos à 1,4 m qui
   tourne de −180° à 80°. Les écarts restent bons (18,3 et 15,06 km). Conseillé : avancer la gare de 20 m. La conclusion sur Surville reste vraie : il faudrait des toits avant le km 102,5, et il n'y en a pas du km 101,6 au km 102,8.
2. **`gap-sisteron`, Châteaufort, km 45,4 : la raison n'est pas la bonne.** La feuille de route dit que la cluse « n'offre que de l'eau ». L'outil y permet aussi une corniche, du km 45,22 au km 45,58, mais des
   planchers y sont dans les arbres. La vraie raison est plus simple : la gare serait à 26,8 km de Curbans, pour 25 au plus.
3. **Trois kilomètres approchés dans les feuilles de route.** `toulon-valensole` : l'abbaye de La Celle est 2 km avant Brignoles (km 47,1) ; c'est la gare qui est 2,5 km avant. `sisteron-valensole` : les Pénitents commencent au km 25,3 ; c'est
   la gare qui est au km 24,5. `carcassonne-narbonne` : l'abbaye de Fontfroide, au km 66,8, est à environ 460 m de la gare, et non 400.
4. **`toulon-valensole`, La Celle, km 46,6 : « une cellule de moine ».** De mémoire, l'abbaye fut surtout un couvent de femmes. À vérifier, ou à écrire « une cellule de couvent ». Le nom n'est pas en cause.
5. **Des maisons sous le tube ne sont pas dites.** Paris, la 7 (23,6 m plus bas) ; Sisteron, les 3 et 6 (16,7 m) ; Chartreuse, les 3 et 6 (23 m) ; Fontfroide, les 3 et 7 (18 et 20 m). À Chartres, le tube couvre en
   tout ou partie cinq maisons (2, 3, 5, 6 et 7), et non deux. L'outil l'admet à partir de 7,9 m : rien à déplacer.
6. **`annecy-grenoble`, le rapport** dit encore « de 15,0 à 22,9 km » ; depuis le déplacement, c'est de 15,05 à 22,85 km, et la feuille de route écrit 15,1 et 22,8.
7. **`lille-amiens`, Harnes et Lorette : deux écarts à la proposition de l'outil**, quand le cahier en permet un par route. C'est un échange, il est dit et la répartition ne change pas. À accepter par l'agent principal.
8. **Des phrases voisines sont périmées**, hors de ce que la branche avait le droit de toucher : les rapports de `grenoble-sisteron`, `rouen-paris` et `amiens-paris`, et la feuille de route d'`amiens-paris`, disent
   encore que `sisteron-valensole` ou `paris-sens` n'a pas de villages. Les sortes qu'ils interdisaient sont respectées. `chartres-paris` n'a pas de rapport : ses villages ne sont décrits que dans la feuille de route.

## Ce qui n'a pas été vérifié

- Les villages dans le jeu : ils n'ont été vus que de dessus.
- Un lieu réel qui porterait déjà un de ces noms : aucune recherche n'a été faite.
- Les faits cités de mémoire n'ont pas été cherchés à une source ; ils s'accordent avec ce que le relecteur sait.
- Les kilomètres des lieux n'ont pas été redemandés à l'IGN : ce sont ceux des tableaux, déjà relus avec leur route.
- À Belgentier, la maison « sur le toit d'un grand bâtiment » au km 21,38, qui a fait déplacer la gare avant la pose.

**Approuvée**
