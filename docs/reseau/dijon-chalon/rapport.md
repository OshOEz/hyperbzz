# Rapport de `dijon-chalon`

La route est faite : ligne, 322 carreaux, 75 carrés lointains, cinq villages d'abeilles, documents. `make.py trace` ne reproche rien, aucune vue ne dépasse
le budget du moteur, et elle arrive à Chalon à 18 degrés du cap dont repart `chalon-lyon`. Aucune faute de tracé n'a été vue.

À savoir d'abord : **les 25 derniers kilomètres sont tous sur la Saône**, au ras de l'eau, avec un ruban clair en éclats au milieu du fleuve (voir
« Ce qui se voit dans le jeu »).

L'idée : le vin, puis l'eau. La Côte de Dijon à Beaune, puis la Bouzaise, la Dheune et la Saône.

## Les mesures du contrôle (`make.py trace`)

| Mesure | Valeur | Limite |
|---|---|---|
| Longueur | 98,0 km, 1,59 fois le vol d'oiseau | 1,15 à 1,6 |
| Plus long passage tout droit | 1 650 m | 2 000 m |
| Part qui suit un fil | 61 % hors des villes, 56 % avec elles | 60 % au moins |
| Traversées de ville | 12,8 km, soit 13,1 % : Dijon, Chenôve et Marsannay (km 0 à 8,5), Nuits-Saint-Georges (26,8 à 27,4), Beaune (43,4 à 46,1), Chalon (97 à 98) | 20 % |
| Lieux remarquables | 42, en 37 endroits : un tous les 2,6 km | un tous les 15 km |
| Plus long passage sans lieu | 16,0 km, du monument Boucicaut au pont de Bourgogne, sur la Saône | 30 km |

Deux mesures passent de peu : la longueur (1,59 pour 1,6) et les fils (61 % pour 60 %). L'IGN n'a pas de ligne pour un coteau, donc les trente
kilomètres de la Côte ne comptent pas.

Les fils : la Saône 32 %, la Bouzaise 18 %, la Vouge 3 %, la Dheune 3 % de la longueur totale. Les kilomètres de chaque tronçon sont dans
`referentiel/lignes/dijon-chalon/feuille-de-route.md`. Dans `reseau.json`, la route couvre un seul tronçon, Dijon → Chalon : du km 0 au km 98,0.

**Les caps aux nœuds** (`raccords.py` ; entre le nœud et le point à 100 m ; 30 degrés au plus, 60 en limite dure) :

| Nœud | On arrive par | On repart par | Virage |
|---|---|---|---|
| `dijon` | `nancy-dijon`, cap 244 | cette route, cap 235 | **10 degrés** |
| `chalon` | cette route, cap 251 | `chalon-lyon`, cap 232 | **18 degrés** |

Les deux routes voisines ne sont pas encore dans `dev` : leurs caps sont ceux de leur tracé du 2026-12-29.

**Les virages.** Sur la ligne, le cap tourne de 37 degrés en 100 m au km 62,4, dans les boucles de la Dheune, et de 36 au km 55,2, sur la Bouzaise ; ailleurs, de 33 au plus.

## Le profil du vol

Regardé sur `controle.jpg`, puis relu contre le sol, les arbres et les toits des carreaux. Le vol va de 178 à 420 m, avec 939 m de montée en tout.

- **Trois hauteurs, et c'est le relief** : le parc Noisot (387 m au km 11,5), le bois au-dessus de Gevrey (420 m au km 15), le coteau de Chambolle (335 m au km 19,4).
  Aucun pic de grue ou d'antenne.
- **Aucune marche** : la pente ne dépasse jamais 15 m pour 100 m, la limite de la fabrique. Elle l'atteint en montant et en descendant ces trois hauteurs.
- **Une plongée** : de 335 à 258 m entre les km 19,5 et 20,3, au-dessus du Clos de Vougeot. La plaine s'ouvre d'un coup.
- **Au ras de l'eau** : du km 75,5 à la fin, elle reste à 5 ou 6 m de la Saône, sauf au-dessus des ponts.
- **Aucun toit traversé.** Une cime est traversée au km 40,2, à Chorey : un arbre à 1,5 m à gauche monte 2,7 m plus haut que le vol, sur 18 m.

## Ce qui est fabriqué

| | |
|---|---|
| Ligne | 981 points ; 130 passages de commune, 98 reliefs, 168 bâtiments, 24 eaux |
| Emplacements d'objets | 271 (80 berges, 57 toits, 134 arbres), au moins 101 demandés |
| Carreaux | 322, tous faits ; **aucun partagé** avec `dev` |
| Carrés lointains | 75, dont 72 faits et **3 partagés** avec `roanne-lyon` |
| Poids ajouté | 21,8 Mo (21,0 de carreaux, 0,8 de lointain), soit **0,22 Mo par km** |
| Carreau le plus lourd | `854_6693`, à Dijon : 209 Ko |

- **LiDAR HD partout** : aucun carreau comblé par le MNS corrélé, aucun arbre inconnu, aucun trou du relief.
- **Carreaux faits aussi par des routes voisines**, pas encore dans `dev` : 96 avec `besancon-chalon`, 8 avec `chalon-lyon`, 8 avec `nancy-dijon`. Comparés, tous identiques.
- **Le plus grand écart sans emplacement d'objet est de 6 665 m, à partir du km 78,7**, sur la Saône : seize minutes de vol à 25 km/h.
- Durée : la ligne a pris moins de deux minutes au dernier passage. Les carreaux ont demandé trois essais ; leur durée totale n'a pas été relevée.

**Refait après avoir repris `dev`** : le moteur et la fabrique écartent maintenant les arbres qui sont dans l'eau, sur un pont ou au-dessus de 42 m. Les emplacements (283
avant, 271 après), le budget, les places des villages et les images d'ici sont ceux de cette règle.

## Le budget du moteur

Mesuré par `budget-ligne.mjs` au pas de 100 m : 980 lieux, sur cinq tailles d'écran, puis 237 lieux pendant qu'un niveau de détail en remplace un autre.
**0 vue au-dessus** de 450 000 triangles ou de 150 appels.

| Pire vue | Valeur | Où |
|---|---|---|
| Triangles | 337 539 | km 0,5, carreau `853_6693`, ordinateur et téléphone couché : le vieux Dijon |
| Appels de dessin | 127 | km 44,4, carreau `839_6659`, ordinateur et téléphone couché : la ville close de Beaune |

## Ce qui se voit dans le jeu

Quatorze endroits pris au moteur et tous regardés ; huit l'ont été avec le moteur d'aujourd'hui, dont les six d'ici. Aucun trou dans le relief, aucun bâtiment flottant,
aucune erreur de console.

| Image | Ce qu'on voit |
|---|---|
| `km-001.jpg` (km 0,5) | L'endroit le plus lourd en triangles : les toits du vieux Dijon |
| `km-020.jpg` (km 19,6) | Le bord du coteau : les vignes de Vougeot et la plaine d'un coup |
| `km-044.jpg` (km 44,4) | Les toits de Beaune, à la hauteur des Hospices ; le plus d'appels de dessin |
| `km-056.jpg` (km 56,1) | La Bouzaise au moulin Cailletet, entre les prés et les labours |
| `km-073.jpg` (km 73,4) | La Saône à Verdun, 200 m après le confluent du Doubs |
| `km-097.jpg` (km 96,9) | L'entrée de Chalon par le fleuve |

Les défauts, tous hors de ce qu'une route a le droit de modifier :

1. **Un ruban clair, en éclats, au milieu de la Saône** (vu aux km 68,8, 73,4, 80,9 et 96,9). D'autres routes signalent le même. Il pèse plus ici : le fleuve est suivi sur 30 km.
2. **Les Hospices de Beaune ressemblent à tous les immeubles** : toit de tuiles unies et rangées de fenêtres. Leurs tuiles vernissées ne se voient pas. De même pour les
   châteaux et les cathédrales.
3. **Les vignes sont une étendue verte** vue de haut, sans rangs, et le bord des parcelles et des chemins est en dents de scie (`km-020.jpg`). La Côte y perd son dessin.
4. **De faux arbres au km 3,5**, à Larrey : neuf « arbres » de 41 à 51,5 m, à côté de quatre cheminées. L'abeille en traversait un. Le filtre les cache presque tous ; il en
   reste un de 41 m, à 22 m de la ligne.
5. **Des arbres au bord de l'eau** : 3 336 arbres isolés sur 168 187 (2 %) sont dans une surface d'eau de la BD TOPO. Le filtre écarte 1 564 arbres en tout ; il garde exprès
   ceux qui sont tout près de la rive. Aucun ne se voit en pleine eau sur les images refaites.

## Ce qui se lit dans le tableau de vol

**Le nom de la commune clignote là où la rivière est la limite** : 16 changements entre les km 52,6 et 53,7, 20 entre les km 55 et 57, et 9 entre les km 96,4 et 97,1.
C'est exact, mais gênant. `perpignan-narbonne` a le même défaut.

## Les gares

Cinq villages d'abeilles et l'arrivée à Chalon, dans `villages.json` ; leurs places, calculées, dans `sites.json`. Le tableau est dans la feuille de route.
`node outils/villages.mjs dijon-chalon --controle` : « 5 villages, every check holds ».

- **Répartition** : deux villages en bas (40 %), deux entre deux (40 %), un en l'air (20 %) ; cinq sortes différentes, chacune une fois. Les sortes sont celles que l'outil
  propose, sans écart. Avec cette ligne, le réseau de cet arbre est à 45 %, 41 % et 13 %.
- **Écarts** : 19,8 ; 24,5 ; 21,3 ; 15,4 ; 17 km. Deux sont près d'une limite : la gare de Beaune ne peut avancer que de 460 m, celle de Bragny de 400 m.
- **Pour les routes voisines** : le premier village, à Dijon, est une clairière (`clearing`) ; le dernier de `nancy-dijon`, pas encore posé, ne doit donc pas l'être. Le
  dernier village d'ici, à Verjux, est une barge (`barge`), et `chalon-lyon` commence sur pilotis (`stilts`) : pas deux fois la même.
- **Ce qui n'a pas tenu** : à la première gare, le bord des carreaux est à 835 m au lieu de 900. L'outil le note sans refuser, et les carreaux de `nancy-dijon` devraient combler
  cela (non vérifié).
- **Pas de gare au confluent du Doubs** (km 73,2) : `besancon-chalon` y a déjà un village, à Verdun-Ciel. Le nôtre est 7 km plus loin, à Verjux.
- **Les cinq vues de dessus ont été regardées**, et chaque plancher comparé aux cimes et aux toits : tout est au-dessus, de 0,15 m au moins. À Bragny, la
  passerelle fait 26 m, et des arbres limitent la vue de l'auberge (`turn`, de -110 à 80 degrés).
- **Sorte neuve proposée** : aucune.

## Choix de l'agent

- Tout le tracé ; Cîteaux, le lac Kir et Savigny-lès-Beaune laissés de côté, pour rester sous 1,6 fois le vol d'oiseau.
- Les cinq gares, leurs sortes et les noms de Chambolle, Beaune, Bragny et Verjux.
- Ni un arbre, ni un bâtiment, ni un carreau corrigé à la main.

Aucune droite n'a eu besoin d'une ligne dans `ALLOWED`.

## Doutes

- **La Saône du km 75,5 à la fin** : près d'une heure de vol à 5 m de l'eau, un seul lieu entre Verjux et Chalon, et peu d'emplacements d'objets. Calme ou monotone, à juger en volant.
- **`besancon-chalon` descend la même Saône** depuis Verdun. Deux routes arrivent donc à Chalon par les mêmes 24,2 km, à moins de 150 m l'une de l'autre, du km 73 au km 98. L'agent
  principal garde les deux tracés (choix de l'agent, 2026-12-29) : le Doubs et la Dheune mènent là, et rien ne l'interdit ; à revoir si OshOEz le veut.
- **La cime du km 40,2** : trop petite pour redessiner la route.

## Ce qui n'est pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone. Entre les images, seuls les chiffres ont été contrôlés.
- Le dernier kilomètre, la cathédrale et le pont Saint-Laurent n'ont pas été vus : la page de mesure ne part pas plus près du bout que le km 96,9.
- Les villages n'ont pas été vus dans le jeu, ni ce qu'on y voit des Hospices ou du château.
- L'absence d'un lieu réel qui porterait le nom d'un village n'a pas été cherchée.
- Les cheminées du km 3,5 sont dans la BD TOPO ; que les faux arbres soient leur fumée est une supposition.
- Les images sont de jour, sur une machine chargée : leurs temps d'image ne disent rien. Aucune photo aérienne n'a été comparée au jeu.

## À reporter dans les fichiers communs

- `referentiel/SOURCES.md` : le paragraphe `dijon-chalon/`, depuis `referentiel/lignes/dijon-chalon/sources.md` ; les totaux de `carreaux/` (+ 322) et de `lointain/`
  (+ 72), moins ce que les routes voisines auront déjà apporté.
- `referentiel/SOURCES.md`, pour `villages.json` et `sites.json` : « villages inventés pour Hyperbzz ; places calculées depuis les carreaux par `outils/villages.mjs` ».
- `referentiel/reseau.json` : Dijon → Chalon-sur-Saône, à passer à l'état fait ; 98,0 km.
- `docs/passation.md` : l'état de la route.
- Les traductions : les noms des lieux, si le jeu les affiche.
