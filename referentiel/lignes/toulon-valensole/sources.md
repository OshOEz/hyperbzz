# Sources de `toulon-valensole`

Données téléchargées le 2026-12-28, par la même fabrique, avec les mêmes fichiers et les mêmes transformations que les autres lignes : voir
`referentiel/SOURCES.md`. Toutes viennent de l'IGN, sous Licence Ouverte 2.0. Le RPG est publié par l'ASP et l'IGN, sous la même licence.

| Fichier | Contenu | Sources |
|---|---|---|
| `trace.json` | Le tracé, dessiné pour Hyperbzz (choix de l'agent) : l'axe des cours d'eau, adouci, et des points de passage près des lieux remarquables ; ses virages de plus de 30 degrés sont adoucis | BD TOPO |
| `fils.json` | Les cours d'eau suivis et les lieux survolés, par leur clé dans la BD TOPO ; lu par `make.py trace` | BD TOPO |
| `feuille-de-route.md` | Les tronçons et les lieux, pour le lecteur | Aucune |
| `villages.json`, `sites.json` | Les villages d'abeilles, inventés pour Hyperbzz ; leurs places, calculées depuis les carreaux par `outils/villages.mjs` | Les carreaux |

Les deux bouts sont les nœuds `toulon` et `valensole` de `noeuds.json`, recopiés tels quels.

La fin, depuis le km 123,9, a été redessinée le 2026-12-29 (choix de l'agent), pour rejoindre le nouveau bout de `lyon-valensole`. Aucun carreau n'a été fabriqué pour elle.

## Éditions et dates

- **BD TOPO**, 2026-09-15, et **RPG 2025**, publié le 2026-09-29, dans les 399 carreaux.
- **RGE ALTI**, par département : 83, le 2024-02-02, dans 317 carreaux ; 04, le 2024-02-02, dans 108. Vingt-six carreaux sont à cheval sur les deux.
- **MNH LiDAR HD**, par dalle, dans 398 carreaux : du 2025-03-11 au 2025-04-02, et le 2026-03-27 dans 25 carreaux, entre les km 31 et 77. Le dernier,
  `937_6228`, est presque tout entier dans la rade et n'en cite aucun.
- **Relief lointain**, RGE ALTI. En plus du 83 et du 04 : 13, le 2022-12-16 ; 05, 26 et 84, le 2024-01-15 ; 06, le 2024-02-02.

## Là où le LiDAR HD manque

- **Comblé par le MNS corrélé**, une édition que le service ne date pas, dans 11 carreaux :
  - du km 12,5 au km 14,7, sur le plateau de Tourris et la descente de Valaury : `941_6237`, `942_6237`, `943_6237`, `944_6237`, `946_6237` ;
  - du km 103,7 au km 108,4, sur le lac d'Esparron et au barrage de Gréoux : `935_6299`, `936_6297`, `936_6298`, `936_6299`, `937_6297`, `937_6298`.
- **Les deux manquent**, et aucun arbre isolé n'y est connu. Part du carreau :
  - du km 0 au km 1,4, à Toulon : `937_6229` 34,3 %, `936_6229` 29,7 %, `937_6228` 26,2 %, `938_6228` 10,4 %, `938_6229` 1,5 % ;
  - du km 9,4 au km 11,3, sur le plateau de Tourris : `942_6234` 61,1 %, `942_6235` 61,0 %, `943_6235` 8,0 %, `941_6234` 4,3 %, `941_6235` 3,6 %.

Le vol n'en dépend pas : la hauteur de ce qui dépasse du sol est connue sous toute la ligne. La fabrique n'a pas cherché les arbres inconnus dans les
12 carreaux qui étaient déjà dans `dev`, faute de fichier brut.

## La mer

Quatre carreaux portent la mer ou un bassin du port : `937_6228`, `937_6229`, `938_6228` et `938_6229`. Sept carreaux de la rade, fabriqués avant la
règle de la mer, ont été refaits avec elle : ces quatre-là, `936_6229`, `939_6228` et `939_6229`.

## Carreaux

399 carreaux, dont 378 fabriqués pour cette route, et 84 carrés lointains, dont 35 nouveaux. Les autres sont ceux de `lyon-valensole`, autour de Valensole, inchangés.

## Corrections

Aucune : aucun carreau n'a été retouché à la main, et la fabrique n'a annoncé aucun trou du relief.
