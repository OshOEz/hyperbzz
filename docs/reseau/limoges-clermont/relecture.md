# Relecture de `limoges-clermont`

**À corriger.** Aucun défaut critique, un défaut important, neuf mineurs. L'important se règle en avançant une gare de 20 m : le moteur d'aujourd'hui refuse de construire le village de Vassivière.
Le tracé, les carreaux, le vol et le budget sont bons, et n'ont pas à être refaits.

Relue le 2026-12-29, sur le diff `origin/dev...HEAD`, au commit `7cf79fbd`.

## Ce qui a été vérifié

| Point | Résultat |
|---|---|
| `make.py trace` | Relancé, aucun reproche, mêmes nombres que le rapport : 218,3 km, 1,55 fois le vol d'oiseau ; 1 950 m tout droit au plus ; 72 % sur un fil ; 5,9 km de ville, 2,7 % ; 70 lieux en 60 endroits ; 14,2 km sans lieu au plus |
| Le tracé sur la carte de l'IGN | Regardé en entier, en neuf morceaux. Ce n'est pas une règle posée sur la carte : il suit les lacs de la Maulde, traverse Vassivière, descend la Creuse, épouse les méandres du Sioulet et de la Sioule, puis passe de puy en puy. Le moins tenu est le plateau, du km 69,7 au km 84,5, comme le dit le rapport, et les prés du km 129 au km 141 |
| Dix lieux tirés au hasard | Barrages de Langleret, de Mont-Larron et de Vassivière, viaduc de la Sioule, prieuré de l'Artige, pont Roby, églises de Saint-Avit-de-Tardes et de Saint-Priest-Taurion, étang de Peyrat, puy de Chateix. Relus par leur clé : nom et nature justes, distance à 10 m près, et ce qu'en dit la feuille de route tient avec la carte |
| Le nœud | `raccords.py` : **5°** à Clermont-Ferrand (119° puis 124°), sous les 30° voulus. Le rapport le dit. Aucune route n'arrive à Limoges |
| Le vol | Recalculé tous les 10 m contre les carreaux : 227 à 1 209 m, 4 420 m de montée, 15 % de pente au plus, 5,5 m du sol au moins, 33,3 m en médiane, 179 m au plus (km 198,35), 7,5 % de la route au-dessus de 60 m. Comme le rapport. Ni trou, ni marche |
| Toits et arbres | `toits.mjs` : **0 toit traversé**. 23 points sur 21 832 sous la cime d'un arbre, soit 230 m ; le pire à 7,8 m sous la cime, au km 184,65. Comme le rapport |
| Les images | Les 34 du traceur, toutes regardées : ni trou, ni bâtiment flottant, ni sol qui manque |
| Le budget | Km 150 à 158, 53 à 54 et 178 à 179 recomptés au pas de 100 m, avec les trois pires vues : **0 vue au-dessus**. 416 890 triangles au km 178,5, 409 237 au km 157,1, 148 appels au km 53,8, exactement comme dans le rapport |
| Les villages | `--controle` : « 11 villages, every check holds ». `planchers.mjs` : aucun plancher dans un arbre ou un toit. Six sortes, jamais deux de suite, `air` puis `roofs` au passage du nœud. Noms uniques dans tous les arbres en cours, sans nom de personne ni de marque. **Mais `boites.mjs` en refuse un**, voir l'important |
| Les onze vues de dessus | Refaites et regardées une à une. La moins bonne est celle de Mérinchal, voir le mineur 3 |
| Le diff | 753 fichiers, que des ajouts, tous dans les dossiers permis : 663 carreaux, 71 carrés lointains, la route et son dossier. 1,3 Mo d'images et de rapport. Aucun nom de personne vivante, chemin personnel ni nom de machine |
| Les sources | Éditions, dates et comptes de `sources.md` conformes à `bilan.py` ; aucune date hors de celles des crédits du jeu. Les trous du LiDAR HD sont dits |
| `node outils/check.mjs` | Relancé sur l'arbre : vert |

## Critiques

Aucun.

## Importants

1. **Km 59,7, village Galerie-de-Cire (`vassiviere`) : le moteur lève une erreur quand il le montre.** `boites.mjs`, qui appelle le vrai `createVillage`, répond « 291 boxes, 280 at most ». Le plafond
   est de 280 dans cette branche et dans `dev` (`moteur/src/scene/village.ts`, `CAP`) ; celui de 320 n'est que dans `feat/collection`. Ni `--controle` ni `check.mjs` ne le voient, et le rapport n'en dit rien.
   **Remède : la gare à 59 720 au lieu de 59 700.** Même sorte, sept maisons, 253 boîtes, aucun plancher dans un arbre, vue au repos à 1,3 m, virage de 1,6°, bord des carreaux à 1 054 m,
   24 960 m jusqu'à Gioux. Refaire ensuite `sites.json`, relancer `--controle` et `boites.mjs`, et reprendre les nombres de la feuille de route et du rapport. À défaut, le rapport doit
   dire que la route n'entre pas en production avant le plafond de 320.

## Mineurs

1. **Km 177,4 : la chartreuse de Port-Sainte-Marie, frôlée à 213 m et passée sous silence.** L'IGN la nomme (« Chartreuse de Port Sainte-Marie », nature « Ruines »), et la ligne passe à 22 m du
   lieu-dit la Chartreuse, au km 177,9. Sa nature n'est pas de celles que le contrôle accepte, mais c'est le seul monument des 14,2 km que le rapport donne pour vides, de Miremont à Montfermy.
   Une phrase dans la feuille de route, comme pour les volcans.

2. **Km 218,3 : la basilique Notre-Dame-du-Port, à 419 m du nœud, n'est citée nulle part.** L'autre grande église de Clermont est trop loin pour compter, et le nœud ne bouge pas. Une phrase suffit.

3. **Km 144,4, Farine-de-Pollen : un village « dans les arbres » presque sans arbres.** Quatre maisons ; la 2 est à 11,8 m au-dessus de la bande du ruisseau ou du chemin, hors de tout feuillage, et l'auberge n'est qu'en partie sur
   un arbre, à 7,8 m. Le rapport dit les quatre maisons, pas ce vide. C'est permis, et `clearing` y suivrait celui de Crocq.

4. **Km 188,3 : le viaduc de la Sioule plonge au fond de la vallée.** Vu sur l'image du km 187,5 : à droite, le tablier descend la pente. L'abeille monte à 157 m du sol sans raison visible. Déjà dit,
   bien mesuré par le rapport ; le remède est dans le moteur ou la fabrique. **À trancher** par l'agent principal : tout grand viaduc coupé par un bord de carreau aura ce défaut.

5. **Km 199,1, au bord du puy de Louchadière : l'abeille frôle les cimes, qui bouchent le bas de la vue.** 0,6 à 0,9 m sous la cime sur trois points ; l'image du km 199,05 n'est que feuillage au premier plan.
   Le rapport ne cite pas cet endroit, alors que c'est l'arrivée au premier volcan.

6. **Km 197,5 à 203,2 : 5 689 m sans emplacement d'objet**, et le vol est à plus de 100 m du sol à quatre reprises entre le km 198 et le km 205. Le rapport le dit et pose la question. Le relief est assez fort pour porter ce passage, mais c'est à juger en volant.

7. **Les noms se répètent** : trois « de-Pollen » (Limoges, Aubusson, Mérinchal), et les trois derniers d'affilée en « Miel » (Anneau-de-Miel, Lave-de-Miel, Cratère-au-Miel). Limoges et Clermont sont fixés ; les autres peuvent
   changer avant la production.

8. **`referentiel/reseau.json` n'est pas touché** : le tronçon y reste `todo`, à 148,7 km. La section 7 du chef le demande maintenant à la route, le cahier l'interdit encore ; le traceur a suivi le cahier et l'a mis dans
   « À reporter ». Au chef de l'écrire : 218,3 km, `built`.

9. **Déjà dits par le rapport, et confirmés sur les images** : les rubans clairs sur l'eau (km 0,6, 28,3, 40, 170,5), le ciel sous les bois lointains (km 58 et 108,7), les barrages qui se lisent mal (km 36,3 et 57,4), les immeubles à la
   place des vieilles villes (km 22,2 et 99,1), les virages serrés de la Sioule (73° au km 177,3). Tout cela est au moteur ou à la rivière.

## Pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un téléphone. Les images sont celles du traceur, regardées mais pas refaites. L'arrivée, après le km 217,4, n'a pas été vue.
- L'erreur du village de Vassivière a été obtenue en appelant le moteur hors du navigateur, pas dans la page.
- Le budget hors des dix kilomètres recomptés est repris du rapport.
- Les beaux lieux manqués ont été cherchés dans l'IGN autour de Limoges, de Vassivière, de Gentioux, d'Aubusson, des gorges de la Sioule, de Pontgibaud, des puys et de Clermont ; ailleurs, sur la carte seulement.
- Les nuages à hauteur de vol (km 197,9 à 208,4) sont repris du rapport : aucune image n'en montre un devant l'abeille.
- Le viaduc a été vu sur une image, pas recalculé. Les cinq fosses ou pics lointains, laissés par le traceur, n'ont pas été relus.
- Un lieu réel du même nom que les villages n'a pas été cherché. Les faits que la feuille de route dit « de mémoire » n'ont pas été contrôlés.

**À corriger.**
