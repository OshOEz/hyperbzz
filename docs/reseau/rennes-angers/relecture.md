# Relecture de `rennes-angers`

Faite le 2026-12-30, sur le commit `4c1fb8d1`, contre `origin/dev`.

**Approuvée.** Aucun défaut critique, aucun défaut important. Six défauts mineurs : quatre lignes de texte à compléter, deux défauts du moteur à signaler. Aucun ne demande de refaire la ligne ni un carreau.

## Les défauts

**Critique** : aucun.

**Important** : aucun.

**Mineur** :

| Km | Le défaut | La mesure | Proposition |
|---|---|---|---|
| 162,0 | La confluence du Loir et de la Sarthe n'est dite nulle part, ni dans les lieux ni dans « Laissés de côté » | 606 m à gauche de la ligne, calculés entre les deux axes de la BD TOPO | L'ajouter à la feuille de route : c'est la première des deux confluences qui font la Maine, et on la longe |
| 30,6 | La collégiale de Champeaux (« Église Sainte-Marie Madeleine » dans l'IGN) et le château de l'Espinay sont manqués, sans explication | 3,5 km et 2,3 km à gauche | Les écrire dans « Laissés de côté ». Un aller et retour ne tient pas : il ne reste que 1,7 km avant la limite de 1,6 fois le vol d'oiseau |
| 77,3 | L'église de La Roë, une ancienne abbaye (de mémoire ; l'IGN n'y donne qu'une église sans nom), est manquée dans le plus long passage sans lieu : 17,1 km, de La Guerche à la Rincerie | 2,5 km à gauche | Même remède. Le rythme reste bien sous la limite de 30 km |
| 0 et 23,4 | Les deux premiers villages finissent par le même mot : Pans-de-Bois-**au-Pollen**, puis Méandre-**au-Pollen** | Deux de suite, sur huit | Changer le mot d'abeille de Châteaubourg avant la production. Aucune règle ne l'interdit |
| 9,6 | **Moteur.** Dans le bois d'avant Acigné, une nappe verte lisse remplace les arbres tout près de l'abeille, à droite, et monte plus haut qu'elle. Le rapport ne le dit pas | Trois images sur trois, du km 9,55 au km 9,6. Le moteur ne garde que trois carreaux complets (`fullTiles: 3`) ; au coin de quatre carreaux, le quatrième est simplifié, à moins de 100 m ici | À régler dans le moteur, pour tout le réseau. Sur cette ligne, 84 points sur 1 742 sont à moins de 100 m d'un tel coin ; on ne le voit que s'il y a un bois |
| 113 à 171 | **Moteur.** Des éclats blancs en ligne sur l'eau, surtout sur la Mayenne | Revus aux km 113,4, 114,7, 132,7, 133,1, 139,5 et 171 | Déjà dit dans le rapport, et connu sur d'autres routes |

## Ce qui a été vérifié

1. **Le contrôle du tracé**, relancé : les chiffres du rapport sont exacts. 174,1 km, 1,58 fois le vol d'oiseau, 1 900 m tout droit au plus, 71 % le long des fils, 5,6 km de ville (3,2 %), 61 lieux en 52 endroits, 17,1 km au plus sans lieu.
2. **Les raccords**, relancés : 3° à Rennes (130° puis 127°), 2° à Angers (101° puis 103°). Le rapport les dit. Sous les 30° voulus.
3. **Tout le tracé sur la carte de l'IGN**, en sept morceaux. Ce n'est pas une règle posée sur la carte : la ligne suit la Vilaine, coupe par le lac de la Valière, tourne sous Vitré et à La Guerche, descend la Mayenne puis la Sarthe. Les
   passages les plus faibles sont les champs, du km 54,5 au km 59 et du km 65 au km 71 ; ils sont courts et ils tournent.
4. **Dix lieux tirés au hasard**, repris par leur clé dans la BD TOPO et regardés sur le plan : château de Bréon (km 105,5), Moulin Rideau, château de la Rivière, château de la Nicoullière, château de Montriou, moulin d'Acigné, Sainte-Thérèse
   d'Angers, Saint-Jean-Baptiste de Château-Gontier, tour de la Bridolle, basilique de La Guerche. Noms, natures et kilomètres justes, distances à 5 m près ; ce qu'en dit la feuille de route correspond au plan.
5. **Le profil de vol** : de 22,3 à 145,4 m. Pente de 15,0 % au plus, au km 44, puis 13,8 % au km 59,6, comme le dit le rapport. Aucun pic isolé ; la seule marche, à Mirwault (km 113), est le bord de la vallée. 0 m sous les cimes, 0 toit traversé, avec les deux outils relancés.
6. **Les images du moteur** : trente de celles du traceur, et dix-huit nouvelles (km 9,55, 9,6, 30, 38,9, 51,8, 63,8, 71, 78, 88,7, 101, 107, 113, 133,1, 141,2, 156,6, 159,5, 166, 172,9). Aucun trou dans
   le sol, aucun vol dans les arbres. Le passage corrigé, au km 51,8, est dégagé.
7. **Le budget**, recompté sur dix kilomètres, choisis d'après les pires vues du compte entier (km 0 à 3, 23 à 24, 38 à 40, 77 à 79, 172 au bout), au pas de 100 m : aucune vue au-dessus. Le plus lourd : 389 216 triangles au km 173,7 et 140 appels
   au km 78,1. Au pas de 20 m, du km 77,5 au km 78,5 : 143 appels au km 78,08. Ce sont les nombres du rapport.
8. **Le diff** : 616 fichiers, tous ajoutés, tous permis. 552 carreaux, 45 carrés lointains, le dossier de la ligne et celui de `docs/`. Aucun fichier commun touché. Aucun nom de personne vivante, aucun chemin personnel, aucun nom de machine. Les
   sources sont dites, et leurs dates tiennent dans celles des crédits. Documents : 1,4 Mo, sous la limite de 1,5.
9. **Les villages** : le contrôle répond « 8 villages, every check holds ». Communes vraies. Noms uniques parmi les `villages.json` de tous les arbres du réseau, sans personne ni marque. Aucune sorte deux fois de suite, ni avec la barge qui ouvre
   `angers-tours`. Le bout, Ardoise-au-Miel, est le premier village d'`angers-tours`. Les huit vues de dessus ont été regardées : aucun plancher mal posé.
10. **La CI**, `node outils/check.mjs` : verte.

## Ce qui n'est pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone, ni de nuit, ni sous la pluie.
- L'arrivée au pont de Verdun n'a aucune image : la page de mesure ne part pas dans le dernier kilomètre.
- Les villages n'ont été vus que de dessus, pas dans le jeu.
- Le budget des autres kilomètres vient du compte du traceur. Que ces dix-là soient exactement les plus lourds n'est pas prouvé : ce compte ne donne que ses maximums.
- Personne n'a cherché si un lieu réel porte déjà le nom d'un des villages.
- Le premier village d'ici est une clairière : le dernier de `brest-rennes`, pas encore posé, ne doit pas en être une.
- Les neuf hauteurs de bâtiments douteuses signalées par le traceur n'ont pas été reprises.
