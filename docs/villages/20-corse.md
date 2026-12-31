# La Crête des Châtaignes (20-corse) : fiche d'habillage

Ce que montre la photo, ce que montre le jeu, et le sort de chaque écart. Tenue par le skill `creer-village`. Étapes 1 et 3 faites le 2026-12-29, photo mesurée le même jour ; rien n'est posé dans le jeu. Sauf mention contraire, les sorts sont des choix de l'agent.

- **Ligne et lieu** : aucune ligne construite. L'agent propose l'**éperon au nord de Bastia**, entre Miomo et Lavasina (section « Le lieu ») ; à valider par OshOEz
- **Bâtiments** : `village-corse-{auberge,tour,maison-tuiles,maison-lauzes,sechoir}.glb`, vus sur leurs quatre côtés. **174 crédits dépensés**
- **Replat de la tour** : plateforme carrée à **9,8 m** du sol, sur le côté +X, plate sur **1,7 × 1,7 m** (section « Le replat »)
- **Reste à faire avant la pose** : l'étape 4 (organisation, relief, places), par un Architecte neuf
- **Dernière comparaison** : aucune

## Les pièces

| Pièce | Sort | Pourquoi | Crédits |
|---|---|---|---|
| Auberge | refaite depuis la photo | la pièce était coupée au bord de l'image ; la photo a un long toit à quatre pans et trois grandes portes | 4 + 30 |
| Tour génoise et sa plateforme | refaite depuis la photo | la photo a une couronne à créneaux et une plateforme carrée sur corbeaux | 4 + 30 |
| Maison à tuiles | image nouvelle | le hameau de la photo a cinq toits de tuiles à quatre pans | 4 + 30 |
| Maison de lauzes | image nouvelle, deux essais | trois maisons de lauzes sur la photo ; le premier essai avait un pignon en trop | 8 + 30 |
| Séchoir à châtaignes | image nouvelle | au premier plan de la photo, absent des pièces | 4 + 30 |
| Cabane (pièce 04) | écartée | elle n'est pas sur la photo : la photo gagne | 0 |
| **Total** | | | **174** |

### Les modèles

| Modèle | Largeur × hauteur × profondeur | Triangles | Poids | Porte |
|---|---|---|---|---|
| `village-corse-auberge.glb` | 20,97 × 8,00 × 15,61 m | 8 000 | 970 Ko | trois grandes sur +Z (x −6 ; 0 ; 6), z 6,9 |
| `village-corse-tour.glb` | 8,01 × 13,40 × 5,96 m, plateforme comprise | 6 000 | 679 Ko | sur +Z (x −1,4), creuse et ouverte |
| `village-corse-maison-tuiles.glb` | 10,45 × 6,80 × 9,85 m | 3 998 | 629 Ko | sur +Z (x 0,8), et une sur +X |
| `village-corse-maison-lauzes.glb` | 9,52 × 6,20 × 5,83 m | 3 496 | 755 Ko | sur +Z (x −0,3), et une derrière |
| `village-corse-sechoir.glb` | 10,27 × 3,60 × 8,49 m | 4 802 | 857 Ko | aucune ; lit de châtaignes à y 1,95 |

Aucun trou vu. Ce qui s'écarte encore de la photo :

| Modèle | Écart | Effet |
|---|---|---|
| Auberge | Meshy a fait derrière une **aile basse sur toute la longueur** ; la photo n'en montre qu'un bout, au coin arrière gauche. L'arrière reste propre, avec trois portes | faible |
| Maison à tuiles | faîtières un peu plus roses que les tuiles | faible |
| Maison de lauzes | la photo lui montre ses deux pignons à la fois, ce qu'aucune maison droite ne permet | faible |
| Séchoir | quelques piquets finissent en pointe ; une fente de 0,3 m entre le mur et le lit, comme sur la photo | faible |
| Séchoir | les châtaignes sont aplaties, sans relief vu de très près | faible |

### Le replat de la tour

- **Point** : (2,75 ; 9,85 ; −0,35) dans le modèle. En mètres, mesuré par une grille de hauteurs vue de dessus.
- **Côté** : la plateforme avance sur **+X**, à droite de la porte. Bord extérieur à x 3,9.
- **Libre** : sol plat de x 1,9 à 3,5 et de z −1,3 à 0,5, soit 1,7 m environ de côté, dans un rebord de 0,1 m. Le parapet de la couronne passe au-dessus du bord côté tour : il ne gêne pas au point donné.

## Le lieu

Ce que la photo exige : un éperon rocheux au-dessus de la mer ; la mer libre à gauche et au fond ; à droite, un golfe avec une ville, un port et une digue ; de hautes montagnes derrière la ville. Mesuré sur les altitudes et les bâtiments de l'IGN :

| | **Éperon entre Miomo et Lavasina** | Notre-Dame de la Serra, Calvi | Crêtes de la Parata, Ajaccio |
|---|---|---|---|
| Point | 9,4595 E ; 42,7540 N, soit (1 228 832 ; 6 205 470) en Lambert-93 | 8,7355 E ; 42,5530 N, soit (1 171 292 ; 6 178 595) | 8,617 E ; 41,901 N environ |
| Sol | 155 m | 237 m | — |
| Vue | vers le sud : mer à gauche, port de Bastia à 6,3 km (186°), montagnes à droite, 7,2° de haut à 240° ; la photo en montre 7° environ | citadelle de Calvi à 2,7 km (49°) | la mer est du mauvais côté |
| Roche | schiste | granite, comme sur la photo | granite |
| Bâtiment le plus proche | 73 m, puis 300 m ; plus de 1 000 à moins de 1,2 km | 128 m | — |
| Ligne | au bout d'Ajaccio–Bastia et au départ de Bastia–Nice | loin de toute ligne prévue | près d'Ajaccio |

- **L'éperon au nord de Bastia, recommandé** (choix de l'agent, **à valider**) : la ville, le port, la mer et les montagnes sont au bon endroit, et la ligne y passe. Il remplace les crêtes de la Parata, proposées de mémoire.
- **Ce qui gêne** : des maisons modernes sont proches, plus bas ; il faut les cacher par le maquis. La roche est à peindre en granite.
- **L'autre choix** : Calvi, plus sauvage et en vrai granite, mais loin de la ligne.
- L'étape 2 doit encore choisir le point exact, quand la ligne aura un tracé.

## L'organisation

Lu sur la photo, à compléter par l'Architecte. Tout descend vers une **châtaigneraie** ronde, au milieu. L'auberge la domine à gauche, sur son terre-plein. Un escalier en part vers la maison de lauzes et le séchoir, au premier plan. Le hameau serre une dizaine de maisons sur la bosse du fond. Un **sentier clair bordé de pierres**,
avec des poteaux et une corde, contourne le maquis par la droite et monte à la tour, seule sur son cap de granite.

**Caché** : l'arrière de l'auberge et du hameau, le sol de la châtaigneraie, le bas du cap.

## Le plan

- **Relevé** : `docs/villages/releves/20-corse.json` ; depuis `explorations/e6-atelier` : `node plan.mjs ../../docs/villages/releves/20-corse.json ../../fabrique/bruts/plans/20-corse`
- **Erreur** : 6,1 px sur les repères, 9,4 px en médiane sur les contrôles ; aucun point au-delà de 15 px
- **Cadrage de la photo** (`--place`) : `17.6,67.1,16.9,14.7,13.8`, champ 41,8°
- **Horizon** : celui de la mer, à 155 px, retrouvé à 155,4
- **Niveau 0** : le séchoir et la maison de lauzes. Les autres hauteurs (`up`) sont choisies pour que chaque modèle garde à peu près sa taille ; leur erreur n'est pas mesurée

| Bâtiment | Place [droite ; devant] | Sol (`up`) | Angle | Taille du modèle | Taille sur la photo | Hauteur du plan |
|---|---|---|---|---|---|---|
| auberge | [−20,6 ; −23,5] | 4 | 53° | 20,9 × 8 × 15,6 | 22,5 × 9,7 × 18,7 | 9,2 |
| tour | [47,6 ; −1,6] | 3 | −55°, plateforme vers la mer | 8 × 13,4 × 5,9 | 8,7 × 17 × 6,7 | 15,5 |
| séchoir | [2,5 ; 8,7] | 0 | −27° | 10,3 × 3,6 × 8,5 | 8,7 × 4 × 6,8 | 3,3 |
| maison de lauzes | [−13,4 ; 4,4] | 0 | 53° | 9,5 × 6,2 × 5,8 | 8,7 × 5,6 × 6,7 | 6,1 |
| maison à tuiles, au centre du hameau | [20,1 ; −23,9] | 7 | −57° | 10,4 × 6,8 × 9,8 | 9,5 × 5,5 × 8,3 | 5,8 |

**Ce qui ne passe pas**, pour l'Architecte :

| Constat | Arrangement proposé |
|---|---|
| La tour est à 48 m du centre, le hameau de 45 à 80 m | Pas de `shrink`. Rapprocher la tour à 40 m et resserrer le hameau sur 20 m autour de la maison à tuiles ; modeler le sol sur 50 m |
| L'auberge et la tour sont 15 % plus grandes sur la photo | Les agrandir à la pose, de 1,15 ; le replat monte alors à 11,3 m |
| Les autres maisons du hameau n'ont que des places devinées ; les deux du fond, au-delà de 60 m, sont peu sûres | Les caler sur l'image, une fois la bosse modelée |

## Les matières

Relevées sur la photo de jour par `plan.mjs`.

| Surface | Moyenne, sombre, claire | De quoi elle est faite | Ce que le modèle montre d'autre |
|---|---|---|---|
| Toit de l'auberge | `#cd7947`, `#954624`, `#efa367` | tuiles canal orange, rangs nets | proche |
| Tuiles du hameau | `#c57d53`, `#945031`, `#e6bc9a` | tuiles canal, plus pâles | proche |
| Toit de lauzes | `#b69d86`, `#6b5649`, `#e9d3ba` | grandes lauzes beiges et grises, bords irréguliers | proche |
| Mur, soleil et ombre | `#d1b497` et `#63574d` | moellons de granite beige, joints maigres | un peu plus gris |
| Tour | `#746557`, `#302822`, `#cbb7a0` | moellons ronds, quelques pierres orange | proche |
| Châtaignes | `#925a35`, `#4d2516`, `#caa783` | brun roux, grain fin | proche |
| Mur du séchoir | `#5c4d3c`, `#291e13`, `#948169` | pierres sèches plates | proche |
| Châtaigniers | `#3d3e16`, `#060a03`, `#9b943f` | houppes rondes et denses, vert olive sombre | — |
| Maquis | `#32320f`, `#020301`, `#ae984d` | buissons serrés, vert olive, gris et brun mêlés | — |
| Roche du cap | `#8d7253`, `#302210`, `#e0c6a7` | granite orangé en grands blocs verticaux, fissures sombres | — |
| Terre du sentier | `#cdaa84`, `#3b2f20`, `#ecd5b9` | terre claire tassée | — |
| Mer et montagnes | `#649fde` et `#74a5db` | bleu franc, montagnes bleutées par la distance | — |

## Les éléments

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Longue auberge à trois grandes portes | gauche | jour | absent | fort | réutiliser | modèle `auberge`, agrandi de 1,15 | non | à faire |
| 2 | Tour génoise et sa plateforme, seule sur le cap | droite | jour | absent | fort | réutiliser | modèle `tour`, agrandi de 1,15 | non | à faire |
| 3 | Séchoir à châtaignes ouvert | centre bas | jour | absent | fort | réutiliser | modèle `sechoir` | non | à faire |
| 4 | Maison de lauzes du premier plan | gauche | jour | absent | fort | réutiliser | modèle `maison-lauzes` | non | à faire |
| 5 | Hameau : cinq maisons à tuiles, quatre de lauzes, dont une grande à deux corps | haut, au centre | jour | absent | fort | réutiliser | `maison-tuiles` cinq fois et `maison-lauzes` quatre fois, de 0,7 à 1,1, tournées autrement | non | à faire |
| 6 | Châtaigneraie, une douzaine d'arbres ronds | centre | jour | absent | fort | réutiliser | genre `tree` le plus rond, 5,5 à 8 m, teinte `#3d3e16` ; six places et plus dans le relevé | oui | à faire |
| 7 | Chênes verts derrière le hameau, trois | haut | jour | absent | moyen | réutiliser | même genre, plus sombre ; trop près de l'horizon pour être mesurés | non | à faire |
| 8 | Maquis serré : arbousier, ciste, lentisque, touffes grises | tout le bas | jour | absent | fort | réutiliser | genre `bush` en nappes, 1 à 4 m, trois teintes | non | à faire |
| 9 | Cap de granite orangé en grands blocs verticaux | droite, sous la tour | jour | absent | fort | réutiliser | genre `rock`, blocs de 6 à 10 m plus hauts que larges, teinte `#8d7253` | oui | à faire |
| 10 | Sentier de la tour, bordé de pierres | du centre bas à la tour | jour | absent | fort | réutiliser | genre `path`, 2,2 m, de −3 à 3 m, terre claire ; pierres au bord | non | à faire |
| 11 | Poteaux de bois et corde | le long du sentier, autour de la tour | jour | absent | moyen | réutiliser | genre `fence` à un fil, 1 à 1,3 m | non | à faire |
| 12 | Terre-plein de l'auberge et son muret | gauche | jour | absent | moyen | réutiliser | genres `yard` et `wall` | non | à faire |
| 13 | Escalier de l'auberge à la maison de lauzes | gauche | jour | absent | moyen | réutiliser | genre `stairs`, 2,7 m, de 0 à 3,6 m | non | à faire |
| 14 | Marches et murets du hameau | sous le hameau, à droite | jour | absent | moyen | réutiliser | genres `stairs` et `wall` | non | à faire |
| 15 | Muret rond du séchoir | centre bas | jour | absent | faible | réutiliser | genre `wall`, 1 m | non | à faire |
| 16 | Mer bleue à gauche et derrière le hameau | gauche, fond | jour | partiel : la vraie mer | fort | réutiliser | l'eau du moteur | non | à faire |
| 17 | Golfe, ville claire et port avec sa digue | droite | jour et nuit | partiel : le vrai relief, sans ville | fort | code | Bastia au loin : un millier de petits blocs clairs en un seul appel de dessin, et la digue | oui | à faire |
| 18 | Hautes montagnes bleutées | fond droit | jour | partiel : le vrai relief | fort | réutiliser | le lointain du moteur | non | à faire |
| 19 | Appliques de l'auberge, sept environ, et fenêtres allumées | auberge | nuit | absent | fort | réutiliser | `sconces` entre les portes, `pane` | non | à faire |
| 20 | Tour éclairée par le bas, plateforme dorée | tour | nuit | absent | fort | réutiliser | `spill` au pied et sous la plateforme | non | à faire |
| 21 | Séchoir éclairé de l'intérieur : lumière entre les pierres et sous le lit | séchoir | nuit | absent | fort | code | lampe basse au centre (y 1,2), visible par la fente | non | à faire |
| 22 | Lanternes basses le long du sentier et des marches, une trentaine | partout | nuit | absent | fort | réutiliser | genre `lamp`, tous les 3 m | non | à faire |
| 23 | Maisons du hameau éclairées | haut | nuit | absent | fort | réutiliser | `sconces` et `pane` | non | à faire |
| 24 | Lumières de la ville et du port, reflets dans le golfe | droite | nuit | absent | fort | code | avec le n° 17 : points lumineux chauds | oui | à faire |

## Les places

À écrire par l'Architecte, avec le relief. Les places mesurables sont déjà dans le plan calculé depuis le relevé.

## Plus tard, par Meshy

| N° | Élément | Image à fournir ou à générer | Crédits estimés | Autres villages qui s'en serviraient |
|---|---|---|---|---|
| 5 | Grande maison à deux corps, toit de lauzes | une image refaite depuis la photo | 34 | — |
| 9 | Grand bloc de granite orangé, vertical | un bloc seul | 34 | Granit |

## Les tours

| Tour | Manques d'effet fort | Faits | Triangles et appels de dessin |
|---|---|---|---|
| — | rien n'est posé | — | 26 296 triangles prévus, un modèle de chaque ; 56 272 avec les neuf maisons du hameau |
