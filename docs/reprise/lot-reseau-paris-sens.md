# Réseau de France, route 2 : Paris → Sens

Branche `feat/reseau`, tête `58ff6f4`, poussée. **Route tracée et contrôlée, fabrication à 207 carreaux sur 503.** Ce chantier vit
à côté du jeu : il ne bloque aucune mise en ligne.

## Le cadre (décisions d'OshOEz, à ne pas rediscuter)

- Un réseau de grandes directions relie les grandes villes à Valensole ; la Corse est gardée, Dieppe et Chartres ajoutées.
- Les routes sont intéressantes : pas de tout droit, on suit des fleuves, des vallées, on passe par des monuments.
- On avance route après route. Route 1, Chartres → Paris : fabriquée, relue, poussée. Route 2 : celle-ci. Ensuite, dans l'ordre de
  `pieces/reseau/file.md` : Sens → Auxerre, Auxerre → Chalon, Chalon → Lyon, Dieppe → Rouen.
- La règle du jeu 7.4 vaut partout : « La lavande de Valensole est toujours violette ».

## Où cela s'arrête

| Commit | Contenu |
|---|---|
| `bbc5a7d` | Comble une fissure du relief de l'IGN (raccord de deux levés) |
| `0cfa702` | Tracé, nœud de Sens, ligne, droite du canal de Courlon déclarée dans `test_route.py` |
| `58ff6f4` | « En cours : » 207 carreaux (22 Mo) rangés dans `fabrique/en-cours/paris-sens/`, avec un `LISEZMOI.md` |

Contrôle du tracé : 156,5 km, 1,56 fois le vol d'oiseau, 68 % le long de fils (fleuves, canaux), 14,1 % en ville, 54 lieux, plus
longue droite 3 850 m (canal de Courlon, permise). `node outils/check.mjs` verte sur la tête.

Reste : 296 carreaux, 47 carrés lointains, le budget du moteur, l'image de contrôle, six captures, la relecture.

## Pour reprendre

1. Lire `pieces/reseau/cahier-du-traceur.md` (les règles du tracé et la marche à suivre pour toute route), puis la section
   « État à l'arrêt » de `pieces/reseau/rapport-paris-sens.md` : étapes, pièges, temps.
2. Suivre `fabrique/en-cours/paris-sens/LISEZMOI.md` sur la branche : trois commandes pour finir la fabrication. Les carreaux y
   sont rangés à part parce que les tests refusent des carreaux qu'aucune ligne complète ne liste.
3. Contrôle en page, captures, relecture (le relecteur rejoue le vol sur les données brutes), puis pousser `feat/reseau`.
4. Tenir à jour `pieces/reseau/journal.md` et `pieces/reseau/file.md` (ou leur copie de travail hors dépôt).

`pieces/reseau/outils-paris-sens/` garde les petits scripts de travail du traceur ; ils ne sont pas du code du jeu.

## Données hors dépôt

Le cache des téléchargements (5,4 Go pour les deux routes) est resté sur le serveur. Une machine neuve n'en a pas besoin :
`make.py carreaux` ne télécharge que ce qui manque. Refaire la ligne retéléchargerait jusqu'à 1,5 Go environ (estimation de
l'agent). Sources et licences : `referentiel/SOURCES.md`.

## Soucis ouverts

- LiDAR HD vide de Moret à Sens, un tiers de la route : les hauteurs d'arbres y viennent du modèle de surface corrélé de l'IGN.
- Une marche de 13 m avec `chartres-paris` au nœud de Paris.
- Le budget du moteur sera probablement dépassé en ville, comme à Chartres : dépend du lot « villes ».

## Pas vérifié

Aucune image de `paris-sens` dans le moteur. Le compte du budget n'a jamais tourné sur cette route. Personne d'autre que le
traceur n'a relu le tracé.
