# Relecture de `troyes-auxerre`

**Verdict : à corriger.** Tout ce qui est fabriqué est sain et les nombres du rapport sont justes. Mais la route passe à 1,8 km de l'abbaye de Pontigny sans la montrer, et sans le dire.
Un tracé qui la survole tient dans les règles : la relecture l'a essayé.

## Critiques

Aucun.

## Importants

1. **L'abbaye de Pontigny est manquée, à 1 831 m de la ligne, au km 68,2.** C'est une grande abbatiale cistercienne, au bord de son village, près du Serein : pour la relecture, le monument le plus
   fort entre Troyes et Auxerre. L'IGN la donne (« Église Abbatiale de Pontigny », `SURFACTI0000000111657394`, 3,71461 ; 47,90948), et l'outil du tracé l'accepte comme lieu remarquable.
   La recherche de lieux du traceur l'avait trouvée ; ni le rapport ni la feuille de route n'en parlent.
   La ligne passe à la place par les bois de Chéu, du km 57,8 au km 70,2 : le plus long passage sans lieu de la route (12,4 km), sans fil, et sans emplacement d'objet sur 4,3 km.

   **Un essai de la relecture**, calculé en mémoire par les fonctions de `fabrique/route.py`, sans rien écrire dans la route :

   | | Aujourd'hui | Par Pontigny, sans rien couper | Par Pontigny, courbe d'Auxerre resserrée |
   |---|---|---|---|
   | Longueur | 107,2 km ; 1,591 | 109,0 km ; **1,618**, refusé | 107,7 km ; **1,599** |
   | Part des fils | 61,6 % | 63,3 % | 63,4 % |
   | Plus long vol droit | 1 950 m | 3 750 m, refusé | 1 950 m |
   | Abbatiale | 1 831 m | 53 m | 53 m |

   Le Serein devient le fil dès Pontigny. Les points de l'essai, à la place de ceux de Chéu à Ligny : (3,7420 ; 47,9735), (3,7385 ; 47,9660), (3,7400 ; 47,9590), (3,7345 ; 47,9510),
   (3,7255 ; 47,9455), (3,7260 ; 47,9370), (3,7185 ; 47,9290), (3,7135 ; 47,9200), (3,7124 ; 47,9120), (3,7135 ; 47,9086), (3,7160 ; 47,9090), (3,7180 ; 47,9120), puis le Serein.
   La courbe d'Auxerre passe 600 m plus à l'est : (3,5770 ; 47,8095), (3,5700 ; 47,8080), (3,5630 ; 47,8060), (3,5575 ; 47,8020), (3,5570 ; 47,7980), (3,5600 ; 47,7957).
   Il reste à faire : retirer ou remplacer trois lieux trop loin (Ligny à 523 m, le parc du Merlot, Sainte-Geneviève), déclarer autrement la traversée d'Auxerre, vérifier les lignes
   électriques et les toits, puis refaire la ligne, les carreaux changés, les villages, le budget et les images. Couper ailleurs est possible aussi : c'est le choix du traceur.
   Si l'agent principal préfère garder la ligne, le rapport doit dire que Pontigny est manquée, et pourquoi.

## Mineurs

1. **Km 0, la feuille de route promet ce qu'on ne voit pas** : « La façade et sa tour, au départ ». L'abeille part au cap 223, la cathédrale est dans son dos ; le rapport le dit, pas la feuille.
2. **Km 100,5 à 105, une arrivée peu belle** : zone industrielle, zone commerciale, puis grands ensembles, avant 2 km de vieille ville. Le détour sert au raccord (6 degrés). Le cahier préfère
   la rivière à la zone industrielle. Resserrer la courbe, comme dans l'essai, en enlève une partie.
3. **Km 100,5 à 103,5, la ville n'est pas déclarée** : la traversée d'Auxerre commence au parc du Merlot, alors que la carte montre du bâti dès le passage de la voie ferrée. Sans effet sur
   les limites : 3 km de plus donneraient environ 10 % de la route en ville, pour 20 permis.
4. **Km 106,8, l'abbaye Saint-Germain d'Auxerre est à 435 m de la ligne** et n'est citée nulle part. L'IGN la donne comme musée.
5. **Km 106,3, les quatre fausses tours, et la fausse barre au bord de l'Yonne** : confirmées, à l'image et au LiDAR HD. Les laisser pour une correction commune avec `sens-auxerre`
   est le bon choix. À ne pas oublier : elles gâchent l'arrivée.
6. **Km 80 à 82,9, les vignes sans rangs** : confirmé sur `km-082.jpg`. C'est l'idée de la route qui perd. Hors de portée du traceur.
7. **Km 104,65 à 104,85, le survol de trois tours d'habitation** : une bosse de 50 m, puis 55 m de vide au km 104,9. La courbe resserrée l'éviterait sans doute.
8. **La correction du km 102,86 n'est que dans `trace.json`** : si le tracé est repris, la porter dans le programme de dessin.

## Ce qui a été vérifié

| Point | Résultat |
|---|---|
| `make.py trace` | Aucun reproche. Longueur, vol droit, fils, villes et 40 lieux : les nombres du rapport |
| Nœuds | `troyes` 25 degrés, `auxerre` 6 degrés : sous 30 |
| La carte, par morceaux de 25 km | Un vrai tracé, qui tourne avec la Mogne, l'Armance et le Serein ; la boucle au-dessus de Chablis est belle. Pas une règle posée sur la carte. Le passage faible est celui de Chéu |
| Dix lieux tirés au hasard | Saint-Jean et Notre-Dame-des-Trévois à Troyes, Courgerennes, Villebertin, Machy, les Bruyères, le pont-canal, Ligny, Chablis, Saint-Eusèbe : noms, natures et distances justes ; rien de faux dans la feuille |
| Profil du vol | Recalculé tous les 10 m : médiane 16,2 m, minimum 5,5 m au km 40,6, maximum 70 m au km 82,6, pente de 15 % au plus. Ni trou, ni marche, ni vol dans les arbres |
| Images du moteur | Les six du dossier et deux autres (km 0,4 et 73,4) : aucun trou, aucun bâtiment flottant |
| Budget, km 0 à 4 et 101 à 107,2 | 0 vue au-dessus. 407 391 triangles au km 105,5 ; 128 appels au départ de Troyes : les nombres du rapport |
| Le diff | 406 fichiers, tous ajoutés, tous permis. 338 carreaux et 49 carrés lointains. Les 53 ajouts communs avec `sens-auxerre` et les 33 avec `reims-troyes` sont identiques. Aucun nom de personne vivante, aucun chemin personnel |
| Sources | Éditions, dates et comptes par département : ceux des carreaux. Aucune date hors des crédits |
| Villages | `--controle` vert. Les six gares sont dans leur commune. Noms uniques, sans personne ni marque ; cinq sortes, jamais deux fois la même de suite. Les cinq vues regardées : rien de mal posé |

À Saint-Florentin, la passerelle passe tout près de la maison 6 : l'outil l'accepte, à regarder dans le jeu.

## Ce qui n'est pas vérifié

- L'essai par Pontigny n'est qu'un dessin : ni les obstacles, ni la fabrication, ni les villages n'ont été contrôlés dessus.
- La route n'a pas été volée d'un bout à l'autre, ni sur un téléphone. Le dernier kilomètre et les villages n'ont pas été vus dans le jeu.
- Le budget n'a été recompté que sur dix kilomètres. `check.mjs` n'a pas été relancé.
- Les franchissements de lignes électriques, les arbres dans l'eau et le compte des vignes sont ceux du rapport.
- Il n'a pas été cherché si un lieu réel porte déjà le nom d'un village.
