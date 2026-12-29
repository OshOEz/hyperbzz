# Relecture de `montpellier-avignon`

**Verdict : approuvée.** Aucun défaut critique, aucun défaut important, six mineurs. Aucun ne demande de refaire le tracé, la ligne ou les carreaux.

## Les défauts

**Critiques** : aucun.

**Importants** : aucun dû à la route. Le dépassement du budget à l'entrée de Nîmes est réel, mais le rapport le dit, avec le kilomètre, la vue et le carreau, comme le cahier le demande.

**Mineurs** :

1. **Km 133,05 à 133,13, le palais des Papes.** Le rapport dit que « l'abeille passe à côté ». La ligne passe au-dessus de deux corps du palais, hauts de 41,5 et 44 m, environ 4,5 m plus haut
   que leurs murs. La feuille de route dit juste (« survolé »). Aucun toit n'est traversé. Phrase du rapport à corriger.
2. **Km 132, un beau lieu manqué.** Le fort et l'abbaye Saint-André, et la chartreuse de Villeneuve, sont à 1,0 km de la ligne. Ni le rapport ni la feuille de route n'en parlent. Un détour coûterait
   environ 2 km, et la route est déjà à 1,56 pour 1,6 au plus : le choix se défend, il manque la phrase qui le dit.
3. **Km 53,2, l'oppidum de Nages**, à 1,4 km, manqué lui aussi sans un mot. Il irait bien à une route de villes romaines.
4. **Km 125,9, la Durance.** La feuille de route place son arrivée « vers le km 125 » : son axe est au plus près au km 125,9.
5. **Km 113,6, Vannerie-au-Pollen.** « En face du village des vanniers » : le bourg de Vallabrègues est à 1,2 km de la ligne. La commune, elle, est la bonne.
6. **Phrase dépassée.** Le rapport et la feuille de route disent que le dernier village de `narbonne-montpellier` n'est pas posé. Il l'est maintenant, dans l'arbre de cette route : `barge`, donc pas
   deux `clearing` de suite.

## Ce qui a été vérifié

**1. Le contrôle.** `make.py trace` relancé : aucun reproche, et les mêmes nombres que le rapport (148,9 km, 1,56 fois le vol d'oiseau, droite de 2 000 m, fils 62 % et 61 %, villes 5,2 %, 68 lieux en
56 endroits, 12 km au plus sans lieu). La longueur, la droite et les fils sont au bord de leur limite.

**2. Le tracé sur la carte**, en six morceaux de 25 km. Ce n'est pas une règle posée sur la carte : les rivières sont suivies dans leurs méandres, surtout la Bénovie et le Gardon. Le plus fort
va du km 81 au km 99, de la plongée vers le pont Saint-Nicolas au pont du Gard. Les plus faibles : les garrigues des km 59,7 à 67,2 et 69,8 à 81,8, plus raides ; le Rhône, des km 113,6 à 130,4, beau
sur la carte, nu dans le jeu ; Le Pontet, entre zones d'activité et échangeurs. Autres lieux à moins de 5 km, trop loin pour un détour : Boulbon (2,4 km), l'abbaye Saint-Roman (3,5 km), la roque
d'Aubais (3,6 km), Saint-Michel de Frigolet (4,5 km).

**3. Dix lieux tirés au hasard**, redemandés à l'IGN, distances recalculées à part : pont des Vieux, pont du Gard, sépultures de Cante-Perdrix, moulin du parc Chico Mendès, roc de Gachone, église de
Collias, palais des Papes, château de Silhol, Maison Carrée, église de Castelnau-le-Lez. Noms, natures, kilomètres et distances sont justes. Ce que la feuille de route en dit aussi.

**4. Le vol.** De 19 à 212 m, 1 775 m de montée, pente de 15 m pour 100 m au plus : ni trou ni marche. Plus petite hauteur au-dessus du sol ou de l'eau : 5,5 m ; plus grande : 83,5 m au km 81,7.
`toits.mjs` : zéro toit traversé ; la plus petite marge est de 2,7 m, au-dessus d'un hangar, au km 142,28. Aucun arbre isolé à moins de 3 m de la ligne ne monte à moins de 2 m sous le vol.
Quarante virages de plus de 30° en 100 m, le plus fort de 65° au km 34,7, comme le rapport le dit.

Dix-huit images du moteur regardées : aucun trou, aucun vol dans les arbres. Les défauts du moteur annoncés se voient bien : pont du Gard en planche, pont Saint-Bénezet en maisons, rubans clairs sur
l'eau, arbres dans le Gardon, chemins en dents de scie.

**5. Le budget**, recompté au pas de 100 m du km 62 au km 72 : 465 702 triangles au plus, au km 66,3, carreau `807_6305` ; six vues au-dessus de 450 000, aux km 66,3 et 66,4, sur trois écrans ;
131 appels au plus. Ce sont les nombres du rapport.

**6. Le diff.** 497 fichiers, tous ajoutés, tous dans `referentiel/lignes/montpellier-avignon/`, `docs/reseau/montpellier-avignon/`, `referentiel/carreaux/` ou `referentiel/lointain/`. Aucun fichier de
`dev` modifié. Ni chemin de machine, ni nom de personne, sauf celui d'un parc public d'Avignon, tel que l'IGN l'écrit. Les sources sont dites, avec leurs dates, le trou du LiDAR HD et l'altitude corrigée.
Les documents pèsent moins de 1,5 Mo.

**7. Les villages.** `--controle` : « 8 villages, every check holds ». `--options` donne les sortes écrites, et 50 %, 38 %, 13 %. Communes vraies, noms uniques jusque dans les arbres voisins, sans personne ni
marque, jamais deux fois la même sorte de suite. Les huit vues de dessus ont été refaites et regardées : aucun plancher mal posé. À Conclave-de-Propolis, la maison 3 touche presque le grand bâtiment :
le rapport le dit. La commune de l'arrivée, Entraigues-sur-la-Sorgue, est la vraie : bon choix.

**8. Les nœuds** (`raccords.py`) : 8° à Montpellier, 11° à Avignon, sous les 30° voulus, et dits par le rapport.

## Ce qui n'est pas vérifié

- Le dépassement au pas de 10 m (475 863 triangles, du km 66,27 au km 67,06), et le budget hors des km 62 à 72.
- Les images n'ont pas été reprises : ce sont celles du traceur. Aucune ne montre le dernier kilomètre.
- Les arbres des bois et des haies, que les carreaux ne donnent pas un par un, n'ont pas été comparés au vol.
- La route n'a pas été volée d'un bout à l'autre, ni sur un téléphone. Aucun village n'a été vu dans le jeu.
- `check.mjs` n'a pas été relancé.
- Que les noms de villages ne soient pas ceux de vrais lieux, et le sens des mots du pays (« vidourlade », « mazet »).
