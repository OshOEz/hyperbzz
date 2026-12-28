# Rapport de `gap-sisteron`

**La route n'est pas prête : `node outils/check.mjs` est rouge.** Un seul test échoue, mais c'est une faute du tracé : 57 de ses 459 points
tournent de plus de 30 degrés (voir « La faute à corriger »). Le reste est fait : ligne, 204 carreaux, 30 carrés lointains, documents ; `make.py trace` ne
reproche rien, car il ne mesure pas les virages, et aucune vue ne dépasse le budget du moteur.

Un second défaut se voit dans le jeu, sur la Durance et sur le Sasse : des arbres au milieu de l'eau. Il vient de la façon de dessiner les lits de
graviers, pas du tracé : voir « Ce qui se voit dans le jeu ».

L'idée : quitter la Durance et son autoroute par une porte dérobée, passer derrière la montagne, descendre la vallée du Grand Vallon puis
du Sasse, et ne retrouver la Durance que pour l'entrée de Sisteron.

## Les mesures du contrôle (`make.py trace`)

| Mesure | Valeur | Limite |
|---|---|---|
| Longueur | 62,2 km, 1,51 fois le vol d'oiseau | 1,15 à 1,6 |
| Plus long passage tout droit | 1 500 m | 2 000 m |
| Part qui suit un fil | 85 % (Durance 41 %, Sasse 22 %, Luye 19 %, Grand Vallon 9 %) | 60 % au moins |
| Traversées de ville | aucune | 20 % |
| Lieux remarquables | 17, en 16 endroits : un tous les 3,9 km | un tous les 15 km |
| Plus long passage sans lieu | 13,2 km, du parc Galleron au château de Tallard | 30 km |

La route couvre un seul tronçon de `reseau.json`, Gap → Sisteron (route 25, « Le Gapençais ») : du km 0 au km 62,2.

## La faute à corriger

Le test « the trace never turns by more than 30 degrees » (`commun/line.test.ts`) refuse la route. Le tracé suit de près les méandres avec un point tous
les 135 m environ : les coudes y sont des angles vifs. Les trois lignes déjà publiées n'ont aucun virage au-dessus de 30 degrés.

| Où | Virages de plus de 30 degrés | Le pire |
|---|---|---|
| La Luye, km 0 à 11,4 | 21 | **88 degrés au km 2,5** ; 69 au km 5,1 ; 67 au km 6,1 ; 58 au km 3,9 |
| La Durance et Tallard, km 11,4 à 28,1 | 11 | 45 degrés aux km 13,1 et 24 |
| Melve et le Grand Vallon, km 28,1 à 42 | 2 | 66 degrés au km 37,4, en entrant dans la vallée |
| Le Sasse et Valernes, km 42 à 54,7 | 15 | 64 degrés aux km 46 et 51,3 ; 59 au km 52,5 |
| La Durance, km 54,7 à 62,2 | 8 | 50 degrés au km 55 |

**Le tracé n'a pas été redessiné** : la consigne était de s'arrêter devant une vraie faute et de la dire. Une correction a été essayée à part, sans rien
modifier : couper deux fois chaque coin au quart. Le plus fort virage tombe à 27,1 degrés, la ligne passe à 19,7 m au plus des anciens points, et perd
environ 550 m (0,9 %). La route reste donc la même. Il faudra alors relancer `make.py trace` et la ligne, puis les carreaux (presque tous gardés, un ou
deux peuvent changer), le budget et les images, et revoir les kilomètres. Les chiffres de ce rapport sont ceux du tracé actuel.

## Le profil du vol

Regardé sur `controle.jpg` et relu point par point. Le vol va de 473 à 957 m, environ 760 m de montée en tout.

- **Aucun pic isolé**, donc ni grue ni antenne. Les quatre bosses sont le relief : le coteau de Claret et d'Astoin (km 28 à 31,5), le plateau de Melve
  et le point haut (km 34), l'éperon juste avant La Motte-du-Caire (km 36,7), Valernes (km 51,4).
- **Aucune marche** : la pente du vol ne dépasse jamais 15 m pour 100 m, la limite de la fabrique.
- **Une plongée**, du km 34,3 au km 35,6 : le sol descend plus vite qu'elle. Elle passe à 91 m au-dessus du sol au km 35, le plus haut de la route.
  Ailleurs, elle est le plus souvent à moins de 45 m.

## Ce qui est fabriqué

| | |
|---|---|
| Ligne | 623 points ; 64 communes, 63 reliefs, 51 bâtiments, 37 eaux |
| Emplacements d'objets | 230 (71 berges, 12 toits, 147 arbres), au moins 101 demandés ; plus grand écart 1 361 m, à partir du km 29,8 |
| Carreaux | 204, tous faits pour cette route, aucun partagé avec une ligne de `dev` |
| Carrés lointains | 61 : 30 faits, 31 partagés avec `lyon-valensole` |
| Poids ajouté | 20,6 Mo (20,2 de carreaux, 0,4 de lointain), soit **0,33 Mo par km** |
| Carreau le plus lourd | `944_6389`, à Gap : 246 Ko |
| Durées | dernier essai de la ligne : 3 min ; carreaux : 56 min, en un seul essai, soit 54 s par km |

LiDAR HD : complet, aucun trou comblé, aucun arbre inconnu.

## Le budget du moteur

Mesuré par `budget-ligne.mjs` au pas de 100 m : 622 lieux, sur cinq tailles d'écran, puis 147 lieux pendant qu'un niveau de détail en remplace un autre.
**0 vue au-dessus** de 450 000 triangles ou de 150 appels.

| Pire vue | Valeur | Où |
|---|---|---|
| Triangles | 404 064 | km 23,1, carreau `937_6372`, ordinateur 1280 × 800 : la Durance et ses bois |
| Appels de dessin | 144 | km 36,2, carreau `940_6365`, ordinateur et téléphone couché : La Motte-du-Caire |

L'appel de dessin est la mesure la plus proche de sa limite : il en reste 6.

## Ce qui se voit dans le jeu

Dix images prises au moteur, toutes regardées ; six sont ici. Aucun bâtiment flottant, aucun trou, aucune erreur de console.

| Image | Ce qu'on voit |
|---|---|
| `km-014.jpg` (km 13,8) | Le château de Tallard sur son rocher, à droite, et la vallée de la Durance |
| `km-018.jpg` (km 18,5) | Le lac de Curbans dans sa longueur ; des arbres bas dans l'eau |
| `km-023.jpg` (km 23,1) | L'endroit le plus lourd : la Durance ; des arbres dans l'eau, des lambeaux clairs au milieu |
| `km-045.jpg` (km 45,3) | Le Sasse avant Châteaufort, sous une pente nue ; un lit de graviers dessiné plein d'eau, qui remonte un peu sur la berge de gauche |
| `km-051.jpg` (km 51,1) | Valernes, le village perché |
| `km-061.jpg` (km 61,1) | L'arrivée sur Sisteron : le rocher de la Baume, et la citadelle au loin, au bord droit |

Trois défauts, tous hors de ce qu'une route a le droit de modifier :

1. **Des arbres dans l'eau.** 5 715 arbres isolés sur 101 935 (5,6 %) sont dans une surface d'eau de la BD TOPO ; sur `lyon-valensole`,
   déjà publiée, la même mesure donne 25 620 sur 1 019 158 (2,5 %). Plus des deux tiers sont dans une surface **intermittente**
   (3 932) : ce sont les graviers et les îles boisées de la Durance et du Sasse, où des arbres poussent vraiment. Or `waters`, dans
   `moteur/src/build/ground.ts`, remplit d'eau toutes les surfaces, sans regarder si elles sont permanentes ; il ne le fait que pour les lignes. Le pire
   se voit aux km 12, 21, 23 à 26 et 48. Les 1 783 autres sont dans une eau permanente, au lac de Curbans (km 18 et 19) et sur la Durance surtout.
   Au km 35,4, le petit lac de Saignon en montre aussi.
2. **Les graviers du Sasse passent pour une large rivière**, pour la même raison (km 45,3). La vallée perd ce qui la distingue.
3. **Des lambeaux clairs au milieu des larges rivières** (km 18,5, 23,1 et 61,1). Explication probable, non essayée : c'est la bande de berge
   dessinée sous l'axe du cours d'eau (0,12 m au-dessus du relief), qui perce la surface d'eau (0,20 m).

Proposition : que le moteur dessine en graviers secs les surfaces intermittentes, comme il le fait déjà pour les ruisseaux intermittents, et qu'il
ne dessine pas la bande de berge d'un axe qui passe dans une surface d'eau. Aucun carreau ne serait à refaire.

## Choix de l'agent

- Tout le tracé, et d'abord le détour par Melve, La Motte-du-Caire et le Sasse, au lieu de suivre la Durance et l'autoroute par Le Poët.
- Aucune traversée de ville déclarée : Gap se quitte par la Luye, et la route s'arrête à l'entrée de Sisteron.
- Ni un arbre ni un carreau corrigé à la main pour cacher les défauts ci-dessus.
- L'image de Sisteron est au km 61,1 : la page de mesure ne part pas plus près du bout de la ligne.

Aucune droite n'a eu besoin d'une ligne dans `ALLOWED`.

## Doutes

- La citadelle de Sisteron est petite et au bord de l'image au km 61,1. Au-delà, elle passe à droite, à environ 225 m : l'effet de l'arrivée reste à juger en vol.
- Aux km 34,3 à 35,6, elle vole haut : le passage le moins proche du sol, sous la limite de pente de la fabrique.
- Les châteaux et les villages ont les fenêtres et les étages des immeubles : à Tallard, le château ressemble à une résidence. Cela vaut pour tout le réseau.

## Ce qui n'est pas vérifié

- La correction des virages n'est qu'un calcul : elle n'est passée ni par `make.py trace`, ni par la fabrique, ni par les tests.
- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone. Entre les dix images, seuls les chiffres ont été contrôlés.
- La cathédrale de Gap n'est pas dans l'image du départ (km 0) ; je n'ai pas cherché d'où elle se voit. Les autres lieux, sauf Tallard, le
  lac de Curbans, Saignon, Valernes et la citadelle, n'ont été vus que sur la carte.
- Les images sont en rendu logiciel, de jour : ni nuit, ni pluie. Leurs temps d'image ne disent rien d'un téléphone.
- L'explication des lambeaux clairs vient de la lecture du code, pas d'un essai.
- Aucune photo aérienne n'a été comparée au jeu.

## À reporter dans les fichiers communs

- `referentiel/SOURCES.md` : le paragraphe `gap-sisteron/`, depuis `referentiel/lignes/gap-sisteron/sources.md` ; les totaux de `carreaux/` et `lointain/`
  (+ 204 et + 30).
- `referentiel/reseau.json` : Gap → Sisteron, à passer à l'état fait une fois les virages corrigés ; 62,2 km tracés pour 44,0 inscrits.
- `docs/passation.md` : l'état de la route, et le défaut des surfaces d'eau intermittentes.
- Les traductions : les noms des lieux, si le jeu les affiche.
- `sisteron-valensole`, en cours, demande 8 carreaux en commun avec cette route, autour de Sisteron. La seconde à fusionner doit garder ceux de la première.
