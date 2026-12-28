# Relecture de `sisteron-valensole`

Faite le 2026-12-28 sur `278ef00`, à partir du cahier du traceur, sans reprendre les mesures du rapport : tout ce qui suit a été relancé ou recalculé.

**Verdict : à corriger**, pour un seul défaut important, les fausses tours des Mées. Le tracé, le vol et le budget sont bons.

## Critique

Aucun.

## Important

1. **De fausses tours au cœur de la route, km 26,3 à 27,1, carreau `938_6330`.** Sept petits bâtiments au pied des Pénitents, à 37 à 53 m de la ligne,
   montent à 31,5, 36,5, 41,5, 46, 46,5, 53 et 58 m. Leurs toits seraient entre 455 et 499 m d'altitude (BD TOPO), l'abeille vole à 438 m. Au km 26,9, image reprise pour cette
   relecture, c'est un immeuble étroit d'une vingtaine de rangées de fenêtres, collé à la falaise, qui sort par le haut de l'image. C'est le lieu qui donne
   son idée à la route.
   - **Mesure.** Le MNH LiDAR HD, relu sur l'emprise de chacun (95 % des points sont sous cette valeur) : 0 ; 0 ; 0,2 ; 0,8 ; 2,2 ; 3,2 et 7 m. Quatre des
     sept sont donnés pour un seul étage. La hauteur de la BD TOPO est donc bien fausse, comme le dit `sources.md`.
   - **Le rapport dit ce défaut « hors de ce qu'une route a le droit de modifier » : c'est inexact.** `938_6330` est un carreau nouveau de cette route. La règle
     n'interdit que de corriger un carreau déjà dans `dev`, et `SOURCES.md` prévoit qu'une correction faite à la main est gardée. Ce n'est pas non plus
     enlever une maison pour tenir le budget : les sept restent, à leur vraie hauteur.
   - **À faire.** Ramener ces sept hauteurs à 3 ou 4 m (un étage) dans `938_6330.json`, relancer `make.py carreaux`, l'écrire sous « Corrections » dans
     `sources.md` (clé, avant, après, mesure du LiDAR), corriger le rapport, reprendre `km-026.jpg`. Regarder aussi `lieux.json`, qui porte les sept
     hauteurs fausses (km 27,02 à 27,09), et dire ce qu'on en fait.
   - Dans les 65 carreaux où la comparaison a pu se faire, aucun autre bâtiment de 10 m ou plus, à moins de 400 m de la ligne, n'a un écart pareil. Les suivants, au même
     endroit (km 27,1 à 28,1), font 10,7 à 19,5 m pour 4,6 à 9,5 m mesurés : à ne corriger que si l'image le demande.

## Mineurs

1. **Le demi-tour des Mées est plus serré que le rapport ne le laisse croire** (km 27,4 à 27,6). « Plus fort virage : 27,9 degrés » est l'angle entre deux segments
   du tracé, que des points rapprochés rendent petit. Sur la ligne, le cap tourne de 52 degrés en 100 m et de 133 degrés en 300 m. Les lignes déjà
   faites ne passent pas 33 et 77 degrés. À 25 km/h cela fait moins de 4 degrés par seconde : acceptable, mais à dire.
2. **La citadelle de Sisteron ne se voit pas** (km 0, 224 m) : l'abeille part en lui tournant le dos, cap au 152. Le rapport le dit ; la feuille de route
   l'annonce comme une chose vue. Le nœud est imposé : seule la phrase est à corriger.
3. **Des cimes frôlées** au km 18,31 à 18,33 : 9 m au-dessus du sol dans un bois de 8 m, que le moteur dessine jusqu'à 9,2 m. Au km 34,3, 2,3 m de marge.
   Le « 5,5 m au moins » du rapport vaut pour le relevé de la fabrique, pas pour les arbres que le moteur sème. Rien ne traverse l'abeille sur les images.
4. **Des passages hauts** : 109 m au-dessus du sol au km 45,5, une centaine au km 54,6. C'est la pente limite de la fabrique (15 %). L'image du km 45,4
   reste belle : Entrevennes sur son éperon, devant soi.
5. **Les défauts de l'eau**, propres au moteur et bien décrits : rubans clairs (vus aux km 0,3, 3,1, 18,3 et 21,2), eau qui remonte le talus (km 3,1 et
   18,3), 2 531 arbres sur 71 373 dans l'eau (recompté : juste). À porter à l'agent principal.
6. **L'usine de Saint-Auban** (km 17,5 à 19,5, bâtiments de 30 et 35 m à moins de 300 m) n'est dite ni dans la feuille de route ni dans le rapport. La Durance oblige à passer là.
7. **4 125 m sans emplacement d'objet** à partir du km 47,7, et 2 957 m à partir du km 29 (recomptés : justes).

## Ce qui a été vérifié

**(1) Le contrôle.** `make.py trace` ne reproche rien et rend les nombres du rapport : 62,4 km, rapport 1,56, plus long tout droit 1 700 m, 79 % de
fils, 20 lieux en 16 endroits, 10,1 km au plus sans lieu. Les deux bouts sont ceux de `noeuds.json`, au chiffre près.

**(2) Le tracé sur la carte de l'IGN**, du km 0 au km 25, de 25 à 50, de 50 à 62,4. Ce n'est pas une règle : il suit la Durance, contourne la barre
des Pénitents et repart derrière elle, puis enchaîne les ravins. Trois paysages, une vraie idée. Le moins bon passage est la Durance le long de l'A51 (km 5 à 11), que la vallée
impose ; le plus droit est le vallon avant Valensole (km 59 à 61).

Lieux manqués à moins de 5 km, dans les données de l'IGN :

| Lieu | Où | Avis |
|---|---|---|
| Notre-Dame des Pommiers et les tours de Sisteron | 337 à 405 m du km 0,3 | Se voient depuis le lac ; trop loin pour être déclarées |
| Chapelle Saint-Jean et sa falaise, à Château-Arnoux | 750 m du km 15,8 | Beau belvédère ; déjà pesé par le traceur, la longueur ne le permet pas |
| Château ruiné de Peyruis | 2,8 km du km 27,5 | Sur l'autre rive |
| Chapelle Saint-Donat | 4,2 km du km 27,4 | La plus belle perte, mais le détour passerait 1,6 |

Le prieuré de Ganagobie est à plus de 5 km ; le rapport ne dit pas qu'on le perd, il pourrait. Aucun de ces lieux ne justifie de redessiner.

**(3) Dix lieux tirés au hasard**, relus dans la BD TOPO : l'église Saint-Martin et la tour de Volonne, la passerelle de Haute-Provence, le château de
Château-Arnoux, les barrages de Saint-Lazare et de l'Escale, l'église des Mées, celles d'Entrevennes, de Brunet et de Valensole. Nom, nature, kilomètre et
distance sont justes. La tour de Volonne n'a pas de nom à l'IGN, et le contrôle le dit. Ce qu'en dit la feuille de route tient avec la carte.

**(4) Le vol.** Recalculé tous les 5 m contre le relief, les arbres, les bois et les toits des carreaux : aucun trou, aucune marche (15 % de pente au
plus), jamais sous le décor ; 5,6 m au-dessus du sol au plus bas (km 25). Les six images du dossier ont été regardées, et dix autres prises pour cette relecture
(km 1,5, 3,1, 12,1, 18,25, 26,9, 28,1, 34,2, 45,4, 54,4 et 61,3) : neuf ont été ouvertes, toutes sauf le km 1,5. Aucune erreur de console.

**(5) Le budget**, relancé sur toute la route au pas de 100 m, donc aussi sur ses dix kilomètres les plus lourds : 0 vue au-dessus sur 624 lieux, puis sur 159.
Pires vues : 406 170 triangles au km 49,6 (`943_6318`) et 134 appels au km 13,4 (`941_6339`). Identique au rapport.

**(6) Le diff** : 208 fichiers, tous des ajouts, tous permis : la ligne, son dossier de documents, 177 carreaux et 14 carrés lointains nouveaux. Ni `noeuds.json`, ni
`reseau.json`, ni `SOURCES.md`, ni code. Aucun nom de personne, aucun chemin personnel. Les sources et leurs dates sont dites et concordent avec `bilan.py` ;
14,8 Mo, 0,24 Mo par km. Les documents pèsent 1,4 Mo, sous 1,5.

## Ce qui n'est pas vérifié

- `node outils/check.mjs` n'a pas été relancé.
- La route n'a pas été volée d'un bout à l'autre, ni sur un téléphone. Après le km 61,3, rien n'a été vu : la page de mesure ne part pas plus loin.
- La vraie hauteur des sept bâtiments n'est connue que par le LiDAR, gêné sous la falaise ; aucune photo aérienne n'a été regardée.
- La comparaison des hauteurs n'a porté que sur 65 carreaux, ceux dont les fichiers bruts se lisaient directement.

**À corriger.**

## Seconde relecture

Faite le 2026-12-28 sur `5c3accc`. Elle ne porte que sur ce que la route a changé depuis `278ef00` (`3da43a4` et `213ee55`), hors fusions de `dev`.

**Verdict : approuvée.** Le défaut important est corrigé pour ce qui dépend de la route. Des colonnes restent aux Mées : elles viennent du moteur, et le rapport le dit.

- **Les hauteurs de `938_6330`.** Le carreau a été comparé à celui de `278ef00`, valeur par valeur : sept hauteurs changent, rien d'autre. Elles valent 3 ; 3 ; 4 ; 3,5 ; 5,5 ;
  4,5 et 3,5 m, comme dans le tableau de `sources.md`. Le LiDAR HD (MNS moins MNT), redemandé à l'IGN et remesuré avec un programme à part, donne 2,3 ; 4,7 ; 4,2 ; 4,8 ; 5,5 ;
  4,7 et 3,6 m. Le plus grand écart est au bâtiment `BATIMENT0000000320990867` : 4,7 m ici, 2,4 m dans `sources.md`, 3 m dans le carreau. C'est dans l'erreur « d'un mètre ou
  deux » annoncée, et cela ne change rien à l'image : le toit y est réglé par la pente du sol. Rien à reprendre.
- **`km-026.jpg`, regardée.** C'est bien une nouvelle image du km 26,3 : plus aucune tour ne dépasse la crête. Il reste la colonne étroite au bout de la barre que
  le rapport décrit.
- **Le km 26,9, regardé** sur la capture prise après la correction. L'immeuble d'une vingtaine de rangées de fenêtres a disparu, mais un mur lisse sort encore par le haut de l'image,
  et une tour d'une huitaine d'étages se dresse derrière. L'explication du rapport est juste : refait avec le code du moteur (`shapeOf`), le calcul donne un sol qui monte de 16 à
  55,9 m sous les sept bâtiments, des murs de 18,6 à 58,5 m contre 45,2 à 73,7 avant, des toits plus bas de 9 à 36,7 m, et six voisins dans le même cas. Aucune hauteur écrite
  dans le carreau n'y ferait rien. **À trancher par l'agent principal** : c'est le plus beau lieu de la route, et ce mur s'y voit.
- **Les sources** sont dites : clé, avant, après, mesure, méthode, date, « choix de l'agent ». Le sort de `lieux.json`, gardé tel quel, est expliqué, avec ce que le jeu peut
  y perdre.
- **Les points mineurs** 1, 2, 3 et 6 et le prieuré de Ganagobie sont repris dans le rapport ou la feuille de route, sans erreur trouvée.
- **Rien d'autre n'est abîmé.** Seuls ont changé le carreau, son empreinte dans `carreaux.json`, la feuille de route, les sources, le rapport, l'image et ce fichier. Par
  rapport à `dev`, la route n'apporte que des ajouts, tous permis. `node outils/check.mjs`, relancé après la fusion de `dev`, est vert.

Pas vérifié : le budget n'a pas été remesuré sur toute la route (des murs plus bas n'ajoutent pas de triangles : 239 558 au km 26,3, contre 239 621 avant), et aucune capture
n'a été reprise depuis la dernière fusion de `dev`.

**Approuvée.**
