# L'Écluse du Beffroi (10-beffroi) : fiche d'habillage

Ce que montre la photo, ce que montre le jeu, et le sort de chaque écart. Tenue par le skill `creer-village`. Posé dans le jeu le 2026-12-29, de jour et de nuit, en sept tours ; il reste la comparaison par un agent neuf et l'essai sur téléphone. Sauf mention contraire, les sorts sont des choix de l'agent.

- **Ligne et lieu** : halte de `lille-amiens`, km 19,6, au milieu du canal de la Deûle, regard 6°, `[0 ; 0]` en (692 421 ; 7 048 070) : choix de l'agent. C'est le lieu A de [lieux.md](lieux.md), tourné de 9° et décalé de 41 m ; la halte de Don passe du km 17,5 au km 19,6
- **Bâtiments** (pièce, modèle, crédits) : les quatre pièces refaites d'après la photo, plus une seconde maison ; `village-beffroi-{auberge,tour,maison,maison-longue,ecluse}.glb`, vus sur leurs quatre côtés. 170 crédits dépensés
- **Dernière comparaison** : tour 7, le 2026-12-29, par l'agent qui l'a construit. `node outils/capture.mjs --page village --ligne lille-amiens --style beffroi --place=0.3,45.4,11.4,0.4,12.2 --ciel couvert --ciel nuit`

## Les pièces

Ouvertes de jour, en pleine taille. Aucune n'est coupée : murs entiers, pieds plats.

| Pièce | Face à la photo | Image retenue | Crédits |
|---|---|---|---|
| 01 Auberge des Pignons | six arches, trois pignons, mais celui du milieu bien plus large, sept fenêtres grises à l'étage au lieu de six bleues, ni lucarnes ni fenêtres sous le porche, trois cheminées au lieu de cinq | refaite, puis réparée à la main, `auberge-opaque.png` | 4 + 30 |
| 02 Beffroi d'envol | mêmes baies, mais soubassement deux fois trop bas et droit, brique plus orange | refaite, `tour-opaque.png` | 4 + 30 |
| 03 Maison de quai | il manque la large cheminée au sommet du pignon, la petite fenêtre haute, la lucarne, la fenêtre de côté et le bleu des croisées | refaite, `maison-opaque.png` | 4 + 30 |
| 04 Écluse et porte | porte à un seul panneau, deux fois trop étroite ; piles trop massives | refaite, `ecluse-opaque.png` | 4 + 30 |
| Maison longue (nouvelle) | long mur à fenêtres, toit d'ardoise parallèle au quai, avancée à pignon et tuiles orange | faite d'après la rive droite, `maison-longue-opaque.png` | 4 + 30 |
| **Total** | | | **170** |

Les images sont refaites avec `image_to_image`, modèle `nano-banana-3`, depuis la photo recadrée (`*-cadrage.png`), une fois chacune.
Le détourage avait mangé les six fenêtres de l'auberge et le fond du porche : les vitres ont été reprises de la photo, le mur du fond et ses fenêtres redessinés derrière les arches.

**Les deux sortes de maisons.** La photo en montre une douzaine : sept à pignon sur l'eau, cinq à long toit parallèle au quai. Des deux sortes, une est proche de l'appareil : la maison à porte bleue à gauche, la rangée de droite. D'où deux modèles.

### Les modèles

| Modèle | Largeur × hauteur × profondeur | Triangles (limite) | Poids | Porte |
|---|---|---|---|---|
| `village-beffroi-auberge.glb` | 15,98 × 12,00 × 11,96 m | 7 998 (8 000) | 951 Ko | 1,6 m, sous la quatrième arche |
| `village-beffroi-tour.glb` | 4,41 × 21,00 × 4,44 m | 3 996 (4 000) | 663 Ko | aucune, comme sur la photo |
| `village-beffroi-maison.glb` | 4,55 × 8,00 × 4,19 m | 2 000 (2 000) | 628 Ko | 1,6 m, imposte en plus |
| `village-beffroi-maison-longue.glb` | 11,58 × 9,40 × 6,46 m | 1 994 (2 000) | 612 Ko | 1,6 m, imposte en plus |
| `village-beffroi-ecluse.glb` | 9,09 × 4,70 × 3,79 m, du niveau de l'eau au haut des poteaux | 3 000 (3 000) | 624 Ko | porte d'eau de 3,8 × 3,4 m |

Toutes les façades regardent +Z. Les hauteurs se tiennent entre elles comme sur la photo : le plan les retrouve à 5 % près, voir « La taille du beffroi ». C'est la plus petite échelle qui donne une porte de 1,6 m à l'auberge.

- **Auberge** : façade à z 5,8, mur du fond du porche à z 1,4. Arches de 2,9 m de haut, centrées à x −6,1, −3,7, −1,2, 1,2, 3,7 et 6,1 ; porte à x 0,7. Six fenêtres bleues de l'étage à y 4,9, x −6,1, −3,9, −1,4, 1,3, 3,8 et 6 ; trois fenêtres de pignon à y 7,9, x −5,2, 0 et 5,2. Dos à trois pignons.
- **Tour** : quatre faces pareilles. Chambre des cloches ouverte de part en part, de y 13,1 à 15,3, deux cloches dedans ; galerie de pierre de y 10,7 à 12,5, face à z 2,1 ; deux meurtrières par face, y 4,5 et 7,9 ; soubassement de 2,3 m.
- **Maison** : façade à z 2 ; porte à x −0,8 ; fenêtre du bas à x 1, y 1,5 ; fenêtre de l'étage à x 0, y 3,7 ; petite fenêtre à y 5,3. Lucarne et fenêtre sur le côté gauche. Dos et côté droit nus.
- **Maison longue** : mur à z 2,2, avancée à z 3,1 et x 1,4 à 4,4 ; porte à x 2,9 ; quatre fenêtres à x −3,8 et −0,2, y 1,4 et 4 ; fenêtre de l'avancée à y 4. Six fenêtres au dos, pignons nus.
- **Écluse** : porte à z 0,4, de x −2,1 à 1,8 ; pile gauche jusqu'à z 1,9 ; pile droite jusqu'à z 1,6, marches à droite. Le niveau 0 est l'eau, pas le quai.

**Le replat de la tour** (où l'abeille se pose en arrivant) : la **galerie de pierre**, à **y 12,49**, élargie sur un seul côté.

- **Choix de l'agent, à regarder** : ce côté de la galerie (−Z, à l'opposé du village sur le plan) a été avancé de 0,7 m par `replat.mjs`, encorbellement compris, sans un triangle de plus. La galerie faisait 0,4 m de profondeur ; elle en fait 1,1 à cet endroit, sur toute la largeur. Les trois autres côtés n'ont pas bougé.
- **Le plancher du clocher ne convient pas.** Le point d'abord proposé, [0 ; 13,0 ; 1,0], touche la cloche et le pilier du milieu de la baie, et le toit cache l'abeille à la caméra (`perch.test.ts`).
- Point de pose (`ledge` dans `styles.ts`) : **[0 ; 12,49 ; −2,45]**, `way` 180. La tour est tournée de −42° : elle regarde au cap 48°, le village derrière elle.
- La tour est **à droite de la ligne**, seule dans ce cas : de la gare, l'abeille monte au-dessus du quai puis passe par-dessus le tube (`stops`, `acts/act.ts`).

**Le porche de l'auberge** est vraiment ouvert dans le modèle, sur 4,4 m : il semblait muré parce que son fond était aussi clair que la façade. Sa texture a été assombrie à la main en allant vers le fond (0,46 au plus loin, 69 452 pixels), sans un triangle ni un crédit de plus : **choix de l'agent**. La nuit, ses six lampes sont passées à l'intérieur, à z 3.

Aucun toit n'a été recoloré : l'ardoise n'est pas de la tuile, et `tuiles.mjs` ne touche que le rouge. Moyennes comparées, en RVB, sur la photo puis sur la texture : brique de l'auberge 134-89-65 et 144-88-58, ardoise 66-68-74 et 55-61-69, pierre 171-146-121 et 169-150-129 ; brique du beffroi 134-89-65 et 120-74-55.

### Ce qui s'écarte encore de la photo

| Modèle | Écart | Effet | Correction proposée |
|---|---|---|---|
| Auberge | profondeur de 12 m ; 8,4 m sur la photo, mesurés | moyen | `scale` de 0,70 en profondeur, voir « Le plan » |
| Auberge | sur le côté droit, visible de l'appareil, la fenêtre du bas près de la façade est un trou qui donne dans le porche | moyen | une vitre (`pane`) de 1,3 × 1,2 m |
| Auberge | deux bourrelets de pierre courbes entre les fenêtres des deux côtés | faible | un buisson ou une treille devant |
| Auberge | brique tachetée de près, joints perdus à la cuisson | faible | aucune ; à revoir dans le jeu |
| Auberge | côté gauche ouvert par une grande arche | faible | la maison voisine le cache |
| Beffroi | brique 10 % plus sombre ; pointe du toit épaissie | faible | `tint` |
| Maison | fente de 6 cm sous la cheminée, on voit le ciel au travers | faible | la pente du toit la cache depuis l'appareil |
| Maison | ni lierre ni murs patinés | faible | n° 9 |
| Maison longue | un seul modèle pour cinq maisons ; celles de la photo ont des enduits, des longueurs et des toits différents | moyen | `scale` en longueur et `tint`, un enduit ocre pour celle du milieu |
| Écluse | les deux piles ont des fers fins en moins au-dessus de la porte : la simplification en faisait des pointes, ils ont été retirés | faible | aucune |
| Écluse | bois plus sombre | faible | lampes du n° 53 |
| Écluse | la porte ne peut pas être séparée avec `--cut`, qui coupe en profondeur : elle est entre les piles | faible | n° 52 |

## Le lieu : ce que la photo exige

**Proposé, choix de l'agent : une île dans le canal de la Deûle**, `[0 ; 0]` du plan en (692 397 ; 7 048 038) en Lambert-93, puis glissé de 40 m le long du canal vers le nord-est en le posant, à (692 421 ; 7 048 070) (choix de l'agent), km 19,6 de `lille-amiens`, façade 186°, regard 6°. C'est le lieu A de `lieux.md` à 34 m près, tourné de 9°. Relu sur les carreaux IGN, à 5 m près.

**Pourquoi tourner et glisser vers l'eau.** Sur la langue de terre, au regard de 15°, le canal passe à gauche du village et finit à 22° à droite de l'axe. Sur la photo il passe à droite et finit à 31°. Au regard de 6°, le village posé sur l'eau, la Deûle tombe sur cette ligne : elle occupe 24 à 30° à 400 m de l'œil, 29 à 32° à 800 m, 29 à 31° à 2 km. Une perspective d'eau de 2 km se fabrique mal ; c'est donc elle qu'il faut prendre au terrain.

| La photo | Le lieu, vu ainsi | À modeler |
|---|---|---|
| C, long canal droit à droite, 9 à 16 m | la Deûle, sur la même ligne jusqu'à 2 km, large de 50 à 60 m | la place et la terrasse prennent les 40 m de gauche ; derrière elles, avancer la berge gauche sur 300 m pour garder 15 m d'eau |
| Rive droite et ses maisons | la langue de terre, 20 à 35 m de large, 2,8 m au-dessus de l'eau | l'abaisser à 0,7 m au-dessus de l'eau |
| D, petit bras, 3 à 4 m | un étang de 40 m, derrière la langue et non devant | creuser le bras le long des maisons ; l'étang reste, caché par elles |
| B, bassin devant | la Deûle, 55 m de large, en eau partout sous l'appareil photo | rien, sinon la presqu'île et le quai de gauche |
| A, bras de gauche, 11 à 13 m, qui part à 40° à gauche | la Deûle sur les 20 premiers mètres, puis un bois | creuser 35 m de bras et ouvrir le bois pour les maisons du fond |
| E, eau du fond, derrière le beffroi | rien : un bois et des champs | creusée, 30 m de large, à 155 m de l'appareil ; de la photo on n'en voit presque rien |
| Prés plats, haies, rideau de bois | horizon à 0°, champs à gauche au-delà de 130 m, bois de part et d'autre du canal | éclaircir le bois sur 150 m derrière le village, prairie à la place |
| Ni ville ni route | aucun bâtiment à moins de 426 m | rien |

- **Altitudes** : eau à 19,8 m ; la place se pose à 22 m, la langue de terre est à 22,6.
- **La voie passe au-dessus de l'œil de la photo** : 8 m plus haut que lui, 19 m au-dessus de la place. Elle file vers l'avant à droite et reste hors du cadre, 3° au-delà du bord droit à 350 m. La cabine qui descend à la verticale passerait donc par la vue de la photo : calculé, pas essayé.
- **Ce qui peut faire refuser ce lieu** : la Deûle est une voie navigable large, et le village en occupe les trois quarts. La photo gagne ; c'est à OshOEz de le confirmer.
- La lumière concorde : ciel couvert, un peu plus de clarté à droite.

### Ce que la photo exige


1. **De l'eau sur trois côtés de la place**, et partout au même niveau, à 0,3 m près devant : un bras étroit à gauche, un bassin devant, un long canal droit à droite, une quatrième eau derrière le beffroi.
2. **Un canal rectiligne** qui part du bassin et file jusqu'à l'horizon, au fond à droite.
3. **Un pays parfaitement plat**, vert : prés clairs, haies, arbres isolés, un rideau de bois continu à l'horizon. Aucune colline.
4. **Un quai haut de 2,2 m** au-dessus de l'eau, mesuré à la pointe ; deux rives bâties en face, à gauche et à droite.
5. **Ni ville, ni route, ni usine.** L'horizon passe au-dessus du faîte de l'auberge, sous la galerie du beffroi.
6. **Une lumière grise et douce**, ciel couvert ; un peu plus de clarté à droite.

### L'eau

Largeurs mesurées par le plan, eau à −2,2 m. Les contours sont dans le bloc JSON, genre `water`.

| Bras | Où, sur la photo | Largeur mesurée | Direction | Ce qui le borde |
|---|---|---|---|---|
| A. Bras de gauche | du fond (165, 390) au bassin (700, 700) | 11 à 13 m, 6 m à la pointe | 40° à gauche | quai de pierre de la place à droite, en bois plus loin ; quai de la maison à porte bleue à gauche |
| B. Bassin | tout le bas, de (280, 860) à (1 170, 860) | 11 m du quai de gauche à l'écluse, 16 m à la presqu'île | — | quais de pierre, algues vertes en surface |
| C. Grand canal | de (950, 500) à l'horizon (1 440, 195) | 16 m derrière l'écluse, 7 à 9 m devant la terrasse, 16 m au loin | 31° à droite | place et terrasse du treuil à gauche, berge d'herbe à droite |
| D. Petit bras de droite | (1 370–1 536, 610–770) | 3 à 4,4 m | 0 à 10° à gauche | presqu'île herbue à gauche, quai de bois et barques à droite |
| E. Eau du fond | (780–1 140, 247–289) | 70 à 90 m, de 155 à 225 m de l'appareil ; et non 10 m | en travers | prés ; rejoint sans doute C derrière la terrasse |

L'écluse tient entre B et C ; un filet d'écume passe sous la porte : un faible écart de niveau, que la photo ne mesure pas. La jonction de D avec C est cachée par l'arbuste ; un creux sombre, à (1 210–1 260, 585–600), la montre presque.

Les niveaux sont mesurés dans « Le relief ».

## L'organisation

**Ce que la photo montre**

- L'eau commande : la place est un coin de terre dont la pointe vient vers nous, entre deux canaux qui s'écartent de 70°. Le vide est au milieu, pavé, de la pointe à l'auberge.
- L'auberge ferme le fond gauche, presque de face ; le beffroi se dresse seul au fond droit et coupe seul l'horizon.
- L'écluse prolonge la pointe vers la droite, puis la presqu'île : une diagonale de pierre de bas en haut à gauche, coupée par la porte.
- Les deux bords de l'image sont fermés par des maisons plus proches que l'auberge ; à gauche la maison à porte bleue, à droite la rangée coupée par le cadre.
- Le grand canal ouvre la seule fuite, vers l'horizon, à droite.

**Les liaisons**

- le quai du bras A part de la pointe, longe la place, devient quai de bois à la hauteur de la petite maison et suit le chemin des maisons du fond ;
- la pile gauche de l'écluse touche le quai de la pointe ; la pile droite porte cinq marches et touche la presqu'île ;
- derrière l'écluse, le quai fait un coude où pend la plante d'eau, puis file droit le long du canal C jusqu'à l'estacade ;
- la terrasse du treuil barre le fond droit de la place ; deux volées en montent, derrière l'îlot d'herbe de droite ;
- la petite maison à pignon est à 2 m de l'auberge ; l'aile arrière de l'auberge dépasse à droite, derrière l'arbre.

**Ce que la photo cache, et qui est supposé** : l'arrière de l'auberge et des maisons, le pied de toutes les maisons du fond et de droite (haies), le bras A derrière la maison à porte bleue, la jonction de D, le bout droit de l'eau E, le sol derrière la terrasse, tout ce qui est à droite du cadre.

## Le plan

- **Relevé** : `docs/villages/releves/10-beffroi.json`. Depuis `explorations/e6-atelier` :
  `node plan.mjs ../../docs/villages/releves/10-beffroi.json ../../fabrique/bruts/plans/10-beffroi`
- **Erreur** : repères 7,5 px ; contrôles 13,8 px, médiane 6,9. Les quatre bâtiments qui calent la vue (auberge, beffroi, écluse, maison à porte bleue), calculés seuls : repères 6, contrôles 6,2. Le pire contrôle, 50 px, est sur la rangée de droite : l'égout du mur ocre s'arrête plus haut que celui du modèle.
- **Objectif du jeu** (41,8°) : pas de `fov` dans le relevé. À 30°, les repères descendent à 4,1 px, mais le pied du beffroi cesse d'être d'équerre (70° au lieu de 89°) : la photo est bien au grand angle.
- **Cadrage de la photo** (`--place`) : `0.3,45.4,11.4,0.4,12.2`. En 16:9, la vue du jeu prise là est la photo entière. L'œil est à 11,4 m au-dessus de la place, donc 13,6 m au-dessus du bassin, où il se trouve.
- **Horizon** : lu à 187 px, là où se coupent les deux berges du grand canal (189) et au pied du rideau de bois (196) ; tenu (`horizon_sure`).
- **`[0 ; 0]`** est au milieu de la place. Tailles en largeur × hauteur × profondeur, en mètres. « Sol » : au-dessus de la place. `shrink` vaut 1,045 : il **agrandit** le plan de 4,5 %, pour que l'auberge ait ses 12 m et une porte de 1,6 m ; l'image ne change pas. Les `up` du relevé sont avant cet agrandissement.

| Bâtiment | Place [droite ; devant] | Sol (`up`) | Angle | Taille du modèle | Taille sur la photo | Hauteur du plan | Hauteur à donner | Écart retenu, et pourquoi |
|---|---|---|---|---|---|---|---|---|
| auberge (`auberge`) | [−8 ; −11,7] | 0 | −7° | 16 × 12 × 12 | 15,5 × 12 × 10,5 | 11,4 | **12** (`scale` [0,97 ; 1 ; 0,70]) | profondeur mesurée à part, voir plus bas. Place avec cette échelle : [−8,1 ; −10,7], façade inchangée |
| beffroi (`tour`) | [9,1 ; −23,1] | 0 | −42° | 4,4 × 20,6 × 4,4 | 4,4 × 21,2 × 4,5 | 20,8 | **21** (`scale` 1) | voir « La taille du beffroi ». L'outil compte sans la pointe : 20,6 m |
| ecluse (`ecluse`) | [4,1 ; 13,8] | −2,2 | −45° | 9,1 × 4,7 × 3,8 | 8,5 × 4,5 × 4,1 | 4,7 | 4,7 (`scale` 1) | pied au niveau de l'eau ; haut des piles 0,6 m au-dessus de la place sur la photo, 1,1 m sur le modèle |
| maison-porte-bleue (`maison`) | [−15,9 ; 18,1] | −0,5 | 41° | 4,5 × 8 × 4,2 | 3,5 × 8,1 × 6,3 | 8,4 | 8 (`scale` [0,9 ; 1 ; 1,4]) | façade étroite et long toit sur la photo ; son toit n'est pas d'équerre avec la façade |
| lierre (`maison`) | [−23,1 ; 7,1] | −0,5 | 34° | 4,5 × 8 × 4,2 | 4,6 × 7,2 × 4,1 | 7,8 | 7,8 (`scale` [1 ; 0,97 ; 1]) | on n'en voit que le pignon : distance peu sûre |
| fond-petite (`maison`) | [−20,5 ; −12,9] | 0 | 41° | 4,5 × 8 × 4,2 | 3,7 × 8,2 × 4,6 | 7,8 | 8 (`scale` 1) | pied caché ; sans la grosse cheminée du modèle ; murs plus hauts d'un demi-étage sur la photo |
| fond-haute (`maison`) | [−33,3 ; −34] | −0,5 | −24° | 4,5 × 8 × 4,2 | 6,1 × 10,9 × 5,7 | 10,7 | 10,8 (`scale` 1,35) | trois niveaux au lieu de deux ; porte de 2,1 m, cachée par la haie |
| fond-trois (`maison-longue`) | [−49,5 ; −50] | −0,9 | −37° | 11,6 × 9,4 × 6,4 | 11,1 × 9,4 × 6,3 | 9,2 | 9,4 (`scale` 1) | vaut deux maisons mitoyennes ; pied caché. À reculer de 1 m : [−48,8 ; −50,7], et chemin de 2,5 m devant, sinon son angle le touche |
| droite-longue (`maison-longue`) | [26,1 ; 7,8] | −1,45 | −108° | 11,6 × 9,4 × 6,4 | 15,2 × 8 × 7,1 | 10,1 | 9,4 (`scale` [1,3 ; 1 ; 1,1]) | vaut le mur ocre et le pignon à tuiles ; plus longue et plus basse sur la photo, mais à 0,85 la porte ferait 1,36 m |
| droite-porte-bleue (`maison`) | [22,3 ; 17,4] | −1,45 | −108° | 4,5 × 8 × 4,2 | 4,7 × 7,7 × 4,5 | 8,1 | 8 (`scale` 1) | coupée par le bord de l'image ; murs plus hauts d'un demi-étage sur la photo |
| droite-bout (`maison`) | [27,2 ; 1,1] | −1,45 | −103° | 4,5 × 8 × 4,2 | 6,6 × 8 × 4,9 | 9,6 | 8,5 (`scale` [1,3 ; 1,05 ; 1,1]) | fenêtre à gauche et porte à droite sur la photo : **en miroir** du modèle. À avancer vers le fond : [28,7 ; −2,4], sinon elle entre dans la précédente |

### La taille du beffroi : 21 m, tranchée

**La photo impose 1,75 à 1,8 fois la hauteur de l'auberge, donc 21 m quand elle en fait 12.** Du pied à la pointe : 21,0 m ; du pied au haut de la galerie : 13 m. Sa hauteur se lit sans connaître sa distance : son pied est à 200 px sous l'horizon et sa pointe à 175 px au-dessus, l'œil étant à 11,4 m. L'horizon lu à 5 px près vaut 0,5 m.
La même vue rend 11,8 m à l'auberge, 8,1 à la maison à porte bleue et un pied de 4,1 × 4,3 m au beffroi : les modèles sont tous à la bonne échelle entre eux, `scale` 1.

À 16 m, il dépasserait l'horizon de 4,6 m au lieu de 9,6 : la chambre des cloches tomberait au ras des arbres, et ce n'est plus la photo. S'il faut un beffroi plus bas pour la famille des villages, réduire **tout** le village : 0,76 donne 16 m, des portes de 1,2 m. Non recommandé.

### La profondeur de l'auberge : 8,4 m, tranchée

Mesurée sur le côté droit, seul visible : 7,8 m au cordon de pierre, 9,0 au pied (à 0,5 près). `scale` de 0,70 en profondeur. L'outil donne 10,5 : il tire chaque côté vers celui du modèle. Une aile plus étroite, au même toit, dépasse de 1,3 m à droite derrière l'arbre : volume simple.

### Quelle maison à quelle place

Huit maisons portent un modèle, cinq sont de simples volumes : murs, toit à deux pans, une cheminée. Contours dans le bloc JSON, genre `house`, `size` = hauteur du faîte.

| Maison de la photo | Distance | Ce qu'elle reçoit |
|---|---|---|
| Porte bleue, à gauche (n° 3) | 32 m | `maison` |
| Au lierre, derrière (n° 4) | 45 m | `maison` |
| À tuiles rouges, coin gauche (n° 4) | 60 m | **volume**, 6,5 m, tuiles : un toit et une cheminée visibles |
| À pignon contre l'auberge (n° 5) | 62 m | `maison`, cheminée retirée si possible |
| Haute, à trois niveaux (n° 6) | 86 m | `maison` à 1,35 |
| Ses deux longs toits, tuiles et ardoise (n° 6) | 85 m | **deux volumes** accolés derrière elle, 9,3 et 7 m : seuls les toits se voient |
| Deux des trois mitoyennes (n° 7) | 108 m | `maison-longue` ; premier modèle à remplacer par un volume si le budget manque |
| La troisième (n° 7) | 95 m | **volume**, 7,2 m, sous la vigne |
| Mur ocre et pignon à tuiles, à droite (n° 8) | 45 m | `maison-longue` |
| Porte bleue, bord droit (n° 8) | 36 m | `maison` |
| Bout de la rangée (n° 8) | 52 m | `maison` |
| À tuiles orange derrière la rangée (n° 8) | 60 m | **volume**, 7 m |

Avec l'auberge, le beffroi et l'écluse : **31 000 triangles** de modèles au lieu de 39 000, plus environ 100 par volume (estimé).

### Ce qui ne passe pas

Propositions de l'Architecte, choix de l'agent ; les chiffres du plan ne sont pas changés.

| Constat | Arrangement proposé |
|---|---|
| **Hors du cercle de 17 m** : les maisons du fond vont à 75 m, la terrasse à 72 | Aucun `shrink` ne sert : 0,24 donnerait des portes de 0,4 m. Le sol fin s'arrête à 46 m : la terrasse et les maisons du fond se posent sur le relief du carreau |
| **`droite-bout` et `droite-longue` se traversent de 2,1 m** à l'échelle de l'outil | 1,2 m aux échelles proposées ; reculer la première de 1,6 m le long du quai |
| **Pieds cachés** : `fond-petite`, `fond-trois`, `lierre`, `droite-*` | Distance sûre à 10 % près ; leur ordre et leur direction sont bons |
| **Les volées du treuil** : 3,5 m de haut pour 2 m de long, dix marches | 60°, impraticable. 17 marches de 0,21 m sur 4,7 m (37°), en avançant leur pied vers la place : l'image s'étire de 15 px vers le bas |
| **`droite-bout` en miroir** | L'accepter : 50 px de large ; ou une échelle négative en largeur si le moteur l'admet |
| **`plan.mjs`** arrondit `up` au dixième et ne sait pas dire deux hauteurs sur une largeur | Les `up` du bloc JSON sont repris du relevé, au centième |

**Corrigé dans l'inventaire** : la terrasse du treuil a 3,5 m et non 2 (n° 30) ; le treuil, 4,6 m de haut, une poutre de 13 m, 8,6 m entre les poteaux (n° 31) ; quais de 2,2 m et non 1,8 (n° 15) ; les barques ont 0,7 m de haut ; leur longueur, 2 à 3 m chacune, est peu sûre (n° 19) ; l'arbre de gauche des îlots a 8 m, celui de droite 4,7 (n° 27) ; E est une vraie rivière, pas un fossé.

## Le relief

Hauteurs en mètres au-dessus de la place (0) ; axes [droite ; devant]. Les contours sont dans le bloc JSON, genres `level` et `water`, dans l'ordre où `land.levels` doit les lire : du plus large au plus précis.

| Étage | Hauteur | Comment | Sûr ? |
|---|---|---|---|
| Lit des canaux | −3,4 | sous l'eau, et sous les quais, que l'eau perçait sinon | choisi |
| **Eau**, les cinq bras | **−2,0** ; −2,2 sur la photo | la hauteur de la vraie Deûle, pour un raccord sans marche ; mur de quai vu à la pointe et à la presqu'île : 2,1 à 2,2 m | mesuré, à 0,1 près devant |
| Rive droite, quai et chemin de halage | −1,45 | 0,65 à 0,75 m au-dessus de l'eau, en deux points ; les maisons retrouvent alors leur échelle à 3 % près | mesuré, à 0,2 près |
| Herbe de la presqu'île, au premier plan | −1,8 | bordure de pierre au ras du bras D ; talus de 0 à −1,8 au pied du mur, vers [13 ; 20] | supposé, à 0,3 près |
| Chemin et maisons du fond | de 0 à **−0,9** | le quai de bois ne montre que 1,2 m au bout : une rampe (`way`) de 32 m | mesuré, à 0,3 près |
| Rive gauche, maison à porte bleue | −0,5 | 1,5 à 1,7 m au-dessus de l'eau, en trois points | mesuré, à 0,2 près |
| **Place et presqu'île de l'écluse** | **0** | niveau de référence | — |
| Piles de l'écluse | 0,6 à 1,1 | la photo, le modèle | mesuré |
| Estacade, poutre haute | 1,3 | — | supposé |
| **Terrasse du treuil** | **3,5** | 3,6 m au-dessus de la place au coin avant, 3,5 au coin du canal compté depuis l'eau, 3,3 au pied des volées | mesuré, à 0,2 près |

- **Tous les bords sont des murs** : `fade` de 0,3. Seuls la berge de la rive droite (1,45 à −2,2 sur 1,5 m) et l'herbe de la presqu'île sont des talus.
- **La place penche un peu sur la photo** : son bord semble à −0,4 le long du canal C et du bras A, vers l'auberge. Auberge et beffroi disent 0 ; garder la place plate, le quai montrera 0,4 m de pierre de plus au fond.
- **Pays plat** : tout le reste à −0,5, jusqu'à l'horizon. Aucune colline.
- **Contours à fermer sous les bâtiments** : fait pour la place ; derrière l'auberge et sous les maisons, supposé.
- **Sous l'appareil photo**, il n'y a que de l'eau : aucune berge à inventer devant.

**Le lointain**, en degrés de l'axe de la vue, à droite (+) ou à gauche (−) ; l'image va de −34 à 34° :

| Quoi | Direction | Hauteur ou distance |
|---|---|---|
| Rideau de bois continu, bleui | −34° à 34° | 1,1° au-dessus de l'horizon, pied à 1,5 km environ |
| Grands arbres ronds derrière les maisons | −33°, −30°, −27°, −22°, −16° | 11 à 17 m de haut, distance supposée de 120 à 150 m |
| Eau E | 0° à 18° | de 155 à 225 m |
| Prés clairs, trois bandes de haies | −34° à 30° | de 200 m à 1 km |
| Arbres alignés, rive gauche du canal | 24° à 29° | 15 à 20 m de haut |
| Point de fuite du grand canal | 31° | à l'horizon |

## Les matières

Couleurs lues sur la photo de jour, ciel couvert ; elles contiennent sa lumière. Tailles tirées du plan, à 20 % près. La fiche PDF donne de son côté : brique rouge `#9A5040`, grès clair `#C7B397`, ardoise `#465463`, bleu de vanne `#39556A`, vert canal `#546E62`.

| Surface | Moyenne, sombre, claire | De quoi elle est faite | Ce que le modèle montre d'autre |
|---|---|---|---|
| Auberge, brique | façade `#9b684c`, `#82523d`, `#b79c83` ; côté droit `#b87853`, `#64422e`, `#cf9267` | briques de 0,2 × 0,07 m, joints clairs à fleur, quelques-unes blanchies ; bandeaux de pierre de 0,2 m à chaque étage ; pas de gradins couverts d'une dalle | brique plus tachetée, joints perdus |
| Auberge, pierre | `#957c63`, `#745b46`, `#b29d83` | piliers en cinq ou six blocs de 0,4 m ; arcs de claveaux de 0,35 m, une clé en saillie | proche |
| Auberge, toit et bois | ardoise au ciel `#8e8f97`, `#6c6a75`, `#abaeb2` ; croisée `#31373b`, `#23282a`, `#47555e` | ardoises de 0,2 m en rangs, reflet gris du ciel ; croisées bleu-gris sur vitre sombre | ardoise plus bleue et plus sombre |
| Beffroi | brique à l'ombre `#6c4530`, `#553425`, `#7d563d` ; au jour `#b0795b`, `#855640`, `#c28e6a` ; soubassement `#73614d`, `#564534`, `#8b7964` ; galerie `#7b6955`, `#0d0a06`, `#99856d` ; ardoise `#383b44`, `#1a1d22`, `#545b5f` | brique plus fine que l'auberge, chaînes d'angle en blocs de 0,3 à 0,5 m ; soubassement en six assises de 0,4 m qui rentrent ; deux rangs de consoles | brique 10 % plus sombre |
| Maison à porte bleue | brique `#b78566`, `#854f38`, `#d4bda6` ; porte `#335576`, `#182c3f`, `#4a6d8c` ; ardoise `#4c545f`, `#282a2f`, `#80888e` | brique claire, joints larges et blancs ; planches bleues mates, heurtoir de fer ; ardoises de 0,3 m, bleutées | brique plus grosse |
| Maisons du fond | brique `#ac7455`, `#945e46`, `#bf8d6a` ; tuiles `#ab7156`, `#733e2f`, `#dda37e` ; ardoise `#67686f`, `#41414a`, `#8f9295` ; enduit `#8b6549`, `#7a573e`, `#987151` | tuiles flamandes orange en rangs droits ; enduit ocre sali sur la maison du milieu | une seule brique, un seul toit |
| Rive droite | enduit ocre `#8f6348`, `#754b36`, `#a87e62` ; tuiles `#7b4930`, `#3c1c10`, `#bc7c55` ; ardoise `#474a53`, `#2a2933`, `#676d74` | enduit écaillé sur brique ; tuiles orange à joints noirs ; ardoise presque noire, une réparation blanche | brique partout, pas d'ocre |
| Murs de quai | au jour `#876f54`, `#3b2f20`, `#c2ab8e` ; à l'ombre `#615440`, `#3a2f1f`, `#857661` ; dessus `#d2bba6`, `#997f66`, `#e5d1be` | trois ou quatre assises de blocs de 0,5 à 0,7 m, arêtes arrondies ; couronnement de 0,6 m, plus clair ; dernière assise verte | pas de modèle |
| Écluse | pile `#947c63`, `#544639`, `#c9b297` ; bois `#3e3731`, `#17130e`, `#5c544c` | blocs de 0,4 m, joints ouverts ; madriers de 0,3 m brun noir, ferrures noires | bois plus sombre |
| Quais de bois, treuil | quai `#7f6a58`, `#292117`, `#a9937d` ; treuil `#4b413a`, `#2d2623`, `#8a7767` | planches debout grises de 0,2 m, une lisse en haut, pieux carrés de 0,3 m ; poutres brunes délavées | pas de modèle |
| Pavés | place `#a89588`, `#82716c`, `#cab8a3` ; pointe `#978883`, `#746569`, `#bdac9e` ; bandes `#a7958a`, `#81706f`, `#decbb6` ; trottoir `#b69e8a`, `#7d695f`, `#d7c4ae` | pavés de 0,1 m gris violacé, joints de sable ; bandes de dalles sable de 0,4 m en losanges de 3 à 5 m ; trottoir en dalles de 0,5 m | pas de modèle ; genre `yard` |
| Terrasse du treuil | mur `#a08c78`, `#756456`, `#c3b29c` ; dessus `#baa175`, `#594d36`, `#d1b995` | blocs réguliers de 0,3 m en onze assises ; dessus de terre battue, herbe rase au bord | pas de modèle |
| Chemins | halage `#9c897c`, `#756457`, `#d8c1ae` ; fond `#7f7269`, `#50463f`, `#c6b29f` | halage : terre rose et gravier, puis pavés devant les maisons ; fond : pavés gris et sable | pas de modèle |
| Eau | sous le ciel `#8c9aa7`, `#707d88`, `#9da9b3` ; bassin `#546268`, `#242e26`, `#697981` ; bras A `#333e2c`, `#233022`, `#67736d` ; au loin `#a6b3bf`, `#6d7a6c`, `#b1bec9` ; algues `#373314`, `#1c1a0f`, `#5a512f` | miroir : gris du ciel au loin, vert noir au pied des murs, reflets de brique étirés ; rides horizontales de 0,3 à 1 m | l'eau du moteur, à comparer |
| Verdure | prés `#aea557`, `#6d713f`, `#c3b772` ; herbe de l'avant `#676a20`, `#2d340b`, `#a5a652` ; arbres `#343b16`, `#141a09`, `#7e8536` ; rideau de bois `#718183`, `#5a5f4b`, `#a6b0b8` | prés ras vert-jaune ; touffes de 0,4 à 0,8 m, ombellifères blanches ; arbres ronds, tronc nu d'un tiers | pas de modèle |
| Ciel | `#bec4ce`, `#b0bac7`, `#ccced4` | nuages pommelés gris, sans ombre au sol | ciel du jeu |

## Les éléments

OshOEz, le 2026-12-28 : quand la photo et le vrai terrain se contredisent, la photo gagne. Aucune ligne n'est donc écartée à cause du lieu.
`Genre` : une forme de `build/dressing.ts`, existante ou à écrire. Les tailles sont lues à l'œil ; l'Architecte les remesure.

### Les bâtiments

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Grande auberge à trois pignons et six arches | (418–785, 178–437) | jour | absent | fort | réutiliser | modèle `auberge`, une fois | non | fait |
| 2 | Beffroi carré, seul au milieu de la place | (865–965, 17–388) | jour | absent | fort | réutiliser | modèle `tour`, une fois, à droite de l'auberge et un peu derrière, une arête vers l'appareil | non | fait |
| 3 | Maison à porte bleue, au premier plan à gauche | (55–230, 358–710) | jour | absent | fort | réutiliser | modèle `maison`, une fois | non | fait |
| 4 | Maison derrière elle, pignon couvert de lierre, long toit d'ardoise ; bout d'une troisième à tuiles rouges | (0–130, 335–500), (0–50, 285–345) | jour | absent | fort | réutiliser | `maison` une ou deux fois, `maison-longue` pour le toit | non | fait |
| 5 | Petite maison à pignon contre l'auberge, lucarne sur le côté | (318–418, 275–405) | jour | absent | fort | réutiliser | `maison` ; sans la cheminée du pignon sur la photo | non | fait |
| 6 | Haute maison à pignon et deux longs toits, un de tuiles rouges, un d'ardoise | (225–410, 203–375) | jour | absent | fort | réutiliser | `maison` agrandie de moitié, `maison-longue` derrière | non | fait |
| 7 | Trois maisons mitoyennes à lucarnes, tout au fond | (110–240, 217–350) | jour | absent | moyen | réutiliser | `maison-longue` deux fois, en enfilade | non | fait |
| 8 | Rangée de la rive droite : trois pignons à gradins, tuiles orange, long toit d'ardoise, grosse cheminée | (1 357–1 536, 272–670) | jour | absent | fort | réutiliser | `maison-longue` deux fois, `maison` au bout, coupée par le bord de la photo | non | fait |
| 9 | Lierre et vigne sur les murs et les pignons | (30–130, 355–470), (175–225, 290–350), (1 378, 430–560) | jour | absent | moyen | réutiliser | genre `vine` | non | pas fait |
| 10 | Jardinières aux fenêtres de l'auberge et de la rive droite | (435–715, 345–355), (1 370–1 520) | jour | absent ; peintes dans la texture de l'auberge | moyen | réutiliser | `tuft` et `bush` de 0,2 m au pied des vitres | non | pas fait : elles sont peintes sur la façade |

### L'écluse, l'eau et les quais

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 11 | Écluse : porte à deux panneaux, poutre, deux piles, marches | (762–1 057, 490–710) | jour | absent | fort | réutiliser | modèle `ecluse`, une fois, pied au niveau de l'eau | non | fait |
| 12 | Eau sombre, vert-bleu, ridée, qui reflète murs et maisons | bras A à E | jour et nuit | partiel : l'eau du moteur, là où le vrai lieu en a | fort | code | creuser les bras manquants et y mettre l'eau du moteur : le village n'a aujourd'hui aucun genre pour l'eau | oui | fait ; plus claire que la photo le jour, plus verte la nuit : le shader de l'eau est commun au jeu |
| 13 | Algues et mousse au pied des murs, nappes vertes en surface | (620–700, 640–660), (850–960, 660–700), (1 100–1 180, 740–800) | jour | absent | faible | code | aplats vert-jaune sur l'eau, teinte verte au bas des murs | non | pas fait ; assise du bas mouillée, plus sombre |
| 14 | Filet d'écume sous la porte | (800–920, 645–690) | jour et nuit | absent | faible | code | un aplat blanc translucide, animé | oui | pas fait |
| 15 | Murs de quai en gros blocs à couronnement, un angle arrondi à gauche ; 2,2 m, 1,7 m à gauche | (330–762, 470–655), (510, 690–800), (1 000–1 260, 590–770), (950–1 040, 420–490) | jour | absent | fort | réutiliser | genre `wall`, du niveau de l'eau à la place | non | fait |
| 16 | Quais de bois : planches, pieux, lisse | (165–330, 380–475), (1 040–1 200, 345–430), (1 365–1 536, 610–700), (90–270, 780–864) | jour | absent | fort | code | genre à écrire : planches debout, un pieu tous les 1,5 m | oui | fait |
| 17 | Deux grands pieux et une petite vanne de bois, au tout premier plan | (270–357, 727–864) | jour | absent | fort | code | deux `rod` de 0,3 m et des planches | non | fait |
| 18 | Bollards de fonte noire, une quinzaine | (650, 542), (1 192, 590), (1 191, 655), (883, 485), (1 070, 380), plus petits le long du quai | jour | absent | fort | code | un cylindre à tête ronde, 0,4 à 0,7 m | non | fait |
| 19 | Deux barques de bois amarrées, bout à bout | (1 410–1 512, 635–715) | jour | absent | fort | code | genre à écrire : coque de 3 m environ, bancs, posée sur l'eau | oui | fait |
| 20 | Presqu'île de droite : dallage à motifs, puis herbe | (1 050–1 280, 565–680), (1 170–1 536, 690–864) | jour | absent | fort | réutiliser | `terrace` et `yard` au niveau de la place | non | fait |
| 21 | Plante d'eau retombante à l'angle du quai | (890–950, 455–510) | jour | absent | faible | réutiliser | `bush` de 1 m et `tuft` | non | fait |

### La place

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 22 | Pavés gris-bleu et bandes de pierre claire en losanges | (380–1 200, 370–590) | jour | absent | fort | code | genre `yard` pour le fond ; les bandes claires, une dizaine, en `path` étroits | oui | fait |
| 23 | Trottoir de dalles claires devant et à droite de l'auberge | (400–800, 400–450) | jour | absent | moyen | réutiliser | `yard` clair, 1,5 m de large | non | fait |
| 24 | Six tables et leurs bancs, une par arche | (445–710, 408–432) | jour et nuit | absent | fort | code | genre `table` et deux `bench` sous chaque arche | non | fait |
| 25 | Quatre bacs carrés de bois, fleuris | (392, 432), (531, 485), (692, 443), (981, 418) | jour | absent | fort | code | caisse de 0,8 m en `rod`, `bush` et fleurs roses | non | fait |
| 26 | Pots et tonnelets fleuris au pied de chaque pilier et du côté droit | (422–745, 425–440), (742–778, 385–435) | jour | absent | fort | réutiliser | genre `pot`, une douzaine, 0,4 à 0,6 m | non | fait |
| 27 | Deux îlots d'herbe ronds, un arbre, des pierres et des fleurs, de part et d'autre du beffroi | (770–865, 235–365), (955–1 050, 290–370) | jour | absent | fort | réutiliser | `yard` vert, arbres de 8 et 4,7 m, `bush`, `rubble` | non | fait |
| 28 | Sentiers de terre qui contournent les îlots | (830–880, 310–360), (1 030–1 090, 340–370) | jour | absent | moyen | réutiliser | genre `path` | non | fait |
| 29 | Petit appareil de fer au bord du quai, potence ou pompe | (1 010, 405) | jour | absent | faible | code | trois `rod`, 0,8 m | non | fait |

### La terrasse du treuil

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 30 | Terrasse de pierre, 3,5 m de haut, dessus de terre | (955–1 265, 270–355) | jour | absent | fort | réutiliser | genres `terrace` et `wall` | non | fait |
| 31 | Grand treuil de bois : deux chevalets, longue poutre, tambours et roues dentées | (1 022–1 163, 225–283) | jour | absent | fort | code | version simple en `rod` : deux poteaux de 4,6 m à 8,6 m l'un de l'autre, contrefiches, poutre de 13 m, deux tambours | oui | fait |
| 32 | Garde-corps de bois tout autour | (955–1 250, 263–300) | jour | absent | moyen | réutiliser | genre `fence`, 0,9 m | non | fait |
| 33 | Double volée de marches, muret au milieu | (1 022–1 095, 295–345) | jour | absent | fort | réutiliser | genre `litStairs` ; dix marches par volée sur la photo, 17 ou 18 pour rester praticable | non | fait |
| 34 | Estacade de bois et petites marches au bord du grand canal | (1 180–1 265, 295–370) | jour | absent | moyen | code | comme le n° 16, en plus haut, avec une rampe | oui | fait |

### Les rives et les jardins

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 35 | Quai de gauche : dalles, losanges de pavés, bord arrondi | (0–510, 590–790) | jour | absent | fort | réutiliser | comme le n° 22 | non | fait |
| 36 | Jardinet clos : barrière basse, portillon, deux arbustes | (228–365, 515–690) | jour | absent | fort | réutiliser | `fence` de 0,8 m, `gate`, deux arbres de 2,5 m, haie en `bush` | non | fait |
| 37 | Bac de roses contre la maison, pots fleuris près de la porte | (10–85, 655–720), (165–230, 670–710) | jour | absent | fort | réutiliser | `bush` à fleurs roses, `pot` | non | fait |
| 38 | Arbre contre la maison, à gauche | (0–60, 505–665) | jour | absent | fort | réutiliser | arbre de 4 m | non | fait |
| 39 | Herbes hautes et fleurs, bas à gauche et bas à droite | (0–250, 730–864), (1 170–1 536, 680–864) | jour | absent | fort | réutiliser | `tuft` serrés, `bush`, fleurs blanches et jaunes ; le premier plan | non | fait |
| 40 | Arbuste isolé et massif blanc sur la presqu'île | (1 255–1 390, 560–740) | jour | absent | fort | réutiliser | arbre de 3,5 m, `bush` à fleurs blanches | non | fait |
| 41 | Haies et jardins au pied des maisons du fond, un arbre rond devant | (150–420, 340–425), (262–325, 275–375) | jour | absent | fort | réutiliser | une vingtaine de `bush`, un arbre de 5 m | non | fait |
| 42 | Chemin pavé du fond, puis chemin de terre vers les prés | (60–420, 300–420) | jour | absent | moyen | réutiliser | genre `path` | non | fait |
| 43 | Rive droite : chemin de halage, berge d'herbe, buissons, piquets | (1 160–1 450, 200–600) | jour | absent | fort | réutiliser | `path`, `bush`, `tuft` | non | fait |
| 44 | Massifs et pots devant les maisons de droite | (1 320–1 500, 455–650) | jour | absent | moyen | réutiliser | `bush`, `pot` | non | fait |
| 45 | Sentier et petite silhouette au bout de la terrasse | (1 297, 240) | jour | absent | faible | écarté | un promeneur : le village est peuplé d'abeilles ; le sentier suit le n° 28 | non | écarté |

### Le lointain

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 46 | Prés plats vert clair, haies en lignes | (0–1 536, 185–260) | jour | partiel : les vrais champs | fort | réutiliser | `land.crops` en herbe, haies en `bush` | non | partiel : prés d'un seul ton, peu de haies |
| 47 | Grands arbres ronds derrière les maisons et l'auberge, cinq ou six | (0–480, 150–300) | jour | partiel : les vrais arbres | fort | réutiliser | arbres de 10 à 14 m | non | fait |
| 48 | Arbres alignés le long du grand canal, haie basse sur la berge | (1 165–1 440, 170–290) | jour | partiel | fort | réutiliser | arbres de 8 m tous les 12 m, `bush` | non | fait |
| 49 | Rideau de bois continu à l'horizon, bleui par la brume | (0–1 536, 160–195) | jour | partiel : à vérifier | fort | réutiliser | le lointain du moteur | non | fait |
| 50 | Pont ou digue au bout du canal | (1 395–1 465, 190–212) | jour | absent | faible | plus tard | invisible à cette distance dans le jeu ; à revoir si le vrai canal est masqué | non | à faire |
| 51 | Ciel gris, nuages pommelés | tout le haut | jour | absent : ciel du jeu | moyen | écarté | le ciel est commun à toute la ligne, comme décidé par OshOEz pour la nuit le 2026-12-28 | non | écarté |

### Ce qui bouge, et la nuit

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 52 | La porte de l'écluse coulisse (fiche PDF : « peut coulisser si elle est séparée ») | (840–930, 530–670) | jour et nuit | absent | faible | plus tard | séparer la porte par une boîte et non un plan : `batiment.mjs` ne sait pas le faire | non | fait |
| 53 | Deux lanternes sur les poteaux de l'écluse, une lueur derrière la pile gauche | (827, 492), (945, 518), (795, 517) | nuit | absent | fort | réutiliser | trois `bulbs`, deux `lamp` | non | fait |
| 54 | Chambre des cloches embrasée, galerie éclairée par-dessous | (875–955, 97–155), (867–965, 155–210) | nuit | absent | fort | réutiliser | deux `lamp` fortes à y 14, une sous la galerie, `glow` dans les baies | non | fait |
| 55 | Points de lumière sur les arêtes du toit et de la galerie, un à la pointe | (916, 10), (903–933, 43), (885–942, 68), (960, 100), (965, 157) | nuit | absent | moyen | réutiliser | une dizaine de `bulbs` | non | fait |
| 56 | Porche doré : une lanterne par arche, sept entre les arches | (450–740, 372–390) | nuit | absent | fort | réutiliser | treize `bulbs`, six `lamp`, `spill` sur le trottoir | non | fait |
| 57 | Fenêtres de l'auberge allumées : six à l'étage, trois aux pignons, une lucarne | (435–715, 310–350), (460–695, 250–282), (520, 232) | nuit | absent | fort | réutiliser | dix `pane` | non | fait |
| 58 | Lampe au coin droit de l'auberge | (768, 353) | nuit | absent | faible | réutiliser | `bulbs` | non | fait |
| 59 | Maison à porte bleue : lanterne à gauche de la porte, trois fenêtres, lampe du portillon | (93, 620), (155, 545), (190, 630), (152, 478), (346, 642) | nuit | absent | fort | réutiliser | deux `bulbs`, deux `lamp`, trois `pane`, `spill` | non | fait |
| 60 | Maisons du fond : cinq ou six appliques, une dizaine de fenêtres | (110–420, 285–395) | nuit | absent | fort | réutiliser | `bulbs`, `pane`, trois `lamp` | non | fait |
| 61 | Rive droite : cinq lanternes, quatre fenêtres | (1 353, 438), (1 408, 500), (1 440, 525), (1 492, 578), (1 525, 592) | nuit | absent | fort | réutiliser | `bulbs`, `pane`, trois `lamp` | non | fait |
| 62 | Terrasse : lampe sur chaque poteau du garde-corps, trois sur le treuil, marches éclairées | (960–1 250, 265–285), (1 047, 228), (1 085, 226), (1 140, 228), (1 030, 300) | nuit | absent | fort | réutiliser | une quinzaine de `bulbs`, deux `lamp` | non | fait |
| 63 | Balises le long du grand canal, sur les deux rives, jusqu'à l'horizon | (1 310–1 410, 195–240), (1 310–1 455, 190–415) | nuit | absent | fort | réutiliser | `bulbs` tous les 8 m, une vingtaine | non | fait |
| 64 | Longs reflets dorés dans les trois eaux | (220–300, 440–520), (440–740, 560–860), (800, 680–860), (945, 730–820), (1 020–1 330, 270–520), (1 400, 690–730) | nuit | à vérifier : le reflet des lampes sur l'eau du moteur | fort | code | si l'eau ne reflète pas les lampes : une traînée verticale en `glow` sous chaque lampe, ondulée. La fiche PDF y tient | oui | fait |
| 65 | Ciel bleu nuit, nuages lourds | tout le haut | nuit | absent : ciel violet | moyen | écarté | OshOEz, le 2026-12-28 : le ciel de nuit du jeu reste tel quel, commun à toute la ligne | non | écarté |

## Les places

Ce que la photo impose :

- la vue est prise de haut, au-dessus du bassin, face à la pointe de la place ; l'horizon passe au-dessus du faîte de l'auberge, seul le beffroi le dépasse ;
- l'auberge est au fond de la place, façade vers l'appareil, son côté droit visible ;
- le beffroi est seul, à droite de l'auberge et un peu derrière, une arête vers l'appareil : rien ne le touche ;
- la terrasse du treuil est derrière le beffroi, à droite, au bord du grand canal ;
- l'écluse est à la pointe avant droite de la place, entre le bassin et le grand canal, porte vers l'appareil ;
- la maison à porte bleue est sur l'autre rive du bras de gauche, au tout premier plan ; la rangée de droite sur l'autre rive du grand canal, coupée par le bord ;
- les maisons du fond suivent le bras de gauche, en file, jusqu'à l'auberge ;
- la place reste vide au milieu.

Tirées du plan (relevé du 2026-12-29), en mètres : [droite, devant] ; dans `spots`, le troisième nombre est la hauteur. Le premier nombre de chaque nom est le numéro de l'élément. `up` est la hauteur du sol au-dessus de la place. Les bâtiments sont dans « Le plan ».

- « Vu » : lu sur la photo, sur un sol à la hauteur `up`. « Supposé » : le pied est caché, ou le tracé complète la photo.
- Dans une `line`, un troisième nombre est la hauteur de ce point. Pour `water`, il marque un bord de quai qui cache la ligne d'eau : l'eau reste à −2,2.
- Pour un quai ou un mur « dessus », `up` est la hauteur du **dessus** : il descend de `size` à partir de là.
- Genres sans forme dans `build/dressing.ts` à ce jour : `level`, `water`, `quay`, `woodQuay`, `boat`, `bollard`, `band`, `table`, `planter`, `winch`, `crane`, `house`.
- Une volée est un seul élément, du pied à la tête, chaque point avec sa hauteur. Au n° 33, les têtes sont celles de la photo ; les pieds sont avancés à 4,7 m, d'équerre sur le mur de la terrasse, pour 17 à 18 marches au lieu d'une pente de 60° (choix de l'agent, jamais vu en jeu). `litStairs` : la nuit, les marches sont éclairées (n° 62).
- La hauteur des bacs, des pots et des tables compte leurs fleurs ou leurs dossiers. Les six tables sont au premier tiers du porche, une par arche.
- Au-delà de 45 m, l'erreur vaut 1 à 2 m par pixel ; pour le grand canal après 150 m, l'eau E et les arbres n° 47 et 48, seuls l'ordre et la direction comptent.
- Pas de place au sol : n° 9, 10, 13, 14, 46, 49 à 65. Les lumières se posent sur les modèles.

```json
{
"place, niveau 0 (vu)": {"kind":"level","line":[[-18.6,-3.6],[-15,-0.2],[-10.4,4.7],[-5.9,9.8],[-2.3,13.9],[0.1,11.9],[1.1,9],[3.6,6.2],[6.4,3.2],[5.5,2.3],[4.9,0.3],[7.8,-2.5],[11.4,-7.4],[13.8,-10.1],[13.1,-11.3],[20.1,-21],[26.8,-30.1],[32.6,-38.6],[26.1,-31.5],[23.3,-38],[20.3,-40.9],[17.6,-55.9],[12,-72.5],[2.6,-72.5],[0.2,-14.6],[-1.2,-5.7],[-16.2,-7],[-21.9,-14.3]]},
"presqu’île de l’écluse, niveau 0 (vu)": {"kind":"level","line":[[6.6,17],[7.8,18.2],[9.2,19.5],[10.5,20.6],[12.2,19.5],[13.8,16],[12.5,14.6],[10.9,13.2],[9.3,11.8],[7.5,9.5]]},
"30 terrasse du treuil, 3,4 m au-dessus de la place (vu)": {"kind":"level","up":3.55,"line":[[15.7,-45.7],[18.1,-41.3],[20.2,-38.9],[23.4,-35.1],[26.1,-32.3],[30.3,-37.3],[35.9,-44.8],[43.9,-54.9],[43.3,-56],[40.6,-58.4],[37.8,-60.8],[32.3,-59.6],[27,-58.4],[20.8,-50.6]]},
"rive gauche, 0,5 m sous la place (vu)": {"kind":"level","up":-0.52,"line":[[-12.8,26.5],[-11.3,25.4],[-9.9,24.3],[-8.7,23.4],[-8.2,22.6],[-7.1,21.7],[-6,20.7],[-5.9,20.2],[-6.8,19.5],[-8.4,18.1],[-11.3,14.9],[-14.5,11.4]]},
"rive gauche, derrière les maisons (supposé)": {"kind":"level","up":-0.52,"line":[[-14.5,11.4],[-18.4,7.3],[-23.4,1.2],[-56.5,-44.8],[-59.3,-41.9],[-13.9,26.5],[-12.8,26.5]]},
"chemin des maisons du fond, de 0 au bord de l’auberge à −0,9 au bout (vu)": {"kind":"level","line":[[-18.6,-3.6,0],[-22.6,-8.7,-0.3],[-27.6,-14.5,-0.5],[-32.5,-20,-0.7],[-39.1,-27.6,-0.9],[-51.7,-42.1,-0.9],[-60.5,-51.2,-0.9],[-63.5,-62.5,-0.9],[-37.1,-31.7,-0.5],[-24.8,-16.9,-0.2],[-21.9,-14.3,0]]},
"rive droite, 1,4 m sous la place, 0,7 m au-dessus de l’eau (vu)": {"kind":"level","up":-1.46,"line":[[18.3,12.1],[19.1,12.8],[19.1,14],[19.5,15.2],[19.6,18.3],[19.6,19.1],[21.4,16.4],[20.9,15.2],[22,10.7],[23.6,5.5],[25.1,1.7],[26.4,-2.9],[37.1,-23.6],[51.7,-45.8],[87,-100.9],[172.5,-243.7],[166.2,-243.7],[95.8,-126.5],[66.9,-76.5],[45.8,-42.9],[30.5,-17.4],[22.2,-4.9],[16.5,4.9],[13.8,8.8],[15.7,11.2]]},
"39 langue d’herbe du premier plan, 0,3 à 0,5 m au-dessus de l’eau du côté du bras D (vu)": {"kind":"level","up":-1.78,"line":[[13.3,17.2],[15.4,17.2],[16.4,18.6],[16.7,20.8],[17.1,22.9],[15.7,25.2],[9.6,25.2],[9.1,22.7],[10.7,20.7]]},
"12-A bras de gauche (vu)": {"kind":"water","up":-2.19,"line":[[-38.9,-26.8],[-33,-21],[-27.7,-15.5],[-22.8,-10],[-18.1,-4.6],[-15.7,-2],[-10.8,3.5],[-6,9.5],[-2.3,14.1],[-5.9,20.8],[-5.9,20.2,-0.5],[-8.4,18.1,-0.5],[-11.3,14.9,-0.5],[-14.5,11.4,-0.5]]},
"12-A bras de gauche, partie que la maison cache (supposé)": {"kind":"water","up":-2.19,"line":[[-38.9,-26.8],[-51.1,-40],[-30.2,-8.7],[-14.5,11.4,-0.5]]},
"12-B bassin (vu)": {"kind":"water","up":-2.19,"line":[[-2.3,14.1],[0.1,12.7],[0.9,13.5],[2,13],[2.5,13.1],[4.6,16.1],[6,17.7],[6.6,17.4],[8.7,19.1],[9.7,21.1],[8.8,24.5],[-10.3,24.5],[-8.7,23.2],[-7.3,22.1],[-6,21],[-5.9,20.7]]},
"12-C grand canal, près de l’écluse (vu)": {"kind":"water","up":-2.19,"line":[[7,-0.3],[8.9,-4.4],[14.3,-11.5],[15.3,-15.5],[20.9,-23.2],[27.6,-32.1],[33,-39.1],[34.5,-39.6],[44.1,-54.1],[67.4,-106.2],[86.3,-138.4],[147.2,-243.4],[253.6,-422.5],[227.6,-352.2],[118.9,-168.7],[79.6,-101.9],[51.4,-54.1],[35.2,-27.5],[25.2,-11.9],[18.2,-0.1],[14.8,5.8],[11.8,13.9,0],[10.9,13.2,0],[9.3,11.8,0],[7.5,9.5,0]]},
"12-D petit bras de droite (vu)": {"kind":"water","up":-2.19,"line":[[18.5,12.8],[19.1,14],[19.2,15.9],[19.7,18.3],[19.8,19],[17.7,22.2],[17.3,20],[16.9,17.8],[16.8,15.6]]},
"12-D jonction du petit bras avec le grand canal, sous l’arbuste (supposé)": {"kind":"water","up":-2.19,"line":[[16.8,15.6],[18.5,12.8],[16.9,9.5],[15.8,7.8],[14.8,6.2],[12.6,14.6,0],[13.8,16,0],[12.2,19.5,0]]},
"12-E eau du fond (vu)": {"kind":"water","up":-2.19,"line":[[10.4,-114],[15.1,-110.8],[25.6,-112.3],[33.1,-126.3],[51,-152.4],[70.1,-168.7],[72.4,-210.5],[69,-233.2],[53.1,-214.8],[39.7,-194.9],[21.6,-181],[3.2,-223.6],[2.6,-168.7]]},
"15 mur de quai de la place, dessus, côté gauche (vu)": {"kind":"quay","size":2.1,"line":[[-18.6,-3.6],[-15,-0.2],[-10.4,4.7],[-5.9,9.8],[-2.3,13.9]]},
"15 mur de quai de la pointe jusqu’à l’écluse, dessus (vu)": {"kind":"quay","size":2.1,"line":[[-2.3,13.9],[-1.1,12.9],[0.1,11.9]]},
"15 bajoyer gauche derrière l’écluse, dessus (vu)": {"kind":"quay","size":2.1,"line":[[3.6,6.2],[6.4,3.2],[5.5,2.3]]},
"15 mur de quai du grand canal, dessus (vu)": {"kind":"quay","size":2.1,"line":[[7.8,-2.5],[11.4,-7.4],[13.8,-10.1]]},
"15 mur de quai de la presqu’île, dessus (vu)": {"kind":"quay","size":2.1,"line":[[6.6,17],[7.8,18.2],[9.2,19.5],[10.5,20.6],[12.2,19.5]]},
"15 quai de la presqu’île côté grand canal, dessus (vu)": {"kind":"quay","size":2.1,"line":[[9.3,11.8],[10.9,13.2],[12.5,14.6],[13.8,16]]},
"15 mur de quai de la rive gauche, dessus, angle arrondi (vu)": {"kind":"quay","up":-0.52,"size":1.6,"line":[[-8.7,23.4],[-8.2,22.6],[-7.1,21.7],[-6,20.7],[-5.9,20.2]]},
"15 mur de quai de la rive gauche, côté bras A, dessus (vu)": {"kind":"quay","up":-0.52,"size":1.6,"line":[[-5.9,20.2],[-6.8,19.5],[-8.4,18.1],[-11.3,14.9],[-14.5,11.4]]},
"15 bout de quai de pierre au pied de la terrasse, dessus (vu)": {"kind":"quay","size":2,"line":[[27.7,-31.5],[32.6,-38.6]]},
"16 quai de bois du chemin du fond, dessus (vu)": {"kind":"woodQuay","size":1.2,"line":[[-18.6,-3.6,0],[-22.6,-8.7,-0.3],[-27.6,-14.5,-0.5],[-32.5,-20,-0.7],[-39.1,-27.6,-0.9]]},
"16 quai de bois du grand canal, dessus (vu)": {"kind":"woodQuay","size":1.9,"line":[[13.1,-11.3],[16.4,-15.8],[20.1,-21],[26.8,-30.1]]},
"16 quai de bois de la rive gauche, dessus (vu)": {"kind":"woodQuay","up":-0.52,"size":1.6,"line":[[-12.8,26.5],[-11.3,25.4],[-9.9,24.3],[-8.7,23.4]]},
"16 quai de bois de la rive droite, dessus (vu)": {"kind":"woodQuay","up":-1.46,"size":0.7,"line":[[18.3,12.1],[19.1,12.8],[19.1,14],[19.5,15.2],[19.6,18.3],[19.6,19.1]]},
"16 pieux du quai du fond (vu)": {"kind":"post","up":-2.19,"spots":[[-37.5,-25.1,1.9],[-33.6,-19.5,2.4],[-33.1,-21,1.6],[-31.2,-19,1.7],[-29.3,-17.1,1.7],[-27.8,-15.5,1.7],[-25.7,-13.1,1.7],[-24.2,-11.5,1.8],[-22.7,-9.8,1.7],[-21.2,-8.1,1.8]]},
"16 pieux du quai du grand canal (vu)": {"kind":"post","up":-2.19,"spots":[[12.6,-8.7,3.3],[27.4,-30.9,3.2]]},
"16 pieux du quai de la rive droite (vu)": {"kind":"post","up":-2.19,"spots":[[19.2,14.2,1.2],[19.3,15.6,1.3],[19.3,16.4,1.3],[19.7,18.3,1]]},
"17 deux grands pieux du premier plan (vu)": {"kind":"post","up":-2.19,"spots":[[-9.9,24.2,2.4],[-8.7,23.3,2.4]]},
"19 deux barques, bout à bout (vu)": {"kind":"boat","up":-2.19,"rows":0,"spots":[[19.7,14.6,0.8],[19.9,16.6,0.7]]},
"18 bollards de la pointe et de la presqu’île (vu)": {"kind":"bollard","spots":[[-3.4,11.2,1],[10.5,20.1,0.9],[12.2,15.3,0.9]]},
"18 bollards du quai du grand canal (vu)": {"kind":"bollard","spots":[[4.7,4.2,1],[8,-3.8,1],[8.8,-5.1,0.5],[13,-12.9,0.5],[18.1,-20.3,0.8],[19.5,-22.4,0.4],[22.2,-27.9,0.7]]},
"18 bollards du quai du bras A (vu)": {"kind":"bollard","spots":[[-18.6,-4,0.4],[-17.5,-3.3,0.4],[-16.2,-1.8,0.3],[-13.7,-0.5,0.4],[-11.8,2.3,0.6]]},
"21 plante d’eau à l’angle du quai (vu)": {"kind":"bush","up":-1.04,"spots":[[6.5,0.9,1.9]]},
"11 marches à droite de l’écluse (vu)": {"kind":"step","size":0.23,"line":[[6.7,16],[8.1,14.9]]},
"11 muret courbe à gauche de l’écluse, son pied (vu)": {"kind":"wall","size":0.5,"line":[[-0.6,10.9],[-0.9,7.8],[0.2,6.2],[1.3,5.4]]},
"22 pavés gris-bleu (vu)": {"kind":"yard","line":[[-15.4,-4.4],[-9.1,-4.4],[-0.9,-4.4],[1,-12.4],[2.4,-25.5],[6,-20.3],[9,-18],[12.1,-21.3],[17.2,-23.9],[10.2,-11.8],[6.4,-5.7],[1.7,-0.3],[-0.8,7.2],[-0.7,11.2],[-2.3,12.9],[-4.5,10],[-8.1,5.3],[-12,0]]},
"22 pavés de la presqu’île (vu)": {"kind":"yard","line":[[9.1,12.5],[10.7,13.9],[12.2,15.3],[13.5,16.5],[12,19.3],[10.6,20.1],[9.4,18.8],[8.1,17.5],[7.3,15.9]]},
"22 bande claire, du quai gauche à la pointe (vu)": {"kind":"band","size":0.4,"line":[[-16.3,-4.4],[-12,0],[-8.3,2.9],[-5,6.3],[-2.3,9.1],[-0.6,11.1]]},
"22 bandes claires de la pointe, en losange (vu)": {"kind":"band","size":0.4,"line":[[-4.8,10.3],[-4.7,7],[-2.6,4.2],[0,1.6],[3.4,-0.7],[6.2,-3.6]]},
"22 bande claire, au milieu (vu)": {"kind":"band","size":0.4,"line":[[-2.7,2.3],[-0.5,5.9],[-2.3,9.1],[-4.5,10.4]]},
"22 bande claire, de la pointe à l’écluse (vu)": {"kind":"band","size":0.4,"line":[[-3.4,11.1],[-2.3,9.1],[-0.6,8.4]]},
"22 bande claire, au pied du beffroi, vers le quai (vu)": {"kind":"band","size":0.4,"line":[[1.7,0],[4.9,-4.4],[8.8,-9.3],[13.2,-16.4],[18.5,-23.9]]},
"22 bandes claires de la presqu’île, en croix (vu)": {"kind":"band","size":0.4,"line":[[8.9,18.8],[10.8,17.3],[13.1,15.9]]},
"22 bandes claires de la presqu’île, seconde branche (vu)": {"kind":"band","size":0.4,"line":[[11.1,14.4],[10.8,17.3],[12.3,18.6]]},
"22 losange clair de la presqu’île, près des marches (vu)": {"kind":"band","size":0.4,"line":[[8.6,15.1],[8.4,17.9],[10.6,16.8],[10.5,15.2],[9.2,15.4]]},
"23 trottoir de dalles claires (vu)": {"kind":"yard","line":[[-16.5,-5.7],[-16.4,-7.4],[-8.8,-6.6],[-1.2,-5.7],[-0.5,-9.1],[1.1,-15.8],[2.1,-15.2],[0.3,-6.6],[-0.7,-3.6],[-9.1,-4.4],[-15.2,-5.3]]},
"24 six tables et leurs bancs, sous les arches (vu)": {"kind":"table","spots":[[-15,-8.4,0.9],[-12.5,-7.9,0.9],[-10,-7.7,0.9],[-7.5,-7.4,0.9],[-5.1,-7.2,0.9],[-2.7,-7.7,0.7]]},
"25 quatre bacs carrés fleuris (vu)": {"kind":"planter","spots":[[-16.5,-3.8,1.5],[-8.5,4.7,1.5],[-2.8,-1.4,1.7],[10.5,-7.2,1.5]]},
"26 pots au pied des piliers (vu)": {"kind":"pot","spots":[[-16,-7,0.8],[-13.5,-7,0.7],[-10.9,-4.9,1.2],[-8.8,-6.6,0.8],[-6.3,-5.9,0.9],[-4.1,-5.7,0.9],[-1.6,-5.3,0.9]]},
"26 pots du côté droit de l’auberge (vu)": {"kind":"pot","spots":[[-0.8,-6.3,1.3],[-0.4,-8.8,1.1],[-0.2,-10.8,1.3],[0.2,-11.8,0.9],[0.6,-13.2,1.3]]},
"27 îlot d’herbe de gauche (vu)": {"kind":"yard","line":[[0.2,-29.7],[2.4,-27.5],[5.2,-30.6],[7.9,-39.2],[7.7,-49.9],[5,-55.9],[0.2,-54.3]]},
"27 îlot d’herbe de droite (vu)": {"kind":"yard","line":[[12.8,-27.9],[15.3,-25.1],[18.2,-27.9],[20.2,-32.9],[20.2,-39.7],[18.6,-43.3],[15.1,-42.1]]},
"27 arbres des deux îlots (vu)": {"kind":"tree","spots":[[3.6,-35.4,8],[15,-29.7,4.7]]},
"27 massifs des îlots (vu)": {"kind":"bush","spots":[[5.5,-34.4,1.6],[1.6,-38,1.7],[16.9,-29.7,1.5],[14.2,-31.5,1.4]]},
"27 bac de pierre et rochers (vu)": {"kind":"pot","spots":[[1.8,-29.7,1.1],[16.3,-27.9,1.1]]},
"28 sentier derrière le beffroi, à gauche (vu)": {"kind":"path","size":2,"line":[[7.4,-29.7],[8.5,-40.9],[8,-50.6],[11.8,-52.8]]},
"28 sentier au fond, vers les prés (vu)": {"kind":"path","size":2,"line":[[8.8,-64.5],[10.7,-59.1],[16.7,-55.9]]},
"28 sentier de droite, du beffroi aux marches (vu)": {"kind":"path","size":1.8,"line":[[18.1,-22.4],[20.3,-29.7],[20.5,-36.4],[19.7,-40.9],[16.3,-48.5]]},
"28 sentier au pied des marches, vers le quai (vu)": {"kind":"path","size":1.5,"line":[[20.3,-29.7],[23.6,-37],[25.6,-30.6]]},
"29 petit appareil de fer (vu)": {"kind":"crane","spots":[[14,-15.8,0.8]]},
"30 bac de pierre au pied de la terrasse (vu)": {"kind":"pot","spots":[[22.9,-27.5,1.1]]},
"30 mur de la terrasse, dessus, côté place (vu)": {"kind":"wall","up":3.55,"size":3.4,"line":[[15.7,-45.7],[18.1,-41.3],[20.2,-38.9],[23.4,-35.1],[26.1,-32.3]]},
"30 mur de la terrasse, dessus, côté canal (vu)": {"kind":"wall","up":3.55,"size":5.5,"line":[[26.1,-32.3],[30.3,-37.3],[35.9,-44.8],[43.9,-54.9]]},
"31 treuil, les deux poteaux (vu)": {"kind":"winch","up":3.55,"rows":76,"spots":[[23.3,-48.6,4.6],[31.7,-50.6,4.7]]},
"31 tambours et roues dentées (vu)": {"kind":"winch","up":3.55,"spots":[[22.9,-52.7,1.1],[24.7,-49.6,1.7],[34.2,-53.8,1.8]]},
"32 garde-corps côté place (vu)": {"kind":"fence","up":3.55,"size":1.2,"line":[[21.9,-36.6],[23.1,-35.8],[24.8,-34.4],[26.3,-33],[28.2,-35.1],[31.8,-39.7]]},
"32 garde-corps côté place, à gauche (vu)": {"kind":"fence","up":3.55,"line":[[15.9,-46.7],[17,-43.9],[18.9,-42.2],[20.4,-39.7]]},
"32 garde-corps côté canal (vu)": {"kind":"fence","up":3.55,"line":[[35.1,-43.9],[37.5,-46.7],[42.4,-53.8]]},
"32 garde-corps du fond (vu)": {"kind":"fence","up":3.55,"line":[[43.3,-56],[40.6,-58.4],[37.8,-60.8],[32.3,-59.6],[28.5,-57.2],[26.7,-57.2],[19.4,-49.6],[15.9,-46.7]]},
"33 volée de gauche, du pied à la tête (tête vue, pied avancé)": {"kind":"litStairs","size":2,"line":[[17.5,-35.8,0],[21.1,-38.9,3.6]]},
"33 volée de droite, du pied à la tête (tête vue, pied avancé)": {"kind":"litStairs","size":2,"line":[[19.1,-33.5,0],[22.7,-36.6,3.6]]},
"34 estacade, poutre haute (vu)": {"kind":"woodQuay","up":1.25,"size":3.3,"line":[[33,-42],[34.6,-40.7],[39.7,-46.9]]},
"34 pieux de l’estacade (vu)": {"kind":"post","up":-2.19,"spots":[[34.5,-39.6,4.1],[38.2,-45.2,4.4],[41.1,-49.7,3.7]]},
"34 cinq marches entre le quai et l’estacade (vu)": {"kind":"step","line":[[32.4,-40.9],[34,-48.5]]},
"35 dalles et losanges de pavés de la rive gauche (vu)": {"kind":"yard","up":-0.52,"line":[[-17.1,21.7],[-15.5,21],[-14.2,20.7],[-12.3,19.8],[-10.2,19.3],[-10.4,16.7],[-8.2,18.8],[-6.2,20.4],[-8.3,22.3],[-9.7,23.3],[-10,23.9],[-12,22.2],[-14.1,22.2],[-16.3,22.9]]},
"36 barrière basse du jardinet (vu)": {"kind":"fence","up":-0.52,"size":0.9,"line":[[-12.7,20],[-11.6,20]]},
"36 portillon (vu)": {"kind":"gate","up":-0.52,"size":0.9,"line":[[-11.5,19.8],[-10.4,19.2]]},
"36 arbre du jardinet (vu)": {"kind":"tree","up":-0.52,"spots":[[-12.9,17.8,3.8]]},
"36 haie du jardinet, le long du quai (vu)": {"kind":"bush","up":-0.52,"spots":[[-12.2,16.7,2.2],[-10.3,18.8,1.9],[-14,13.7,1.4]]},
"36 sentier du jardinet (vu)": {"kind":"path","up":-0.52,"size":1,"line":[[-11,19.3],[-12.3,17.7],[-14.2,16.2]]},
"37 bac de roses contre la maison (vu)": {"kind":"bush","up":-0.52,"spots":[[-16.1,21.5,1.5]]},
"37 pots fleuris près de la porte (vu)": {"kind":"pot","up":-0.52,"spots":[[-13.3,21.1,1],[-12.8,20.6,0.9]]},
"38 arbre contre la maison, à gauche (supposé)": {"kind":"tree","up":-0.52,"spots":[[-17.5,20.4,4.9]]},
"39 herbes hautes de la rive gauche (vu)": {"kind":"bed","up":-0.52,"line":[[-16.3,22.9],[-14.1,22.2],[-12,22.2],[-10.2,24],[-11.4,25.3],[-12.9,26.4],[-13.5,27.1]]},
"39 herbes hautes de la presqu’île (vu)": {"kind":"bed","up":-1.78,"line":[[10.7,20.7],[14.3,19.5],[16.2,18.9],[16.7,21],[17,23.1],[15.7,25.2],[9.6,25.2],[9.1,22.7]]},
"40 arbuste isolé de la presqu’île (vu)": {"kind":"tree","up":-1.04,"spots":[[13.4,20.5,4]]},
"40 massif blanc et buissons (vu)": {"kind":"bush","up":-1.57,"spots":[[12.3,21.1,1.5],[14.8,20.1,1.4],[13.5,21.1,1.1],[10.9,25.3,1.3]]},
"41 haies au pied des maisons du fond (vu)": {"kind":"bush","up":-0.52,"spots":[[-49.4,-41.9,1.1],[-45.4,-37.5,1.4],[-41.5,-33.6,1.4],[-35.4,-25.9,1.5],[-31.9,-22.6,1.5],[-28.8,-18.6,1.6],[-25.9,-15.6,1.4],[-22,-11.6,1.5],[-19.6,-9.9,1.4],[-18.5,-11.6,1]]},
"41 arbre rond devant les maisons (vu)": {"kind":"tree","up":-0.42,"spots":[[-27.2,-19.6,7.2]]},
"42 chemin pavé du fond (vu)": {"kind":"path","size":4,"line":[[-21,-8.4,-0.1],[-27.6,-16.8,-0.4],[-36.4,-26.7,-0.7],[-46.3,-37.8,-0.9],[-58.3,-51.2,-0.9]]},
"42 chemin de terre vers les prés (vu)": {"kind":"path","up":-0.94,"size":4,"line":[[-58.3,-51.2],[-68.4,-64.2],[-73.1,-79.9],[-79.7,-84.6]]},
"43 chemin de halage de la rive droite (vu)": {"kind":"path","up":-1.46,"size":3,"line":[[18.1,10.3],[21,2.3],[25.4,-5.8],[32.8,-17.4],[50.5,-45.8],[77.5,-87.6],[115,-149.2],[189.6,-274.6]]},
"43 buissons de la berge (vu)": {"kind":"bush","up":-1.46,"spots":[[16.8,6.7,2],[24.7,-7.4,2.1],[45,-40.3,2.4],[58.3,-62.9,1.4],[68,-78.6,2.5],[97.3,-126.5,2.5],[33.1,-21.6,1.6]]},
"44 massifs devant les maisons de droite (vu)": {"kind":"bush","up":-1.46,"spots":[[24.7,-0.6,1.7],[24,2,1.3],[22.1,7.8,1.6],[20.1,14.8,1.6]]},
"44 pots devant les maisons de droite (vu)": {"kind":"pot","up":-1.46,"spots":[[21.3,9.9,0.9],[20.1,15.6,0.5]]},
"4 maison à tuiles rouges derrière le lierre (supposé)": {"kind":"house","up":-0.52,"size":6.5,"line":[[-36,-3],[-31,0.9],[-27.9,-3.9],[-33,-8]]},
"6 long corps derrière la haute maison, toit de tuiles (supposé)": {"kind":"house","up":-0.52,"size":9.3,"line":[[-34.6,-37.5],[-29.8,-35.5],[-27.2,-40.7],[-32.2,-43]]},
"6 corps bas contre le long, toit d’ardoise (supposé)": {"kind":"house","up":-0.52,"size":7,"line":[[-31.1,-32.2],[-28,-30.8],[-23.5,-40.2],[-26.7,-41.9]]},
"7 troisième maison mitoyenne (supposé)": {"kind":"house","up":-0.73,"size":7.2,"line":[[-45.9,-42.8],[-40.1,-38.4],[-36.4,-43.4],[-43,-48.9]]},
"1 aile arrière de l’auberge, à droite (supposé)": {"kind":"house","size":10,"line":[[-4,-14.6],[1.2,-14],[1.9,-18.9],[-3.3,-19.6]]},
"8 maison à tuiles orange derrière la rangée de droite (supposé)": {"kind":"house","up":-1.46,"size":7,"line":[[31,-4],[37,-6],[38.9,-0.9],[33,1]]},
"47 grands arbres derrière les maisons, pied supposé (supposé)": {"kind":"tree","up":-0.94,"spots":[[-65.3,-54.7,11.3],[-73.2,-82.2,14.3],[-63.7,-82.2,16.6],[-51.3,-82.2,15.9],[-36.6,-82.2,15.3]]},
"48 arbres le long du grand canal (vu)": {"kind":"tree","up":-1.46,"spots":[[158.3,-281.6,15],[248.7,-440.2,16.1],[343.5,-608.7,19.4],[475.5,-837.9,20.2],[129.7,-304.5,16.1],[93.2,-165.8,8]]},
"48 arbres de la rive droite (vu)": {"kind":"tree","up":-1.46,"spots":[[128.5,-157.2,7],[145.9,-196.8,7.5]]}
}
```

## Ce qui jure, sans être un manque

| | Constat, avant le placement | Correction |
|---|---|---|
| Échelle | Tranché par l'Architecte : beffroi de 21 m, auberge de 12 m ; ils dépassent les 10 à 16 m des tours des autres villages | Voir « La taille du beffroi » |
| Taille | La place, les deux rives et les maisons vont à 75 m du centre | La photo a le droit de dépasser |
| Budget | Treize modèles posés : 34 970 triangles, sur 100 000 environ pour le village entier | voir « Le budget » |
| Textures | La maison a de grosses briques, l'auberge et la maison longue de petites | Ne pas agrandir la maison de plus de moitié |

## Plus tard, par Meshy

| N° | Élément | Image à fournir ou à générer | Crédits estimés | Autres villages qui s'en serviraient |
|---|---|---|---|---|
| 31 | Grand treuil de bois | recadrage (1 022–1 163, 225–283), très petit : à redessiner d'abord | 34 | les ports et les carrières |
| 19 | Barque | recadrage (1 410–1 512, 635–715) | 34 | tout village au bord de l'eau |

## Ce qui n'est pas vérifié

- Un vrai téléphone : fluidité et mémoire.
- Une comparaison par un agent qui ne l'a pas construit.
- La distance des maisons du fond et de droite, dont le pied est caché : à 10 % près.
- La descente de la cabine est tenue par les essais de la halte, pas regardée image par image.

## Les tours

| Tour | Manques d'effet fort | Faits | Triangles et appels de dessin |
|---|---|---|---|
| 1 | tout | bâtiments, étages, canaux et quais aux places du plan | — |
| 2 | place nue, aucun treuil ni barque | pavés et bandes claires, quais de bois, treuil, barques, bollards, arbres, massifs ; halte au km 19,6 | — |
| 3 à 5 | nuit éteinte, eau sans reflets, pavés trop lâches | lampes, vitres, longs reflets sur l'eau ; pavés serrés ; briques et ardoises aux teintes de la photo | 512 737 et 135 |
| 6 et 7 | porche qui semble muré, quais bruns en trop gros blocs, eau qui perçait les terrasses, maison du fond aux murs nus | porche assombri dans sa texture ; quais en pierres de 0,4 m, grises à beiges ; canal en une seule nappe plate ; labours de gauche remplacés par des prés ; maison du fond sous tuiles | 441 548 et 144 |
| 8 | la nuit, eau du premier plan vert foncé, comme de l'herbe ; reflets courts et jaunes | lit de l'eau tourné vers le bleu la nuit (`materials.ts`, toutes les eaux du jeu en mode Texture), reflets plus longs et orangés ; aucun triangle | 444 966 et 139, après la fusion de la collection |

### Le budget

À l'heure la plus lourde ; les limites sont 450 000 triangles et 150 appels de dessin. Les quatre premières lignes sont comptées le 2026-12-30 avec la tenue la plus lourde de la collection (18 appels, 21 094 triangles) ; les autres le 2026-12-29, avec celle d'avant : ajouter 2 appels et 1 014 triangles.

| Où | Triangles au plus | Appels au plus |
|---|---|---|
| Vol libre autour du village, 2 989 872 vues, tous les 10 m et 5°, à 3 et 8 m de haut | 444 966 | 139 |
| Ligne, km 18,4 à 21 | 409 644 (km 19,1) | 143 (km 19,66) |
| Même endroit, vue tournée | 431 115 (km 19,1) | 143 (km 19,3) |
| Assise à la halte, vue tournée, sortie et retour | 368 568 | 124 |
| Ligne, km 0 à 1 ; vue tournée au km 0 | 382 996 ; 436 779 | 129 ; 135 |
| Ligne, km 149 à 149,5 ; vue tournée | 389 136 ; 383 709 | 112 ; 121 |
| Ligne, km 150,3 à 153 | 447 130 (km 152,55) | 119 |
| **Même endroit, vue tournée : dépasse** | **463 093** (km 151,3), 453 294 (km 152,5) | 123 |

Ces deux derniers dépassements sont dans Amiens, hors du village. Ils viennent des ombres des immeubles, des arbres proches et du relief des carreaux lointains : à traiter à part.

Ce qui a été retiré ou allégé pour y arriver, choix de l'agent :

- **les labours et les rangs de blé** à gauche et derrière, jusqu'à 430 m : la photo montre des prés ; 14 000 triangles de rangs et une partie des champs ;
- **les blocs en relief des quais** : des faces de pierre à deux triangles, 12 600 de moins ; de près, le bord du mur est droit ;
- **l'eau drapée de la Deûle** : le même canal, au même contour et à la même hauteur, en une seule nappe plate entre le village et 330 m ; 15 000 de moins de derrière ;
- **les ruisseaux et fossés** de cette zone, cachés depuis la photo (`drained`) ;
- **les vrais bois** de la tuile du village, hors du cadre de la photo : 30 % d'arbres en moins (`thin` 0,7), en groupes plus petits à moins de 300 m (`crowd` 110, `crowdWithin` 300) ;
- **les routes, chemins et ruisseaux** de toute la carte : là où le sol est régulier, deux triangles d'un bout à l'autre au lieu d'un pavage ; jamais plus de 8 cm au-dessus du sol, jamais sous les champs.

### Le vrai paysage et ce qui est modelé

- **Gardé** : la Deûle, son tracé droit jusqu'à l'horizon, son niveau ; l'étang et le bois de la rive droite, le relief, l'horizon, la voie.
- **Modelé** : la place, la presqu'île et l'écluse ; le bras de gauche, le petit bras de droite et l'eau du fond ; la rive gauche ; la langue de terre, abaissée de 1,45 m ; la terrasse du treuil.
- **Vidé** (`line`) : champs, arbres isolés et haies, de la voie à 620 m derrière.

### Genres ajoutés à `dressing.ts`, choix de l'agent

`setts` (petits pavés), `piling` (quai de planches et de pieux), `bollard`, `boat`, `winch`, `gleam` (reflet étiré d'une lampe sur l'eau). `terrace` a un dessus plein, et au-delà de 1,6 m sa face est en pierres appareillées. Aucun appel Meshy n'a été nécessaire.

### Ce qui reste, comparé à la photo, du plus visible au moins visible

1. **L'eau** : plus claire et plus ridée le jour, sans reflet des murs ; la nuit, quelques taches d'écume claires, et une traînée d'un seul tenant sur le canal du fond, là où la photo sépare les reflets ; une seule lampe se reflète devant la porte, au lieu de deux.
2. **Le ciel** : violet la nuit, sans nuages le jour. Commun à la ligne, décidé par OshOEz.
3. **Le fond** : prés d'un seul ton, peu de haies ; bois de l'horizon en blocs à facettes, plus proches et plus sombres ; à gauche, les arbres font un rideau, là où la photo les espace.
4. **Les maisons** : deux modèles pour neuf maisons, sans lierre ni jardinières ; brique un peu plus rouge et plus contrastée.
5. **Les pavés**, plus gros que sur la photo ; les tables du porche, à peine visibles dans l'ombre.
