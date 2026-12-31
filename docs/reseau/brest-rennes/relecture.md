# Relecture de `brest-rennes`

Faite le 2026-12-30, sur le commit `d869520b`, contre `origin/dev`.

**À corriger, pour un seul nom de village.** Aucun défaut critique, un défaut important, six mineurs. Rien ne demande de refaire la ligne ni un carreau.

## Les défauts

**Critique** : aucun.

**Important** :

| Km | Le défaut | La mesure | Proposition |
|---|---|---|---|
| 24,7 | **Le village de Landerneau, « Lune-de-Miel », porte le nom d'une marque de miel** vendue en grande surface dans toute la France | Vérifié en ligne : marque inscrite au Salon de l'agriculture, neuf produits chez un même marchand. Le cahier (7.3) interdit les marques, et ici c'est du miel, dans un jeu d'abeilles | Changer le nom avant la production, dans `villages.json` et la feuille de route, puis relancer `villages.mjs brest-rennes` et `--controle`. La lune de Landerneau ou le pont habité peuvent rester. Éviter « Demi-Lune-de-Cire », déjà pris |

**Mineur** :

| Km | Le défaut | La mesure | Proposition |
|---|---|---|---|
| 155,1 à 155,4 | Les gorges du Daoulas et les allées couvertes de Liscuis, juste avant Bon-Repos, ne sont dites nulle part | 1 080 m et 910 m au nord de la ligne ; l'IGN les nomme (« Gorge », « Vestige archéologique ») | Les écrire dans « Laissés de côté », avec la raison. Un crochet tient peut-être dans les 7 km de reste, mais il referait des carreaux |
| 82,5 | Le camp d'Artus, à Huelgoat, n'est pas dit non plus. À l'image du km 82,4, le chaos ne se voit pas : une forêt, sans un rocher | 905 m de la ligne ; un oppidum dans l'IGN | L'ajouter à « Laissés de côté », et dire dans le rapport que les rochers manquent. Le moteur n'en a pas : ce n'est pas un défaut du tracé |
| 113,4 | La cime la plus proche est plus près que le rapport ne le dit | 0,5 m sous elle, en cherchant jusqu'à 2 m de part et d'autre ; 1,4 m au rapport. À l'axe, rien n'est touché, et l'image est propre | Écrire la largeur cherchée à côté du chiffre |
| 241,5 | Une bosse du vol n'est pas expliquée dans le rapport : de 54 à 100 m, puis retour à 48 m | Elle est vraie : le sol monte de 29 à 73 m entre l'Oust et l'Yvel. Pente de 13 % au plus à cet endroit | Une ligne dans « Le profil du vol » |
| 24,7 | L'eau monte sur la berge en dents à Landerneau aussi, au premier plan de `km-025.jpg` ; le rapport ne le dit que de la Penfeld (km 0,3) | Vu sur l'image | Ajouter le kilomètre. À régler dans le moteur, pour tout le réseau |
| 88,5 et 329,8 | Deux nombres de la feuille de route n'ont pas suivi la dernière correction | Moulin Kervinniou à 16 m, mesuré à 8 m ; fin du dernier tronçon à 329,9, la ligne finit à 329,8 | Corriger les deux |

## Ce qui a été vérifié

1. **Le contrôle du tracé**, relancé : les chiffres du rapport sont exacts. 329,8 km, 1,56 fois le vol d'oiseau, 1 950 m tout droit au plus, 77 % le long des fils, 1,9 km de ville (0,6 %), 77 lieux en 66 endroits, 17,7 km au plus sans lieu.
2. **Le raccord**, relancé : 3° à Rennes (130° puis 127°). Le rapport le dit. Aucune route n'arrive à Brest.
3. **Tout le tracé sur la carte de l'IGN**, en treize morceaux. Ce n'est pas une règle posée sur la carte : la rade, l'Élorn, les landes, le canal, Guerlédan dans ses courbes, l'Oust, Brocéliande, le Meu. C'est une belle route, et chaque partie a
   son paysage. Le passage le plus pauvre est l'Oust, du km 214 au km 231 : la rivière y tourne, mais aucun lieu ne la marque.
4. **Dix lieux tirés au hasard** : Milin Arc'hant, tour du Chesne, jardin Jean Guy, menhir d'Hacadour, menhir du Cloître, château de Comper, moulin d'Apigné, basilique Saint-Sauveur, lac du Drennec, écluse de Kergoutois. Noms, natures et distances
   sont ceux de l'IGN, et la feuille de route les décrit sans contredire la carte. L'IGN range les écluses parmi les barrages. Seul le « dernier dôme » de Saint-Sauveur n'a pas pu être vérifié.
5. **Le vol** : `cimes.mjs`, 0 m dans une cime ; `toits.mjs`, 0 toit traversé. Une recherche à part, tous les 2 m et jusqu'à 2 m de côté : aucun trou de données, vingt endroits à moins de 3 m d'une cime, aucun touché. Pentes de 15 % au plus.
   La marche de Guerlédan (km 164,7 à 166,3) est bien celle que dit le rapport : de 128 à 148 m, puis 90 m.
6. **Les images** : les six du rapport, et six neuves, aux km 4,8, 82,4, 113,3, 155,4, 241,2 et 263,1. Ni trou, ni bâtiment flottant, ni arbre sur l'abeille. Au km 4,8, en pleine rade, il n'y a que de l'eau et une côte lointaine, comme le rapport
   l'annonce.
7. **Le budget**, recompté tous les 100 m du km 163 au km 173, puis du km 50 au km 56, du km 80 au km 86 et du km 326 à la fin : 0 vue au-dessus. Les quatre pires valeurs du rapport sont retrouvées au chiffre et au kilomètre près : 389 886
   triangles (km 167,8), 138 appels (km 53,2), 370 855 triangles (km 328,1) et 135 appels (km 83,2) pendant un changement de niveau.
8. **Les fichiers** : seulement `docs/reseau/brest-rennes/`, `referentiel/lignes/brest-rennes/`, 1 040 carreaux et 108 lointains, tous ajoutés, aucun de `dev` modifié. Aucun chemin personnel, aucun nom de machine. Les sources sont dites, avec les
   dates par département et les trous du LiDAR HD.
9. **Les villages** : `--controle` vert, « 16 villages, every check holds ». Les seize communes sont sur la ligne, à moins de 3 km. Seize noms uniques dans toutes les routes présentes ; celui de Rennes est bien le premier de `rennes-angers`. Jamais
   deux fois la même sorte de suite. Les seize vues de dessus sont regardées : aucun plancher mal posé. `planchers.mjs` : libre partout. 287 boîtes à Brest et 282 à Cléden-Poher, pour 320 acceptées.

## Ce qui n'est pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone, ni de nuit, ni sous la pluie.
- La recherche des cimes autour de la caméra n'a pas été refaite : seulement sous l'abeille.
- Entre les km 64,6 et 274,8, la hauteur des arbres vient des photos aériennes : rien ne permet de la contrôler.
- Le budget n'a pas été recompté sur le reste de la ligne.
- `check.mjs` n'a pas été relancé ; le journal du traceur le dit vert, après le dernier commit.
- Le jardin Jean Guy, à Rennes, porte un nom de personne donné par l'IGN. Je n'ai pas trouvé qui il honore, ni donc s'il s'agit d'une personne vivante.
- Les autres noms de villages n'ont pas été cherchés un par un parmi les marques et les lieux réels.
- Les légendes et les faits « dits de mémoire » de la feuille de route.

**Verdict : à corriger.** Le nom du village de Landerneau changé et le contrôle revenu au vert, la route peut entrer.
