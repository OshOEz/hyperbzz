# Relecture de `clermont-saint-etienne`

Relu le 2026-12-28, sur le diff `origin/dev...HEAD`. **Verdict : à corriger.** Le tracé est bon et les mesures du rapport sont justes. Il reste un trou dans
le relief, juste sous la ligne, et l'épingle de Vertolaye.

## Critique

1. **Km 10,14 : un trou de 125 m de profondeur sous l'abeille**, à La Roche-Blanche, entre des maisons. Carreau `710_6511`, relief au pas de 5 m, deuxième rang depuis le nord
   (y = 6 511 995) :

   | x | 710 085 | 710 090 | 710 095 | 710 100 | 710 105 | 710 110 | 710 115 |
   |---|---|---|---|---|---|---|---|
   | Rang du dessus | 482,3 | 482,6 | 482,7 | 482,7 | 482,7 | 482,8 | 482,7 |
   | **Le rang** | 482,3 | **357,2** | **405,7** | **421,5** | **469,0** | 484,7 | 485,0 |
   | Rang du dessous | 482,0 | 482,1 | 482,3 | 482,4 | 482,5 | 482,5 | 482,6 |

   - La ligne passe dessus, de s = 10 130 à 10 145. Le trou fait environ 25 m sur 10 m.
   - **Il se voit dans le jeu** : au km 9,95, une fosse brune aux parois verticales s'ouvre derrière une maison, à droite de la ligne. Le rapport écrit deux fois « aucun
     trou du relief » : c'est faux.
   - Le défaut est déjà dans la réponse de l'IGN : sans doute son −9999 mélangé aux points voisins, dans une fissure entre deux levés (cause déduite, non prouvée). `mend` ne comble que ce qui
     est sous −50 m, donc il laisse passer 357 m.
   - Remède : corriger à la main les quatre points (482,3 ; 482,5 ; 482,5 ; 482,6, la moyenne des rangs voisins), et regarder les deux suivants, trop hauts d'environ 2 m.
     L'inscrire au tableau des corrections de `sources.md`, puis reprendre le rapport. `limoges-clermont` et les autres routes n'utilisent pas ce carreau.
   - **À trancher par l'agent principal** : la fabrique devrait refuser ou combler un point plus bas de plus de 20 m que ses voisins des deux côtés. D'autres routes peuvent porter le même trou.
   - J'ai cherché le même défaut dans les 495 carreaux : c'est le seul. Les autres creux de moins de 4 points font 16 m au plus ; ce sont des ravins et des lits de rivière.

## Important

1. **Km 82,3 à 82,6 : l'épingle de Vertolaye.** Remesurée : 159 degrés entre les caps de s = 82 400 et 82 700, dont 93 en 100 m. L'abeille revient à 121 m de son propre passage.
   Ce n'est pas la rivière qui tourne : la Dore continue vers le sud, c'est le tracé qui la quitte trop tard. Le rapport le dit et ne le corrige pas.
   - Remède : quitter la Dore vers s = 82 100 (3,7037 ; 45,6439) et rejoindre par une courbe la montée de s = 82 850 (3,70622 ; 45,64334) ou plus haut. La route perd environ 500 m.
   - Refaire ensuite la ligne, puis les carreaux, et retirer ceux que la ligne ne demande plus. Les kilomètres qui suivent changent dans la feuille de route, `sources.md` et le rapport.

## Mineur

1. **Km 89,5 à 93,1 : la montée à Pierre sur Haute se fait loin du sol**, jusqu'à 230 m au km 92,1. En tout, 12 % de la route est à plus de 60 m du sol, et 7,9 km à plus de 100 m. C'est la pente
   de 15 % de la fabrique. Si le tracé est repris au km 82, une montée plus longue dans le vallon est à essayer.
2. **Km 98,8 : la cascade de Chorsin** est survolée à 185 m du sol. La feuille de route promet « l'eau qui quitte le plateau » : on ne la verra guère.
3. **Km 82,7 à 83,5 : la grande usine de Vertolaye** longe la ligne sur 800 m. Ni la feuille de route ni le rapport n'en parlent.
4. **Km 67,3 : l'usine avant le Pont du Diable.** Le rapport la dit, pas la feuille de route.
5. **Km 94 : la feuille de route annonce « les installations militaires »**. Dans le jeu, ce sont quelques bâtiments à toit rouge ; rien ne les distingue d'un hameau.
6. **Km 161,6 : « Tour du Crêt Maréchal »** est un nom fait par l'agent pour un bâtiment sans nom, au bord d'une zone d'activités. Le retirer des lieux ne ferait rien perdre au rythme.
7. **Km 154 à 164 : la partie la plus faible.** Des segments presque droits d'un point à l'autre, sur des lotissements et des zones d'activités. Le contrôle l'accepte.
8. **Km 89,9 à 104,9 : les nuages à hauteur de vol.** Confirmé dans `sky.ts` : altitude absolue, de 1 050 à 1 500 m. C'est un défaut du moteur, pas de la route.
9. **`referentiel/reseau.json`** : la ligne du tronçon n'est pas à jour. La section 7 du chef le permet à la route ; le cahier du traceur l'interdit. Au chef de l'écrire.
10. **Les gares** : le rapport ne dit pas qu'elles restent à poser. Elles viennent après cette relecture, avant la PR ; je ne les compte pas comme un défaut. Les poser après les deux corrections.

## Ce que j'ai vérifié

- **Le contrôle** : `make.py trace` ne reproche rien et redonne les chiffres du rapport : 166,1 km, 1,54 fois le vol d'oiseau, 1 900 m tout droit au plus, 72 % sur les fils
  (66 % avec les villes), 12,8 km de ville, 52 lieux en 49 endroits, 10,8 km au plus sans lieu.
- **Les nœuds** : 5 degrés à `clermont` (119 puis 124), 14 degrés à `saint-etienne` (158 puis 172). Les deux sont sous 30 degrés, et les deux bouts sont ceux de `noeuds.json`.
- **La carte, en sept morceaux** : ce n'est pas une règle posée sur la carte. L'Allier, le Miodet, la Dore, le Vizézy, le canal et le lac de Grangent se lisent bien ; Gergovie, Busséol et Pierre
  sur Haute donnent le relief. Tout est varié jusqu'au lac.
- **Les beaux lieux laissés de côté**, à 5 km ou moins : le site du plateau de Corent (2,2 km du km 25,3), la Sainte-Chapelle de Vic-le-Comte (4 km du km 27,2), le bourg de Chambles (environ 1 km du
  km 153,2). Aucun ne vaut de refaire le tracé. Le château des Martinanches est juste au-delà (5 km du km 53,9).
- **Dix lieux tirés au hasard** : l'abbaye de Beaumont, le pont des Pèdes, le puy de Saint-Romain, le moulin de Garret, l'église d'Olliergues, celle de Vertolaye, la cascade de Chorsin, le pont d'Amoin,
  le Châtelet, la tour du Crêt Maréchal. Noms, natures et distances sont ceux de l'IGN ; les remarques sont aux points 2, 3 et 6.
- **Le vol**, refait par un programme à part, tous les 5 m : au plus bas à 5,6 m du sol (km 152,3), 35 m de hauteur médiane, 15 % de pente au plus. Aucun arbre isolé ne touche la ligne.
- **Les carreaux** : les 495 et les 93 carrés lointains sont là. Les bords de même pas se joignent tous ; ceux dont le pas change (5 m contre 10 m) sont laissés à `check.mjs`.
- **Les images** : 22 des images du traceur, et six nouvelles entre les km 9,95 et 10,1. Aucune erreur de console.
- **Le budget**, recompté au pas de 100 m : 0 vue au-dessus. Du km 50 au km 60, 389 505 triangles (km 55,6) et 126 appels ; du km 75 au km 85, 355 154 triangles et 135 appels (km 81,5).
  Les deux pires vues du rapport sont retrouvées au chiffre près.
- **Le diff** : 573 fichiers, tous ajoutés, tous permis par la section 7 du chef : 495 carreaux, 61 carrés lointains, 8 fichiers de ligne, 9 de documents (1,3 Mo). Aucun chemin personnel,
  aucun nom de machine, aucun nom de personne hors des noms de lieux de l'IGN. Les sources sont dites, avec leurs dates.

## Ce que je n'ai pas vérifié

- La route n'a pas été volée d'un bout à l'autre. L'arrivée, après le km 164,9, n'a pas été vue.
- Les captures ont été faites avec le moteur déjà construit par le traceur, sans le refaire.
- `check.mjs` n'a pas été relancé.
- La marge sous les bois et sur les toits (40 m en tout, 3,9 m au plus près) est celle du rapport, pas recomptée.
- Le budget hors des km 50 à 60 et 75 à 85 : lu dans le journal du traceur, pas recompté.
- La place exacte de Chambles : prise de mémoire, elle ne sert qu'à l'ordre de grandeur.

**À corriger.**

# Seconde relecture

Relu le 2026-12-29, sur le commit `0a88e31b`. **Verdict : approuvée.** Aucun défaut critique, aucun défaut important. Les kilomètres sont ceux de la route refaite : après le km 82,
0,7 de moins que plus haut.

## Les défauts de la première relecture

| Défaut | État | Mesure |
|---|---|---|
| Critique, km 10,14 : le trou du relief | **Corrigé** | `710_6511`, rang y = 6 511 995 : 482,3 ; 482,5 ; 482,5 ; 482,6 m, entre 482,1 et 482,8 m aux rangs voisins. Les images des km 10,03 et 10,1 ne montrent plus de fosse. Les deux points suivants restent 2 à 2,5 m trop hauts : couture dite dans `sources.md`, invisible dans ces images |
| Important, km 82,3 : l'épingle de Vertolaye | **Corrigé** | Une seule courbe, toujours du même côté : 23 degrés en 100 m au plus, de s = 81 900 à 82 700. L'abeille ne revient plus près de son passage : le seul endroit qui le fait encore est un méandre de la Dore (km 74,1 à 74,7) |
| Mineurs 3 à 6 | Corrigés | Les deux usines et Pierre sur Haute sont dites dans la feuille de route ; la tour du Crêt Maréchal est retirée |
| Mineurs 1, 2, 7 et 8 | Restent, et le rapport le dit | Voir plus bas |
| Mineur 9 : `reseau.json` | Reste à écrire | Au chef, avec 165,4 km |
| Mineur 10 : les gares | Fait | Huit villages, relus plus bas |

## Critique

Aucun.

## Important

Aucun.

## Mineur

1. **Km 88,9 à 92,5 : la montée loin du sol**, 230 m au plus haut (km 91,45). Inchangé.
2. **Km 98,1 : la cascade de Chorsin**, survolée à 193 m du sol. La feuille de route le dit maintenant.
3. **Km 153 à 164 : la partie la plus faible.** Inchangé, dit dans la feuille de route.
4. **Km 89,2 à 104,3 : les nuages à hauteur de vol.** Défaut du moteur.
5. **Km 91,4 à 95,7 : 4 309 m sans emplacement d'objet.** Recompté. Le village du km 93,3 le coupe. À l'agent principal de dire si c'est trop.
6. **Km 0 : le village de Clermont est serré.** La maison 6 déborde du toit et n'a que 0,3 m de vide au point le plus bas ; la passerelle fait 18 m, au-dessus des arbres de la rue. Les tests
   passent. C'est à regarder dans le jeu en premier.
7. **Km 24,6 et 148,8 : deux gares sont juste de l'autre côté de la limite de la commune citée**, qui suit la rivière : la première est à Mirefleurs, à 1 m des Martres-de-Veyre ; la seconde à
   Saint-Just-Saint-Rambert, à 80 m de Chambles. La règle (la commune à moins de 3 km le long de la ligne) est tenue ; rien à refaire.
8. **`km-030.jpg` montre encore « 166,1 km »** dans son panneau. Le rapport le dit ; ni la vue ni le kilomètre n'ont changé.

## Les gares et les villages, lus en entier

- `villages.mjs --controle` : « 8 villages, every check holds ». Les écarts vont de 16,6 à 24,8 km. 38 % en bas, 50 % entre deux, 13 % en l'air, sept sortes : dans la fourchette. Un seul écart à la
  proposition de l'outil, à Clermont, et sa raison est écrite.
- **Les sortes** : jamais deux fois la même de suite. Le dernier village est `barge`, le premier de `saint-etienne-vienne` est `clearing`. À Clermont, aucune route finie n'arrive encore : le dernier
  village de `limoges-clermont` ne devra pas être `roofs`.
- **Les noms** : uniques parmi les 102 noms de toutes les routes, faites ou en cours. Aucun n'est un nom de lieu habité ou de lieu-dit de la BD TOPO, aucun ne porte un nom de personne ou de marque. L'arrivée
  recopie bien le premier village de `saint-etienne-vienne`.
- **Les communes** : demandées à l'IGN au point de chaque gare. Sept sur neuf sont la commune même, arrivée comprise ; les deux autres sont au point 7.
- **Les huit vues de dessus**, refaites et regardées : aucun plancher dans un autre, dans un mur ou sur une route qu'il boucherait. La seule remarque est au point 6.

## Ce que j'ai vérifié

- **Les nœuds** (`raccords.py`) : 5 degrés à `clermont` (119 puis 124), 14 degrés à `saint-etienne` (158 puis 172). Sous 30 degrés ; le rapport les dit.
- **`make.py trace`** ne reproche rien et redonne les nombres du rapport : 165,4 km, 1,53 fois le vol d'oiseau, 1 850 m tout droit au plus, 70 % sur les fils, 9,4 km de ville, 51 lieux en 49 endroits,
  10,8 km au plus sans lieu. Aucun lieu n'est manqué dans les passages refaits.
- **Le vol**, recalculé tous les 5 m sur toute la route : de 5,5 m (km 151,6) à 230 m du sol, 35 m de médiane, 15 % de pente au plus, 4 111 m de montée. Aucun arbre isolé à moins de 5 m sous la ligne. Dans un
  bois, elle ne passe sous la hauteur médiane qu'au Petit Mauzun (km 46,3), de 0,6 m. Aucun toit traversé. La seule marche du sol est le barrage de Grangent (38 m, km 148,7).
- **Les passages refaits**, comparés à l'ancienne ligne : la courbe de Vertolaye passe de 26 à 40 m du sol, et à 10 m au moins au-dessus des arbres ; à Saint-Rambert (km 142,8 à 143,5), de 21 à 56 m. Ailleurs, la ligne n'a
  bougé que de 29 m au plus.
- **Les trous du relief**, cherchés de nouveau dans les 491 carreaux : aucun. Les six creux ou pics de plus de 25 m sont le barrage et des pentes raides au bord d'un carreau.
- **Les images** : cinq des six sont les captures faites après la reprise, au bit près, et leur panneau dit 165,4 km. La carte et le contrôle sont ceux de la route actuelle.
- **Le budget**, recompté du km 81,5 au km 84 : 0 vue au-dessus, 338 785 triangles et 135 appels au plus.
- **Les nombres** : carreaux (491, dont 481 nouveaux), lointain (93, dont 36), poids (34,7 Mo), sources et dates, emplacements (574) : justes.
- **Le diff** avec `origin/dev` : 537 fichiers, tous ajoutés, tous permis par la section 7 du chef. Aucun chemin personnel, aucun nom de machine, aucun nom de personne hors des noms de lieux de l'IGN. La fusion se
  fait sans conflit.
- **`node outils/check.mjs`** : vert.

## Ce que je n'ai pas vérifié

- La route n'a pas été volée d'un bout à l'autre, et aucun village n'a été vu dans le jeu.
- Je n'ai pas refait d'image : j'ai regardé celles du traceur. L'arrivée, après le km 164,3, n'a pas été vue.
- Le budget hors du km 81,5 au km 84 : lu dans le journal du traceur, fait après la reprise.
- Le nombre d'arbres dans l'eau et la plus petite marge au-dessus des murs : ceux du rapport.

**Approuvée.**
