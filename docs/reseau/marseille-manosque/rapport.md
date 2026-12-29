# Rapport de `marseille-manosque`

**La route est corrigée après sa relecture, et prête** : tracé, ligne, 339 carreaux, 77 carrés lointains, six villages d'abeilles et documents. L'abeille passe maintenant au-dessus de
l'aqueduc de Roquefavour, du km 33,1 au km 33,4. `make.py trace` ne reproche rien et aucune vue ne dépasse le budget du moteur. **Le plus gros manque reste
que le jeu ne dessine pas cet aqueduc, le clou de la route.** Les autres défauts vus sont des arbres et des bois dans l'eau, 340 m volés sous les cimes d'un
bois dessiné, des grues prises pour des arbres et des rubans clairs sur l'eau. Ils viennent des carreaux et du moteur, pas du tracé.

L'idée : quitter la mer et remonter l'eau que Marseille boit, du Vieux-Port au canal de Marseille, par-dessus l'aqueduc de Roquefavour, puis par l'Arc et les
barrages au pied de la Sainte-Victoire, jusqu'à la Durance.

## Les mesures du contrôle (`make.py trace`)

| Mesure | Valeur | Limite |
|---|---|---|
| Longueur | 106,4 km, 1,56 fois le vol d'oiseau | 1,15 à 1,6 |
| Plus long passage tout droit | 1 800 m, du km 3,45 au km 5,25 | 2 000 m |
| Part qui suit un fil, hors des villes | 74 % (66 % avec les villes) | 60 % au moins |
| Traversées de ville | 15,4 km, 14,4 % : Marseille (km 1,2 à 12), Aix-en-Provence (km 46,2 à 50,9) | 20 %, 15 km chacune |
| Lieux remarquables | 42, en 39 endroits : un tous les 2,7 km | un tous les 15 km |
| Plus long passage sans lieu | 9,5 km | 30 km |
| Plus fort virage entre deux points de `trace.json` | 27,6 degrés | 30 degrés |

Les fils : la Durance 15 %, l'Arc 14 %, la Cause 12 %, le canal de Manosque 10 %, le canal de Marseille 9 %, le vallon de Baume Baragne 5 %, le lac du
Bimont 4 %, la côte des bassins 3 %, le ruisseau de la Marthe 3 %. La côte est un morceau sans nom de `limite_terre_mer` : l'outil l'accepte, mais elle
n'est suivie qu'en ville, où rien n'est compté. La route passe sans elle.

**La limite de 30 degrés ne vaut que pour les points de `trace.json`**, qui sont rapprochés. Sur la ligne, dont les points sont à 100 m l'un de l'autre, l'abeille
tourne davantage : de 87 degrés en 100 m au-dessus de Notre-Dame de la Garde (km 1,2), un demi-tour de 149 degrés en 400 m, puis de 44 degrés au km 102,2, de 42
au km 55,9 et de 41 au km 33,6. Après l'aqueduc, elle tourne de 138 degrés en 400 m, du km 33,4 au km 33,8.

La route couvre deux tronçons de `reseau.json` : **Marseille → Aix-en-Provence, du km 0 au km 47,9 ; Aix-en-Provence → Manosque, du km 47,9 au km 106,4**
(58,5 km). L'étape est la tour de l'Horloge d'Aix.

## Ce qui a changé après la relecture

- **L'aqueduc de Roquefavour.** La première ligne le longeait à 55 m au plus près, sans jamais le croiser. Elle en suit maintenant l'axe, du km 33,1 au km 33,4,
  12 à 17 m au-dessus de lui, selon l'altitude que donne la BD TOPO. Puis un large virage à droite la ramène sur l'Arc, vers le km 34. Le tracé n'a
  changé que du km 32,7 au km 34 ; tout ce qui suit est décalé de 0,4 km. Les 339 carreaux sont les mêmes. `relecture.md`, écrite avant, garde les anciens
  kilomètres.
- **La Vieille Charité et la fondation Vasarely**, survolées sans être dites, sont maintenant dans `fils.json` et dans la feuille de route.
- Les autres défauts mineurs de la relecture ne se corrigent pas sur cette branche, ou ont été laissés : ils sont dits plus bas.

## Ce qui a changé après le premier dessin

- **Les virages de plus de 30 degrés ont été adoucis par programme.** La route bouge de 9 m au plus.
- **La tour du port** : la ligne passait par-dessus une tour de 144 m. Elle est décalée de 75 m vers la mer, du km 4,3 au km 5,3, et la longe à 42 m.
- **La mer** : 25 carreaux de la côte, fabriqués avant la règle de la mer, ont été refaits avec la surface d'eau `Mer`. Cette règle est maintenant dans
  `dev`, repris ici : la branche n'ajoute que les fichiers de la route.

## Le raccord au nœud

Mesuré par `raccords.py`, entre le nœud et le point à 100 m. La règle, décidée le 2026-12-28 : moins de 30 degrés, 60 au plus.

| Nœud | La route arrive au cap | `lyon-valensole` repart au cap | Écart |
|---|---|---|---|
| Manosque | 62° | 56° | **6°** : la règle est tenue |

## Le profil du vol

Regardé sur `controle.jpg` et recalculé tous les 10 m. Le vol va de 12 à 772 m, environ 2 230 m de montée en tout.

- **Aucun pic isolé**, donc ni grue ni antenne. Les bosses sont le relief : Notre-Dame de la Garde (km 1,2), la Nerthe (km 13 à 17), le Montauron
  (km 65,7), le Grand Sambuc (km 68,1), Concors (km 69,6).
- **Aucune marche** : la pente ne dépasse jamais 15 m pour 100 m, la limite de la fabrique.
- **Au-dessus de l'aqueduc, le vol est presque plat** : de 178 à 174 m. Comme l'ouvrage n'est pas dessiné, l'abeille y passe jusqu'à 96 m au-dessus d'une vallée vide
  (km 33,15). Elle descend ensuite de 47 m en 400 m, jusqu'au km 34, sans jamais toucher un arbre ni un toit.
- **Une longue plongée après Concors**, du km 69,7 au km 72,5 : le sol tombe plus vite que l'abeille. Elle y passe à plus de 60 m du sol, et jusqu'à 206 m
  au km 71. La vue est large, mais le sol est loin : les bois n'y sont plus qu'une nappe à facettes.
- D'autres passages hauts, plus courts : 153 m au km 68,75, 107 m au km 77,8, 95 m au km 64,9, 93 m au km 17,3. La hauteur médiane est de 28 m.
- **340 m volés sous les cimes d'un bois dessiné.** Du km 93,7 au km 93,9, pendant 220 m, l'abeille est à 6 ou 7 m du sol dans une lande boisée de la Durance dont les
  arbres font 12 m : 5,4 m trop bas au pire. Une image prise au km 93,8 la montre entre des arbres debout dans l'eau. Trois autres passages sont plus courts : 30 m au
  km 18,5, 40 m au km 18,7 et 50 m au km 61. La hauteur de vol vient du LiDAR, qui voit les arbres où ils sont ; le moteur, lui, sème les
  arbres d'un bois partout dans son contour, à leur hauteur médiane. La relecture en avait compté 350 m ici, et 660 m
  sur `lyon-valensole`. Le carreau `922_6297` est déjà dans `dev` : il ne se corrige pas ici.
- **Deux toits traversés, corrigés dans le tracé.** Aux km 3,81 et 3,88, l'abeille passait 4,4 m et 2,5 m sous le faîte que le jeu dessine, sur 60 m en tout : le jeu
  élève le faîte avec la largeur du bâtiment, et la fabrique ne le sait pas. Le tracé passe maintenant 55 m plus à l'ouest au plus, du km 3,4 au km 4,8.
  Calculée avant la fabrication, la marge y est de 5,3 m au moins. La ligne et les carreaux ont été refaits ensuite. Le prix est une droite plus longue le long des quais : 1 800 m au lieu
  de 1 550. L'image du km 4,2 (`km-004.jpg`) montre un passage dégagé, sans toit sous l'abeille ; les km 3,81 et 3,88 eux-mêmes n'ont pas été revus en image.

## Ce qui est fabriqué

| | |
|---|---|
| Ligne | 1 066 points ; 46 communes, 107 reliefs, 315 bâtiments, 40 eaux |
| Emplacements d'objets | 393 (100 berges, 68 toits, 225 arbres) ; plus grand écart 2 172 m, à partir du km 69,3 |
| Carreaux | 339 : 258 faits, 81 partagés avec `lyon-valensole`, du km 76,6 à Manosque |
| Carrés lointains | 77 : 8 qui manquent à `dev`, 69 partagés avec les lignes voisines, dont 58 avec `lyon-valensole` |
| Poids ajouté | 27,2 Mo (27,1 de carreaux, 0,1 de lointain), soit **0,26 Mo par km** |
| Carreau le plus lourd | `891_6245`, à Marseille : 399 Ko |

Le LiDAR HD manque dans 6 carreaux, comblés par le MNS corrélé : 3 sur la rade, 3 sur la Durance. Les deux manquent sur 7 à 9 % de `920_6291`, `920_6292` et
`921_6293`, au bord de la Durance : aucun arbre n'y est connu. Détail dans `sources.md`.

## Le budget du moteur

Fait après le passage par l'aqueduc. `budget-ligne.mjs` au pas de 100 m : 1 065 lieux, sur cinq tailles d'écran, puis 264 lieux pendant qu'un niveau de détail en remplace
un autre. **0 vue au-dessus** de 450 000 triangles ou de 150 appels.

| Pire vue | Valeur | Où |
|---|---|---|
| Triangles | 374 468 | km 104,3, carreau `922_6306`, téléphone couché et ordinateur : l'approche de Manosque |
| Appels de dessin | 134 | km 99,4, carreau `922_6302`, téléphone couché et ordinateur : Sainte-Tulle |

**Du km 3 au km 5, recompté après l'écart de la Joliette** : 21 lieux, puis 5 pendant un changement de niveau, 0 vue au-dessus. Au pire 271 743 triangles et 112 appels, au
km 3, carreau `892_6247`. Le reste du tracé n'a pas bougé et n'a pas été recompté ; la ligne, plus courte de 7 m, l'a décalé d'autant.

Les bois avant la Durance, au km 77,1, suivent de près : 371 772 triangles. Marseille et Aix ne sont pas les endroits les plus lourds.

## Ce qui se voit dans le jeu

Vingt-huit images de la première ligne, puis douze de la ligne actuelle : aux passages refaits (km 32,9 à 34,2) et aux km 60,4, 64,2, 77,1, 93,8 et 104,3. Toutes ont été
regardées ; six sont ici, et une septième, `km-004.jpg`, prise après l'écart de la Joliette. Cinq autres ont été prises juste avant les gares (km 18,1, 33,8, 48,8, 65,6 et 90,3). Aucun bâtiment flottant, aucun trou dans le sol, aucune erreur de console. `km-002.jpg` et `km-005.jpg` datent de la première ligne, qui
n'a pas bougé avant le km 32,7.

| Image | Ce qu'on voit |
|---|---|
| `km-002.jpg` (km 2,3) | L'entrée du Vieux-Port, la mer, le fort Saint-Jean à gauche |
| `km-004.jpg` (km 4,2) | Les quais de la Joliette, le bassin à gauche, au loin la grande tour à droite ; un arbre isolé flotte au-dessus des quais, un autre se dresse sur un quai |
| `km-005.jpg` (km 5,4) | Le bassin de radoub et les quais ; au loin, des grues dessinées en arbres |
| `km-033.jpg` (km 33,3) | Au-dessus de l'aqueduc, que le jeu ne dessine pas : le canal, à droite, remonte le versant nord, qu'il devrait rejoindre par le haut |
| `km-060.jpg` (km 60,4) | Le lac du Bimont ; des arbres et des bois debout dans l'eau |
| `km-064.jpg` (km 64,2) | Vauvenargues, son château à droite |
| `km-104.jpg` (km 104,3) | L'endroit le plus lourd : le canal de Manosque entre les maisons, et la ville au fond |

Les défauts, du plus gênant au moins gênant :

1. **L'aqueduc de Roquefavour n'existe pas dans le jeu** (km 33,1 à 33,5). Les carreaux ne portent ni aqueduc ni pont, c'est connu (`docs/passation.md`).
   Ici cela compte plus qu'ailleurs : c'est l'idée de la route, et l'abeille suit un pont que personne ne voit. Pire, le canal est dessiné sur le relief :
   son eau dévale un versant et remonte l'autre, en dents de scie bleues (km 33,4). De même, le pont de Mirabeau (km 82,3) est une route posée sur l'eau, percée
   d'arbres.
2. **Des arbres et des bois dans l'eau** : le long de la Durance (km 78,4 à 94,5), au Réaltor (km 25,8) et au Bimont (km 60,4). 4 038 arbres isolés sur 245 843
   sont dans une surface d'eau, dont 2 738 dans une intermittente, que le moteur remplit. Des bois couvrent aussi le bord des deux lacs : vus de loin,
   ce sont des blocs verts posés sur l'eau.
3. **Des grues et des tours prises pour des arbres.** 83 arbres isolés font 40 m ou plus, jusqu'à 60 m, dont 52 dans Marseille et son port. Ils se voient aux
   km 4 à 5,4. Les bateaux des bassins, eux, ont bien disparu : un seul arbre reste dans un bassin portuaire.
4. **Des rubans clairs sur les larges eaux** (km 25,8, 60,4, 81,9, 88,4 et 90,1), comme sur `gap-sisteron` : sans doute la berge dessinée sous l'axe du cours d'eau.
5. **Une bande de sol nu au loin en mer** (km 2,3 et 4) : les carrés lointains n'ont pas de surface de mer. C'est connu.

Proposition : porter les ouvrages de `construction_lineaire` dans les carreaux, d'abord les aqueducs et les ponts nommés ; ne garder aucun arbre isolé de
40 m ou plus. Les carreaux touchés seraient à refaire.

## Les gares

Six villages d'abeilles et l'arrivée à Manosque, dans `villages.json` ; leurs places, calculées, dans `sites.json`. Le tableau est dans
`referentiel/lignes/marseille-manosque/feuille-de-route.md`. `node outils/villages.mjs marseille-manosque --controle` : « 6 villages, every check holds ».

- **Répartition** : trois villages en bas (50 %), deux entre deux (33 %), un en l'air (17 %) ; six sortes différentes, chacune une fois. La règle pour quatre à sept villages est
  tenue. Les sortes sont celles que l'outil propose, sans écart. Avec cette ligne, le réseau de cet arbre est à 45 %, 41 % et 14 %.
- **Écarts** : 18,2 ; 15,7 ; 15 ; 16,8 ; 24,7 ; 16 km. Entre Roquefavour et Aix, il ne reste que 40 m de jeu ; entre le Montauron et Cadarache, 280 m.
- **À la première gare**, ni le virage (0°) ni la zone de vol (1 233 m) n'a donné de note.
- **Ce qui n'a pas tenu** : pas de gare devant le château de Vauvenargues (km 64,5) : Cadarache serait alors à plus de 25 km. Le village est 1,2 km plus loin, au Montauron.
  Pas de gare non plus au bassin du Réaltor (km 26,4), trop loin du départ pour un premier écart et trop près de Roquefavour après Les Pennes-Mirabeau.
- **L'Aqueduc-au-Nectar n'a pas d'aqueduc dans le jeu**, tant que les carreaux ne portent pas cet ouvrage. La gare est à 300 m de lui, et non au-dessus, comme le veut le cahier.
- **Deux villages citent Aix-en-Provence** : la commune est très étendue. Interrogée sur la couche des communes, l'IGN place bien la gare de Roquefavour à Aix, un peu après la
  limite de Ventabren. Les cinq autres gares sont aussi dans la commune citée.
- **Les six vues de dessus ont été regardées.** Aux Pennes-Mirabeau, l'auberge déborde de la cime d'un arbre : 13 m de vide sous un de ses bords. Un arbre y bouche une partie
  de la vue au repos : le joueur ne peut la tourner que de -140 à 90 degrés (`sites.json`). À Marseille, la place est serrée entre les voies du quai : la maison 2 touche la chaussée, l'auberge et les maisons 3, 6 et 7 en sont à 0,3 m au plus, la maison 1 est à 0,2 m
  d'un immeuble. Aucun plancher n'est sur un toit ni sur la chaussée. Rien d'autre n'a l'air mal posé.
- **Les vues au repos** : `outils/villages.test.mjs` est vert : c'est lui qui les juge, `--controle` ne le fait pas.
- **Pour les routes voisines** : le dernier village est sur pilotis (`stilts`), celui de Manosque, sur `lyon-valensole`, est sur les toits (`roofs`) : pas de répétition. Aucune route n'arrive à Marseille.
- **À Cadarache, le barrage est dessiné comme une pente** : l'eau de la retenue y dévale vers l'aval, avec des arbres au bord (image du km 90,3).
- **Pas vérifié** : les villages eux-mêmes n'ont pas été vus dans le jeu. Le calisson, spécialité d'Aix, et la propolis qui bouche les fuites sont des savoirs généraux.
  L'absence d'un lieu réel du même nom n'a pas été cherchée.
- **Sorte neuve proposée** : aucune.

La ligne à reporter dans `referentiel/SOURCES.md` : « `villages.json` et `sites.json` : villages inventés pour Hyperbzz ; places calculées depuis les carreaux par
`outils/villages.mjs` ». Le tableau général de ce fichier décrit déjà les deux sortes de fichiers.

## Choix de l'agent

- Les six gares, leurs sortes et leurs noms, sauf ceux de Marseille et de Manosque, fixés pour tout le réseau.
- Tout le tracé, et d'abord le détour par l'Estaque, la Nerthe et Roquefavour, puis par le Bimont et Concors au lieu de la vallée de la Durance.
- L'étape d'Aix à la tour de l'Horloge.
- Le décalage au large de la tour du port, et les virages adoucis par programme.
- La route en retrait de l'eau du km 2 au km 5. Elle a été dessinée quand la mer arrêtait la fabrique ; elle pourrait passer plus au large depuis.
- Le large virage au bout nord de l'aqueduc, pour en survoler toute la partie haute avant de descendre sur l'Arc.
- Un carreau corrigé à la main, `892_6271` : l'IGN avait donné deux altitudes, à 0,3 m près, pour un point de son bord est. Il prend celle de son voisin.
- Un cap corrigé à la main dans `ligne.json`, au km 88,1 : 360,0 degrés, refusé par un test, devient 0,0, le même cap. C'est un défaut d'arrondi de
  `fabrique/line.py` (`round(… % 360, 1)`), à corriger hors de cette branche : il reviendrait si la ligne était refaite.
- Ni un arbre ni un carreau corrigé pour cacher les défauts ci-dessus.

Aucune droite n'a eu besoin d'une ligne dans `ALLOWED`.

## Doutes

- Sans l'aqueduc dessiné, le détour par Roquefavour perd une bonne part de sa raison d'être.
- **Le palais Longchamp est manqué**, à 1,9 km du départ. C'est le monument de l'arrivée du canal à Marseille (savoir général) : l'idée même de la route. L'aller-retour
  coûterait environ 3,8 km et ferait passer juste au-dessus de 1,6 fois le vol d'oiseau : il faudrait raccourcir ailleurs.
- Du km 5 au km 11, le passage le moins beau : la route suit l'autoroute et les voies du port, et ses lieux sont trois parcs de quartier. Elle pourrait longer la digue.
- La plongée de Concors éloigne l'abeille du sol pendant 2,8 km. Contourner le sommet l'éviterait, mais perdrait le point haut de la route.
- Du km 65,2 au km 78,4, la route ne suit aucun fil : c'est le passage de montagne, plus long que les autres.
- Notre-Dame de la Garde et la Major sont dessinées comme des immeubles à fenêtres. Cela vaut pour tout le réseau.
- Que Marseille boive l'eau de la Durance par ce canal est un savoir général : les données de l'IGN ne le disent pas.

## Ce qui n'est pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone. Entre les quarante-six images, seuls les chiffres ont été contrôlés.
- Les images sont en rendu logiciel, de jour : ni nuit, ni pluie. Leurs temps d'image ne disent rien d'un téléphone.
- Les barrages (Zola, Bimont, Cadarache) ne se reconnaissent sur aucune image ; rien ne dit s'ils sont dans le relief.
- Que les arbres de 40 m et plus soient des grues ou des tours est déduit de leur hauteur et de leur place, pas vérifié un par un. La cause des rubans
  clairs est déduite aussi.
- La hauteur de l'abeille au-dessus de l'ouvrage est calculée avec l'altitude de la BD TOPO, pas vue dans le jeu.
- La durée de fabrication des carreaux n'a pas été gardée : son journal a été remplacé par la dernière relance.
- Aucune photo aérienne n'a été comparée au jeu.

## À reporter dans les fichiers communs

- `referentiel/SOURCES.md` : le paragraphe `marseille-manosque/`, depuis `referentiel/lignes/marseille-manosque/sources.md` ; les totaux de `carreaux/` et
  `lointain/` (+ 258 et + 8) ; la ligne des villages, donnée dans « Les gares ».
- `referentiel/reseau.json` : Marseille → Aix-en-Provence et Aix-en-Provence → Manosque, à passer à l'état fait ; 47,9 et 58,5 km tracés pour 28,0 et 45,4
  inscrits.
- `fabrique/line.py` : arrondir le cap avant de le ramener sous 360 degrés.
- `docs/passation.md` : l'état de la route, l'aqueduc absent et les grues dessinées en arbres.
- Les traductions : les noms des lieux, si le jeu les affiche.
