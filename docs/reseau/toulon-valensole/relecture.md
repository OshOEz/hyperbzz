# Relecture de `toulon-valensole`

**Approuvée.** Aucun défaut critique, aucun défaut important, neuf mineurs. Aucun n'oblige à refaire la ligne ou les carreaux.

Relue le 2026-12-28, sur le diff `origin/dev...HEAD`, au commit `04ee83c`.

## Ce qui a été vérifié

| Point | Résultat |
|---|---|
| `make.py trace` | Relancé, code 0, aucun reproche. Mêmes nombres que le rapport : 124,3 km, 1,55 fois le vol d'oiseau, 1 850 m tout droit au plus, 68 % sur un fil, 6 km de ville, 40 lieux en 34 endroits, 13 km sans lieu au plus |
| Le tracé sur la carte de l'IGN | Regardé en cinq morceaux de 25 km. Ce n'est pas une règle posée sur la carte : il épouse le Gapeau, le Caramy, l'Argens et le vallon Sourn, l'Eau Salée, le Verdon et le lac d'Esparron. Les passages les plus raides : km 9 à 13 (plateau de Tourris) et km 78 à 86 (Tavernes, Montmeyan) |
| Dix lieux tirés au hasard | Redemandés à l'IGN par leur clé : nom, nature et distance sont ceux de la feuille de route. Cascade des Carmes (224 m), centre d'art de Châteauvert (205 m), château d'Esparron (210 m), pont de Dardennes (1 m), chapelle Sainte-Maxime (183 m), Basses Gorges du Verdon (18 m), le Vieux Quinson (226 m), église Saint-Blaise (137 m), église Saint-Christophe (103 m), pont Saint-Pierre (1 m) |
| Le vol | Recompté tous les 5 m sur les carreaux : ligne couverte de bout en bout, pente de 15 m pour 100 m au plus, 5,5 m au moins au-dessus du sol. Aucun arbre isolé touché : le plus proche est à 5,7 m sous l'abeille (km 3,49 et 85,64) ; le toit le plus proche à 6,3 m (km 50,3) |
| Les images | Les six du dossier et cinq autres (km 8,2, 72,6, 94,5, 107 et 123,2) : ni trou, ni marche, ni vol dans les arbres |
| Le budget | Dix kilomètres recomptés au pas de 100 m : 1, 2, 4, 7, 15, 24, 69, 70, 87 et 88. Mêmes nombres que le rapport : 402 450 triangles au km 70, 153 appels au km 15,573, 42 vues au-dessus, toutes entre les km 15,277 et 15,578 |
| Les nœuds | `raccords.py` ne rend aucune ligne. Aucune route n'arrive à Toulon (départ au cap 311°), aucune ne repart de Valensole (arrivée au cap 340°). Les deux bouts sont ceux de `noeuds.json`, au chiffre près |
| Le diff | 430 fichiers, tous ajoutés, tous dans les dossiers permis. 1,4 Mo de documents pour 1,5. Aucun nom de personne vivante, aucun chemin personnel, aucun nom de machine trouvé |
| Les sources | Éditions et dates de `sources.md` conformes à `bilan.py` ; 33,3 Mo ajoutés, 0,27 Mo par km |

## Critiques

Aucun.

## Importants

Aucun.

## Mineurs

1. **Km 15,277 à 15,578, Solliès-Toucas : 153 appels de dessin pour 150**, 42 vues. Dit dans le rapport, comme la consigne le demande.
2. **Des passages très hauts.** Plus de 70 m au-dessus du sol aux km 7,6 à 8,95 (148 m au plus, km 8,01), 13,3 à 14,3 (130 m au km 13,8), 55,4 à 55,7 et
   72,3 à 72,8. C'est la limite de pente de la fabrique, et le rapport le dit. 4 % de la route est à plus de 60 m du sol.
3. **Km 8,7, source de la Ripelle.** La feuille de route la met « au pied de la montée » : le sol y est à 221 m, entre 113 m (km 8) et 366 m (km 9,3), donc au
   milieu de la montée. L'abeille la survole à 141 m du sol : à cette hauteur, une source ne se voit guère. Même réserve, moins forte, pour la cascade
   des Carmes (km 72,7) : 75 m de haut, 224 m de côté.
4. **Km 0, la cathédrale de Toulon** (Sainte-Marie de la Sed pour l'IGN) est à 293 m du départ, mais derrière l'abeille, qui part au nord-ouest.
   Le plus grand monument de la vieille ville n'est ni montré, ni cité.
5. **Km 25,4, la chartreuse de Montrieux le Jeune** est à 1 010 m du tracé, qui quitte le Gapeau juste avant. C'est le plus beau lieu manqué de la route.
   Un crochet allongerait une route déjà à 1,55 fois le vol d'oiseau, pour une limite de 1,6 : à garder en idée.
6. **Km 92,1 à 92,4, Quinson** : le barrage est à 990 m, le musée de Préhistoire des gorges du Verdon à 530 m. La route rejoint le Verdon en aval du barrage.
7. **Des lieux déjà sous le vol, mais absents de la feuille de route** : le musée d'Art de Toulon (km 0,7, 74 m), la Villa Marius, un vestige archéologique
   (km 31,6, 97 m), la cascade du Gouffre aux Épines à Barjols (km 72,7, 157 m). Rien à redessiner : trois lignes à ajouter, si l'on veut.
8. **Km 102 à 102,1, baie d'Esparron** : l'abeille tourne de 53 degrés, puis de 69, en deux points de 100 m. Dit dans le rapport. À regarder en vol.
9. **Km 94,5 à 107, l'eau et le barrage** : ruban clair au milieu du Verdon, eau qui grimpe sur les berges, barrage de Gréoux qui ne se reconnaît pas. Revus sur
   les images. Ce sont des défauts du moteur ou de la fabrique, hors de la route, mais ils tombent sur ses plus beaux lieux. À reporter. La
   capture du km 94,5 affiche aussi 8,9 % du temps avec des carreaux manquants, ce que le rapport ne dit pas ; la machine était chargée.

## Ce qui n'est pas vérifié

- La route n'a pas été volée en continu, ni sur un téléphone. Le dernier kilomètre n'a pas été vu.
- `check.mjs` n'a pas été relancé : son dernier journal est vert, et le contrôle repasse à la poussée.
- Le budget des autres kilomètres, les captures (regardées, pas refaites) et le câble du km 9,1 (non redemandé à l'IGN).
- Les beaux lieux manqués ont été cherchés dans les données de l'IGN autour de Toulon, Montrieux, Tourves, Barjols et Quinson ; ailleurs, sur la carte seulement.
- Les 40 lieux n'ont pas tous été repris : dix l'ont été par leur clé, les autres par la seule sortie de `make.py trace`.

**Approuvée.**
