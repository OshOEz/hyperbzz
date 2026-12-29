# Relecture de `nice-valensole`

**À corriger.** Aucun défaut critique, un défaut important, dix mineurs. Le défaut important : dans le bas du Grand Canyon, l'abeille vole à 160 m au-dessus de
l'eau pendant 6 km. Déplacer les points de la ligne de 40 m au plus la ferait redescendre vers 50 m.

Relue le 2026-12-29, sur le diff `origin/dev...HEAD`, au commit `e4bde476`.

## Ce qui a été vérifié

| Point | Résultat |
|---|---|
| `make.py trace` | Relancé, code 0, aucun reproche. Mêmes nombres que le rapport : 163,1 km, 1,55 fois le vol d'oiseau, 1 950 m tout droit au plus, 62 % sur un fil, 79 lieux en 71 endroits, 10,3 km sans lieu au plus |
| Le tracé sur la carte de l'IGN | Regardé en sept morceaux de 25 km. Ce n'est pas une règle posée sur la carte : il épouse la baie des Anges, le Loup, la Siagne, le Rieu Tort et tout le Verdon, de Castellane au lac. Les passages les moins tenus par un fil : km 33 à 41 (Gourdon à Grasse) et km 154 à 163 (le plateau) |
| Dix lieux tirés au hasard | Redemandés à l'IGN par leur clé ; nom, nature et kilomètre sont ceux de la feuille de route : dolmen de la Graou, pont du Roc, cathédrale de Grasse, balcon de la Mescla, musée de la Parfumerie, Notre-Dame de l'Assomption, passerelle de la Luona, jardin Albert-Ier, belvédère de Maireste, passerelle de l'Estellier |
| Le vol | Recompté tous les 5 m sur les carreaux : aucun carreau absent, pente de 15 m pour 100 m au plus, 5,6 m au moins au-dessus du sol, aucun toit traversé, l'arbre le plus proche à 5,3 m sous l'abeille (km 25,55) |
| Les images | Vingt des vingt et une captures du traceur : ni trou, ni marche, ni vol dans les arbres. Aucune capture neuve n'a été prise |
| Le budget | Onze kilomètres recomptés au pas de 100 m, ceux des maximums du rapport et les villes : 11, 13, 22, 38, 41, 45, 56, 74, 92, 100 et 104. Aucune vue au-dessus. Mêmes maximums que le rapport : 422 306 triangles au km 22,9 et 139 appels au km 92,1 |
| Les nœuds | `raccords.py` ne rend aucune ligne : aucune route n'arrive à Nice, aucune ne repart de Valensole. Aucun défaut |
| Les villages | `--controle` vert, code 0. Neuf villages, noms uniques sur toutes les routes présentes, sans nom de personne ni marque reconnue, jamais deux fois la même sorte de suite, un seul écart avec la proposition de l'outil. Les neuf vues de dessus ont été regardées : aucun plancher mal posé |
| Le diff | Ajouts seulement, tous dans les dossiers permis : 492 carreaux, 40 carrés lointains, les fichiers de la ligne et ses documents (1,4 Mo pour 1,5). Aucun nom de personne vivante, aucun chemin personnel, aucun nom de machine trouvé dans les textes |
| Les sources | Éditions et dates de `sources.md` conformes à `bilan.py` ; 51,4 Mo ajoutés, 0,31 Mo par km |

## Critiques

Aucun.

## Importants

1. **Km 122,6 à 129,2, le bas du Grand Canyon : l'abeille n'est plus dans le canyon, elle est au-dessus.** Du km 122,7 au km 128,9, elle vole en médiane à 158 m
   au-dessus du fond, 254 m au plus vers le km 124,6, et à plus de 100 m sur 99 % du passage. C'est l'idée même de la route, « descendre l'eau turquoise au
   fond du Grand Canyon », qui manque là. Le Styx (km 123,7) et la voûte d'Émeraude (km 125,4), annoncés pour leur eau, sont vus de 130 à 170 m de haut ;
   sur l'image du km 124,6, on ne voit pas la rivière. Le rapport le dit et laisse la décision ouverte ; voici de quoi trancher.
   - **La cause** : les coins de la bande de 20 m touchent les parois. Le relevé des arbres y ajoute de faux obstacles : avec le sol seul, la médiane tomberait à 86 m.
   - **Le gain possible**, calculé avec les fonctions de la fabrique (`flight_profile`), en déplaçant de côté les seuls points de la ligne :

     | Déplacement permis | Médiane au-dessus du fond | Plus de 100 m | Plus de 60 m |
     |---|---|---|---|
     | Aucun (aujourd'hui, même calcul) | 161 m | 98 % | 100 % |
     | 20 m au plus | 95 m | 48 % | 75 % |
     | 40 m au plus | 53 m | 24 % | 48 % |

     Le plus fort virage entre deux points de cette ligne d'essai est de 60°, comme déjà ailleurs sur la route. C'est une estimation : l'adoucissement du tracé
     en prendra une partie.
   - **Les obstacles à contourner d'abord** : km 123,35 ; 124,25 ; 124,5 à 125,05 ; 125,7 à 125,85 ; 126,6 à 126,8 ; 127,2 ; 128,25 à 128,7.
   - **À refaire ensuite** : la ligne, la liste des carreaux, et les `s` des gares d'Aiguines, de Roumoules et de Valensole, puis les phrases de la feuille de route et du rapport.
   - Si un reste ne descend pas, l'écrire avec sa mesure suffit.

## Mineurs

1. **Km 111,75 à 112,8 et 117,1 à 118 : deux autres bosses dans le canyon**, 124 m au-dessus du sol au km 112,4 (le couloir Samson, « la porte du Grand Canyon ») et 116 m
   au km 117,6 (la brèche Imbert). Ni le rapport ni la feuille de route ne les citent. À reprendre avec le défaut important, si le même décalage suffit.
2. **Km 139,3, Moustiers : l'abeille tourne de 113° d'un point au suivant.** C'est le plus fort virage de toutes les lignes présentes (104° sur
   `grenoble-sisteron`). Il y en a aussi un de 73° à Gourdon (km 32,2). Dit dans le rapport. Une boucle plus large devant la falaise le corrigerait.
3. **Des passages très hauts hors du canyon.** 21 % de la route est à plus de 60 m du sol, 11 % à plus de 100 m : 312 m au km 31,9 (montée à Gourdon), 274 m au km 53
   (plongée dans la Siagne), 234 m au km 34,9, 193 m au km 37,1, 176 m au km 42,5, 163 m au km 84,2. C'est la limite de pente de la fabrique, et le rapport le dit.
4. **Km 65,9, la cascade de Clars** est « juste sous le tracé », mais à plus de 70 m sous l'abeille : la chute se voit de dessus, peu de face.
5. **Km 68,1, le col de Valferrière n'est pas tout à fait « le point haut de la route »** : le sol monte encore de 1 178 à 1 228 m, au km 68,4. Le tracé coupe l'épaule après le col.
6. **Km 90,8, La Garde** est une commune ; la feuille de route en fait un « hameau ».
7. **Les beaux lieux manqués, à moins de 5 km.** Le haut des gorges du Loup, avec la cascade de Courmes (3,1 km du km 32,3) et le Saut du Loup (3,6 km) ; Saint-Paul-de-Vence
   (3,2 km du km 19,8) ; le barrage de Chaudanne, à 950 m du km 92,3 seulement. À 1,55 pour une limite de 1,6, il ne reste que 5 km de détour environ : rien à changer, à garder en idée.
8. **Km 57 à 63,7 : 6,7 km sans emplacement d'objet** dans les gorges de la Siagne. Dit dans le rapport.
9. **Les noms des villages n'ont pas été comparés aux lieux réels**, alors que le cahier (7.3) demande d'en changer si un lieu porte déjà le nom. Le rapport le dit.
10. **Des défauts du moteur et des données, hors de la route**, dits dans le rapport (sauf Gourdon) et revus sur les images : des arbres en rangs sur le pont du Var (km 8,5), des façades trop hautes à
    Moustiers (km 138,9), à Gourdon (km 32) et à Grasse (km 41), des falaises couvertes d'herbe, un pointillé blanc au milieu du Verdon (km 116,9), l'eau en morceaux au fond du canyon (km 127,1).

## Ce qui n'est pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un téléphone ; les images sont celles du traceur, espacées de plusieurs kilomètres.
- `check.mjs` n'a pas été relancé ; son dernier journal est vert (7 788 fichiers).
- Le budget n'a été recompté que sur onze kilomètres. Le compte des carreaux les plus lourds de toute la route est celui du traceur.
- Les nombres du rapport sur les arbres dans l'eau, les arbres géants et les façades n'ont pas été recomptés.
- L'essai de décalage dans le canyon n'a été ni dessiné dans `trace.json`, ni passé au contrôle des virages de 30 degrés.

**À corriger.**
