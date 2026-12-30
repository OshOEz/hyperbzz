# Rapport de `gap-sisteron`

**La route est relue et approuvée** (`relecture.md`) : tracé, ligne, 204 carreaux, 30 carrés lointains et documents. `make.py trace` ne reproche rien, aucun virage ne dépasse
30 degrés, et aucune vue ne dépasse le budget du moteur. Trois défauts se voient dans le jeu ; ils viennent du moteur, pas du tracé : des arbres dans
l'eau, des rubans clairs sur les rivières, et le bord du relief lointain derrière les montagnes.

L'idée : quitter la Durance et son autoroute par une porte dérobée, passer derrière la montagne, descendre la vallée du Grand Vallon puis
du Sasse, et ne retrouver la Durance que pour l'entrée de Sisteron.

## Les mesures du contrôle (`make.py trace`)

| Mesure | Valeur | Limite |
|---|---|---|
| Longueur | 61,9 km, 1,50 fois le vol d'oiseau | 1,15 à 1,6 |
| Plus long passage tout droit | 1 450 m, au bord du Grand Vallon | 2 000 m |
| Part qui suit un fil | 85 % (Durance 41 %, Sasse 22 %, Luye 19 %, Grand Vallon 9 %) | 60 % au moins |
| Traversées de ville | aucune | 20 % |
| Lieux remarquables | 17, en 16 endroits : un tous les 3,9 km | un tous les 15 km |
| Plus long passage sans lieu | 13,0 km, du parc Galleron au château de Tallard | 30 km |

La route couvre un seul tronçon de `reseau.json`, Gap → Sisteron (route 25, « Le Gapençais ») : du km 0 au km 61,9.

## Les virages, corrigés

La première version du tracé tournait 57 fois de plus de 30 degrés, jusqu'à 88 degrés au bord de la Luye, et le test « the trace never turns by more than
30 degrees » la refusait. Les coudes ont été adoucis par programme, sans redessiner la route. Le plus fort virage est maintenant de 28 degrés. La nouvelle
ligne passe à 27 m au plus de l'ancienne et perd 0,3 km. Les carreaux demandés sont les mêmes : aucun n'a été refait, ajouté ni retiré.
La ligne, le budget, les images et les kilomètres de ce rapport sont ceux du nouveau tracé.

## Le profil du vol

Regardé sur `controle.jpg` et relu point par point. Le vol va de 473 à 958 m, environ 780 m de montée en tout.

- **Aucun pic isolé**, donc ni grue ni antenne. Les bosses sont le relief : le coteau de Claret et d'Astoin (km 28 à 31,3), la crête boisée avant Melve (km 32,4),
  le plateau de Melve et le point haut (km 34,1), l'éperon juste avant La Motte-du-Caire (km 36,6), Valernes (km 51,2).
- **Aucune marche** : la pente du vol ne dépasse jamais 15 m pour 100 m, la limite de la fabrique.
- **Une bosse serrée**, du km 32,3 au km 32,8, juste avant Melve : après une crête de 856 m aux arbres de 17 à 24 m, le vol descend de 885 à 854 m, puis remonte
  aussitôt. C'est la cassure de pente la plus forte de la route : −9 m, puis +11 m, d'un point de 100 m au suivant. Elle tient la règle.
- **Une plongée**, du km 34,1 au km 35,4 : le sol descend plus vite que l'abeille. Elle passe à 93 m au-dessus du sol au km 34,84, le plus haut
  de la route, et reste à plus de 60 m du km 34,25 au km 35,2.
  Ailleurs, elle est le plus souvent à moins de 45 m ; la hauteur médiane est de 26 m.

## Ce qui est fabriqué

| | |
|---|---|
| Ligne | 620 points ; 64 communes, 62 reliefs, 51 bâtiments, 36 eaux |
| Emplacements d'objets | 230 (60 berges, 12 toits, 158 arbres), au moins 101 demandés ; plus grand écart 1 500 m, à partir du km 34,1 |
| Carreaux | 204, tous faits pour cette route, aucun partagé avec une ligne de `dev` |
| Carrés lointains | 61 : 30 faits, 31 partagés avec `lyon-valensole` |
| Poids ajouté | 20,6 Mo (20,2 de carreaux, 0,4 de lointain), soit **0,33 Mo par km** |
| Carreau le plus lourd | `944_6389`, à Gap : 246 Ko |
| Durées | carreaux : 56 min, en un seul essai, soit 54 s par km ; ligne refaite après les virages : 45 s, les données étant déjà là |

LiDAR HD : complet, aucun trou comblé, aucun arbre inconnu.

## Les gares

Trois villages pour 61,9 km, tous les 18,5 à 23,4 km ; le tableau est dans la feuille de route. `node outils/villages.mjs gap-sisteron --controle` : « 3 villages, every check holds ».

| | En bas | Entre deux | En l'air | Une même sorte | Sortes différentes |
|---|---|---|---|---|---|
| Obtenu | 67 % (2) | 33 % (1) | 0 % (0) | une fois | 3 |
| Règle, 2 ou 3 villages | — | — | aucun, sauf si rien d'autre ne tient | une fois | toutes différentes |

- **Les sortes** sont toutes celles que l'outil propose.
- **Les voisins** : le dernier village est dans les arbres (`canopy`), comme le dernier de `grenoble-sisteron`, qui arrive au même nœud ; le premier de `sisteron-valensole` est sur pilotis.
  Aucune route n'arrive à Gap.
- **Ce qui n'a pas tenu** : une gare à Châteaufort (km 45,4). Du km 41,6 au km 45,6, presque tout ce qui tient est sur l'eau ou en l'air ; l'eau y est déjà prise par le lac de Curbans et par Sisteron.
- **Vues de dessus, toutes regardées** : à La Motte-du-Caire, la maison 7 est seule sur l'autre rive.
- **À Pommeraie-au-Miel, la gare a reculé de 80 m**, du mètre 18 600 au mètre 18 520. La potence était à 4 m du quai, sans rien entre les deux : le moteur ne dessine pas de passerelle pour
  une barge. Elle touche maintenant le quai, et aucune maison n'est plus sous le tube. Même sorte ; vue dans le jeu.
- **Les arbres** : un outil d'atelier, hors du dépôt, qui compare chaque plancher aux cimes et aux toits tels que le moteur les dessine, ne trouve aucun plancher dedans. L'outil du dépôt, seul, ne le voit pas pour une clairière ou une corniche.
- **Pas vérifié** : les villages n'ont été vus que de dessus, pas dans le jeu. L'absence d'un lieu réel du même nom n'a pas été cherchée.
- **Aucune sorte neuve** proposée, aucun emblème.
- **La ligne pour `SOURCES.md`** : « `gap-sisteron/villages.json`, `sites.json` : villages inventés pour Hyperbzz ; places calculées depuis les carreaux par `outils/villages.mjs` ».
- **Pour `reseau.json`** : Gap → Sisteron, état et kilomètres inchangés, 61,9 km.

## Le budget du moteur

Remesuré par `budget-ligne.mjs` au pas de 100 m, sur le nouveau tracé et le moteur de `dev` repris : 619 lieux, sur cinq tailles d'écran, puis 145 lieux
pendant qu'un niveau de détail en remplace un autre. **0 vue au-dessus** de 450 000 triangles ou de 150 appels.

| Pire vue | Valeur | Où |
|---|---|---|
| Triangles | 390 192 | km 52,4, carreau `935_6355`, ordinateur et téléphone couché : les bois du Sasse sous Valernes |
| Appels de dessin | 141 | km 36, carreau `940_6365`, ordinateur et téléphone couché : La Motte-du-Caire |

L'appel de dessin est la mesure la plus proche de sa limite : il en reste 9.

## Ce qui se voit dans le jeu

Dix images prises au moteur (km 0, 13,7, 18,3, 22,9, 36, 45,1, 50,9, 52,4, 60,8 et 61), toutes regardées ; six sont ici. Aucun bâtiment flottant, aucun
trou dans le sol proche, aucune erreur de console.

| Image | Ce qu'on voit |
|---|---|
| `km-014.jpg` (km 13,7) | Le château de Tallard sur son rocher, à droite, et la vallée de la Durance |
| `km-018.jpg` (km 18,3) | Le lac de Curbans dans sa longueur ; des arbres bas dans l'eau |
| `km-045.jpg` (km 45,1) | Le Sasse avant Châteaufort, sous une pente nue ; un lit de graviers dessiné plein d'eau, avec des arbres dedans |
| `km-051.jpg` (km 50,9) | Valernes, le village perché |
| `km-052.jpg` (km 52,4) | L'endroit le plus lourd : les bois au bord du Sasse et la falaise ; à gauche de l'abeille, une pointe verte qui n'existe pas |
| `km-061.jpg` (km 61) | L'arrivée sur Sisteron : le rocher de la Baume à gauche, la citadelle sur sa crête à droite |

Trois défauts du moteur, hors de ce qu'une route a le droit de modifier :

1. **Des arbres dans l'eau** (surtout aux km 12, 18, 19, 21, 23 à 26 et 48) : le moteur remplit d'eau les surfaces que l'IGN dit intermittentes, donc les
   graviers et les îles boisées de la Durance et du Sasse ; 5 715 arbres isolés sur 101 935 sont dans une surface d'eau, dont 3 932 dans une intermittente.
2. **Des rubans clairs sur les larges rivières** (km 18,3, 22,9, 52,4 et 61) : sans doute la bande de berge dessinée sous l'axe du cours d'eau, qui perce la
   surface de l'eau.
3. **Le bord du relief lointain** : au km 36, il se montre derrière deux montagnes comme un mur gris, avec un peu de ciel dessous ; la pointe verte
   du km 52,4 a sans doute la même cause, car les carreaux n'ont là aucun pic et leurs bords se joignent.

Proposition : dessiner en graviers secs les surfaces intermittentes, comme les ruisseaux intermittents le sont déjà ; ne pas dessiner la bande de berge
d'un axe qui passe dans une surface d'eau ; en montagne, prolonger le relief lointain sous les derniers carreaux. Aucun carreau ne serait à refaire.

Les fausses tours des Mées ne sont pas sur cette route : elles sont au sud de Sisteron, sur `sisteron-valensole`.

## Choix de l'agent

- Tout le tracé, et d'abord le détour par Melve, La Motte-du-Caire et le Sasse, au lieu de suivre la Durance et l'autoroute par Le Poët.
- Aucune traversée de ville déclarée : Gap se quitte par la Luye, et la route s'arrête à l'entrée de Sisteron.
- Les virages adoucis par programme, au lieu d'un nouveau dessin.
- Ni un arbre ni un carreau corrigé à la main pour cacher les défauts ci-dessus.
- L'image de Sisteron est au km 61 : la page de mesure ne part pas plus loin que le km 60,8.

Aucune droite n'a eu besoin d'une ligne dans `ALLOWED`.

## Doutes

- La citadelle de Sisteron passe à droite, à 221 m : l'effet de l'arrivée reste à juger en vol.
- La bosse du km 32,4, avant Melve, reste à sentir en vol.
- Châteaufort (km 45,4) compte pour un lieu, mais ne se voit presque pas en passant : c'est la cluse qu'on voit. Sans lui, le rythme tient : 14,5 km de
  La Motte-du-Caire à Valernes.
- Du km 34,1 au km 35,4, l'abeille vole haut : c'est la limite de pente de la fabrique qui l'y tient.
- Les châteaux et les villages ont les fenêtres et les étages des immeubles : à Tallard, le château ressemble à une résidence. Cela vaut pour tout le réseau.

## Ce qui n'est pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone. Entre les dix images, seuls les chiffres ont été contrôlés.
- Le bord du relief lointain n'a été cherché que sur ces dix images : il peut se voir ailleurs dans la montagne.
- La cathédrale de Gap ne se reconnaît pas dans l'image du départ (km 0). Les autres lieux, sauf Tallard, le lac de Curbans, le lac de Saignon (vu avant
  la correction des virages), Valernes et la citadelle, n'ont été vus que sur la carte.
- Les images sont en rendu logiciel, de jour : ni nuit, ni pluie. Leurs temps d'image ne disent rien d'un téléphone.
- Les causes des défauts 2 et 3 sont déduites, pas essayées. Le compte des arbres dans l'eau date d'avant la correction des virages ; les carreaux n'ont pas changé.
- Aucune photo aérienne n'a été comparée au jeu.

## À reporter dans les fichiers communs

- `referentiel/SOURCES.md` : le paragraphe `gap-sisteron/`, depuis `referentiel/lignes/gap-sisteron/sources.md` ; les totaux de `carreaux/` et `lointain/`
  (+ 204 et + 30).
- `referentiel/reseau.json` : Gap → Sisteron, à passer à l'état fait ; 61,9 km tracés pour 44,0 inscrits.
- `docs/passation.md` : l'état de la route, et les trois défauts du moteur.
- Les traductions : les noms des lieux, si le jeu les affiche.
- `sisteron-valensole`, en cours, demande 8 carreaux en commun avec cette route, autour de Sisteron. La seconde à fusionner doit garder ceux de la première.
