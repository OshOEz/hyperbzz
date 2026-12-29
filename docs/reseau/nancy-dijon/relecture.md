# Relecture de `nancy-dijon`

**À corriger.** Aucun défaut critique, un important, cinq mineurs. L'idée, le tracé et le vol sont bons : la correction ne déplace qu'une gare. Ni la ligne ni les carreaux
ne bougent.

Relue le 2026-12-29, sur le diff `origin/dev...HEAD`, au commit `1aa9c90e`.

## Critiques

Aucun.

## Importants

1. **Km 73,8, Vraine-au-Miel : la gare est à 18 m de l'axe de l'autoroute A31.** La bande grise de 25 m de large, juste avant l'auberge sur la vue de dessus, n'est pas la Vraine : c'est
   l'autoroute, à deux chaussées de 10,5 m (BD TOPO, « Type autoroutier », A31 ; vue aussi sur la photo aérienne). La Vraine, elle, passe à 38 m. La
   feuille de route dit seulement « dans la rangée d'arbres du bord de la Vraine », et ni elle ni le rapport ne nomment l'autoroute. Le cahier demande une gare près d'un lieu qui
   vaut le détour (7.1, point 4) et préfère la vallée à l'autoroute (2, point 4) ; le lieu cité est à 1,6 km.

   **Une place qui tient, essayée** : `s` = 73 320, toujours `canopy`, 480 m plus tôt le long de la ligne. `--autour` y passe tous les contrôles ; `planchers.mjs` y trouve tous les planchers libres,
   la vue au repos à 5,8 m du premier obstacle, sept maisons au lieu de trois, 296 pièces pour 320 permises. Les écarts deviennent 24,5 et 24,66 km. La gare doit rester
   entre 72 980 et 73 820, sinon l'écart avec Domrémy ou avec Sion dépasse 25 km. Il faudra ensuite revoir la commune citée, refaire `sites.json`, et relancer `--controle` et `--image`.

## Mineurs

1. **Dix passages sous la cime dessinée des arbres, 314 m en tout**, retrouvés un par un. Le pire : km 154,20 à 154,28, 78 m, jusqu'à 5 m sous la cime ; puis 3,6 m au km 174,6, 3,3 m
   aux km 198,2 et 233,7 à 233,9. Dit dans le rapport. L'image du km 154,1 montre le bois droit devant, plus haut que l'abeille.
2. **La pire vue en appels de dessin n'est pas celle du rapport** : 133 au km 0, carreau `934_6848`, à Nancy, et non 124 au km 13. Toujours sous 150.
3. **Km 275,9, Notre-Dame de Dijon n'a pas de « toit vernissé »** : sur la photo aérienne, son toit est brun et terne. Le toit à losanges jaunes est celui de l'hôtel voisin, juste à l'est.
   À corriger dans la feuille de route.
4. **Km 75,4, pont de la Pêche : la Vraine ne « vient » pas de se jeter dans le Vair.** Le confluent est après, vers le km 75,7, à 124 m de la ligne. Au pont, on est encore sur la
   Vraine (à 4 m), le Vair est à 304 m.
5. **Trois châteaux proches ne sont pas dits, ou à peine** : Arcelot, à environ 300 m de la ligne au km 263, absent de la feuille de route ; Bourlémont, à 1,1 km au km 104, vu
   « au loin » ; le Pailly, à 4,3 km au km 195, absent aussi. Il reste 3,5 km avant la limite de 1,6 fois le vol d'oiseau, et un point de marge sur les fils : ne pas y
   aller se défend, mais Arcelot et le Pailly devraient être dans la feuille de route, avec la raison.

## Ce qui a été vérifié

| Point | Résultat |
|---|---|
| `make.py trace` | Relancé, code 0, aucun reproche. Mêmes nombres que le rapport : 276,0 km, 1,58 fois le vol d'oiseau, 1 950 m tout droit au plus, 61 % sur un fil et 60 % avec les villes, 5,2 km de ville, 82 lieux en 81 endroits, 9,6 km sans lieu au plus |
| Les nœuds | `raccords.py` : 10° à Dijon (244° puis 235°), sous les 30°. Les deux bouts sont ceux de `noeuds.json`, au chiffre près. À Nancy, la route d'avant n'est pas tracée : rien à mesurer |
| Le tracé sur la carte de l'IGN | Regardé en onze morceaux. Ce n'est pas une règle posée sur la carte : la ligne épouse la Meurthe, le Madon, les méandres du Vair, la Meuse, la Vingeanne, et suit la crête de Sion en fer à cheval. Le plus beau : Sion, le Vair, Domrémy, Langres. Le moins lisible : km 231 à 253, entre la Vingeanne et la Tille, où l'on va de bois en champs |
| Dix lieux tirés au hasard | Redemandés à l'IGN par leur clé : nom et nature sont bons, tous à moins de 300 m. Pont de Saint-Phlin, chapelle Notre-Dame de Ferrières, cathédrale de Langres, résurgence de la Meuse, source de l'Abîme, île du Foulon, château de Piépape, château de Fontaine-Française, église d'Hâcourt, pont du Canard. Ce qu'en dit la feuille de route s'accorde avec la carte |
| Le vol | De 201 à 557 m, 4 545 m de montée, 15 m pour 100 m au plus : ni trou, ni marche, ni pic étroit. `toits.mjs` : aucun toit traversé. 17 virages de plus de 30° en 100 m, le pire à 55° au km 22,7, comme dans le rapport |
| Les images du moteur | Les 33 du traceur regardées : ni trou dans le sol, ni marche, ni bâtiment en l'air, ni arbre dans l'eau |
| Le budget | Recompté sur toute la ligne au pas de 100 m, donc sur les dix kilomètres les plus lourds aussi : 2 761 lieux posés, 657 pendant un changement de niveau, cinq écrans, aucune vue au-dessus. 347 826 triangles au km 241,1, comme dans le rapport |
| Les villages | `--controle` : « 13 villages, every check holds », code 0. Les treize communes sont celles dont le contour contient la gare. Jamais deux fois la même sorte de suite. Noms uniques parmi toutes les routes présentes sur cette machine, `Moutarde-au-Miel` étant bien celui de `dijon-chalon` ; aucun nom de personne ni de marque |
| Les treize vues de dessus | Toutes regardées. Aucun plancher dans un arbre ou un toit (`planchers.mjs`). Rien à redire, sauf Vraine-au-Miel. À Langres, la maison 7 est seule de l'autre côté de la rue |
| Les autres grandes routes | Aucune autre gare à moins de 50 m d'une route importante ; aucune voie ferrée à moins de 190 m |
| Le diff | 927 fichiers, tous ajoutés, tous dans les dossiers permis. 1,3 Mo de documents pour 1,5. Aucun nom de personne vivante, aucun chemin personnel, aucun nom de machine dans les textes |
| Les sources | Éditions, dates et nombres de `sources.md` conformes à `bilan.py` : 855 carreaux dont 847 nouveaux, 134 carrés lointains dont 61 nouveaux |

## Pas vérifié

- `node outils/check.mjs` n'a pas été relancé en entier.
- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone. Aucune image nouvelle n'a été prise ; aucun village n'a été vu dans le jeu.
- La place proposée au km 73,32 a été essayée par les outils, pas regardée sur une vue de dessus.
- Les faits d'histoire dits de mémoire : la coutellerie de Langres, la commanderie de la Romagne.
- Qu'aucun lieu réel ne porte déjà le nom d'un des villages.

**À corriger.**
