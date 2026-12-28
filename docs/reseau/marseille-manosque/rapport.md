# Rapport de `marseille-manosque`

**La route est prête à relire** : tracé, ligne, 339 carreaux, 77 carrés lointains et documents. `make.py trace` ne reproche rien, aucun virage ne dépasse
30 degrés, et aucune vue ne dépasse le budget du moteur. **Le plus gros manque : l'aqueduc de Roquefavour, le clou de la route, n'est pas dessiné dans le
jeu.** Les autres défauts vus sont des arbres et des bois dans l'eau, des grues prises pour des arbres et des rubans clairs sur l'eau. Aucun ne vient du tracé.

L'idée : quitter la mer et remonter l'eau que Marseille boit, du Vieux-Port au canal de Marseille, par l'aqueduc de Roquefavour, puis par l'Arc et les
barrages au pied de la Sainte-Victoire, jusqu'à la Durance.

## Les mesures du contrôle (`make.py trace`)

| Mesure | Valeur | Limite |
|---|---|---|
| Longueur | 106,0 km, 1,55 fois le vol d'oiseau | 1,15 à 1,6 |
| Plus long passage tout droit | 1 550 m | 2 000 m |
| Part qui suit un fil, hors des villes | 73 % (66 % avec les villes) | 60 % au moins |
| Traversées de ville | 15,4 km, 14,5 % : Marseille (km 1,2 à 12), Aix-en-Provence (km 45,8 à 50,5) | 20 %, 15 km chacune |
| Lieux remarquables | 40, en 38 endroits : un tous les 2,8 km | un tous les 15 km |
| Plus long passage sans lieu | 9,5 km | 30 km |

Les fils : la Durance 15 %, l'Arc 14 %, la Cause 12 %, le canal de Manosque 10 %, le canal de Marseille 9 %, le vallon de Baume Baragne 5 %, le lac du
Bimont 4 %, la côte des bassins 3 %, le ruisseau de la Marthe 3 %. La côte est un morceau sans nom de `limite_terre_mer` : l'outil l'accepte, mais elle
n'est suivie qu'en ville, où rien n'est compté. La route passe sans elle.

La route couvre deux tronçons de `reseau.json` : **Marseille → Aix-en-Provence, du km 0 au km 47,5 ; Aix-en-Provence → Manosque, du km 47,5 au km 106,0**
(58,5 km). L'étape est la tour de l'Horloge d'Aix.

## Ce qui a changé après le dessin

- **Les virages de plus de 30 degrés ont été adoucis par programme.** La route bouge de 9 m au plus ; le plus fort virage est de 28 degrés.
- **La tour du port** : la ligne passait par-dessus une tour de 144 m. Elle est décalée de 75 m vers la mer, du km 4,3 au km 5,3, et la longe à 42 m.
- **La mer** : 25 carreaux de la côte, fabriqués avant la règle de la mer, ont été refaits avec la surface d'eau `Mer`. Cette règle est maintenant dans
  `dev`, repris ici : la branche n'ajoute que les fichiers de la route.

## Le raccord au nœud

Mesuré par `raccords.py`, entre le nœud et le point à 100 m. La règle, décidée le 2026-12-28 : moins de 30 degrés, 60 au plus.

| Nœud | La route arrive au cap | `lyon-valensole` repart au cap | Écart |
|---|---|---|---|
| Manosque | 62° | 56° | **6°** : la règle est tenue |

## Le profil du vol

Regardé sur `controle.jpg` et relu point par point. Le vol va de 12 à 772 m, environ 2 230 m de montée en tout.

- **Aucun pic isolé**, donc ni grue ni antenne. Les bosses sont le relief : Notre-Dame de la Garde (km 1,2), la Nerthe (km 13 à 17), le Montauron
  (km 65,3), le Grand Sambuc (km 67,7), Concors (km 69,2).
- **Aucune marche** : la pente ne dépasse jamais 15 m pour 100 m, la limite de la fabrique.
- **Une longue plongée après Concors**, du km 69,4 au km 72,1 : le sol tombe plus vite que l'abeille. Elle y passe à plus de 60 m du sol, et jusqu'à 205 m
  au km 70,6. La vue est large, mais le sol est loin : les bois n'y sont plus qu'une nappe à facettes.
- D'autres passages hauts, plus courts : 152 m au km 68,3, 104 m au km 77,4, 94 m au km 64,5, 92 m au km 17,3, 80 m au km 33,2. La hauteur médiane est de 28 m.

## Ce qui est fabriqué

| | |
|---|---|
| Ligne | 1 062 points ; 44 communes, 107 reliefs, 318 bâtiments, 40 eaux |
| Emplacements d'objets | 389 (95 berges, 66 toits, 228 arbres), au moins 101 demandés ; plus grand écart 2 172 m, à partir du km 68,9 |
| Carreaux | 339 : 258 faits, 81 partagés avec `lyon-valensole`, du km 76 à Manosque |
| Carrés lointains | 77 : 19 faits, 58 partagés avec `lyon-valensole` |
| Poids ajouté | 27,3 Mo (27,1 de carreaux, 0,2 de lointain), soit **0,26 Mo par km** |
| Carreau le plus lourd | `891_6245`, à Marseille : 399 Ko |

Le LiDAR HD manque dans 6 carreaux, comblés par le MNS corrélé : 3 sur la rade, 3 sur la Durance. Les deux manquent sur 7 à 9 % de `920_6291`, `920_6292` et
`921_6293`, au bord de la Durance : aucun arbre n'y est connu. Détail dans `sources.md`.

## Le budget du moteur

Mesuré sur la ligne définitive, avant la dernière reprise de `dev`, qui ne change que des panneaux et des documents, et avant la correction de 0,3 m d'un
carreau. `budget-ligne.mjs` au pas de 100 m : 1 061 lieux, sur cinq tailles d'écran, puis 263 lieux pendant qu'un niveau de détail en remplace un autre.
**0 vue au-dessus** de 450 000 triangles ou de 150 appels.

| Pire vue | Valeur | Où |
|---|---|---|
| Triangles | 375 269 | km 76,7, carreau `912_6287`, téléphone couché : les bois avant la descente sur la Durance |
| Appels de dessin | 132 | km 99, carreau `922_6302`, ordinateur : Sainte-Tulle |

Marseille et Aix ne sont pas les endroits les plus lourds.

## Ce qui se voit dans le jeu

Vingt-huit images prises au moteur, toutes regardées ; six sont ici. Aucun bâtiment flottant, aucun trou dans le sol, aucune erreur de console.

| Image | Ce qu'on voit |
|---|---|
| `km-002.jpg` (km 2,3) | L'entrée du Vieux-Port, la mer, le fort Saint-Jean à gauche |
| `km-005.jpg` (km 5,4) | Le bassin de radoub et les quais ; au loin, des grues dessinées en arbres |
| `km-033.jpg` (km 33) | La vallée de l'Arc, là où devrait être l'aqueduc : le canal descend le versant et remonte en face |
| `km-060.jpg` (km 60) | Le lac du Bimont ; des arbres et des bois debout dans l'eau |
| `km-064.jpg` (km 63,8) | Vauvenargues, son château à droite, un champ de lavande |
| `km-077.jpg` (km 76,7) | L'endroit le plus lourd : les bois, et la Durance qui s'ouvre |

Les défauts, du plus gênant au moins gênant :

1. **L'aqueduc de Roquefavour n'existe pas dans le jeu** (km 32,6 à 33,6). Les carreaux ne portent ni aqueduc ni pont, c'est connu (`docs/passation.md`).
   Ici cela compte plus qu'ailleurs, car c'est l'idée de la route. De même, le pont de Mirabeau (km 81,9) est une route posée sur l'eau, percée d'arbres.
2. **Des arbres et des bois dans l'eau** : le long de la Durance (km 78 à 94), au Réaltor (km 25,8) et au Bimont (km 60). 4 038 arbres isolés sur 245 843
   sont dans une surface d'eau, dont 2 738 dans une intermittente, que le moteur remplit. Des bois couvrent aussi le bord des deux lacs : vus de loin,
   ce sont des blocs verts posés sur l'eau.
3. **Des grues et des tours prises pour des arbres.** 83 arbres isolés font 40 m ou plus, jusqu'à 60 m, dont 52 dans Marseille et son port. Ils se voient aux
   km 4 à 5,4. Les bateaux des bassins, eux, ont bien disparu : un seul arbre reste dans un bassin portuaire.
4. **Des rubans clairs sur les larges eaux** (km 25,8, 81,5, 88 et 89,7), comme sur `gap-sisteron` : sans doute la berge dessinée sous l'axe du cours d'eau.
5. **Une bande de sol nu au loin en mer** (km 2,3 et 4) : les carrés lointains n'ont pas de surface de mer. C'est connu.

Proposition : porter les ouvrages de `construction_lineaire` dans les carreaux, d'abord les aqueducs et les ponts nommés ; ne garder aucun arbre isolé de
40 m ou plus. Les carreaux touchés seraient à refaire.

## Choix de l'agent

- Tout le tracé, et d'abord le détour par l'Estaque, la Nerthe et Roquefavour, puis par le Bimont et Concors au lieu de la vallée de la Durance.
- L'étape d'Aix à la tour de l'Horloge.
- Le décalage au large de la tour du port, et les virages adoucis par programme.
- La route en retrait de l'eau du km 2 au km 5. Elle a été dessinée quand la mer arrêtait la fabrique ; elle pourrait passer plus au large depuis.
- Un carreau corrigé à la main, `892_6271` : l'IGN avait donné deux altitudes, à 0,3 m près, pour un point de son bord est. Il prend celle de son voisin.
- Ni un arbre ni un carreau corrigé pour cacher les défauts ci-dessus.

Aucune droite n'a eu besoin d'une ligne dans `ALLOWED`.

## Doutes

- Sans l'aqueduc, le détour par Roquefavour perd une bonne part de sa raison d'être.
- La plongée de Concors éloigne l'abeille du sol pendant 2,7 km. Contourner le sommet l'éviterait, mais perdrait le point haut de la route.
- Du km 64,8 au km 78, la route ne suit aucun fil : c'est le passage de montagne, plus long que les autres.
- Notre-Dame de la Garde et la Major sont dessinées comme des immeubles à fenêtres. Cela vaut pour tout le réseau.
- Que Marseille boive l'eau de la Durance par ce canal est un savoir général : les données de l'IGN ne le disent pas.

## Ce qui n'est pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone. Entre les vingt-huit images, seuls les chiffres ont été contrôlés.
- Les images sont en rendu logiciel, de jour : ni nuit, ni pluie. Leurs temps d'image ne disent rien d'un téléphone.
- Les barrages (Zola, Bimont, Cadarache) ne se reconnaissent sur aucune image ; rien ne dit s'ils sont dans le relief.
- Que les arbres de 40 m et plus soient des grues ou des tours est déduit de leur hauteur et de leur place, pas vérifié un par un. La cause des rubans
  clairs est déduite aussi.
- La durée de fabrication des carreaux n'a pas été gardée : son journal a été remplacé par la dernière relance.
- Aucune photo aérienne n'a été comparée au jeu.

## À reporter dans les fichiers communs

- `referentiel/SOURCES.md` : le paragraphe `marseille-manosque/`, depuis `referentiel/lignes/marseille-manosque/sources.md` ; les totaux de `carreaux/` et
  `lointain/` (+ 258 et + 19).
- `referentiel/reseau.json` : Marseille → Aix-en-Provence et Aix-en-Provence → Manosque, à passer à l'état fait ; 47,5 et 58,5 km tracés pour 28,0 et 45,4
  inscrits.
- `docs/passation.md` : l'état de la route, l'aqueduc absent et les grues dessinées en arbres.
- Les traductions : les noms des lieux, si le jeu les affiche.
