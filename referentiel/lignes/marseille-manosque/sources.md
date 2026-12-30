# Sources de `marseille-manosque`

Données téléchargées le 2026-12-28, par la même fabrique, avec les mêmes fichiers et les mêmes transformations que les autres lignes : voir
`referentiel/SOURCES.md`. Toutes viennent de l'IGN, sous Licence Ouverte 2.0. Le RPG est publié par l'ASP et l'IGN, sous la même licence.

| Fichier | Contenu | Sources |
|---|---|---|
| `trace.json` | Le tracé, dessiné pour Hyperbzz (choix de l'agent) : l'axe des cours d'eau, adouci jusqu'à ne plus tourner de plus de 30 degrés d'un point du fichier au suivant, celui de l'aqueduc de Roquefavour, et des points de passage près des lieux remarquables | BD TOPO |
| `fils.json` | La côte, les cours d'eau et le lac suivis, et les lieux survolés, par leur clé dans la BD TOPO ; lu par `make.py trace` | BD TOPO |
| `feuille-de-route.md` | Les tronçons et les lieux, pour le lecteur | Aucune |
| `villages.json`, `sites.json` | Les villages d'abeilles, inventés pour Hyperbzz ; leurs places, calculées depuis les carreaux par `outils/villages.mjs` | Les carreaux |

Les kilomètres sont ceux de la ligne refaite le 2026-12-28 pour passer par-dessus l'aqueduc de Roquefavour, du km 32,7 au km 34. Les carreaux n'ont pas changé.

Les deux bouts sont les nœuds `marseille` et `manosque` de `noeuds.json`, recopiés tels quels.

La fin, depuis le km 103,4, a été redessinée le 2026-12-29 (choix de l'agent), pour tomber sur la halte de Manosque de `lyon-valensole`. Aucun carreau n'a été fabriqué pour elle.

## Éditions et dates

- **BD TOPO**, 2026-09-15, et **RPG 2025**, publié le 2026-09-29, dans les 335 carreaux.
- **RGE ALTI**, par département : 13, le 2022-12-16 (272 carreaux) ; 84, le 2024-01-15 (41) ; 04, le 2024-02-02 (42) ; 83, le 2024-02-02 (9). La
  Durance fait la limite des départements : des carreaux en portent deux ou trois. Deux n'en portent aucun, `887_6252` et `890_6248`, tout entiers en mer.
- **MNH LiDAR HD** : le 2025-03-14, de Marseille au km 72,4 (188 carreaux) ; le 2025-04-02, du km 72,4 à Manosque (110) ; le 2025-03-12 (9) et le 2026-03-27
  (26), dans quelques carreaux du km 13 au km 54.
- **MNS corrélé**, là où le LiDAR HD manque, dans 6 carreaux : `887_6252`, `888_6253` et `890_6250`, sur la rade ; `921_6293`, `922_6295` et `923_6295`, sur
  la Durance, du km 90 au km 92. Pour la hauteur de vol, il ne sert qu'aux km 89,1 et 92,1.
- **Aucun arbre n'est connu** là où les deux manquent : 9,2 % du carreau `920_6292`, 7,1 % de `921_6293` et 6,6 % de `920_6291`, au bord de la Durance, du km 87,4
  au km 90,3, à plus de 400 m de la ligne. La hauteur de vol n'est supposée nulle part.
- **Relief lointain**, RGE ALTI. En plus du 04, du 13, du 83 et du 84 : 05, 26 et 30, le 2024-01-15.

## La mer

Dix-sept carreaux portent la surface `Mer`, à 0 m, faite par la fabrique selon la règle de `referentiel/SOURCES.md` (« La mer, dans les carreaux de
1 km »). 25 carreaux de la côte, fabriqués avant cette règle, ont été refaits avec elle.

## Carreaux

335 carreaux, dont 258 fabriqués pour cette route ; les 77 autres, du km 76,6 à Manosque, sont ceux de `lyon-valensole`, inchangés. 77 carrés lointains, dont 8 nouveaux : les 69
autres sont déjà dans `dev`, avec les lignes voisines.

## Corrections

Une première, à la main, le 2026-12-28 : pour un point partagé par deux carreaux, au nord du km 39,5, le service de l'IGN a donné deux altitudes. Le carreau de
l'ouest prend celle de son voisin, `893_6271`, pour que les bords se joignent, comme dans `referentiel/SOURCES.md`.

| Carreau corrigé | Point | Avant | Après |
|---|---|---|---|
| `892_6271` | bord est, 210 m au sud du coin nord-est | 170,5 m | 170,2 m |

Une seconde, dans `ligne.json`, le même jour : au km 88,1, le cap arrondi par `fabrique/line.py` valait 360,0 degrés, que `commun/line.test.ts` refuse. Il est
écrit 0,0, le même cap. Refaire la ligne ramènerait 360,0 tant que `line.py` arrondit après avoir ramené le cap sous 360.

La fabrique n'a annoncé aucun trou du relief.
