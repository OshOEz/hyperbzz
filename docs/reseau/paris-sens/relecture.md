# Relecture de `paris-sens`

**Verdict : à corriger.** Aucun défaut critique. Le tracé, la ligne de vol et les carreaux sont ceux que la fabrique d'aujourd'hui rendrait : rien n'est périmé. Ce qui ne va pas :
des milliers de faux arbres plantés dans la Seine et l'Yonne, une partie des objets du jeu accrochés à ces arbres, un raccord trop serré à Paris, et le dossier de la route qui manque.
Mon avis : **garder le tracé et les 511 carreaux**, écrire le dossier, et retirer les faux arbres par une règle commune à tout le réseau.

Relu le 2026-12-28 sur `0607fe1`. Les kilomètres se comptent le long de la ligne.

## Critique

Aucun.

## Important

1. **Des arbres poussent au milieu de l'eau, et pas seulement là où le LiDAR HD manque.** 9 529 des 489 414 arbres isolés (1,9 %) sont dans une eau permanente, à plus de 5 m de la rive ;
   5 381 sont à plus de 15 m. S'y ajoutent des arbres sur les ponts : 1 414, dont 361 déjà comptés dans l'eau. En tout, 10 582 faux arbres dans 300 carreaux sur 511.
   Sur 36 km de la route, au moins un est à moins de 100 m de l'abeille. Trois causes, vues sur la photo aérienne :
   - **des câbles électriques qui passent le fleuve**, dans la zone du LiDAR : des rangées droites d'arbres de 4 à 13 m, d'une rive à l'autre, aux km 51 à 52 et 75 à 76
     ([image](relecture-km-051.jpg), [photo : un cercle par arbre du carreau](relecture-photo-km-051.jpg)) ;
   - **des ponts et des bateaux à quai**, dans Paris surtout : 92 arbres au km 2,0, et un rideau en travers de la Seine au km 1,75 ;
   - **le bruit du modèle corrélé sur l'eau**, de Moret à Sens : des buissons de 3 à 5 m semés sur toute l'Yonne, aux km 132, 145 à 147 et 153 à 155 ([image](relecture-km-146.jpg)).

   `docs/passation.md` ne le dit que pour Moret–Sens. Or la moitié des arbres à plus de 15 m de la rive (2 669 sur 5 381) sont dans la zone du LiDAR.
2. **Des pylônes sont devenus des arbres géants**, km 109,6 à 111. Autour des lignes à haute tension de la centrale de Montereau, des « arbres » montent à 59,5 m, le plus haut à 55 m de
   l'abeille ; les pylônes se voient sur la photo aérienne ([image](relecture-km-110.jpg)). Sur toute la route, 346 arbres isolés font 38 m ou plus, dont 113 à moins de 300 m de la
   ligne. Quelques-uns peuvent être vrais. Autres groupes : km 7, 10, 12,2, 34,9.
3. **Un quart des objets posés sur un arbre le sont sur un arbre dans l'eau.** Dans `emplacements.json`, 84 des 322 emplacements d'arbre sont en eau permanente à plus de 5 m de la rive (43 à
   plus de 15 m) : km 2,6, 8,2, 34, 51,5, 74,4, 146… C'est 14 sur 273 pour `chartres-paris` et 7 sur 871 pour `lyon-valensole`. Une joueuse ou un joueur irait donc chercher un objet
   sur un arbre planté dans la Seine.
4. **Le raccord de Paris est trop serré.** `chartres-paris` arrive au cap 103 (sur 100 m), cette route repart au cap 167 : 64 degrés, pour 60 au plus dans la règle des nœuds.
   L'altitude passe de 72,2 à 58,9 m : une marche de 13 m. À Sens, au contraire, l'arrivée (cap 81) laisse de la place à la suite.
5. **Le dossier de la route n'existe pas.** Le détail est plus bas, « Ce qui manque ».

## Mineur

1. **L'abeille passe au-dessus d'une tour, km 20,8 à 21,4**, à Vigneux. Bâtiment de 66,5 m, juste sous la ligne au km 21,1 : elle grimpe à 75 m du sol, puis redescend, à la pente
   maximale (15 %) des deux côtés. C'est le seul vrai pic du vol. Sur la photo aérienne, la tour semble en démolition. S'écarter de 100 à 150 m suffirait.
2. **L'abeille vole dans un bois à Fontainebleau, km 85,34 à 85,40**, au bout du Grand Canal : jusqu'à 4,2 m sous la hauteur que le carreau donne au bois, et l'image du km 85,3 la montre
   au ras des houppiers. Autre endroit : 20 m au km 72,2, pour 0,7 m. Cause connue : le vol suit la hauteur mesurée, le moteur plante la hauteur médiane.
3. **De Vaux à la Seine, le tracé est pauvre**, km 64 à 73 : 1,08 fois la distance entre ses bouts, à travers les champs, une église de village pour dix kilomètres.
4. **La tour Denecourt est laissée à 1,2 km**, km 81,2, et la feuille de route n'en dit rien. C'est le belvédère de la forêt de Fontainebleau ; l'IGN le nomme et l'accepte comme lieu.
   Y passer entre les km 80 et 84 coûterait environ 0,5 km. Les gorges de Franchard sont à 4 km : la forêt est traversée sans ses rochers les plus connus.
5. **Budget : un dépassement de 1,6 % sur 10 m**, km 2,03, carreau `653_6860`, vue tournée, pendant qu'un carreau change de niveau : 457 268 triangles. Déjà connu ; retirer les faux
   arbres du km 2 l'allégerait un peu, je ne l'ai pas mesuré.
6. **Aucun arbre du km 119,5 au km 120,1** : le modèle corrélé manque sur 9,7 % du carreau `696_6808`. Refait aujourd'hui, le trou est toujours là.
7. **Vaux-le-Vicomte est dessiné comme un immeuble**, km 62,3. Défaut du moteur, connu.
8. **Pas de `relief.json`**, les courbes de niveau de la carte du jeu : la commande date d'après la route. `make.py relief paris-sens` le fait sans téléchargement.

## Ce que coûterait chaque reprise

| Reprise | Ce qu'on refait | Coût estimé | Avis |
|---|---|---|---|
| Écrire le dossier | documents et images | une à deux heures, le budget compris | **À faire maintenant** |
| Faux arbres, dans le moteur | ni arbre dans l'eau, ni sur un pont, ni près d'un pylône. `stands()` (`moteur/src/build/trees.ts`) plante aujourd'hui tout arbre isolé sans rien vérifier. Même filtre dans `spots()` (`fabrique/line.py`), puis `emplacements.json` | aucun carreau, aucun téléchargement ; un petit lot de code. Les pylônes ne sont pas dans les carreaux : pour eux, il faut un plafond de hauteur | **Recommandé** : la règle « un carreau ne se refait pas » tient, et tout le réseau en profite |
| Faux arbres, dans la fabrique | la même règle dans `fabrique/tile.py`, puis les 300 carreaux qui ont un arbre dans l'eau ou sur un pont, plus ceux des pylônes | environ 2 h pour l'IGN, de 9 à 34 s le carreau le plus souvent, 95 s au pire ; 5 des 300 sont aussi à `chartres-paris` | Seulement si OshOEz accepte de refaire des carreaux |
| Raccord de Paris | les 300 derniers mètres de **`chartres-paris`**, puis sa ligne | environ 30 min | À faire de ce côté-là : `amiens-paris` et `rouen-paris` se sont déjà réglées sur le départ de `paris-sens`, il ne doit plus bouger |
| Tour du km 21, bois du km 85, tour Denecourt | le tracé, toute la ligne, `lieux.json`, `emplacements.json`, les kilomètres de la feuille de route, peut-être quelques carreaux en bord | environ 45 min pour la ligne, plus la relecture | À grouper, si OshOEz veut la tour Denecourt ; pas pour la seule tour de Vigneux |

## Ce qui a été vérifié

**Le contrôle.** `make.py trace` passe avec les règles d'aujourd'hui : 156,5 km, 1,56 fois le vol d'oiseau, 3 850 m tout droit au plus (la dérivation de Courlon, permise) et 2 000 m ailleurs,
68 % de fils, 14,1 % de ville, 54 lieux en 52 endroits, 9,7 km au plus entre deux. Les 12 essais de `commun/referentiel.test.ts` passent.

**Les carreaux.** 19 carreaux proches refaits à neuf, hors de `referentiel/` : **19 identiques à l'octet.** L'altitude la plus basse (`654_6859`), trois carreaux communs avec `chartres-paris` (`652_6861`,
`653_6862`, `651_6862`), eau large, ponts, ville dense, la fissure `705_6806`, et dix dont les arbres viennent du modèle corrélé. Les 93 carrés lointains aussi : **93 identiques.** Ce qui a changé dans la fabrique
depuis `c9653e0` touche la mer, ses quais, les fissures de trois points et les courbes de niveau : rien ici. Je n'ai donc aucune différence à expliquer, ni par le code, ni par les données.

**Le vol.** Recalculé en entier depuis l'IGN, 15 651 points tous les 10 m : **les 1 566 altitudes sont identiques.** Hauteur au-dessus du sol : médiane 23,5 m, 75 m au plus. Au-dessus de 45 m
en quinze endroits, 3,5 km en tout. À part la tour du km 21, ce sont des bois de haute taille ou un relief qui tombe : km 37,6 (57 m), 63,1 (52 m), 87,5 (53 m), 89,4 (54 m), 93,8 (53 m). Au km 37,6, un
« arbre » de 45 m : je ne sais pas s'il est vrai. Au km 154,9, un silo de 35 m. Aucune plongée, aucune marche : la pente ne passe jamais 15 %. Aucun virage de plus de 28 degrés en 100 m.

**Les dents de scie entre Moret et Sens ne gênent pas le vol.** La ligne les lisse.

| Km | Montée et descente, m par km | Changement moyen de pente, m par 100 m |
|---|---|---|
| 0 à 100 (LiDAR), par tranches de 20 km | 19 à 30 | 1,9 à 2,8 |
| 105 à 120 (modèle corrélé) | 15 | 1,3 |
| 120 à 140 (modèle corrélé) | 25 | 2,8 |
| 140 à 156,5 (modèle corrélé) | 26 | 3,1 |

Le défaut du modèle corrélé se voit dans le décor, pas dans le vol.

**Le tracé, sur six cartes.** Ce n'est pas une règle posée sur la carte. L'idée se lit : la Seine, les étangs de Viry, les deux jardins, le Loing, puis l'Yonne. Les parties presque droites
(1,04 à 1,08) sont celles du fleuve lui-même, km 0 à 8 et 144 à 152, et le plateau de Brie. Beaux lieux manqués à moins de 5 km, d'après l'IGN :

- la tour Denecourt, à 1,2 km : oui, à regret ;
- le château de Vincennes, à 3,5 km : au moins 3,7 km de plus, soit 160,2 km pour 160,55 permis, et l'on quitte le fleuve. Bien laissé ;
- le château de Blandy-les-Tours, à 4,1 km : 4,5 km de plus au moins, donc au-delà de la limite. Bien laissé ;
- l'ermitage de Franchard, à 4,8 km du km 86,4, et les grands monuments de l'ouest de Paris, qui reviennent à `chartres-paris`.

**Dix lieux tirés au hasard** : pont d'Austerlitz, passerelle d'Ivry-Charenton, pont de Villeneuve-le-Roi, église de Seine-Port, abbaye du Lys, jardin romain de Melun, Vaux-le-Vicomte, églises de
Sivry-Courtry, de Cannes-Écluse et de Misy-sur-Yonne. Noms, natures et kilomètres sont ceux de l'IGN, et la feuille de route dit vrai.

**Les images.** Dix-sept captures regardées : km 1,75, 2,1, 20,9, 21, 37,5, 51,25, 62,3, 63,1, 75,2, 84,8, 85,3, 109,8, 112,4, 118,6, 145,7, 147,2 et la fin de la ligne. Aucun trou, aucun bâtiment
flottant, aucune erreur de console. Le Grand Canal et l'arrivée sur Sens sont beaux.

**Le budget.** Au pas de 100 m, vue habituelle : 378 284 triangles (km 55,9) et 132 appels (km 41,1), pour 450 000 et 150. Les dix kilomètres les plus lourds sont les km 55, 81, 94, 95, 0, 101, 102,
52, 97 et 11 : comptés aussi en vue tournée, aucun ne dépasse. Seul le km 2 dépasse, au km 2,03.

## Ce qui manque

Par rapport au cahier d'aujourd'hui :

- `referentiel/lignes/paris-sens/sources.md` : le contenu existe, dans `referentiel/SOURCES.md` ;
- `docs/reseau/paris-sens/rapport.md`, `controle.jpg`, `carte.jpg` et les six captures.

La feuille de route est complète.

## Ce que je n'ai pas vérifié

- 492 carreaux proches n'ont pas été refaits. Un changement de la BD TOPO sur l'un d'eux m'échapperait ; le relief et la hauteur des arbres, eux, ont été relus le long de toute la ligne.
- Les causes des faux arbres sont lues sur dix photos aériennes, pas sur chaque carreau. Je n'ai pas distingué les îles et les hauts-fonds plantés que la BD TOPO compte dans l'eau.
- Les vues tournées n'ont été comptées que sur onze kilomètres. Les images par seconde n'ont pas été mesurées sur un téléphone.
- Les coûts sont estimés d'après mes propres temps, l'IGN partagé avec d'autres programmes.
- `node outils/check.mjs` n'a pas été lancé : cette relecture n'ajoute que des documents.

**Dossier écrit le 2026-12-28** : `rapport.md`, ses images et `referentiel/lignes/paris-sens/sources.md`.
