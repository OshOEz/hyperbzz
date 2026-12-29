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

À savoir : l'ancre `stinger` a son axe y dans le prolongement du dard. L'ancre `ears` est au milieu de la tête, à hauteur des yeux ;
aucun objet ne l'éprouve encore, et `WORN` (`moteur/src/scene/rucher.ts`) devra la connaître avec le premier.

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

## Choix de l'agent

- Les boules pendent dans une sangle : posées dans la main, elles semblaient flotter.
- La crème déborde en deux traits sur les joues : c'est ce qui la distingue d'un nez.
- Le pansement est sur la joue droite, du côté de la caméra du jeu. La clé penche pour montrer ses ailes à cette caméra.
- L'ombre des objets d'oreilles et de dard se perd dans celle de l'abeille : un appel de dessin de moins pour chacun.
- La tenue la plus lourde gagne un appel et 946 triangles, ceux du bouchon.

## Ce qui n'est pas vérifié

- De dos, la crème ne se voit pas, et le pansement ne montre que son bord. Aucun modèle n'y peut rien : la caméra est derrière.
- Vus au banc, en rendu logiciel : ni sur un téléphone, ni dans le décor, ni la nuit.
- Dans les virages les plus serrés, une aile peut effleurer la flamme, et une boule toucher la jambe sur une planche.
- L'identité octet pour octet n'est éprouvée que sur une machine.
