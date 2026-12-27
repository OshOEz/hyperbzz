# Enquête : les arbres là où le LiDAR HD est vide (2026-12-27, agent ac9e2ea89a3eeaa6e, sans code)

## Les faits
- La fabrique demande le raster `IGNF_LIDAR-HD_MNH_…LAMB93` en WMS (`fabrique/tile.py:60`, `line.py:73`), puis la date dans
  `IGNF_LIDAR-HD_METADONNEE:metadata` (`tile.py:68`). Sur `592_6824` : HTTP 200 et 100 % de -9999 ; idem MNS et MNT du LiDAR HD.
- Cause : le bloc LiDAR « JF » (carré exact x 586–635, y 6784–6833, autour de Chartres) n'est publié sous aucune forme
  (absent de https://data.geopf.fr/telechargement/resource/LiDARHD-NUALID, mise à jour 2026-12-17). Volé ou non : inconnu.
- Couverture nationale : 78,4 % de la surface communale au 2026-09-06. Aucune date par bloc trouvée.
- Blocs MNH publiés, lisibles par machine : tuiles vectorielles https://data.geopf.fr/tms/1.0.0/IGNF_MNH-LIDAR-HD-chantier/metadata.json
  (nom et date ; ~30 lignes de Python pour les décoder). La couche WFS `…:bloc` répond « Unknown namespace ».
- **Piège 1** : les métadonnées retardent (édition 2026-08-06) : dans les blocs LD et LE, le raster est plein et les métadonnées
  vides — un carreau y aurait des arbres sans citer le LiDAR.
- **Piège 2** : `ign.get` garde en cache un raster tout vide (seules les listes d'objets vides sont écartées, `ign.py:27`). Sans
  effacer ces fichiers (`canopy-*`, `mnh-*`, `lidar-*` vides), le LiDAR ne sera JAMAIS vu quand il sortira.
- **Le vol publié de chartres-paris passe sous des cimes** (d'après le MNS) entre les km 0,7 et 20,1 : 581 points sur 2 041 (un
  tous les 10 m) dépassent les 20 m supposés (max 40,7 m) ; le vol passe sous la cime la plus haute de sa bande de 20 m sur 187
  points (1,9 km), au pire 14,4 m trop bas au km 10,6 ; dans l'axe seul (± 2 m) : 55 points (550 m). Avec le MNS, le vol moyen
  passerait de 27 à 33 m au-dessus du sol.

## Le candidat retenu : le MNS corrélé de l'IGN
- Fiche : https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_MNS-CORREL — Licence Ouverte (2.0 : adapter et republier en
  citant la source et sa date). Surface au pas de 0,5 m, tirée des photos de la BD ORTHO ; métropole ; mise à jour tous les 3–4 ans.
  Descriptif : https://data.geopf.fr/annexes/ressources/documentation/DC_MNS-Correl_1-0.pdf (§ 2.2.2 : précision).
- Requête qui marche :
  `https://data.geopf.fr/wms-r/wms?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&STYLES=&CRS=EPSG:2154&BBOX=592000,6824000,593000,6825000&LAYERS=ELEVATION.ELEVATIONGRIDCOVERAGE.HIGHRES.MNS&FORMAT=image/x-bil;bits=32&WIDTH=1000&HEIGHT=1000`
- Âge à Chartres : BD ORTHO du 2023-05-31 ; le flux du MNS liste 2020, 2023 et 2026 pour le 28 ; **le WMS ne dit pas laquelle il sert**.
- Limites : ne distingue pas arbre et toit ; défauts possibles sur labours, vignes et eau ; feuillage de mai à août.
- Mesure (MNS moins RGE ALTI, avec la détection de la fabrique), LiDAR / MNS :

| Carreau | Arbres isolés | Arbres en bois | Hauteur médiane des bois | Écart médian / 90e c. |
|---|---|---|---|---|
| 594_6834 | 1 346 / 1 464 | 1 816 / 1 571 | 13,1 / 13,1 m | 0,5 / 3,5 m |
| 595_6835 | 64 / 57 | 2 100 / 2 019 | 17,3 / 17,3 m | 0,3 / 1,7 m |
| 597_6835 | 1 307 / 1 359 | 913 / 944 | 14,5 / 13,1 m | 0,3 / 2,5 m |
| 604_6835 | 1 079 / 1 295 | 4 546 / 4 385 | 18,0 / 18,1 m | 1,0 / 7,1 m |
| 626_6845 | 429 / 393 | 6 142 / 6 111 | 23,2 / 21,2 m | 1,6 / 8,5 m |
| 592_6824 (trou) | – / 1 323 | – / 2 134 | – / 16,6 m | – |
| 588_6817 (trou, Chartres) | – / 1 847 | – / 290 | – / 17,5 m | – |

  60 à 77 % des arbres isolés du LiDAR ont un arbre du MNS à moins de 6 m ; la surface de plus de 3 m se recouvre à 81–98 %.
  Le relief à 5 m déjà en cache suffit comme sol (mêmes hauteurs, 12 à 15 % d'arbres isolés en moins que le LiDAR).

## Les options chiffrées
- A. Le dire seulement : `make.py` annonce le km du trou et le bloc non publié (~15 lignes, ~40 avec les tuiles de blocs). Le vol reste aveugle.
- B. MNS dans les trous : une fonction commune à `line.py` et `tile.py` qui comble les pixels vides (~40 lignes et les tests ; moteur
  inchangé). Cache : 4 Mo par carreau (~380 Mo pour les 68 + 26 carreaux de la ligne). Poids publié : `592_6824` 155 → 166 Ko,
  `588_6817` 271 → 288 Ko ; les triangles augmentent (Chartres dépasse déjà le budget). Pourrait combler aussi les 15 carreaux
  troués de lyon-valensole (MNS non vérifié là-bas).
- C. Bois de la BD TOPO à hauteur type : forêts et haies garnies, aucun arbre isolé, hauteurs inventées (~15 lignes).
- D. FORMS-T (CC BY 4.0, consortium de recherche, 10 m) : hors règle, écarté.
- Autres sources vues : BD Forêt v2 (pas de hauteur), RPG végétation ponctuelle (licence non relue), Open-Canopy (87 000 km² seulement).

## Quand le LiDAR arrivera
1. Effacer les rasters vides du cache, ou corriger `ign.get` pour ne plus les garder.
2. Supprimer les carreaux concernés seulement : `--refaire` referait tout et perdrait la correction manuelle de `595_6837`.
3. Relancer `ligne`, puis `carreaux`. Seule l'altitude change ; le serveur ne compare que `version` (`serveur/main.ts:39`).

## Non vérifié
- Si le bloc JF est volé et sa date (la carte de suivi de l'IGN répondait 503).
- L'édition du MNS servie en ligne.
- Les cimes au-dessus du vol n'ont pas été contrôlées sur photo ; le MNS surestime de 0,1 à 2,1 m en médiane.
- Aucun rendu dans le moteur ; MNS testé sur 7 carreaux, pas en montagne ni en vigne.
- `/tmp` (1 Go, partagé) s'est rempli pendant l'enquête : il restait 173 Mo.
