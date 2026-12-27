# Exploration E2 — les données IGN

Date : 2026-12-26. Statut : recherche terminée, recommandations à valider par OshOEz.

Question : « Quelles données IGN exactement, sous quelle licence, avec quelles
obligations ? » Dans ce document, « choix de l'agent » marque ce qu'OshOEz n'a pas décidé
lui-même et peut corriger.

## 1. La réponse en dix lignes

1. **Tout est utilisable.** Chaque jeu retenu est sous Licence Ouverte 2.0 et couvre
   Valensole. Aucun compte ni aucune clé n'est nécessaire.
2. **Relief** : RGE ALTI, sans trou sur la ligne aux 625 points testés. Le LiDAR HD vient
   en complément, pour la hauteur des arbres.
3. **Rivières** : BD TOPO, tronçons hydrographiques. Le sens du courant y est écrit.
4. **Maisons, routes, haies, bois** : BD TOPO, avec la hauteur des bâtiments.
5. **Lavande** : RPG, le registre des parcelles agricoles. Il distingue la lavande du lavandin.
6. **Reste du sol** : CoSIA, une carte de l'IGN à 20 cm qui montre jusqu'aux arbres isolés.
   Attention, elle prend la lavande pour de la vigne.
7. **Vue du ciel** : BD ORTHO, pour contrôler à l'œil en mode atelier.
8. **Accès** : par appels en ligne, kilomètre par kilomètre. Aucun département à télécharger.
9. **Poids** : environ 2,7 Mo par kilomètre, soit 0,6 Go pour Lyon → Valensole, contre
   environ 240 Go par départements entiers.
10. **Obligation** : citer la source et la date de mise à jour, sans laisser croire que
    l'IGN cautionne le jeu. La republication sous CC BY 4.0 est permise.

## 2. Comment lire ce document

- **vérifié** : page lue ou appel réellement fait le 2026-12-26 ;
- **déduit** : conclusion tirée de faits vérifiés, sans source qui la confirme ;
- **non vérifié** : tout le reste.

Les numéros entre crochets renvoient à la section 12. Le carré de test mesure 1 km de côté,
au nord-ouest du village de Valensole : coins (939000, 6309000) et (940000, 6310000) en
Lambert-93. La ligne testée est droite de Paris à Lyon, puis de Lyon à Valensole. Les
kilomètres se comptent depuis Paris : Lyon est au km 392, Valensole au km 624.

## 3. Les jeux de données

Poids : archives du département 04 (Alpes-de-Haute-Provence), lues dans le service de
téléchargement [1]. Toutes les lignes sont **vérifiées**, sauf mention contraire.

### Relief

| Jeu | Contenu et finesse | Couverture | Mise à jour | Format et poids (04) | Verdict |
|---|---|---|---|---|---|
| **RGE ALTI** [2] | Altitude du sol, pas de 1 m et 5 m | France, sauf zones interdites. Aucun trou aux 625 points de la ligne | Arrêtée en 2024 ; édition 04 : 2024-02-02 (1 m), 2023-08-08 (5 m) | 1 m : GeoTIFF 12,7 Go ou ASC 12,2 Go ; 5 m : ASC 0,77 Go | **Retenu** |
| **LiDAR HD, MNT** [3] | Altitude du sol, pas de 50 cm | Valensole et Lyon → Valensole couverts. **Trous entre Paris et Lyon : km 73 à 89 et 205 à 261** | Valensole : vol du 2021-06-30, édition 2025-04-02 | GeoTIFF, dalles de 1 km ; 16 Mo par dalle en ligne | Option |
| **LiDAR HD, MNS et MNH** [4] [5] | MNS : altitude du dessus des arbres et des toits. MNH : hauteur au-dessus du sol | Comme le MNT | Comme le MNT | 16 Mo par dalle (calculé, même grille que le MNT) | **MNH retenu** en complément |
| LiDAR HD, nuage de points [6] | Au moins 10 impulsions par m², points classés | Comme le MNT | Comme le MNT | COPC.LAZ ; 95 Mo pour la dalle de test, 500 Mo à 2 Go selon l'IGN | Écarté : trop lourd |
| BD ALTI [7] | Altitude du sol, pas de 25 m et 75 m | France | 04 : 2023-08-08 | ASC, 0,06 Go | Plus tard, pour l'horizon lointain |

### Eau, bâti, végétation, limites

| Jeu | Contenu et finesse | Mise à jour | Format et poids (04) | Verdict |
|---|---|---|---|---|
| **BD TOPO 3.5** [8] | Objets en 3D : cours d'eau, bâtiments avec hauteur, routes, haies, bois, vergers ; précision métrique | Tous les trois mois ; édition en ligne : 2026-09-15 | GeoPackage, 0,27 Go | **Retenu** |
| BD Forêt V2 [9] | 32 types de forêt, dont les essences ; surfaces de 5 000 m² et plus | Images de 2007 à 2018 ; 04 : 2014 | Shapefile, 0,07 Go | **Retenu** pour l'essence des arbres seulement |
| Masque Forêt [10] | Contour des forêts, produit par IA | Images 2021-2023 ; 04 : 2021 | GeoPackage, 0,02 Go | Écarté : doublon |
| ADMIN EXPRESS [11] | Communes, départements | Tous les mois ; vu : 2026-10-15 | GeoPackage, 0,25 Go pour la métropole | Pour nommer les communes |
| BD TOPAGE [12] | Référentiel national des cours d'eau, tiré de la BD TOPO | Annuelle ; édition 2026, faite sur la BD TOPO du 2025-12-15 | GeoPackage, 843 Mo pour la métropole | Écarté : moins frais, deuxième producteur à citer |
| BD CARTHAGE [13] | Ancien référentiel des cours d'eau | Édition 2017 | Shapefile | Écarté : remplacé |

### Occupation du sol et images

| Jeu | Contenu et finesse | Mise à jour | Format et poids (04) | Verdict |
|---|---|---|---|---|
| **RPG** [14] | Parcelles agricoles déclarées, avec la culture | Annuelle ; édition 2025, publiée le 2026-09-29 | GeoPackage, 0,36 Go pour la région PACA | **Retenu** |
| **CoSIA** [15] | 15 classes de sol tirées par IA de photos à 20 cm | 04 : 2024 | GeoPackage, 1,66 Go | **Retenu** |
| OCS GE [16] | Couverture et usage du sol ; détail minimal de 500 m² en zone construite, 2 500 m² ailleurs | 04 : 2021. **L'édition 2024-2026 est vide à Valensole** | GeoPackage, 0,19 Go | Secours |
| **BD ORTHO** [17] | Photo aérienne à 20 cm | Un tiers du pays par an ; 04 : 2024 | JPEG 2000, 33,1 Go | **Retenu** pour l'œil |

Tous sont sous Licence Ouverte : « lov2 » sur data.gouv.fr pour le RGE ALTI, le MNT LiDAR
HD, la BD TOPO, la BD ORTHO, la BD TOPAGE et la BD CARTHAGE ; « Licence Ouverte / Open
License » dans la fiche officielle IGN pour les autres.

### Fraîcheur le long de la ligne

La ligne droite traverse 13 départements (vérifié par le WFS). Dernière édition trouvée :

| Département | BD ORTHO 20 cm | CoSIA | OCS GE |
|---|---|---|---|
| 75, 94, 91, 77 | 2024 | 2024 | 2024 |
| 45 | 2020 (2023 probable, non vérifié) | 2023 | 2023 |
| 89, 58, 71, 69 | 2023 | 2023 | 2023 |
| 38 | 2024 | 2024 | 2024 |
| 26 | 2026 | 2026 | 2023 |
| 05 | 2025 | 2025 | 2022 |
| 04 | 2024 | 2024 | 2021 |

## 4. Les services en ligne

Tous ces services sont publics et répondent sans clé (vérifié par appel). Limites par
adresse IP, version du 15 octobre 2024 des conditions d'utilisation [18] :

| Service | Sert à | Limite |
|---|---|---|
| WMS-Raster (`/wms-r/wms`) | Relief en vraies valeurs, photo, CoSIA, sur l'emprise voulue | 40 requêtes/s ; image de 5 010 px de côté au plus |
| WFS (`/wfs/ows`) | Objets : rivières, maisons, parcelles | 30 requêtes/s ; **5 000 objets par réponse** |
| WMTS (`/wmts`) | Tuiles d'image toutes faites | Aucune |
| Calcul altimétrique | Altitude de points donnés | 5 requêtes/s ; 5 000 points par requête |
| Téléchargement | Archives par département | 5 requêtes en 5 s, sinon blocage de 5 minutes |
| WMS-Vecteur (`/wms-v/ows`) | Images de cartes ; inutile pour la fabrique | 50 requêtes/s |
| WCS | — | **N'existe pas à l'adresse `/wcs`** (erreur 404) ; le WMS-Raster le remplace |

Au-delà d'une limite, le service répond 429 et se bloque 5 secondes. La disponibilité visée
est de 99,5 % par an, sans compensation. Les services WMS et WFS acceptent deux couches au
plus par requête (`LayerLimit` de leurs descriptions).

## 5. Les appels qui marchent

Tous renvoient un code 200, le 2026-12-26. Les temps valent pour un seul essai.

**Une altitude** — 0,2 s, 104 octets → 579,5 m

```text
https://data.geopf.fr/altimetrie/1.0/calcul/alti/rest/elevation.json?lon=5.98&lat=43.84&resource=ign_rge_alti_wld&zonly=false
```

Avec `resource=ign_lidar_hd_mnt_mono_wld` : 579,8 m, au pas de 50 cm.

**Des altitudes en liste** — 100 points en 3,5 s ; 5 000 points en 3,8 s, 40 Ko

```text
POST https://data.geopf.fr/altimetrie/1.0/calcul/alti/rest/elevation.json
{"lon":"5.975|5.976","lat":"43.84|43.84","resource":"ign_rge_alti_wld","zonly":"true","delimiter":"|"}
```

**Une grille d'altitudes, 1 km² au pas de 5 m** — 0,4 s, 160 Ko, de 571,0 à 601,9 m

```text
https://data.geopf.fr/wms-r/wms?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&STYLES=&CRS=EPSG:2154&BBOX=939000,6309000,940000,6310000&LAYERS=ELEVATION.ELEVATIONGRIDCOVERAGE.HIGHRES&FORMAT=image/x-bil;bits=32&WIDTH=200&HEIGHT=200
```

- Réponse : des nombres décimaux de 4 octets, ligne par ligne, depuis le coin nord-ouest.
- `FORMAT=image/geotiff` marche aussi, pour le même poids.
- `WIDTH=1000&HEIGHT=1000` donne le pas de 1 m : 0,4 s, 4 Mo.
- LiDAR HD : `LAYERS=IGNF_LIDAR-HD_MNT_ELEVATION.ELEVATIONGRIDCOVERAGE.LAMB93`, ou `MNS`, ou
  `MNH` à la place de `MNT` ; 0,9 à 3,6 s, 4 Mo au pas de 1 m.

**Une dalle LiDAR HD d'origine, 50 cm** — 2,0 s, 16 Mo

```text
https://data.geopf.fr/wms-r?SERVICE=WMS&VERSION=1.3.0&EXCEPTIONS=text/xml&REQUEST=GetMap&LAYERS=IGNF_LIDAR-HD_MNT_ELEVATION.ELEVATIONGRIDCOVERAGE.LAMB93&FORMAT=image/geotiff&STYLES=&CRS=EPSG:2154&BBOX=938999.75,6309000.25,939999.75,6310000.25&WIDTH=2000&HEIGHT=2000&FILENAME=LHD_FXX_0939_6310_MNT_O_0M50_LAMB93_IGN69.tif
```

La couche WFS `IGNF_LIDAR-HD_METADONNEE:metadata` donne, pour chaque dalle, ces adresses
toutes prêtes, la date du vol et la date d'édition.

**Les bâtiments** — 0,16 s, 360 Ko, 269 bâtiments

```text
https://data.geopf.fr/wfs/ows?SERVICE=WFS&VERSION=2.0.0&REQUEST=GetFeature&OUTPUTFORMAT=application/json&SRSNAME=EPSG:2154&BBOX=939000,6309000,940000,6310000,EPSG:2154&TYPENAMES=BDTOPO_V3:batiment
```

**Les cours d'eau** — même adresse, avec `BDTOPO_V3:troncon_hydrographique`. Le carré de
test n'en contient aucun. Sur un carré de 7 km (`BBOX=936000,6306000,943000,6313000`) :
539 tronçons, 0,17 s, 1,2 Mo.

**Les autres couches**, même adresse : `BDTOPO_V3:surface_hydrographique`,
`BDTOPO_V3:zone_de_vegetation` (49 objets), `BDTOPO_V3:haie` (27),
`BDTOPO_V3:troncon_de_route` (109), `RPG.LATEST:parcelles_graphiques` (59),
`LANDCOVER.FORESTINVENTORY.V2:formation_vegetale` (0 ici, 285 sur 7 km),
`ADMINEXPRESS-COG.LATEST:commune` (1). Chacune répond en moins de 0,3 s.

**Seulement ce qui touche vraiment le carré** — 0,12 s, 245 bâtiments au lieu de 269

```text
https://data.geopf.fr/wfs/ows?SERVICE=WFS&VERSION=2.0.0&REQUEST=GetFeature&OUTPUTFORMAT=application/json&SRSNAME=EPSG:2154&TYPENAMES=BDTOPO_V3:batiment&CQL_FILTER=INTERSECTS(geometrie,SRID=2154;POLYGON((939000%206309000,940000%206309000,940000%206310000,939000%206310000,939000%206309000)))
```

**Une photo aérienne, 1 km² à 1 m par pixel** — 1,8 s, 191 Ko

```text
https://data.geopf.fr/wms-r/wms?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&STYLES=&CRS=EPSG:2154&BBOX=939000,6309000,940000,6310000&LAYERS=ORTHOIMAGERY.ORTHOPHOTOS&FORMAT=image/jpeg&WIDTH=1000&HEIGHT=1000
```

À 20 cm (`LAYERS=HR.ORTHOIMAGERY.ORTHOPHOTOS&WIDTH=5000&HEIGHT=5000`) : 14,9 s, 3,5 Mo.

**Une tuile de photo** — 0,6 s, 14 Ko

```text
https://data.geopf.fr/wmts?SERVICE=WMTS&VERSION=1.0.0&REQUEST=GetTile&LAYER=ORTHOIMAGERY.ORTHOPHOTOS&STYLE=normal&TILEMATRIXSET=PM&TILEMATRIX=18&TILECOL=135426&TILEROW=95482&FORMAT=image/jpeg
```

**CoSIA** — même adresse que la photo, avec `LAYERS=IGNF_COSIA_2024-2026&FORMAT=image/png` :
1,5 s, 0,9 Mo. L'édition précédente s'appelle `IGNF_COSIA_2021-2023`.

**La liste des archives d'un département**

```text
https://data.geopf.fr/telechargement/resource/BDTOPO?zone=D004
```

## 6. La licence

### Ce qu'elle impose (vérifié, texte lu en entier [19])

La Licence Ouverte 2.0 permet de copier, modifier, combiner et vendre, partout et sans
limite de durée. En échange :

1. **citer la source**, au minimum le nom du producteur ;
2. **citer la date de dernière mise à jour** de la donnée réutilisée ;
3. **ne pas suggérer** une caution ou un caractère officiel ;
4. **ne pas tromper** sur le contenu, la source ou la date.

Un lien vers la donnée peut suffire, s'il montre bien la source.

### Avec la CC BY 4.0

**C'est compatible.** La Licence Ouverte le dit elle-même : elle cite la CC BY parmi les
licences compatibles, sans numéro de version. Les fiches IGN écrivent « CC-BY 2.0 ».

La CC BY 4.0 oblige ceux qui reprennent nos tronçons à garder les mentions fournies avec
eux, et à signaler les modifications [20]. La mention IGN doit donc voyager **avec** les
tronçons, pas seulement s'afficher dans le jeu (déduit).

### Pour une donnée stylisée

Un tronçon est une « Information dérivée » au sens de la licence : la créer est permis. Rien
ne supprime la mention, même si le paysage ne ressemble plus à l'original. La règle 4
demande aussi de dire que nous avons transformé la donnée (déduit).

### La mention à afficher

Dans le jeu, sur l'écran des crédits, par les fichiers de traduction :

> Paysages inspirés de données géographiques de l'IGN (BD TOPO®, RGE ALTI®, LiDAR HD,
> CoSIA, BD Forêt®) et du Registre parcellaire graphique (ASP, IGN), sous Licence
> Ouverte 2.0. Données simplifiées et stylisées par Hyperbzz, sans caution de l'IGN ni de
> l'ASP. Dates des données : voir la liste des sources.

> Landscapes based on geographic data from IGN (BD TOPO®, RGE ALTI®, LiDAR HD, CoSIA, BD
> Forêt®) and the French land parcel register, RPG (ASP, IGN), under the Etalab Open
> Licence 2.0. Data simplified and stylised by Hyperbzz, not endorsed by IGN or ASP. Data
> dates: see the list of sources.

Dans le dépôt, à côté des tronçons (dates de Valensole) :

```text
Tronçons Hyperbzz, CC BY 4.0. Données dérivées, simplifiées et stylisées à partir de :
- BD TOPO®, IGN, édition du 2026-09-15 — https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_BD-TOPO
- RGE ALTI®, IGN, édition du 2024-02-02 — https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_RGE-ALTI
- MNH LiDAR HD, IGN, édition du 2025-04-02 — https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_MNH-LIDAR-HD
- CoSIA, IGN, millésime 2024 — https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_COSIA
- BD Forêt® V2, IGN, édition de 2014 — https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_BD-FORET
- RPG 2025, ASP et IGN, publié le 2026-09-29 — https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_RPG
Licence Ouverte / Open Licence 2.0 (Etalab). L'IGN et l'ASP ne cautionnent pas ce projet.
```

**Choix de l'agent** : chaque tronçon porte la liste de ses sources et de leurs dates, parce
que ces dates changent d'un département à l'autre. Si la BD ORTHO sert à placer ou à
corriger un objet, elle s'ajoute à la liste.

### Les exceptions

- **Aucun jeu de la liste n'est hors Licence Ouverte.**
- **Le RPG n'est pas de l'IGN seul** : l'Agence de services et de paiement (ASP) le gère,
  l'IGN le diffuse. On cite les deux.
- **La BD TOPAGE** a aussi deux producteurs : l'IGN et l'Office français de la biodiversité.
- **Zones interdites à la captation aérienne** (bases militaires, sites sensibles) : le
  RGE ALTI et les MNT, MNS et MNH du LiDAR HD y sont vides. Dans les photos, elles sont
  floutées, donc CoSIA s'y trompe [15]. La couche `ORTHOIMAGERY.ORTHOPHOS.RESTRICTEDAREAS`
  les dessine. Les 625 points de la ligne n'en touchent aucune dans le RGE ALTI.

## 7. Les rivières et le sens du courant

**Source : BD TOPO, `troncon_hydrographique`.** L'attribut `sens_de_l_ecoulement` dit si
l'eau suit l'ordre des points du tracé (« Sens direct »), l'ordre contraire (« Sens
inverse »), les deux (« Double sens ») ou si on l'ignore (« Inconnu ») [21].

Contrôle fait sur les altitudes :

- carré de 7 km à Valensole : les 539 tronçons sont en « Sens direct ». Sur les 501 dont les
  deux bouts ont une altitude, 489 descendent, 9 remontent et 3 sont plats ;
- neuf carrés répartis sur la ligne, du km 200 au km 622 : sur 112 tronçons qui varient de plus de 50 cm, 111
  descendent.

Le tracé est donc **orienté amont → aval et utilisable pour une flow map**. Règles :

- se fier à l'attribut, jamais à la pente seule, car quelques altitudes sont fausses ;
- largeur : `classe_de_largeur`, ou le contour de `surface_hydrographique` pour les larges ;
- relier les tronçons par `lien_vers_noeud_hydrographique_ini` et `_fin` ;
- `persistance` distingue l'eau permanente de l'eau intermittente.

**Mauvaise surprise pour le décor** : à Valensole, 527 tronçons sur 539 sont intermittents.
Le plateau est presque sec ; l'eau vive est au bord (Verdon, Durance, Colostre).

## 8. L'occupation du sol

Aucune source ne suffit. **Choix de l'agent**, dans cet ordre de priorité :

| Quoi | Source | Finesse | Fraîcheur |
|---|---|---|---|
| Eau, maisons, routes, haies | BD TOPO | Métrique | 2026-09 |
| Lavande et cultures | RPG | La parcelle | 2025 |
| Forêt : contour | BD TOPO, `zone_de_vegetation` | Métrique | 2026-09 |
| Forêt : essence | BD Forêt V2 | 5 000 m² | 2007 à 2018 |
| Arbres isolés, vergers, jardins, sol nu | CoSIA | 20 cm | 2023 à 2026 |
| Hauteur des arbres | LiDAR HD, MNH | 50 cm | 2021 à 2025 |

### La lavande

- Code `LAV` du RPG, avec une précision : `001` lavande, `002` lavandin [22].
- Carré de 7 km : 166 parcelles, 677 ha, dont 127 de lavandin et 39 de lavande. C'est au
  plus 14 % du carré, car les parcelles qui débordent sont comptées en entier.
- **CoSIA confond la lavande et la vigne.** Dans le carré de test, 97 % de la surface
  déclarée en lavande y est classée « Vigne » (édition 2024), 84 % dans l'édition
  2021-2023. L'échantillon est petit : 8 parcelles, 4,6 ha dans le carré. Le RPG doit donc
  passer avant CoSIA.
- Le RPG ne contient que les parcelles **déclarées** pour une aide agricole : un champ non
  déclaré n'y est pas.

### Ce que vaut CoSIA

C'est une prédiction brute. L'IGN annonce 81,0 % de rappel et 79,5 % de précision en
moyenne [15]. L'eau et la vigne sont bien vues en moyenne nationale (plus de 93 %), la
broussaille mal (56 %).

En ligne, CoSIA est une image colorée, pas une liste de classes. Les couleurs bavent aux
bords : il faut prendre la couleur de légende la plus proche. Les vraies classes sont dans
le GeoPackage du département (1,66 Go pour le 04).

## 9. Les outils et les pièges

### Outils Python (versions et licences lues sur PyPI)

| Outil | Version | Licence | Usage |
|---|---|---|---|
| rasterio | 1.5.2 | BSD | GeoTIFF, ASC, JPEG 2000 ; ses paquets embarquent GDAL |
| geopandas, shapely, pyogrio | 1.2.1, 2.2.0, 0.13.0 | BSD, BSD, MIT | GeoPackage, GeoJSON, découpes |
| pyproj | 3.8.0 | MIT | Projections |
| numpy | 2.5.5 | BSD et autres | Lire le format `x-bil` |
| laspy | 2.7.0 | BSD | Nuages LiDAR, seulement si on change d'avis |
| py7zr | 1.1.5 | LGPL | Archives 7z, seulement si on télécharge |

**Choix de l'agent** : commencer avec numpy, pyproj et shapely. Les appels en ligne
renvoient du GeoJSON et des grilles brutes ; le reste n'est pas nécessaire.

### Projection

Tout travailler en **Lambert-93 (EPSG:2154)**, en mètres : une distance y est presque une
vraie distance. Valensole (5,98° E ; 43,84° N) y devient (939 628 ; 6 309 077), par les
formules de la projection. Avec pyproj, utiliser `always_xy=True`, sinon latitude et
longitude s'inversent.

### Pièges rencontrés

1. **Le WFS coupe à 5 000 objets sans le dire.** À Lyon, 28 393 routes demandées, 5 000
   reçues. Toujours comparer `totalFeatures` et `numberReturned`.
2. **`BBOX` ramasse trop large** : il teste le rectangle qui entoure l'objet. Le carré de
   test « contient » ainsi la Durance et le Rhône. Utiliser `INTERSECTS`.
3. **Trois valeurs « no data »** : `-9999` dans les grilles LiDAR HD, `-99999` dans le calcul
   altimétrique, `-1000` pour l'altitude des tracés d'eau.
4. **Le service de téléchargement refuse l'agent par défaut de Python** (erreur 403), alors
   que curl passe. Déclarer un `User-Agent` honnête (déduit : la cause n'est pas documentée).
5. **Grille LiDAR décalée** : ses dalles vont de `x − 0,25` à `x + 999,75`. Reprendre
   l'emprise donnée par l'IGN, sinon les valeurs sont recalculées (déduit).
6. **Archives en morceaux** : le RGE ALTI du 04 tient en 3 fichiers `.7z.001` à `.003`, de
   4,3 Go au plus. Il faut les trois pour ouvrir l'archive.
7. **Les anciennes adresses `geoservices.ign.fr`** renvoient vers `cartes.gouv.fr`.

## 10. Combien télécharger

Bande de 2 km de large. Base : 7 carrés de 2 km² mesurés entre Lyon et Valensole, de la
banlieue de Lyon (2 361 bâtiments) au plateau.

| Recette | Par kilomètre | 232 km |
|---|---|---|
| **Légère** : relief 5 m (0,32 Mo), objets compressés (0,7 Mo), photo et CoSIA à 1 m (1,7 Mo) | **2,7 Mo** | **0,6 Go** |
| Fine : la même, plus MNT et MNH LiDAR à 1 m (16 Mo) | 19 Mo | 4,3 Go |
| Maximale : MNT et MNH à 50 cm (64 Mo), photo à 20 cm (7 Mo) | 73 Mo | 17 Go |
| Nuages de points LiDAR en plus | 190 Mo, d'après une seule dalle | 44 Go |
| Départements entiers | — | environ 240 Go |

- Les objets pèsent de 0,6 à 8,8 Mo par kilomètre bruts, de 0,1 à 2,5 Mo compressés (en-tête
  `Accept-Encoding: gzip`).
- 240 Go est une **extrapolation** : le 04 pèse 48 Go (RGE ALTI 1 m, BD ORTHO, BD TOPO,
  CoSIA, OCS GE, BD Forêt), multiplié par les 5 départements entre Lyon et Valensole.
- Les carrés suivent les axes du Lambert-93, pas la ligne : une bande oblique demandera plus
  de carrés, donc un peu plus que ces chiffres.

**La fabrique peut travailler entièrement en ligne.** Une dizaine d'appels par kilomètre,
environ 10 secondes l'un après l'autre, soit environ 40 minutes pour les 232 km. À titre de
comparaison, l'abeille met 2 minutes 24 par kilomètre : la fabrique va environ
quatorze fois plus vite.

## 11. Recommandation (choix de l'agent)

1. **Fabriquer par appels en ligne**, avec la recette légère, plus le MNH LiDAR là où il y a
   des arbres.
2. **Prendre le RGE ALTI partout pour le sol**, et non un mélange avec le LiDAR HD : pas de
   marche entre deux sources, pas de trou entre Paris et Lyon.
3. **Garder les réponses brutes hors du dépôt**, sur le serveur : une édition IGN change tous
   les trois mois, et un même endroit doit toujours donner le même tronçon.
4. **Noter dans chaque tronçon** les sources et leurs dates.
5. **Tester l'exploration E3** sur le kilomètre au nord-ouest de Valensole : il réunit
   village, oliviers, lavande et champs. Prendre un second kilomètre au bord du Verdon pour
   la rivière.

### Questions pour OshOEz

1. **La lavande** : la vraie, qui couvre au plus 14 % autour de Valensole, ou davantage pour
   l'arrivée ? Je recommande la vraie, puis des ajouts à la main en mode atelier.
2. **CoSIA** : acceptes-tu une carte faite par IA, fine mais fausse environ une fois sur
   cinq ? Je recommande oui, seulement pour les arbres isolés et les jardins.
3. **Le RPG** : il vient de l'ASP et de l'IGN. Acceptes-tu cette seconde signature dans les
   crédits ? Je recommande oui : sans lui, pas de lavande fiable.

### Ce qui n'est pas vérifié

- **La lecture juridique** : je ne suis pas juriste. La compatibilité est écrite dans la
  licence ; les conséquences notées « déduit » sont ma lecture.
- **Les bibliothèques Python** : aucune n'a tourné ici, la machine interdit d'exécuter des
  modules natifs dans le dossier d'essai. Les essais ont utilisé Python seul.
- **La couleur CoSIA du reste de la ligne** : la confusion lavande-vigne n'est mesurée que
  sur un carré.
- **Les zones interdites** : seuls des points tous les kilomètres ont été testés, pas toute
  la bande de 2 km.
- **La date de comblement des trous LiDAR** entre Paris et Lyon. L'IGN annonce une
  couverture complète « d'ici 2026 ».
- **Le tracé réel** : la ligne testée est droite ; l'hyperloop pourra passer ailleurs.
- **L'ouverture des archives** 7z et GeoPackage : leur poids est lu, leur contenu non.
- **La tenue des services** sur une longue durée ou sous forte charge.

## 12. Sources

Consultées le 2026-12-26. Une fiche IGN se lit à l'adresse
`https://data.geopf.fr/csw?SERVICE=CSW&REQUEST=GetRecordById&VERSION=2.0.2&OUTPUTSCHEMA=http://standards.iso.org/iso/19115/-3/mdb/2.0&elementSetName=full&ID=`
suivie de l'identifiant.

| N° | Source |
|---|---|
| 1 | Service de téléchargement : https://data.geopf.fr/telechargement/capabilities |
| 2 | Fiche `IGNF_RGE-ALTI` ; https://www.data.gouv.fr/datasets/rge-alti |
| 3 | Fiche `IGNF_MNT-LIDAR-HD` ; https://www.data.gouv.fr/datasets/mnt-lidar-hd |
| 4 | Fiche `IGNF_MNS-LIDAR-HD` |
| 5 | Fiche `IGNF_MNH-LIDAR-HD` |
| 6 | Fiche `IGNF_NUAGES-DE-POINTS-LIDAR-HD` |
| 7 | Fiche `IGNF_BD-ALTI` |
| 8 | Fiche `IGNF_BD-TOPO` ; https://www.data.gouv.fr/datasets/bd-topo-r |
| 9 | Fiche `IGNF_BD-FORET` |
| 10 | Fiche `IGNF_MASQUE-FORET` |
| 11 | Fiche `IGNF_ADMIN-EXPRESS` |
| 12 | https://www.data.gouv.fr/datasets/troncons-hydrographiques-metropole-2026-bd-topage-r |
| 13 | https://www.data.gouv.fr/datasets/5ea6cf1682a4513ea03ef843 |
| 14 | Fiche `IGNF_RPG` ; https://data.geopf.fr/annexes/ressources/documentation/DC_DL_RPG_4.0.pdf |
| 15 | Fiche `IGNF_COSIA` ; https://data.geopf.fr/annexes/ressources/documentation/DC_CoSIA_1-0.pdf |
| 16 | Fiche `IGNF_OCS-GE` ; https://data.geopf.fr/annexes/ressources/documentation/DC_OCSGE_NG.pdf |
| 17 | Fiche `IGNF_BD-ORTHO` ; https://www.data.gouv.fr/datasets/bd-ortho-r |
| 18 | Conditions d'utilisation : https://cartes.gouv.fr/cgu |
| 19 | Licence Ouverte 2.0 : https://raw.githubusercontent.com/etalab/licence-ouverte/master/LO.md |
| 20 | CC BY 4.0, section 3(a) : https://creativecommons.org/licenses/by/4.0/legalcode.en |
| 21 | Descriptif BD TOPO 3.5 : https://data.geopf.fr/annexes/ressources/documentation/DC_BDTOPO_3-5.pdf |
| 22 | Précisions culturales 2025 : https://data.geopf.fr/annexes/ressources/documentation/REF_2025_PRECISIONS_CULTURALES.csv |
