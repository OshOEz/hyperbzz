# Rapport de `roanne-lyon`

La route est faite : ligne, 330 carreaux, 78 carrés lointains, documents. `make.py trace` ne reproche rien et aucune vue ne dépasse le budget du moteur.
Deux points à juger : **la ligne tourne de 45° au nœud de Lyon**, et **l'aqueduc romain, la moitié de l'idée de l'arrivée, ne se voit pas dans le jeu**.

L'idée : changer de mer. On remonte la Loire par ses gorges, on passe la montagne, puis on descend avec la Turdine et l'on entre dans Lyon par le chemin
de l'eau romaine, de Beaunant à Fourvière.

## Les mesures du contrôle (`make.py trace`)

| Mesure | Valeur | Limite |
|---|---|---|
| Longueur | 102,9 km, 1,57 fois le vol d'oiseau | 1,15 à 1,6 |
| Plus long passage tout droit | 1 750 m | 2 000 m |
| Part qui suit un fil | 77 % | 60 % au moins |
| Traversées de ville | 3,6 km, soit 3,5 % : Lyon, km 99 à 102,6 | 20 % |
| Lieux remarquables | 41, en 37 endroits : un tous les 2,8 km | un tous les 15 km |
| Plus long passage sans lieu | 10,5 km | 30 km |

La longueur est près de sa limite. Les fils : la Loire 31 %, la Turdine 25 %, le ruisseau de Charbonnières 12 %, le ruisseau de Bernand 6 %.

La route couvre un seul tronçon de `reseau.json`, Roanne → Lyon : du km 0 au km 102,9. Tarare n'y est pas une étape, elle n'est donc pas un point nommé de
`trace.json`. Elle coupe la route ainsi : **Roanne → Tarare, km 0 à 57,9 ; Tarare → Lyon, km 57,9 à 102,9** (45 km).

**Les virages.** Après le dessin, les coudes de plus de 30° ont été adoucis par programme : il y en avait 21, le pire de 66° ; le plus fort tourne
maintenant de 27°, et la ligne a perdu 0,1 km. Elle n'a pas bougé de plus de 12 m. Un coude léger, de 34 m au plus, a ensuite été ajouté du km 87,2 au
km 88,7, devant le parc de la Bressonnière, pour casser une droite de 2 200 m (le message du commit la dit « de Lentilly »). Deux coudes qui se suivent
s'additionnent : sur 100 m de vol, le plus fort est de 53°, au km 94,9, devant le Plat de l'Air. Les kilomètres de la feuille de route sont à jour.

**Le nœud de Lyon** (`raccords.py`, caps à 100 m) : cette route arrive au cap 125°, `lyon-valensole` repart au cap 170°. **45° : au-dessus des 30° visés, sous
la limite de 60°. Défaut mineur.** Au même point, le vol finit à 208 m et l'autre ligne commence à 199 m : 9 m d'écart. À Roanne, aucune route n'arrive encore.

## Le profil du vol

Regardé sur `controle.jpg`, puis relu tous les 100 m. Le vol va de 208 à 838 m, avec 1 640 m de montée en tout. Sa pente ne dépasse jamais 15 m pour 100 m,
la limite de la fabrique. La hauteur médiane au-dessus du sol est de 29 m.

- **Un pic pour rien, au km 12**, sur le lac de Villerest : le vol monte de 34 m, du km 11,6 au km 12,5. Le LiDAR HD est vide là, et le MNS corrélé qui le
  remplace voit une surface à 36 m au-dessus de l'eau. L'image prise au km 12,1 montre qu'on reste devant une belle vue du lac.
- **Une marche au km 6,4** : le barrage de Villerest. Le lac est 42 m au-dessus de la Loire d'aval. Elle est vraie.
- **Une petite bosse au km 26,7**, 15 m au-dessus du vol du lac. Sa cause n'est pas cherchée.
- **La montagne, km 47,3 à 51,1** : montée puis descente à la pente limite, de 662 à 838 m, puis à 621 m. Le terrain est plus raide que le vol : on passe à 84 m
  du sol au km 47,8 et à 88 m au km 50,5, sur un kilomètre chaque fois. Le vol franchit la ligne de partage des eaux (km 48,7) à 837 m, son plus haut.
- **La plongée sur la Saône, km 102,1 à 102,9** : de 314 à 208 m, à la pente limite. À Fourvière on est à **119 m du sol** au km 102,3, et la cathédrale se voit de haut.

Aucune grue ni antenne reconnue.

## Ce qui est fabriqué

| | |
|---|---|
| Ligne | 1 031 points ; 153 communes, 103 reliefs, 146 bâtiments, 19 eaux |
| Emplacements d'objets | 363 (53 berges, 43 toits, 267 arbres), au moins 101 demandés |
| Carreaux | 330 : 318 faits, 12 partagés avec `lyon-valensole` |
| Carrés lointains | 78 : 35 faits, 43 partagés avec `lyon-valensole` |
| Poids ajouté | 25,5 Mo (25,1 de carreaux, 0,4 de lointain), soit **0,25 Mo par km** |
| Carreau le plus lourd | `842_6520`, à Lyon : 244 Ko |
| Durées | ligne : 1 min 20 au dernier passage ; carreaux : 7 min au troisième essai, qui n'en avait plus que 21 à faire. La durée totale n'a pas été gardée |

- **LiDAR HD vide** sur trois carreaux du lac de Villerest, comblé par le MNS corrélé : km 12,1 à 13 et 18,8 à 19,9. Aucun trou du relief, aucun arbre inconnu
  annoncé. Les 12 carreaux de `dev` n'ont pas été regardés, faute de fichier brut.
- **Le plus grand écart sans emplacement d'objet est de 3 224 m, à partir du km 9,5**. Le second, de 2 171 m, commence au km 6,5. Les deux sont sur le lac : la ligne
  suit son milieu, trop loin des arbres et des berges. Elle n'a pas été déplacée pour cela.

## Le budget du moteur

Mesuré par `budget-ligne.mjs` au pas de 100 m : 1 030 lieux, sur cinq tailles d'écran, puis 248 lieux pendant qu'un niveau de détail en remplace un autre.
**0 vue au-dessus** de 450 000 triangles ou de 150 appels.

| Pire vue | Valeur | Où |
|---|---|---|
| Triangles | 376 742 | km 98,7, carreau `840_6516`, ordinateur et téléphone couché : Sainte-Foy-lès-Lyon |
| Appels de dessin | 129 | km 50,7, carreau `804_6533`, ordinateur : la descente vers la Turdine |

## Ce qui se voit dans le jeu

Vingt-deux images prises au moteur, dix-neuf regardées pour ce rapport ; six sont ici. Aucun trou dans le relief, aucun bâtiment flottant, aucune erreur de
console.

| Image | Ce qu'on voit |
|---|---|
| `km-006.jpg` (km 6,3) | Le barrage de Villerest, au bout de la vallée, et le lac derrière |
| `km-025.jpg` (km 24,7) | Le château de la Roche au bord du lac, avec l'eau qui remonte autour de lui |
| `km-053.jpg` (km 53,2) | La haute vallée de la Turdine et la retenue de Joux |
| `km-058.jpg` (km 57,8) | Tarare, serrée dans sa vallée |
| `km-099.jpg` (km 98,7) | L'endroit le plus lourd : les toits de Sainte-Foy-lès-Lyon |
| `km-102.jpg` (km 101,9) | La basilique de Fourvière, dessinée comme un immeuble à fenêtres avec deux tours |

Les défauts, tous hors de ce qu'une route a le droit de modifier :

1. **L'aqueduc romain ne se voit pas** (km 95 et 96,4). Les carreaux ne contiennent que des bâtiments, de l'eau, des champs, des bois, des haies, des routes et des
   arbres ; l'IGN donne ces vestiges comme une zone d'intérêt. Au Plat de l'Air on voit un pré, à Beaunant des immeubles et l'Yzeron.
2. **Des arbres dans l'eau.** 4 480 arbres isolés sur 321 765 (1,4 %) sont dans une surface d'eau de la BD TOPO, dont 4 173 dans une eau permanente. Trois se
   voient en plein milieu de la Loire au km 0,5, à Roanne, là où il y en a le plus (230 dans `782_6547`) ; d'autres au pont de Presle. Deux faux arbres de 37,5 m sont au km 12,
   dans `779_6541`.
3. **L'eau remonte sur les bords et autour du château de la Roche** (km 24,7) : le moteur pose l'eau sur le relief, qui monte à la rive. La même chose, en
   plus fort, au pied du barrage.
4. **Des rubans clairs sur l'eau** de la Loire, du lac et de la retenue de Joux : l'axe du cours d'eau, dessiné à la même hauteur que la surface.
   `gap-sisteron`, `saint-etienne-vienne` et `sisteron-valensole` signalent le même défaut.
5. **Le pont de Presle plonge dans le lac** (km 16,6) : la route est posée sur le relief, son milieu touche l'eau.

## Choix de l'agent

- Tout le tracé, et d'abord le détour par les gorges de la Loire et par le sud-ouest de Lyon, au lieu de la voie directe.
- Le départ vers l'amont : l'aval de la Loire est laissé à `moulins-roanne`.
- L'entrée dans Lyon par la colline et l'aqueduc, pas par la Saône : elle est laissée à `chalon-lyon`.
- Roanne et Tarare ne sont pas déclarées en traversée de ville : un fil les traverse.
- Ni la ligne ni un carreau n'ont été corrigés à la main pour cacher le pic du km 12 ou les défauts ci-dessus.

Aucune droite n'a eu besoin d'une ligne dans `ALLOWED`.

## Doutes

- **Les 45° de Lyon.** Pour descendre sous 30°, il faut finir les cent derniers mètres en allant plus vers le sud, donc arriver à Bellecour par le
  nord-nord-ouest. Cela change la ligne et peut-être un carreau.
- **L'idée de l'eau romaine** repose sur un ouvrage que le jeu ne montre pas. Elle ne tiendra dans le jeu que si l'aqueduc est un jour dessiné.
- **Du km 30,9 au km 37,7, puis du km 43,1 au km 50,6**, aucun fil : un plateau et une montagne. L'IGN n'a pas de ligne pour les crêtes.
- **Le survol de Fourvière à 119 m** : belle vue sur la ville, mais la cathédrale défile loin en dessous. À juger en volant.

## Ce qui n'est pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone. Entre les images, seuls les chiffres ont été contrôlés.
- L'arrivée, de la cathédrale Saint-Jean à la place Bellecour, n'a pas été vue : la dernière image part du km 101,9.
- Le passage d'une ligne à l'autre au nœud de Lyon, avec ses 45° et ses 9 m d'écart.
- L'identité des édifices que l'IGN laisse sans nom ; le nom donné ici vient de la commune ou de l'endroit.
- Les images sont de jour, sans nuit ni pluie, prises sur une machine chargée : leurs temps d'image ne disent rien d'un téléphone.
- Les images et le budget datent d'avant la dernière reprise de `dev`, qui n'a changé du moteur que des panneaux d'interface.
- Aucune photo aérienne n'a été comparée au jeu.

## À reporter dans les fichiers communs

- `referentiel/SOURCES.md` : le paragraphe `roanne-lyon/`, depuis `referentiel/lignes/roanne-lyon/sources.md` ; les totaux de `carreaux/` et `lointain/`
  (+ 318 et + 35, moins ce que les routes voisines auront déjà apporté).
- `referentiel/reseau.json` : Roanne → Lyon, à passer à l'état fait ; 102,9 km tracés pour 69,3 inscrits.
- `docs/passation.md` : l'état de la route, les 45° du nœud de Lyon et l'aqueduc qui ne se voit pas.
- Les traductions : les noms des lieux, si le jeu les affiche.
- `chalon-lyon` arrive au même nœud de Lyon : les carreaux communs aux deux branches seront à comparer.
