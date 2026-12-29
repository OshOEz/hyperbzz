# C5 : les objets fétiches fabriqués par le code

Chaque objet est un petit programme, `outils/objets/<id>.mjs`, qui donne un vrai fichier `moteur/public/modeles/<id>.glb`.
Le jeu le charge comme ceux de Meshy. Formes et couleurs communes : `outils/formes.mjs`.

## Ajouter un objet en cinq étapes

1. **Dessiner.** Copie `outils/objets/stinger-cork.mjs` sous l'identifiant du catalogue. Le fichier rend une liste de
   `paint(forme, couleur)`. Pose l'objet comme il se tient, y vers le haut ; 1 unité = 0,35 fois la taille de l'abeille.
   Rien de plus mince que 0,03. Une couleur nouvelle s'ajoute à `PALETTE` sans changer les autres fichiers.
2. **Fabriquer.** `node outils/objets.mjs <id>` écrit le GLB et dit ses triangles (1 000 au plus), son poids (40 Ko au plus) et sa
   pose « as drawn » : à recopier telle quelle si l'objet est dessiné dans les axes de son ancre (crème, pansement).
3. **Inscrire.** Mets `"model": "<id>.glb"` dans `referentiel/accessoires.json`, et la pose dans `moteur/src/bee/anchors.json` :
   `wings` écarte les ailes, `centred` pose l'objet par son milieu et non par sa base.
4. **Regarder.** `node outils/capture.mjs --page tenues --tenue <id> --angle jeu --angle sac --angle dos`, puis avec `--pres`, puis
   avec `--pose virage --pose virage-droite --pose surplace --pose cafe --pose sommeil`. Corrige tant qu'on hésite sur son nom.
5. **Contrôler.** `node --test moteur/src/bee/*.test.ts outils/objets.test.mjs`. Ajoute 1 au compte des modèles à la fin de
   `serveur/find.test.ts`. Si l'objet est le plus lourd de son ancre, reporte `DRESSED` et `OUTFIT` dans `moteur/src/build/views.ts`.

À savoir : l'ancre `stinger` a son axe y dans le prolongement du dard. L'ancre `ears` est au milieu de la tête, à hauteur des yeux :
le cache-oreilles s'y pose sans la régler, son arceau derrière les antennes. `onFace` et `onTrunk` donnent un point de sa peau, sur la
tête et sur le corps. Dans la main, ce qui doit se lire de dos se tourne de -151° autour de y : il fait alors face à la caméra du jeu.

## Les sept premiers

| Objet | Ville | Triangles | Poids | Le détail drôle (choix de l'agent) |
|---|---|---|---|---|
| `petanque-balls` | Marseille | 1 000 | 24,5 Ko | le cochonnet est un petit cochon |
| `lyon-candle` | Lyon | 896 | 23,8 Ko | la cire déborde |
| `school-bag` | Montpellier | 729 | 27,0 Ko | une pomme empêche le rabat de fermer |
| `sunscreen-nose` | Nice | 812 | 17,9 Ko | la pointe laissée par le tube |
| `cheek-bandage` | Limoges | 756 | 15,8 Ko | bien trop grand pour la joue |
| `wind-up-key` | Besançon | 920 | 21,8 Ko | arrêtée au milieu d'un tour |
| `stinger-cork` | Reims | 946 | 23,2 Ko | la boucle du muselet reste à défaire |

## Annecy, Aix, Tours, Perpignan, Caen, Mulhouse et Nancy

| Objet | Ville | Triangles | Poids | Le détail drôle (choix de l'agent) |
|---|---|---|---|---|
| `snorkel` | Annecy | 999 | 26,1 Ko | la truite fâchée a plongé dans le tuba, sa queue en sort |
| `paint-palette` | Aix-en-Provence | 926 | 25,3 Ko | la montagne est encore là, en peinture, avec une trace de patte |
| `paper-crown` | Tours | 776 | 22,8 Ko | du ruban adhésif derrière, et une pointe pliée |
| `windsock` | Perpignan | 774 | 17,4 Ko | un pansement sur la manche : « aïe » |
| `kite` | Caen | 890 | 22,2 Ko | une lettre s'est prise dans la queue |
| `tube-pass` | Mulhouse | 990 | 27,7 Ko | elle a poinçonné sa propre carte, trois fois |
| `ladybug-brooch` | Nancy | 982 | 20,9 Ko | la miette du jour est posée sur la feuille |

## Les sept suivants

| Objet | Ville | Triangles | Poids | Le détail drôle (choix de l'agent) |
|---|---|---|---|---|
| `string-lights` | Strasbourg | 998 | 20,2 Ko | elle s'est emballée elle-même, avec un nœud de cadeau dans le dos |
| `monocle` | Bordeaux | 816 | 17,3 Ko | une goutte de nectar tient le cordon derrière la tête |
| `sticker-suitcase` | Lille | 999 | 25,0 Ko | une chaussette dépasse |
| `pocket-guitar` | Rennes | 714 | 18,3 Ko | une corde a lâché et s'enroule |
| `dandelion-parasol` | Angers | 976 | 31,3 Ko | elle vient d'éternuer : une aigrette s'en va ; la tige finit en crosse de parapluie |
| `overalls` | Nîmes | 864 | 22,6 Ko | un bleu qui tire sur le mauve, et une poche tout à fait mauve |
| `earmuffs` | Rouen | 958 | 18,4 Ko | une cloche pend au pompon |

## Choix de l'agent

- **La guirlande reste telle quelle** : OshOEz l'a vue et gardée le 2026-12-29, nœud de cadeau compris. C'est le seul choix de cette liste qui soit le sien.

- Les boules pendent dans une sangle : posées dans la main, elles semblaient flotter.
- La crème déborde en deux traits sur les joues : c'est ce qui la distingue d'un nez.
- Le pansement est sur la joue droite, du côté de la caméra du jeu. La clé penche pour montrer ses ailes à cette caméra.
- L'ombre des objets d'oreilles et de dard se perd dans celle de l'abeille : un appel de dessin de moins pour chacun.
- Le masque n'a pas de vitre : pleine, elle cacherait les yeux. Le tuba est du côté de la caméra du jeu et dépasse les antennes.
- La broche est dans le haut du dos, entre les ailes, sur une feuille de nénuphar : c'est là que la caméra du jeu la voit. L'essai
  « a jacket hides her chest » ne la compte donc pas.
- La carte de contrôleuse est sur le ventre, le sifflet dans le dos : en vol on voit le sifflet et le cordon, au café la carte.
- La manche à air part vers sa gauche, pour montrer ses rayures. Sa toile est une seule feuille, bordée d'un ourlet épais à chaque bout.
- La couronne s'évase et descend sur le front : plus droite, elle touchait les antennes.
- Avec les 58 objets de la couche 5, la tenue la plus lourde passait de 17 à 21 appels et de 21 026 à 25 156 triangles. Les objets du torse, du dos et de la main gauche ne projettent plus d'ombre :
  18 appels et 21 094 triangles. Ceux de la tête, de la main droite et de la planche gardent la leur.
- Le monocle est sur l'œil droit et regarde un peu plus en avant que lui : son bord dépasse alors de la joue, vu de dos.
- La guirlande passe sur les deux épaules et se croise dans le dos, au lieu d'une seule écharpe : de dos, on en voit deux fois plus.
- La poche de la salopette est sur la hanche droite : au milieu du dos, l'abdomen la cacherait.
- L'essai « une veste cache sa poitrine » ne porte plus que sur la famille des vêtements : une guirlande n'a rien à cacher.

## Ce qui n'est pas vérifié

- De dos, la crème ne se voit pas, et le pansement ne montre que son bord. Aucun modèle n'y peut rien : la caméra est derrière.
- Vus au banc, en rendu logiciel : ni sur un téléphone, ni dans le décor, ni la nuit.
- Dans les virages les plus serrés, une aile peut effleurer la flamme ou l'ombrelle, et une boule toucher la jambe sur une planche.
- En vol, le pied gauche cache un coin de la valise. Quand elle boit, le bas du monocle entre un peu dans sa main et dans la tasse.
- Le cache-oreilles sur la petite abeille du rucher : sa place dans `WORN` est calculée, elle n'a pas été regardée.
- Le cache-oreilles avec un chapeau : l'arceau et le chapeau se croisent sans doute.
- L'identité octet pour octet n'est éprouvée que sur une machine.
- De dos, la carte de contrôleuse ne montre que son bord. Au café, vus de face, la broche et la manche à air sont cachées par l'abeille.
- Le cerf-volant est l'objet qui s'écarte le plus de l'abeille : d'après l'angle de la caméra il tient dans un
  téléphone tenu droit, mais personne ne l'y a regardé.
