# Rapport de `limoges-clermont`

La route est faite : ligne, 673 carreaux, 112 carrés lointains, onze villages, documents. `make.py trace` ne reproche rien, les deux nœuds sont bien pris, aucun toit n'est traversé
et aucune vue ne dépasse le budget du moteur. Elle n'est pas relue. Ce que l'agent principal doit savoir :

1. **Le viaduc de la Sioule est dessiné en V** (km 188,3) : son tablier plonge de 155 m au fond de la vallée et en remonte. C'est le moteur, pas la route.
2. **Des nuages sur la ligne, du km 197,9 au km 208,4** : c'est la chaîne des Puys, le plus beau passage. Le moteur les pose entre 1 050 et 1 500 m d'altitude, et l'abeille y vole.
3. **Loin du sol entre les volcans** : jusqu'à 179 m au km 198,3. Le vol ne monte ni ne descend à plus de 15 %.

L'idée : monter l'escalier d'eau des barrages de la Maulde, redescendre par la Creuse et Aubusson, puis finir de cratère en cratère avant de plonger sur Clermont-Ferrand.

## Les mesures du contrôle (`make.py trace`)

| Mesure | Valeur | Limite |
|---|---|---|
| Longueur | 218,3 km, 1,55 fois le vol d'oiseau | 1,15 à 1,6 |
| Plus long passage tout droit | 1 950 m | 2 000 m |
| Part qui suit un fil | 72 % hors des villes, 71 % avec elles | 60 % au moins |
| Traversées de ville | 5,9 km, soit 2,7 % : Limoges (km 0 à 2,4), Royat, Chamalières et Clermont (km 214,9 à 218,3) | 20 % |
| Lieux remarquables | 70, en 60 endroits : un tous les 3,6 km | un tous les 15 km |
| Plus long passage sans lieu | 14,2 km, le long du Sioulet et de la Sioule, de Miremont à Montfermy | 30 km |

Les fils : la Maulde 15 %, la Vienne 11 %, la Saunade 10 %, la Creuse 9 %, la Sioule 8 %, le Sioulet 7 %, la Tardes 4 %, le Breuil, le lac de Vassivière et la Gioune 3 % chacun,
la Tiretaine 2 %, la Rozeille 1 %. Aucune droite n'a eu besoin d'une ligne dans `ALLOWED`.

La route couvre un seul tronçon de `reseau.json`, Limoges → Clermont-Ferrand : **du km 0 au km 218,3**. Les morceaux de la route, kilomètre par kilomètre, sont dans
`feuille-de-route.md`.

**Les caps aux nœuds** (`raccords.py` ; entre le nœud et le point à 100 m ; 30 degrés au plus, 60 en limite dure) :

| Nœud | On arrive par | On repart par | Virage |
|---|---|---|---|
| `limoges` | aucune route du réseau | cette route | — |
| `clermont` | cette route, cap 119 | `clermont-saint-etienne`, cap 124 | **5 degrés** |

**Les virages.** La ligne tourne de plus de 30 degrés en 100 m à 62 endroits, presque tous dans les méandres du Sioulet et de la Sioule. Les plus forts : 73 degrés au km 177,3, 57 au
km 185,1, 56 au km 164,9 et au km 180,7. Là, c'est la rivière qui tourne.

## Le profil du vol

Regardé sur `controle.jpg`, puis relu sur les carreaux tous les 10 m. Le vol va de 227 à 1 209 m, le plus haut au km 199,1, avec 4 420 m de montée en tout. La hauteur médiane au-dessus
du sol est de 33 m, la plus petite de 5,5 m, sur les lacs.

- **Aucune marche, aucune chute** : la pente ne dépasse jamais 15 m pour 100 m.
- **Les pointes du profil sont du vrai relief ou de vrais bois** : la gorge de la Maulde au km 55,6, l'île de Vassivière au km 59,6, Crocq au km 130,3, les puys. Il n'y a qu'une
  exception, **le viaduc de la Sioule au km 188,3** : la ligne monte de 115 m et en redescend.
- **La montée aux volcans** (km 197 à 199) est à la pente maximale sur 1,8 km ; la descente du puy Pariou (km 207,5 à 208,8) aussi.
- **Au-dessus des toits** : `toits.mjs` compte zéro toit traversé.
- **Dans les arbres** : la ligne passe sous la cime sur 230 m en tout, en une douzaine d'endroits, surtout aux km 156,8, 157, 184,6, 185,1, 199,1 et 200,6. Le plus profond est au km 184,6 : 7,8 m sous la cime, sur 20 m.

7,5 % de la route est à plus de 60 m du sol, et 4,8 km à plus de 100 m :

| Passage | À plus de 60 m du sol | Le plus haut |
|---|---|---|
| La montée au puy de Louchadière | km 197,3 à 198,9 | **179 m au km 198,3** |
| Le viaduc de la Sioule | km 187,5 à 188,9 | 157 m au km 188,2 |
| Le Grand Sarcoui | km 204,4 à 205,1 | 153 m au km 204,9 |
| De Louchadière à Jume | km 199,3 à 200,3 | 144 m au km 199,7 |
| La descente du puy Pariou | km 207,5 à 208,7 | 141 m au km 207,7 |
| Des Goules au puy Pariou | km 206 à 207 | 122 m au km 206,1 |
| De la Coquille à Chopine, puis après | km 201,8 à 203,8 | 116 m au km 202,4 |
| La montée au plateau, au-dessus du Breuil | km 53,9 à 55,4 | 102 m au km 55,1 |

## Ce qui est fabriqué

| | |
|---|---|
| Ligne | 2 185 points ; 286 communes, 219 reliefs, 117 bâtiments, 110 eaux |
| Emplacements d'objets | 670 (193 berges, 36 toits, 441 arbres), refaits sans les faux arbres ; au moins 101 demandés |
| Carreaux | 673, 41,5 Mo : 663 nouveaux, 10 partagés avec `clermont-saint-etienne`, déjà dans `dev` |
| Carrés lointains | 112, 1,3 Mo : 71 nouveaux, 41 partagés avec `dev` |
| Poids ajouté à `dev` | 40,7 Mo (39,9 de carreaux, 0,8 de lointain), soit **0,19 Mo par km** |
| Carreau le plus lourd | `564_6527`, à Limoges : 272 Ko |
| Durées | Non notées en entier. La fabrication a duré plusieurs heures, le 28 au soir, coupée plusieurs fois par des lectures interrompues ; l'IGN a aussi refusé des demandes (429) deux fois |

- **LiDAR HD** partout, sauf dans une partie de 36 carreaux, comblée par le MNS corrélé, surtout de Felletin à Aubusson. Aucune hauteur d'arbres sur 0,4 km, dans la gorge de la
  Creuse (km 105,1 à 105,2 et 106 à 106,3) : aucun arbre n'y est dessiné. Le détail est dans `sources.md`.
- **Aucune altitude corrigée à la main.** Aucune fosse près de la ligne : les 673 carreaux ont été fouillés.
- **Le plus grand écart sans emplacement d'objet est de 5 689 m, du km 197,5 au km 203,2** : près de quatorze minutes de vol à 25 km/h, au-dessus des premiers volcans. Le village du
  km 201,3 le coupe. Le suivant est de 2 646 m, à partir du km 55. À l'agent principal de dire si c'est trop.

## Le budget du moteur

Mesuré le 2026-12-29 par `budget-ligne.mjs` au pas de 100 m, avec le moteur de `dev` du jour : 2 382 lieux, sur cinq tailles d'écran, puis 649 lieux pendant qu'un niveau de détail en
remplace un autre. **0 vue au-dessus** de 450 000 triangles ou de 150 appels.

| Pire vue | Valeur | Où |
|---|---|---|
| Triangles | 416 890 | km 178,5, carreau `684_6533`, téléphone couché : la gorge de la Sioule |
| Triangles, ordinateur | 409 237 | km 157,1, carreau `672_6530` : la gorge de la Saunade |
| Appels de dessin | **148 pour 150** | km 53,8, carreau `607_6524`, ordinateur et téléphone couché : la montée au plateau, dans les bois |

La marge en appels n'est que de deux au km 53,8 : c'est là qu'un ajout au moteur ferait déborder la route.

## Les gares

Onze villages, plus l'arrivée. Le tableau et les raisons sont dans la feuille de route. `node outils/villages.mjs limoges-clermont --controle` : « 11 villages, every check holds ».

| Km | Village | Sorte |
|---|---|---|
| 0 | Émail-de-Pollen, à Limoges | `barge` |
| 22,4 | Noble-Essaim, à Saint-Léonard-de-Noblat | `roofs` |
| 40,4 | Escalier-de-Nectar, à Bujaleuf | `stilts` |
| 59,7 | Galerie-de-Cire, à Beaumont-du-Lac | `canopy` |
| 84,7 | Mille-Sources-de-Nectar, à Gioux | `clearing` |
| 109,7 | Tapisserie-de-Pollen, à Aubusson | `ledge` |
| 129,4 | Jumelles-de-Propolis, à Crocq | `clearing` |
| 144,4 | Farine-de-Pollen, à Mérinchal | `canopy` |
| 160,1 | Sioulet-des-Butineuses, à Pontaumur | `roofs` |
| 181,9 | Anneau-des-Alvéoles, à Montfermy | `clearing` |
| 201,3 | Lave-de-Miel, à Saint-Ours | `air` |
| 218,3 | Cratère-au-Miel, à Clermont-Ferrand | arrivée |

**Répartition** : 45 % en bas, 45 % entre deux, 9 % en l'air, six sortes différentes, la même trois fois au plus. Dans la fourchette partout. Aucun écart à la proposition de l'outil.
Le dernier village est `air`, et `clermont-saint-etienne` commence par `roofs` : pas deux fois la même sorte de suite.

`planchers.mjs` : aucun plancher dans un arbre ni dans un toit, et la vue au repos est toujours à plus de 0,5 m du premier obstacle. La plus juste est celle de Gioux, 0,6 m ; les dix autres
sont à 1,1 m ou plus. Aucun village ne dépasse les 280 pièces que le moteur accepte, 275 au plus : après la relecture, celui de Vassivière a avancé de 20 m, au km 59,72, pour passer
de 291 à 253.

**Ce qui n'a pas tenu, ou se paie :**

- **Pas de grand mât.** Il tenait à Crocq, au pied des tours (km 129,9). Mais l'outil propose ensuite trop de villages du bas, et la route passe à 55 % en bas.
- **`ledge` au-dessus du Sioulet et de la Sioule** (km 160,6 à 160,9, km 181,3 à 182,1) : l'outil l'accepte et le propose, mais `planchers.mjs` y trouve presque tous les planchers dans les arbres.
  De même à Aubusson, du km 109,3 au km 109,6 ; au km 109,7, ils sont dehors. À l'agent principal de dire si `--controle` doit refuser ce cas.
- **Le puy de Louchadière** (km 199) n'a pas de village : le point de Saint-Ours, sa commune, est à plus de 3 km le long de la ligne. Le village des volcans est au puy de la Coquille.
- **Farine-de-Pollen n'a que quatre maisons**, dont une hors de tout feuillage, et Lave-de-Miel trois : les arbres du ruisseau sont peu nombreux, et un village en l'air en a toujours peu.
- À Tapisserie-de-Pollen, la passerelle fait 34 m et le trajet 51 m : le village est loin sous la gare. À Sioulet-des-Butineuses, 44 m.
- Les écarts sont de 25,0 km deux fois et de 15,0 km une fois : à la limite, sans marge. Ces gares ne peuvent pas glisser seules.

Les onze vues de dessus (`--image`) ont été regardées ; aucun village n'a été vu dans le jeu. Aucune sorte neuve proposée, aucun emblème.

## Ce qui se voit dans le jeu

Trente-quatre images prises au moteur, toutes regardées ; six sont ici. Aucun trou dans le sol, aucun bâtiment flottant, aucun arbre dans l'eau, aucune erreur de console.

| Image | Ce qu'on voit |
|---|---|
| `km-001.jpg` (km 0,6) | Le départ : la Vienne, et les toits de Limoges à gauche |
| `km-057.jpg` (km 57,4) | La dernière marche : le barrage de Vassivière, et le grand lac derrière |
| `km-099.jpg` (km 99,1) | Felletin, au milieu des toits |
| `km-178.jpg` (km 178,5) | L'endroit le plus lourd : la gorge boisée de la Sioule |
| `km-201.jpg` (km 200,8) | La chaîne des Puys, le puy de Dôme au fond à droite |
| `km-213.jpg` (km 213,4) | La gorge de la Tiretaine, qui s'ouvre sur la ville |

Les défauts qui se voient, hors de ce qu'une route a le droit de modifier :

1. **Le viaduc de la Sioule en V** (km 187,5 à 188,5). Le moteur dessine un pont comme une droite entre ses deux bouts, posés sur le sol. Ce viaduc est coupé par le bord des carreaux
   `688_6528` et `689_6528`, au milieu de la vallée : chaque moitié va donc de la colline (756 et 744 m) au fond (601 m). C'est le seul pont de la route dans ce cas : sur les
   28 morceaux de pont qui touchent un bord, aucun autre, à moins de 700 m de la ligne, ne plonge de plus de 8 m. Tout grand viaduc du réseau coupé par un bord aura le même défaut. Le remède est dans le moteur ou la fabrique.
2. **Les nuages à hauteur de vol** (km 197,9 à 208,4), comme sur `clermont-saint-etienne`. Aucune des images prises là n'en a un devant l'abeille, mais ils changent de place.
3. **Du ciel sous les bois lointains** : au km 108,7, à gauche, la nappe qui remplace les arbres finit en dents au-dessus du sol, et le ciel passe dessous. De même, en plus petit, au km 58.
4. **Des rubans clairs sur l'eau** de la Vienne et des lacs (km 0,6, 28,3, 40, 170,5) : l'axe du cours d'eau, dessiné à la surface. D'autres routes signalent le même défaut.
5. **Les barrages sont des talus de terre** (km 57,4), avec des arbres sur la crête : l'escalier de barrages se lit mal. Au km 36,3, celui de Bujaleuf ne se distingue pas des bois.
6. **Les vieilles villes** ont des immeubles à fenêtres de quatre étages : rien ne dit la collégiale de Saint-Léonard ni les églises de Felletin.

## Choix de l'agent

- Tout le tracé : la Maulde, le plateau de Millevaches, Aubusson, la Saunade et la Sioule, plutôt que la ligne directe.
- Le viaduc de la Sioule survolé plutôt qu'évité : il barre toute la vallée.
- L'arrivée par Royat et le nord de la vieille ville, pour repartir sans demi-tour.
- Les onze villages, leurs places, et les dix noms qui ne sont pas à un nœud.
- Onze villages au lieu de neuf, pour en donner un aux barrages et un aux volcans.
- Rien n'a été retouché pour cacher les défauts ci-dessus.

## Doutes

- **Le viaduc** : tant qu'il est dessiné en V, la montée du km 187,5 n'a pas de raison visible. La feuille de route le dit.
- **Entre les puys**, à plus de 100 m du sol, on ne sent plus la vitesse au ras des arbres. À juger en volant.
- **Le plateau, du km 69,7 au km 84,5**, est le plus long passage sans fil : des prés et des bois, trois petits lieux.
- **Les volcans ne comptent pas** parmi les lieux remarquables : l'IGN leur donne la nature « Volcan », que le contrôle ne connaît pas. À l'agent principal de dire s'il faut l'ajouter.

## Ce qui n'est pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone. Entre les images, seuls les chiffres ont été contrôlés.
- L'arrivée elle-même : la dernière image est au km 217,3, à 1 km du bout. La place de la Victoire et la cathédrale n'ont pas été vues.
- Aucune photo aérienne ni carte neuve n'a été demandée à l'IGN après les refus de la nuit. `carte.jpg` est faite du fond de carte déjà téléchargé.
- Cinq fosses ou pics du relief, à plus de 500 m de la ligne, n'ont pas été relus point par point. Les neuf plus proches l'ont été : des parois de gorge et des éperons.
- Les faits dits de mémoire : l'émail, les tapisseries, la pierre de lave, le phare de Vassivière, « Millevaches » compris comme « mille sources ».
- L'identité des églises que l'IGN laisse sans nom ; le nom donné ici est celui du village.
- Que les noms de villages ne soient pas déjà ceux de vrais lieux : aucune recherche n'a été faite. Ils sont uniques dans le réseau, routes voisines comprises.
- Les images sont de jour, sans nuit ni pluie, prises sur une machine chargée : leurs temps d'image ne disent rien d'un téléphone.

## À reporter dans les fichiers communs

- `referentiel/SOURCES.md` : le paragraphe `limoges-clermont/`, depuis `referentiel/lignes/limoges-clermont/sources.md` ; les totaux de `carreaux/` et `lointain/` (+ 663 et + 71, moins
  ce que les routes voisines auront apporté d'ici là) ; et la ligne « `limoges-clermont/villages.json` et `sites.json` : villages inventés pour Hyperbzz ; places calculées depuis les
  carreaux par `outils/villages.mjs` ». Aucune ligne au tableau des corrections.
- `referentiel/reseau.json` : Limoges → Clermont-Ferrand, à passer à l'état fait ; 218,3 km tracés pour 148,7 inscrits.
- `docs/passation.md` : l'état de la route, le viaduc en V, et les nuages à hauteur de vol.
- Les traductions : les noms des lieux et des villages, si le jeu les affiche.
