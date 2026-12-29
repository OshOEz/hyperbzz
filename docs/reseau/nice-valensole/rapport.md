# Rapport de `nice-valensole`

**La route est prête, et tient le budget partout.** Tracé, ligne, 507 carreaux, 93 carrés lointains, neuf villages et documents sont faits. `make.py trace` ne
reproche rien. Le point à regarder : du km 122,7 au km 128,9, au plus beau du Grand Canyon, l'abeille vole haut au-dessus de l'eau (voir « Le profil du vol »).

L'idée : quitter l'azur de la mer pour retrouver celui du Verdon, par trois torrents, un col et le fond du Grand Canyon.

## Les mesures du contrôle (`make.py trace`)

| Mesure | Valeur | Limite |
|---|---|---|
| Longueur | 163,1 km, 1,55 fois le vol d'oiseau | 1,15 à 1,6 |
| Plus long passage tout droit | 1 950 m | 2 000 m |
| Part qui suit un fil | 62 % | 60 % au moins |
| Traversées de ville | aucune déclarée | 20 % |
| Lieux remarquables | 79, en 71 endroits : un tous les 2,3 km | un tous les 15 km |
| Plus long passage sans lieu | 10,3 km | 30 km |
| Plus fort virage du tracé | 27,9 degrés | 30 degrés |

Les fils : le Verdon 25 %, le Loup 9 %, le Rieu Tort et le Colostre 6 % chacun, la Siagne 5 %, le ravin de Destourbes et le Maïre 4 % chacun, la Siagne de
Pare et le Jabron 2 % chacun. La côte, longée du km 1,3 au km 11,7, n'est pas comptée : l'IGN la donne en morceaux sans nom. Nice et Grasse ne sont pas
déclarées comme villes : ces kilomètres comptent donc contre la part des fils, et la limite tient quand même.

La route couvre trois tronçons de `reseau.json` :

| Tronçon | De | À | Longueur | Inscrite aujourd'hui |
|---|---|---|---|---|
| Nice → Grasse | km 0 | km 41 | 41 km | 29,6 |
| Grasse → Castellane | km 41 | km 94,4 | 53,4 km | 41 |
| Castellane → Valensole | km 94,4 | km 163,1 | 68,7 km | 44,4 |

## Les nœuds

La règle : moins de 30° entre le cap d'arrivée d'une route et celui dont repart la suivante, 60° au plus, caps mesurés sur 100 m.

- **`nice`** : la route en part au cap 73° (est-nord-est), vers la vieille ville. Aucune route n'y arrive aujourd'hui. La Corse (Bastia → Nice) devra y
  arriver entre les caps 43° et 103°, donc par l'ouest ou le sud-ouest, alors qu'elle vient du sud-est : c'est à prévoir dans son dessin.
- **`valensole`** : elle y arrive au cap **292°** (ouest-nord-ouest). Rien n'en repart : pas d'écart à mesurer, donc ni défaut important, ni mineur.
  `raccords.py` ne rend aucune ligne pour cette route.

Les autres arrivées à Valensole, sur les 100 derniers mètres : `sisteron-valensole` au cap 314°, `toulon-valensole` au cap 340°, `lyon-valensole` au cap 100°.
Celle de Nice est à 21° de celle de Sisteron et à 48° de celle de Toulon. `lyon-valensole` arrive presque en face d'elle : 167° d'écart. Une scène d'arrivée
commune ne peut donc pas être composée pour un seul cap ; ce n'est pas propre à cette route.

## Le profil du vol

Regardé sur `controle.jpg` et relu point par point. Le vol va de 15 à 1 249 m, 4 770 m de montée en tout. Sa hauteur médiane au-dessus de ce qui dépasse
(sol, arbres, toits) est de 15 m ; jamais moins de 5 m, aux arrondis de l'image près.

- **Aucun pic étroit** dû à une grue ou à un câble, **aucun toit traversé** (contrôle refait avec la forme des toits du moteur : 0).
- **Aucune marche** : la pente du vol ne dépasse jamais 15 m pour 100 m, la limite de la fabrique.
- **Les grandes plongées et montées** passent loin du décor, là où le sol change plus vite que cette pente :

| Km | Lieu | Hauteur la plus grande au-dessus du décor |
|---|---|---|
| 28,7 à 32,8 | La montée à Gourdon | 277 m |
| 34,4 à 35,2 | Le vallon après Gourdon | 204 m |
| 36,5 à 38,1 | Vers Magagnosc | 179 m |
| 40,6 à 43,5 | Le vieux Grasse et sa sortie | 141 m |
| 52,5 à 54,2 | La plongée dans la Siagne | 246 m |
| 65,2 à 66,5 | Avant le col de Valferrière | 139 m |
| 83,8 à 86,7 | Le Jabron, entre deux cols | 147 m |
| 122,7 à 128,9 | **Le Grand Canyon** | 190 m |

- **Le Grand Canyon, km 122,7 à 128,9** : le tracé reste à 40 m au plus de l'axe de l'eau et entre les parois. Mais le canyon y est si étroit que la bande de
  20 m touche des éperons, hauts de 30 à 160 m au-dessus de leurs voisins. L'abeille, qui doit les franchir sans dépasser 15 % de pente, vole alors le plus
  souvent de 100 à 260 m au-dessus de la rivière, encore 40 à 280 m sous le plus haut des deux bords pris à 400 m de la ligne. L'image du km 127 montre que la vue est belle : le canyon entier, l'eau en
  bas. Mais on n'y est plus « au fil de l'eau ». Ce n'est pas une faute du contrôle ; la route n'a pas été redessinée.

## Ce qui est fabriqué

| | |
|---|---|
| Ligne | 1 633 points ; 317 communes, 164 reliefs, 175 bâtiments, 50 eaux |
| Emplacements d'objets | 547 (124 berges, 59 toits, 364 arbres), au moins 101 demandés |
| Carreaux | 507 : 492 faits, 15 partagés, autour de Valensole, avec les autres routes qui y finissent |
| Carrés lointains | 93 : 40 faits, 53 partagés |
| Poids ajouté | 51,4 Mo (50,9 de carreaux, 0,5 de lointain), soit **0,31 Mo par km** |
| Carreau le plus lourd | `1035_6293`, au Cros-de-Cagnes : 266 Ko |
| Durées | ligne : environ 5 min au dernier essai. Carreaux : pas de durée sûre, la fabrication a été coupée plusieurs fois par des erreurs 400 passagères de l'IGN, puis relancée |

- **Le plus grand écart sans emplacement d'objet est de 6,7 km, à partir du km 57**, dans les gorges de la Siagne et le vallon de la Siagne de Pare : ni toit ni
  berge retenue, et les arbres d'un bois ne sont pas listés un par un.
- **LiDAR HD comblé par le MNS corrélé** en sept endroits courts, du km 28,4 au km 48,5 et du km 111,3 au km 120,4 : le détail est dans `sources.md`.
- **23 carreaux portent la mer.**
- **Deux points du relief corrigés à la main**, dans `1002_6291` (0,4 m) et `1034_6292` (0,8 m), pour que deux bords se joignent : voir `sources.md`.

## Le budget du moteur

Mesuré par `budget-ligne.mjs` au pas de 100 m : 1 632 lieux sur cinq tailles d'écran, puis 394 lieux pendant qu'un niveau de détail en remplace un autre.

| Pire vue | Valeur | Limite | Où |
|---|---|---|---|
| Triangles | 422 306 | 450 000 | km 22,9, carreau `1027_6296`, ordinateur 1280 × 800 : les bois des gorges basses du Loup |
| Appels de dessin | 139 | 150 | km 92,1, carreau `984_6310`, ordinateur 1280 × 800 et téléphone couché 844 × 390 : l'arrivée sur le Verdon |

**Aucune vue au-dessus.** Sur téléphone debout : 373 049 triangles et 123 appels au plus.

## Les gares

**Neuf villages et le bout de la route.** `node outils/villages.mjs nice-valensole --controle` : « every check holds », sans aucune note. Les noms, les places
et les raisons sont dans `feuille-de-route.md`.

| Km | Nom | Commune | Sorte |
|---|---|---|---|
| 0 | Galets-de-Miel | Nice | `clearing` |
| 20 | Nectar-du-Loup | Roquefort-les-Pins | `stilts` |
| 40,1 | Essence-de-Pollen | Grasse | `roofs` |
| 56,2 | Foux-de-Propolis | Saint-Cézaire-sur-Siagne | `canopy` |
| 73,7 | Haute-Plaine-au-Miel | Séranon | `ledge` |
| 94 | Roc-aux-Essaims | Castellane | `canopy` |
| 113,2 | Canyon-au-Nectar | Rougon | `air` |
| 132,9 | Turquoise-au-Miel | Aiguines | `barge` |
| 147,9 | Colostre-en-Cire | Roumoules | `clearing` |

- **Répartition** : en bas 44 %, entre deux 44 %, en l'air 11 %, sept sortes différentes, aucune plus de deux fois. Tout est dans la fourchette, et aucune
  phrase « Écart » n'est nécessaire. Le réseau avec cette ligne : 44, 42 et 14 %.
- **Un seul écart avec la proposition de l'outil** : les toits à Grasse, au lieu de la corniche. La raison est dans la feuille de route.
- **Ce qui n'a pas tenu** : une gare à Séranon au km 72,2, près de Notre-Dame de Gratemoine, donnait une troisième clairière ; elle est passée au km 73,7, sur
  la corniche. Au km 73,64, un test du dépôt refusait la vue tournée de 60°, dans un arbre, alors que `--controle` était vert : 60 m plus loin, elle passe. Celle de Castellane a été déplacée du km 93,98 au km 94,04 : une maison y tombait au ras de la route. Moustiers n'a pas de gare, à 6 km du
  lac ; Gourdon non plus, trop près de Grasse.
- **Les neuf vues de dessus ont été regardées** : aucun plancher mal posé. Les trois gares les moins fournies sont Nectar-du-Loup (la place de 4 maisons),
  Essence-de-Pollen (5, avec une passerelle de 30 m) et Canyon-au-Nectar (3).
- **Voisins** : aucune route n'arrive à Nice, aucune ne part de Valensole ; la règle « jamais deux fois de suite » n'a donc pas de voisin à regarder. Les noms ont
  été comparés à ceux de toutes les routes du réseau, y compris celles qui ne sont pas encore dans `dev`, le 2026-12-29. Qu'aucun lieu réel ne porte ces noms n'a
  pas été cherché.
- **Aucune sorte neuve proposée.**

## Ce qui se voit dans le jeu

Vingt et une images prises, toutes regardées ; six sont ici. Aucun trou dans le relief, aucun bâtiment flottant, aucune erreur de console.

| Image | Ce qu'on voit |
|---|---|
| `km-002.jpg` (km 1,6) | La baie des Anges : la mer, la plage et le front de mer jusqu'à l'aéroport |
| `km-023.jpg` (km 22,9) | L'endroit le plus lourd : les bois des gorges basses du Loup |
| `km-032.jpg` (km 32) | L'arrivée sur Gourdon, au bout de son éperon |
| `km-127.jpg` (km 127,1) | Le Grand Canyon vu d'en haut, le Verdon au fond |
| `km-133.jpg` (km 132,7) | La sortie du canyon sur le lac de Sainte-Croix |
| `km-139.jpg` (km 138,9) | Moustiers au pied de sa falaise |

Les autres : la colline du Château (km 0,6), le pont du Var (km 8,5), le Haut-de-Cagnes (km 13,3), Grasse (km 41), la Siagne (km 56,2), la cascade de Clars (km
65,7), Séranon (km 72), Castellane (km 93,9), Saint-Jean (km 101,3), le couloir Samson (km 112,1), les Baumes Fères (km 116,9), le canyon (km 124,6), le Colostre
(km 147,8), Riez (km 153,5), l'arrivée (km 162).

Les défauts, tous hors de ce qu'une route a le droit de modifier :

1. **Des arbres sur le pont et dans l'eau du Var** (km 8,5) : ils sont plantés en rangs sur le tablier du pont Napoléon III. C'est le défaut le plus visible. Sur
   toute la route, 1 805 arbres isolés sur 311 245 (0,6 %) sont dans l'eau, dont 200 au Var et 82 au Verdon, carreau `976_6305`.
2. **Des façades trop hautes à Moustiers et à Grasse** : l'IGN compte la hauteur depuis le bas de la pente. Vingt-deux bâtiments sur 200 à Moustiers et 54 sur 1 234
   à Grasse dépassent de plus de 5 m ce que le relevé des arbres et des toits mesure au plus haut (11 m au pire à Moustiers). Moustiers y perd son air de village.
3. **Une plage en herbe** à Nice, sans galets : aucun carreau ne dit où sont les plages.
4. **Des falaises vertes** : la roche du Verdon et de Moustiers est couverte d'herbe, avec quelques traînées brunes.
5. **Un trait blanc en pointillé au milieu du Verdon** (km 101,3 et 116,9), l'eau qui grimpe au pied du Roc (km 93,9), et l'eau vue par morceaux au fond du canyon
   (km 127,1).
6. **De faux arbres géants** : 60 arbres de 40 à 59 m, dont 38 du km 110 au km 130. Le relevé prend sans doute des parois en surplomb pour des cimes. Aucun n'a été enlevé.
7. **Un bâtiment de 28 m au km 7,5**, à 67 m de la ligne, là où le LiDAR HD ne voit rien : sans doute plus récent que le relevé.

## Choix de l'agent

- Tout le tracé, et l'idée des deux azurs : la baie des Anges longée jusqu'au Cros-de-Cagnes, le détour par Gourdon, la Siagne plutôt que la route des crêtes, le
  Grand Canyon pris par le fond, le Maïre et Moustiers plutôt que la rive sud du lac.
- Le tour de la colline du Château au départ, qui fait repasser à 200 m du point de départ.
- Nice et Grasse non déclarées comme villes.
- Les gares, leurs sortes et leurs noms, sauf les deux nœuds.
- Ni un arbre, ni un bâtiment, ni un carreau enlevé pour cacher les défauts.

Aucune droite n'a eu besoin d'une ligne dans `ALLOWED`.

## Doutes

- **La hauteur du vol dans le Grand Canyon**, du km 122,7 au km 128,9. Pour redescendre près de l'eau, il faudrait déplacer le tracé de 10 à 30 m, éperon par
  éperon, puis refaire la ligne et les carreaux. À l'agent principal de dire si le gain le vaut.
- La longueur, 1,55, est près de la limite de 1,6, et la part des fils, 62 %, près de celle de 60 %.
- À Moustiers, l'abeille tourne de 113 degrés d'un point de la ligne au suivant, 100 m plus loin (km 139,3), puis de 73 degrés à Gourdon (km 32,2). Aucun virage
  du tracé ne dépasse pour autant 30 degrés, et les gares sont loin de là.
- 6,7 km sans emplacement d'objet dans les gorges de la Siagne.

## Ce qui n'est pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone. Entre les images, seuls les chiffres ont été contrôlés.
- Le dernier kilomètre n'a pas été vu ; les villages n'ont été vus que sur les vues de dessus, pas dans le jeu.
- Sur les images, le panneau de mesure cache le bas gauche ; les lieux remarquables n'y ont pas été reconnus un par un.
- Les images sont de jour, prises sur une machine chargée : leurs temps d'image ne disent rien d'un téléphone.
- Aucune photo aérienne n'a été comparée au jeu. Les arbres inconnus n'ont pas été cherchés dans 13 carreaux, faute de fichier brut.

## À reporter dans les fichiers communs

- `referentiel/SOURCES.md` : le paragraphe `nice-valensole/`, depuis `referentiel/lignes/nice-valensole/sources.md` ; les totaux de `carreaux/` et `lointain/`
  (+ 492 et + 40, moins ce que les routes voisines auront déjà apporté) ; et la ligne des gares : « `nice-valensole/villages.json` et `sites.json` : villages
  inventés pour Hyperbzz ; places calculées depuis les carreaux par `outils/villages.mjs` ».
- `referentiel/reseau.json` (non touché) : Nice → Grasse, 41 km ; Grasse → Castellane, 53,4 km ; Castellane → Valensole, 68,7 km ; les trois passent
  de `todo` à `reviewed` une fois la route relue.
- `docs/passation.md` : l'état de la route, et les arbres du pont du Var, à joindre au filtre des arbres sur les ponts.
- Les traductions : les noms des lieux et des villages, si le jeu les affiche.
