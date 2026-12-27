# Rapport : le MNS corrélé dans les trous du LiDAR HD (2026-12-27)

Branche `feat/reseau`, arbre propre, rien n'est poussé. État : terminé, avec les réserves de la fin.

## Ce qui a changé
| Commit | Contenu |
|---|---|
| `640340c` | `ign.get` ne garde plus un raster tout vide ; un raster ou une liste d'objets vide déjà en cache est redemandé. Aucun fichier de cache supprimé |
| `512e3d0` | `canopy()` dans `fabrique/line.py`, commune au vol et aux carreaux : LiDAR HD, sinon MNS moins RGE ALTI 5 m, sinon trou |
| `513327e` | `make.py ligne` et `make.py carreaux` annoncent les km et les carreaux venus du MNS, et ceux sans rien |
| `98b57b7` | MNS dans `referentiel/SOURCES.md`, `LICENSE-CONTENU.md` et les crédits du jeu (fr, en) |
| `a0c9ad4` | Une surface à plus de 10 m sous le sol n'est pas crue (voir « Lyon → Valensole ») |
| `356fae5` | Vol et 68 carreaux de Chartres → Maintenon refaits, passation et feuille de route à jour |

## Essais
- Fabrique : 110 essais verts (101 avant). `npm test` : 352 verts. `node outils/check.mjs` : 2 196 fichiers, code 0, après le dernier commit.
- `make.py trace chartres-paris` : code 0.

## Avant / après, km 0 à 20,4 (2 041 points, un tous les 10 m)
| Mesure | Avant | Après |
|---|---|---|
| Points sous la cime la plus haute de la bande de 20 m | 187 (1,9 km) | **0** |
| Pire écart | 14,4 m, km 10,6 | aucun |
| Dans l'axe (± 2 m) | 57 | 0 |
| Hauteur moyenne du vol au-dessus du sol | 27,1 m | 33,1 m |
| Arbres isolés dans les 68 carreaux | 0 | 43 074 (et 95 432 comptés dans les bois et les haies) |
| Emplacements d'objets de la ligne | 436 | 429 (273 arbres, 99 berges, 57 toits) |
| Poids des 358 carreaux | 28,98 Mo | 29,38 Mo |
| dont les 68 refaits | 4,61 Mo | 5,01 Mo |
| Poids du lointain (79) | 0,83 Mo | 0,83 Mo |

Le « avant » retombe sur les 187 points et les 14,4 m de l'enquête (elle comptait 55 points dans l'axe). Le « après » utilise le même MNS
que la fabrique : il prouve que le vol le dégage, pas que le MNS dit vrai.

Triangles (`BUDGET` : 450 000 triangles, 150 appels de dessin ; calcul, pas un rendu) :

| Mesure | Avant | Après |
|---|---|---|
| Carreau le plus lourd de la ligne, tout au détail maximal | 1 678 225 (`618_6839`) | le même, pas refait |
| Carreau refait le plus lourd | 1 212 631 (`594_6827`) | 1 573 551 (`594_6828`) |
| Pire vue, ordinateur (km 0 à 22, tous les 500 m) | 539 833 au km 0, 2 vues sur 45 au-dessus | **627 818 au km 0, 6 sur 45** |
| Pire vue, téléphone **droit** | 404 908 au km 0, aucune au-dessus | **468 997 au km 0, 2 sur 45** |
| Appels de dessin, ordinateur | 146 | **166 au km 2,5** |
| Appels de dessin, téléphone droit | 111 | 128 |

**Corrigé au tour 1** : ce tableau minimise le dépassement. Un téléphone couché vaut l'ordinateur, et tous les 100 m le pire monte à
656 163 triangles et 174 appels. Voir « Tour 1 ».

## L'annonce pour `chartres-paris`
```text
ligne    : canopy from the correlated surface model: km 0.0 to 20.4, tiles 587_6819, 588_6817 … 595_6832   (25 carreaux)
           without a canopy, 20 m supposed: none
carreaux : canopy from the correlated surface model: km 0.0 to 20.3, tiles 586_6818, 586_6819 … 596_6832   (68 carreaux)
           without a canopy, so without a known tree: none
```
Avant la reconstruction, `carreaux` annonçait les mêmes 68 carreaux sans hauteur ; cette annonce a servi de liste de suppression.
Dans les 68 fichiers, seuls `sources`, `trees` et le nombre et la hauteur d'arbres de `woods` et `hedges` changent.

## Le MNS sur les 15 carreaux troués de `lyon-valensole` (rien n'est refait)
Part des pixels sans LiDAR, et ce que le MNS y donne. Les rasters LiDAR ont été lus, sans rien y écrire, dans le cache de `/data/Hyperbzz`.

| Carreaux | Trou du LiDAR | MNS dans le trou |
|---|---|---|
| `837_6361` | 100 % | vide |
| `837_6360`, `837_6362` | 99,9 %, 83,4 % | vide à plus de 99 % |
| `837_6359`, `838_6360`, `838_6393`, `838_6394`, `839_6393`, `839_6394` | 6,7 à 26,5 % | vide |
| `838_6361`, `838_6362` | 25,6 %, 5,4 % | vide à 85 et 94 % ; le reste est presque tout à plus de 10 m sous le sol |
| `847_6338` | 5,9 % | **comblé à 98 %** |
| `920_6293`, `920_6294`, `921_6294` | 13,5 %, 16,5 %, 2,7 % | plein, plat vers 251,5 m, 3 à 5 m sous le RGE ALTI : l'eau de la retenue (BD TOPO), donc aucun arbre à gagner |

Refaire cette ligne n'apporterait des arbres que dans `847_6338`.

## Choix de l'agent
- **Seuil de 10 m sous le sol** : le brief demande de ramener les hauteurs négatives à 0. Au bord de ses trous, le service mêle les altitudes à
  -9999 ; ramenées à 0, ces valeurs diraient « pas d'arbre » et baisseraient le vol. Au-delà de 10 m sous le sol, c'est un trou. À
  Chartres, 20 pixels sont concernés ; les deux carreaux touchés, reconstruits en mémoire, sont identiques, et `ligne.json` aussi.
- **La source se lit dans le champ `sources` du carreau**, qui existait. `ligne.json` n'a pas de champ pour cela : l'annonce seule le dit.
- **Le LiDAR est cité d'après le raster**, plus d'après la liste des vols, qui retarde ; sans date connue : « édition non datée par le service ».
- Au bord d'un carreau (3 m lus autour), le sol prolonge la pente du carreau au lieu de télécharger le voisin.
- Les listes d'objets vides déjà en cache sont redemandées pour toutes les couches, pas seulement `lidar-*`.
- Le lointain n'est pas refait : il ne contient que du relief. La `version` de `ligne.json` n'a pas bougé : elle vient de `trace.json`.

## Réserves et non vérifié
- Le budget de triangles est désormais dépassé aussi sur téléphone à Chartres, et les appels de dessin sur ordinateur. Rien n'est corrigé ici.
- Neuf carreaux voisins ont un LiDAR complet mais 3 m vides sur leur pourtour. Un arbre pile sur ce bord pouvait compter deux fois ; les quatre qui touchent un carreau refait l'ont été au tour 1.
- `ign.py` n'a aucune reprise automatique, contrairement à ce que dit le brief. Aucune erreur du service cette fois.
- L'édition du MNS servie reste inconnue. Aucune cime n'a été comparée à une photo, et rien n'a été regardé dans le moteur.
- Les vues ont été calculées tous les 500 m, puis tous les 100 m au tour 1.
- `make.py ligne lyon-valensole` n'a pas été lancé : il pourrait changer le vol au km 286,9.
- Les scripts de mesure sont dans `fabrique/bruts/tmp/mns/`, hors de git.

# Tour 1 (réponse à `findings-mns-1.md`)

État : tout est fait, arbre propre, rien n'est poussé.

| Commit | Contenu |
|---|---|
| `af6d897` | Points 1 et 2 : un raster tout vide est redemandé une fois, 5 s plus tard, avant d'être cru ; un raster coupé est refusé avant d'entrer en cache |
| `1c627d4` | Points 4, 5, 6 : `carreaux` compte les pixels écartés avec la même règle que le vol (`fill`) ; essai de l'annonce de `ligne` ; sol d'essai en pente vers l'est aussi |
| `7043a8a` | Point 8 : RGE ALTI daté « 2019 à 2024 » dans les crédits, fr et en |
| `7630f9a` | Point 7 : `593_6833`, `594_6833`, `595_6833`, `596_6833` refaits, eux seuls |
| `f0d4e35` | « Reprend le tronc » (`origin/dev`, `8012465`) |
| `6e58d4a` | Important 1 : le budget de Chartres dans la passation |

## Essais
Fabrique : 117 verts. `npm test` : 518 verts. `node outils/check.mjs` : 2 277 fichiers, code 0, après le dernier commit. `trace chartres-paris` : code 0.
Points 5 et 6 : quatre erreurs glissées exprès (SURFACE et NOTHING échangés, deux conditions inversées, `- half` oublié) font chacune échouer un essai.

## Important 1 : le budget, km 0 à 22
Recalculé, téléphone couché et pas de 100 m compris : mêmes chiffres que la revue. Le téléphone couché égale l'ordinateur aux deux pas.

| Vue, tous les 100 m | Triangles | Vues au-dessus | Appels | Vues au-dessus |
|---|---|---|---|---|
| Ordinateur, téléphone couché | 656 163 au km 0,4 | 20 sur 221 | 174 au km 9,1 | 30 sur 221 |
| Téléphone droit | 501 555 au km 0,3 | 5 sur 221 | 134 au km 9,1 | 0 |

Après la reprise du tronc, la pluie ajoute 2 000 triangles et un appel : 658 163 et 175 au pire, et 33 vues au-dessus en appels au lieu de 30.
La cause est les arbres. Ils restent (décision du contrôleur). Les trois allègements écartés sont dans la passation avec les chiffres de la
revue ; je ne les ai pas recalculés. `npm test` ne voit rien de ce dépassement : il ne mesure que les six derniers kilomètres de Lyon → Valensole.

## Point 7 : les quatre carreaux
Arbres isolés en moins : 1, 7, 3 et 3, soit **14** (la revue en annonçait 15, dont 4 pour `595_6833`). Dans les bois et les haies : 2, 1, 1 et 13, soit
**17** (19 annoncés). Écart non expliqué. Tous les arbres isolés retirés sont à 2,5 m du bord au plus, et aucun n'est apparu. `595_6837` n'est pas
dans la liste, et son empreinte n'a pas changé.

## Point 8 : ce qui a été vérifié
Les dates citées par les carreaux et le lointain des deux lignes vont du 2019-07-22 (département 60) au 2024-02-02 (département 04). Celles des
départements 60, 78, 75 et 28 ont été relues dans les réponses de l'IGN en cache ; celle du 04 seulement dans les carreaux.

## La reprise du tronc
Sept fichiers en conflit, réunis à la main. Les 1 220 carreaux du tronc et tout `lignes/lyon-valensole/` sont identiques à `origin/dev`, octet pour octet.
À relire, choix de l'agent :
- `make.py plateau` annonce lui aussi les trous et le MNS ; il n'est pas soumis au contrôle des tracés, comme sur le tronc ;
- `commun/referentiel.test.ts` : l'essai « rien d'autre n'est publié » du tronc vaut maintenant pour toutes les lignes ensemble ; celui du plateau, pour
  toute ligne qui en a un.

## Reste
- Point 3 : le fichier de constats ne dit pas ce que la revue a trouvé sur les viaducs, et aucun autre fichier du dossier non plus. Je ne peux donc pas
  le recopier ici.
- Un raster coupé gardé en cache par une ancienne version bloque toujours : il faut supprimer ce fichier-là.
- Aucune capture : ni les pages réunies par la fusion, ni `outils/capture.mjs` n'ont été lancés dans un navigateur.
