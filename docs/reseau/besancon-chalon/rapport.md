# Rapport de `besancon-chalon`

La route est faite : ligne, 511 carreaux, 93 carrés lointains, huit villages, documents. `make.py trace` ne reproche rien, aucune vue ne dépasse le budget du
moteur, aucun toit n'est traversé, et elle arrive à Chalon à 19 degrés du cap dont repart `chalon-lyon`. Aucune faute de tracé n'a été vue.

À savoir d'abord :

- **Une crête à 439 m au km 30**, montée et redescendue à la pente limite : ce n'est ni une grue ni une antenne, c'est le relief (voir « Le profil du vol »).
- **Neuf kilomètres de forêt de Chaux sans aucun emplacement d'objet**, du km 58,6 au km 67,9.
- **Le vol a été relevé de 29 cm à la première gare**, à la main, sur les deux premiers points de la ligne (voir « Les gares »).

L'idée : deux rivières de la même eau, le Doubs et la Loue, qu'on voit se rejoindre, puis se donner à la Saône.

## Les mesures du contrôle (`make.py trace`)

| Mesure | Valeur | Limite |
|---|---|---|
| Longueur | 158,6 km, 1,56 fois le vol d'oiseau | 1,15 à 1,6 |
| Plus long passage tout droit | 2 000 m | 2 000 m |
| Part qui suit un fil | 67 % hors des villes, 68 % avec elles | 60 % au moins |
| Traversées de ville | 8,9 km, soit 5,6 % : Besançon (km 0 à 5,9), Dole (km 71,2 à 73,2), Chalon (km 157,6 à 158,6) | 20 % |
| Lieux remarquables | 56, en 49 endroits : un tous les 3,2 km | un tous les 15 km |
| Plus long passage sans lieu | 15,9 km, du monument Boucicaut au pont de Bourgogne, le long de la Saône | 30 km |

Les fils : le Doubs 42 %, la Saône 16 %, la Loue 7 %, la Clauge 5 %. Deux mesures touchent leur limite : la longueur et la droite. Aucune ligne n'a été ajoutée à `ALLOWED`.

**Les kilomètres du tronçon** : la route couvre un seul tronçon de `reseau.json`, Besançon → Chalon-sur-Saône, du km 0 au km 158,6. Les passages, fil par fil, sont dans la feuille de route.

**Les caps aux nœuds** (`raccords.py` ; entre le nœud et le point à 100 m ; 30 degrés au plus, 60 en limite dure) :

| Nœud | On arrive par | On repart par | Virage |
|---|---|---|---|
| `besancon` | `mulhouse-besancon`, cap 221 | cette route, cap 222 | **1 degré** |
| `chalon` | cette route, cap 251 | `chalon-lyon`, cap 232 | **19 degrés** |

Les deux routes voisines ne sont pas encore dans `dev` : ces caps sont ceux de leurs tracés d'aujourd'hui. Aux deux nœuds, moins de 30 degrés : rien à signaler.

## Le profil du vol

Regardé sur `controle.jpg`, puis relu tous les 20 m sur le relief des carreaux. Le vol va de 178 à 439 m, avec 1 830 m de montée en tout.

- **Trois pics**, et les trois sont le relief. La citadelle de Besançon (391 m au km 2,3) ; le col de Rancenay (305 m au km 9,8) ; **la crête boisée entre Fourg et
  Liesle (439 m au km 30)**, dont le sol monte à 402 m au km 30,2. La carte du relief la montre large de plusieurs centaines de mètres : ce n'est pas un point faux.
- **La crête du km 30 se passe à la pente limite**, 15 m pour 100 m, des deux côtés : on est à 122 m au-dessus du sol juste avant et juste après. Le vol y est le plus beau point de vue de la
  route, et le plus raide. La feuille de route parlait d'un « petit col » : corrigé. Quelques centaines de mètres au nord-est, la crête est plus basse, vers 340 m. Le tracé n'a pas été changé.
- **Après la citadelle, une plongée** : de 391 à 289 m entre les km 2,4 et 3,2, jusqu'à l'eau du Doubs. L'abeille est à 118 m du sol au bord de la falaise. Voulue.
- **Aucune marche** : la pente ne dépasse jamais 15 m pour 100 m.
- **Les 25 derniers kilomètres sont plats** : du km 134 à Chalon, l'abeille suit la Saône à 178 m, 5,5 m au-dessus de l'eau, sauf deux courts passages par la rive. Elle vole à moins de 8 m du sol ou de l'eau sur 28 km en tout.
- **Aucun toit traversé**, d'après les toits que dessine le moteur, mètre par mètre.

- **Cinq passages à plus de 60 m du sol**, 2,6 km en tout, à cause de la pente limitée à 15 % : km 1,4 à 1,8 (76 m), 2,4 à 3,2 (118 m), 9,9 (68 m), 29,1 à 29,9 (122 m), 30,3 à 30,9 (102 m).
- **Neuf virages de 30 degrés ou plus en 100 m** : 46 au km 16,7, 40 aux km 39,9 et 57,5.
- **Laissés de côté** : le sanctuaire du mont Roland, à 4 km du km 71,1, pour un détour de 8 km quand il en reste 4,5 ; l'église Saint-Marcel, à 1,6 km du km 157.

## Ce qui est fabriqué

| | |
|---|---|
| Ligne | 1 587 points ; 165 passages de commune, 159 reliefs, 126 bâtiments, 78 eaux |
| Emplacements d'objets | 500 (269 berges, 22 toits, 209 arbres), après le filtre des faux arbres, au moins 101 demandés |
| Carreaux | 511, tous faits ; aucun n'est dans `dev` |
| Carrés lointains | 93, tous faits ; trois étaient déjà dans `dev` |
| Partagés avec des routes voisines, pas encore dans `dev` | 96 avec `dijon-chalon`, 14 avec `mulhouse-besancon`, 8 avec `chalon-lyon` ; les mêmes à l'octet près |
| Poids ajouté | 29,2 Mo (28,2 de carreaux, 1,0 de lointain), soit **0,18 Mo par km** |
| Carreau le plus lourd | `888_6668`, à Dole : 210 Ko |

- **LiDAR HD partout** : aucun carreau comblé par le MNS corrélé, aucun arbre inconnu, aucun trou du relief.
- **Un point de relief corrigé à la main**, de 10 cm, au bord est du carreau `894_6664`, en forêt de Chaux : l'IGN avait rendu deux altitudes pour ce point, et le test des bords le
  refusait. Le carreau n'est pas dans `dev` ; la correction est dans `sources.md`, et son empreinte est à jour dans `carreaux.json`.
- **L'IGN a refusé des demandes** (429, trop de requêtes) pendant la fabrication ; les carreaux manquants ont été finis ensuite, et tous sont là.

## Le budget du moteur

Mesuré par `budget-ligne.mjs` au pas de 100 m : 1 586 lieux, sur cinq tailles d'écran, puis 397 lieux pendant qu'un niveau de détail en remplace un autre. **0 vue au-dessus** de
450 000 triangles ou de 150 appels.

| Pire vue | Valeur | Où |
|---|---|---|
| Triangles | 381 814 | km 70,8, carreau `889_6669`, ordinateur et téléphone couché : l'arrivée sur Dole |
| Appels de dessin | 138 | km 67,4, carreau `892_6667`, ordinateur et téléphone couché : la lisière de la forêt de Chaux |

La mesure date d'avant les 29 cm ajoutés au départ : ils ne changent rien à ces deux endroits.

## Ce qui se voit dans le jeu

Onze images prises au moteur, toutes regardées ; six sont ici. Aucun trou dans le relief, aucun bâtiment flottant, aucune erreur de console.

| Image | Ce qu'on voit |
|---|---|
| `km-002.jpg` (km 2) | La citadelle de Besançon, au-dessus des derniers toits de la vieille ville |
| `km-015.jpg` (km 15) | Le Doubs au pied de la colline de Thoraise, là où est posé le village en l'air |
| `km-030.jpg` (km 29,8) | La montée sur la crête, au-dessus des bois |
| `km-071.jpg` (km 70,8) | L'endroit le plus lourd : Dole et l'eau, vus de la colline |
| `km-083.jpg` (km 83,2) | Le Doubs juste avant le confluent de la Loue, avec un ruban clair sur l'eau |
| `km-133.jpg` (km 133,3) | Verdun, et le Doubs qui va vers la Saône |

Regardées et gardées de côté : Arc-et-Senans (km 37,9), Chissey (km 44,3), Pierre-de-Bresse (km 109,3), l'étang de la Gruyère (km 120,9), Chalon (km 157,5).

Les défauts, tous hors de ce qu'une route a le droit de modifier :

1. **Des rubans clairs, en éclats, sur les rivières** (vus aux km 83,2, 133,3 et 157,5) : sans doute l'axe du cours d'eau, dessiné à la même hauteur que la surface. D'autres routes
   signalent le même défaut. Il pèse ici sur une centaine de kilomètres de rivière.
2. **Des arbres dans l'eau** : 9 700 arbres isolés sur 223 180 (4,3 %) sont dans une surface d'eau de la BD TOPO, dont 1 708 dans une eau intermittente. Les plus touchés : le
   carreau `861_6648`, en Bresse (319), et `915_6674` (224). On n'en voit que quelques-uns, petits, sur les onze images. Le filtre des arbres dans l'eau, déjà accordé, doit les ôter.
3. **La citadelle ressemble à un immeuble** : toit de tuiles et rangées de fenêtres, comme toute construction.
4. **Une arête sombre à gauche, au loin, au km 29,8** : le bord d'un grand bois, là où les carreaux proches finissent et où le relief lointain commence. Peu visible (cause non vérifiée).

## Ce qui se lit dans le tableau de vol

**Le nom de la commune changera 38 fois entre les km 90 et 103**, et 12 fois entre les km 17 et 20 : la limite des communes suit le Doubs, et la ligne aussi. C'est exact, mais cela clignotera.
`perpignan-narbonne` signale la même chose le long de la Robine. À trancher par l'agent principal.

## Les gares

Huit villages d'abeilles et l'arrivée à Chalon, dans `villages.json` ; leurs places, calculées, dans `sites.json`. Le tableau est dans
`referentiel/lignes/besancon-chalon/feuille-de-route.md`. `node outils/villages.mjs besancon-chalon --controle` : « 8 villages, every check holds ».

- **Répartition** : quatre en bas (50 %), trois entre deux (38 %), un en l'air (13 %) ; six sortes différentes, aucune plus de deux fois. Tout est dans la fourchette. Avec cette ligne, le
  réseau de cet arbre est à 46 %, 41 % et 13 %.
- **Le premier village, à Besançon, est sur pilotis (`stilts`) ; le dernier, à Verdun, est une barge (`barge`).** Les sortes sont celles que l'outil propose, sans écart. Il propose les mêmes quand on
  ajoute `chalon-lyon` à l'arbre, le temps d'un essai : son premier village est sur pilotis, donc pas deux fois la même sorte de suite.
- **Écarts** : de 15,2 à 24,8 km. Le dernier, de Verdun à Chalon, ne laisse que 180 m de jeu vers l'amont.
- **La première gare a demandé de relever le vol.** Il manquait 20 cm aux 5,5 m de vide, au-dessus d'un faux arbre de 8 m que le LiDAR voit sur l'eau, au pont Battant. La gare ne peut pas glisser : les deux
  premiers points de `ligne.json` montent de 29 cm, à la main (253,28 à 253,57 m), comme à Annecy. C'est l'altitude où `mulhouse-besancon` arrive au même nœud : le raccord y gagne. Ni le tracé, ni les
  carreaux, ni le seuil n'ont été touchés.
- **Ce qui n'a pas tenu** : pas de village accroché à une pente (`ledge`) à Dole, où l'outil le proposait au km 71,9. `planchers.mjs` y met des planchers dans les toits ou dans les cimes aux 18 places
  essayées entre les km 71,2 et 72. Le village est sur les toits, au km 71,6.
- **`planchers.mjs`** : les huit villages sont libres, aucune ligne « INSIDE », et la vue au repos est dégagée partout. À Besançon et à Pierre-de-Bresse, le joueur ne peut pas la tourner de tous les côtés.
- **Les huit vues de dessus ont été regardées** : aucun plancher n'a l'air mal posé. À Dole, à Pierre-de-Bresse et à La Vieille-Loye, une maison ou deux sont sous le tube. À Thoraise, le village en l'air
  n'a que trois maisons. À Pierre-de-Bresse, plusieurs planchers débordent des toits, avec 4 à 6 m de vide dessous.
- **Communes** : chaque gare est posée dans la commune citée, d'après les entrées et sorties de commune de `lieux.json`.
- **Pour les routes voisines** : `mulhouse-besancon` ne doit pas finir par `stilts`.
- **Pas vérifié** : les villages n'ont pas été vus dans le jeu, ni ce qu'on y voit des monuments. L'absence d'un lieu réel du même nom n'a pas été cherchée.
- **Sorte neuve proposée** : aucune.

## Choix de l'agent

- Tout le tracé, et d'abord le détour par la Loue, la saline et la forêt de Chaux, au lieu de suivre le Doubs de Besançon à Dole.
- La crête du km 30 gardée telle quelle, comme point de vue.
- Les places et les noms des villages, sauf ceux des deux nœuds.
- Ni un arbre, ni un bâtiment corrigé à la main pour cacher les défauts ci-dessus.

## Doutes

- **La crête du km 30** : si la montée paraît trop raide en volant, la passer un peu plus au nord-est, vers 340 m, la rendrait plus douce. Il faudrait refaire la ligne et des carreaux.
- **La forêt de Chaux** (km 55 à 68) : beaucoup d'arbres, un ruisseau, et 9,3 km sans emplacement d'objet, soit 22 minutes de vol à 25 km/h.
- **La Saône** (km 134 à 158) : une heure de vol au ras d'une eau large, avec un seul lieu remarquable en route. Beau ou monotone, à juger en volant.

## Ce qui n'est pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone. Entre les images, seuls les chiffres ont été contrôlés.
- La saline royale n'a pas été vue : au km 37,9, elle est hors de l'image ou derrière le panneau de mesure. Le château de Pierre-de-Bresse n'a pas été reconnu avec certitude au km 109,3.
- Le dernier kilomètre et la cathédrale de Chalon n'ont pas été vus de près.
- Les images sont de jour, sans nuit ni pluie, prises sur une machine chargée : leurs temps d'image ne disent rien d'un téléphone.
- Aucune photo aérienne n'a été comparée au jeu.
- La durée de la fabrication n'a pas été relevée.
- Que l'eau de la Loue vienne en partie du Doubs est un fait connu, mais il n'est pas dans les données de l'IGN.

## À reporter dans les fichiers communs

- `referentiel/SOURCES.md` : le paragraphe `besancon-chalon/`, depuis `referentiel/lignes/besancon-chalon/sources.md` ; les totaux de `carreaux/` (+ 511) et de `lointain/` (+ 90), moins ce que
  les routes voisines auront déjà apporté.
- `referentiel/SOURCES.md`, pour `villages.json` et `sites.json` : « villages inventés pour Hyperbzz ; places calculées depuis les carreaux par `outils/villages.mjs` ».
- `referentiel/reseau.json` : Besançon → Chalon-sur-Saône, à passer à l'état fait ; 158,6 km tracés pour 107,3 inscrits.
- `docs/passation.md` : l'état de la route, et les communes qui clignotent le long du Doubs.
- Les traductions : les noms des lieux, si le jeu les affiche.
