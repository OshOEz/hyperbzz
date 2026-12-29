# Relecture de `toulouse-carcassonne`

Faite le 2026-12-29, sur `9cb33785`, par un relecteur qui n'a pas tracé la route.

**Verdict : approuvée.** Aucun défaut critique, aucun défaut important, dix mineurs. À faire avant la PR : reprendre `dev`, où `carcassonne-narbonne` est entrée depuis, et
corriger les phrases du rapport qui la disent absente (mineur 1).

## Critiques

Aucun.

## Importants

Aucun.

## Mineurs

1. **Le rapport est en retard sur `dev`.** `carcassonne-narbonne` y est maintenant. Dix carreaux et 21 carrés lointains de cette route y sont déjà, identiques à l'octet. `bilan.py` donne
   donc 397 carreaux et 45 carrés lointains nouveaux, 26,2 Mo ajoutés et 0,20 Mo par km ; le rapport dit 407, 66, 28,0 et 0,21. À corriger aussi : « aucun partagé avec `dev` » et « qui
   n'est pas dans `dev` », dans le rapport ; « aucune ligne de `dev` ne passe par là », dans `sources.md`. La fusion d'essai ne donne aucun conflit.
2. **Km 131,2, nœud de Carcassonne : virage de 33 degrés**, cap 121 puis cap 155, pour 30 visés et 60 en limite dure. Le rapport le dit.
3. **Km 131,2 : 9,2 m d'écart de hauteur au nœud.** La route finit à 124,5 m, `carcassonne-narbonne` part à 133,7 m du même point. Le rapport n'en parle pas. Ce n'est pas propre à
   cette route : à Paris, dans `dev`, l'écart est de 13,3 m. Aucune règle du cahier ne le limite.
4. **Km 36 à 47 : le passage le plus faible.** Pas de lieu remarquable pendant 11,1 km, et l'autoroute A61 à moins de 200 m pendant 6,2 km d'affilée, jusqu'au km 45. Sur toute la route,
   12,7 km sont à moins de 200 m d'elle, 5,5 km à moins de 100 m. C'est le vrai canal qui la longe, et au km 43,5 l'image reste belle ; mais le rapport ne dit pas l'autoroute.
   Avignonet-Lauragais, son église Notre-Dame des Miracles et sa tour de la Poivrière sont à 900 m environ (km 43,6 à 43,9) : un crochet aurait coupé les deux défauts.
5. **Km 48 à 69,5 : la rigole fait tourner sans cesse.** 24 des 36 virages de plus de 45 degrés y sont, le plus fort de 107 degrés au km 57,3. Au km 57,2, l'horizon penche nettement.
   Le rapport le dit. À juger en volant.
6. **Km 0 à 2, Toulouse : la vieille ville est coupée court.** Le couvent des Jacobins est à 404 m de la ligne et la basilique Saint-Sernin à 874 m : ni l'un ni l'autre n'est au
   programme. Cinq autres lieux y sont. Les routes d'Agen et de Pau, à venir, peuvent les prendre ; à leur dire.
7. **Km 126 à 127 : des hangars.** Entre Pennautier et le canal, la ligne passe au-dessus d'une zone d'activité, vue à l'image au km 126,5. Un kilomètre, sans fil à suivre. Le rapport
   n'en parle pas.
8. **Feuille de route, km 2,2 : « là où commence le canal »** est faux. Le canal passe déjà au nord de la ville ; c'est la route qui le rejoint là. Écrire « là où l'on rejoint le canal ».
9. **Km 129,3 : 435 001 triangles**, 97 % de la limite. Tenu, avec peu de marge.
10. **Défauts du moteur, bien visibles ici** : des éclats clairs sur l'eau, dans toutes les images de canal et de lac ; des arbres dans l'eau aux km 28,7 et 129,3 ; les bois du Lampy en
    bloc au km 91,3 ; les monuments à fenêtres d'immeuble. Tous dits au rapport, aucun n'est à corriger par la route.

## Ce qui a été vérifié

### 1. Le contrôle du tracé

`make.py trace` relancé : aucun reproche, et les mêmes nombres que le rapport.

| Mesure | Relevé | Limite |
|---|---|---|
| Longueur | 131,2 km, 1,52 fois le vol d'oiseau | 1,15 à 1,6 |
| Plus long tout droit | 1 750 m | 2 000 m |
| Suit un fil | 97 %, 96 % avec les villes | 60 % |
| Villes | 5,5 km, 4,2 % | 20 % |
| Lieux | 60 en 45 endroits, un tous les 2,9 km ; 11,1 km sans lieu au plus | 15 et 30 km |

### 2. Le tracé sur la carte

Regardé en six morceaux, du km 0 au km 131,2. **Ce n'est pas une règle posée sur la carte** : la route a une idée qui se lit d'un coup d'œil, le canal, puis la rigole qui le remplit, les
lacs, la montagne et la descente par les torrents. Le plus beau va du km 75 au km 110. Le plus plat est le canal, du km 5 au km 47.

Beaux lieux manqués, à moins de 5 km : Avignonet (mineur 4), les Jacobins et Saint-Sernin (mineur 6), Revel et son église, à 2,3 km du km 75,4, Saint-Félix-Lauragais et Sorèze, à quelques
kilomètres au nord. Aucun ne vaut de refaire la ligne : la longueur est déjà à 1,52 pour 1,6. Castelnaudary, plus loin, est un choix que le rapport dit.

### 3. Dix lieux tirés au hasard

| Km | Lieu | Nature IGN | Ce qu'en dit la feuille de route |
|---|---|---|---|
| 15,8 | Pont de Deyme | Pont | Juste |
| 21,4 | Église Saint-André de Montgiscard | Église | Juste |
| 28,9 | Aqueduc-pont de Négra ou de la Thésauque | Pont | Juste |
| 64,1 | Lac de Lenclas | Lac | Juste |
| 85,6 | Lac des Cammazes | Retenue-barrage | Juste |
| 109,3 | Château du Petit Versailles | Château | Juste : au sud de Montolieu |
| 110,9 | Pech Robert | Sommet | Juste : à l'est de la Rougeanne |
| 130,1 | L'Odyssée du Canal | Musée | « Le port » : juste pour l'endroit, mais ne dit pas que c'est un musée |
| 131,1 | Pont Neuf de Carcassonne | Pont | Juste : au nord du pont Vieux |
| 131,2 | Pont Vieux de Carcassonne | Pont | Juste |

Noms et natures viennent de `make.py trace`, les descriptions ont été comparées à la carte.

### 4. Le vol et les images

- Hauteur au-dessus du sol : 5,5 m au moins (lac de Saint-Ferréol), 33,5 m en médiane, 106,5 m au plus. Pente de 15 % au plus. Aucune marche, aucun trou.
- **Arbres** : tous les 2 m le long de la ligne, contre chaque arbre isolé des carreaux à moins de 3 m d'elle, il reste 5,1 m de vide au moins. Elle ne traverse aucun arbre isolé.
- **Toits** : `toits.mjs`, aucun traversé.
- Les 18 images du traceur ont été regardées, et trois neuves, aux km 43,5, 126,5 et 130,2. Sur la dernière, des tours se dressent sur une colline, au loin à droite, là où est **la Cité** :
  le rapport ne l'avait pas vue. Aucune erreur de console. Le pont Vieux lui-même n'a pas été vu : la page de mesure s'arrête un kilomètre avant le bout.
- Aux km 35,9 et 103,8, 10,3 % et 7,9 % du temps mesuré avait des carreaux en retard, sur une machine très chargée : à revoir sur un appareil au repos.

### 5. Le budget

Recompté au pas de 100 m, du km 122 au km 131,2 et du km 0 au km 10 : **aucune vue au-dessus**. Pires vues : 435 001 triangles au km 129,3 (carreau `646_6235`) et 127 appels au km 2,7 (carreau
`575_6277`) et au km 129,3 ; 393 324 triangles pendant un changement de niveau. Les nombres du rapport.

### 6. Les fichiers

- 492 fichiers, tous ajoutés, tous dans `referentiel/lignes/toulouse-carcassonne/`, `docs/reseau/toulouse-carcassonne/`, `referentiel/carreaux/` et `referentiel/lointain/`. Rien d'autre.
- Aucun nom de personne vivante, aucun chemin personnel, aucun nom de machine. Les noms propres sont ceux des lieux dans l'IGN.
- Sources dites, et conformes à `bilan.py` pour les éditions et les dates. Le carreau corrigé à la main est noté. Le dossier de documents pèse 1,3 Mo.
- `referentiel/reseau.json` n'est pas touché : le cahier l'interdit, la section 7 du chef le permet maintenant. À remplir par le chef : 131,2 km, état fait.

### 7. Les gares et les villages

- `--controle` : « 7 villages, every check holds ». Écarts de 15,1 à 25,0 km.
- Sept communes vraies, citées près de leur gare. Noms uniques dans toutes les branches présentes, sans personne ni marque. L'arrivée recopie bien le premier village de
  `carcassonne-narbonne`.
- Sortes : `stilts`, `canopy`, `clearing`, `canopy`, `barge`, `air`, `ledge`, puis `canopy` au départ de la route suivante. Jamais deux fois la même de suite.
- **Les sept vues de dessus, refaites et regardées** : aucun plancher mal posé. À Montgiscard, la maison 5 est seule du côté de l'eau. À Naurouze, les maisons 3 et 4 sont de l'autre côté de l'eau.
  Aux Cassés, une maison est presque sous le tube et le quai est posé sur l'auberge : le plus serré des sept. À Moussoulens, 26 m de passerelle au-dessus de la Rougeanne. À Saissac, trois
  maisons seulement. Tout est dit au rapport, sauf le quai des Cassés.

## Ce qui n'est pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un téléphone. Les villages n'ont pas été vus dans le jeu.
- `node outils/check.mjs` n'a pas été relancé : le dernier journal du traceur, postérieur au dernier commit, est vert. À relancer après la reprise de `dev`.
- Le budget du km 10 au km 122, et les vues tournées.
- Les arbres des bois et des haies, que le moteur plante lui-même : seuls les arbres isolés ont été comptés.
- Aucun lieu réel du même nom qu'un village n'a été cherché.

approuvée
