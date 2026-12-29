# Sources de `strasbourg-mulhouse`

Données téléchargées les 2026-12-28 et 2026-12-29, par la même fabrique, avec les mêmes fichiers et les mêmes transformations que les autres lignes : voir
`referentiel/SOURCES.md`. Toutes viennent de l'IGN, sous Licence Ouverte 2.0. Le RPG est publié par l'ASP et l'IGN, sous la même licence.

| Fichier | Contenu | Sources |
|---|---|---|
| `trace.json` | Le tracé, dessiné pour Hyperbzz (choix de l'agent) : l'axe des cours d'eau, adouci, et des points de passage près des lieux remarquables | BD TOPO |
| `fils.json` | Les cours d'eau suivis et les lieux survolés, par leur clé dans la BD TOPO ; lu par `make.py trace` | BD TOPO |
| `feuille-de-route.md` | Les tronçons, les lieux et les villages, pour le lecteur | BD TOPO, RGE ALTI |
| `villages.json`, `sites.json` | Les villages d'abeilles, inventés pour Hyperbzz ; leurs places, calculées depuis les carreaux par `outils/villages.mjs` | Les carreaux |

Les deux bouts sont les nœuds `strasbourg` et `mulhouse` de `noeuds.json`, recopiés tels quels. La commune citée pour chaque village est celle dont le contour, dans
ADMIN EXPRESS, contient la gare.

## Éditions et dates

La route traverse le Bas-Rhin (67), puis le Haut-Rhin (68).

- **BD TOPO**, 2026-09-15, et **RPG 2025**, publié le 2026-09-29, dans les 499 carreaux.
- **RGE ALTI**, par département : 67, le 2021-11-02 (205 carreaux) ; 68, le 2021-11-02 (301). Les carreaux à cheval sur la limite citent les deux.
- **MNH LiDAR HD** : le 2024-12-20 (425 carreaux), le 2025-02-17 (10) et le 2025-05-28 (64).
- **MNS corrélé** : aucun. Le LiDAR HD n'a pas de trou au-dessus de la route, et aucun carreau n'est sans hauteur d'arbres.
- **Relief lointain**, RGE ALTI. En plus du 67 et du 68 : 70 et 90, le 2020-09-18 ; 25, le 2021-01-13 ; 54, 57 et 88, le 2021-09-24.

## Le relief au-delà du Rhin

Le relief de l'IGN déborde en Allemagne, puis s'arrête. Au-delà, la fabrique lit 0 m, comme en pleine mer. En Lambert 93 :

- au sud de l'ordonnée 6 846 km (juste au nord de Strasbourg), le sol s'arrête à l'abscisse 1 063 à 1 069 km. Le Kaiserstuhl et les premières pentes de la Forêt-Noire sont là,
  la Forêt-Noire elle-même manque. Elle est coupée net : 1 167 m de haut d'un point au suivant, au plus ;
- au nord, il va jusqu'à 1 086 à 1 089 km, et la Forêt-Noire y est.

Ce vide est à 12,7 km de la ligne au plus près, à l'est de Strasbourg. Aucun carreau de la route n'est touché. Rien n'a été retouché. C'est le même défaut qu'en Espagne, dit dans le
rapport de `perpignan-narbonne`.

## Carreaux

499 carreaux, dont 492 nouveaux, et 94 carrés lointains, dont 43 nouveaux. Les 7 autres carreaux et les 51 autres carrés lointains sont ceux de lignes déjà dans `dev`,
inchangés : les 7 carreaux sont ceux de `mulhouse-besancon`, autour de l'arrivée.

## Corrections

Une altitude est corrigée à la main, le 2026-12-29 : l'IGN en a rendu deux pour un même point, au bord commun de deux carreaux, tous deux de cette route. Le premier prend la
valeur de son voisin de l'est, `1022_6801`, qui suit mieux la pente du bord (417,2 m juste au nord, 414,1 m juste au sud).

| Carreau corrigé | Point | Avant | Après |
|---|---|---|---|
| `1021_6801` | bord est, 60 m au sud du coin nord-est | 416,4 m | 415,5 m |

La fabrique n'a annoncé aucun trou du relief sous la route.
