# Sources de `mulhouse-besancon`

Données téléchargées le 2026-12-28, par la même fabrique, avec les mêmes fichiers et les mêmes transformations que les autres lignes : voir
`referentiel/SOURCES.md`. Toutes viennent de l'IGN, sous Licence Ouverte 2.0. Le RPG est publié par l'ASP et l'IGN, sous la même licence.

| Fichier | Contenu | Sources |
|---|---|---|
| `trace.json` | Le tracé, dessiné pour Hyperbzz (choix de l'agent) : l'axe des cours d'eau, adouci, et des points de passage près des lieux remarquables | BD TOPO |
| `fils.json` | Les cours d'eau suivis et les lieux survolés, par leur clé dans la BD TOPO ; lu par `make.py trace` | BD TOPO |
| `villages.json` | Les villages d'abeilles, inventés pour Hyperbzz (choix de l'agent) ; la commune de chacun est lue dans la BD TOPO | BD TOPO |
| `sites.json` | Les places des planchers, calculées depuis les carreaux par `outils/villages.mjs` | Celles des carreaux |
| `feuille-de-route.md` | Les tronçons, les lieux et les gares, pour le lecteur | BD TOPO, RGE ALTI |

Les deux bouts sont les nœuds `mulhouse` et `besancon` de `noeuds.json`, recopiés tels quels.

## Éditions et dates

La route est dans le Haut-Rhin (68), puis dans le Territoire de Belfort (90), puis dans le Doubs (25).

- **BD TOPO**, 2026-09-15, et **RPG 2025**, publié le 2026-09-29, dans les 547 carreaux.
- **RGE ALTI**, par département : 68, le 2021-11-02 (161 carreaux) ; 90, le 2020-09-18 (100 carreaux) ; 25, le 2021-01-13 (301 carreaux). Un carreau à cheval
  sur une limite cite les deux.
- **MNH LiDAR HD** : le 2024-12-20 (96 carreaux), le 2025-05-20 (176), le 2025-05-22 (98), le 2025-07-10 (18) et le 2026-04-28 (159).
- **Relief lointain**, RGE ALTI. En plus du 68, du 90 et du 25 : 52, le 2019-02-19 ; 70, le 2020-09-18 ; 88, le 2021-09-24 ; 67, le 2021-11-02 ;
  21 et 39, le 2023-08-08 ; 71, le 2023-08-10.

Le LiDAR HD couvre toute la route : la fabrique n'a rien pris au MNS corrélé, n'a annoncé aucun trou du relief et n'a supposé aucune hauteur d'arbre.

## Carreaux

547 carreaux et 98 carrés lointains, tous nouveaux pour `dev`. `besancon-chalon`, fabriquée à côté, en a 14 et 41 en commun, identiques à l'octet près ;
`dijon-chalon` partage 11 carrés lointains, identiques aussi.

## Corrections

- **Aucun carreau n'a été retouché à la main.**
- **Le tracé a été écarté d'un toit, au km 83,32.** À Montbéliard, la ligne traversait un toit. Elle passe 38 m plus loin depuis, par un déplacement écrit
  directement dans `trace.json` : le petit programme de dessin, qui n'est pas dans le dépôt, donne encore l'ancien passage.
- **Les emplacements d'objets** ont été relus le 2026-12-29, sans rien télécharger, avec la fabrique qui ne plante plus d'arbre dans l'eau ni sur les ponts :
  727 au lieu de 731.
