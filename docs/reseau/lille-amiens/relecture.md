# Relecture de `lille-amiens`

**Approuvée.** Aucun défaut critique, aucun important, sept mineurs. Les mesures du rapport se retrouvent. Deux sujets dépassent la route et restent à
trancher : les grands monuments écrasés dans le jeu, et 6 % de triangles de trop à l'entrée d'Amiens.

## Les défauts

**Critiques** : aucun.

**Importants** : aucun.

**Mineurs** :

1. **Les virages, km 55,9, 103 et 131,7.** Le rapport dit qu'aucun virage ne dépasse 30 degrés. C'est vrai d'un point du tracé au suivant (27,9 au plus), comme
   le test le demande. Mais sur la ligne, d'un point au suivant à 100 m, le cap tourne de 59 degrés à Lorette (km 55,9), de 54 au km 103 et de 45 au
   km 131,7 ; 24 passages dépassent 30 degrés, contre aucun sur `paris-sens` et un sur `chartres-paris`. À Lorette, le cap passe de 283 à 167 degrés en 300 m.
   À dire dans le rapport, et à regarder en vol.
2. **Au ras d'un bois, km 58,1**, avant Carency : l'abeille passe 0,6 m sous la hauteur médiane du bois (22,5 m) inscrite dans le carreau. À 0,4 m au-dessus au
   km 105,3 et 0,8 m au km 110,5. Quelques dizaines de mètres chaque fois, et aucun arbre isolé n'est traversé sur toute la route.
3. **Étang du Vélodrome, km 115,3** : la feuille de route dit « le premier des grands étangs avant Albert ». C'est faux : une retenue de 10,5 ha est à 21 m de la
   ligne au km 113,5, une autre de 4,4 ha à 65 m au km 114,9. Écrire « l'un des grands étangs ».
4. **Beffroi d'Arras, km 73,3** : le rapport lui donne 17,5 m dans le carreau. C'est la hauteur d'un bâtiment voisin ; la tour y fait 15 m. Le constat ne change pas.
5. **Les terrils du 11/19, à 2,2 km du km 42,1** : le plus beau lieu manqué. La BD TOPO les connaît (« Site du 11/19 », un parc). La feuille de route les
   montre au loin, le rapport ne dit pas pourquoi on n'y va pas. Un aller-retour ferait environ 158 km, soit 1,59 fois le vol d'oiseau : tout juste
   sous la limite. À écrire comme choix de l'agent.
6. **Lille, km 0 à 0,5** : le départ file vers l'eau et laisse la cathédrale Notre-Dame de la Treille à 310 m, 10 m de trop pour compter. Un léger écart vers le nord
   la prendrait. Le beffroi de l'hôtel de ville est à 870 m, dans l'autre sens.
7. **Budget, km 151,0 à 152,6** : 479 173 triangles au plus, 6 % au-dessus de 450 000. Le rapport le dit ; cela n'arrête pas la route.

## Ce qui a été vérifié

1. **Le contrôle.** `make.py trace` ne reproche rien : 153,7 km, 1,55 fois le vol d'oiseau, 2 550 m de droite au plus, 73 % le long d'un fil, 67 lieux en 64
   endroits, 10,1 km au plus sans lieu. Tout est comme dans le rapport.
2. **La carte**, en six morceaux. Ce n'est pas une règle posée sur la carte : la route suit la Deûle, le canal de Lens, la Souchez, la Scarpe, le Crinchon, l'Ancre et
   la Somme, et quitte l'eau pour des hauteurs qui le valent. Le passage le plus pauvre est le plateau, du km 83,1 au km 102, de clocher en clocher ; le
   rapport le dit. Autre lieu manqué : le mémorial terre-neuvien de Beaumont-Hamel, à 1,9 km du km 108,1, sur l'autre versant de l'Ancre ; Thiepval
   suffit.
3. **Dix lieux tirés au hasard** : étang du Vélodrome, tour d'Ulster, berges de la Souchez à Harnes, hortillonnages, cathédrale d'Arras, église de Saint-Aubin,
   basilique de Lorette, point de vue de Sainte-Colette, ponts de Bauvin et de Meurchin. Clé, nom, nature et distance sont justes pour les dix. La
   description est juste pour neuf ; celle de l'étang est le mineur 3.
4. **Le vol**, relu tous les 5 m contre les carreaux. Aucun trou. De 5,5 m du sol (km 19,9) à 56,4 m (km 36,8), 26,8 m en médiane. Pente de 15 m pour 100 m au
   plus, 1 805 m de montée. Aucun arbre isolé ni toit traversé ; le toit le plus proche est 1,9 m sous elle, au km 153,6.
5. **Les images** : les six du dossier, et celles des km 20, 51, 55,8, 73,3, 110,4 et 152,6. Ni trou, ni marche. À Vimy et à Thiepval, on ne voit qu'un pré.
   Dans les carreaux, le mémorial de Vimy fait 2,5 m, celui de Thiepval 5,5 m, la basilique de Lorette 15,5 m et celle d'Albert 13 m ; à Mont-Saint-Éloi,
   trois « arbres » de 26, 28 et 46 m tiennent la place des tours. Le défaut vient des hauteurs de la BD TOPO et de la fabrique, pas du tracé : **à trancher pour
   tout le réseau**, car c'est l'idée même de cette route.
6. **Le budget**, recompté du km 144 à la fin au pas de 100 m : 391 vues au-dessus, 479 173 triangles au km 152,5 (carreau `650_6977`), 123 appels au plus. Les mêmes
   nombres que le rapport.
7. **Le diff** : 595 fichiers ajoutés, un seul modifié, `fabrique/tests/test_route.py`, d'une ligne dans `ALLOWED`. Rien hors de ce qui est permis. Aucun
   nom de personne vivante, aucun chemin personnel. Les dates de `sources.md` sont celles des carreaux, et tiennent dans les crédits du jeu. Les images et
   le rapport font moins de 1,5 Mo.
8. **Le nœud d'Amiens** : arrivée au cap 230, départ d'`amiens-paris` au cap 233, 4 degrés d'écart. La règle des 30 degrés est tenue, et le rapport le dit.

## Ce qui n'est pas vérifié

- Les 132 appels de dessin du km 16,2 : lus dans le journal du traceur, pas recomptés.
- Les hauteurs vues par le LiDAR, les éoliennes, les pylônes et le compte des arbres dans l'eau : repris du rapport.
- `node outils/check.mjs` : vert dans le journal du traceur, pas relancé.
- La route n'a pas été volée, et la cathédrale d'Amiens n'a pas été vue de près : aucune image après le km 152,6.
- Le détour par les terrils est estimé sur la carte, pas dessiné.
