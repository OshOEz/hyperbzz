# Les nœuds du réseau : relecture du premier lot

Relu le 2026-12-28 : les 23 nœuds du premier lot. L'absence des 27 autres n'est pas un défaut. Tout a été remesuré avec un programme à part ; les objets
de l'IGN ont été redemandés par leur clé.

## Critique

Aucun.

## Important

Aucun de ces deux points n'est une erreur de position, mais ils arrêtent 5 routes à la fabrication.

1. **La mer : `dieppe`, `le-havre`, `nice`.** Connu, en attente du mainteneur ; je ne demande pas de déplacer ces nœuds. `ground_tile` refuse 4 carreaux
   sur 9 à Dieppe, 5 sur 7 au Havre, 5 sur 8 à Nice : les mêmes que dans le rapport. Trois routes attendent : `dieppe-rouen`, `le-havre-rouen`,
   `nice-valensole`. Les repérages du Havre et de Nice partent d'ailleurs (Jardin japonais, à 1,3 km ; Cimiez, à 2,6 km) pour éviter ce blocage. Si la mer
   n'est pas traitée, ces deux nœuds ne serviront pas : la décision est à prendre **avant** de les figer.
2. **`montpellier` : 2 carreaux refusés sur 9**, `770_6279` et `771_6279`. Deux routes attendent : `montpellier-avignon` et `narbonne-montpellier`.
   - C'est une seule fissure, près de la Comédie, à cheval sur les deux carreaux : 3 points de large sur 6 de haut (15 m sur 30 m). Après `mend`, il reste
     6 points vides dans le premier et 18 dans le second, que le rapport n'avait pas regardé.
   - Coudre les deux carreaux avant de réparer **ne suffit pas** (essayé : les 18 points restent). Il faut aussi accepter 3 points de suite
     (`CRACK`, aujourd'hui 2) ; ce second réglage n'a pas été essayé.
   - Un point voisin qui évite le trou : **le bassin Jacques-Cœur, à Port Marianne, 3.89983, 43.59941** (`PLANDEAU0000000330170284`, couche
     `plan_d_eau`). Il est dans la surface du bassin, à 92 m du premier bâtiment, à 146 m du Lez, à 2,7 km du Peyrou ; 8 carreaux, aucun refusé. Mais il
     n'est qu'à 1 025 m du carreau troué : la route devrait en partir vers le sud ou l'est.
   - Il convient aux deux routes, mais il a **moins de sens** que le Peyrou : un bassin de quartier contre le monument de la ville. Autour du Peyrou, à moins
     de 3,5 km et hors de la zone refusée, je n'ai trouvé aucun lieu nommé qui le vaille. **Conseil : garder le Peyrou et corriger la fabrique.**

## Mineur

Des textes, à corriger avant de pousser. Aucun point à bouger.

1. **`dieppe`**, `place` : « à l'entrée de l'avant-port » semble faux. Le pont Colbert franchit le passage entre l'avant-port et l'arrière-port. Proposé :
   « le pont Colbert, entre l'avant-port et l'arrière-port ». C'est de mémoire : l'IGN ne nomme pas ces bassins.
2. **`nice`**, `place` : « entre la vieille ville et la mer » est inexact. La mer est au sud de la place, la vieille ville à l'est. Proposé : « la place
   Masséna, au bord de la vieille ville, à 230 m de la mer ».
3. **`le-havre`** : la clé donnée est celle du musée, à 40 m. L'IGN a plus près l'« Esplanade Jacques Chirac », à 5 m du point ; c'est elle que le
   rapport devrait citer.
4. **`vienne` et `manosque`** tombent sur un bâtiment de l'IGN, leur mairie : 1 403 m² et 14,7 m de haut à Vienne, 195 m² et 14,9 m à Manosque. Ils sont
   recopiés et ne peuvent pas bouger ; le rapport devrait le dire au lieu d'un tiret dans la colonne « Bâti ».
5. **Rapport, Montpellier** : ajouter les 18 points de `771_6279` et la largeur de la fissure.

## Ce qui est vérifié

- **Clés** : les 23 attendues, aucune en trop, écrites comme dans `file.md` ; mêmes champs que les anciennes lignes. Les anciennes lignes sont identiques à
  l'octet.
- **Points recopiés** : `vienne`, `manosque` et `avignon` sont au chiffre près dans `trace.json`. `avignon` est bien le plus proche du palais des Papes :
  11 151 m, puis 11 240 et 11 263 m.
- **Les 20 autres** : les 20 clés existent, dans la couche dite, et portent le nom dit, sauf le pont Neuf de Toulouse, nommé par sa rue (le rapport le
  dit). Point sur l'objet à 1 m près, sauf `le-havre` (40 m) et `narbonne` (13 m), annoncés. Aucun n'est sur un bâtiment ; le plus serré est `toulon`, à 12 m
  d'un immeuble de 26 m.
- **Relief à moins de 1 km**, lu par `ground_tile` pour les 23 nœuds : aucun refus hors des quatre cités plus haut. Le rapport n'en avait mesuré que six.
- **Distances du rapport** : Somme 247 m, Seine 388 m, canal du Midi 1 389 m, rivage de Nice 233 m : justes.

## Les nœuds et les repérages

Le lieu convient aux routes de `file.md` dans les 23 cas. L'écart est la distance entre le bout supposé par le repérage et le nœud.

| Nœud | Écart | Remarque |
|---|---|---|
| `nice` | 2 578 m de Cimiez | le tracé E2, prévu pour le jour où la mer sera lue, part à 107 m du nœud |
| `le-havre` | 1 346 m | mer, voir plus haut |
| `toulouse` | 742 m | le repérage partait du point de `reseau.json` |
| `dieppe` | 557 m | le tracé A part vers l'ouest, depuis Saint-Jacques : début à redessiner |
| `sisteron` | 474 m (Gap, Grenoble), 42 m (Valensole) | le pont est déjà essayé depuis Gap : rien à reprocher |
| `marseille` | 393 m | |
| `annecy` | 365 m | |
| `roanne` | 319 m | |
| `grenoble` | 294 m (Sisteron), 44 m (Annecy) | |
| `saint-etienne` | 163 m | |
| les autres | 86 m au plus | |

En ajoutant ces écarts à la longueur des essais (E2 pour Nice), aucune route ne dépasse 1,6 fois le vol d'oiseau. Les plus justes :
`saint-etienne-vienne` (1,58, il reste 1,0 km), `sisteron-valensole` (1,57, 1,2 km), `roanne-lyon` (1,58, 1,8 km).

## Ce qui n'est pas vérifié

- Aucune image regardée, ni carte ni photo aérienne : le jugement sur les lieux vient des noms et des distances de l'IGN.
- Les communes, et les hauteurs du LiDAR HD au point, n'ont pas été relues.
- Aucun tracé n'a été refait avec les vrais nœuds : les rapports ci-dessus sont une estimation haute, et le suivi des fils n'est pas recalculé.
- Le bassin Jacques-Cœur n'a été essayé avec aucune des deux routes. Un repérage a fini à 290 m de là, sans reproche.

## Verdict

Les 23 points sont bons. Avant de pousser : corriger les textes, et faire confirmer que la fabrique saura lire la mer et la fissure de Montpellier.

**approuvée**
